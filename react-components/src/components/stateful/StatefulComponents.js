import React, { Component } from 'react';
import PropTypes from 'prop-types';
import './StatefulComponents.css';

// ЗАДАНИЕ 3: Классовые компоненты с состоянием

// 3.1. Классовый компонент Counter
export class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: props.initialValue ?? 0
    };
  }

  increment = () => {
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  decrement = () => {
    this.setState((prevState) => ({ count: prevState.count - 1 }));
  };

  reset = () => {
    this.setState({ count: this.props.initialValue ?? 0 });
  };

  render() {
    return (
      <div className="stateful-card">
        <h4>Счетчик (Class)</h4>
        <div className="counter">{this.state.count}</div>
        <div>
          <button type="button" onClick={this.decrement}>-1</button>
          <button type="button" onClick={this.reset}>Сброс</button>
          <button type="button" onClick={this.increment}>+1</button>
        </div>
      </div>
    );
  }
}

Counter.propTypes = {
  initialValue: PropTypes.number
};

// 3.2. Классовый компонент LoginForm
export class LoginForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      password: '',
      errors: {},
      submittedMessage: ''
    };
  }

  validate = () => {
    const errors = {};
    if (!this.state.email.trim()) {
      errors.email = 'Введите email';
    } else if (!this.state.email.includes('@')) {
      errors.email = 'Некорректный формат email';
    }

    if (!this.state.password) {
      errors.password = 'Введите пароль';
    } else if (this.state.password.length < 6) {
      errors.password = 'Пароль должен быть не менее 6 символов';
    }
    return errors;
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors, submittedMessage: '' });
      return;
    }

    this.setState({
      errors: {},
      submittedMessage: `Успешный вход для ${this.state.email}`
    });
  };

  render() {
    const { email, password, errors, submittedMessage } = this.state;

    return (
      <div className="stateful-card">
        <h4>Форма входа</h4>
        <form onSubmit={this.handleSubmit} noValidate>
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => this.setState({ email: e.target.value })}
            />
            {errors.email && <div className="field-error">{errors.email}</div>}
          </div>
          <div>
            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(e) => this.setState({ password: e.target.value })}
            />
            {errors.password && <div className="field-error">{errors.password}</div>}
          </div>
          <button type="submit">Войти</button>
        </form>
        {submittedMessage && <div className="success" style={{ padding: '0.5rem', marginTop: '0.5rem' }}>{submittedMessage}</div>}
      </div>
    );
  }
}

// 3.3. Классовый компонент ColorPicker
export class ColorPicker extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedColor: (props.colors && props.colors[0]) || '#3498db'
    };
  }

  render() {
    const colors = this.props.colors || ['#ff0000', '#00ff00', '#0000ff'];
    const { selectedColor } = this.state;

    return (
      <div className="stateful-card">
        <h4>Выбор цвета</h4>
        <div className="color-preview" style={{ backgroundColor: selectedColor }}>
          Выбран: {selectedColor}
        </div>
        <div className="color-swatches">
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              className={`color-swatch ${selectedColor === color ? 'active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => this.setState({ selectedColor: color })}
              aria-label={`Выбрать цвет ${color}`}
            />
          ))}
        </div>
      </div>
    );
  }
}

ColorPicker.propTypes = {
  colors: PropTypes.arrayOf(PropTypes.string)
};

// ЗАДАНИЕ 4: Обработка событий и формы

// 4.1. Классовый компонент TodoList
export class TodoList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      todos: [
        { id: 1, text: 'Изучить React компоненты', completed: true },
        { id: 2, text: 'Разобраться с props и state', completed: false }
      ],
      newTodoText: ''
    };
  }

  handleAddTodo = (e) => {
    e.preventDefault();
    const text = this.state.newTodoText.trim();
    if (!text) return;

    this.setState((prevState) => ({
      todos: [
        ...prevState.todos,
        { id: Date.now(), text, completed: false }
      ],
      newTodoText: ''
    }));
  };

  toggleTodo = (id) => {
    this.setState((prevState) => ({
      todos: prevState.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    }));
  };

  deleteTodo = (id) => {
    this.setState((prevState) => ({
      todos: prevState.todos.filter((todo) => todo.id !== id)
    }));
  };

  render() {
    const { todos, newTodoText } = this.state;

    return (
      <div className="stateful-card">
        <h4>Список задач (TodoList)</h4>
        <form onSubmit={this.handleAddTodo}>
          <input
            type="text"
            placeholder="Новая задача..."
            value={newTodoText}
            onChange={(e) => this.setState({ newTodoText: e.target.value })}
          />
          <button type="submit">Добавить</button>
        </form>
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <span onClick={() => this.toggleTodo(todo.id)} style={{ cursor: 'pointer' }}>
                {todo.completed ? '☑' : '☐'} {todo.text}
              </span>
              <button type="button" className="todo-delete" onClick={() => this.deleteTodo(todo.id)}>
                Удалить
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

// 4.2. Классовый компонент SearchBox
export class SearchBox extends Component {
  constructor(props) {
    super(props);
    this.state = {
      query: ''
    };
  }

  render() {
    const items = this.props.items || [];
    const { query } = this.state;
    const filtered = items.filter((item) =>
      item.toLowerCase().includes(query.trim().toLowerCase())
    );

    return (
      <div className="stateful-card">
        <h4>Поиск (SearchBox)</h4>
        <div>
          <input
            type="text"
            placeholder="Поиск по списку..."
            value={query}
            onChange={(e) => this.setState({ query: e.target.value })}
          />
          {query && (
            <button type="button" onClick={() => this.setState({ query: '' })}>
              Очистить
            </button>
          )}
        </div>
        <ul className="search-results">
          {filtered.length > 0 ? (
            filtered.map((item) => <li key={item}>{item}</li>)
          ) : (
            <li>Ничего не найдено</li>
          )}
        </ul>
      </div>
    );
  }
}

SearchBox.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string)
};

// Основной компонент раздела
class StatefulComponents extends Component {
  render() {
    return (
      <section className="task-section">
        <h2>Компоненты с состоянием</h2>

        <div className="component-demo">
          <h3>Задание 3: Классовые компоненты</h3>
          <div id="stateful-output-1" className="output">
            <Counter initialValue={0} />
            <LoginForm />
            <ColorPicker colors={['#ff0000', '#00ff00', '#0000ff']} />
          </div>
        </div>

        <div className="component-demo">
          <h3>Задание 4: Обработка событий</h3>
          <div id="stateful-output-2" className="output">
            <TodoList />
            <SearchBox items={['React', 'JavaScript', 'HTML', 'CSS']} />
          </div>
        </div>
      </section>
    );
  }
}

export default StatefulComponents;
