import { readSecret } from './auth-config.js';
import { migrate } from './db.js';
import { finish, makeApp } from './http.js';
import { authenticate, requireRole } from './middleware/auth.js';
import { authRoutes } from './routes/auth.js';

const secret = readSecret();
await migrate();
const app = makeApp();
const protectedRoute = authenticate(secret);
app.use('/api/auth', await authRoutes(secret));
app.get('/api/protected', protectedRoute, (req, res) => res.json({ user: req.user }));
app.get('/api/admin', protectedRoute, requireRole('admin'), (req, res) => res.json({ message: 'Раздел администратора' }));
finish(app);
app.listen(Number(process.env.PORT ?? 3023), '127.0.0.1');
