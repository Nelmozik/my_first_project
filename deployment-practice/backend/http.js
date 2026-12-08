import express from 'express';

export function makeApp() {
    const app = express();
    app.disable('x-powered-by');
    app.use((req, res, next) => {
        const started = Date.now();
        res.on('finish', () => console.log(req.method, req.path, res.statusCode, `${Date.now() - started}ms`));
        next();
    });
    app.use(express.json({ limit: '32kb' }));
    return app;
}

export function finish(app) {
    app.use((req, res) => res.status(404).json({ error: 'Маршрут не найден' }));
    app.use((error, req, res, next) => {
        if (res.headersSent) return next(error);
        const status = error.status >= 400 && error.status < 500 ? error.status : 500;
        if (status === 500) console.error(error);
        res.status(status).json({ error: status === 500 ? 'Внутренняя ошибка сервера' :
            error.type === 'entity.parse.failed' ? 'Некорректный JSON' : error.message });
    });
}

export function httpError(status, message) {
    return Object.assign(new Error(message), { status });
}

export function objectBody(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw httpError(400, 'Ожидается объект JSON');
    return body;
}

export function positiveInt(value, name) {
    if (!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value)) || Number(value) < 1) {
        throw httpError(400, `${name}: требуется положительное целое число`);
    }
    return Number(value);
}
