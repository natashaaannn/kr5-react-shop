import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { filterProducts, finalPrice, initialFilters } from '../src/utils/productUtils.js';
import { normalizeCart, changeQuantity, getCartItems, calculateTotals } from '../src/utils/cartUtils.js';
import { emptyForm, validateForm } from '../src/utils/formValidation.js';
import { getProducts, getProductById } from '../src/api/productsApi.js';
import { submitOrder } from '../src/api/ordersApi.js';
const products = JSON.parse(readFileSync(new URL('../public/products.json', import.meta.url), 'utf8'));
const filter = (settings, favorites) => filterProducts(products, { ...initialFilters, ...settings }, favorites);

test('10 товаров с уникальными ID, все локальные изображения существуют', () => {
  assert.equal(products.length, 10);
  assert.equal(new Set(products.map(p => p.id)).size, 10);
  for (const p of products) {
    assert.ok(existsSync(new URL(`../public/${p.image}`, import.meta.url)));
    for (const image of p.imageVariants) assert.ok(existsSync(new URL(`../public/${image.path}`, import.meta.url)));
  }
});
test('поиск без учёта регистра, категория, статусы и избранное', () => {
  assert.deepEqual(filter({query:'  ТЫКВА  '}).map(p => p.id), [5]);
  assert.deepEqual(filter({category:'decor'}).map(p => p.id), [5,8,9]);
  assert.deepEqual(filter({statuses:['hit','new']}).map(p => p.id), [1,5,8,9,10]);
  assert.deepEqual(filter({favoritesOnly:true}, [2,5]).map(p => p.id), [2,5]);
  assert.equal(filter({query:'ноутбук'}).length, 0);
});
test('диапазон цены и сортировка учитывают скидку и не меняют исходные данные', () => {
  assert.equal(finalPrice(products[0]), 2241);
  assert.deepEqual(filter({min:'1000',max:'1100'}).map(p=>p.id), [4]);
  const result = filter({sort:'price-asc'});
  assert.equal(result[0].id, 10);
  assert.ok(result.every((p,i) => !i || finalPrice(result[i-1]) <= finalPrice(p)));
  assert.equal(products[0].id, 1);
  assert.equal(filter({sort:'price-desc'})[0].id, 3);
});
test('корзина: добавление, повторное добавление, ограничение, уменьшение и удаление', () => {
  let cart = changeQuantity([], 1, 1);
  cart = changeQuantity(cart, 1, 1);
  assert.deepEqual(cart, [{id:1,quantity:2}]);
  assert.equal(changeQuantity(cart,1,100)[0].quantity,99);
  assert.deepEqual(changeQuantity(cart,1,-2),[]);
  assert.deepEqual(normalizeCart([{id:1,quantity:60},{id:1,quantity:50},{id:2,quantity:-1},null]),[{id:1,quantity:99}]);
});
test('недоступные и неизвестные товары исключаются; сумма, промокод и счётчик', () => {
  const items = getCartItems([{id:1,quantity:2},{id:6,quantity:1},{id:999,quantity:1}],products);
  assert.equal(items.length,1);
  assert.deepEqual(calculateTotals(items,'SPOOKY10'),{subtotal:4482,count:2,discount:448,total:4034});
  assert.equal(calculateTotals(items,'INVALID').total,4482);
  assert.deepEqual(calculateTotals([], 'SPOOKY10'),{subtotal:0,count:0,discount:0,total:0});
});
test('пустая и некорректная формы не проходят, корректная форма проходит', () => {
  assert.deepEqual(Object.keys(validateForm(emptyForm)),['name','email','phone','subject','agreement']);
  const form = {...emptyForm,name:'Иван',email:'test@example.com',phone:'+7 (900) 000-00-00',subject:'question',agreement:true};
  assert.deepEqual(validateForm(form),{});
  assert.ok(validateForm({...form,email:'wrong'}).email);
  assert.ok(validateForm({...form,phone:'123'}).phone);
  assert.ok(validateForm({...form,date:'2000-01-01'}).date);
  assert.ok(validateForm({...form,comment:'a'.repeat(501)}).comment);
});
test('API: успешный ответ, поиск по ID, отсутствующий товар, HTTP-ошибка и неверный JSON', async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async () => new Response(JSON.stringify(products), {status:200});
    assert.equal((await getProducts()).length,10);
    assert.equal((await getProductById('1')).id,1);
    assert.equal(await getProductById(999),null);
    globalThis.fetch = async () => new Response('',{status:503});
    await assert.rejects(getProducts(), /503/);
    globalThis.fetch = async () => new Response('{}',{status:200});
    await assert.rejects(getProducts(), /формат/);
  } finally { globalThis.fetch = original; }
});
test('mock отправки заявки возвращает подтверждение и не вызывает сеть', async () => {
  const result = await submitOrder({name:'Иван',subject:'cart'},[{quantity:2}],4034);
  assert.match(result.id,/^SP-\d+$/);
  assert.equal(result.total,4034);
  assert.equal(result.count,2);
});
