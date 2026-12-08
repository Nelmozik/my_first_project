import React from 'react';

export default function ItemList({ items, busy, onToggle, onEdit, onRemove }) {
    return <ul className="task-list">{items.map(item => <li key={item.id}>
        <label className={item.completed ? 'done' : ''}>
            <input type="checkbox" checked={item.completed} disabled={busy} onChange={() => onToggle(item)} /> {item.title}
        </label>
        {item.description && <p>{item.description}</p>}
        <div className="row">
            <button className="secondary" disabled={busy} onClick={() => onEdit(item)}>Изменить</button>
            <button className="danger" disabled={busy} onClick={() => onRemove(item)}>Удалить</button>
        </div>
    </li>)}</ul>;
}
