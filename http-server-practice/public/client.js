const form = document.getElementById('request');
const output = document.getElementById('result');

form.addEventListener('submit', async event => {
    event.preventDefault();
    const { action, id, name, email } = Object.fromEntries(new FormData(form));
    const actions = {
        list: ['GET', '/api/users'], get: ['GET', `/api/users/${id}`],
        create: ['POST', '/api/users'], update: ['PUT', `/api/users/${id}`],
        delete: ['DELETE', `/api/users/${id}`], status: ['GET', '/api/status']
    };
    const [method, url] = actions[action];
    const options = { method };
    if (['POST', 'PUT'].includes(method)) {
        options.headers = { 'Content-Type': 'application/json' };
        options.body = JSON.stringify({ name, email });
    }
    const button = form.querySelector('button');
    button.disabled = true;
    try {
        const response = await fetch(url, options);
        const body = response.status === 204 ? '' : JSON.stringify(await response.json(), null, 2);
        output.textContent = `${method} ${url} · HTTP ${response.status}\n${body}`;
    } catch (error) {
        output.textContent = error.message;
    } finally { button.disabled = false; }
});
