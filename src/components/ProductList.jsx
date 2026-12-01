import { Alert } from '@mui/material';
import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, emptyMessage = 'Товары не найдены. Измените фильтры.' }) {
  if (!products.length) return <Alert className="empty-results" severity="info" role="status">
    {emptyMessage}
  </Alert>;
  return <div className="products-grid">
    {products.map((product) => <ProductCard key={product.id} product={product} />)}
  </div>;
}
