'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ProductCard from '../products/ProductCard'
import QuickViewModal from '../products/QuickViewModal'
import CartToast from '../cart/CartToast'

export default function NewsletterCollectionClient({ product }) {
    const sectionRef = useRef(null)
    const [isVisible, setIsVisible] = useState(false)
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [quickViewProduct, setQuickViewProduct] = useState(null)
    const [toastProduct, setToastProduct] = useState(null)
    // console.log('Product received:', product)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.25 }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect()
    }, [])

    const handleSubscribe = (e) => {
        e.preventDefault()

        if (!email.trim()) {
            setMessage('Please fill out this field.')
            return
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailPattern.test(email)) {
            setMessage('Please enter a valid email address.')
            return
        }

        setMessage('')
        setIsLoading(true)

        setTimeout(() => {
            setIsLoading(false)
            setMessage('Your email has been successfully submitted!')
            setEmail('')
        }, 1200)
    }

    return (
        <section
            ref={sectionRef}
            className='bg-white py-20'
        >
            <div className='mx-auto grid max-w-360 grid-cols-1 items-center gap-12 px-6 md:grid-cols-2 lg:px-10'>

                <div className='flex items-center justify-center'>
                    <div className='w-full max-w-xl'>
                        <h2 className='font-heading text-5xl font-bold'>
                            See It First
                        </h2>

                        <p className='mt-4 font-body text-sm tracking-wide text-neutral-500'>
                            Get all the latest information on Events, Sales and Offers.
                        </p>


                        <form onSubmit={handleSubscribe} noValidate className='mt-10 w-full max-w-lg'>

                            <div className='flex items-center justify-between gap-4 border-b border-black/40 pb-3'>

                                <input
                                    type='email'
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value)
                                        setMessage('')
                                    }}
                                    placeholder='Email Address'
                                    className='w-full bg-transparent font-body text-sm outline-none placeholder:text-neutral-400'
                                    disabled={isLoading}
                                />

                                <button
                                    type='submit'
                                    disabled={isLoading}
                                    className='flex shrink-0 items-center gap-3 font-body text-sm font-semibold transition-colors hover:text-neutral-500 disabled:cursor-not-allowed'
                                >
                                    Subscribe

                                    {isLoading && (
                                        <span className='h-4 w-4 animate-spin rounded-full border-2 border-neutral-300 border-t-black' />
                                    )}
                                </button>

                            </div>

                            {message && (
                                <p className={`mt-3 font-body text-xs ${message.startsWith('Your email')
                                    ? 'text-green-600'
                                    : 'text-red-500'
                                    }`}>
                                    {message}
                                </p>
                            )}

                        </form>
                    </div>
                </div>

                <div className='mx-auto w-full max-w-190'>
                    <div className='collection-image-wrapper relative aspect-14/10 w-full overflow-hidden'>
                        <div
                            className={`collection-image collection-image--turquoise ${isVisible ? 'is-visible' : ''
                                }`}
                        >
                            <div className='collection-photo'>
                                <Image
                                    src='/images/home/sunglasses-collection.JPEG'
                                    alt='Sunglasses Collection'
                                    fill
                                    sizes='(max-width: 768px) 100vw, 45vw'
                                    className='object-cover'
                                />
                            </div>

                            <div className='collection-curtain' />

                            {product && isVisible && (
                                <div className='absolute right-5 top-1/2 z-20 aspect-square w-52 -translate-y-1/2 opacity-0 shadow-xl animate-[fadeIn_0.6s_ease_1.6s_forwards] sm:right-8 sm:w-60'>
                                    <ProductCard
                                        product={product}
                                        onQuickView={setQuickViewProduct}
                                        onCartAdded={setToastProduct}
                                        variant='compact'
                                    />
                                </div>
                            )}

                        </div>
                    </div>

                    <div className='mt-6'>
                        <h3 className='font-heading text-3xl font-bold'>
                            Sunglasses Collection
                        </h3>

                        <Link
                            href='/shop'
                            className='mt-3 inline-block border-b border-black pb-1 font-body text-xs font-semibold tracking-wider transition-colors hover:border-neutral-500 hover:text-neutral-500'
                        >
                            SHOP NOW
                        </Link>
                    </div>
                </div>
            </div>

            {quickViewProduct && (
                <QuickViewModal
                    product={quickViewProduct}
                    onClose={() => setQuickViewProduct(null)}
                />
            )}

            {toastProduct && (
                <CartToast
                    product={toastProduct}
                    onClose={() => setToastProduct(null)}
                />
            )}

        </section>
    )
}
