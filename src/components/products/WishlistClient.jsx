'use client'

import { useState } from 'react'
import useWishlistStore from '@/store/wishlistStore'
import ProductCard from '@/components/products/ProductCard'
import QuickViewModal from '@/components/products/QuickViewModal'
import CartToast from '@/components/cart/CartToast'
import { Skeleton } from '@/components/ui/skeleton'

export default function WishlistClient() {

    const wishlist = useWishlistStore(
        (state) => state.wishlist
    )

    const hasHydrated = useWishlistStore(
        (state) => state.hasHydrated
    )

    const [toastProduct, setToastProduct] = useState(null)
    const [quickViewProduct, setQuickViewProduct] = useState(null)

    if (!hasHydrated) {
        return (
            <section className='mx-auto max-w-350 px-4 py-10 sm:px-5 sm:py-12 lg:py-16'>
                <Skeleton className='mb-8 h-8 w-40 sm:mb-10 sm:h-10 sm:w-48' />

                <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4'>
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div key={index} className='space-y-3 bg-white p-2 sm:space-y-4 sm:p-4'>
                            <Skeleton className='h-4 w-24' />
                            <Skeleton className='h-5 w-32 max-w-full' />
                            <Skeleton className='h-36 w-full sm:h-48' />
                            <Skeleton className='h-5 w-20' />
                        </div>
                    ))}
                </div>
            </section>
        )
    }

    return (
        <section className='mx-auto max-w-350 px-4 py-10 sm:px-5 sm:py-12 lg:py-16'>

            <div className='mb-8 sm:mb-10'>
                <h1 className='font-heading text-2xl font-semibold sm:text-3xl'>
                    My Wishlist
                </h1>

                <p className='font-body mt-2 text-xs text-gray-500 sm:text-sm'>
                    {wishlist.length} {wishlist.length === 1 ? 'product' : 'products'}
                </p>
            </div>

            {wishlist.length > 0 ? (
                <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4'>
                    {wishlist.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onQuickView={setQuickViewProduct}
                            onCartAdded={setToastProduct}
                        />
                    ))}
                </div>
            ) : (
                <div className='flex min-h-75 flex-col items-center justify-center px-4 text-center sm:min-h-87.5'>
                    <h2 className='font-heading text-lg font-semibold sm:text-xl'>
                        Your wishlist is empty
                    </h2>

                    <p className='font-body mt-3 max-w-sm text-xs text-gray-500 sm:text-sm'>
                        You haven't added any products to your wishlist yet.
                    </p>
                </div>
            )}

            {toastProduct && (
                <CartToast
                    key={toastProduct.toastId}
                    product={toastProduct}
                    onClose={() => setToastProduct(null)}
                />
            )}

            {quickViewProduct && (
                <QuickViewModal
                    product={quickViewProduct}
                    onClose={() => setQuickViewProduct(null)}
                />
            )}

        </section>
    )
}
