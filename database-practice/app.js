import { db, migrate } from './db.js';
import { finish, httpError, makeApp, objectBody, positiveInt } from './http.js';
import { Author } from './models/Author.js';
import { Book } from './models/Book.js';

const app = makeApp();

function pageOf(req) {
    const page = positiveInt(req.query.page ?? 1, 'page');
    const limit = Math.min(positiveInt(req.query.limit ?? 10, 'limit'), 100);
    if (!Number.isSafeInteger((page - 1) * limit)) throw httpError(400, 'Слишком большой номер страницы');
    return [page, limit];
}

function text(value, field, optional = false) {
    if (optional && (value == null || value === '')) return null;
    if (typeof value !== 'string' || !value.trim()) throw httpError(400, `Заполните поле ${field}`);
    return value.trim();
}

function nullableNumber(value, field) {
    return value == null ? null : positiveInt(value, field);
}

function bookData(body) {
    const data = objectBody(body);
    return {
        title: text(data.title, 'title'), author_id: positiveInt(data.author_id, 'author_id'),
        category_id: nullableNumber(data.category_id, 'category_id'), isbn: text(data.isbn, 'isbn', true),
        year: nullableNumber(data.year, 'year')
    };
}

function authorData(body) {
    const data = objectBody(body);
    return { name: text(data.name, 'name'), bio: text(data.bio, 'bio', true), birth_year: nullableNumber(data.birth_year, 'birth_year') };
}

function found(row) {
    if (!row) throw httpError(404, 'Запись не найдена');
    return row;
}

function crud(path, model, parse) {
    app.get(path, async (req, res) => res.json(await model.list(...pageOf(req))));
    app.get(path + '/:id', async (req, res) => res.json(found(await model.find(positiveInt(req.params.id, 'id')))));
    app.post(path, async (req, res) => {
        const item = await model.create(parse(req.body));
        res.location(`${path}/${item.id}`).status(201).json(item);
    });
    app.put(path + '/:id', async (req, res) => {
        const id = positiveInt(req.params.id, 'id');
        res.json(found(await model.update(id, parse(req.body))));
    });
    app.delete(path + '/:id', async (req, res) => {
        await model.remove(positiveInt(req.params.id, 'id')).then(found);
        res.status(204).end();
    });
}
crud('/api/books', Book, bookData);
crud('/api/authors', Author, authorData);
app.get('/api/authors/:id/books', async (req, res) => {
    res.json(found(await Author.books(positiveInt(req.params.id, 'id'), ...pageOf(req))));
});
app.get('/api/categories', async (req, res) => res.json(await db('categories').orderBy('id')));
app.use((error, req, res, next) => {
    if (error.code === 'SQLITE_CONSTRAINT') {
        return next(httpError(409, 'Проверьте уникальность ISBN и связи с автором или категорией'));
    }
    next(error);
});
finish(app);
await migrate();
app.listen(Number(process.env.PORT ?? 3022), '127.0.0.1');
