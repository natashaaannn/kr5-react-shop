import { Alert, Button, Skeleton } from '@mui/material';

export default function LoadState({ isLoading, error, retry }) {
  if (error) return <Alert severity="error" action={<Button onClick={retry} color="inherit">Повторить</Button>}>
    {error}
  </Alert>;
  if (!isLoading) return null;
  return <div role="status" aria-label="Загрузка товаров" className="loading-state">
    <p>Загрузка товаров…</p>
    <div className="products-grid">
      {[1, 2, 3].map((id) => <Skeleton key={id} variant="rounded" height={330} />)}
    </div>
  </div>;
}
