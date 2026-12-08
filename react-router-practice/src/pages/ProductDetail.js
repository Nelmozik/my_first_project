import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { products } from '../products.js';
import NotFound from './NotFound.js';
export default function ProductDetail() {
    const { id } = useParams();
    const product = products.find(item => item.id === id);
    if (!product) return <NotFound message="Товар не найден" />;
    return <section><h2>{product.name}</h2><p>{product.description}</p><p>{product.price} ₽</p><Link to="/products">К товарам</Link></section>;
}
