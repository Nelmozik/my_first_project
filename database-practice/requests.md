# Примеры запросов

Запустите сервер из корня проекта. Команды приведены для Bash. В Windows используйте Git Bash или импортируйте запросы в Postman.

```bash
BASE=http://127.0.0.1:3022

curl -i "$BASE/api/books?page=1&limit=5"
curl -i "$BASE/api/categories"
curl -i "$BASE/api/authors" -H 'Content-Type: application/json' -d '{"name":"Новый автор","birth_year":1980}'
# Подставьте значение id из ответа POST.
AUTHOR=2
curl -i "$BASE/api/books" -H 'Content-Type: application/json' -d "{\"title\":\"Новая книга\",\"author_id\":$AUTHOR,\"isbn\":\"demo-new\"}"
BOOK=2
curl -i "$BASE/api/authors/$AUTHOR/books"
curl -i -X PUT "$BASE/api/books/$BOOK" -H 'Content-Type: application/json' -d "{\"title\":\"Новое издание\",\"author_id\":$AUTHOR}"
curl -i -X DELETE "$BASE/api/books/$BOOK"
curl -i -X PUT "$BASE/api/authors/$AUTHOR" -H 'Content-Type: application/json' -d '{"name":"Новое имя"}'
curl -i -X DELETE "$BASE/api/authors/$AUTHOR"
```
