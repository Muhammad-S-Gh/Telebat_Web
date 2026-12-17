import axios from 'axios';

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
