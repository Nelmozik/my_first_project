import { httpError } from '../http.js';
import { crud, queryString } from './crud.js';

export default crud([{ id: 1, name: 'Блокнот', price: 240, category: 'stationery', inStock: true }], body => {
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    const inStock = body.inStock ?? true;
    if (!name || !category || !Number.isFinite(body.price) || body.price < 0 || typeof inStock !== 'boolean') {
        throw httpError(400, 'Укажите название, категорию, цену и логический признак наличия');
    }
    return { name, price: body.price, category, inStock };
}, (product, query) => {
    const category = queryString(query.category);
    const min = query.minPrice === undefined ? 0 : Number(query.minPrice);
    const max = query.maxPrice === undefined ? Infinity : Number(query.maxPrice);
    return (!category || queryString(product.category) === category) && product.price >= min && product.price <= max &&
        product.name.toLowerCase().includes(queryString(query.search)) &&
        (query.inStock === undefined || String(product.inStock) === query.inStock);
});
