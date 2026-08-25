import { useEffect, useState } from "react";
import { fetchCategories } from '../api/products'

export default function CategoryFilter({ selected, onSelect }) {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let cancelled = false

        async function loadCategories() {
            try {
                const data = await fetchCategories()
                if (!cancelled) setCategories(data)
            } catch {
                if (!cancelled) setCategories([])
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        loadCategories()
        return () => {
            cancelled = true
        }
    }, [])

    if (loading) {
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