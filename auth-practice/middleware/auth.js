import jwt from 'jsonwebtoken';
import { audience, issuer } from '../auth-config.js';
import { httpError } from '../http.js';
import { User } from '../models/User.js';

export function authenticate(secret) {
    return async (req, res, next) => {
        const bearer = /^Bearer\s+(\S+)$/i.exec(req.get('Authorization') ?? '');
        let claims;
        try {
            claims = jwt.verify(bearer?.[1] ?? '', secret, { algorithms: ['HS256'], issuer, audience });
            if (typeof claims === 'string' || !/^\d+$/.test(claims.sub)) throw new Error('Invalid subject');
        } catch {
            res.set('WWW-Authenticate', 'Bearer');
            return next(httpError(401, 'Требуется действительный токен'));
        }
        const user = await User.byId(Number(claims.sub));
        if (!user) return next(httpError(401, 'Пользователь не найден'));
        req.user = User.public(user);
        next();
    };
}

export function requireRole(role) {
    return (req, res, next) => next(req.user?.role === role ? undefined : httpError(403, 'Недостаточно прав'));
}
