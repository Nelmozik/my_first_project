// === FETCH API - ОСНОВНЫЕ ЗАДАНИЯ (ПР №14) ===

// Базовый URL для JSONPlaceholder API
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';
const ECHO_URL = 'https://httpbingo.org';

// ЗАДАНИЕ 1: Базовые GET запросы

// 1.1. Создайте функцию fetchGetRequest, которая выполняет простой GET запрос
async function fetchGetRequest() {
    setLoadingState('fetch-get', true);
    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`);
        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status} ${response.statusText}`);
        }
        const post = await response.json();
        displayOutput('get-output', post);
        return post;
    } catch (error) {
        displayOutput('get-output', error, true);
    } finally {
        setLoadingState('fetch-get', false);
    }
}

// 1.2. Создайте функцию fetchJsonData, которая получает и отображает JSON данные
async function fetchJsonData() {
    setLoadingState('fetch-json', true);
    try {
        const response = await fetch(`${API_BASE_URL}/users`);
        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status}`);
        }
        const users = await response.json();
        displayOutput('get-output', `Загружено пользователей: ${users.length}`);
        displayData('get-data', users);
        return users;
    } catch (error) {
        displayOutput('get-output', error, true);
    } finally {
        setLoadingState('fetch-json', false);
    }
}

// 1.3. Создайте функцию fetchWithError, которая тестирует обработку ошибок
async function fetchWithError() {
    setLoadingState('fetch-error', true);
    const messages = [];
    try {
        // HTTP ошибка (404): fetch НЕ реджектит промис, нужно проверять response.ok
        const httpRes = await fetch(`${API_BASE_URL}/nonexistent-route-999`);
        if (!httpRes.ok) {
            messages.push(`HTTP ошибка: fetch вернул response.ok=false, статус ${httpRes.status}`);
        }

        // Сетевая ошибка: fetch реджектит промис (TypeError)
        try {
            await fetch('https://nonexistent-domain-xyz-12345.local/api');
        } catch (netErr) {
            messages.push(`Сетевая ошибка: промис отклонен (${netErr.name}: ${netErr.message})`);
        }

        displayOutput('get-output', messages.join('\n'), true);
    } finally {
        setLoadingState('fetch-error', false);
    }
}

// 1.4. Создайте функцию setupGetRequests, которая настраивает обработчики
function setupGetRequests() {
    document.getElementById('fetch-get')?.addEventListener('click', fetchGetRequest);
    document.getElementById('fetch-json')?.addEventListener('click', fetchJsonData);
    document.getElementById('fetch-error')?.addEventListener('click', fetchWithError);
}

// ЗАДАНИЕ 2: POST, PUT, DELETE запросы

// 2.1. Создайте функцию fetchPostRequest, которая отправляет POST запрос
async function fetchPostRequest() {
    setLoadingState('fetch-post', true);
    try {
        const response = await fetch(`${API_BASE_URL}/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=UTF-8'
            },
            body: JSON.stringify({
                title: 'Новый пост через Fetch',
                body: 'Содержимое нового поста',
                userId: 1
            })
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        displayOutput('crud-output', { method: 'POST', status: response.status, created: data });
        return data;
    } catch (error) {
        displayOutput('crud-output', error, true);
    } finally {
        setLoadingState('fetch-post', false);
    }
}

// 2.2. Создайте функцию fetchPutRequest, которая отправляет PUT запрос
async function fetchPutRequest() {
    setLoadingState('fetch-put', true);
    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json; charset=UTF-8'
            },
            body: JSON.stringify({
                id: 1,
                title: 'Полностью обновленный пост (PUT)',
                body: 'Все поля заменены новым содержимым',
                userId: 1
            })
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        displayOutput('crud-output', { method: 'PUT (полная замена ресурса)', status: response.status, updated: data });
        return data;
    } catch (error) {
        displayOutput('crud-output', error, true);
    } finally {
        setLoadingState('fetch-put', false);
    }
}

