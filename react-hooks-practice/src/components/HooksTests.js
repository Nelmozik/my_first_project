import React, { useState } from 'react';
import { flushSync } from 'react-dom';
import { cartReducer, stopwatchReducer } from './AdvancedHooks.js';

function expect(condition, message) {
    if (!condition) throw new Error(message);
}

export default function HooksTests() {
    const [results, setResults] = useState([]);

    function runTests() {
        const checks = [
            ['Корзина объединяет одинаковые позиции', () => {
                const product = { id: 1, name: 'Блокнот', price: 120 };
                const action = { type: 'ADD_ITEM', payload: product };
                const initial = { items: [] };
                const after = cartReducer(cartReducer(initial, action), action);
                expect(after.items.length === 1 && after.items[0].quantity === 2, 'Ожидалась одна позиция с количеством 2');
                expect(initial.items.length === 0, 'Начальное состояние изменилось');
                const removed = cartReducer(after, { type: 'UPDATE_QUANTITY', payload: { id: 1, quantity: 0 } });
                expect(removed.items.length === 0, 'Позиция с нулевым количеством осталась в корзине');
            }],
            ['Секундомер сохраняет время круга', () => {
                const initial = { running: false, time: 0, laps: [] };
                const after = ['START', 'TICK', 'LAP', 'STOP', 'TICK'].reduce(
                    (state, type) => stopwatchReducer(state, { type }), initial
                );
                expect(after.time === 1 && after.laps[0] === 1, 'Неверное время после остановки');
                expect(initial.laps.length === 0, 'Начальный массив кругов изменился');
            }],
            ['Счётчик меняет значение после клика', () => {
                const demo = document.querySelector('[data-demo="counter"]');
                const output = demo.querySelector('output');
                const [minus, plus] = demo.querySelectorAll('button');
                const before = Number(output.textContent);
                flushSync(() => plus.click());
                try {
                    expect(Number(output.textContent) === before + 1, 'Значение счётчика не увеличилось');
                } finally {
                    flushSync(() => minus.click());
                }
            }],
            ['useToggle меняет видимость блока', () => {
                const demo = document.querySelector('[data-demo="toggle"]');
                const button = demo.querySelector('button');
                const visible = Boolean(demo.querySelector('p'));
                flushSync(() => button.click());
                try {
                    expect(Boolean(demo.querySelector('p')) !== visible, 'Видимость не изменилась');
                } finally {
                    flushSync(() => button.click());
                }
            }]
        ];
        setResults(checks.map(([name, check]) => {
            try {
                check();
                return { name, passed: true };
            } catch (error) {
                return { name, passed: false, error: error.message };
            }
        }));
    }

    return (
        <section>
            <h2>Проверка работы</h2>
            <button onClick={runTests}>Запустить тесты</button>
            {results.length > 0 && <p id="test-summary" role="status">Пройдено {results.filter(result => result.passed).length} из {results.length}</p>}
            <ol id="hooks-results">
                {results.map(({ name, passed, error }) => (
                    <li key={name} className={passed ? 'pass' : 'fail'}>{name}{error && ` — ${error}`}</li>
                ))}
            </ol>
        </section>
    );
}
