import pg from 'pg';

if (!process.env.DATABASE_URL) throw new Error('Укажите DATABASE_URL в окружении');
export const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    connectionTimeoutMillis: 10000
});
pool.on('error', error => console.error('Ошибка соединения PostgreSQL:', error.message));
