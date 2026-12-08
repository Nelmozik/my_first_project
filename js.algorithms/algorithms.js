'use strict';

// O(√n): достаточно проверить делители до квадратного корня.
function isPrime(number) {
    if (!Number.isSafeInteger(number) || number < 2) return false;
    if (number % 2 === 0) return number === 2;
    for (let divisor = 3; divisor * divisor <= number; divisor += 2) {
        if (number % divisor === 0) return false;
    }
    return true;
}

// O(n) времени, O(1) дополнительной памяти.
function factorial(n) {
    if (!Number.isSafeInteger(n) || n < 0 || n > 170) {
        throw new RangeError('Допустимы целые числа от 0 до 170');
    }
    let result = 1;
    for (let value = 2; value <= n; value++) result *= value;
    return result;
}

// O(n) времени и памяти для результата.
function fibonacci(n) {
    if (!Number.isSafeInteger(n) || n < 0 || n > 79) {
        throw new RangeError('Допустимы целые числа от 0 до 79');
    }
    const numbers = [];
    let first = 0;
    let second = 1;
    for (let i = 0; i < n; i++) {
        numbers.push(first);
        [first, second] = [second, first + second];
    }
    return numbers;
}

// O(log(min(|a|, |b|))) для ненулевых аргументов.
function gcd(a, b) {
    if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) {
        throw new TypeError('Аргументы должны быть целыми числами');
    }
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) [a, b] = [b, a % b];
    return a;
}

// O(n).
function isPalindrome(str) {
    const clean = str.toLowerCase().replace(/\s/g, '');
    return clean === reverseString(clean);
}

// O(n).
function countVowels(str) {
    let count = 0;
    const vowels = 'аеёиоуыэюяaeiou';
    for (const letter of str.toLowerCase()) {
        if (vowels.includes(letter)) count++;
    }
    return count;
}

// Один проход, O(n). for...of обходит символы Unicode целиком.
function reverseString(str) {
    let result = '';
    for (const letter of str) result = letter + result;
    return result;
}

// O(n). При равной длине оставляем первое из слов.
function findLongestWord(sentence) {
    const words = sentence.match(/\p{L}+(?:[-–]\p{L}+)*/gu) || [];
    let longest = '';
    for (const word of words) {
        if (word.length > longest.length) longest = word;
    }
    return longest;
}

// O(n).
function findMax(arr) {
    let max = arr[0];
    for (const value of arr) {
        if (value > max) max = value;
    }
    return max;
}

// В среднем O(n), первые вхождения сохраняют порядок.
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

// O(n²) в худшем случае, O(n) на уже отсортированном массиве.
function bubbleSort(arr) {
    const sorted = [...arr];
    for (let end = sorted.length - 1; end > 0; end--) {
        let swapped = false;
        for (let i = 0; i < end; i++) {
            if (sorted[i] > sorted[i + 1]) {
                [sorted[i], sorted[i + 1]] = [sorted[i + 1], sorted[i]];
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return sorted;
}

// O(log n). Массив должен быть отсортирован по возрастанию.
function binarySearch(sortedArr, target) {
    let left = 0;
    let right = sortedArr.length - 1;
    while (left <= right) {
        const middle = Math.floor((left + right) / 2);
        if (sortedArr[middle] === target) return middle;
        if (sortedArr[middle] < target) left = middle + 1;
        else right = middle - 1;
    }
    return -1;
}

function formatCurrency(amount, currency = '₽') {
    const formatted = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount).replace(/,/g, ' ');
    return `${formatted} ${currency}`;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function generatePassword(length = 8) {
    if (!Number.isSafeInteger(length) || length < 4) {
        throw new RangeError('Минимальная длина пароля — 4 символа');
    }
    const groups = ['abcdefghijklmnopqrstuvwxyz', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '0123456789', '!@#$%&*?'];
    const allCharacters = groups.join('');
    const buffer = new Uint32Array(1);
    function randomIndex(size) {
        const range = 2 ** 32;
        const limit = range - range % size;
        do {
            crypto.getRandomValues(buffer);
        } while (buffer[0] >= limit);
        return buffer[0] % size;
    }
    const result = groups.map(group => group[randomIndex(group.length)]);
    while (result.length < length) result.push(allCharacters[randomIndex(allCharacters.length)]);
    for (let i = result.length - 1; i > 0; i--) {
        const j = randomIndex(i + 1);
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result.join('');
}
