// === АСИНХРОННЫЕ ОПЕРАЦИИ - ОСНОВНЫЕ ЗАДАНИЯ (ПР №13) ===

// ЗАДАНИЕ 1: Основы промисов

// 1.1. Создайте функцию createBasicPromise, которая возвращает промис
function createBasicPromise(shouldResolve = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldResolve) {
                resolve('Успех!');
            } else {
                reject(new Error('Ошибка!'));
            }
        }, 1000);
    });
}

// 1.2. Создайте функцию handleBasicPromise, которая обрабатывает промис
function handleBasicPromise() {
    setLoadingState('basic-promise', true);
    return createBasicPromise(true)
        .then((result) => {
            displayOutput('promise-output', `Результат базового промиса: ${result}`);
            return result;
        })
        .catch((error) => {
            displayOutput('promise-output', `Ошибка: ${error.message}`, true);
        })
        .finally(() => {
            setLoadingState('basic-promise', false);
        });
}

// 1.3. Создайте функцию createPromiseChain, которая демонстрирует цепочку промисов
function createPromiseChain() {
    setLoadingState('promise-chain', true);
    const log = [];

    const step = (value, label) => new Promise((resolve) => {
        setTimeout(() => {
            log.push(`${label}: ${value}`);
            resolve(value);
        }, 500);
    });

    return step(10, 'Шаг 1 (начальное значение)')
        .then((val) => step(val * 2, 'Шаг 2 (умножение на 2)'))
        .then((val) => step(val + 5, 'Шаг 3 (прибавление 5)'))
        .then((finalVal) => {
            log.push(`Итог цепочки: ${finalVal}`);
            displayOutput('promise-output', log.join('\n'));
            return finalVal;
        })
        .catch((error) => {
            displayOutput('promise-output', `Ошибка в цепочке: ${error.message}`, true);
        })
        .finally(() => {
            setLoadingState('promise-chain', false);
        });
}

// 1.4. Создайте функцию handlePromiseError, которая обрабатывает ошибки в промисах
function handlePromiseError() {
    setLoadingState('promise-error', true);
    return createBasicPromise(false)
        .then((res) => {
            displayOutput('promise-output', res);
        })
        .catch((error) => {
            displayOutput('promise-output', `Перехвачена ошибка промиса: ${error.message}`, true);
        })
        .finally(() => {
            setLoadingState('promise-error', false);
        });
}

// 1.5. Создайте функцию setupPromiseEvents, которая настраивает обработчики
function setupPromiseEvents() {
    const basicBtn = document.getElementById('basic-promise');
    const chainBtn = document.getElementById('promise-chain');
    const errorBtn = document.getElementById('promise-error');

    if (basicBtn) basicBtn.addEventListener('click', handleBasicPromise);
    if (chainBtn) chainBtn.addEventListener('click', createPromiseChain);
    if (errorBtn) errorBtn.addEventListener('click', handlePromiseError);
}

// ЗАДАНИЕ 2: Async/Await

// 2.1. Создайте функцию basicAsyncAwait, которая использует async/await
async function basicAsyncAwait() {
    setLoadingState('basic-async', true);
    try {
        const result = await createBasicPromise(true);
        await delayWithPromise(300);
        displayOutput('async-output', `Async/Await результат (после доп. задержки 300мс): ${result}`);
        return result;
    } catch (error) {
        displayOutput('async-output', `Ошибка: ${error.message}`, true);
    } finally {
        setLoadingState('basic-async', false);
    }
}

// 2.2. Создайте функцию handleAsyncError с try/catch
async function handleAsyncError() {
    setLoadingState('async-error', true);
    try {
        await createBasicPromise(false);
    } catch (error) {
        displayOutput('async-output', `Перехвачено в try/catch: ${error.message}`, true);
    } finally {
        setLoadingState('async-error', false);
    }
}

// 2.3. Создайте функцию parallelAsyncExecution для параллельного выполнения
async function parallelAsyncExecution() {
    setLoadingState('async-parallel', true);
    const start = Date.now();
    try {
        const results = await Promise.all([
            delayWithPromise(500).then(() => 'Задача A (500мс)'),
            delayWithPromise(800).then(() => 'Задача B (800мс)'),
            delayWithPromise(400).then(() => 'Задача C (400мс)')
        ]);
        const elapsed = Date.now() - start;
        displayOutput('async-output', `Параллельно выполнено за ${elapsed}мс:\n${results.join('\n')}`);
        return results;
    } catch (error) {
        displayOutput('async-output', `Ошибка параллельного выполнения: ${error.message}`, true);
    } finally {
        setLoadingState('async-parallel', false);
    }
}

