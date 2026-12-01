import { useCategories } from '../hooks/useProducts'

export default function CategoryFilter({ selected, onSelect }) {
    // Cached by TanStack Query like the products, so returning to this page doesn't refetch
    const { data: categories = [], isLoading } = useCategories()

    if (isLoading) {
        return <div className="h-9 w-64 animate-pulse rounded-full bg-slate-200" />
    }

    return (
        <div className="flex flex-wrap gap-2">
            <button
                onClick={() => onSelect(null)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${
                    selected === null
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
            >
                All
            </button>
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelect(category)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${
                        selected === category
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                >
                    {category}
                </button>
            ))}
        </div>
    )
}
