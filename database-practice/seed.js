import { db, migrate } from './db.js';
import { seed } from './seeds/initial_data.js';

try {
    await migrate();
    await seed(db);
    console.log('Демонстрационные книги добавлены');
} finally {
    await db.destroy();
}
