'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import ProductCard from '../products/ProductCard'
import CartToast from '../cart/CartToast'

export default function HighStyleProductsSlider({ products }) {
    const sliderRef = useRef(null)
    const [toastProduct, setToastProduct] = useState(null)

    const moveSlider = (direction) => {
        const slider = sliderRef.current

        if (!slider) return

        const firstCard = slider.querySelector('.high-style-product-card')

        if (!firstCard) return

        const cardWidth = firstCard.offsetWidth
        const gap = 16

        slider.scrollBy({
            left: direction * (cardWidth + gap),
            behavior: 'smooth',
        })
    }

    return (
        <section className='bg-[#f3f3f2] px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16'>

            <div className='relative px-0 sm:px-5 lg:px-0'>

                <button
                    type='button'
                    onClick={() => moveSlider(-1)}
                    aria-label='Previous products'
                    className='absolute left-0 top-1/2 z-20 flex size-8 cursor-pointer -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow-md transition-colors hover:bg-neutral-100 sm:left-0 sm:size-10 sm:-translate-x-full sm:text-2xl lg:left-0'
                >
                    ‹
                </button>

                <div
                    ref={sliderRef}
                    className='flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden'
                >
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className='high-style-product-card w-[82%] shrink-0 snap-start min-[480px]:w-[65%] sm:w-[45%] lg:w-[calc((100%-64px)/5)]'
                        >
                            <ProductCard
                                product={product}
                                onCartAdded={setToastProduct}
                            />
                        </div>
                    ))}
                </div>

                <button
                    type='button'
                    onClick={() => moveSlider(1)}
                    aria-label='Next products'
                    className='absolute right-0 top-1/2 z-20 flex size-8 cursor-pointer -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow-md transition-colors hover:bg-neutral-100 sm:right-0 sm:size-10 sm:translate-x-full sm:text-2xl lg:right-0'
                >
                    ›
                </button>

            </div>

            <div className='mt-10 flex justify-center sm:mt-12 lg:mt-16'>
                <Link
                    href='/shop'
                    className='border-b border-[#222529] pb-1 text-xs font-semibold tracking-[2px] text-[#222529] transition-colors hover:text-neutral-500 sm:text-sm'
                >
                    SHOW MORE
                </Link>
            </div>

            {toastProduct && (
                <CartToast
                    product={toastProduct}
                    onClose={() => setToastProduct(null)}
                />
            )}

        </section>
    )
}
