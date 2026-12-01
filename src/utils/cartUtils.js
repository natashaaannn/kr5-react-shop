import { finalPrice } from './productUtils.js';

export function normalizeCart(cart) {
  if (!Array.isArray(cart)) return [];
  return cart.reduce((result, entry) => {
    if (!entry || !Number.isInteger(entry.id) || entry.id < 1 || !Number.isInteger(entry.quantity) || entry.quantity < 1) return result;
    const found = result.find((item) => item.id === entry.id);
    if (found) found.quantity = Math.min(99, found.quantity + entry.quantity);
    else result.push({ id: entry.id, quantity: Math.min(99, entry.quantity) });
    return result;
  }, []);
}

export function changeQuantity(cart, id, difference) {
  const found = cart.find((item) => item.id === id);
  if (!found) return difference > 0 ? [...cart, { id, quantity: Math.min(99, difference) }] : cart;
  return cart.map((item) => item.id === id ? { ...item, quantity: Math.min(99, item.quantity + difference) } : item)
    .filter((item) => item.quantity > 0);
}

export function getCartItems(cart, products) {
  return cart.flatMap((entry) => {
    const product = products.find((item) => item.id === entry.id && item.isAvailable);
    return product ? [{ ...entry, product }] : [];
  });
}

export function calculateTotals(items, promo) {
  const subtotal = items.reduce((total, item) => total + finalPrice(item.product) * item.quantity, 0);
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const discount = promo === 'SPOOKY10' ? Math.round(subtotal * 0.1) : 0;
  return { subtotal, count, discount, total: subtotal - discount };
}