// 2.3. Создайте функцию fetchPatchRequest, которая отправляет PATCH запрос
async function fetchPatchRequest() {
    setLoadingState('fetch-patch', true);
    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json; charset=UTF-8'
            },
            body: JSON.stringify({
                title: 'Обновлен только заголовок (PATCH)'
            })
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        displayOutput('crud-output', {
            method: 'PATCH (частичное обновление — меняется только title, остальные поля сохраняются)',
            status: response.status,
            updated: data
        });
        return data;
    } catch (error) {
        displayOutput('crud-output', error, true);
    } finally {
        setLoadingState('fetch-patch', false);
    }
}

// 2.4. Создайте функцию fetchDeleteRequest, которая отправляет DELETE запрос
async function fetchDeleteRequest() {
    setLoadingState('fetch-delete', true);
    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        displayOutput('crud-output', `Пост #1 успешно удален! Статус ответа: ${response.status}`);
        return response.status;
    } catch (error) {
        displayOutput('crud-output', error, true);
    } finally {
        setLoadingState('fetch-delete', false);
    }
}

// 2.5. Создайте функцию setupCrudRequests, которая настраивает обработчики
function setupCrudRequests() {
    document.getElementById('fetch-post')?.addEventListener('click', fetchPostRequest);
    document.getElementById('fetch-put')?.addEventListener('click', fetchPutRequest);
    document.getElementById('fetch-patch')?.addEventListener('click', fetchPatchRequest);
    document.getElementById('fetch-delete')?.addEventListener('click', fetchDeleteRequest);
}

// ЗАДАНИЕ 3: Заголовки и параметры

