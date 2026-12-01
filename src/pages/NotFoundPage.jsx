import { Button } from '@mui/material';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <section className="empty-page not-found">
    <p className="error-code">404</p>
    <h1>Страница не найдена</h1>
    <p>Кажется, эта страница исчезла в темноте.</p>
    <Button component={Link} to="/" variant="contained">На главную</Button>
    <Button component={Link} to="/catalog">В каталог</Button>
  </section>;
}
