# ПР №25. Подготовка приложения к деплою

В этой работе приложение из №24 хранит задачи в PostgreSQL. `backend` и `frontend` собираются и запускаются независимо.

## Локальная проверка

1. Создайте тестовую PostgreSQL-базу. В `backend` скопируйте `.env.example` в `.env` и задайте строку подключения `DATABASE_URL`.
2. В `backend` выполните `npm ci`, `npm run migrate` и `npm start`. Проверьте `http://127.0.0.1:3025/health`.
3. Во втором терминале перейдите в `frontend`. Скопируйте `.env.example` в `.env`, затем выполните `npm ci`, `npm run build` и `npm run preview`. Откройте адрес из терминала.
4. Создайте и обновите задачу. Перезапустите API и проверьте, что запись сохранилась.

## Backend на Render

Подключите репозиторий `Nelmozik/my_first_project` к Web Service и задайте Root Directory `deployment-practice/backend`. Подключите PostgreSQL в том же регионе. Задайте окружение `NODE_ENV=production`, `DATABASE_URL` и `FRONTEND_ORIGINS` с адресом фронтенда без завершающего слеша. Render задаёт `PORT` сам. Build Command — `npm ci`, Start Command — `npm run migrate && npm start`, Health Check Path — `/health`.

Для настройки через Blueprint укажите путь `deployment-practice/render.yaml`. Он описывает Web Service и PostgreSQL. Введите точный адрес фронтенда в `FRONTEND_ORIGINS` при создании Blueprint. [Документация Render Blueprint](https://render.com/docs/blueprint-spec)

Миграция идемпотентна. Приложение использует PostgreSQL вместо файловой БД, поскольку файловая система бесплатного Web Service не сохраняет изменения при перезапуске. У бесплатной базы Render ограниченный срок жизни. [Документация бесплатных сервисов Render](https://render.com/docs/free)

## Frontend на Netlify или Vercel

Задайте базовую директорию `deployment-practice/frontend`. Конфигурации лежат в `netlify.toml` и `vercel.json`. Укажите `VITE_API_URL=https://<домен-API>/api` и пересоберите сайт. Для SPA настроен возврат `index.html` по внутренним адресам. После публикации добавьте точный HTTPS-адрес фронтенда в `FRONTEND_ORIGINS` бэкенда и проверьте создание, редактирование и удаление задач. [Документация Netlify для Vite](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/)

Для диагностики проверьте логи Render и запрос `GET /health`. При ошибке CORS сравните заголовок Origin из DevTools со значением `FRONTEND_ORIGINS`. При 404 у API проверьте суффикс `/api` у `VITE_API_URL`.

## Локальная проверка production-сборки

![Production-сборка приложения](screenshots/production.png)
