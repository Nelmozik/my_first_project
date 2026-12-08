# ПР №23. Аутентификация и авторизация

Выполните `npm ci`. Скопируйте `.env.example` в `.env` и заполните `JWT_SECRET`. Случайное значение можно сгенерировать командой `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Выполните `npm run migrate` и `npm start`. Сервер доступен на порту 3023.

- `POST /api/auth/register` принимает email и пароль, присваивает роль `user`.
- `POST /api/auth/login` возвращает токен на час.
- `GET /api/protected` принимает `Authorization: Bearer <token>`.
- `GET /api/admin` дополнительно проверяет роль `admin`.

Для создания учебного администратора в локальном окружении задайте `ADMIN_EMAIL` и `ADMIN_PASSWORD`, затем выполните `node --env-file-if-exists=.env create-admin.js`. Учетные данные хранятся локально. Примеры вызовов в `requests.md`.
