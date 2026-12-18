// TanStack Query manages the lifecycle of server data.
import { QueryClient } from '@tanstack/react-query';

// Create the central manager for server-state queries.
// It manages caching, loading, errors, retries and refetching.
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // Consider successful query data fresh for 60 seconds.
            staleTime: 60 * 1000,
            // Retry a failed query once before reporting the error.
            retry: 1,
            // Don't automatically refetch every query whenever the browser window gets focus.
            refetchOnWindowFocus: false,
        },
    },
});
