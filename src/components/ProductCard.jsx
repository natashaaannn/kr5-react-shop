import { Button, Card, CardContent, CardActions, Chip, Typography, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import { useShop } from '../context/useShop.js';
import { assetUrl, categories, finalPrice, formatPrice } from '../utils/productUtils.js';

export default function ProductCard({ product }) {
  const { favorites, toggleFavorite, addToCart } = useShop();
  const favorite = favorites.includes(product.id);
  const srcSet = product.imageVariants?.map(({ path, width }) => `${assetUrl(path)} ${width}w`).join(', ');
  const badge = product.discountPercent > 0 ? `−${product.discountPercent}%` : product.isNew ? 'Новинка' : product.isHit ? 'Хит' : '';
  return <Card component="article" className="product-card" variant="outlined">
    <div className="card-meta">
      {badge ? <Chip label={badge} size="small" color="primary" /> : <span />}
      <IconButton className="favorite-button" color="primary" aria-label={`${favorite ? 'Убрать из избранного' : 'В избранное'}: ${product.title}`} aria-pressed={favorite} onClick={() => toggleFavorite(product)}>
        {favorite ? '♥' : '♡'}
      </IconButton>

    </div>
    <Link className="card-image-link" to={`/catalog/${product.id}`} aria-label={`Подробнее: ${product.title}`}>
      <img className="product-image" src={assetUrl(product.image)} srcSet={srcSet} sizes="(max-width: 640px) calc(100vw - 54px), (max-width: 960px) calc(50vw - 50px), 350px" alt={product.title} loading="lazy" width="960" height="540" />

    </Link>
    <CardContent className="product-body">
      <Typography className="category-label" color="secondary" variant="caption">
        {categories[product.category]}
      </Typography>
      <Typography component="h3" variant="h6" className="product-title">
        {product.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" className="product-description">
        {product.description}
      </Typography>
      <div className="price-line">
        <Typography component="span" variant="h6" color="primary" fontWeight={700}>
          {formatPrice(finalPrice(product))}
        </Typography>
        {product.discountPercent > 0 && <del>
          {formatPrice(product.price)}
        </del>}
      </div>
      <div className="card-status">
        <span>★ {product.rating.toFixed(1)}</span>
        <span className={product.isAvailable ? 'in-stock' : 'out-stock'}>
          {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </span>
      </div>

    </CardContent>
    <CardActions className="card-actions">
      <Button component={Link} to={`/catalog/${product.id}`} variant="outlined">Подробнее</Button>
      <Button variant="contained" disabled={!product.isAvailable} onClick={() => addToCart(product)}>В корзину</Button>

    </CardActions>

  </Card>;
}
