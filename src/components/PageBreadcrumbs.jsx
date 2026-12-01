import { Breadcrumbs, Typography } from '@mui/material';
import { Link, matchPath, useLocation } from 'react-router-dom';
import { categories } from '../utils/productUtils.js';

export default function PageBreadcrumbs({ productTitle }) {
  const { pathname, search } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const productMatch = matchPath('/catalog/:productId', path);
  const categoryMatch = matchPath('/category/:category', path);

  if (path === '/') return null;
  if (productMatch && !productTitle) return null;

  const items = [{ label: 'Главная', to: '/' }];

  if (productMatch) {
    items.push({ label: 'Каталог', to: '/catalog' });
    items.push({ label: productTitle });
  } else if (categoryMatch) {
    items.push({ label: 'Каталог', to: '/catalog' });
    const category = categoryMatch.params.category;
    items.push({
      label: Object.hasOwn(categories, category)
        ? categories[category]
        : 'Категория не найдена'
    });
  } else {
    switch (path) {
      case '/catalog':
        items.push({ label: 'Каталог' });
        break;
      case '/favorites':
        items.push({ label: 'Избранное' });
        break;
      case '/cart':
        items.push({ label: 'Корзина' });
        break;
      case '/order':
        if (new URLSearchParams(search).get('from') === 'cart') {
          items.push({ label: 'Корзина', to: '/cart' });
        }
        items.push({ label: 'Оформление заказа' });
        break;
      case '/contacts':
        items.push({ label: 'Контакты' });
        break;
      default:
        items.push({ label: 'Страница не найдена' });
    }
  }

  return (
    <Breadcrumbs
      aria-label="Хлебные крошки"
      separator="/"
      sx={{
        mb: 2,
        fontSize: '0.875rem',
        '& a': {
          color: 'primary.main',
          textDecoration: 'none',
          '&:hover': { textDecoration: 'underline' }
        }
      }}
    >
      {items.map((item, index) =>
        item.to ? (
          <Link key={index} to={item.to}>
            {item.label}
          </Link>
        ) : (
          <Typography
            key={index}
            color="text.primary"
            fontSize="inherit"
            aria-current="page"
          >
            {item.label}
          </Typography>
        )
      )}
    </Breadcrumbs>
  );
}