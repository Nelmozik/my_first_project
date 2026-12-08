'use strict';

function sum(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

function createUser({ name, age, email = 'не указан' }) {
    return `Пользователь: ${name}, возраст: ${age}, email: ${email}`;
}

function secretMessage(password, message) {
    return attempt => attempt === password ? message : 'Доступ запрещен';
}

// Как в математической композиции, первой выполняется правая функция.
function compose(...functions) {
    return value => functions.reduceRight((result, fn) => fn(result), value);
}

function myMap(array, callback, thisArg) {
    if (typeof callback !== 'function') throw new TypeError('Ожидалась функция');
    const length = array.length;
    const result = new Array(length);
    for (let i = 0; i < length; i++) {
        if (i in array) result[i] = callback.call(thisArg, array[i], i, array);
    }
    return result;
}

function myFilter(array, callback, thisArg) {
    if (typeof callback !== 'function') throw new TypeError('Ожидалась функция');
    const length = array.length;
    const result = [];
    for (let i = 0; i < length; i++) {
        if (!(i in array)) continue;
        const value = array[i];
        if (callback.call(thisArg, value, i, array)) result.push(value);
    }
    return result;
}

function myReduce(array, callback, initialValue) {
    if (typeof callback !== 'function') throw new TypeError('Ожидалась функция');
    const length = array.length;
    let index = 0;
    let result = initialValue;
    if (arguments.length < 3) {
        while (index < length && !(index in array)) index++;
        if (index === length) throw new TypeError('Пустой массив без начального значения');
        result = array[index++];
    }
    for (; index < length; index++) {
        if (index in array) result = callback(result, array[index], index, array);
    }
    return result;
}

function curry(fn) {
    function collect(...args) {
        if (args.length >= fn.length) return fn(...args);
        return (...next) => collect(...args, ...next);
    }
    return collect;
}

function memoize(fn) {
    const cache = new Map();
    const resultKey = Symbol('результат');
    return function (...args) {
        let branch = cache;
        for (const arg of [this, ...args]) {
            if (!branch.has(arg)) branch.set(arg, new Map());
            branch = branch.get(arg);
        }
        if (!branch.has(resultKey)) branch.set(resultKey, fn.apply(this, args));
        return branch.get(resultKey);
    };
}

function debounce(fn, delay) {
    let timerId;
    return function (...args) {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn.apply(this, args), delay);
    };
}

function throttle(fn, interval) {
    let lastCall = -Infinity;
    return function (...args) {
        const now = performance.now();
        if (now - lastCall < interval) return;
        lastCall = now;
        return fn.apply(this, args);
    };
}

function createValidator({ minLength = 0, requireDigit = false, requireUppercase = false } = {}) {
    return value => value.length >= minLength
        && (!requireDigit || /\d/.test(value))
        && (!requireUppercase || /\p{Lu}/u.test(value));
}
