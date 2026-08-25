import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function CartPage() {
    const { items, removeItem, setQty, total } = useCart()

    if (items.length === 0) {
        return (
            <main className="mx-auto max-w-3xl px-4 py-16 text-center">
                <p className="text-slate-500">Your cart is empty.</p>
                <Link to="/" className="mt-4 inline-block text-sm font-medium text-slate-900 underline">
                    Browse products
                </Link>
            </main>
        )
    }

    return (
        <main className="mx-auto max-w-3xl px-4 py-8">
            <h2 className="mb-6 text-xl font-semibold text-slate-900">Your Cart</h2>

            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4">
                        <img src={item.image} alt={item.title} className="h-16 w-16 object-contain"/>
                        <div className="flex-1">
                            <p className="line-clamp-1 text-sm font-medium text-slate-800">{item.title}</p>
                            <p className="text-sm text-slate-500">${item.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setQty(item.id, item.qty - 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 hover:bg-slate-50"
                                aria-label="Decrease quantity"
                            >
                                <Minus className="h-3.5 w-3.5"/>
                            </button>
                            <span className="w-6 text-center text-sm">{item.qty}</span>
                            <button
                                type="button"
                                onClick={() => setQty(item.id, item.qty + 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 hover:bg-slate-50"
                                aria-label="Increase quantity"
                            >
                                <Plus className="h-3.5 w-3.5"/>
                            </button>
                        </div>
                        <p className="w-16 text-right text-sm font-semibold text-slate-900">
                            ${(item.qty * item.price).toFixed(2)}
                        </p>
                        <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label="Remove item"
                            className="text-slate-400 hover:text-red-500"
                        >
                            <Trash2 className="h-4 w-4"/>
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
                <span className="text-sm text-slate-500">Total</span>
                <span className="text-xl font-bold text-slate-900">${total.toFixed(2)}</span>
            </div>
        </main>
    )
}