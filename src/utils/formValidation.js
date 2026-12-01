export const emptyForm = { name: '', email: '', phone: '', subject: '', comment: '', date: '', agreement: false };

export function validateForm(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Введите имя (не менее 2 символов).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Введите корректный e-mail.';
  const digits = form.phone.replace(/\D/g, '');
  if (!/^[78]\d{10}$/.test(digits) || !/^[+\d\s()-]+$/.test(form.phone)) errors.phone = 'Введите 11 цифр, начиная с 7 или 8.';
  if (!form.subject.trim()) errors.subject = 'Выберите товар или тему заявки.';
  if (form.comment.trim().length > 0 && form.comment.trim().length < 10) errors.comment = 'Введите хотя бы 10 символов или оставьте комментарий пустым.';
  if (form.comment.length > 500) errors.comment = 'Не более 500 символов.';
  if (form.date) {
    const selected = new Date(`${form.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(selected.getTime()) || selected < today) errors.date = 'Выберите сегодняшнюю или будущую дату.';
  }
  if (!form.agreement) errors.agreement = 'Необходимо согласие.';
  return errors;
}
