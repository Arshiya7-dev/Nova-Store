import { getProducts } from '@/lib/api'
import HighStyleProductsSlider from './HighStyleProductsSlider'

export default async function HighStyleProductsSection() {
    const products = await getProducts()

    const shuffledProducts = [...products]

    for (let i = shuffledProducts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))

            ;[shuffledProducts[i], shuffledProducts[j]] = [
                shuffledProducts[j],
                shuffledProducts[i],
            ]
    }

    const selectedProducts = shuffledProducts.slice(0, 10)

    return (
        <HighStyleProductsSlider products={selectedProducts} />
    )
}
