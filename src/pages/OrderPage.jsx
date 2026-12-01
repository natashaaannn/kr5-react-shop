import { useState } from 'react';
import { Alert, Button, Checkbox, FormControlLabel, MenuItem, Paper, Stack } from '@mui/material';
import { Link, useSearchParams } from 'react-router-dom';
import { useShop } from '../context/useShop.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useProducts } from '../hooks/useProducts.js';
import { emptyForm, validateForm } from '../utils/formValidation.js';
import { getCartItems, calculateTotals } from '../utils/cartUtils.js';
import { formatPrice } from '../utils/productUtils.js';
import { submitOrder } from '../api/ordersApi.js';
import LoadState from '../components/LoadState.jsx';
import FormField from '../components/FormField.jsx';
import CartSummary from '../components/CartSummary.jsx';

function isEmptyDraft(form) {
  return Object.keys(emptyForm).every((key) => form[key] === emptyForm[key]);
}

function OrderForm({ products, productId, fromCart }) {
  const { cart, promo, clearCart } = useShop();
  const [form, setForm] = useLocalStorage('spookyshop-react-order-draft', emptyForm, (saved) =>
    Object.fromEntries(Object.entries(emptyForm).map(([key, fallback]) =>
      [key, typeof saved?.[key] === typeof fallback ? saved[key] : fallback])),
    isEmptyDraft
  );
  const chooseProduct = productId === null && !fromCart;
  const selectedId = chooseProduct ? form.subject.replace(/^product:/, '') : productId;
  const lines = fromCart ? cart : [{ id: Number(selectedId), quantity: 1 }];
  const items = getCartItems(lines, products);
  const totals = calculateTotals(items, fromCart ? promo : '');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(null);
  function change(name, value) {
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: '' }));
    setServerError('');
  }
  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    const order = { ...form, subject: fromCart ? 'cart' : items.length ? `product:${selectedId}` : '' };
    const validation = validateForm(order);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    setIsSubmitting(true);
    setServerError('');
    try {
      const result = await submitOrder(order, items, totals.total);
      setSuccess(result);
      setForm({ ...emptyForm });
      if (fromCart) clearCart();
    } catch (error) { setServerError(error.message || 'Не удалось подготовить заявку.'); }
    finally { setIsSubmitting(false); }
  }
  if (success) return <section className="empty-page">
    <Alert severity="success">Заказ {success.id} подготовлен. {success.count > 0 && `Сумма: ${formatPrice(success.total)}. `}</Alert>
    <Button component={Link} to="/catalog" variant="contained">Вернуться в каталог</Button>

  </section>;
  if (!chooseProduct && !items.length) return <section className="empty-page"><h2>{productId !== null ? 'Товар недоступен' : 'Корзина пуста'}</h2><Button component={Link} to="/catalog">Перейти в каталог</Button></section>;
  const field = (name, label, props = {}) => <FormField name={name} label={label} value={form[name]} error={errors[name]} onChange={change} disabled={isSubmitting} {...props} />;
  return <div className="order-layout">
    <Paper component="form" variant="outlined" className="order-form" onSubmit={handleSubmit} noValidate>
      <h2>Контактные данные</h2>
      <Stack spacing={2}>
        {field('name', 'Имя', { autoComplete: 'name', required: true })}
        {field('email', 'E-mail', { type: 'email', autoComplete: 'email', required: true })}
        {field('phone', 'Телефон', { type: 'tel', autoComplete: 'tel', required: true, placeholder: '+7 (900) 000-00-00' })}
        {chooseProduct && <FormField select required name="subject" label="Товар" value={items.length ? form.subject : ''} onChange={change} error={errors.subject} disabled={isSubmitting}>
          {products.filter(product => product.isAvailable).map(product => <MenuItem key={product.id} value={`product:${product.id}`}>{product.title}</MenuItem>)}
        </FormField>}
        {field('date', 'Желаемая дата доставки', { type: 'date', slotProps: { inputLabel: { shrink: true } } })}
        {field('comment', 'Комментарий', { multiline: true, rows: 3, helperText: `${form.comment.length}/500`, slotProps: { htmlInput: { maxLength: 500 } } })}
        <FormControlLabel control={<Checkbox checked={form.agreement} onChange={(event) => change('agreement', event.target.checked)} disabled={isSubmitting} />} label="Согласен на обработку данных" />
        {errors.agreement && <Alert severity="error">
          {errors.agreement}
        </Alert>}
        {Object.values(errors).some(Boolean) && <Alert severity="warning">Проверьте выделенные поля.</Alert>}
        {serverError && <Alert severity="error">
          {serverError}
        </Alert>}
        <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
          {isSubmitting ? 'Оформляем…' : 'Оформить заказ'}
        </Button>
        <Button type="button" disabled={isSubmitting} onClick={() => { setForm({ ...emptyForm }); setErrors({}); setServerError(''); }}>Очистить черновик</Button>

      </Stack>
    </Paper>
    {items.length > 0 && <CartSummary totals={totals}>
      {!fromCart ? <p>{items[0].product.title}</p> : <Button component={Link} to="/cart" fullWidth>Изменить корзину</Button>}
    </CartSummary>}
  </div>;
}

export default function OrderPage() {
  const request = useProducts();
  const [params] = useSearchParams();
  const productId = params.get('product');
  const fromCart = productId === null && params.get('from') === 'cart';
  return <>
    <div className="page-heading">
      <h1>Оформление заказа</h1>
    </div>
    {request.isLoading || request.error ? <LoadState {...request} /> : <OrderForm key={productId ?? (fromCart ? 'cart' : 'select')} fromCart={fromCart} productId={productId} products={request.data || []} />}
  </>;
}
