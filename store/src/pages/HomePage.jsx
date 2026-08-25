import { useMemo, useState } from "react";
import { useProducts } from '../hooks/useProducts'
import CategoryFilter from '../components/CategoryFilter'
import SearchBar from '../components/SearchBar'
import ProductGrid from '../components/ProductGrid'

export default function HomePage() {
    const [category, setCategory] = useState(null)
    const [search, setSearch] = useState('')

    const { data: products, isLoading, isError, error, isFetching } = useProducts(category)

    const filteredProducts = useMemo(() => {
        if (!products) return []
        return products.filter((p) =>
            p.title.toLowerCase().includes(search.toLowerCase()),
        )
    }, [products, search])

    return (
        <main className="mx-auto max-w-6xl px-4 py-8">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CategoryFilter selected={category} onSelect={setCategory}/>
                <SearchBar value={search} onChange={setSearch}/>
            </div>

            {isLoading && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="h-64 animate-pulse rounded-xl bg-slate-200"/>
                    ))}
                </div>
            )}

            {isError && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    Failed to load products: {error.message}
                </div>
            )}

            {!isLoading && !isError && (
                <>
                    {isFetching && (
                        <p className="mb-3 text-xs text-slate-400">Refreshing…</p>
                    )}
                    <ProductGrid products={filteredProducts}/>
                </>
            )}
        </main>
    )
}