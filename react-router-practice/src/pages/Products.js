import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../products.js';
export default function Products() {
    return <section><h2>Товары</h2><ul className="items">
        {products.map(product => <li key={product.id}><Link to={product.id}>{product.name}</Link> · {product.price} ₽</li>)}
    </ul></section>;
}
