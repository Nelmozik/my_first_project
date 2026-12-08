import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://127.0.0.1:3025/api' : '/api');
const http = axios.create({ baseURL, timeout: 10000 });
http.interceptors.response.use(response => response.data, error => {
    if (axios.isCancel(error)) throw error;
    if (error.code === 'ECONNABORTED') throw new Error('Сервер не ответил вовремя. Повторите попытку.');
    throw new Error(error.response?.data?.error || 'Нет связи с сервером. Проверьте подключение и повторите попытку.');
});

export const api = {
    list: signal => http.get('/items', { signal }),
    create: item => http.post('/items', item),
    update: (id, changes) => http.patch(`/items/${id}`, changes),
    remove: id => http.delete(`/items/${id}`)
};
