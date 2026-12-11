'use client'

import { useState } from 'react'
import CartToast from '@/components/cart/CartToast'
import QuickViewModal from '@/components/products/QuickViewModal'
import ProductCard from '@/components/products/ProductCard'
import Link from 'next/link'

export default function FeaturedProductsClient({ bestSellers, newArrivals }) {

    const [activeTab, setActiveTab] = useState('best-sellers')

    const activeProducts = activeTab === 'best-sellers'
        ? bestSellers
        : newArrivals

    const [toastProduct, setToastProduct] = useState(null)

    const [quickViewProduct, setQuickViewProduct] = useState(null)

    const handleCloseToast = () => {
        setToastProduct(null)
    }

    return (
        <>
            <section className='bg-[#F2F2F0] px-4 py-10 sm:px-6 sm:py-12 lg:px-6 lg:py-16'>

                <h2 className='font-heading text-center text-lg font-bold sm:text-xl lg:text-xl'>
                    Featured Products
                </h2>

                <div className='mt-6 flex justify-center gap-5 sm:mt-8 sm:gap-8 lg:gap-10'>

                    <button
                        onClick={() => setActiveTab('best-sellers')}
                        className={`font-body border-b-2 pb-2 text-xl transition-colors sm:text-2xl lg:text-[35px] 
                        ${activeTab === 'best-sellers'
                                ? 'border-black text-black'
                                : 'border-transparent text-gray-500'
                            }`}
                    >
                        Best Sellers
                    </button>

                    <button
                        onClick={() => setActiveTab('new-arrivals')}
                        className={`font-body border-b-2 pb-2 text-xl transition-colors sm:text-2xl lg:text-[35px] 
                        ${activeTab === 'new-arrivals'
                                ? 'border-black text-black'
                                : 'border-transparent text-gray-500'
                            }`}
                    >
                        New Arrivals
                    </button>

                </div>

                <div className='mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:mt-10 lg:grid-cols-5 lg:gap-3'>

                    {activeProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onQuickView={setQuickViewProduct}
                            onCartAdded={setToastProduct}
                        />
                    ))}

                </div>

                <div className='mt-10 flex justify-center sm:mt-12'>
                    <Link
                        href='/shop'
                        className='font-body text-sm font-medium text-black underline underline-offset-4 transition-opacity hover:opacity-60'
                    >
                        SHOW MORE
                    </Link>
                </div>

            </section>

            {toastProduct && (
                <CartToast
                    key={toastProduct.toastId}
                    product={toastProduct}
                    onClose={handleCloseToast}
                />
            )}

            {quickViewProduct && (
                <QuickViewModal
                    product={quickViewProduct}
                    onClose={() => setQuickViewProduct(null)}
                />
            )}
        </>
    )
}
