import { httpError, objectBody } from './http.js';

export const issuer = 'auth-practice';
export const audience = 'auth-practice-api';
export function readSecret() {
    const secret = process.env.JWT_SECRET;
    if (!secret || Buffer.byteLength(secret) < 32) throw new Error('Укажите JWT_SECRET длиной не менее 32 байт');
    return secret;
}

export function credentials(body) {
    const data = objectBody(body);
    const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw httpError(400, 'Укажите корректный email');
    if (typeof data.password !== 'string' || data.password.length < 8 || Buffer.byteLength(data.password) > 72) {
        throw httpError(400, 'Пароль — от 8 символов и не длиннее 72 байт');
    }
    return { email, password: data.password };
}
