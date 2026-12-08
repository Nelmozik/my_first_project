// === ТЕСТЫ ДЛЯ ПРАКТИЧЕСКОЙ РАБОТЫ №14 (FETCH API) ===

(function () {
    const results = [];

    function assert(name, condition, details = '') {
        results.push({ name, passed: Boolean(condition), details });
        console.log(`${condition ? '✅' : '❌'} ${name}${details ? ': ' + details : ''}`);
    }

    async function runAllFetchTests() {
        console.log('=== ЗАПУСК ТЕСТОВ ПР №14 (FETCH API) ===');

        // 1. Проверка наличия функций
        const requiredFunctions = [
            'fetchGetRequest', 'fetchJsonData', 'fetchWithError', 'setupGetRequests',
            'fetchPostRequest', 'fetchPutRequest', 'fetchPatchRequest', 'fetchDeleteRequest', 'setupCrudRequests',
            'fetchWithHeaders', 'fetchWithAuth', 'fetchWithParams', 'fetchWithTimeout', 'setupHeadersAndParams',
            'fetchAndCheckStatus', 'fetchAndReadHeaders', 'fetchBlobData', 'fetchWithFormData', 'setupResponseHandling',
            'fetchNetworkError', 'fetchHttpError', 'fetchWithAbort', 'fetchWithRetry', 'setupErrorHandling',
            'fetchWithPromiseAll', 'fetchWithPromiseRace', 'fetchSequentialRequests', 'setupParallelRequests',
            'fetchUserWithPosts', 'fetchWithSearch', 'simulateFileUpload', 'createFetchCache', 'setupRealScenarios',
            'buildUrl', 'measureExecutionTime'
        ];
        const missing = requiredFunctions.filter((fn) => typeof window[fn] !== 'function');
        assert('Все 35 функций определены', missing.length === 0, missing.length ? `Отсутствуют: ${missing.join(', ')}` : 'OK');

        // 2. Тест buildUrl (включая null/undefined параметры)
        const built = buildUrl('https://example.com/posts', { _limit: 5, empty: null, undef: undefined, q: 'test' });
        assert('buildUrl корректно формирует query-параметры и пропускает null/undefined', built === 'https://example.com/posts?_limit=5&q=test', built);

        // 3. Тест measureExecutionTime
        const measured = await measureExecutionTime(async () => {
            await new Promise((r) => setTimeout(r, 40));
            return 42;
        });
        assert('measureExecutionTime возвращает result и executionTime', measured.result === 42 && measured.executionTime >= 30);

        // 4. Тесты с моком fetch (GET, POST, Retry, Cache TTL)
        const originalFetch = window.fetch;
        try {
            // Мок GET
            window.fetch = async (url, opts = {}) => {
                if (url.includes('posts/1') && (!opts.method || opts.method === 'GET')) {
                    return { ok: true, status: 200, json: async () => ({ id: 1, title: 'Mocked Post' }) };
                }
                if (url.endsWith('/posts') && opts.method === 'POST') {
                    return { ok: true, status: 201, json: async () => ({ id: 101, ...JSON.parse(opts.body) }) };
                }
                return { ok: false, status: 404, statusText: 'Not Found', json: async () => ({}) };
            };

            const getRes = await fetchGetRequest();
            assert('fetchGetRequest возвращает распарсенный JSON', getRes && getRes.id === 1);

            const postRes = await fetchPostRequest();
            assert('fetchPostRequest отправляет POST и получает id', postRes && postRes.id === 101);

            // Тест fetchWithRetry: 2 сбоя + 1 успех
            let attempts = 0;
            window.fetch = async () => {
                attempts += 1;
                if (attempts < 3) {
                    return { ok: false, status: 500 };
                }
                return { ok: true, status: 200, json: async () => ({ recovered: true }) };
            };
            const retryRes = await fetchWithRetry('https://example.test/retry', {}, 3, 10);
            assert('fetchWithRetry повторяет запрос при HTTP 500 и завершается успешно', retryRes.ok && attempts === 3);

            // Тест createFetchCache с TTL
            let cacheFetchCount = 0;
            window.fetch = async () => {
                cacheFetchCount += 1;
                return { ok: true, status: 200, json: async () => ({ count: cacheFetchCount }) };
            };
            const cachedFetch = createFetchCache(60);
            const c1 = await cachedFetch('https://example.test/data');
            const c2 = await cachedFetch('https://example.test/data');
            await new Promise((r) => setTimeout(r, 80));
            const c3 = await cachedFetch('https://example.test/data');
            assert(
                'createFetchCache кэширует в пределах TTL и обновляет после истечения TTL',
                !c1.fromCache && c2.fromCache && !c3.fromCache && cacheFetchCount === 2
            );
        } finally {
            window.fetch = originalFetch;
        }

        const passed = results.filter((r) => r.passed).length;
        console.log(`=== ИТОГО ПР №14: ${passed}/${results.length} тестов пройдено ===`);

        const summary = document.createElement('div');
        summary.className = `test-result ${passed === results.length ? 'test-success' : 'test-failure'}`;
        summary.innerHTML = `<strong>Автотесты ПР №14:</strong> пройдено ${passed} из ${results.length}`;
        const footer = document.getElementById('main-footer');
        if (footer) footer.prepend(summary);
    }

    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(runAllFetchTests, 50);
    });
})();
