import React from 'react';
import BasicHooks from './components/BasicHooks.js';
import AdvancedHooks from './components/AdvancedHooks.js';
import CustomHooks from './components/CustomHooks.js';
import HooksTests from './components/HooksTests.js';
import './App.css';

export default function App() {
    return (
        <main>
            <header>
                <h1>Практическая работа №16</h1>
                <p>React — использование хуков</p>
            </header>
            <BasicHooks />
            <AdvancedHooks />
            <CustomHooks />
            <HooksTests />
        </main>
    );
}
