'use strict';

const testButton = document.getElementById('run-tests');

async function runTests() {
    const list = document.getElementById('testResults');
    const summary = document.getElementById('test-summary');
    testButton.disabled = true;
    list.replaceChildren();
    let passed = 0;
    for (const [name, run] of tests) {
        const item = document.createElement('li');
        try {
            await run();
            passed++;
            item.className = 'pass';
            item.textContent = name;
        } catch (error) {
            item.className = 'fail';
            item.textContent = `${name} — ${error.message}`;
        }
        list.append(item);
    }
    summary.textContent = `Пройдено ${passed} из ${tests.length}`;
    testButton.disabled = false;
}

function equal(actual, expected) {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
        throw new Error(`ожидалось ${JSON.stringify(expected)}, получено ${JSON.stringify(actual)}`);
    }
}

function throws(run, ErrorType) {
    try {
        run();
    } catch (error) {
        if (error instanceof ErrorType) return;
        throw error;
    }
    throw new Error('Ожидалась ошибка');
}

testButton.addEventListener('click', runTests);

const tests = [
    ['Карточка вставляется, HTML обрабатывается как текст', () => {
        const card = createCard('Тест', '<b>текст</b>');
        try {
            equal(card.parentElement.id, 'target1');
            equal(card.querySelector('h4').textContent, 'Тест');
            equal(card.querySelector('p').textContent, '<b>текст</b>');
            equal(card.querySelector('b'), null);
        } finally { card.remove(); }
    }],
    ['Нумерованный список сохраняет порядок', () => {
        const list = createList(['А', 'Б']);
        try {
            equal([list.tagName, ...Array.from(list.children, item => item.textContent)], ['OL', 'А', 'Б']);
        } finally { list.remove(); }
    }],
    ['Поиск дочерних элементов и стиля родителя', () => {
        equal(countChildren(), 3);
        equal(findSpecialChild(), 'Особый элемент');
        equal(getParentBackground(), getComputedStyle(byId('parent-element')).backgroundColor);
    }],
    ['Кнопка переключает класс и aria-pressed', () => {
        const target = byId('style-target');
        const button = byId('toggle-style');
        const initial = target.classList.contains('active-style');
        button.click();
        try {
            equal(target.classList.contains('active-style'), !initial);
            equal(button.getAttribute('aria-pressed'), String(!initial));
        } finally { button.click(); }
    }],
    ['Смена фона шапки и анимация', () => {
        const header = document.querySelector('header');
        const original = header.style.backgroundColor;
        changeHeaderColor();
        const animation = animateElement();
        try {
            equal(Boolean(header.style.backgroundColor), true);
            equal(animation.effect.target.id, 'style-target');
        } finally {
            animation.cancel();
            header.style.backgroundColor = original;
        }
    }],
    ['Пустой пункт не добавляется', () => {
        const input = byId('item-input');
        const original = input.value;
        input.value = '   ';
        try { equal(addListItem(), null); }
        finally { input.value = original; }
    }],
    ['Добавление и удаление пункта кнопкой', () => {
        const input = byId('item-input');
        const original = input.value;
        input.value = '  Новый пункт  ';
        byId('add-item').click();
        const row = byId('dynamic-list').lastElementChild;
        try {
            equal(row.firstChild.textContent, 'Новый пункт');
            equal(input.value, '');
            row.querySelector('button').click();
            equal(row.isConnected, false);
        } finally {
            input.value = original;
            row?.remove();
        }
    }],
    ['Валидация пустых полей и возраста на границах', () => {
        equal(Object.keys(validateForm({})), ['name', 'email', 'age']);
        for (const age of [1, 120]) equal(validateForm({ name: 'Анна', email: 'a@example.com', age }), null);
        for (const age of [0, 121, 1.5]) equal(Boolean(validateForm({ name: 'Анна', email: 'a@example.com', age }).age), true);
    }],
    ['Отправка формы: ошибки сменяются сообщением об успехе', () => {
        const form = byId('user-form');
        const fields = [form.elements.name, form.elements.email, form.elements.age];
        const values = fields.map(field => field.value);
        const output = byId('form-output');
        const previous = [...output.childNodes];
        try {
            fields.forEach(field => { field.value = ''; });
            form.requestSubmit();
            equal(output.querySelectorAll('.error-message li').length, 3);
            ['Игорь', 'i@example.com', '24'].forEach((value, i) => { fields[i].value = value; });
            form.requestSubmit();
            equal(output.querySelector('.success-message').textContent.includes('Игорь'), true);
        } finally {
            fields.forEach((field, i) => { field.value = values[i]; });
            output.replaceChildren(...previous);
        }
    }]
];
runTests();
