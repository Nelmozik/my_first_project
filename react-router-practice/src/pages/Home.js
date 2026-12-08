import React from 'react';
import { Link } from 'react-router-dom';
export default function Home() {
    return <section><h2>Главная</h2><p>Учебный каталог товаров.</p><Link to="/products">Открыть каталог</Link></section>;
}
