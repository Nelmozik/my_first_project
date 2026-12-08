import { configureCors } from './cors.js';
import { finish, makeApp } from './http.js';
import { registerItems } from './routes.js';
import { store } from './store.js';

const app = makeApp();
app.use(configureCors(process.env.FRONTEND_ORIGINS ?? 'http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173'));
app.get('/health', (req, res) => res.json({ status: 'ok' }));
registerItems(app, store);
finish(app);
app.listen(Number(process.env.PORT ?? 3024), '127.0.0.1');
