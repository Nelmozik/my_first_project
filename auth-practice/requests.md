# Примеры запросов

Запустите сервер из корня проекта. Команды приведены для Bash. В Windows используйте Git Bash или импортируйте запросы в Postman.

```bash
BASE=http://127.0.0.1:3023

curl -i "$BASE/api/auth/register" -H 'Content-Type: application/json' -d '{"email":"student@example.com","password":"practice-password-23"}'
curl -i "$BASE/api/auth/login" -H 'Content-Type: application/json' -d '{"email":"student@example.com","password":"practice-password-23"}'
# Скопируйте значение token из ответа login в переменную TOKEN.
TOKEN='paste-token-here'
curl -i "$BASE/api/protected"
curl -i "$BASE/api/protected" -H "Authorization: Bearer $TOKEN"
curl -i "$BASE/api/admin" -H "Authorization: Bearer $TOKEN"
```
