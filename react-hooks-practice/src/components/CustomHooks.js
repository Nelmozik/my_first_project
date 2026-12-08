import React, { useEffect, useState } from 'react';
import { useWindowSize } from './BasicHooks.js';

export { useWindowSize };

export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const stored = localStorage.getItem(key);
            return stored === null ? initialValue : JSON.parse(stored);
        } catch {
            return initialValue;
        }
    });
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.warn('Не удалось сохранить значение:', error.message);
        }
    }, [key, value]);
    return [value, setValue];
}

export function useFetch(url) {
    const [result, setResult] = useState({ data: null, loading: Boolean(url), error: null });
    useEffect(() => {
        if (!url) {
            setResult({ data: null, loading: false, error: null });
            return;
        }
        const controller = new AbortController();
        setResult({ data: null, loading: true, error: null });
        async function load() {
            try {
                const response = await fetch(url, { signal: controller.signal });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const data = await response.json();
                if (!controller.signal.aborted) setResult({ data, loading: false, error: null });
            } catch (error) {
                if (!controller.signal.aborted) setResult({ data: null, loading: false, error: error.message });
            }
        }
        load();
        return () => controller.abort();
    }, [url]);
    return result;
}

export function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);
    return [value, () => setValue(previous => !previous)];
}

export function useDebounce(value, delay) {
    const [debounced, setDebounced] = useState(value);
    useEffect(() => {
        const id = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(id);
    }, [value, delay]);
    return debounced;
}

export function LocalStorageDemo() {
    const [name, setName] = useLocalStorage('pr16-username', '');
    return (
        <article className="demo" data-demo="storage">
            <h3>Сохранение в localStorage</h3>
            <label>Имя<input value={name} onChange={event => setName(event.target.value)} /></label>
            <button onClick={() => setName('')}>Очистить</button>
        </article>
    );
}

export function FetchDemo() {
    const { data, loading, error } = useFetch(import.meta.env.BASE_URL + 'data/users.json');
    return (
        <article className="demo" data-demo="users">
            <h3>Список пользователей</h3>
            {loading && <p role="status">Загрузка…</p>}
            {error && <p role="alert">Ошибка: {error}</p>}
            {data && <ul>{data.map(user => <li key={user.id}>{user.name} · {user.email}</li>)}</ul>}
        </article>
    );
}

export function ToggleDemo() {
    const [visible, toggle] = useToggle();
    return (
        <article className="demo" data-demo="toggle">
            <h3>Видимость блока</h3>
            <button onClick={toggle} aria-expanded={visible}>{visible ? 'Скрыть' : 'Показать'}</button>
            {visible && <p>Этот текст появляется по нажатию.</p>}
        </article>
    );
}

const searchItems = ['Велосипед', 'Велошлем', 'Замок', 'Фонарь', 'Велонасос'];

export function DebounceDemo() {
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search.trim().toLowerCase(), 500);
    const results = debouncedSearch ? searchItems.filter(item => item.toLowerCase().includes(debouncedSearch)) : [];
    return (
        <article className="demo" data-demo="debounce">
            <h3>Поиск с задержкой</h3>
            <label>Поиск (500 мс)<input value={search} onChange={event => setSearch(event.target.value)} /></label>
            <p>Запрос: <output>{debouncedSearch || '—'}</output></p>
            {results.length > 0 && <ul>{results.map(item => <li key={item}>{item}</li>)}</ul>}
            {debouncedSearch && !results.length && <p>Совпадений нет.</p>}
        </article>
    );
}

export function WindowSizeDemo() {
    const { width, height } = useWindowSize();
    return <article className="demo"><h3>Повторное использование useWindowSize</h3><p>{width} × {height} px</p></article>;
}

export default function CustomHooks() {
    return (
        <section>
            <h2>Кастомные хуки</h2>
            <div className="demos">
                <LocalStorageDemo /><FetchDemo /><ToggleDemo /><DebounceDemo /><WindowSizeDemo />
            </div>
        </section>
    );
}
