import React, { createContext, memo, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';

const products = [
    { id: 1, name: 'Блокнот', price: 120 },
    { id: 2, name: 'Ручка', price: 50 },
    { id: 3, name: 'Папка', price: 200 }
];

export function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM': {
            const item = state.items.find(item => item.id === action.payload.id);
            return item
                ? cartReducer(state, { type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity + 1 } })
                : { items: [...state.items, { ...action.payload, quantity: 1 }] };
        }
        case 'REMOVE_ITEM':
            return { items: state.items.filter(item => item.id !== action.payload) };
        case 'UPDATE_QUANTITY': {
            const { id, quantity } = action.payload;
            if (quantity <= 0) return cartReducer(state, { type: 'REMOVE_ITEM', payload: id });
            return { items: state.items.map(item => item.id === id ? { ...item, quantity } : item) };
        }
        case 'CLEAR_CART':
            return { items: [] };
        default:
            return state;
    }
}

export function ShoppingCart() {
    const [state, dispatch] = useReducer(cartReducer, { items: [] });
    const total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return (
        <article className="demo" data-demo="cart">
            <h3>Корзина</h3>
            <div className="actions">{products.map(product => (
                <button key={product.id} onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}>{product.name} +</button>
            ))}</div>
            <ul>{state.items.map(item => (
                <li key={item.id}>
                    {item.name} — {item.quantity} шт.
                    <div className="actions">
                        <button aria-label={`Уменьшить количество: ${item.name}`}
                            onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity - 1 } })}>−</button>
                        <button aria-label={`Увеличить количество: ${item.name}`}
                            onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity + 1 } })}>+</button>
                        <button onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}>Удалить</button>
                    </div>
                </li>
            ))}</ul>
            <p>Итого: <output>{total} ₽</output></p>
            <button disabled={!state.items.length} onClick={() => dispatch({ type: 'CLEAR_CART' })}>Очистить</button>
        </article>
    );
}

const initialStopwatch = { time: 0, running: false, laps: [] };

export function stopwatchReducer(state, action) {
    switch (action.type) {
        case 'START': return { ...state, running: true };
        case 'STOP': return { ...state, running: false };
        case 'RESET': return initialStopwatch;
        case 'TICK': return state.running ? { ...state, time: state.time + 1 } : state;
        case 'LAP': return { ...state, laps: [...state.laps, state.time] };
        default: return state;
    }
}

export function Stopwatch() {
    const [state, dispatch] = useReducer(stopwatchReducer, initialStopwatch);
    useEffect(() => {
        if (!state.running) return;
        const id = setInterval(() => dispatch({ type: 'TICK' }), 1000);
        return () => clearInterval(id);
    }, [state.running]);

    return (
        <article className="demo" data-demo="stopwatch">
            <h3>Секундомер</h3>
            <output>{state.time} сек.</output>
            <div className="actions">
                <button onClick={() => dispatch({ type: state.running ? 'STOP' : 'START' })}>{state.running ? 'Стоп' : 'Старт'}</button>
                <button disabled={!state.running} onClick={() => dispatch({ type: 'LAP' })}>Круг</button>
                <button onClick={() => dispatch({ type: 'RESET' })}>Сбросить</button>
            </div>
            {state.laps.length > 0 && <ol>{state.laps.map((time, index) => <li key={index}>{time} сек.</li>)}</ol>}
        </article>
    );
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');
    const toggleTheme = useCallback(() => setTheme(value => value === 'light' ? 'dark' : 'light'), []);
    const context = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
    return <ThemeContext.Provider value={context}>{children}</ThemeContext.Provider>;
}

export function ThemeToggle() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    return (
        <article className={`demo ${theme}`} data-demo="theme">
            <h3>Тема</h3>
            <p>{theme === 'light' ? 'Светлая' : 'Тёмная'}</p>
            <button onClick={toggleTheme}>Переключить тему</button>
        </article>
    );
}

const IncrementButton = memo(function IncrementButton({ onClick }) {
    return <button onClick={onClick}>Увеличить множитель</button>;
});

export function ExpensiveCalculation() {
    const [number, setNumber] = useState(1);
    const [clicks, setClicks] = useState(0);
    const increase = useCallback(() => setNumber(value => value + 1), []);
    const result = useMemo(() => {
        let sum = 0;
        for (let i = 1; i <= 100000; i++) sum += i * number;
        return sum;
    }, [number]);

    return (
        <article className="demo">
            <h3>Мемоизация вычислений</h3>
            <p>Множитель: {number}. Сумма: {result.toLocaleString('ru-RU')}.</p>
            <div className="actions">
                <IncrementButton onClick={increase} />
                <button onClick={() => setClicks(value => value + 1)}>Клики: {clicks}</button>
            </div>
        </article>
    );
}

export function FocusInput() {
    const input = useRef(null);
    return (
        <article className="demo" data-demo="focus">
            <h3>Фокус поля</h3>
            <label>Текст<input ref={input} /></label>
            <button onClick={() => input.current.focus()}>Поставить фокус</button>
        </article>
    );
}

export function PreviousValue() {
    const [value, setValue] = useState('');
    const [previous, setPrevious] = useState('');
    const lastValue = useRef('');
    function update(event) {
        const next = event.target.value;
        setPrevious(lastValue.current);
        lastValue.current = next;
        setValue(next);
    }
    return (
        <article className="demo">
            <h3>Предыдущее значение</h3>
            <label>Текст<input value={value} onChange={update} /></label>
            <p>Сейчас: {value || '—'} · До ввода: {previous || '—'}</p>
        </article>
    );
}

export default function AdvancedHooks() {
    return (
        <section>
            <h2>Продвинутые хуки</h2>
            <div className="demos">
                <ShoppingCart /><Stopwatch /><ThemeProvider><ThemeToggle /></ThemeProvider>
                <ExpensiveCalculation /><FocusInput /><PreviousValue />
            </div>
        </section>
    );
}
