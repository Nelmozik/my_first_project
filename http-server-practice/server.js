import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';

let nextId = 3;
let users = [
    { id: 1, name: 'Анна Орлова', email: 'anna@example.com' },
    { id: 2, name: 'Илья Петров', email: 'ilya@example.com' }
];

export function json(res, status, value, headers = {}) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...headers });
    res.end(JSON.stringify(value));
}

function fail(status, message) {
    throw Object.assign(new Error(message), { status });
}

export async function readBody(req) {
    if (req.headers['content-type']?.split(';')[0] !== 'application/json') fail(415, 'Ожидается application/json');
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
        size += chunk.length;
        if (size <= 32768) chunks.push(chunk);
    }
    if (size > 32768) fail(413, 'Слишком большое тело запроса');
    let body;
    try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
    catch { fail(400, 'Некорректный JSON'); }
    if (!body || Array.isArray(body) || typeof body !== 'object') fail(400, 'Ожидается объект JSON');
    return body;
}

function userData(body) {
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail(400, 'Укажите имя и корректный email');
    return { name, email };
}

export async function routes(req, res) {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    const match = /^\/api\/users\/(\d+)$/.exec(pathname);
    const method = req.method;
    if (pathname === '/' && method === 'GET') return json(res, 200, { users: '/api/users', status: '/api/status' });
    if (pathname === '/api/status' && method === 'GET') return json(res, 200, { status: 'ok', uptime: process.uptime() });
    if (pathname === '/api/users') {
        if (method === 'GET') return json(res, 200, users);
        if (method === 'POST') {
            const user = { id: nextId++, ...userData(req.body ?? await readBody(req)) };
            users.push(user);
            return json(res, 201, user, { Location: `/api/users/${user.id}` });
        }
        return json(res, 405, { error: 'Метод не поддерживается' }, { Allow: 'GET, POST' });
    }
    if (match) {
        if (!['GET', 'PUT', 'DELETE'].includes(method)) {
            return json(res, 405, { error: 'Метод не поддерживается' }, { Allow: 'GET, PUT, DELETE' });
        }
        const id = Number(match[1]);
        if (method === 'PUT') {
            const data = userData(req.body ?? await readBody(req));
            const index = users.findIndex(user => user.id === id);
            if (index < 0) fail(404, 'Пользователь не найден');
            users[index] = { id, ...data };
            return json(res, 200, users[index]);
        }
        const user = users.find(user => user.id === id);
        if (!user) fail(404, 'Пользователь не найден');
        if (method === 'DELETE') {
            users = users.filter(item => item.id !== id);
            res.writeHead(204).end();
            return;
        }
        return json(res, 200, user);
    }
    return json(res, 404, { error: 'Маршрут не найден' });
}

export function start(handler = routes, defaultPort = 3019) {
    const server = createServer(async (req, res) => {
        try { await handler(req, res); }
        catch (error) {
            if (error.status) json(res, error.status, { error: error.message });
            else {
                console.error(error);
                json(res, 500, { error: 'Внутренняя ошибка сервера' });
            }
        }
    });
    server.listen(Number(process.env.PORT ?? defaultPort), '127.0.0.1', () => console.log(`http://127.0.0.1:${server.address().port}`));
    return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) start();
