import React, { useEffect, useRef, useState } from 'react';

const usersUrl = import.meta.env.BASE_URL + 'data/users.json';

export function Counter() {
    const [count, setCount] = useState(0);
    return (
        <article className="demo" data-demo="counter">
            <h3>Счётчик</h3>
            <output aria-label="Значение счётчика">{count}</output>
            <div className="actions">
                <button onClick={() => setCount(value => value - 1)}>−1</button>
                <button onClick={() => setCount(value => value + 1)}>+1</button>
                <button onClick={() => setCount(0)}>Сбросить</button>
            </div>
        </article>
    );
}

export function UserForm() {
    const [user, setUser] = useState({ name: '', email: '', age: '' });
    function update(event) {
        const { name, value } = event.target;
        setUser(previous => ({ ...previous, [name]: value }));
    }
    return (
        <article className="demo">
            <h3>Форма пользователя</h3>
            <label>Имя<input name="name" value={user.name} onChange={update} /></label>
            <label>Email<input name="email" type="email" value={user.email} onChange={update} /></label>
            <label>Возраст<input name="age" type="number" min="1" value={user.age} onChange={update} /></label>
            <p>Имя: {user.name || '—'} · Email: {user.email || '—'} · Возраст: {user.age || '—'}</p>
        </article>
    );
}

export function TodoList() {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');
    const [filter, setFilter] = useState('all');
    const nextId = useRef(1);

    function add(event) {
        event.preventDefault();
        const text = input.trim();
        if (!text) return;
        const task = { id: nextId.current++, text, completed: false };
        setTodos(previous => [...previous, task]);
        setInput('');
    }

    function toggle(id) {
        setTodos(previous => previous.map(task => task.id === id
            ? { ...task, completed: !task.completed }
            : task));
    }

    const visible = todos.filter(task => filter === 'all' || task.completed === (filter === 'completed'));
    return (
        <article className="demo" data-demo="todo">
            <h3>Список задач</h3>
            <form onSubmit={add}>
                <label>Новая задача<input value={input} onChange={event => setInput(event.target.value)} /></label>
                <button>Добавить</button>
            </form>
            <label>Показать{' '}
                <select value={filter} onChange={event => setFilter(event.target.value)}>
                    <option value="all">Все</option>
                    <option value="active">Активные</option>
                    <option value="completed">Выполненные</option>
                </select>
            </label>
            <ul>{visible.map(task => (
                <li key={task.id}>
                    <label className={task.completed ? 'done' : ''}>
                        <input type="checkbox" checked={task.completed} onChange={() => toggle(task.id)} />
                        {' '}{task.text}
                    </label>
                </li>
            ))}</ul>
            {visible.length === 0 && <p>В этом списке пока нет задач.</p>}
        </article>
    );
}

export function Timer() {
    const [time, setTime] = useState(0);
    const [running, setRunning] = useState(false);
    useEffect(() => {
        if (!running) return;
        const interval = setInterval(() => setTime(value => value + 1), 1000);
        return () => clearInterval(interval);
    }, [running]);

    return (
        <article className="demo" data-demo="timer">
            <h3>Таймер</h3>
            <output>{time} сек.</output>
            <div className="actions">
                <button onClick={() => setRunning(value => !value)}>{running ? 'Пауза' : 'Старт'}</button>
                <button onClick={() => { setRunning(false); setTime(0); }}>Сбросить</button>
            </div>
        </article>
    );
}

function readSize() {
    return { width: window.innerWidth, height: window.innerHeight };
}

export function useWindowSize() {
    const [size, setSize] = useState(readSize);
    useEffect(() => {
        const update = () => setSize(readSize());
        window.addEventListener('resize', update);
        update();
        return () => window.removeEventListener('resize', update);
    }, []);
    return size;
}

export function WindowSize() {
    const { width, height } = useWindowSize();
    return <article className="demo"><h3>Размер окна</h3><p>{width} × {height} px</p></article>;
}

export function DataFetcher() {
    const [user, setUser] = useState(null);
    const [error, setError] = useState('');
    useEffect(() => {
        const controller = new AbortController();
        fetch(usersUrl, { signal: controller.signal })
            .then(response => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.json();
            })
            .then(data => { if (!controller.signal.aborted) setUser(data[0]); })
            .catch(error => { if (!controller.signal.aborted) setError(error.message); });
        return () => controller.abort();
    }, []);

    return (
        <article className="demo" data-demo="user-fetch">
            <h3>Загрузка профиля</h3>
            {error ? <p role="alert">Ошибка: {error}</p> : user
                ? <p>{user.name}<br />{user.email}<br />{user.city}</p>
                : <p role="status">Загрузка…</p>}
        </article>
    );
}

export default function BasicHooks() {
    return (
        <section>
            <h2>Базовые хуки — useState и useEffect</h2>
            <div className="demos">
                <Counter /><UserForm /><TodoList /><Timer /><WindowSize /><DataFetcher />
            </div>
        </section>
    );
}
