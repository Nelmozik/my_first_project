import React from 'react';
import UserRegistrationForm from './UserRegistrationForm.js';
import UserRegistrationFormWithValidation from './UserRegistrationFormWithValidation.js';
import ContactFormUncontrolled from './ContactFormUncontrolled.js';

export default function App() {
    return <main>
        <header><h1>Практическая работа №17</h1><p>Формы в React</p></header>
        <div className="grid">
            <section><h2>Управляемая форма</h2><UserRegistrationForm /></section>
            <section><h2>Регистрация с валидацией</h2><UserRegistrationFormWithValidation /></section>
        </div>
        <section><h2>Обратная связь</h2><ContactFormUncontrolled /></section>
    </main>;
}
