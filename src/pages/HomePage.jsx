import { Button, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';
import { assetUrl, categories } from '../utils/productUtils.js';
import LoadState from '../components/LoadState.jsx';
import ProductList from '../components/ProductList.jsx';

export default function HomePage() {
  const request = useProducts();
  const featured = (request.data || []).filter((product) => product.isHit || product.isNew || product.rating >= 4.9);
  return <>
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">КОСТЮМЫ · ДЕКОР · АКСЕССУАРЫ</p>
        <Typography component="h1" className="hero-title">Самый жуткий<br />вечер года</Typography>
        <p>Создай атмосферу Хэллоуина вместе со&nbsp;SpookyShop.<br />От&nbsp;костюмов и&nbsp;масок до&nbsp;светящихся тыкв и&nbsp;праздничных сладостей.</p>
        <Button component={Link} to="/catalog" variant="contained" size="large">Перейти в каталог</Button>
      </div>
      <img className="hero-art" src={assetUrl("images/hero-pumpkin.webp")} alt="" fetchPriority="high" />
    </section>
    <section className="section-block">
      <h2>Выбери свой образ</h2>
      <div className="category-grid">
        {Object.entries(categories).map(([key, name], i) => <Link key={key} to={`/category/${key}`} className="category-tile">
          <span aria-hidden="true">
            {['👻', '🎃', '🕷️', '🍬'][i]}
          </span>
          <strong>
            {name}
          </strong>
          <span className="category-arrow">→</span>
        </Link>)}
      </div>
    </section>
    <section className="section-block">
      <div className="section-heading">
        <h2>Популярные товары</h2>
        <Button component={Link} to="/catalog">Все товары →</Button>
      </div>
      {request.isLoading || request.error ? <LoadState {...request} /> : <ProductList products={featured} />}
    </section>

  </>;
}
