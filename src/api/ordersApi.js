export async function submitOrder(form, items, total) {
  // Демонстрация API: реальные персональные данные не отправляются.
  await new Promise((resolve) => setTimeout(resolve, 450));
  if (!form.name.trim() || !form.subject.trim()) throw new Error('Заполните обязательные поля.');
  return { id: `SP-${Date.now().toString().slice(-8)}`, total, count: items.reduce((sum, item) => sum + item.quantity, 0) };
}
