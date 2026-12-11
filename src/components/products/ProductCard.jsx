'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Heart, ShoppingBag, Search, LoaderCircle } from 'lucide-react'
import useWishlistStore from '@/store/wishlistStore'
import useCartStore from '@/store/cartStore'

export default function ProductCard({ product, onQuickView, onCartAdded, variant = 'default' }) {

    const [isLoading, setIsLoading] = useState(false)

    const toggleWishlist = useWishlistStore(
        (state) => state.toggleWishlist
    )

    const wishlist = useWishlistStore(
        (state) => state.wishlist
    )

    const addToCart = useCartStore(
        (state) => state.addToCart
    )

    const isWishlisted = wishlist.some(
        (item) => item.id === product.id
    )

    const handleAddToCart = () => {
        setIsLoading(true)

        addToCart(product)

        setTimeout(() => {
            setIsLoading(false)

            onCartAdded?.({
                ...product,
                toastId: Date.now(),
            })
        }, 1000)
    }


    const actions = [
        {
            label: 'Add to cart',
            icon: ShoppingBag,
        },
        {
            label: 'Quick View',
            icon: Search,
        },
    ]

    return (
        <div className={`product-card ${variant === 'compact' ? 'product-card--compact' : ''}`}>

            <p className='font-label text-xs text-gray-500'>
                {product.category}
            </p>

            <h3 className='font-body mt-2 text-sm font-semibold'>
                {product.name}
            </h3>

            <div className='product-image-wrapper'>

                <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={400}
                    className='h-48 w-full object-contain'
                />

                <div className='product-actions'>

                    <div className='product-tooltip-wrapper'>

                        <button
                            type='button'
                            aria-label={
                                isWishlisted
                                    ? 'Remove from Wishlist'
                                    : 'Add to Wishlist'
                            }
                            aria-pressed={isWishlisted}
                            onClick={() => toggleWishlist(product)}
                            className={`product-action-button ${isWishlisted ? 'is-wishlisted' : ''
                                }`}
                        >
                            <Heart
                                size={18}
                                strokeWidth={1.7}
                                fill={isWishlisted ? 'currentColor' : 'none'}
                            />
                        </button>

                        <span className='product-tooltip'>
                            {isWishlisted
                                ? 'Remove From Wishlist'
                                : 'Add To Wishlist'}

                            <span className='product-tooltip-arrow' />
                        </span>

                    </div>

                    {actions.map(({ label, icon: Icon }) => {

                        const isCartAction = label === 'Add to cart'

                        return (
                            <div
                                key={label}
                                className='product-tooltip-wrapper'
                            >

                                <button
                                    type='button'
                                    aria-label={
                                        isLoading && isCartAction
                                            ? 'Adding to cart'
                                            : label
                                    }
                                    disabled={isLoading && isCartAction}
                                    onClick={
                                        isCartAction
                                            ? handleAddToCart
                                            : () => onQuickView(product)
                                    }
                                    className='product-action-button disabled:cursor-wait'
                                >
                                    {isLoading && isCartAction ? (
                                        <LoaderCircle
                                            size={18}
                                            strokeWidth={1.7}
                                            className='animate-spin'
                                        />
                                    ) : (
                                        <Icon
                                            size={18}
                                            strokeWidth={1.7}
                                        />
                                    )}
                                </button>

                                <span className='product-tooltip'>
                                    {isLoading && isCartAction
                                        ? 'Adding to Cart...'
                                        : label}

                                    <span className='product-tooltip-arrow' />
                                </span>

                            </div>
                        )
                    })}

                </div>

            </div>

            <div className='font-price mt-4 flex items-center gap-2 font-medium'>

                {product.oldPrice > 0 && (
                    <span className='text-gray-400 line-through'>
                        ${product.oldPrice}
                    </span>
                )}

                <span>
                    ${product.price}
                    {product.priceMax > 0 && ` - $${product.priceMax}`}
                </span>

            </div>

        </div>
    )
}
