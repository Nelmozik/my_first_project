// === ОБРАБОТКА СОБЫТИЙ - ОСНОВНЫЕ ЗАДАНИЯ (ПР №12) ===

// ЗАДАНИЕ 1: Базовые обработчики событий

// 1.1. Создайте функцию handleBasicClick, которая обрабатывает клик по кнопке #basic-btn
function handleBasicClick(event) {
    const output = document.getElementById('basic-output');
    const button = event.currentTarget || document.getElementById('basic-btn');

    if (output) {
        const x = typeof event.clientX === 'number' ? event.clientX : 0;
        const y = typeof event.clientY === 'number' ? event.clientY : 0;
        const targetTag = event.target ? event.target.tagName : 'UNKNOWN';
        const targetId = event.target && event.target.id ? `#${event.target.id}` : '';
        output.textContent = `Тип: ${event.type} | Координаты: (${x}, ${y}) | Target: ${targetTag}${targetId}`;
    }

    if (button) {
        button.classList.remove('pulse');
        // Перезапуск CSS-анимации
        void button.offsetWidth;
        button.classList.add('pulse');
        setTimeout(() => {
            button.classList.remove('pulse');
        }, 500);
    }
}

// 1.2. Создайте функцию handleMouseEvents, которая обрабатывает события мыши на #color-box
function handleMouseEvents(event) {
    const colorBox = event.currentTarget || document.getElementById('color-box');
    const mouseOutput = document.getElementById('mouse-output');

    if (!colorBox) return;

    if (event.type === 'mouseenter') {
        colorBox.style.background = '#e74c3c';
        colorBox.textContent = 'Курсор внутри!';
    } else if (event.type === 'mouseleave') {
        colorBox.style.background = '#3498db';
        colorBox.textContent = 'Наведи курсор';
        if (mouseOutput) {
            mouseOutput.textContent = 'Координаты мыши: курсор покинул область';
        }
    } else if (event.type === 'mousemove') {
        if (mouseOutput) {
            mouseOutput.textContent = `Координаты мыши: X=${event.offsetX}, Y=${event.offsetY} (clientX=${event.clientX}, clientY=${event.clientY})`;
        }
    }
}

// 1.3. Создайте функцию setupBasicEvents, которая настраивает все обработчики для задачи 1
function setupBasicEvents() {
    const basicBtn = document.getElementById('basic-btn');
    const colorBox = document.getElementById('color-box');

    if (basicBtn) {
        basicBtn.addEventListener('click', handleBasicClick);
    }

    if (colorBox) {
        colorBox.addEventListener('mouseenter', handleMouseEvents);
        colorBox.addEventListener('mouseleave', handleMouseEvents);
        colorBox.addEventListener('mousemove', handleMouseEvents);
    }
}

// ЗАДАНИЕ 2: События клавиатуры

// 2.1. Создайте функцию handleKeyEvents, которая обрабатывает события клавиатуры
function handleKeyEvents(event) {
    const keyOutput = document.getElementById('key-output');
    if (!keyOutput) return;

    const key = event.key;
    const code = event.code;
    const ctrl = Boolean(event.ctrlKey);
    const alt = Boolean(event.altKey);
    const shift = Boolean(event.shiftKey);

    let specialMessage = '';

    if (ctrl && (key.toLowerCase() === 's' || code === 'KeyS')) {
        event.preventDefault();
        specialMessage = ' | Комбинация Ctrl+S перехвачена (сохранение предотвращено)!';
    } else if (alt && (key.toLowerCase() === 'c' || code === 'KeyC')) {
        event.preventDefault();
        specialMessage = ' | Комбинация Alt+C перехвачена!';
    } else if (shift && (key.toLowerCase() === 'a' || code === 'KeyA')) {
        event.preventDefault();
        specialMessage = ' | Комбинация Shift+A перехвачена!';
    }

    keyOutput.textContent = `Клавиша: "${key}" | Code: ${code} | ctrlKey: ${ctrl}, altKey: ${alt}, shiftKey: ${shift}${specialMessage}`;
}

// 2.2. Создайте функцию setupKeyboardEvents, которая настраивает обработчики клавиатуры
function setupKeyboardEvents() {
    const keyInput = document.getElementById('key-input');
    const keyOutput = document.getElementById('key-output');

    if (!keyInput) return;

    keyInput.addEventListener('keydown', handleKeyEvents);
    keyInput.addEventListener('keyup', (event) => {
        if (keyOutput && !keyInput.value) {
            keyOutput.textContent = `Клавиша отпущена (${event.key}). Поле пустое — ожидание ввода.`;
        }
    });
}

