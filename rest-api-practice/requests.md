# Примеры запросов

Запустите сервер из корня проекта. Команды приведены для Bash. В Windows используйте Git Bash или импортируйте запросы в Postman.

```bash
BASE=http://127.0.0.1:3021

curl -i "$BASE/api/books" -H 'Content-Type: application/json' -d '{"title":"JavaScript","author":"Иван Иванов","year":2023,"isbn":"demo-21","genre":"Учебник"}'
curl -i "$BASE/api/books?year=2023&page=1&limit=5"
curl -i "$BASE/api/books/1"
curl -i -X PUT "$BASE/api/books/1" -H 'Content-Type: application/json' -d '{"title":"JavaScript. Издание 2","author":"Иван Иванов","year":2024}'
curl -i -X PATCH "$BASE/api/books/1" -H 'Content-Type: application/json' -d '{"available":false}'
curl -i -X DELETE "$BASE/api/books/1"
curl -i "$BASE/api/books/1"
```
