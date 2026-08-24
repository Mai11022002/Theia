import { QueryClient } from '@tanstack/react-query'

// the cache, only need once here, will get pass into QueryClientProvider in main.jsx
// so every useQuery in the app shares it
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1, // default is 3 retries
            refetchOnWindowFocus: false, // don't refetch every time tab back
        },
    },
})