import { db } from '../db.js';

export function repository(table) {
    return {
        async list(page, limit, query = db(table)) {
            const total = await query.clone().count({ count: '*' }).first();
            const data = await query.clone().orderBy('id').limit(limit).offset((page - 1) * limit);
            return { data, page, limit, total: Number(total.count) };
        },
        find: id => db(table).where({ id }).first(),
        async create(data) {
            const [row] = await db(table).insert(data).returning('*');
            return row;
        },
        async update(id, data) {
            const [row] = await db(table).where({ id }).update({ ...data, updated_at: db.fn.now() }).returning('*');
            return row;
        },
        remove: id => db(table).where({ id }).delete()
    };
}