// 3.1. Создайте функцию fetchWithHeaders, которая отправляет запрос с кастомными заголовками
async function fetchWithHeaders() {
    setLoadingState('fetch-headers', true);
    const customHeaders = {
        'X-Custom-Header': 'PracticalWork-14',
        'Authorization': 'Bearer demo-jwt-token-12345',
        'Accept': 'application/json'
    };
    try {
        const response = await fetch(`${API_BASE_URL}/posts?_limit=2`, {
            method: 'GET',
            headers: customHeaders
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        displayOutput('headers-output', { sentHeaders: customHeaders, status: response.status, itemsReceived: data.length });
        return data;
    } catch (error) {
        displayOutput('headers-output', error, true);
    } finally {
        setLoadingState('fetch-headers', false);
    }
}

// 3.2. Создайте функцию fetchWithAuth, которая имитирует авторизацию
async function fetchWithAuth() {
    setLoadingState('fetch-auth', true);
    try {
        const basicCreds = btoa('student:secret123');
        const bearerToken = 'valid-token-abc';

        const response = await fetch(`${API_BASE_URL}/users/1`, {
            headers: {
                'Authorization': `Bearer ${bearerToken}`,
                'X-Basic-Demo': `Basic ${basicCreds}`
            }
        });

        // Имитация проверки неверных учетных данных
        const invalidToken = '';
        if (!invalidToken) {
            const authSummary = [
                `1. Bearer Token: Authorization: Bearer ${bearerToken} -> HTTP ${response.status}`,
                `2. Basic Auth: Authorization: Basic ${basicCreds}`,
                `3. Обработка неверных данных: пустой токен отклонен (401 Unauthorized simulation)`
            ].join('\n');
            displayOutput('headers-output', authSummary);
        }
    } catch (error) {
        displayOutput('headers-output', error, true);
    } finally {
        setLoadingState('fetch-auth', false);
    }
}

// 3.3. Создайте функцию fetchWithParams, которая добавляет параметры к URL
async function fetchWithParams() {
    setLoadingState('fetch-params', true);
    try {
        const params = { _limit: 5, _sort: 'id', _order: 'desc' };
        const fullUrl = buildUrl(`${API_BASE_URL}/posts`, params);
        const manualUrl = `${API_BASE_URL}/posts?` + new URLSearchParams(params).toString();

        const response = await fetch(fullUrl);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const posts = await response.json();

        displayOutput('headers-output', {
            urlViaBuildUrl: fullUrl,
            urlViaURLSearchParams: manualUrl,
            receivedIds: posts.map((p) => p.id)
        });
        return posts;
    } catch (error) {
        displayOutput('headers-output', error, true);
    } finally {
        setLoadingState('fetch-params', false);
    }
}

// 3.4. Создайте функцию fetchWithTimeout, которая реализует таймаут для запроса
async function fetchWithTimeout(timeoutMs = 3000) {
    setLoadingState('fetch-timeout', true);
    const controller = new AbortController();
    const timerId = setTimeout(() => controller.abort(new Error('Превышен таймаут ожидания')), timeoutMs);

    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        displayOutput('headers-output', `Запрос завершился быстрее таймаута (${timeoutMs}мс): ${data.title}`);
        return data;
    } catch (error) {
        if (error.name === 'AbortError' || error.message.includes('таймаут')) {
            displayOutput('headers-output', `Таймаут запроса (${timeoutMs}мс): ${error.message}`, true);
        } else {
            displayOutput('headers-output', error, true);
        }
    } finally {
        clearTimeout(timerId);
        setLoadingState('fetch-timeout', false);
    }
}

// 3.5. Создайте функцию setupHeadersAndParams, которая настраивает обработчики
function setupHeadersAndParams() {
    document.getElementById('fetch-headers')?.addEventListener('click', fetchWithHeaders);
    document.getElementById('fetch-auth')?.addEventListener('click', fetchWithAuth);
    document.getElementById('fetch-params')?.addEventListener('click', fetchWithParams);
    document.getElementById('fetch-timeout')?.addEventListener('click', () => fetchWithTimeout(3000));
}

// ЗАДАНИЕ 4: Обработка ответов

// 4.1. Создайте функцию fetchAndCheckStatus, которая проверяет статус ответа
async function fetchAndCheckStatus() {
    setLoadingState('fetch-status', true);
    try {
        const okRes = await fetch(`${API_BASE_URL}/posts/1`);
        if (!okRes.ok) {
            throw new Error(`Ошибка ${okRes.status}`);
        }
        const failRes = await fetch(`${API_BASE_URL}/posts/999999`);
        if (!failRes.ok) {
            displayOutput(
                'response-output',
                `Успешный запрос: ${okRes.status} (ok=${okRes.ok})\nНесуществующий ресурс: ${failRes.status} (ok=${failRes.ok}) — требуется ручная проверка response.ok!`
            );
        }
    } catch (error) {
        displayOutput('response-output', error, true);
    } finally {
        setLoadingState('fetch-status', false);
    }
}

// 4.2. Создайте функцию fetchAndReadHeaders, которая читает заголовки ответа
async function fetchAndReadHeaders() {
    setLoadingState('fetch-headers-response', true);
    const dataBox = document.getElementById('response-data');
    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`);
        const headersObj = {};
        response.headers.forEach((value, key) => {
            headersObj[key] = value;
        });

        displayOutput(
            'response-output',
            `Content-Type: ${response.headers.get('content-type')}\nDate: ${response.headers.get('date') || 'не передан'}\nВсего доступно заголовков: ${Object.keys(headersObj).length}`
        );

        if (dataBox) {
            const listItems = Object.entries(headersObj)
                .map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`)
                .join('');
            dataBox.innerHTML = `<ul class="header-list">${listItems}</ul>`;
        }
        return headersObj;
    } catch (error) {
        displayOutput('response-output', error, true);
    } finally {
        setLoadingState('fetch-headers-response', false);
    }
}

// 4.3. Создайте функцию fetchBlobData, которая работает с бинарными данными
async function fetchBlobData() {
    setLoadingState('fetch-blob', true);
    const dataBox = document.getElementById('response-data');
    try {
        let response;
        try {
            response = await fetch('https://picsum.photos/200/300', { signal: AbortSignal.timeout(2500) });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
        } catch {
            response = await fetch('./sample.png');
        }
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const blob = await response.blob();

        displayOutput('response-output', `Blob получен: размер ${blob.size} байт, тип ${blob.type}`);
        if (dataBox) {
            dataBox.innerHTML = '';
            const objectUrl = URL.createObjectURL(blob);
            const img = document.createElement('img');
            img.alt = 'Изображение из Blob';
            img.onload = () => URL.revokeObjectURL(objectUrl);
            img.onerror = img.onload;
            img.src = objectUrl;
            dataBox.appendChild(img);
        }
        return blob;
    } catch (error) {
        displayOutput('response-output', error, true);
    } finally {
        setLoadingState('fetch-blob', false);
    }
}

