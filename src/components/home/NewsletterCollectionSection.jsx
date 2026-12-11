import { getProducts } from '@/lib/api'
import NewsletterCollectionClient from './NewsletterCollectionClient'

export default async function NewsletterCollectionSection() {
    const products = await getProducts()

    const sunglassesProduct = products.find(
        (product) => product.name?.toLowerCase() === 'light grey sunglasses'
    )

    // console.log('Products length:', products?.length)
    // console.log('First product:', products?.[0])

    return (
        <NewsletterCollectionClient
            product={sunglassesProduct || null}
        />
    )
}