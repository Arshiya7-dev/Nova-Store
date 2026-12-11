const API_URL = "https://6b1954f2024dcaf4a4c223ab.mockapi.io/products"

function addProductImages(product) {
    const imageBase = product.image.replace(/\.PNG$/, '')

    return {
        ...product,
        images: [
            product.image,
            `${imageBase}-2.PNG`,
            `${imageBase}-3.PNG`,
            `${imageBase}-4.PNG`,
        ],
    }
}

export async function getProducts() {
    const response = await fetch(API_URL, {
        cache: 'no-store'
    })

    if (!response.ok) throw new Error("Failed to fetch products")

    const products = await response.json()

    return products.map(addProductImages)
}

export async function getBestSeller() {
    const products = await getProducts()

    return products.filter((product) => (product.collection === 'best-sellers'))
}

export async function getNewArrivals() {
    const products = await getProducts()

    return products.filter((product) => (product.collection === 'new-arrivals'))
}

export async function getShopProducts() {
    const products = await getProducts()

    return products
}

export async function getProductById(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        cache: 'no-store'
    })

    if (!response.ok) return null

    const product = await response.json()

    return addProductImages(product)
}
