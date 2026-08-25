import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { queryClient } from './lib/queryClient'
import { CartProvider } from './context/CartContext.jsx'
import { WishlistProvider } from './context/WishlistContext.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <CartProvider>
                    <WishlistProvider>
                        <App/>
                    </WishlistProvider>
                </CartProvider>
            </BrowserRouter>
        </QueryClientProvider>
    </StrictMode>,
)