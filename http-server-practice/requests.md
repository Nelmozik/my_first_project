# Примеры запросов

Запустите сервер из корня проекта. Команды приведены для Bash. В Windows используйте Git Bash или импортируйте запросы в Postman.

```bash
BASE=http://127.0.0.1:3019

curl -i "$BASE/api/status"
curl -i "$BASE/api/users"
curl -i "$BASE/api/users/1"
curl -i "$BASE/api/users" -H 'Content-Type: application/json' -d '{"name":"Даша","email":"dasha@example.com"}'
curl -i -X PUT "$BASE/api/users/3" -H 'Content-Type: application/json' -d '{"name":"Дарья","email":"dasha@example.com"}'
curl -i -X DELETE "$BASE/api/users/3"
curl -i "$BASE/api/users/3"
```
