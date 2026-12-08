import cors from 'cors';
import { httpError } from './http.js';

export function configureCors(origins) {
    const allowed = new Set(origins.split(',').map(origin => origin.trim()).filter(Boolean));
    return cors({
        origin(origin, done) {
            if (!origin || allowed.has(origin)) return done(null, true);
            done(httpError(403, 'Этот источник не разрешён'));
        }
    });
}
