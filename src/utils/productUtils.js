export const categories = {
  costumes: 'Костюмы и маски', decor: 'Декор', makeup: 'Грим', sweets: 'Сладости'
};

export const formatPrice = (price) => `${Math.round(price).toLocaleString('ru-RU')} ₽`;
export const finalPrice = (product) => Math.round(product.price * (1 - (product.discountPercent || 0) / 100));
export const assetUrl = (path) => `${(import.meta.env?.BASE_URL ?? "/")}${path.replace(/^\//, '')}`;
export const initialFilters = { query: '', category: 'all', sort: 'default', statuses: [], min: '', max: '', favoritesOnly: false };

export function filterProducts(products, filters, favorites = []) {
  const query = filters.query.trim().toLowerCase();
  const min = filters.min === '' ? 0 : Number(filters.min);
  const max = filters.max === '' ? Infinity : Number(filters.max);
  const result = products.filter((product) => {
    const statusMatch = !filters.statuses.length || filters.statuses.some((status) => {
      if (status === 'hit') return product.isHit;
      if (status === 'new') return product.isNew;
      if (status === 'discount') return product.discountPercent > 0;
      if (status === 'available') return product.isAvailable;
      return false;
    });
    return product.title.toLowerCase().includes(query) &&
      (filters.category === 'all' || product.category === filters.category) &&
      (!filters.favoritesOnly || favorites.includes(product.id)) && statusMatch &&
      finalPrice(product) >= min && finalPrice(product) <= max;
  });
  if (filters.sort === 'price-asc') result.sort((a, b) => finalPrice(a) - finalPrice(b));
  if (filters.sort === 'price-desc') result.sort((a, b) => finalPrice(b) - finalPrice(a));
  if (filters.sort === 'title-asc') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  if (filters.sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  return result;
}
