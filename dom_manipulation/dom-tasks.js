'use strict';

const byId = id => document.getElementById(id);

function createCard(title, content) {
    const card = document.createElement('div');
    card.className = 'card';
    const heading = document.createElement('h4');
    const text = document.createElement('p');
    heading.textContent = title;
    text.textContent = content;
    card.append(heading, text);
    byId('target1').append(card);
    return card;
}

function createList(items) {
    const list = document.createElement('ol');
    for (const item of items) {
        const row = document.createElement('li');
        row.textContent = item;
        list.append(row);
    }
    byId('target1').append(list);
    return list;
}

function countChildren() {
    return byId('parent-element').children.length;
}

function findSpecialChild() {
    return byId('parent-element').querySelector('.special')?.textContent ?? null;
}

function getParentBackground() {
    const child = byId('parent-element').querySelector('.child');
    return child ? getComputedStyle(child.parentElement).backgroundColor : null;
}

function toggleStyle() {
    const active = byId('style-target').classList.toggle('active-style');
    byId('toggle-style').setAttribute('aria-pressed', String(active));
    return active;
}

function setupStyleToggle() {
    byId('toggle-style').addEventListener('click', toggleStyle);
}

function changeHeaderColor() {
    const hue = Math.floor(Math.random() * 360);
    document.querySelector('header').style.backgroundColor = `hsl(${hue} 55% 28%)`;
}

function animateElement() {
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 350;
    return byId('style-target').animate([
        { transform: 'scale(1)', opacity: 1 },
        { transform: 'scale(.96)', opacity: .55 },
        { transform: 'scale(1)', opacity: 1 }
    ], { duration });
}

function setupClickCounter() {
    let count = 0;
    byId('click-btn').addEventListener('click', () => {
        byId('click-counter').value = ++count;
    });
}

function setupInputDisplay() {
    byId('text-input').addEventListener('input', event => {
        byId('input-display').value = event.target.value;
    });
}

function setupKeyboardEvents() {
    function showKey(event) {
        const info = `${event.type}: ${event.code} (${event.key})`;
        byId('keyboard-display').textContent = info;
        console.log(info);
    }
    document.addEventListener('keydown', showKey);
    document.addEventListener('keyup', showKey);
}

function addListItem() {
    const input = byId('item-input');
    const value = input.value.trim();
    if (!value) return null;
    const row = document.createElement('li');
    const remove = document.createElement('button');
    row.className = 'list-item';
    row.textContent = value;
    remove.className = 'remove-item';
    remove.type = 'button';
    remove.textContent = 'Удалить';
    row.append(remove);
    byId('dynamic-list').append(row);
    input.value = '';
    return row;
}

function removeListItem(event) {
    const button = event.target.closest('.remove-item');
    if (button && byId('dynamic-list').contains(button)) button.closest('.list-item').remove();
}

function clearList() {
    byId('dynamic-list').replaceChildren();
}

function setupListEvents() {
    byId('item-form').addEventListener('submit', event => {
        event.preventDefault();
        addListItem();
    });
    byId('clear-list').addEventListener('click', clearList);
    byId('dynamic-list').addEventListener('click', removeListItem);
}

function validateForm(formData) {
    const { name = '', email = '', age = '' } = formData instanceof FormData
        ? Object.fromEntries(formData) : formData;
    const errors = {};
    if (name.trim().length < 2) errors.name = 'Укажите имя длиной от двух символов.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Введите email в правильном формате.';
    const number = Number(age);
    if (!Number.isInteger(number) || number < 1 || number > 120) errors.age = 'Возраст должен быть целым числом от 1 до 120.';
    return Object.keys(errors).length ? errors : null;
}

function displayFormErrors(errors) {
    const list = document.createElement('ul');
    list.className = 'error-message';
    for (const message of Object.values(errors)) {
        const item = document.createElement('li');
        item.textContent = message;
        list.append(item);
    }
    byId('form-output').replaceChildren(list);
}

function displayFormSuccess(userData) {
    const message = document.createElement('p');
    message.className = 'success-message';
    message.textContent = `Форма заполнена: ${userData.name.trim()}, ${userData.age} лет, ${userData.email.trim()}.`;
    byId('form-output').replaceChildren(message);
}

function handleFormSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const errors = validateForm(data);
    if (errors) displayFormErrors(errors);
    else displayFormSuccess(data);
}

function setupForm() {
    byId('user-form').addEventListener('submit', handleFormSubmit);
}

function initializeApp() {
    setupStyleToggle();
    setupClickCounter();
    setupInputDisplay();
    setupKeyboardEvents();
    setupListEvents();
    setupForm();
    byId('header-color').addEventListener('click', changeHeaderColor);
    byId('animate').addEventListener('click', animateElement);
    createCard('Планы на день', 'Посмотреть примеры и попробовать изменить DOM.');
    createList(['Открыть страницу', 'Проверить кнопки', 'Запустить тесты']);
    byId('tree-info').textContent = `Дочерних элементов: ${countChildren()}. Особый: ${findSpecialChild()}. Фон родителя: ${getParentBackground()}.`;
}

initializeApp();
