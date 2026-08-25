import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import WishlistPage from './pages/WishlistPage'

export default function App() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header/>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/product/:id" element={<ProductDetailPage/>}/>
                <Route path="/cart" element={<CartPage/>}/>
                <Route path="/wishlist" element={<WishlistPage/>}/>
            </Routes>
        </div>
    )
}