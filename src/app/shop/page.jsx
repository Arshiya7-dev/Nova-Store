import { Suspense } from 'react'
import { getShopProducts } from '@/lib/api'
import ShopClient from '@/components/products/ShopClient'
import ShopSkeleton from '@/components/products/ShopSkeleton'

export const metadata = {
    title: 'Shop',
    description: 'Explore all products at Nova Store.',
}

async function ShopContent() {
    const products = await getShopProducts()

    return <ShopClient products={products} />
}

export default function ShopPage() {
    return (
        <main className='min-h-screen bg-[#F2F2F0]'>
            <Suspense fallback={<ShopSkeleton count={9} />}>
                <ShopContent />
            </Suspense>
        </main>
    )
}
