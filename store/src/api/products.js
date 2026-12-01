// Base URL, will keep use this domain everywhere
const BASE_URL = 'https://fakestoreapi.com'

// fetch() doesn't throw on stuff like 404/500, only on real network errors
// so have to check res.ok myself and throw if it's bad. All functions below use this
async function handleResponse(res) {
    if (!res.ok)
        throw new Error(`Request failed: ${res.status} ${res.statusText}`)

    // This API answers an unknown product id with 200 and an empty body,
    // so read the text first instead of letting res.json() fail with "Unexpected end of JSON input"
    const text = await res.text()
    if (!text) {
        const error = new Error('Not found')
        error.notFound = true
        throw error
    }
    return JSON.parse(text)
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
    const res = await fetch(`${BASE_URL}/products/${encodeURIComponent(id)}`)
    return handleResponse(res)
}
