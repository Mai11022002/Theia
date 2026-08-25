import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import ProductGrid from '../components/ProductGrid'

export default function WishlistPage() {
    const { items } = useWishlist()

    if (items.length === 0) {
        return (
            <main className="mx-auto max-w-3xl px-4 py-16 text-center">
                <p className="text-slate-500">Your wishlist is empty.</p>
                <Link to="/" className="mt-4 inline-block text-sm font-medium text-slate-900 underline">
                    Browse products
                </Link>
            </main>
        )
    }

    return (
        <main className="mx-auto max-w-6xl px-4 py-8">
            <h2 className="mb-6 text-xl font-semibold text-slate-900">Your Wishlist</h2>
            <ProductGrid products={items}/>
        </main>
    )
}