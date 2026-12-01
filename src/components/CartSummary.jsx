import { Paper, Typography } from '@mui/material';
import { formatPrice } from '../utils/productUtils.js';

export default function CartSummary({ totals, children }) {
  return <Paper component="aside" variant="outlined" className="cart-summary">
    <Typography component="h2" variant="h5">Ваш заказ</Typography>
    <dl className="totals">
      <div>
        <dt>Товары ({totals.count})</dt>
        <dd>
          {formatPrice(totals.subtotal)}
        </dd>
      </div>
      <div>
        <dt>Скидка по промокоду</dt>
        <dd>
          {totals.discount ? `−${formatPrice(totals.discount)}` : '0 ₽'}
        </dd>
      </div>
      <div className="grand-total">
        <dt>Итого</dt>
        <dd>
          {formatPrice(totals.total)}
        </dd>
      </div>
    </dl>
    {children}
  </Paper>;
}
