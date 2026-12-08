import React from 'react';
import { Link, useLocation } from 'react-router-dom';
export default function ContactSuccess() {
    const { state } = useLocation();
    return <section>
        <h2>{state?.name ? 'Сообщение отправлено' : 'Контактная форма'}</h2>
        {state?.name && <p>Спасибо, {state.name}!</p>}
        <Link to="/contact">Вернуться к контактам</Link>
    </section>;
}
