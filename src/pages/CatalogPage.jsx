import { useState } from 'react';
import { Alert, Button, Pagination } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';
import { useShop } from '../context/useShop.js';
import { categories, filterProducts, initialFilters } from '../utils/productUtils.js';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import LoadState from '../components/LoadState.jsx';

function CatalogContent({ category, favoritesOnly }) {
  const request = useProducts();
  const { favorites } = useShop();
  const defaults = { ...initialFilters, category: category || 'all', favoritesOnly };
  const [filters, setFilters] = useState(defaults);
  const [page, setPage] = useState(1);
  const priceError = (filters.min !== '' && Number(filters.min) < 0) || (filters.max !== '' && Number(filters.max) < 0) ? 'Цена не может быть отрицательной.' : filters.min !== '' && filters.max !== '' && Number(filters.min) > Number(filters.max) ? 'Цена до должна быть не меньше цены от.' : '';
  const source = request.data || [];
  const visible = priceError ? [] : filterProducts(source, filters, favorites);
  const pageCount = Math.max(1, Math.ceil(visible.length / 6));
  const currentPage = Math.min(page, pageCount);
  function updateFilters(next) { setFilters(next); setPage(1); }
  return <>
    <div className="page-heading">
      <h1>
        {favoritesOnly ? 'Избранное' : category ? categories[category] : 'Каталог товаров'}
      </h1>
      <p>Найди всё необходимое для незабываемого Хэллоуина.</p>
    </div>
    <CatalogControls filters={filters} onChange={updateFilters} onReset={() => updateFilters(defaults)} priceError={priceError} lockFavorites={favoritesOnly} />
    {request.isLoading || request.error ? <LoadState {...request} /> : <>
      <div className="results-bar" aria-live="polite">Найдено товаров: <strong>
        {visible.length}
      </strong> из {source.length}</div>
      {priceError ? <Alert severity="warning">Исправьте диапазон цен.</Alert> : <ProductList products={visible.slice((currentPage - 1) * 6, currentPage * 6)} emptyMessage={favoritesOnly && !favorites.length ? 'В избранном пока пусто. Добавьте понравившиеся товары.' : 'По выбранным параметрам товары не найдены.'} />}
      {pageCount > 1 && <Pagination className="pagination" count={pageCount} page={currentPage} onChange={(_, value) => setPage(value)} color="primary" />}
    </>}

  </>;
}

export default function CatalogPage({ favoritesOnly = false }) {
  const { category } = useParams();
  if (category && !Object.hasOwn(categories, category)) return <Alert severity="warning" action={<Button component={Link} to="/catalog">Каталог</Button>}>Категория не найдена.</Alert>;
  return <CatalogContent key={`${category || 'all'}:${favoritesOnly}`} category={category} favoritesOnly={favoritesOnly} />;
}
