# Примеры запросов

Запустите сервер из корня проекта. Команды приведены для Bash. В Windows используйте Git Bash или импортируйте запросы в Postman.

```bash
BASE=http://127.0.0.1:3020

curl -i "$BASE/health"
curl -i "$BASE/api/users?role=user"
curl -i "$BASE/api/products?category=stationery&maxPrice=300"
curl -i "$BASE/api/users" -H 'Content-Type: application/json' -d '{"name":"Роман","email":"roman@example.com"}'
curl -i -X PUT "$BASE/api/users/2" -H 'Content-Type: application/json' -d '{"name":"Роман М.","email":"roman@example.com"}'
curl -i -X DELETE "$BASE/api/users/2"
curl -i "$BASE/api/products" -H 'Content-Type: application/json' -d '{"name":"Линейка","price":80,"category":"stationery"}'
curl -i "$BASE/api/products/2"
```
