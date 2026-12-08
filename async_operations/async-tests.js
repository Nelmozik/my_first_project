// === ТЕСТЫ ДЛЯ ПРАКТИЧЕСКОЙ РАБОТЫ №13 (АСИНХРОННЫЕ ОПЕРАЦИИ) ===

(function () {
    const results = [];

    function assert(name, condition, details = '') {
        results.push({ name, passed: Boolean(condition), details });
        console.log(`${condition ? '✅' : '❌'} ${name}${details ? ': ' + details : ''}`);
    }

    async function runAllAsyncTests() {
        console.log('=== ЗАПУСК ТЕСТОВ ПР №13 (АСИНХРОННЫЕ ОПЕРАЦИИ) ===');

        // 1. Проверка наличия всех функций
        const requiredFunctions = [
            'createBasicPromise', 'handleBasicPromise', 'createPromiseChain', 'handlePromiseError', 'setupPromiseEvents',
            'basicAsyncAwait', 'handleAsyncError', 'parallelAsyncExecution', 'setupAsyncEvents',
            'fetchUsers', 'createPost', 'testApiError', 'setupApiEvents',
            'startAsyncInterval', 'stopAsyncInterval', 'delayWithPromise', 'testDelay', 'setupTimerEvents',
            'asyncTryCatch', 'handleMultipleErrors', 'retryWithBackoff', 'setupErrorEvents',
            'demonstratePromiseAll', 'demonstratePromiseRace', 'demonstratePromiseAllSettled', 'setupParallelEvents',
            'sequentialApiRequests', 'simulateFileUpload', 'createRequestCache', 'setupRealScenarioEvents'
        ];
        const missing = requiredFunctions.filter((fn) => typeof window[fn] !== 'function');
        assert('Все 30 функций определены', missing.length === 0, missing.length ? `Отсутствуют: ${missing.join(', ')}` : 'OK');

        // 2. Тест delayWithPromise
        const t0 = Date.now();
        await delayWithPromise(60);
        const dt = Date.now() - t0;
        assert('delayWithPromise выдерживает задержку', dt >= 45, `${dt}мс`);

        // 3. Тест createBasicPromise (resolve и reject)
        const resolvedVal = await createBasicPromise(true);
        assert('createBasicPromise(true) резолвится с "Успех!"', resolvedVal === 'Успех!');

        let rejectedCorrectly = false;
        try {
            await createBasicPromise(false);
        } catch (err) {
            rejectedCorrectly = err instanceof Error && err.message === 'Ошибка!';
        }
        assert('createBasicPromise(false) реджектится с ошибкой', rejectedCorrectly);

        // 4. Тест retryWithBackoff (успех после сбоев и исчерпание попыток)
        let retryCount = 0;
        const retryRes = await retryWithBackoff(async (attempt) => {
            retryCount = attempt;
            if (attempt < 2) throw new Error('Временная ошибка');
            return 'OK';
        }, 3, 20);
        assert('retryWithBackoff повторяет и возвращает результат', retryRes === 'OK' && retryCount === 2);

        let exhausted = false;
        try {
            await retryWithBackoff(async () => {
                throw new Error('Постоянный сбой');
            }, 2, 10);
        } catch (err) {
            exhausted = err.message === 'Постоянный сбой';
        }
        assert('retryWithBackoff бросает ошибку после maxRetries', exhausted);

        // 5. Тест handleMultipleErrors (Promise.allSettled)
        const multiReport = await handleMultipleErrors();
        assert('handleMultipleErrors подсчитывает fulfilled и rejected', multiReport.fulfilled === 2 && multiReport.rejected === 2);

        // 6. Тест createRequestCache (мок fetch для независимости от сети)
        const originalFetch = window.fetch;
        let fetchCalls = 0;
        window.fetch = async () => {
            fetchCalls += 1;
            return {
                ok: true,
                status: 200,
                json: async () => ({ id: 1, title: 'Cached item' })
            };
        };
        try {
            const cachedFn = createRequestCache();
            const first = await cachedFn('https://example.test/item');
            const second = await cachedFn('https://example.test/item');
            assert(
                'createRequestCache кэширует повторные запросы',
                fetchCalls === 1 && first.fromCache === false && second.fromCache === true && second.data.id === 1
            );
        } finally {
            window.fetch = originalFetch;
        }

        // 7. Тест таймера (старт и стоп)
        await startAsyncInterval();
        stopAsyncInterval();
        const intOut = document.getElementById('interval-output');
        assert('startAsyncInterval / stopAsyncInterval сбрасывают счётчик', intOut.textContent.includes('0'));

        const passed = results.filter((r) => r.passed).length;
        console.log(`=== ИТОГО ПР №13: ${passed}/${results.length} тестов пройдено ===`);

        const summary = document.createElement('div');
        summary.className = `test-result ${passed === results.length ? 'test-success' : 'test-failure'}`;
        summary.innerHTML = `<strong>Автотесты ПР №13:</strong> пройдено ${passed} из ${results.length}`;
        const footer = document.getElementById('main-footer');
        if (footer) footer.prepend(summary);
    }

    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(runAllAsyncTests, 50);
    });
})();
