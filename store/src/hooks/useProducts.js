import { useQuery } from '@tanstack/react-query'
import { fetchProducts, fetchProduct, fetchCategories } from '../api/products'

// wraps fetchProducts in useQuery so to get the bundle caching/loading/error
export function useProducts(category) {
    return useQuery({
        // key includes category so switching categories doesn't overwrite the cache,
        // each one gets its own cached entry
        queryKey: ['products', category ?? 'all'],
        queryFn: () => fetchProducts(category), // has to be a function
        staleTime: 1000 * 60, // don't refetch for 60s if already have it
    })
}

// same as above but for single product
export function useProduct(id) {
    return useQuery({
        queryKey: ['product', id],
        queryFn: () => fetchProduct(id),
        staleTime: 1000 * 60,
        enabled: Boolean(id), // skip the fetch if id isn't ready yet
        // a missing product won't appear by asking again, so only retry real failures
        retry: (failureCount, error) => !error.notFound && failureCount < 1,
    })
}

// category names barely ever change, so fetch them once and keep them for the whole visit;
// coming back to the home page then shows the buttons instantly instead of a loading skeleton
export function useCategories() {
    return useQuery({
        queryKey: ['categories'],
        queryFn: fetchCategories,
        staleTime: Infinity,
    })
}
