import { finish, httpError, makeApp, objectBody, positiveInt } from './http.js';

const app = makeApp();
const books = new Map();
let nextId = 1;

function requiredText(value, field) {
    if (typeof value !== 'string' || !value.trim()) throw httpError(400, `Заполните поле ${field}`);
    return value.trim();
}

function optionalText(value, field) {
    return value === undefined || value === null || value === '' ? null : requiredText(value, field);
}

function parseBook(body, fallback) {
    const data = objectBody(body);
    const merged = { ...fallback, ...data };
    const book = {
        title: requiredText(merged.title, 'title'),
        author: requiredText(merged.author, 'author'),
        year: merged.year == null ? null : positiveInt(merged.year, 'year'),
        isbn: optionalText(merged.isbn, 'isbn'),
        genre: optionalText(merged.genre, 'genre'),
        available: merged.available ?? true
    };
    if (typeof book.available !== 'boolean') throw httpError(400, 'available должно быть логическим значением');
    return book;
}

function ensureUnique(isbn, id) {
    if (isbn && [...books.values()].some(book => book.isbn === isbn && book.id !== id)) {
        throw httpError(409, 'Книга с таким ISBN уже есть');
    }
}
app.param('id', (req, res, next, rawId) => {
    req.book = books.get(positiveInt(rawId, 'id'));
    if (!req.book) throw httpError(404, 'Книга не найдена');
    next();
});

app.get('/api/books', (req, res) => {
    const { author, genre, year, page: rawPage = '1', limit: rawLimit = '10' } = req.query;
    const page = positiveInt(rawPage, 'page');
    const limit = Math.min(positiveInt(rawLimit, 'limit'), 100);
    const filterYear = year === undefined ? null : positiveInt(year, 'year');
    const contains = (value, filter) => filter === undefined || (value ?? '').toLowerCase().includes(String(filter).toLowerCase());
    const matching = [...books.values()].filter(book => contains(book.author, author) && contains(book.genre, genre) &&
        (filterYear === null || book.year === filterYear));
    const start = (page - 1) * limit;
    res.json({ data: matching.slice(start, start + limit), page, limit, total: matching.length });
});
app.get('/api/books/:id', (req, res) => res.json(req.book));
app.post('/api/books', (req, res) => {
    const data = parseBook(req.body);
    ensureUnique(data.isbn);
    const now = new Date().toISOString();
    const book = { id: nextId++, ...data, createdAt: now, updatedAt: now };
    books.set(book.id, book);
    res.location(`/api/books/${book.id}`).status(201).json(book);
});
function update(req, res) {
    if (req.method === 'PATCH' && !Object.keys(objectBody(req.body)).some(key => ['title','author','year','isbn','genre','available'].includes(key))) {
        throw httpError(400, 'Укажите поля для изменения');
    }
    const data = parseBook(req.body, req.method === 'PATCH' ? req.book : undefined);
    ensureUnique(data.isbn, req.book.id);
    const result = { ...req.book, ...data, updatedAt: new Date().toISOString() };
    books.set(result.id, result);
    res.json(result);
}
app.put('/api/books/:id', update);
app.patch('/api/books/:id', update);
app.delete('/api/books/:id', (req, res) => {
    books.delete(req.book.id);
    res.json({ deleted: req.book });
});
finish(app);
app.listen(Number(process.env.PORT ?? 3021), '127.0.0.1');
