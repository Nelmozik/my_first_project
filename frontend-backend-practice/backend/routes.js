import { httpError, positiveInt } from './http.js';
import { itemData } from './item.js';

function found(item) {
    if (!item) throw httpError(404, 'Задача не найдена');
    return item;
}

export function registerItems(app, store) {
    app.get('/api/items', async (req, res) => res.json(await store.list()));
    app.get('/api/items/:id', async (req, res) => res.json(found(await store.find(positiveInt(req.params.id, 'id')))));
    app.post('/api/items', async (req, res) => {
        const item = await store.create(itemData(req.body));
        res.location(`/api/items/${item.id}`).status(201).json(item);
    });
    app.put('/api/items/:id', async (req, res) => {
        res.json(found(await store.replace(positiveInt(req.params.id, 'id'), itemData(req.body))));
    });
    app.patch('/api/items/:id', async (req, res) => {
        res.json(found(await store.patch(positiveInt(req.params.id, 'id'), req.body)));
    });
    app.delete('/api/items/:id', async (req, res) => {
        found(await store.remove(positiveInt(req.params.id, 'id')));
        res.status(204).end();
    });
}
