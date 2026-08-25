import { createContext, useContext, useEffect, useReducer } from "react";

// Null default so useCart() below can tell there are no provider
// wraping this, apart from empty cart
const CartContext = createContext(null)

// Adll the ways the cart state can change, all store in one place
function cartReducer(state, action) {
    switch (action.type) {
        // Already in cart, bump the qty instead of adding a duplicate row
        case 'ADD': {
            const existing = state.find((item) => item.id === action.product.id)
            if (existing) {
                return state.map((item) => 
                    item.id === action.product.id ? { ...item, qty: item.qty + 1 } : item,
                )
            }
            return [...state, { ...action.product, qty: 1 }]
        }
        case 'REMOVE':
            return state.filter((item) => item.id !== action.id)
        // Filter out anything that hits 0 or less to remove it
        case 'SET_QTY':
            return state
                .map((item) => (item.id === action.id ? { ...item, qty: action.qty } : item))
                .filter((item) => item.qty > 0)
        case 'CLEAR':
            return []
        default:
            return state
    }
}

// Read what was saved last time, so when refresh the page it doesn't
// wipe the cart
function loadInitialCart() {
    try {
        const stored = localStorage.getItem('cart')
        return stored ? JSON.parse(stored) : []
    } catch {
        return []
    }
}

export function CartProvider({ children }) {
    // Lazy init, only run loadInitialCart once on first mount, not every render
    const [items, dispatch] = useReducer(cartReducer, undefined, loadInitialCart)

    // Every time items changes, save it back to localStorage
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(items))
    }, [items])

    // Small wrapper functions so components don't need to know the action shape
    const addItem = (product) => dispatch({ type: 'ADD', product })
    const removeItem = (id) => dispatch({ type: 'REMOVE', id })
    const setQty = (id, qty) => dispatch({ type: 'SET_QTY', id, qty })
    const clear = () => dispatch({ type: 'CLEAR' })

    const count = items.reduce((sum, item) => sum + item.qty, 0)
    const total = items.reduce((sum, item) => sum + item.qty * item.price, 0)

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, setQty, clear, count, total }}>
            {children}
        </CartContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
    const ctx = useContext(CartContext)
    if (!ctx) throw new Error('useCart must be used within a CartProvider')
    return ctx
}