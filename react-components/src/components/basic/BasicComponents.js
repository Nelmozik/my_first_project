import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './BasicComponents.css';

// ЗАДАНИЕ 1: Функциональный компонент с props

// 1.1. Компонент WelcomeMessage, который принимает props name и age
export function WelcomeMessage({ name, age }) {
  return (
    <div className="welcome-message fade-in">
      <p>
        Добро пожаловать, <strong>{name}</strong>! Ваш возраст: {age}.
      </p>
    </div>
  );
}

WelcomeMessage.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired
};

// 1.2. Компонент UserCard, который отображает карточку пользователя
export function UserCard({ user }) {
  const { name, email, avatar, isOnline } = user;
  return (
    <div className="user-card fade-in">
      <div className="user-card-header">
        <img src={avatar} alt={name} className="user-avatar" />
        <div>
          <h4>{name}</h4>
          <p>{email}</p>
          <span className={`status-badge ${isOnline ? 'online' : 'offline'}`}>
            {isOnline ? 'В сети' : 'Не в сети'}
          </span>
        </div>
      </div>
    </div>
  );
}

UserCard.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    avatar: PropTypes.string,
    isOnline: PropTypes.bool
  }).isRequired
};

// 1.3. Компонент Button с кастомными props
export function Button({ variant = 'primary', size = 'medium', onClick, children }) {
  return (
    <button
      type="button"
      className={`custom-btn btn-${variant} btn-${size}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  onClick: PropTypes.func,
  children: PropTypes.node.isRequired
};

// ЗАДАНИЕ 2: Работа с children и условный рендеринг

// 2.1. Компонент Card, который принимает title и children
export function Card({ title, children }) {
  return (
    <div className="info-card fade-in">
      {title && <h4 className="info-card-title">{title}</h4>}
      <div className="info-card-body">{children}</div>
    </div>
  );
}

Card.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired
};

// 2.2. Компонент Toggle, который показывает/скрывает children по клику на кнопку
export function Toggle({ buttonText = 'Показать/скрыть', children }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="toggle-container">
      <Button variant="secondary" onClick={() => setIsVisible((prev) => !prev)}>
        {buttonText} ({isVisible ? 'Скрыть' : 'Показать'})
      </Button>
      {isVisible && <div className="toggle-content fade-in">{children}</div>}
    </div>
  );
}

Toggle.propTypes = {
  buttonText: PropTypes.string,
  children: PropTypes.node.isRequired
};

// 2.3. Компонент ConditionalMessage, который показывает разное сообщение в зависимости от статуса
export function ConditionalMessage({ status }) {
  const messages = {
    success: 'Операция выполнена успешно!',
    error: 'Произошла ошибка при выполнении операции.',
    warning: 'Внимание! Проверьте введенные данные.'
  };

  const text = messages[status] || 'Неизвестный статус.';
  const statusClass = ['success', 'error', 'warning'].includes(status) ? status : '';

  return (
    <div className={`conditional-message ${statusClass}`}>
      <strong>Статус ({status}):</strong> {text}
    </div>
  );
}

ConditionalMessage.propTypes = {
  status: PropTypes.oneOf(['success', 'error', 'warning']).isRequired
};

// Основной компонент раздела
function BasicComponents() {
  const userData = {
    name: 'Анна Иванова',
    email: 'anna@example.com',
    avatar: 'https://i.pravatar.cc/100',
    isOnline: true
  };

  return (
    <section className="task-section">
      <h2>Базовые компоненты</h2>

      <div className="component-demo">
        <h3>Задание 1: Компоненты с props</h3>
        <div id="basic-output-1" className="output">
          <WelcomeMessage name="Иван" age={25} />
          <UserCard user={userData} />
          <Button variant="primary" size="medium" onClick={() => alert('Клик!')}>
            Нажми меня
          </Button>
          <Button variant="secondary" size="small" onClick={() => alert('Вторая кнопка!')}>
            Второстепенная
          </Button>
        </div>
      </div>

      <div className="component-demo">
        <h3>Задание 2: Children и условный рендеринг</h3>
        <div id="basic-output-2" className="output">
          <Card title="Пример карточки">
            <p>Это содержимое карточки</p>
          </Card>

          <Toggle buttonText="Показать/скрыть">
            <p>Секретный контент!</p>
          </Toggle>

          <ConditionalMessage status="success" />
          <ConditionalMessage status="warning" />
          <ConditionalMessage status="error" />
        </div>
      </div>
    </section>
  );
}

export default BasicComponents;
