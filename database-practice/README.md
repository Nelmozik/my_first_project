# ПР №22. Библиотека на SQLite

Из папки проекта выполните `npm ci`, `npm run migrate`, `npm run seed`, `npm start`. Сервер запускается на порту 3022. По умолчанию используется файл `database.db`, другой путь можно указать в переменной `DB_FILE`. Повторный запуск seed сохраняет созданные записи.

Таблица `books` ссылается на обязательного автора из `authors` и необязательную категорию из `categories`. Удаление автора с книгами запрещено. ISBN уникален. В списках можно задавать `page` и `limit`.

- `GET, POST /api/books` и `GET, PUT, DELETE /api/books/:id`
- `GET, POST /api/authors` и `GET, PUT, DELETE /api/authors/:id`
- `GET /api/authors/:id/books` и `GET /api/categories`

Некорректный ввод возвращает 400, отсутствующая запись — 404, конфликт ограничений БД — 409. Примеры в `requests.md`.
