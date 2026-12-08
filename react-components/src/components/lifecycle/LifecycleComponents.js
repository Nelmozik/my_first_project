import React, { Component } from 'react';
import PropTypes from 'prop-types';
import './LifecycleComponents.css';

// ЗАДАНИЕ 5: Методы жизненного цикла

// 5.1. Классовый компонент Timer
export class Timer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      seconds: 0,
      isRunning: false
    };
    this.intervalId = null;
  }

  componentDidMount() {
    if (this.props.autoStart) this.start();
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
    this.intervalId = null;
  }

  start = () => {
    if (this.intervalId) return;
    this.setState({ isRunning: true });
    this.intervalId = setInterval(() => {
      this.setState((prev) => ({ seconds: prev.seconds + 1 }));
    }, 1000);
  };

  stop = () => {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.setState({ isRunning: false });
  };

  reset = () => {
    this.stop();
    this.setState({ seconds: 0 });
  };

  render() {
    const { seconds, isRunning } = this.state;
    return (
      <div className="lifecycle-card">
        <h4>Секундомер (Timer)</h4>
        <div className="counter">{seconds} сек.</div>
        <div>
          <button type="button" onClick={this.start} disabled={isRunning}>Старт</button>
          <button type="button" onClick={this.stop} disabled={!isRunning}>Стоп</button>
          <button type="button" onClick={this.reset}>Сброс</button>
        </div>
      </div>
    );
  }
}

Timer.propTypes = { autoStart: PropTypes.bool };

// 5.2. Компонент WindowSizeTracker
export class WindowSizeTracker extends Component {
  constructor(props) {
    super(props);
    this.state = {
      width: typeof window !== 'undefined' ? window.innerWidth : 0,
      height: typeof window !== 'undefined' ? window.innerHeight : 0
    };
  }

  handleResize = () => {
    this.setState({
      width: window.innerWidth,
      height: window.innerHeight
    });
  };

  componentDidMount() {
    window.addEventListener('resize', this.handleResize);
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.handleResize);
  }

  render() {
    const { width, height } = this.state;
    return (
      <div className="lifecycle-card">
        <h4>Размер окна браузера</h4>
        <p>
          Ширина: <strong>{width}px</strong> | Высота: <strong>{height}px</strong>
        </p>
      </div>
    );
  }
}

// 5.3. Компонент DataFetcher
export class DataFetcher extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [],
      loading: false,
      error: null
    };
  }

  componentDidMount() {
    this.fetchData();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.url !== this.props.url) {
      this.fetchData();
    }
  }

  componentWillUnmount() {
    this.request?.abort();
  }

  fetchData = async () => {
    this.request?.abort();
    if (!this.props.url) return;
    const request = new AbortController();
    this.request = request;
    this.setState({ data: [], loading: true, error: null });
    try {
      const response = await fetch(this.props.url, { signal: request.signal });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const json = await response.json();
      if (!request.signal.aborted) {
        this.setState({ data: Array.isArray(json) ? json.slice(0, 3) : [json], loading: false });
      }
    } catch (err) {
      if (!request.signal.aborted) {
        this.setState({ error: err.message, loading: false });
      }
    }
  };

  render() {
    const { data, loading, error } = this.state;
    return (
      <div className="lifecycle-card">
        <h4>DataFetcher ({this.props.url})</h4>
        {loading && <p>Загрузка данных...</p>}
        {error && <p className="error">Ошибка: {error}</p>}
        {!loading && !error && (
          <ul className="fetched-list">
            {data.map((item, idx) => (
              <li key={item.id || idx}>{item.name || item.title || JSON.stringify(item)}</li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}

DataFetcher.propTypes = {
  url: PropTypes.string.isRequired
};

// Основной компонент раздела
class LifecycleComponents extends Component {
  state = { resource: 'users' };

  render() {
    return (
      <section className="task-section">
        <h2>Жизненный цикл компонентов</h2>

        <div className="component-demo">
          <h3>Задание 5: Методы жизненного цикла</h3>
          <div id="lifecycle-output" className="output">
            <Timer />
            <WindowSizeTracker />
            <div>
              <label>
                Набор данных{' '}
                <select value={this.state.resource} onChange={(event) => this.setState({ resource: event.target.value })}>
                  <option value="users">Пользователи</option>
                  <option value="posts">Публикации</option>
                </select>
              </label>
              <DataFetcher url={`https://jsonplaceholder.typicode.com/${this.state.resource}`} />
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default LifecycleComponents;
