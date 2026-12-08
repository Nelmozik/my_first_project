import { pool } from './db.js';
import { itemData } from './item.js';

const columns = 'id, title, description, completed, created_at AS "createdAt"';
const from = async (client, id, lock = false) => (await client.query(
    `SELECT ${columns} FROM items WHERE id = $1${lock ? ' FOR UPDATE' : ''}`, [id])).rows[0];
const update = async (client, id, item) => (await client.query(
    `UPDATE items SET title = $1, description = $2, completed = $3 WHERE id = $4 RETURNING ${columns}`,
    [item.title, item.description, item.completed, id])).rows[0];

export const store = {
    async list() { return (await pool.query(`SELECT ${columns} FROM items ORDER BY id`)).rows; },
    find: id => from(pool, id),
    async create(item) {
        return (await pool.query(`INSERT INTO items (title, description, completed) VALUES ($1, $2, $3) RETURNING ${columns}`,
            [item.title, item.description, item.completed])).rows[0];
    },
    replace: (id, values) => update(pool, id, values),
    async patch(id, changes) {
        const client = await pool.connect();
        try {
            await client.query('BEGIN');
            const row = await from(client, id, true);
            const updated = row && await update(client, id, itemData(changes, row));
            await client.query('COMMIT');
            return updated;
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally { client.release(); }
    },
    async remove(id) {
        return (await pool.query('DELETE FROM items WHERE id = $1', [id])).rowCount > 0;
    }
};
