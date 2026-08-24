const BASE_URL = 'https://fakestoreapi.com'

async function handleResponse(res) {
    if (!res.ok)
        throw new Error(`Request failed: ${res.status} ${res.statusText}`)
    return res.json()
}

export async function fetchProducts(category) {
    const url = category
        ? `${BASE_URL}/products/category/${encodeURIComponent(category)}`
        : `${BASE_URL}/products`
    const res = await fetch(url)
    return handleResponse(res)
}

export async function fetchCategories() {
    const res = await fetch(`${BASE_URL}/products/categories`)
    return handleResponse(res)
}

export async function fetchProduct(id) {
    const res = await fetch(`${BASE_URL}/products/${id}`)
    return handleResponse(res)
}