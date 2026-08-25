import { Link } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

function IconLink({ to, Icon, count, label }) {
    return (
        <Link
            to={to}
            aria-label={label}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100"
        >
            <Icon className="h-5 w-5" />
            {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-slate-900 px-1 text-[10px] font-medium text-white">
                    {count}
                </span>
            )}
        </Link>
    )
}

export default function Header() {
    const { count: cartCount } = useCart()
    const { count: wishlistCount } = useWishlist()

    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
                <Link to="/">
                    <h1 className="text-2xl font-bold text-slate-900">Theia</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        React + Tailwind CSS + TanStack Query, data from fakestoreapi.com
                    </p>
                </Link>
                <div className="flex items-center gap-1">
                    <IconLink to="/wishlist" Icon={Heart} count={wishlistCount} label="Wishlist"/>
                    <IconLink to="/cart" Icon={ShoppingCart} count={cartCount} label="Cart"/>
                </div>
            </div>
        </header>
    )
}