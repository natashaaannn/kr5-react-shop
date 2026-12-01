import { Alert, Breadcrumbs, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';
import { useShop } from '../context/useShop.js';
import { assetUrl, categories, finalPrice, formatPrice } from '../utils/productUtils.js';
import LoadState from '../components/LoadState.jsx';

export default function ProductPage() {
  const { productId } = useParams();
  const request = useProducts(productId);
  const { addToCart, favorites, toggleFavorite } = useShop();
  if (request.isLoading || request.error) return <LoadState {...request} />;
  const product = request.data;
  if (!product) return <section className="empty-page">
    <h1>Товар не найден</h1>
    <Alert severity="info">Товара с таким номером нет в каталоге.</Alert>
    <Button component={Link} to="/catalog" variant="contained">Вернуться в каталог</Button>
  </section>;
  const favorite = favorites.includes(product.id);
  return <>
    <Breadcrumbs aria-label="Хлебные крошки">
      <Link to="/catalog">Каталог</Link>
      <Typography color="text.primary" aria-current="page">{product.title}</Typography>
    </Breadcrumbs>
    <Paper component="article" variant="outlined" className="product-detail">
      <img src={assetUrl(product.image)} alt={product.title} className="detail-image" width="960" height="540" />
      <div>
        <p className="eyebrow">
          {categories[product.category]}
        </p>
        <h1>
          {product.title}
        </h1>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Chip label={product.isAvailable ? 'В наличии' : 'Нет в наличии'} color={product.isAvailable ? 'success' : 'default'} />
          <Chip label={`★ ${product.rating}`} />
          {product.discountPercent > 0 && <Chip color="primary" label={`Скидка ${product.discountPercent}%`} />}
        </Stack>
        <Typography className="detail-description">
          {product.description}
        </Typography>
        <p>
          {product.feature}
        </p>
        <div className="price-line">
          <Typography variant="h4" color="primary" fontWeight={700}>
            {formatPrice(finalPrice(product))}
          </Typography>
          {product.discountPercent > 0 && <del>
            {formatPrice(product.price)}
          </del>}
        </div>
        <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1} mt={3}>
          <Button variant="contained" disabled={!product.isAvailable} onClick={() => addToCart(product)}>В корзину</Button>
          <Button variant="outlined" aria-pressed={favorite} onClick={() => toggleFavorite(product)}>
            {favorite ? '♥ В избранном' : '♡ В избранное'}
          </Button>
          <Button component={Link} to={`/order?product=${product.id}`} variant="outlined" disabled={!product.isAvailable}>Купить сейчас</Button>
        </Stack>
        <dl className="specs">
          <div>
            <dt>Категория</dt>
            <dd>
              {categories[product.category]}
            </dd>
          </div>
          <div>
            <dt>Рейтинг</dt>
            <dd>{product.rating} из 5</dd>
          </div>
          <div>
            <dt>Особенности</dt>
            <dd>
              {product.feature}
            </dd>
          </div>
        </dl>
      </div>
    </Paper>
  </>;
}
