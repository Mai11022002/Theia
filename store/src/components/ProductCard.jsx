import { Link } from 'react-router-dom'
import { Heart, Star } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'

export default function ProductCard({ product }) {
    const { isFavorite, toggle } = useWishlist()
    const favorite = isFavorite(product.id)

    return (
        <Link
            to={`/product/${product.id}`}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
        >
            <div className="relative flex h-40 items-center justify-center">
                <img
                    src={product.image}
                    alt={product.title}
                    className="h-full object-contain"
                    loading="lazy"
                />
                <button
                    type="button"
                    aria-label={favorite ? 'Remove from wishlist' : 'Add to wishlist'}
                    onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        toggle(product)
                    }}
                    className="absolute right-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm hover:bg-white"
                >
                    <Heart
                        className={`h-4 w-4 ${favorite ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`}
                    />
                </button>
            </div>
            <h3 className="mt-3 line-clamp-2 text-sm font-medium text-slate-800">
                {product.title}
            </h3>
            <div className="mt-2 flex items-center justify-between">
                <span className="text-lg font-semibold text-slate-900">
                    ${product.price.toFixed(2)}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400"/>
                    {product.rating?.rate ?? '—'} ({product.rating?.count ?? 0})
                </span>
            </div>
        </Link>
    )
}