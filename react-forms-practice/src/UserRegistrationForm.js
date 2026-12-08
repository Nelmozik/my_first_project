import React, { useId, useState } from 'react';

const initialValues = { name: '', email: '', password: '', confirm: '', gender: '', newsletter: false, age: '', about: '' };
const fields = [
    ['name', 'Имя', 'text', 'name'],
    ['email', 'Email', 'email', 'email'],
    ['password', 'Пароль', 'password', 'new-password'],
    ['confirm', 'Подтверждение пароля', 'password', 'new-password']
];

export default function UserRegistrationForm({ validate }) {
    const id = useId();
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');

    function change({ target }) {
        const { name, checked, type, value } = target;
        setValues(previous => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
        setMessage('');
    }

    function submit(event) {
        event.preventDefault();
        const problems = validate?.(values) ?? {};
        setErrors(problems);
        if (Object.keys(problems).length) {
            setMessage('');
            return;
        }
        setMessage(values.name.trim() ? `Форма отправлена. Спасибо, ${values.name.trim()}!` : 'Форма отправлена.');
        setValues(initialValues);
    }

    function error(name) {
        return errors[name] && <p className="error" id={`${id}-${name}-error`}>{errors[name]}</p>;
    }

    function accessibility(name) {
        return { 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined };
    }

    return <form onSubmit={submit} noValidate>
        {fields.map(([name, label, type, autoComplete]) => <div key={name}>
            <label htmlFor={`${id}-${name}`}>{label}</label>
            <input id={`${id}-${name}`} name={name} type={type} autoComplete={autoComplete} value={values[name]} onChange={change} {...accessibility(name)} />
            {error(name)}
        </div>)}
        <fieldset {...accessibility('gender')}>
            <legend>Пол</legend>
            <label><input name="gender" type="radio" value="male" checked={values.gender === 'male'} onChange={change} /> Мужской</label>
            <label><input name="gender" type="radio" value="female" checked={values.gender === 'female'} onChange={change} /> Женский</label>
            {error('gender')}
        </fieldset>
        <label><input name="newsletter" type="checkbox" checked={values.newsletter} onChange={change} /> Подписаться на рассылку</label>
        <div>
            <label htmlFor={`${id}-age`}>Возраст</label>
            <select id={`${id}-age`} name="age" value={values.age} onChange={change} {...accessibility('age')}>
                <option value="">Выберите возраст</option>
                {Array.from({ length: 108 }, (_, i) => <option key={i + 13}>{i + 13}</option>)}
            </select>
            {error('age')}
        </div>
        <div>
            <label htmlFor={`${id}-about`}>О себе</label>
            <textarea id={`${id}-about`} name="about" value={values.about} onChange={change} {...accessibility('about')} />
            {error('about')}
        </div>
        <button>Отправить</button>
        {Object.keys(errors).length > 0 && <p className="error" role="alert">Проверьте выделенные поля.</p>}
        {message && <p className="ok" role="status">{message}</p>}
    </form>;
}
