import React from 'react';
import { Link } from 'react-router-dom';
export default function NotFound({ message = 'Страница не найдена' }) {
    return <section><h2>{message}</h2><Link to="/">На главную</Link></section>;
}
