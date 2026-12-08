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
    ['Простые числа и границы', () => equal([2, 7, 9, 1, -3, 3.5].map(isPrime), [true, true, false, false, false, false])],
    ['Факториал и 0!', () => equal([factorial(5), factorial(0)], [120, 1])],
    ['Отрицательный факториал вызывает ошибку', () => throws(() => factorial(-1), RangeError)],
    ['Последовательность Фибоначчи', () => equal(fibonacci(6), [0, 1, 1, 2, 3, 5])],
    ['Пустая последовательность', () => equal(fibonacci(0), [])],
    ['НОД положительных чисел и нуля', () => equal([gcd(54, 24), gcd(-8, 0), gcd(0, 0)], [6, 8, 0])],
    ['Палиндром без учёта регистра и пробелов', () => equal([isPalindrome('А роза упала на лапу Азора'), isPalindrome('кот')], [true, false])],
    ['Гласные двух алфавитов', () => equal([countVowels('JavaScript'), countVowels('Ёж и кот')], [3, 3])],
    ['Переворот строки с эмодзи', () => equal(reverseString('а🙂б'), 'б🙂а')],
    ['Самое длинное слово без знаков препинания', () => equal(findLongestWord('Идёт дождь, потом — солнце!'), 'солнце')],
    ['Самое длинное слово в пустой строке', () => equal(findLongestWord(''), '')],
    ['Максимум среди отрицательных и в пустом массиве', () => equal([findMax([-9, -2, -4]), findMax([]) === undefined], [-2, true])],
    ['Сохранение порядка при удалении дублей', () => equal(removeDuplicates([2, 1, 2, 3, 1]), [2, 1, 3])],
    ['Пузырьковая сортировка сохраняет исходный массив', () => {
        const numbers = [5, 2, 1, 2];
        equal(bubbleSort(numbers), [1, 2, 2, 5]);
        equal(numbers, [5, 2, 1, 2]);
    }],
    ['Бинарный поиск, включая пустой массив', () => equal([binarySearch([1, 3, 5], 5), binarySearch([1, 3, 5], 2), binarySearch([], 5)], [2, -1, -1])],
    ['Формат суммы', () => equal([formatCurrency(1234.56), formatCurrency(-10, '$')], ['1 234.56 ₽', '-10.00 $'])],
    ['Проверка адреса', () => equal(['user@example.com', 'user.example.com', 'a b@example.com'].map(isValidEmail), [true, false, false])],
    ['Пароль содержит все четыре типа символов', () => {
        for (const length of [4, 8, 12]) {
            const password = generatePassword(length);
            equal([password.length, /[a-z]/.test(password), /[A-Z]/.test(password), /\d/.test(password), /[!@#$%&*?]/.test(password)],
                [length, true, true, true, true]);
        }
    }],
    ['Слишком короткий пароль вызывает ошибку', () => throws(() => generatePassword(3), RangeError)]
];

document.getElementById('prime-form').addEventListener('submit', event => {
    event.preventDefault();
    const number = document.getElementById('prime-number').valueAsNumber;
    document.getElementById('prime-result').textContent = Number.isSafeInteger(number)
        ? (isPrime(number) ? 'Простое число' : 'Число не является простым')
        : 'Введите целое число в безопасном диапазоне JavaScript.';
});
runTests();
