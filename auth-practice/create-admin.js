import { credentials } from './auth-config.js';
import { db, migrate } from './db.js';
import { User } from './models/User.js';

try {
    const data = credentials({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD });
    await migrate();
    if (await User.byEmail(data.email)) throw new Error('Учётная запись с таким адресом уже существует');
    const admin = await User.create({ ...data, role: 'admin' });
    console.log(`Создан администратор #${admin.id}`);
} finally {
    await db.destroy();
}
