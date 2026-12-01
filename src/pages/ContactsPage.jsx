import { useState } from 'react';
import { Alert, Button, Checkbox, Dialog, DialogContent, DialogTitle, FormControlLabel, MenuItem, Paper, Stack, TextField } from '@mui/material';

const address = 'Москва, проспект Вернадского, 26';
const mapUrl = 'https://yandex.ru/map-widget/v1/?um=constructor%3Ac8e906100c3353f13039d05bf25da62b9a03183c38d8693435bf102adff0a217&source=constructor';

function ContactForm({ callback = false, onClose }) {
  const [complete, setComplete] = useState(false);
  const [subject, setSubject] = useState('order');
  const [error, setError] = useState('');
  function submit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    if (String(values.get('name')).trim().length < 2) return setError('Введите имя из двух или более букв.');
    if (callback && !/^[78]\d{10}$/.test(String(values.get('phone')).replace(/\D/g, ''))) return setError('Введите телефон из 11 цифр, начиная с 7 или 8.');
    if (!callback && !String(values.get('message')).trim()) return setError('Введите текст сообщения.');
    setComplete(true);
  }
  if (complete) return <Stack spacing={2}>
    <Alert severity="success">{callback ? 'Заявка на звонок подготовлена.' : 'Сообщение подготовлено.'}</Alert>
    <Button onClick={callback ? onClose : () => { setComplete(false); setError(''); }}>{callback ? 'Закрыть' : 'Новое сообщение'}</Button>
  </Stack>;
  return <Stack component="form" spacing={2} onSubmit={submit} onChange={() => setError('')}>
    <TextField name="name" label="Ваше имя" autoComplete="name" required />
    {callback ? <TextField name="phone" label="Телефон" type="tel" autoComplete="tel" required /> : <>
      <TextField name="email" label="Электронная почта" type="email" autoComplete="email" required />
      <TextField select label="Тема обращения" value={subject} onChange={event => setSubject(event.target.value)}>
        <MenuItem value="order">Вопрос по заказу</MenuItem>
        <MenuItem value="support">Техническая поддержка</MenuItem>
        <MenuItem value="cooperation">Сотрудничество и реклама</MenuItem>
      </TextField>
      <TextField name="message" label="Текст сообщения" multiline minRows={3} required />
    </>}
    <FormControlLabel control={<Checkbox required />} label="Согласен на обработку персональных данных" />
    {error && <Alert severity="error">{error}</Alert>}
    <Button type="submit" variant="contained">{callback ? 'Заказать звонок' : 'Отправить сообщение'}</Button>
    {callback && <Button onClick={onClose}>Закрыть</Button>}
  </Stack>;
}

export default function ContactsPage() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="page-heading"><h1>Контакты</h1></div>
    <div className="contacts-layout">
      <Paper component="section" variant="outlined" className="contact-panel">
        <h2>Связаться с магазином</h2>
        <p>Телефон: <a href="tel:+74956661314">+7 (495) 666-13-14</a></p>
        <p>Электронная почта: <a href="mailto:support@spookyshop.ru">support@spookyshop.ru</a></p>
        <p>Адрес: {address}</p>
        <Button variant="outlined" onClick={() => setOpen(true)}>Перезвоните мне</Button>
        <iframe className="contact-map" title="Шоурум на Яндекс Картах" src={mapUrl} loading="lazy" allowFullScreen />
        <a href={'https://yandex.ru/maps/?text=' + encodeURIComponent(address)} target="_blank" rel="noreferrer">Открыть в Яндекс Картах ↗</a>
      </Paper>
      <Paper component="section" variant="outlined" className="contact-panel">
        <h2>Обратная связь</h2>
        <ContactForm />
      </Paper>
    </div>
    <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs" aria-labelledby="callback-title">
      <DialogTitle id="callback-title">Заказать обратный звонок</DialogTitle>
      <DialogContent dividers><ContactForm callback onClose={() => setOpen(false)} /></DialogContent>
    </Dialog>
  </>;
}
