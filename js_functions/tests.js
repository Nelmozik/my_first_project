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

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const tests = [
    ['Сумма нескольких аргументов и пустого набора', () => equal([sum(3, -1, 6), sum()], [8, 0])],
    ['Пользователь без email', () => equal(createUser({ name: 'Ирина', age: 20 }), 'Пользователь: Ирина, возраст: 20, email: не указан')],
    ['Замыкание проверяет пароль', () => {
        const getMessage = secretMessage('код', 'Привет');
        equal([getMessage('123'), getMessage('код')], ['Доступ запрещен', 'Привет']);
    }],
    ['Композиция справа налево', () => equal([compose(x => x + 1, x => x * 2)(3), compose()(3)], [7, 3])],
    ['myMap использует индекс и сохраняет пропуски', () => {
        const result = myMap([1, , 4], (value, index) => value + index);
        equal(result, [1, , 6]);
        equal(1 in result, false);
    }],
    ['myFilter пропускает пустые позиции', () => equal(myFilter([1, , 4, 7], n => n > 1), [4, 7])],
    ['Методы проверяют тип функции даже на пустом массиве', () => {
        for (const method of [myMap, myFilter, myReduce]) throws(() => method([], null), TypeError);
    }],
    ['myReduce с начальным значением и без него', () => {
        equal(myReduce([2, 3], (a, b) => a * b, 4), 24);
        equal(myReduce([, 2, 3], (a, b) => a * b), 6);
        equal(myReduce([], () => 1, undefined) === undefined, true);
    }],
    ['myReduce без значения на пустом массиве', () => throws(() => myReduce([], sum), TypeError)],
    ['Каррирование поддерживает поэтапную передачу аргументов', () => {
        const add = curry((a, b, c) => a + b + c);
        equal([add(1)(2)(3), add(1, 2)(3)], [6, 6]);
    }],
    ['Мемоизация различает объекты и кеширует undefined', () => {
        let calls = 0;
        const read = memoize(object => { calls++; return object.value; });
        const object = {};
        read(object);
        read(object);
        read({});
        equal(calls, 2);
    }],
    ['Дебаунсинг передаёт последнее значение и контекст', async () => {
        const demo = { values: [] };
        demo.update = debounce(function (value) { this.values.push(value); }, 40);
        demo.update('а');
        demo.update('б');
        equal(demo.values, []);
        await wait(100);
        equal(demo.values, ['б']);
    }],
    ['Троттлинг пропускает повторный вызов после интервала', async () => {
        const values = [];
        const update = throttle(value => values.push(value), 40);
        update(1);
        update(2);
        equal(values, [1]);
        await wait(100);
        update(3);
        equal(values, [1, 3]);
    }],
    ['Валидатор длины, цифры и заглавной буквы', () => {
        const check = createValidator({ minLength: 4, requireDigit: true, requireUppercase: true });
        equal(['Абв1', 'Абвг', 'абв1', 'А1'].map(check), [true, false, false, false]);
    }]
];

document.getElementById('demo-input').addEventListener('input', debounce(event => {
    document.getElementById('demo-result').textContent = event.target.value || 'Поле пустое';
}, 400));
runTests();
