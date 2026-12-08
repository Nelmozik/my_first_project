import { itemData } from './item.js';

const items = new Map([
    [1, { id: 1, title: 'Проверить рабочий список', description: 'Попробуйте изменить задачу или добавить свою.', completed: false, createdAt: new Date().toISOString() }]
]);
let nextId = 2;

export const store = {
    list: () => [...items.values()],
    find: id => items.get(id),
    create(values) {
        const item = { id: nextId++, ...values, createdAt: new Date().toISOString() };
        items.set(item.id, item);
        return item;
    },
    replace(id, values) {
        if (!items.has(id)) return null;
        const item = { ...items.get(id), ...values };
        items.set(id, item);
        return item;
    },
    patch(id, changes) {
        if (!items.has(id)) return null;
        return this.replace(id, itemData(changes, items.get(id)));
    },
    remove(id) {
        return items.delete(id);
    }
};
