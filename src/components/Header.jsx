import { AppBar, Toolbar, Button, Badge } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Link, NavLink } from 'react-router-dom';
import { useShop } from '../context/useShop.js';

export default function Header() {
  const { count, favorites } = useShop();
  return <AppBar position="sticky" color="transparent" className="site-header" elevation={0}>
    <Toolbar className="header-inner" disableGutters>
      <Link className="brand" to="/">Spooky<span>Shop</span></Link>
      <nav className="navigation" aria-label="Основная навигация">
        <Button component={NavLink} to="/" end>Главная</Button>
        <Button component={NavLink} to="/catalog">Каталог</Button>
        <Button component={NavLink} to="/favorites">
          <Badge badgeContent={favorites.length} color="primary" showZero sx={{ '& .MuiBadge-badge': { right: -8 } }}>Избранное</Badge>
        </Button>
        <Button component={NavLink} to="/cart" startIcon={<ShoppingCartOutlinedIcon />}>
          <Badge badgeContent={count} color="primary" showZero max={999} sx={{ '& .MuiBadge-badge': { right: -8 } }}>Корзина</Badge>
        </Button>
        <Button component={NavLink} to="/order">Заказ</Button>
        <Button component={NavLink} to="/contacts">Контакты</Button>

      </nav>

    </Toolbar>

  </AppBar>;
}
