'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import {X, LoaderCircle, ChevronLeft, ChevronRight, Star, Minus, Plus, ShoppingBag, CheckCircle2, Heart,} from 'lucide-react'
import useCartStore from '@/store/cartStore'
import useWishlistStore from '@/store/wishlistStore'

export default function QuickViewModal({ product, onClose }) {

    const [isLoading, setIsLoading] = useState(true)
    const [activeImage, setActiveImage] = useState(0)
    const [slideDirection, setSlideDirection] = useState('next')
    const [quantity, setQuantity] = useState(1)
    const [showCartMessage, setShowCartMessage] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false)
        }, 1000)

        return () => clearTimeout(timer)
    }, [])

    if (!product) return null

    const images = product.images ?? [product.image]

    const handleNextImage = () => {
        setSlideDirection('next')
        setActiveImage((current) => (current + 1) % images.length)
    }

    const handlePreviousImage = () => {
        setSlideDirection('previous')
        setActiveImage((current) =>
            (current - 1 + images.length) % images.length
        )
    }

    const addToCart = useCartStore((state) => state.addToCart)

    const handleAddToCart = () => {
        addToCart(product, quantity)
        setShowCartMessage(true)
    }

    const toggleWishlist = useWishlistStore((state) => state.toggleWishlist)
    const wishlist = useWishlistStore((state) => state.wishlist)

    const isWishlisted = wishlist.some(
        (item) => item.id === product.id
    )

    useEffect(() => {
        if (!showCartMessage) return

        const timer = setTimeout(() => {
            setShowCartMessage(false)
        }, 2500)

        return () => clearTimeout(timer)
    }, [showCartMessage])

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6'>

            {isLoading ? (

                <div className='flex size-14 items-center justify-center rounded-full bg-white'>
                    <LoaderCircle
                        size={28}
                        strokeWidth={1.7}
                        className='animate-spin text-black'
                    />
                </div>

            ) : (

                <div className='relative w-full max-w-5xl bg-white'>

                    {showCartMessage && (
                        <div className='absolute left-1/2 top-5 z-30 flex -translate-x-1/2 items-center gap-2 rounded-md border border-neutral-200 bg-white px-5 py-3 shadow-lg'>
                            <CheckCircle2
                                size={19}
                                className='shrink-0 text-green-600'
                            />

                            <span className='whitespace-nowrap font-body text-sm text-neutral-700'>
                                Product added to cart!
                            </span>
                        </div>
                    )}

                    <button
                        type='button'
                        onClick={onClose}
                        aria-label='Close Quick View'
                        className='absolute right-4 top-4 z-10 flex size-9 cursor-pointer items-center justify-center text-black transition-colors hover:text-neutral-500'
                    >
                        <X size={23} strokeWidth={1.7} />
                    </button>

                    <div className='grid min-h-137.5 grid-cols-2'>

                        <div className='flex flex-col items-center justify-center border-r border-neutral-100 p-8'>

                            <div className='relative flex h-87.5 w-full items-center justify-center overflow-hidden'>
                                <Image
                                    key={activeImage}
                                    src={images[activeImage]}
                                    alt={product.name}
                                    width={450}
                                    height={450}
                                    className={`h-full w-full object-contain ${slideDirection === 'next'
                                        ? 'slide-in-next'
                                        : 'slide-in-previous'
                                        }`}
                                />

                                <button
                                    type='button'
                                    onClick={handlePreviousImage}
                                    aria-label='Previous image'
                                    className='absolute left-0 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white shadow-sm transition-colors hover:bg-neutral-100'
                                >
                                    <ChevronLeft size={22} />
                                </button>

                                <button
                                    type='button'
                                    onClick={handleNextImage}
                                    aria-label='Next image'
                                    className='absolute right-0 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white shadow-sm transition-colors hover:bg-neutral-100'
                                >
                                    <ChevronRight size={22} />
                                </button>

                            </div>

                            <div className='mt-6 flex w-full justify-center gap-3'>

                                {images.map((image, index) => (

                                    <button
                                        key={image}
                                        type='button'
                                        onClick={() => {
                                            setSlideDirection(index > activeImage ? 'next' : 'previous')
                                            setActiveImage(index)
                                        }} aria-label={`Show image ${index + 1}`}
                                        className={`relative size-20 shrink-0 cursor-pointer border-2 p-1 transition-colors ${activeImage === index
                                            ? 'border-black'
                                            : 'border-transparent hover:border-neutral-300'
                                            }`}
                                    >
                                        <Image
                                            src={image}
                                            alt={`${product.name} view ${index + 1}`}
                                            fill
                                            sizes='80px'
                                            className='object-contain'
                                        />
                                    </button>

                                ))}

                            </div>

                        </div>

                        <div className='p-8'>

                            <h2 className='text-2xl font-semibold leading-tight text-black'>
                                {product.name}
                            </h2>

                            <div className='mt-3 flex items-center gap-2'>

                                <div className='flex items-center gap-0.5'>
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={12}
                                            fill='currentColor'
                                            strokeWidth={0}
                                            className='text-black'
                                        />
                                    ))}
                                </div>

                                <span className='text-xs text-neutral-500'>
                                    (There are no reviews yet.)
                                </span>

                            </div>

                            <p className='mt-5 text-xl font-semibold text-black'>
                                ${product.price}
                            </p>

                            <p className='mt-5 text-sm leading-7 text-neutral-600'>
                                {product.description || 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'}
                            </p>

                            <div className='mt-6 space-y-2 text-xs text-neutral-500'>

                                <p>
                                    <span className='font-semibold text-black'>SKU:</span>
                                    {' '}{product.sku ?? product.id}
                                </p>

                                <p>
                                    <span className='font-semibold text-black'>Category:</span>
                                    {' '}{product.category}
                                </p>

                            </div>

                            <div className='mt-6 border-y border-neutral-200 py-5'>

                                <div className='flex items-center gap-3'>

                                    <div className='flex shrink-0 items-center gap-3'>

                                        <button
                                            type='button'
                                            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                                            disabled={quantity === 1}
                                            aria-label='Decrease quantity'
                                            className='flex size-9 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-black transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40'
                                        >
                                            <Minus size={15} />
                                        </button>

                                        <span className='min-w-5 text-center text-sm font-medium text-black'>
                                            {quantity}
                                        </span>

                                        <button
                                            type='button'
                                            onClick={() => setQuantity((current) => current + 1)}
                                            aria-label='Increase quantity'
                                            className='flex size-9 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-black transition-colors hover:bg-neutral-100'
                                        >
                                            <Plus size={15} />
                                        </button>

                                    </div>

                                    <button
                                        type='button'
                                        onClick={handleAddToCart}
                                        className='flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 bg-black px-4 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-neutral-800'
                                    >
                                        <ShoppingBag size={17} strokeWidth={1.8} />
                                        ADD TO CART
                                    </button>

                                </div>

                            </div>

                            <div className="flex items-center justify-between pt-5">

                                <div className="flex items-center gap-2">
                                    <a
                                        href="https://www.instagram.com/arshiya_dev"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Instagram"
                                        className="flex size-9 items-center justify-center rounded-full bg-white text-black transition-colors duration-300 hover:bg-purple-600 hover:text-white"
                                    >
                                        <i className="ri-instagram-line text-lg" />
                                    </a>

                                    <a
                                        href="https://www.linkedin.com/in/arshiya-hasani/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LinkedIn"
                                        className="flex size-9 items-center justify-center rounded-full bg-white text-black transition-colors duration-300 hover:bg-blue-600 hover:text-white"
                                    >
                                        <i className="ri-linkedin-line text-lg" />
                                    </a>

                                    <a
                                        href="mailto:arshiya.hasanii1386@gmail.com"
                                        aria-label="Email"
                                        className="flex size-9 items-center justify-center rounded-full bg-white text-black transition-colors duration-300 hover:bg-red-600 hover:text-white"
                                    >
                                        <i className="ri-mail-line text-lg" />
                                    </a>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => toggleWishlist(product)}
                                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                                    aria-pressed={isWishlisted}
                                    className="flex cursor-pointer items-center gap-2 text-xs text-black transition-colors hover:text-red-500"
                                >
                                    <Heart
                                        size={17}
                                        strokeWidth={1.7}
                                        className={`transition-colors duration-200 ${isWishlisted
                                                ? "fill-red-500 text-red-500"
                                                : "fill-transparent text-black"
                                            }`}
                                    />

                                    <span>
                                        {isWishlisted ? "Added to wishlist" : "Add to wishlist"}
                                    </span>
                                </button>
                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>
    )
}
