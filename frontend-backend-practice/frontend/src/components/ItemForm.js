import React, { useState } from 'react';

const empty = { title: '', description: '' };

export default function ItemForm({ item, saving, onSave, onCancel }) {
    const [fields, setFields] = useState(item ? { title: item.title, description: item.description } : empty);
    const [error, setError] = useState('');

    function change({ target }) {
        const { name, value } = target;
        setFields(current => ({ ...current, [name]: value }));
    }

    async function submit(event) {
        event.preventDefault();
        const title = fields.title.trim();
        if (!title || title.length > 100 || fields.description.length > 1000) {
            setError('Укажите название до 100 символов и описание до 1000.');
            return;
        }
        setError('');
        if (await onSave({ title, description: fields.description.trim() }) && !item) setFields(empty);
    }

    return <form onSubmit={submit}>
        <label>Название<input name="title" value={fields.title} onChange={change} maxLength={100} required disabled={saving} /></label>
        <label>Описание<textarea name="description" value={fields.description} onChange={change} maxLength={1000} disabled={saving} /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="row">
            <button disabled={saving}>{item ? 'Сохранить' : 'Добавить задачу'}</button>
            {item && <button className="secondary" type="button" disabled={saving} onClick={onCancel}>Отмена</button>}
        </div>
    </form>;
}
