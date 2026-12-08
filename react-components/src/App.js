// src/App.js
import React from 'react';
import './App.css';
import BasicComponents from './components/basic/BasicComponents';
import StatefulComponents from './components/stateful/StatefulComponents';
import LifecycleComponents from './components/lifecycle/LifecycleComponents';
import HooksComponents from './components/hooks/HooksComponents';
import ComponentTests from './components/ComponentTests';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Практическая работа №15: React компоненты</h1>
        <p>Функциональные и классовые компоненты, жизненный цикл и хуки</p>
      </header>

      <main className="App-main">
        <BasicComponents />
        <StatefulComponents />
        <LifecycleComponents />
        <HooksComponents />
        <ComponentTests />
      </main>
    </div>
  );
}

export default App;