// ЗАДАНИЕ 3: Делегирование событий

function updateDelegationOutput() {
    const itemList = document.getElementById('item-list');
    const output = document.getElementById('delegation-output');
    if (!itemList || !output) return;

    const selected = Array.from(itemList.querySelectorAll('.item.selected'))
        .map(el => `#${el.dataset.id} (${el.textContent.replace('×', '').trim()})`);

    output.textContent = selected.length > 0
        ? `Выбранные элементы: ${selected.join(', ')}`
        : 'Выбранные элементы: нет';
}

// 3.1. Создайте функцию handleDelegationClick, используя делегирование событий
function handleDelegationClick(event) {
    const deleteBtn = event.target.closest('.delete');
    if (deleteBtn) {
        const item = deleteBtn.closest('.item');
        if (item) {
            item.remove();
            updateDelegationOutput();
        }
        return;
    }

    const item = event.target.closest('.item');
    if (item) {
        item.classList.toggle('selected');
        updateDelegationOutput();
    }
}

// 3.2. Создайте функцию addNewItem, которая добавляет новый элемент в список
function addNewItem() {
    const itemList = document.getElementById('item-list');
    if (!itemList) return;

    const existingIds = Array.from(itemList.querySelectorAll('.item'))
        .map(el => Number(el.dataset.id) || 0);
    const nextId = existingIds.length > 0 ? Math.max(...existingIds) + 1 : 1;

    const newItem = document.createElement('div');
    newItem.className = 'item';
    newItem.dataset.id = String(nextId);
    newItem.innerHTML = `Элемент ${nextId} <span class="delete">×</span>`;

    itemList.appendChild(newItem);
    updateDelegationOutput();
}

// 3.3. Создайте функцию setupDelegationEvents, которая настраивает делегирование
function setupDelegationEvents() {
    const itemList = document.getElementById('item-list');
    const addBtn = document.getElementById('add-item-btn');

    if (itemList) {
        itemList.addEventListener('click', handleDelegationClick);
    }

    if (addBtn) {
        addBtn.addEventListener('click', addNewItem);
    }
}

// ЗАДАНИЕ 4: Предотвращение поведения

// 4.1. Создайте функцию preventLinkDefault, которая предотвращает переход по ссылке
function preventLinkDefault(event) {
    event.preventDefault();
    const link = event.currentTarget || document.getElementById('prevent-link');
    const output = document.getElementById('prevention-output');

    if (output) {
        output.textContent = `Переход по ссылке "${link ? link.href : ''}" предотвращён!`;
        output.className = 'output success';
    }

    if (link) {
        link.classList.remove('shake');
        void link.offsetWidth;
        link.classList.add('shake');
        setTimeout(() => link.classList.remove('shake'), 300);
    }
}

// 4.2. Создайте функцию preventFormSubmit, которая обрабатывает отправку формы
function preventFormSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget || document.getElementById('prevent-form');
    const output = document.getElementById('prevention-output');
    if (!form || !output) return;

    const input = form.querySelector('input[type="text"]');
    const value = input ? input.value.trim() : '';

    if (!value) {
        output.textContent = 'Ошибка валидации: поле не должно быть пустым!';
        output.className = 'output error';
        if (input) {
            input.classList.remove('shake');
            void input.offsetWidth;
            input.classList.add('shake');
            setTimeout(() => input.classList.remove('shake'), 300);
        }
        return;
    }

    output.textContent = `Отправка формы перехвачена! Введённые данные: "${value}"`;
    output.className = 'output success';
}

// 4.3. Создайте функцию setupPreventionEvents, которая настраивает предотвращение
function setupPreventionEvents() {
    const link = document.getElementById('prevent-link');
    const form = document.getElementById('prevent-form');

    if (link) {
        link.addEventListener('click', preventLinkDefault);
    }

    if (form) {
        // Отключаем нативную HTML5-блокировку submit, чтобы сработала наша JS-валидация
        form.setAttribute('novalidate', 'true');
        form.addEventListener('submit', preventFormSubmit);
    }
}

// ЗАДАНИЕ 5: Кастомные события

// 5.1. Создайте функцию triggerCustomEvent и запустите его
function triggerCustomEvent() {
    const customEvent = new CustomEvent('customAction', {
        detail: {
            message: 'Привет от кастомного события!',
            timestamp: new Date().toLocaleTimeString()
        },
        bubbles: true,
        cancelable: true
    });
    document.dispatchEvent(customEvent);
}

