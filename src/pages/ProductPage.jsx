import { Alert, Button, Card, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import ProductLoader from '../components/ProductLoader'

export default function ProductPage() {
  const { productId } = useParams()
  return (
    <ProductLoader key={productId} productId={productId}>
      {(product) => <ProductDetails product={product} />}
    </ProductLoader>
  )
}

function ProductDetails({ product }) {
  if (!product) {
    return (
      <main className="app-main">
        <Alert severity="info">Товар не найден</Alert>
        <Button component={Link} to="/catalog">Вернуться в каталог</Button>
      </main>
    )
  }
  const price = Math.round(product.price * (1 - (product.discountPercent || 0) / 100))
return (
  <main className="app-main">
    <Stack spacing={2}>
      <Button component={Link} to="/catalog" variant="text">
        ← Назад в каталог
      </Button>

      <Card sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '360px 1fr' } }}>
        {product.image && (
          <CardMedia
            component="img"
            image={product.image}
            alt={product.title}
            sx={{ height: { xs: 240, md: 320 }, objectFit: 'contain' }}
          />
        )}

        <CardContent>
          <Typography variant="h4" component="h2" gutterBottom>
            {product.title}
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {product.description}
          </Typography>

          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2 }}>
            <Chip label={product.category} variant="outlined" />
            <Chip
              label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
              color={product.isAvailable ? 'success' : 'default'}
            />
            <Chip label={`Рейтинг ${product.rating}`} color="secondary" variant="outlined" />
          </Stack>

          <Typography variant="h5" component="p" sx={{ mb: 2 }}>
            {price.toLocaleString('ru-RU')} ₽
          </Typography>

          <Button component={Link} to="/order" variant="contained">
            Оставить заявку
          </Button>
        </CardContent>
      </Card>
    </Stack>
  </main>
);
}
