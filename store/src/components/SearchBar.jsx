import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange }) {
    return (
        <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-4 text-sm outline-none focus:border-slate-500"
            />
        </div>
    )
}