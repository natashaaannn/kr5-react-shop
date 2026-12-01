import { Button, Checkbox, FormControl, FormControlLabel, FormGroup, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import { categories } from '../utils/productUtils.js';

export default function CatalogControls({ filters, onChange, onReset, priceError, lockFavorites = false }) {
  const change = (name, value) => onChange({ ...filters, [name]: value });
  const statuses = { hit: 'Хиты', new: 'Новинки', discount: 'Со скидкой', available: 'В наличии' };
  function toggleStatus(status) {
    change('statuses', filters.statuses.includes(status) ? filters.statuses.filter((value) => value !== status) : [...filters.statuses, status]);
  }
  return <section className="filter-panel" aria-label="Фильтры каталога">
    <div className="filter-main">
      <TextField label="Поиск по названию" value={filters.query} onChange={(event) => change('query', event.target.value)} fullWidth />
      <FormControl fullWidth>
        <InputLabel id="category-label">Категория</InputLabel>
        <Select labelId="category-label" label="Категория" value={filters.category} onChange={(event) => change('category', event.target.value)}>
          <MenuItem value="all">Все категории</MenuItem>
          {Object.entries(categories).map(([key, name]) => <MenuItem key={key} value={key}>
            {name}
          </MenuItem>)}
        </Select>
      </FormControl>
      <FormControl fullWidth>
        <InputLabel id="sort-label">Сортировка</InputLabel>
        <Select labelId="sort-label" label="Сортировка" value={filters.sort} onChange={(event) => change('sort', event.target.value)}>
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию А–Я</MenuItem>
          <MenuItem value="rating">По рейтингу</MenuItem>
        </Select>
      </FormControl>

    </div>
    <details className="filter-details" open>
      <summary>Дополнительные фильтры</summary>
      <FormGroup row>
        {Object.entries(statuses).map(([key, label]) => <FormControlLabel key={key} control={<Checkbox checked={filters.statuses.includes(key)} onChange={() => toggleStatus(key)} />} label={label} />)}
        <FormControlLabel control={<Checkbox checked={filters.favoritesOnly} disabled={lockFavorites} onChange={(event) => change('favoritesOnly', event.target.checked)} />} label="Только избранное" />
      </FormGroup>
      <Typography variant="body2" color="text.secondary">Достаточно совпадения с одним выбранным статусом.</Typography>
      <div className="price-controls">
        <TextField label="Цена от, ₽" type="number" value={filters.min} onChange={(event) => change('min', event.target.value)} slotProps={{ htmlInput: { min: 0 } }} error={Boolean(priceError)} />
        <TextField label="Цена до, ₽" type="number" value={filters.max} onChange={(event) => change('max', event.target.value)} slotProps={{ htmlInput: { min: 0 } }} error={Boolean(priceError)} helperText={priceError} />
        <Button variant="outlined" onClick={onReset}>Сбросить фильтры</Button>
      </div>

    </details>

  </section>;
}
