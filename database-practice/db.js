import knex from 'knex';
import { fileURLToPath } from 'node:url';

export const db = knex({
    client: 'sqlite3',
    connection: { filename: process.env.DB_FILE || fileURLToPath(new URL('./database.db', import.meta.url)) },
    useNullAsDefault: true,
    pool: {
        min: 1,
        max: 1,
        afterCreate(connection, done) {
            connection.exec('PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;', error => done(error, connection));
        }
    },
    migrations: { directory: fileURLToPath(new URL('./migrations', import.meta.url)) }
});

export const migrate = () => db.migrate.latest();
