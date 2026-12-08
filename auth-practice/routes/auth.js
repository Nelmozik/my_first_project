import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { rateLimit } from 'express-rate-limit';
import { randomBytes } from 'node:crypto';
import { audience, credentials, issuer } from '../auth-config.js';
import { httpError } from '../http.js';
import { User } from '../models/User.js';

export async function authRoutes(secret) {
    const placeholderHash = await bcrypt.hash(randomBytes(24).toString('hex'), 12);
    const router = Router();
    router.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: 'draft-8',
        legacyHeaders: false, message: { error: 'Слишком много попыток. Повторите позже.' } }));

    router.post('/register', async (req, res) => {
        const { email, password } = credentials(req.body);
        if (req.body.role !== undefined && req.body.role !== 'user') throw httpError(400, 'Доступна роль user');
        try {
            const user = await User.create({ email, password });
            res.status(201).json({ user: User.public(user) });
        } catch (error) {
            if (error.code === 'SQLITE_CONSTRAINT') throw httpError(409, 'Этот email уже используется');
            throw error;
        }
    });
    router.post('/login', async (req, res) => {
        const { email, password } = credentials(req.body);
        const user = await User.byEmail(email);
        const match = await User.verifyPassword(password, user?.password_hash ?? placeholderHash);
        if (!user || !match) throw httpError(401, 'Неверный email или пароль');
        const token = jwt.sign({ email: user.email, role: user.role }, secret, {
            expiresIn: '1h', subject: String(user.id), issuer, audience, algorithm: 'HS256'
        });
        res.set('Cache-Control', 'no-store').json({ token, tokenType: 'Bearer', expiresIn: 3600, user: User.public(user) });
    });
    return router;
}
