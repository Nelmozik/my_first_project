import { httpError, objectBody } from './http.js';

export function itemData(body, fallback) {
    const data = { ...fallback, ...objectBody(body) };
    const title = typeof data.title === 'string' ? data.title.trim() : '';
    const description = data.description ?? '';
    const completed = data.completed ?? false;
    if (!title || title.length > 100) throw httpError(400, 'Название должно содержать от 1 до 100 символов');
    if (typeof description !== 'string' || description.length > 1000) throw httpError(400, 'Описание должно содержать до 1000 символов');
    if (typeof completed !== 'boolean') throw httpError(400, 'completed должно быть логическим значением');
    return { title, description: description.trim(), completed };
}
