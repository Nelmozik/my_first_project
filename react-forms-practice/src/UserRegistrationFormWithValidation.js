import React from 'react';
import UserRegistrationForm from './UserRegistrationForm.js';

function validate(values) {
    const errors = {};
    if (!values.name.trim()) errors.name = 'Укажите имя.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Введите email в правильном формате.';
    if (values.password.length < 8) errors.password = 'Минимум 8 символов.';
    if (!values.confirm || values.password !== values.confirm) errors.confirm = 'Пароли должны совпадать.';
    if (!values.gender) errors.gender = 'Выберите пол.';
    if (!values.age) errors.age = 'Выберите возраст.';
    if (!values.about.trim()) errors.about = 'Напишите несколько слов о себе.';
    return errors;
}

export default function UserRegistrationFormWithValidation() {
    return <UserRegistrationForm validate={validate} />;
}