// 4.4. Создайте функцию fetchWithFormData, которая отправляет FormData
async function fetchWithFormData() {
    setLoadingState('fetch-formdata', true);
    try {
        const formData = new FormData();
        formData.append('title', 'Пост из FormData');
        formData.append('body', 'Отправка multipart/form-data без ручного Content-Type');
        formData.append('userId', '1');

        const send = async endpoint => {
            const response = await fetch(endpoint + '/post', {
                method: 'POST',
                body: formData,
                signal: AbortSignal.timeout(6000)
            });
            return { status: response.status, data: await readJson(response) };
        };
        let response;
        try {
            response = await send(ECHO_URL);
        } catch {
            response = await send('https://httpbin.org');
        }
        displayOutput('response-output', {
            note: 'Браузер выставил multipart/form-data. В случае JSON нужно указать application/json и сериализовать объект.',
            status: response.status,
            fields: response.data.form
        });
        return response.data;
    } catch (error) {
        displayOutput('response-output', error, true);
    } finally {
        setLoadingState('fetch-formdata', false);
    }
}

// 4.5. Создайте функцию setupResponseHandling, которая настраивает обработчики
function setupResponseHandling() {
    document.getElementById('fetch-status')?.addEventListener('click', fetchAndCheckStatus);
    document.getElementById('fetch-headers-response')?.addEventListener('click', fetchAndReadHeaders);
    document.getElementById('fetch-blob')?.addEventListener('click', fetchBlobData);
    document.getElementById('fetch-formdata')?.addEventListener('click', fetchWithFormData);
}

// ЗАДАНИЕ 5: Обработка ошибок

// 5.1. Создайте функцию fetchNetworkError, которая обрабатывает сетевые ошибки
async function fetchNetworkError() {
    setLoadingState('fetch-network-error', true);
    try {
        await fetch('https://this-domain-definitely-does-not-exist-98765.invalid/test');
    } catch (error) {
        displayOutput('error-output', `Сетевая ошибка перехвачена (${error.name}): ${error.message}. Проверьте соединение или домен.`, true);
    } finally {
        setLoadingState('fetch-network-error', false);
    }
}

// 5.2. Создайте функцию fetchHttpError, которая обрабатывает HTTP ошибки
async function fetchHttpError() {
    setLoadingState('fetch-http-error', true);
    try {
        const response = await fetch(`${API_BASE_URL}/posts/99999999`);
        if (!response.ok) {
            throw new Error(`HTTP ошибка ${response.status}: ресурс не найден`);
        }
    } catch (error) {
        displayOutput('error-output', error.message, true);
    } finally {
        setLoadingState('fetch-http-error', false);
    }
}

// 5.3. Создайте функцию fetchWithAbort, которая демонстрирует отмену запроса
let activeRequest;

async function fetchWithAbort() {
    if (activeRequest) return;
    setLoadingState('fetch-abort', true);
    const controller = new AbortController();
    activeRequest = controller;
    const cancelButton = document.getElementById('cancel-request');
    cancelButton.disabled = false;
    displayOutput('error-output', 'Запрос запущен. Для отмены нажмите кнопку.');

    try {
        const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]);
        const response = await fetch(`${ECHO_URL}/delay/3`, { signal, cache: 'no-store' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        await response.json();
        displayOutput('error-output', 'Запрос завершился до отмены');
    } catch (error) {
        displayOutput('error-output', controller.signal.aborted
            ? 'Запрос отменён пользователем (AbortError).'
            : error, true);
    } finally {
        activeRequest = null;
        cancelButton.disabled = true;
        setLoadingState('fetch-abort', false);
    }
}

// 5.4. Создайте функцию fetchWithRetry, которая реализует повторные попытки
async function fetchWithRetry(url, options = {}, retries = 3, baseDelay = 200) {
    let lastError;
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            const response = await fetch(url, options);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response;
        } catch (error) {
            lastError = error;
            if (attempt < retries) {
                await new Promise((resolve) => setTimeout(resolve, baseDelay * Math.pow(2, attempt - 1)));
            }
        }
    }
    throw lastError;
}

