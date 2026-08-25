import ProductCard from './ProductCard'

export default function ProductGrid({ products }) {
    if (products.length === 0) {
        return <p className="mt-10 text-center text-slate-500">No products match your search.</p>
    }

    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
                <ProductCard key={product.id} product={product}/>
            ))}
        </div>
    )
}