// 2.4. Создайте функцию setupAsyncEvents, которая настраивает обработчики
function setupAsyncEvents() {
    const basicBtn = document.getElementById('basic-async');
    const errorBtn = document.getElementById('async-error');
    const parallelBtn = document.getElementById('async-parallel');

    if (basicBtn) basicBtn.addEventListener('click', basicAsyncAwait);
    if (errorBtn) errorBtn.addEventListener('click', handleAsyncError);
    if (parallelBtn) parallelBtn.addEventListener('click', parallelAsyncExecution);
}

// ЗАДАНИЕ 3: Работа с внешними API

// 3.1. Создайте функцию fetchUsers, которая загружает пользователей с JSONPlaceholder API
async function fetchUsers() {
    setLoadingState('fetch-users', true);
    const container = document.getElementById('api-data');
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status}`);
        }
        const users = await response.json();
        displayOutput('api-output', `Загружено пользователей: ${users.length}`);
        if (container) {
            container.innerHTML = users.map((user) => `
                <div class="user-card">
                    <h4>${user.name} (@${user.username})</h4>
                    <p>Email: ${user.email}</p>
                    <p>Телефон: ${user.phone}</p>
                    <p>Компания: ${user.company ? user.company.name : '-'}</p>
                </div>
            `).join('');
        }
        return users;
    } catch (error) {
        displayOutput('api-output', `Ошибка загрузки пользователей: ${error.message}`, true);
        if (container) container.innerHTML = '';
    } finally {
        setLoadingState('fetch-users', false);
    }
}

// 3.2. Создайте функцию createPost, которая отправляет POST запрос
async function createPost() {
    setLoadingState('fetch-post', true);
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=UTF-8'
            },
            body: JSON.stringify({
                title: 'Новый асинхронный пост',
                body: 'Пост создан из практической работы №13',
                userId: 1
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status}`);
        }

        const created = await response.json();
        displayOutput('api-output', created);
        return created;
    } catch (error) {
        displayOutput('api-output', `Ошибка создания поста: ${error.message}`, true);
    } finally {
        setLoadingState('fetch-post', false);
    }
}

// 3.3. Создайте функцию testApiError, которая тестирует обработку ошибок API
async function testApiError() {
    setLoadingState('fetch-error', true);
    const messages = [];
    try {
        // 1. Проверка HTTP 404
        const res404 = await fetch('https://jsonplaceholder.typicode.com/non-existent-endpoint-404');
        if (!res404.ok) {
            messages.push(`HTTP ошибка перехвачена: статус ${res404.status} (${res404.statusText || 'Not Found'})`);
        }

        // 2. Проверка сетевой ошибки
        try {
            await fetch('https://invalid-domain-123456789.local/data');
        } catch (netErr) {
            messages.push(`Сетевая ошибка перехвачена: ${netErr.name} — ${netErr.message}`);
        }

        displayOutput('api-output', messages.join('\n'), true);
    } catch (error) {
        displayOutput('api-output', `Неожиданная ошибка: ${error.message}`, true);
    } finally {
        setLoadingState('fetch-error', false);
    }
}

// 3.4. Создайте функцию setupApiEvents, которая настраивает обработчики API
function setupApiEvents() {
    const usersBtn = document.getElementById('fetch-users');
    const postBtn = document.getElementById('fetch-post');
    const errorBtn = document.getElementById('fetch-error');

    if (usersBtn) usersBtn.addEventListener('click', fetchUsers);
    if (postBtn) postBtn.addEventListener('click', createPost);
    if (errorBtn) errorBtn.addEventListener('click', testApiError);
}

// ЗАДАНИЕ 4: Асинхронные таймеры

let intervalId = null;
let intervalCounter = 0;

// 4.1. Создайте функцию startAsyncInterval, которая запускает асинхронный интервал
async function startAsyncInterval() {
    if (intervalId !== null) return;

    const output = document.getElementById('interval-output');
    intervalId = setInterval(async () => {
        await delayWithPromise(10);
        intervalCounter += 1;
        if (output) {
            output.textContent = `Интервал: ${intervalCounter}`;
        }
    }, 1000);
}

// 4.2. Создайте функцию stopAsyncInterval, которая останавливает интервал
function stopAsyncInterval() {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }
    intervalCounter = 0;
    const output = document.getElementById('interval-output');
    if (output) {
        output.textContent = 'Интервал: 0';
    }
}

