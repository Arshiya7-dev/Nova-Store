import { getProducts } from '@/lib/api'

import React from 'react'
import FeaturedProductsClient from './FeaturedProductsClient'

export default async function FeaturedProducts() {

    const products = await getProducts()

    const bestSellers = products.filter((product) => (product.collection === 'best-sellers'))

    const newArrivals = products.filter((product) => (product.collection === 'new-arrivals'))

    return (
        <section>
            <FeaturedProductsClient
                bestSellers={bestSellers}
                newArrivals={newArrivals}
            />
        </section>
    );
}