// 5.2. Создайте функцию handleCustomEvent, которая обрабатывает кастомное событие
function handleCustomEvent(event) {
    const output = document.getElementById('custom-output');
    const triggerBtn = document.getElementById('trigger-custom');

    if (output && event.detail) {
        output.textContent = `Кастомное событие "${event.type}": ${event.detail.message} (${event.detail.timestamp || ''})`;
        output.className = 'output success';
    }

    if (triggerBtn) {
        triggerBtn.classList.remove('pulse');
        void triggerBtn.offsetWidth;
        triggerBtn.classList.add('pulse');
        setTimeout(() => triggerBtn.classList.remove('pulse'), 500);
    }
}

let extraListenersAdded = false;

// 5.3. Создайте функцию setupMultipleListeners, которая добавляет несколько обработчиков
function setupMultipleListeners() {
    const output = document.getElementById('custom-output');
    if (extraListenersAdded) {
        if (output) {
            output.textContent = 'Дополнительные 3 обработчика уже добавлены! Нажмите "Запустить кастомное событие".';
        }
        return;
    }

    document.addEventListener('customAction', (e) => {
        if (output) {
            output.textContent += `\n[Обработчик 1] Получено: ${e.detail.message}`;
        }
    });

    document.addEventListener('customAction', (e) => {
        if (output) {
            output.textContent += `\n[Обработчик 2] Время события: ${e.detail.timestamp}`;
        }
    });

    document.addEventListener('customAction', () => {
        if (output) {
            output.textContent += '\n[Обработчик 3] Логирование завершено успешно.';
        }
    });

    extraListenersAdded = true;
    if (output) {
        output.textContent = 'Добавлены 3 дополнительных обработчика для события customAction.';
    }
}

// 5.4. Создайте функцию setupCustomEvents, которая настраивает кастомные события
function setupCustomEvents() {
    const triggerBtn = document.getElementById('trigger-custom');
    const multipleBtn = document.getElementById('multiple-listeners');

    document.addEventListener('customAction', handleCustomEvent);

    if (triggerBtn) {
        triggerBtn.addEventListener('click', triggerCustomEvent);
    }

    if (multipleBtn) {
        multipleBtn.addEventListener('click', setupMultipleListeners);
    }
}

// ЗАДАНИЕ 6: События загрузки и ошибок

function renderImageWithEvents(url, fallbackUrl) {
    const container = document.getElementById('image-container');
    const output = document.getElementById('loading-output');
    if (!container || !output) return;

    container.innerHTML = '';
    container.className = 'image-container loading';
    output.textContent = 'Статус загрузки: начало загрузки (loadstart)...';
    output.className = 'output';

    const img = document.createElement('img');
    img.alt = 'Загруженное изображение';

    img.addEventListener('loadstart', () => {
        output.textContent = 'Статус загрузки: загрузка начата...';
    });

    let active = true;
    let timerId;

    function finish() {
        active = false;
        clearTimeout(timerId);
        img.dispatchEvent(new Event('loadend'));
        return container.contains(img);
    }

    img.addEventListener('load', () => {
        if (!active || !finish()) return;
        container.className = 'image-container success';
        output.textContent = `Статус загрузки: изображение успешно загружено (${img.naturalWidth}x${img.naturalHeight})`;
        output.className = 'output success';
    });

    function handleError() {
        if (!active || !finish()) return;
        if (fallbackUrl) {
            renderImageWithEvents(fallbackUrl);
            return;
        }
        container.className = 'image-container error';
        container.innerHTML = '<span>Ошибка загрузки</span>';
        output.textContent = `Статус загрузки: ошибка при загрузке URL (${url})`;
        output.className = 'output error';
    }
    img.addEventListener('error', handleError);

    img.addEventListener('loadend', () => {
        console.log(`Событие loadend для ${url}`);
    });

    // У img есть load/error. Начало и конец демонстрации обозначаем своими событиями.
    container.appendChild(img);
    img.dispatchEvent(new Event('loadstart'));
    if (fallbackUrl) timerId = setTimeout(handleError, 2000);
    img.src = url;
}

// 6.1. Создайте функцию loadImageWithEvents, которая загружает изображение
function loadImageWithEvents() {
    renderImageWithEvents('https://picsum.photos/300/200', './sample.png');
}

// 6.2. Создайте функцию simulateLoadError, которая симулирует ошибку загрузки
function simulateLoadError() {
    renderImageWithEvents('./missing-demo-image.png');
}

// 6.3. Создайте функцию setupLoadingEvents, которая настраивает события загрузки
function setupLoadingEvents() {
    const loadBtn = document.getElementById('load-image');
    const errorBtn = document.getElementById('load-error');

    if (loadBtn) {
        loadBtn.addEventListener('click', loadImageWithEvents);
    }

    if (errorBtn) {
        errorBtn.addEventListener('click', simulateLoadError);
    }
}

