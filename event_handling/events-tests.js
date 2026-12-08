// === ТЕСТЫ ДЛЯ ПРАКТИЧЕСКОЙ РАБОТЫ №12 (ОБРАБОТКА СОБЫТИЙ) ===

(function () {
    const results = [];

    function assert(name, condition, details = '') {
        results.push({ name, passed: Boolean(condition), details });
        const icon = condition ? '✅' : '❌';
        console.log(`${icon} ${name}${details ? ': ' + details : ''}`);
    }

    function runAllEventTests() {
        console.log('=== ЗАПУСК ТЕСТОВ ПР №12 (ОБРАБОТКА СОБЫТИЙ) ===');

        // 1. Проверка наличия всех обязательных функций
        const requiredFunctions = [
            'handleBasicClick', 'handleMouseEvents', 'setupBasicEvents',
            'handleKeyEvents', 'setupKeyboardEvents',
            'handleDelegationClick', 'addNewItem', 'setupDelegationEvents',
            'preventLinkDefault', 'preventFormSubmit', 'setupPreventionEvents',
            'triggerCustomEvent', 'handleCustomEvent', 'setupMultipleListeners', 'setupCustomEvents',
            'loadImageWithEvents', 'simulateLoadError', 'setupLoadingEvents',
            'startTimer', 'stopTimer', 'createDebounce', 'createThrottle', 'testDebounce', 'testThrottle', 'setupTimerEvents'
        ];
        const missing = requiredFunctions.filter(fn => typeof window[fn] !== 'function');
        assert('Все 25 функций определены', missing.length === 0, missing.length ? `Отсутствуют: ${missing.join(', ')}` : 'OK');

        // 2. Тест базового клика
        const basicBtn = document.getElementById('basic-btn');
        const basicOutput = document.getElementById('basic-output');
        basicBtn.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 42, clientY: 84 }));
        assert('handleBasicClick обновляет #basic-output', basicOutput.textContent.includes('click') && basicOutput.textContent.includes('42'));

        // 3. Тест событий мыши
        const colorBox = document.getElementById('color-box');
        const mouseOutput = document.getElementById('mouse-output');
        colorBox.dispatchEvent(new MouseEvent('mouseenter'));
        const entered = colorBox.style.background.includes('231, 76, 60') || colorBox.style.background === '#e74c3c';
        colorBox.dispatchEvent(new MouseEvent('mousemove', { clientX: 15, clientY: 25 }));
        const moved = mouseOutput.textContent.includes('15');
        colorBox.dispatchEvent(new MouseEvent('mouseleave'));
        assert('handleMouseEvents обрабатывает enter/move/leave', entered && moved);

        // 4. Тест клавиатуры и перехвата комбинаций (Ctrl+S, Alt+C, Shift+A)
        const keyInput = document.getElementById('key-input');
        const keyOutput = document.getElementById('key-output');
        const ctrlSEvent = new KeyboardEvent('keydown', { key: 's', code: 'KeyS', ctrlKey: true, cancelable: true });
        keyInput.dispatchEvent(ctrlSEvent);
        assert('Ctrl+S вызывает preventDefault()', ctrlSEvent.defaultPrevented && keyOutput.textContent.includes('Ctrl+S'));

        const altCEvent = new KeyboardEvent('keydown', { key: 'c', code: 'KeyC', altKey: true, cancelable: true });
        keyInput.dispatchEvent(altCEvent);
        assert('Alt+C вызывает preventDefault()', altCEvent.defaultPrevented && keyOutput.textContent.includes('Alt+C'));

        // 5. Тест делегирования событий и добавления/удаления
        const itemList = document.getElementById('item-list');
        const initialCount = itemList.querySelectorAll('.item').length;
        addNewItem();
        const afterAddCount = itemList.querySelectorAll('.item').length;
        const lastItem = itemList.querySelector('.item:last-child');
        lastItem.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        const wasSelected = lastItem.classList.contains('selected');
        lastItem.querySelector('.delete').dispatchEvent(new MouseEvent('click', { bubbles: true }));
        const afterDeleteCount = itemList.querySelectorAll('.item').length;
        assert('Делегирование: добавление, выделение и удаление элемента', afterAddCount === initialCount + 1 && wasSelected && afterDeleteCount === initialCount);

        // 6. Тест предотвращения поведения ссылки и формы (включая краевой случай пустого input)
        const link = document.getElementById('prevent-link');
        const linkEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
        link.dispatchEvent(linkEvent);
        assert('preventLinkDefault отменяет переход', linkEvent.defaultPrevented);

        const form = document.getElementById('prevent-form');
        const formInput = form.querySelector('input[type="text"]');
        const prevOutput = document.getElementById('prevention-output');
        formInput.value = '   ';
        const emptySubmit = new Event('submit', { bubbles: true, cancelable: true });
        form.dispatchEvent(emptySubmit);
        const emptyRejected = emptySubmit.defaultPrevented && prevOutput.classList.contains('error');

        formInput.value = 'Тестовое сообщение';
        const validSubmit = new Event('submit', { bubbles: true, cancelable: true });
        form.dispatchEvent(validSubmit);
        const validAccepted = validSubmit.defaultPrevented && prevOutput.classList.contains('success');
        formInput.value = '';
        assert('preventFormSubmit валидирует пустой и заполненный ввод', emptyRejected && validAccepted);

        // 7. Тест кастомного события
        const customOutput = document.getElementById('custom-output');
        triggerCustomEvent();
        assert('triggerCustomEvent и handleCustomEvent работают', customOutput.textContent.includes('Привет от кастомного события!'));

        // 8. Тест Debounce и Throttle (асинхронно)
        let debCount = 0;
        const debFn = createDebounce(() => { debCount += 1; }, 50);
        debFn();
        debFn();
        debFn();
        assert('createDebounce откладывает немедленный вызов', debCount === 0);

        let thrCount = 0;
        const thrFn = createThrottle(() => { thrCount += 1; }, 200);
        thrFn();
        thrFn();
        thrFn();
        assert('createThrottle ограничивает частые вызовы до 1', thrCount === 1);

        // 9. Тест таймера (запуск, защита от дубля, остановка)
        startTimer();
        startTimer(); // повторный вызов не должен ломать состояние
        stopTimer();
        const timerOutput = document.getElementById('timer-output');
        assert('startTimer и stopTimer сбрасывают счётчик', timerOutput.textContent.includes('0'));

        // Итог в консоль и в DOM
        const passed = results.filter(r => r.passed).length;
        console.log(`=== ИТОГО ПР №12: ${passed}/${results.length} тестов пройдено ===`);

        setTimeout(() => {
            assert('createDebounce выполняется ровно 1 раз после задержки', debCount === 1);
            const finalPassed = results.filter(r => r.passed).length;
            const summary = document.createElement('div');
            summary.className = `test-result ${finalPassed === results.length ? 'test-success' : 'test-failure'}`;
            summary.innerHTML = `<strong>Автотесты ПР №12:</strong> пройдено ${finalPassed} из ${results.length}`;
            const footer = document.getElementById('main-footer');
            if (footer) {
                footer.prepend(summary);
            }
        }, 100);
    }

    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(runAllEventTests, 50);
    });
})();
