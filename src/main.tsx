import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { queryClient } from '#app/lib/queryClient';
import App from '#app/App';
import '#app/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
    // identify potential problems during development.
    <React.StrictMode>
        {/* Makes our QueryClient available to components throughout the application. */}
        <QueryClientProvider client={queryClient}>
            {/* Enables client-side navigation without reloading the entire page. */}
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </QueryClientProvider>
    </React.StrictMode>,
);