// 4.3. Создайте функцию delayWithPromise, которая создает задержку с промисом
function delayWithPromise(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// 4.4. Создайте функцию testDelay, которая тестирует задержку
async function testDelay() {
    setLoadingState('delay-promise', true);
    try {
        displayOutput('timer-output', 'Таймер: старт последовательности (0%)');
        await delayWithPromise(500);
        displayOutput('timer-output', 'Таймер: шаг 1 завершен через 500мс (33%)');
        await delayWithPromise(500);
        displayOutput('timer-output', 'Таймер: шаг 2 завершен через 1000мс (66%)');
        await delayWithPromise(500);
        displayOutput('timer-output', 'Таймер: последовательность завершена через 1500мс (100%)');
    } finally {
        setLoadingState('delay-promise', false);
    }
}

// 4.5. Создайте функцию setupTimerEvents, которая настраивает обработчики таймеров
function setupTimerEvents() {
    const startBtn = document.getElementById('start-interval');
    const stopBtn = document.getElementById('stop-interval');
    const delayBtn = document.getElementById('delay-promise');

    if (startBtn) startBtn.addEventListener('click', startAsyncInterval);
    if (stopBtn) stopBtn.addEventListener('click', stopAsyncInterval);
    if (delayBtn) delayBtn.addEventListener('click', testDelay);
}

// ЗАДАНИЕ 5: Обработка ошибок

// 5.1. Создайте функцию asyncTryCatch, которая демонстрирует try/catch с async
async function asyncTryCatch() {
    setLoadingState('try-catch', true);
    const logs = [];
    try {
        // Внешняя операция
        await delayWithPromise(200);
        logs.push('1. Инициализация прошла успешно');

        try {
            // Внутренняя операция с ошибкой TypeError
            throw new TypeError('Неверный тип данных от сервера');
        } catch (innerError) {
            if (innerError instanceof TypeError) {
                logs.push(`2. Внутренний catch (TypeError): ${innerError.message} — применен fallback`);
            } else {
                throw innerError;
            }
        }

        // Еще одна операция, бросающая RangeError во внешний блок
        throw new RangeError('Индекс вне допустимого диапазона');
    } catch (outerError) {
        logs.push(`3. Внешний catch (${outerError.name}): ${outerError.message}`);
        displayOutput('error-output', logs.join('\n'), true);
    } finally {
        setLoadingState('try-catch', false);
    }
}

// 5.2. Создайте функцию handleMultipleErrors, которая обрабатывает множественные ошибки
async function handleMultipleErrors() {
    setLoadingState('multiple-errors', true);
    try {
        const operations = [
            Promise.resolve('Операция 1: ОК'),
            Promise.reject(new Error('Операция 2: сбой сети')),
            Promise.resolve('Операция 3: ОК'),
            Promise.reject(new Error('Операция 4: таймаут'))
        ];

        const settled = await Promise.allSettled(operations);
        const fulfilled = settled.filter((r) => r.status === 'fulfilled');
        const rejected = settled.filter((r) => r.status === 'rejected');

        const report = [
            `Всего операций: ${settled.length}`,
            `Успешно: ${fulfilled.length}`,
            `С ошибкой: ${rejected.length}`,
            'Ошибки: ' + rejected.map((r) => r.reason.message).join('; ')
        ].join('\n');

        displayOutput('error-output', report, rejected.length > 0);
        return { fulfilled: fulfilled.length, rejected: rejected.length };
    } finally {
        setLoadingState('multiple-errors', false);
    }
}

// 5.3. Создайте функцию retryWithBackoff, которая реализует повторные попытки
async function retryWithBackoff(operation, maxRetries = 3, baseDelay = 200) {
    let lastError;
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            return await operation(attempt);
        } catch (error) {
            lastError = error;
            if (attempt < maxRetries) {
                const waitMs = baseDelay * Math.pow(2, attempt - 1);
                await delayWithPromise(waitMs);
            }
        }
    }
    throw lastError;
}

async function testRetryPattern() {
    setLoadingState('retry-pattern', true);
    let attempts = 0;
    try {
        const result = await retryWithBackoff(async (attempt) => {
            attempts = attempt;
            if (attempt < 3) {
                throw new Error(`Сбой на попытке #${attempt}`);
            }
            return `Успех на попытке #${attempt}!`;
        }, 3, 200);

        displayOutput('error-output', `Retry завершен: ${result} (всего попыток: ${attempts})`);
    } catch (error) {
        displayOutput('error-output', `Все попытки исчерпаны: ${error.message}`, true);
    } finally {
        setLoadingState('retry-pattern', false);
    }
}

