import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { normalizeCart, changeQuantity } from '../utils/cartUtils.js';

import { ShopContext } from './useShop.js';

export function ShopProvider({ children }) {
  const [cart, setCart] = useLocalStorage('spookyshop-react-cart', [], normalizeCart);
  const [favorites, setFavorites] = useLocalStorage('spookyshop-react-favorites', [], (value) => Array.isArray(value) ? [...new Set(value.filter(Number.isInteger))] : []);
  const [promo, setPromo] = useLocalStorage('spookyshop-react-promo', '', (value) => value === 'SPOOKY10' ? value : '');
  const [notice, setNotice] = useState('');

  function addToCart(product) {
    if (!product.isAvailable) return;
    if (cart.some((item) => item.id === product.id && item.quantity >= 99)) {
      setNotice('Максимальное количество одного товара — 99.');
      return;
    }
    setCart((previous) => changeQuantity(previous, product.id, 1));
    setNotice(`${product.title}: добавлено в корзину.`);
  }

  function updateQuantity(id, difference) {
    setCart((previous) => previous.some((item) => item.id === id) ? changeQuantity(previous, id, difference) : previous);
  }

  function removeFromCart(id) { setCart((previous) => previous.filter((item) => item.id !== id)); }
  function clearCart() { setCart([]); setPromo(''); }
  function toggleFavorite(product) {
    const saved = favorites.includes(product.id);
    setFavorites((previous) => previous.includes(product.id) ? previous.filter((id) => id !== product.id) : [...previous, product.id]);
    setNotice(`${product.title}: ${saved ? 'удалено из избранного' : 'добавлено в избранное'}.`);
  }

  return <ShopContext.Provider value={{ cart, favorites, promo, setPromo, notice, setNotice, addToCart, updateQuantity, removeFromCart, clearCart, toggleFavorite, count: cart.reduce((sum, item) => sum + item.quantity, 0) }}>
    {children}
  </ShopContext.Provider>;
}
