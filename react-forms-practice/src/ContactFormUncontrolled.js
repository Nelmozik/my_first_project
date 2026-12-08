import React, { useRef, useState } from 'react';

export default function ContactFormUncontrolled() {
    const name = useRef(null);
    const email = useRef(null);
    const message = useRef(null);
    const [result, setResult] = useState(null);

    function submit(event) {
        event.preventDefault();
        const sender = name.current.value.trim();
        const address = email.current.value.trim();
        const body = message.current.value.trim();
        if (!sender || !address || !body) {
            setResult({ error: true, text: 'Заполните все поля.' });
            return;
        }
        setResult({ error: false, text: `Спасибо, ${sender}! Получено сообщение (${body.length} симв.).` });
        event.currentTarget.reset();
    }

    return <form onSubmit={submit}>
        <label>Имя<input ref={name} required /></label>
        <label>Email<input ref={email} type="email" required /></label>
        <label>Сообщение<textarea ref={message} required /></label>
        <button>Отправить сообщение</button>
        {result && <p className={result.error ? 'error' : 'ok'} role={result.error ? 'alert' : 'status'}>{result.text}</p>}
    </form>;
}
