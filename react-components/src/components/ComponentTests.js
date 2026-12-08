import React, { useState } from 'react';
import { flushSync } from 'react-dom';

function checkCounter(container) {
  const box = container.querySelector(':scope > div');
  const output = box.querySelector('.counter');
  const [decrease, , increase] = box.querySelectorAll('button');
  const previous = Number(output.textContent);
  flushSync(() => increase.click());
  const increased = Number(output.textContent) === previous + 1;
  flushSync(() => decrease.click());
  return increased && Number(output.textContent) === previous;
}

export function ComponentTests() {
  const [results, setResults] = useState([]);

  function runTests() {
    const checks = [
      ['Карточка принимает и отображает children', () => Boolean(document.querySelector('.info-card .info-card-title'))],
      ['Классовый счётчик реагирует на кнопки', () => checkCounter(document.getElementById('stateful-output-1'))],
      ['Счётчик с useState реагирует на кнопки', () => checkCounter(document.getElementById('hooks-output-1'))],
      ['Тема переключается через контекст', () => {
        const panel = document.querySelector('.theme-wrapper');
        const button = panel.querySelector('button');
        const previous = panel.className;
        flushSync(() => button.click());
        const changed = panel.className !== previous;
        flushSync(() => button.click());
        return changed && panel.className === previous;
      }]
    ];
    setResults(checks.map(([name, check]) => {
      try {
        return { name, passed: check() };
      } catch {
        return { name, passed: false };
      }
    }));
  }

  return (
    <section className="task-section">
      <h2>Проверка работы</h2>
      <button type="button" onClick={runTests}>Запустить тесты компонентов</button>
      {results.length > 0 && (
        <>
          <p id="test-summary" role="status">Пройдено {results.filter(result => result.passed).length} из {results.length}</p>
          <ul>{results.map(({ name, passed }) => <li key={name}>{passed ? '✓' : '✗'} {name}</li>)}</ul>
        </>
      )}
    </section>
  );
}

export default ComponentTests;
