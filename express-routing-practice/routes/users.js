import { httpError } from '../http.js';
import { crud, queryString } from './crud.js';

export default crud([{ id: 1, name: 'Анна', email: 'anna@example.com', role: 'user' }], body => {
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = queryString(body.email);
    const role = body.role ?? 'user';
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw httpError(400, 'Укажите имя и корректный email');
    if (!['user', 'admin'].includes(role)) throw httpError(400, 'Неизвестная роль');
    return { name, email, role };
}, (user, query) => (!query.role || user.role === query.role) && user.name.toLowerCase().includes(queryString(query.search)), 'email');
