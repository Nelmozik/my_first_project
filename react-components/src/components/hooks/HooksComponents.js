import React, { useState, useEffect, createContext, useContext } from 'react';
import './HooksComponents.css';

// ЗАДАНИЕ 6: Хуки useState и useEffect

// 6.1. Функциональный компонент CounterWithHooks
export function CounterWithHooks({ initialValue = 0 }) {
  const [count, setCount] = useState(initialValue);

  return (
    <div className="hooks-card">
      <h4>Счетчик на хуках (useState)</h4>
      <div className="counter">{count}</div>
      <div>
        <button type="button" onClick={() => setCount((c) => c - 1)}>-1</button>
        <button type="button" onClick={() => setCount(initialValue)}>Сброс</button>
        <button type="button" onClick={() => setCount((c) => c + 1)}>+1</button>
      </div>
    </div>
  );
}

// 6.2. Компонент UserProfile с использованием useState
export function UserProfile() {
  const [profile, setProfile] = useState({
    name: 'Иван Петров',
    email: 'ivan@example.com',
    role: 'Студент'
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSaved(false);
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <div className="hooks-card">
      <h4>Профиль пользователя (useState)</h4>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={profile.name}
          onChange={handleChange}
          placeholder="Имя"
        />
        <input
          type="email"
          name="email"
          value={profile.email}
          onChange={handleChange}
          placeholder="Email"
        />
        <select name="role" value={profile.role} onChange={handleChange}>
          <option value="Студент">Студент</option>
          <option value="Разработчик">Разработчик</option>
          <option value="Преподаватель">Преподаватель</option>
        </select>
        <button type="submit">Сохранить</button>
      </form>
      <p>
        Текущий профиль: {profile.name} ({profile.email}) — {profile.role}
      </p>
      {saved && <div className="success" style={{ padding: '0.5rem' }}>Профиль обновлен!</div>}
    </div>
  );
}

// 6.3. Компонент EffectDemo с использованием useEffect
export function EffectDemo() {
  const [clicks, setClicks] = useState(0);
  const [log, setLog] = useState('Компонент смонтирован');

  useEffect(() => {
    document.addEventListener('visibilitychange', logVisibility);
    function logVisibility() {
      console.log('Видимость вкладки:', document.visibilityState);
    }
    return () => document.removeEventListener('visibilitychange', logVisibility);
  }, []);

  useEffect(() => {
    setLog(`Эффект сработал: кликов = ${clicks}`);
  }, [clicks]);

  return (
    <div className="hooks-card">
      <h4>Демонстрация useEffect</h4>
      <p>{log}</p>
      <button type="button" onClick={() => setClicks((c) => c + 1)}>
        Увеличить ({clicks})
      </button>
    </div>
  );
}

// ЗАДАНИЕ 7: Кастомные хуки и useContext

// 7.1. Кастомный хук useLocalStorage
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error('Ошибка записи в localStorage:', error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

// 7.2. Кастомный хук useFetch
export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setData(null);

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!controller.signal.aborted) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

// 7.3. Context для темы и компонент ThemeToggle
export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {}
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('app_theme', 'light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`theme-wrapper theme-${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { data: post, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts/1');

  return (
    <div className="hooks-card">
      <h4>ThemeToggle (useContext + useLocalStorage + useFetch)</h4>
      <p>
        Текущая тема: <strong>{theme === 'light' ? 'Светлая' : 'Темная'}</strong>
      </p>
      <button type="button" onClick={toggleTheme}>
        Переключить тему
      </button>
      <div style={{ marginTop: '0.75rem' }}>
        <small>
          useFetch результат: {loading ? 'загрузка...' : error || post?.title || 'нет данных'}
        </small>
      </div>
    </div>
  );
}

// Основной компонент раздела
function HooksComponents() {
  return (
    <section className="task-section">
      <h2>React Hooks</h2>

      <div className="component-demo">
        <h3>Задание 6: useState и useEffect</h3>
        <div id="hooks-output-1" className="output">
          <CounterWithHooks />
          <UserProfile />
          <EffectDemo />
        </div>
      </div>

      <div className="component-demo">
        <h3>Задание 7: Кастомные хуки и Context</h3>
        <div id="hooks-output-2" className="output">
          <ThemeProvider>
            <ThemeToggle />
          </ThemeProvider>
        </div>
      </div>
    </section>
  );
}

export default HooksComponents;
