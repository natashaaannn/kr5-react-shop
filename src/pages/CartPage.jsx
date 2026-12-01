import { useState } from 'react';
import { Alert, Button, IconButton, Paper, TextField } from '@mui/material';
import { Link } from 'react-router-dom';
import { useShop } from '../context/useShop.js';
import { useProducts } from '../hooks/useProducts.js';
import { getCartItems, calculateTotals } from '../utils/cartUtils.js';
import { assetUrl, finalPrice, formatPrice } from '../utils/productUtils.js';
import LoadState from '../components/LoadState.jsx';
import CartSummary from '../components/CartSummary.jsx';

function PromoForm({ promo, setPromo }) {
  const [code, setCode] = useState(promo);
  const [message, setMessage] = useState('');
  const [invalid, setInvalid] = useState(false);
  function apply(event) {
    event.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (!normalized || normalized === 'SPOOKY10') { setPromo(normalized); setCode(normalized); setInvalid(false); setMessage(normalized ? 'Промокод применён: скидка 10%.' : 'Промокод удалён.'); }
    else { setInvalid(true); setMessage('Промокод не найден. Попробуйте SPOOKY10.'); }
  }
  return <form onSubmit={apply} className="promo-form">
    <TextField label="Промокод" value={code} onChange={(event) => { setCode(event.target.value); setMessage(''); setInvalid(false); }} error={invalid} fullWidth size="small" />
    <Button type="submit" variant="outlined">Применить</Button>
    {promo && <Button onClick={() => { setPromo(''); setCode(''); setInvalid(false); setMessage('Промокод удалён.'); }}>Убрать промокод</Button>}
    {message && <Alert severity={invalid ? 'error' : 'success'}>
      {message}
    </Alert>}
    <small>Используйте SPOOKY10 для скидки 10%.</small>
  </form>;
}

export default function CartPage() {
  const request = useProducts();
  const { cart, promo, setPromo, updateQuantity, removeFromCart, clearCart } = useShop();
  if (request.isLoading || request.error) return <LoadState {...request} />;
  const items = getCartItems(cart, request.data || []);
  const totals = calculateTotals(items, promo);
  const missing = cart.filter((entry) => !items.some((item) => item.id === entry.id));
  return <>
    <div className="page-heading">
      <h1>Корзина</h1>
      <p>Проверьте товары перед оформлением.</p>
    </div>
    {missing.length > 0 && <Alert severity="warning" action={<Button color="inherit" onClick={() => missing.forEach((entry) => removeFromCart(entry.id))}>Убрать</Button>}>Некоторые сохранённые товары больше недоступны и не включены в сумму.</Alert>}
    {!items.length ? <section className="empty-page">
      <h2>Корзина пока пуста</h2>
      <p>Выберите костюмы, декор или аксессуары в каталоге.</p>
      <Button component={Link} to="/catalog" variant="contained">Перейти в каталог</Button>
    </section> : <div className="cart-layout">
      <section className="cart-list">
        <div className="section-heading">
          <h2>Товары</h2>
          <Button onClick={clearCart}>Очистить корзину</Button>
        </div>
        {items.map(({ id, quantity, product }) => <Paper component="article" variant="outlined" className="cart-item" key={id}>
          <Link to={`/catalog/${id}`}>
            <img src={assetUrl(product.image)} alt={product.title} />
          </Link>
          <div className="cart-item-main">
            <Link className="cart-title" to={`/catalog/${id}`}>
              {product.title}
            </Link>
            <p>Цена за штуку: {formatPrice(finalPrice(product))}</p>
            <div className="quantity-controls">
              <IconButton aria-label={`Уменьшить количество: ${product.title}`} onClick={() => updateQuantity(id, -1)}>−</IconButton>
              <span aria-label="Количество">
                {quantity}
              </span>
              <IconButton aria-label={`Увеличить количество: ${product.title}`} disabled={quantity >= 99} onClick={() => updateQuantity(id, 1)}>+</IconButton>
              <Button color="error" onClick={() => removeFromCart(id)}>Удалить</Button>
            </div>
          </div>
          <strong className="line-total">
            {formatPrice(finalPrice(product) * quantity)}
          </strong>
        </Paper>)}
      </section>
      <CartSummary totals={totals}>
        <PromoForm promo={promo} setPromo={setPromo} />
        <Button component={Link} to="/order?from=cart" variant="contained" fullWidth>Перейти к оформлению</Button>
        <Button component={Link} to="/catalog" fullWidth>Продолжить покупки</Button>
      </CartSummary>
    </div>}
  </>;
}
