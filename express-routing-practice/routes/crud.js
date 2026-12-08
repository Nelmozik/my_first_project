import { Router } from 'express';
import { httpError, objectBody, positiveInt } from '../http.js';

export function crud(initial, parse, filter, uniqueField) {
    const router = Router();
    const rows = new Map(initial.map(item => [item.id, item]));
    let nextId = Math.max(0, ...rows.keys()) + 1;
    router.param('id', (req, res, next, value) => {
        req.item = rows.get(positiveInt(value, 'id'));
        if (!req.item) throw httpError(404, 'Запись не найдена');
        next();
    });
    function checkUnique(item) {
        if (uniqueField && [...rows.values()].some(row => row.id !== item.id && row[uniqueField] === item[uniqueField])) {
            throw httpError(409, `Поле ${uniqueField} уже используется`);
        }
    }

    router.get('/', (req, res) => {
        const data = [...rows.values()].filter(item => filter(item, req.query));
        res.json({ data, total: data.length });
    });
    router.get('/:id', (req, res) => res.json(req.item));
    router.post('/', (req, res) => {
        const item = { ...parse(objectBody(req.body)), id: nextId, createdAt: new Date().toISOString() };
        checkUnique(item);
        nextId++;
        rows.set(item.id, item);
        res.location(`${req.baseUrl}/${item.id}`).status(201).json(item);
    });
    router.put('/:id', (req, res) => {
        const item = { ...req.item, ...parse({ ...req.item, ...objectBody(req.body) }), updatedAt: new Date().toISOString() };
        checkUnique(item);
        rows.set(item.id, item);
        res.json(item);
    });
    router.delete('/:id', (req, res) => {
        rows.delete(req.item.id);
        res.status(204).end();
    });
    return router;
}

export function queryString(value) {
    return typeof value === 'string' ? value.trim().toLowerCase() : '';
}
