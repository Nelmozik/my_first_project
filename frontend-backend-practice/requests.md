# Примеры запросов

Запустите сервер из корня проекта. Команды приведены для Bash. В Windows используйте Git Bash или импортируйте запросы в Postman.

```bash
BASE=http://127.0.0.1:3024

curl -i "$BASE/api/items"
curl -i "$BASE/api/items" -H 'Content-Type: application/json' -d '{"title":"Проверить API","description":"Демонстрационная задача"}'
# Подставьте id из ответа POST.
ITEM=2
curl -i "$BASE/api/items/$ITEM"
curl -i -X PATCH "$BASE/api/items/$ITEM" -H 'Content-Type: application/json' -d '{"completed":true}'
curl -i -X DELETE "$BASE/api/items/$ITEM"
```
