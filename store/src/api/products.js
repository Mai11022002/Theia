// Base URL, will keep use this domain everywhere
const BASE_URL = 'https://fakestoreapi.com'

// fetch() doesn't throw on stuff like 404/500, only on real network errors
// so have to check res.ok myself and throw if it's bad. All functions below use this
async function handleResponse(res) {
    if (!res.ok)
        throw new Error(`Request failed: ${res.status} ${res.statusText}`)
    return res.json()
}

// get all produts, or just one category
export async function fetchProducts(category) {
    const url = category
        ? `${BASE_URL}/products/category/${encodeURIComponent(category)}`
        : `${BASE_URL}/products`
    const res = await fetch(url)
    return handleResponse(res)
}

// list of category names
export async function fetchCategories() {
    const res = await fetch(`${BASE_URL}/products/categories`)
    return handleResponse(res)
}

// single products for the detail page, use id
export async function fetchProduct(id) {
    const res = await fetch(`${BASE_URL}/products/${id}`)
    return handleResponse(res)
}