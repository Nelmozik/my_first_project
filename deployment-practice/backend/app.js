import { configureCors } from './cors.js';
import { pool } from './db.js';
import { finish, makeApp } from './http.js';
import { registerItems } from './routes.js';
import { store } from './store.js';

const isProduction = process.env.NODE_ENV === 'production';
const origins = process.env.FRONTEND_ORIGINS ?? (isProduction ? '' : 'http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173');
const app = makeApp();
app.use(configureCors(origins));
app.get('/health', async (req, res) => {
    await pool.query('SELECT 1 FROM items LIMIT 1');
    res.json({ status: 'ok' });
});
registerItems(app, store);
finish(app);
const server = app.listen(Number(process.env.PORT ?? 3025), isProduction ? '0.0.0.0' : '127.0.0.1');
function shutdown() {
    server.close(async () => { await pool.end(); });
}
process.once('SIGTERM', shutdown);
process.once('SIGINT', shutdown);