// ЗАДАНИЕ 7: Таймеры и асинхронные события

let timerInterval = null;
let timerValue = 0;

// 7.1. Создайте функцию startTimer, которая запускает секундомер
function startTimer() {
    if (timerInterval !== null) {
        return; // Запрещаем множественный запуск
    }

    const timerOutput = document.getElementById('timer-output');
    timerInterval = setInterval(() => {
        timerValue += 1;
        if (timerOutput) {
            timerOutput.textContent = `Таймер: ${timerValue} сек.`;
        }
    }, 1000);
}

// 7.2. Создайте функцию stopTimer, которая останавливает секундомер
function stopTimer() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    timerValue = 0;
    const timerOutput = document.getElementById('timer-output');
    if (timerOutput) {
        timerOutput.textContent = 'Таймер: 0';
    }
}

// 7.3. Создайте функцию createDebounce, которая реализует debounce
function createDebounce(func, delay) {
    let timeoutId = null;
    return function (...args) {
        const context = this;
        if (timeoutId !== null) {
            clearTimeout(timeoutId);
        }
        timeoutId = setTimeout(() => {
            timeoutId = null;
            func.apply(context, args);
        }, delay);
    };
}

// 7.4. Создайте функцию createThrottle, которая реализует throttle
function createThrottle(func, interval) {
    let lastCallTime = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastCallTime >= interval) {
            lastCallTime = now;
            return func.apply(this, args);
        }
    };
}

let rawDebounceClicks = 0;
let debouncedCalls = 0;
const debouncedAction = createDebounce(() => {
    debouncedCalls += 1;
    const output = document.getElementById('async-output');
    if (output) {
        output.textContent = `Debounce сработал! Обычных кликов: ${rawDebounceClicks}, выполнено вызовов: ${debouncedCalls}`;
    }
}, 500);

// 7.5. Создайте функцию testDebounce, которая тестирует debounce
function testDebounce() {
    rawDebounceClicks += 1;
    const output = document.getElementById('async-output');
    if (output) {
        output.textContent = `Обычный клик #${rawDebounceClicks} (ожидание 500мс для debounce...)`;
    }
    debouncedAction();
}

let rawThrottleClicks = 0;
let throttledCalls = 0;
const throttledAction = createThrottle(() => {
    throttledCalls += 1;
    const output = document.getElementById('async-output');
    if (output) {
        output.textContent = `Throttle выполнен! Всего кликов: ${rawThrottleClicks}, выполнено вызовов (не чаще 1 раза в 1000мс): ${throttledCalls}`;
    }
}, 1000);

// 7.6. Создайте функцию testThrottle, которая тестирует throttle
function testThrottle() {
    rawThrottleClicks += 1;
    throttledAction();
}

// 7.7. Создайте функцию setupTimerEvents, которая настраивает таймеры
function setupTimerEvents() {
    const startBtn = document.getElementById('start-timer');
    const stopBtn = document.getElementById('stop-timer');
    const debounceBtn = document.getElementById('debounce-btn');
    const throttleBtn = document.getElementById('throttle-btn');

    if (startBtn) startBtn.addEventListener('click', startTimer);
    if (stopBtn) stopBtn.addEventListener('click', stopTimer);
    if (debounceBtn) debounceBtn.addEventListener('click', testDebounce);
    if (throttleBtn) throttleBtn.addEventListener('click', testThrottle);
}

// ИНИЦИАЛИЗАЦИЯ ВСЕХ ФУНКЦИЙ
function initializeEventHandlers() {
    setupBasicEvents();
    setupKeyboardEvents();
    setupDelegationEvents();
    setupPreventionEvents();
    setupCustomEvents();
    setupLoadingEvents();
    setupTimerEvents();

    console.log('Все обработчики событий инициализированы!');
}

// Запуск инициализации когда DOM загружен
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializeEventHandlers);
}

// Экспорт для возможного модульного тестирования в Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        handleBasicClick,
        handleMouseEvents,
        setupBasicEvents,
        handleKeyEvents,
        setupKeyboardEvents,
        handleDelegationClick,
        addNewItem,
        setupDelegationEvents,
        preventLinkDefault,
        preventFormSubmit,
        setupPreventionEvents,
        triggerCustomEvent,
        handleCustomEvent,
        setupMultipleListeners,
        setupCustomEvents,
        loadImageWithEvents,
        simulateLoadError,
        setupLoadingEvents,
        startTimer,
        stopTimer,
        createDebounce,
        createThrottle,
        testDebounce,
        testThrottle,
        setupTimerEvents,
        initializeEventHandlers
    };
}
