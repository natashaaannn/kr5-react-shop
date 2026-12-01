import { assetUrl } from '../utils/productUtils.js';

async function requestJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Не удалось загрузить товары (HTTP ${response.status}).`);
  return response.json();
}

export async function getProducts(signal) {
  const products = await requestJson(assetUrl('products.json'), signal);
  if (!Array.isArray(products) || products.some((product) => !product || !Number.isInteger(product.id) || typeof product.title !== 'string' || typeof product.price !== 'number')) {
    throw new Error('Некорректный формат каталога.');
  }
  return products;
}

export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  return products.find((product) => product.id === Number(productId)) ?? null;
}
