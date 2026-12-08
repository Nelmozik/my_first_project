import { readFile } from 'node:fs/promises';
import { pool } from './db.js';

async function migrate() {
    const sql = await readFile(new URL('./migrations/001_items.sql', import.meta.url), 'utf8');
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        await client.query('SELECT pg_advisory_xact_lock($1)', [2517001]);
        await client.query('CREATE TABLE IF NOT EXISTS schema_migrations (version integer PRIMARY KEY)');
        const inserted = await client.query('INSERT INTO schema_migrations (version) VALUES (1) ON CONFLICT DO NOTHING RETURNING version');
        if (inserted.rowCount) await client.query(sql);
        await client.query('COMMIT');
        console.log('Схема базы данных актуальна');
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally { client.release(); }
}

try { await migrate(); }
finally { await pool.end(); }
