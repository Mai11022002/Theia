import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Heart, Star } from 'lucide-react'
import { useProduct } from '../hooks/useProducts'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function ProductDetailPage() {
    const { id } = useParams()
    const { data: product, isLoading, isError, error } = useProduct(id)
    const { addItem } = useCart()
    const { isFavorite, toggle } = useWishlist()

    return (
        <main className="mx-auto max-w-4xl px-4 py-8">
            <Link to="/" className="mb-6 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800">
                <ArrowLeft className="h-4 w-4"/>
                Back to results
            </Link>

            {isLoading && (
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <div className="h-80 animate-pulse rounded-xl bg-slate-200"/>
                    <div className="space-y-3">
                        <div className="h-6 w-3/4 animate-pulse rounded bg-slate-200"/>
                        <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200"/>
                        <div className="h-24 animate-pulse rounded bg-slate-200"/>
                    </div>
                </div>
            )}

            {isError && error.notFound && (
                <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
                    <p className="text-lg font-semibold text-slate-900">Product not found</p>
                    <p className="mt-1 text-sm text-slate-500">This product doesn't exist or may have been removed.</p>
                    <Link to="/" className="mt-4 inline-block text-sm font-medium text-slate-900 underline">
                        Browse products
                    </Link>
                </div>
            )}

            {isError && !error.notFound && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    Failed to load product: {error.message}
                </div>
            )}

            {product && (
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <div className="flex h-80 items-center justify-center rounded-xl border border-slate-200 bg-white p-6">
                        <img src={product.image} alt={product.title} className="h-full object-contain"/>
                    </div>

                    <div className="flex flex-col">
                        <span className="text-xs font-medium uppercase tracking-wide text-slate-400">{product.category}</span>
                        <h2 className="mt-1 text-xl font-semibold text-slate-900">{product.title}</h2>

                        <div className="mt-2 flex items-center gap-1 text-sm text-slate-500">
                            <Star className="h-4 w-4 fill-amber-400 text-amber-400"/>
                            {product.rating?.rate ?? '—'} ({product.rating?.count ?? 0} ratings)
                        </div>

                        <p className="mt-4 text-2xl font-bold text-slate-900">${product.price.toFixed(2)}</p>

                        <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{product.description}</p>

                        <div className="mt-6 flex gap-3">
                            <button
                                type="button"
                                onClick={() => addItem(product)}
                                className="flex-1 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
                            >
                                Add to Cart
                            </button>
                            <button
                                type="button"
                                onClick={() => toggle(product)}
                                aria-label={isFavorite(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                                className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 hover:bg-slate-50"
                            >
                                <Heart
                                    className={`h-5 w-5 ${
                                        isFavorite(product.id) ? 'fill-rose-500 text-rose-500' : 'text-slate-500'
                                    }`}
                                />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    )
}