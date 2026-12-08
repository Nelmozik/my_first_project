import { readFile } from 'node:fs/promises';
import { readBody, routes, start } from './server.js';

const publicFiles = new Map([
    ['/', ['client.html', 'text/html']],
    ['/client.html', ['client.html', 'text/html']],
    ['/client.js', ['client.js', 'text/javascript']],
    ['/style.css', ['style.css', 'text/css']]
]);

async function log(req, res, next) {
    const startTime = Date.now();
    res.on('finish', () => console.log(req.method, new URL(req.url, 'http://localhost').pathname, res.statusCode, Date.now() - startTime, 'ms'));
    await next();
}

async function staticFiles(req, res, next) {
    const file = publicFiles.get(new URL(req.url, 'http://localhost').pathname);
    if (!file || !['GET', 'HEAD'].includes(req.method)) return next();
    const [name, type] = file;
    const data = await readFile(new URL('./public/' + name, import.meta.url));
    res.writeHead(200, { 'Content-Type': type + '; charset=utf-8', 'Content-Length': data.length });
    res.end(req.method === 'HEAD' ? undefined : data);
}

async function parseJson(req, res, next) {
    if (['POST', 'PUT'].includes(req.method) && /^\/api\/users(?:\/\d+)?$/.test(new URL(req.url, 'http://localhost').pathname)) {
        req.body = await readBody(req);
    }
    await next();
}

const middleware = [log, staticFiles, parseJson, routes];
start((req, res) => {
    const run = index => middleware[index](req, res, () => run(index + 1));
    return run(0);
}, 3119);
