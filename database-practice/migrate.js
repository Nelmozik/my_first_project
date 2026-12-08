import { db, migrate } from './db.js';

try {
    const [batch, files] = await migrate();
    console.log(`Миграции выполнены: пакет ${batch}, файлов ${files.length}`);
} finally {
    await db.destroy();
}
