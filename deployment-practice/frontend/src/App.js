import React, { useEffect, useRef, useState } from 'react';
import { api } from './api.js';
import ItemForm from './components/ItemForm.js';
import ItemList from './components/ItemList.js';

export default function App() {
    const [items, setItems] = useState([]);
    const [editing, setEditing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [ready, setReady] = useState(false);
    const [saving, setSaving] = useState(false);
    const [version, setVersion] = useState(0);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const activeList = useRef(null);

    useEffect(() => {
        if (saving) return;
        async function load() {
            if (activeList.current) return;
            const controller = new AbortController();
            activeList.current = controller;
            setLoading(true);
            try {
                const data = await api.list(controller.signal);
                if (!controller.signal.aborted) {
                    setItems(data);
                    setReady(true);
                    setError(current => current.startsWith('Список: ') ? '' : current);
                }
            } catch (error) {
                if (!controller.signal.aborted) setError('Список: ' + error.message);
            } finally {
                if (activeList.current === controller) {
                    activeList.current = null;
                    setLoading(false);
                }
            }
        }
        load();
        const timer = setInterval(load, 20000);
        return () => {
            clearInterval(timer);
            activeList.current?.abort();
            activeList.current = null;
        };
    }, [saving, version]);

    async function mutate(operation, success, optimistic) {
        if (saving) return false;
        activeList.current?.abort();
        activeList.current = null;
        setLoading(false);
        setSaving(true);
        setError('');
        setNotice('');
        const before = items;
        if (optimistic) setItems(optimistic(items));
        try {
            const result = await operation();
            if (result?.id && !optimistic) {
                setItems(current => current.some(item => item.id === result.id)
                    ? current.map(item => item.id === result.id ? result : item) : [...current, result]);
            }
            setNotice(success);
            return true;
        } catch (error) {
            if (optimistic) setItems(before);
            setError(error.message);
            return false;
        } finally {
            setSaving(false);
        }
    }

    async function save(values) {
        const success = editing
            ? await mutate(() => api.update(editing.id, values), 'Изменения сохранены')
            : await mutate(() => api.create(values), 'Задача добавлена');
        if (success) setEditing(null);
        return success;
    }

    function toggle(item) {
        const completed = !item.completed;
        mutate(() => api.update(item.id, { completed }), 'Статус обновлён',
            rows => rows.map(row => row.id === item.id ? { ...row, completed } : row));
    }

    async function remove(item) {
        if (!window.confirm(`Удалить задачу «${item.title}»?`)) return;
        const success = await mutate(() => api.remove(item.id), 'Задача удалена',
            rows => rows.filter(row => row.id !== item.id));
        if (success && editing?.id === item.id) setEditing(null);
    }

    return <main>
        <header><h1>Рабочий список задач</h1></header>
        {error && <p className="error" role="alert">{error}</p>}
        {notice && <p className="ok" role="status">{notice}</p>}
        <div className="grid">
            <section>
                <h2>{editing ? 'Редактирование задачи' : 'Новая задача'}</h2>
                <ItemForm key={editing?.id ?? 'new'} item={editing} saving={saving} onSave={save} onCancel={() => setEditing(null)} />
            </section>
            <section aria-busy={loading}>
                <div className="row"><h2>Задачи</h2><button disabled={saving || loading} onClick={() => setVersion(value => value + 1)}>Обновить</button></div>
                {loading && <p role="status">{ready ? 'Обновление…' : 'Загрузка…'}</p>}
                {ready && items.length === 0 && <p>Список пока пуст.</p>}
                <ItemList items={items} busy={saving} onToggle={toggle} onEdit={setEditing} onRemove={remove} />
            </section>
        </div>
    </main>;
}