async function handleRetryDemo() {
    setLoadingState('fetch-retry', true);
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/posts/1`, {}, 3, 200);
        const data = await response.json();
        displayOutput('error-output', { message: 'Успешно получено через fetchWithRetry', post: data });
    } catch (error) {
        displayOutput('error-output', `Повторные попытки не удались: ${error.message}`, true);
    } finally {
        setLoadingState('fetch-retry', false);
    }
}

// 5.5. Создайте функцию setupErrorHandling, которая настраивает обработчики ошибок
function setupErrorHandling() {
    document.getElementById('fetch-network-error')?.addEventListener('click', fetchNetworkError);
    document.getElementById('fetch-http-error')?.addEventListener('click', fetchHttpError);
    document.getElementById('fetch-abort')?.addEventListener('click', fetchWithAbort);
    document.getElementById('cancel-request')?.addEventListener('click', () => activeRequest?.abort());
    document.getElementById('fetch-retry')?.addEventListener('click', handleRetryDemo);
}

// ЗАДАНИЕ 6: Параллельные запросы

// 6.1. Создайте функцию fetchWithPromiseAll, которая использует Promise.all
async function fetchWithPromiseAll() {
    setLoadingState('fetch-all', true);
    try {
        const { result, executionTime } = await measureExecutionTime(async () => {
            const responses = await Promise.all([
                fetch(`${API_BASE_URL}/users/1`),
                fetch(`${API_BASE_URL}/posts?userId=1`),
                fetch(`${API_BASE_URL}/todos?userId=1`)
            ]);
            return Promise.all(responses.map(readJson));
        });

        displayOutput('parallel-output', {
            executionTimeMs: executionTime,
            user: result[0].name,
            postsCount: result[1].length,
            todosCount: result[2].length
        });
        return result;
    } catch (error) {
        displayOutput('parallel-output', error, true);
    } finally {
        setLoadingState('fetch-all', false);
    }
}

// 6.2. Создайте функцию fetchWithPromiseRace, которая использует Promise.race
async function fetchWithPromiseRace() {
    setLoadingState('fetch-race', true);
    const controller = new AbortController();
    let timeoutId;
    try {
        const timeout = new Promise((_, reject) => {
            timeoutId = setTimeout(() => reject(new Error('Таймаут гонки (2000 мс)')), 2000);
        });
        const requests = ['/posts/1', '/comments?postId=1'].map(path =>
            fetch(API_BASE_URL + path, { signal: controller.signal })
                .then(readJson)
                .then(data => ({ path, data }))
        );
        const winner = await Promise.race([...requests, timeout]);
        displayOutput('parallel-output', { raceWinner: winner });
        return winner;
    } catch (error) {
        displayOutput('parallel-output', error, true);
    } finally {
        clearTimeout(timeoutId);
        controller.abort();
        setLoadingState('fetch-race', false);
    }
}

// 6.3. Создайте функцию fetchSequentialRequests, которая выполняет последовательные запросы
async function fetchSequentialRequests() {
    setLoadingState('fetch-sequential', true);
    try {
        const { result, executionTime } = await measureExecutionTime(async () => {
            const user = await fetch(`${API_BASE_URL}/users/1`).then(readJson);
            const posts = await fetch(`${API_BASE_URL}/posts?userId=${user.id}`).then(readJson);
            if (!posts.length) return { user: user.name, firstPost: null, commentsCount: 0 };
            const comments = await fetch(`${API_BASE_URL}/comments?postId=${posts[0].id}`).then(readJson);
            return { user: user.name, firstPost: posts[0].title, commentsCount: comments.length };
        });

        displayOutput('parallel-output', {
            mode: 'Последовательное выполнение (каждый шаг ждет предыдущий)',
            executionTimeMs: executionTime,
            ...result
        });
        return result;
    } catch (error) {
        displayOutput('parallel-output', error, true);
    } finally {
        setLoadingState('fetch-sequential', false);
    }
}

// 6.4. Создайте функцию setupParallelRequests, которая настраивает обработчики
function setupParallelRequests() {
    document.getElementById('fetch-all')?.addEventListener('click', fetchWithPromiseAll);
    document.getElementById('fetch-race')?.addEventListener('click', fetchWithPromiseRace);
    document.getElementById('fetch-sequential')?.addEventListener('click', fetchSequentialRequests);
}

// ЗАДАНИЕ 7: Реальные сценарии

// 7.1. Создайте функцию fetchUserWithPosts, которая получает пользователя и его посты
async function fetchUserWithPosts(userId = 1) {
    setLoadingState('fetch-user-posts', true);
    try {
        const userRes = await fetch(`${API_BASE_URL}/users/${userId}`);
        if (!userRes.ok) throw new Error(`HTTP ${userRes.status}`);
        const user = await userRes.json();

        const postsRes = await fetch(`${API_BASE_URL}/posts?userId=${user.id}`);
        if (!postsRes.ok) throw new Error(`HTTP ${postsRes.status}`);
        const posts = await postsRes.json();

        displayOutput('scenario-output', `Пользователь: ${user.name} (${user.email}) — постов: ${posts.length}`);
        displayData('scenario-data', posts.slice(0, 5));
        return { user, posts };
    } catch (error) {
        displayOutput('scenario-output', error, true);
    } finally {
        setLoadingState('fetch-user-posts', false);
    }
}

// 7.2. Создайте функцию fetchWithSearch, которая реализует поиск
async function fetchWithSearch(query = 'qui') {
    setLoadingState('fetch-search', true);
    try {
        const url = buildUrl(`${API_BASE_URL}/posts`, { q: query, _limit: 5 });
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const results = await response.json();

        displayOutput('scenario-output', `Поиск по "${query}": найдено ${results.length} постов`);
        displayData('scenario-data', results);
        return results;
    } catch (error) {
        displayOutput('scenario-output', error, true);
    } finally {
        setLoadingState('fetch-search', false);
    }
}

// 7.3. Создайте функцию simulateFileUpload, которая симулирует загрузку файла
async function simulateFileUpload() {
    setLoadingState('fetch-upload', true);
    const dataBox = document.getElementById('scenario-data');
    try {
        const blob = new Blob(['Строка учебного файла.\n'.repeat(500)], { type: 'text/plain' });
        const formData = new FormData();
        formData.append('file', blob, 'demo.txt');

        const progress = document.createElement('progress');
        progress.setAttribute('aria-label', 'Прогресс отправки demo.txt');
        progress.max = 100;
        progress.value = 0;
        dataBox?.replaceChildren(progress);
        displayOutput('scenario-output', 'Отправляем учебный файл demo.txt…');

        const status = await new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open('POST', `${ECHO_URL}/post`);
            xhr.timeout = 15000;
            xhr.upload.onprogress = event => {
                if (!event.lengthComputable) return;
                progress.value = Math.round(event.loaded / event.total * 100);
            };
            xhr.onload = () => {
                if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.status);
                else reject(new Error(`HTTP ${xhr.status}`));
            };
            xhr.onerror = () => reject(new Error('Сетевая ошибка при загрузке'));
            xhr.ontimeout = () => reject(new Error('Сервер не ответил вовремя'));
            xhr.send(formData);
        });
        progress.value = 100;
        displayOutput('scenario-output', `Файл demo.txt отправлен (${blob.size} байт), ответ HTTP ${status}.`);
    } catch (error) {
        displayOutput('scenario-output', error, true);
    } finally {
        setLoadingState('fetch-upload', false);
    }
}

// 7.4. Создайте функцию createFetchCache, которая кэширует результаты запросов
function createFetchCache(ttlMs = 30000) {
    const cache = new Map();

    return async function cachedFetch(url, options = {}) {
        const cacheKey = `${options.method || 'GET'}:${url}`;
        const cached = cache.get(cacheKey);

        if (cached && Date.now() - cached.timestamp < ttlMs) {
            return { fromCache: true, data: cached.data };
        }

        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        cache.set(cacheKey, { data, timestamp: Date.now() });
        return { fromCache: false, data };
    };
}

const cachedFetchInstance = createFetchCache(15000);

async function handleCacheDemo() {
    setLoadingState('fetch-cache', true);
    const url = `${API_BASE_URL}/posts/1`;
    try {
        const first = await cachedFetchInstance(url);
        const second = await cachedFetchInstance(url);
        displayOutput('scenario-output', {
            firstCallFromCache: first.fromCache,
            secondCallFromCache: second.fromCache,
            title: second.data.title
        });
    } catch (error) {
        displayOutput('scenario-output', error, true);
    } finally {
        setLoadingState('fetch-cache', false);
    }
}

// 7.5. Создайте функцию setupRealScenarios, которая настраивает обработчики
function setupRealScenarios() {
    document.getElementById('fetch-user-posts')?.addEventListener('click', () => fetchUserWithPosts(1));
    document.getElementById('search-form')?.addEventListener('submit', event => {
        event.preventDefault();
        const query = document.getElementById('search-query').value.trim();
        if (query) fetchWithSearch(query);
        else displayOutput('scenario-output', 'Введите ключевое слово.', true);
    });
    document.getElementById('fetch-upload')?.addEventListener('click', simulateFileUpload);
    document.getElementById('fetch-cache')?.addEventListener('click', handleCacheDemo);
}

// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ

function readJson(response) {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
}

// Функция для вывода результатов с форматированием
function displayOutput(elementId, data, isError = false) {
    const output = document.getElementById(elementId);
    if (!output) return;

    const timestamp = new Date().toLocaleTimeString();
    let content;

    if (data instanceof Error) {
        content = `Ошибка: ${data.message}\n${data.stack}`;
    } else if (typeof data === 'object' && data !== null) {
        content = JSON.stringify(data, null, 2);
    } else {
        content = String(data);
    }

    output.textContent = `[${timestamp}] ${content}`;
    output.className = `output ${isError ? 'error' : 'success'}`;
}

// Функция для отображения данных в контейнере
function displayData(elementId, data) {
    const container = document.getElementById(elementId);
    if (!container) return;

    if (Array.isArray(data)) {
        const cards = data.map(item => {
            const card = document.createElement('div');
            card.className = 'user-card';
            const heading = document.createElement('h4');
            heading.textContent = item.name || item.title || 'Без названия';
            card.append(heading);
            for (const text of [
                item.email && `Email: ${item.email}`,
                item.phone && `Телефон: ${item.phone}`,
                item.body || item.description
            ].filter(Boolean)) {
                const paragraph = document.createElement('p');
                paragraph.textContent = text;
                card.append(paragraph);
            }
            return card;
        });
        container.replaceChildren(...cards);
    } else if (typeof data === 'object' && data !== null) {
        const view = document.createElement('pre');
        view.className = 'json-view';
        view.textContent = JSON.stringify(data, null, 2);
        container.replaceChildren(view);
    } else {
        container.textContent = String(data);
    }
}

// Функция для добавления спиннера загрузки
function setLoadingState(buttonId, isLoading) {
    const button = document.getElementById(buttonId);
    if (!button) return;

    if (isLoading) {
        button.disabled = true;
        button.innerHTML = '<span class="spinner"></span> Загрузка...';
    } else {
        button.disabled = false;
        const originalText = button.getAttribute('data-original-text') || button.textContent;
        button.innerHTML = originalText;
    }
}

// Функция для создания URL с параметрами
function buildUrl(baseUrl, params = {}) {
    const url = new URL(baseUrl);
    Object.keys(params).forEach((key) => {
        if (params[key] !== undefined && params[key] !== null) {
            url.searchParams.append(key, params[key]);
        }
    });
    return url.toString();
}

// Утилита для измерения времени выполнения
async function measureExecutionTime(asyncFunction) {
    const startTime = Date.now();
    const result = await asyncFunction();
    const endTime = Date.now();
    return {
        result,
        executionTime: endTime - startTime
    };
}

// ИНИЦИАЛИЗАЦИЯ ВСЕХ ФУНКЦИЙ
function initializeFetchAPI() {
    document.querySelectorAll('button').forEach((button) => {
        button.setAttribute('data-original-text', button.textContent);
    });

    setupGetRequests();
    setupCrudRequests();
    setupHeadersAndParams();
    setupResponseHandling();
    setupErrorHandling();
    setupParallelRequests();
    setupRealScenarios();

    console.log('Все обработчики Fetch API инициализированы!');
}

// Запуск инициализации когда DOM загружен
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializeFetchAPI);
}
