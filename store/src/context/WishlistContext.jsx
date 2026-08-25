import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext(null)

// Same idea as loadInitialCart, just a different localStorage key
function loadInitialWishlist() {
    try {
        const stored = localStorage.getItem('wishlist')
        return stored ? JSON.parse(stored) : []
    } catch {
        return []
    }
}

export function WishlistProvider({ children }) {
    // Lazy init, run once, not on every render
    const [items, setItems] = useState(loadInitialWishlist)

    useEffect(() => {
        localStorage.setItem('wishlist', JSON.stringify(items))
    }, [items])

    // Check if this id is already favorited
    const isFavorite = (id) => items.some((item) => item.id === id)

    // add if not there, remove if it is
    const toggle = (product) => {
        setItems((prev) =>
            prev.some((item) => item.id === product.id)
                ? prev.filter((item) => item.id !== product.id)
                : [...prev, product],
        )
    }

    return (
        <WishlistContext.Provider value={{ items, toggle, isFavorite, count: items.length }}>
            {children}
        </WishlistContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWishlist() {
    const ctx = useContext(WishlistContext)
    if (!ctx) throw new Error('useWishlist must be used within a WishlistProvider')
    return ctx
    
}