// 5.4. Создайте функцию setupErrorEvents, которая настраивает обработчики ошибок
function setupErrorEvents() {
    const tryBtn = document.getElementById('try-catch');
    const multiBtn = document.getElementById('multiple-errors');
    const retryBtn = document.getElementById('retry-pattern');

    if (tryBtn) tryBtn.addEventListener('click', asyncTryCatch);
    if (multiBtn) multiBtn.addEventListener('click', handleMultipleErrors);
    if (retryBtn) retryBtn.addEventListener('click', testRetryPattern);
}

// ЗАДАНИЕ 6: Параллельные операции

// 6.1. Создайте функцию demonstratePromiseAll, которая использует Promise.all
async function demonstratePromiseAll() {
    setLoadingState('promise-all', true);
    const start = Date.now();
    try {
        const delays = [300, 600, 450, 200, 500];
        const tasks = delays.map((ms, i) => delayWithPromise(ms).then(() => `Промис #${i + 1} (${ms}мс)`));
        const results = await Promise.all(tasks);
        const elapsed = Date.now() - start;
        displayOutput('parallel-output', `Promise.all выполнен за ${elapsed}мс:\n${results.join('\n')}`);
        return results;
    } catch (error) {
        displayOutput('parallel-output', `Promise.all ошибка: ${error.message}`, true);
    } finally {
        setLoadingState('promise-all', false);
    }
}

// 6.2. Создайте функцию demonstratePromiseRace, которая использует Promise.race
async function demonstratePromiseRace() {
    setLoadingState('promise-race', true);
    const start = Date.now();
    try {
        const winner = await Promise.race([
            delayWithPromise(600).then(() => 'Медленный (600мс)'),
            delayWithPromise(200).then(() => 'Быстрый (200мс)'),
            delayWithPromise(450).then(() => 'Средний (450мс)')
        ]);
        const elapsed = Date.now() - start;
        displayOutput('parallel-output', `Promise.race победитель за ${elapsed}мс: ${winner}\n(в отличие от Promise.all, не ждёт остальные промисы)`);
        return winner;
    } catch (error) {
        displayOutput('parallel-output', `Promise.race ошибка: ${error.message}`, true);
    } finally {
        setLoadingState('promise-race', false);
    }
}

// 6.3. Создайте функцию demonstratePromiseAllSettled, которая использует Promise.allSettled
async function demonstratePromiseAllSettled() {
    setLoadingState('promise-allSettled', true);
    try {
        const results = await Promise.allSettled([
            delayWithPromise(200).then(() => 'Данные профиля'),
            delayWithPromise(300).then(() => Promise.reject(new Error('Сервис уведомлений недоступен'))),
            delayWithPromise(150).then(() => 'Настройки пользователя')
        ]);

        const lines = results.map((item, idx) =>
            item.status === 'fulfilled'
                ? `#${idx + 1} [fulfilled]: ${item.value}`
                : `#${idx + 1} [rejected]: ${item.reason.message}`
        );
        displayOutput('parallel-output', `Promise.allSettled результаты:\n${lines.join('\n')}`);
        return results;
    } finally {
        setLoadingState('promise-allSettled', false);
    }
}

// 6.4. Создайте функцию setupParallelEvents, которая настраивает обработчики
function setupParallelEvents() {
    const allBtn = document.getElementById('promise-all');
    const raceBtn = document.getElementById('promise-race');
    const settledBtn = document.getElementById('promise-allSettled');

    if (allBtn) allBtn.addEventListener('click', demonstratePromiseAll);
    if (raceBtn) raceBtn.addEventListener('click', demonstratePromiseRace);
    if (settledBtn) settledBtn.addEventListener('click', demonstratePromiseAllSettled);
}

// ЗАДАНИЕ 7: Реальные сценарии

// 7.1. Создайте функцию sequentialApiRequests, которая делает последовательные запросы
async function sequentialApiRequests() {
    setLoadingState('sequential-requests', true);
    try {
        const userRes = await fetch('https://jsonplaceholder.typicode.com/users/1');
        if (!userRes.ok) throw new Error(`Ошибка пользователя: ${userRes.status}`);
        const user = await userRes.json();

        const postsRes = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`);
        if (!postsRes.ok) throw new Error(`Ошибка постов: ${postsRes.status}`);
        const posts = await postsRes.json();

        const firstPost = posts[0];
        let comments = [];
        if (firstPost) {
            const commentsRes = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${firstPost.id}`);
            if (!commentsRes.ok) throw new Error(`Ошибка комментариев: ${commentsRes.status}`);
            comments = await commentsRes.json();
        }

        const summary = [
            `1. Пользователь: ${user.name} (${user.email})`,
            `2. Постов найдено: ${posts.length}`,
            `3. Первый пост: "${firstPost ? firstPost.title : 'нет'}"`,
            `4. Комментариев к первому посту: ${comments.length}`
        ].join('\n');

        displayOutput('scenario-output', summary);
        return { user, posts, comments };
    } catch (error) {
        displayOutput('scenario-output', `Ошибка последовательных запросов: ${error.message}`, true);
    } finally {
        setLoadingState('sequential-requests', false);
    }
}

