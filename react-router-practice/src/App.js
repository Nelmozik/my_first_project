import React, { useState } from 'react';
import { BrowserRouter, Navigate, NavLink, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Home from './pages/Home.js';
import About from './pages/About.js';
import NotFound from './pages/NotFound.js';
import Products from './pages/Products.js';
import ProductDetail from './pages/ProductDetail.js';
import Contact from './pages/Contact.js';
import ContactSuccess from './pages/ContactSuccess.js';

function ProtectedRoute({ signedIn }) {
    const location = useLocation();
    return signedIn ? <Outlet /> : <Navigate to="/login" state={{ from: location.pathname }} replace />;
}

function Login({ signIn }) {
    const navigate = useNavigate();
    const location = useLocation();
    return <section><h2>Демонстрационный вход</h2>
        <button onClick={() => {
            signIn();
            navigate(location.state?.from ?? '/profile', { replace: true });
        }}>Войти</button>
    </section>;
}

export default function App() {
    const [signedIn, setSignedIn] = useState(false);
    return <BrowserRouter><main>
        <header><h1>Практическая работа №18</h1>
            <nav aria-label="Основная навигация">
                <NavLink to="/" end>Главная</NavLink><NavLink to="/about">О проекте</NavLink>
                <NavLink to="/products">Товары</NavLink><NavLink to="/contact">Контакты</NavLink>
                <NavLink to="/profile">Профиль</NavLink>
            </nav>
        </header>
        <Routes>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="products"><Route index element={<Products />} /><Route path=":id" element={<ProductDetail />} /></Route>
            <Route path="contact"><Route index element={<Contact />} /><Route path="success" element={<ContactSuccess />} /></Route>
            <Route path="login" element={<Login signIn={() => setSignedIn(true)} />} />
            <Route element={<ProtectedRoute signedIn={signedIn} />}>
                <Route path="profile" element={<section><h2>Профиль</h2><button onClick={() => setSignedIn(false)}>Выйти</button></section>} />
            </Route>
            <Route path="*" element={<NotFound />} />
        </Routes>
    </main></BrowserRouter>;
}
