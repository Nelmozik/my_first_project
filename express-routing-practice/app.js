import { makeApp, finish } from './http.js';
import users from './routes/users.js';
import products from './routes/products.js';

const app = makeApp();
app.get('/', (req, res) => res.json({ users: '/api/users', products: '/api/products', status: '/api/status' }));
app.get(['/health', '/api/status'], (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString(), uptime: process.uptime() }));
app.use('/api/users', users);
app.use('/api/products', products);
finish(app);
app.listen(Number(process.env.PORT ?? 3020), '127.0.0.1');
