import axios from 'axios';

// Axios sends HTTP requests.
export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
});

// Automatically attach the saved token to authenticated requests.
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('telebat_token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});
