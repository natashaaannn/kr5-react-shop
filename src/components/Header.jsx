import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Box,
  Button,
  Toolbar,
  Typography
} from '@mui/material';
import { NavLink } from 'react-router-dom';

function Header() {


  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', py: 1 }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="h1">
            SpookyShop 🎃
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Интернет-магазин товаров для Хэллоуина
          </Typography>
        </Box>

        <Box component="nav" aria-label="Основная навигация" sx={{ display: 'flex', flexWrap: 'wrap' }}>
        <Button
          component={NavLink}
          to="/"
          end
          color="inherit"
          sx={{ '&.active': { color: 'secondary.main', textDecoration: 'underline' } }}
        >
          Главная
        </Button>

        <Button
          component={NavLink}
          to="/catalog"
          color="inherit"
          sx={{ '&.active': { color: 'secondary.main', textDecoration: 'underline' } }}
        >
          Каталог
        </Button>

        <Button
          component={NavLink}
          to="/order"
          color="inherit"
          sx={{ '&.active': { color: 'secondary.main', textDecoration: 'underline' } }}
        >
          Заявка
        </Button>

        <Button
          component={NavLink}
          to="/cart"
          color="inherit"
          sx={{ '&.active': { color: 'secondary.main', textDecoration: 'underline' } }}
          startIcon={
            <ShoppingCartIcon />
          }
        >
          Корзина
        </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
