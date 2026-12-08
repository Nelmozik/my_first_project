import React from 'react';
import { useNavigate } from 'react-router-dom';
export default function Contact() {
    const navigate = useNavigate();
    function submit(event) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = String(data.get('name')).trim();
        if (name && String(data.get('message')).trim()) navigate('/contact/success', { state: { name } });
    }
    return <section><h2>Контакты</h2><form onSubmit={submit}>
        <label>Имя<input name="name" required /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Сообщение<textarea name="message" required /></label>
        <button>Отправить</button>
    </form></section>;
}