// 7.2. Создайте функцию simulateFileUpload, которая симулирует загрузку файла
async function simulateFileUpload() {
    setLoadingState('upload-simulation', true);
    try {
        updateProgress(0);
        for (let progress = 10; progress <= 100; progress += 10) {
            await delayWithPromise(100);
            updateProgress(progress);
            displayOutput('scenario-output', `Загрузка файла: ${progress}%`);
        }
        displayOutput('scenario-output', 'Файл успешно загружен (100%)!');
    } finally {
        setLoadingState('upload-simulation', false);
    }
}

// 7.3. Создайте функцию createRequestCache, которая кэширует результаты запросов
function createRequestCache() {
    const cache = new Map();

    return async function cachedRequest(url) {
        if (cache.has(url)) {
            return { fromCache: true, data: cache.get(url) };
        }
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status}`);
        }
        const data = await response.json();
        cache.set(url, data);
        return { fromCache: false, data };
    };
}

const cachedApiRequest = createRequestCache();

async function testRequestCache() {
    setLoadingState('cache-requests', true);
    const url = 'https://jsonplaceholder.typicode.com/posts/1';
    try {
        const start1 = performance.now();
        const first = await cachedApiRequest(url);
        const time1 = (performance.now() - start1).toFixed(2);

        const start2 = performance.now();
        const second = await cachedApiRequest(url);
        const time2 = (performance.now() - start2).toFixed(2);

        displayOutput(
            'scenario-output',
            `1-й запрос: fromCache=${first.fromCache} (${time1}мс)\n2-й запрос: fromCache=${second.fromCache} (${time2}мс)\nЗаголовок поста: ${second.data.title}`
        );
    } catch (error) {
        displayOutput('scenario-output', `Ошибка кэширования: ${error.message}`, true);
    } finally {
        setLoadingState('cache-requests', false);
    }
}

// 7.4. Создайте функцию setupRealScenarioEvents, которая настраивает обработчики
function setupRealScenarioEvents() {
    const seqBtn = document.getElementById('sequential-requests');
    const uploadBtn = document.getElementById('upload-simulation');
    const cacheBtn = document.getElementById('cache-requests');

    if (seqBtn) seqBtn.addEventListener('click', sequentialApiRequests);
    if (uploadBtn) uploadBtn.addEventListener('click', simulateFileUpload);
    if (cacheBtn) cacheBtn.addEventListener('click', testRequestCache);
}

// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ

// Функция для вывода результатов с форматированием
function displayOutput(elementId, data, isError = false) {
    const output = document.getElementById(elementId);
    if (!output) return;

    const timestamp = new Date().toLocaleTimeString();
    const content = typeof data === 'object' ? JSON.stringify(data, null, 2) : String(data);

    output.textContent = `[${timestamp}] ${content}`;
    output.className = `output ${isError ? 'error' : 'success'}`;
}

// Функция для обновления прогресс-бара
function updateProgress(percentage) {
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }
}

// Функция для добавления спиннера загрузки
function setLoadingState(buttonId, isLoading) {
    const button = document.getElementById(buttonId);
    if (!button) return;

    if (!button.hasAttribute('data-original-text')) {
        button.setAttribute('data-original-text', button.textContent);
    }

    if (isLoading) {
        button.disabled = true;
        button.innerHTML = '<span class="spinner"></span> Загрузка...';
    } else {
        button.disabled = false;
        button.textContent = button.getAttribute('data-original-text') || button.textContent;
    }
}

// ИНИЦИАЛИЗАЦИЯ ВСЕХ ФУНКЦИЙ
function initializeAsyncOperations() {
    document.querySelectorAll('button').forEach((button) => {
        button.setAttribute('data-original-text', button.textContent);
    });

    setupPromiseEvents();
    setupAsyncEvents();
    setupApiEvents();
    setupTimerEvents();
    setupErrorEvents();
    setupParallelEvents();
    setupRealScenarioEvents();

    console.log('Все асинхронные обработчики инициализированы!');
}

// Запуск инициализации когда DOM загружен
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializeAsyncOperations);
}
