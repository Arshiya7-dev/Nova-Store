'use client'

import Image from 'next/image'
import useCartStore from '@/store/cartStore'
import { Trash2 } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import Link from 'next/link'

export default function CartPage() {

    const cartItems = useCartStore(
        (state) => state.cartItems
    )

    const hasHydrated = useCartStore(
        (state) => state.hasHydrated
    )

    const updateQuantity = useCartStore(
        (state) => state.updateQuantity
    )

    const removeFromCart = useCartStore(
        (state) => state.removeFromCart
    )

    const increaseQuantity = (product) => {
        updateQuantity(product.id, product.quantity + 1)
    }

    const decreaseQuantity = (product) => {
        updateQuantity(product.id, product.quantity - 1)
    }

    const subtotal = cartItems.reduce(
        (total, product) =>
            total + Number(product.price) * product.quantity,
        0
    )

    const shipping = 10
    const total = subtotal + shipping

    return (
        <main className='min-h-screen bg-white px-4 py-12 sm:px-6 lg:px-10'>

            <div className='mx-auto max-w-360'>

                <div className='mb-10'>
                    <h1 className='font-heading text-3xl font-bold tracking-tight'>
                        Shopping Cart
                    </h1>

                    <p className='mt-2 font-body text-sm text-neutral-500'>
                        Review your items before checkout.
                    </p>
                </div>

                <div className='grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_360px]'>

                    <section className='min-w-0'>

                        <div className='border-b border-neutral-200 pb-4'>
                            {hasHydrated ? (
                                <h2 className='font-heading text-lg font-semibold'>
                                    Your Items ({cartItems.length})
                                </h2>
                            ) : (
                                <Skeleton className='h-6 w-40' />
                            )}
                        </div>

                        <div className='mt-6'>

                            {!hasHydrated ? (

                                <div className='divide-y divide-neutral-200'>

                                    {Array.from({ length: 3 }).map((_, index) => (
                                        <div
                                            key={index}
                                            className='flex gap-5 py-6'
                                        >

                                            <Skeleton className='size-28 shrink-0 sm:size-36' />

                                            <div className='flex min-w-0 flex-1 flex-col justify-center gap-3'>

                                                <Skeleton className='h-5 w-3/4 max-w-48' />

                                                <Skeleton className='h-3 w-24' />

                                                <div className='flex items-center gap-3'>
                                                    <Skeleton className='h-4 w-16' />
                                                    <Skeleton className='h-4 w-20' />
                                                </div>

                                                <div className='flex items-center gap-3'>
                                                    <Skeleton className='h-9 w-28' />
                                                    <Skeleton className='size-9 rounded-full' />
                                                </div>

                                            </div>

                                        </div>
                                    ))}

                                </div>

                            ) : cartItems.length === 0 ? (

                                <p className='py-10 text-center text-sm text-neutral-500'>
                                    Your cart is empty.
                                </p>

                            ) : (

                                <div className='divide-y divide-neutral-200'>

                                    {cartItems.map((product) => (
                                        <div
                                            key={product.id}
                                            className='flex gap-5 py-6'
                                        >

                                            <div className='relative size-28 shrink-0 bg-neutral-100 sm:size-36'>
                                                <Image
                                                    src={product.image}
                                                    alt={product.name}
                                                    fill
                                                    sizes='(max-width: 640px) 112px, 144px'
                                                    className='object-contain p-2'
                                                />
                                            </div>

                                            <div className='flex min-w-0 flex-1 flex-col justify-center'>

                                                <h3 className='font-body text-sm font-semibold text-neutral-900 sm:text-base'>
                                                    {product.name}
                                                </h3>

                                                <p className='mt-2 font-body text-xs text-neutral-500'>
                                                    {product.category}
                                                </p>

                                                <div className='mt-3 flex flex-wrap items-center gap-x-3 gap-y-1'>

                                                    <span className='font-price text-xs text-neutral-500'>
                                                        ${Number(product.price).toFixed(2)} each
                                                    </span>

                                                    <span className='font-price text-sm font-semibold text-neutral-900'>
                                                        ${(Number(product.price) * product.quantity).toFixed(2)}
                                                    </span>

                                                </div>

                                                <div className='mt-4 flex flex-wrap items-center gap-3'>

                                                    <div className='flex w-fit items-center border border-neutral-200'>

                                                        <button
                                                            type='button'
                                                            onClick={() => decreaseQuantity(product)}
                                                            disabled={product.quantity <= 1}
                                                            aria-label='Decrease quantity'
                                                            className='flex size-9 items-center justify-center text-neutral-700 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30'
                                                        >
                                                            −
                                                        </button>

                                                        <span className='flex h-9 min-w-10 items-center justify-center border-x border-neutral-200 px-2 font-price text-sm'>
                                                            {product.quantity}
                                                        </span>

                                                        <button
                                                            type='button'
                                                            onClick={() => increaseQuantity(product)}
                                                            aria-label='Increase quantity'
                                                            className='flex size-9 items-center justify-center text-neutral-700 transition-colors hover:bg-neutral-100'
                                                        >
                                                            +
                                                        </button>

                                                    </div>

                                                    <button
                                                        type='button'
                                                        onClick={() => removeFromCart(product.id)}
                                                        aria-label={`Remove ${product.name} from cart`}
                                                        title='Remove from cart'
                                                        className='flex size-9 items-center justify-center rounded-full bg-white text-black shadow-sm transition-colors duration-200 hover:bg-red-600 hover:text-white'
                                                    >
                                                        <Trash2 size={17} strokeWidth={1.7} />
                                                    </button>

                                                </div>

                                            </div>

                                        </div>
                                    ))}

                                </div>

                            )}

                        </div>
                    </section>

                    <aside className='border border-neutral-200 p-6'>

                        {!hasHydrated ? (

                            <div className='space-y-6'>

                                <Skeleton className='h-6 w-36' />

                                <div className='space-y-5 border-t border-neutral-200 pt-5'>

                                    <div className='flex justify-between'>
                                        <Skeleton className='h-4 w-20' />
                                        <Skeleton className='h-4 w-16' />
                                    </div>

                                    <div className='flex justify-between'>
                                        <Skeleton className='h-4 w-20' />
                                        <Skeleton className='h-4 w-16' />
                                    </div>

                                </div>

                                <div className='flex justify-between border-t border-neutral-200 pt-5'>
                                    <Skeleton className='h-5 w-16' />
                                    <Skeleton className='h-6 w-20' />
                                </div>

                                <Skeleton className='h-12 w-full' />

                            </div>

                        ) : (

                            <>
                                <h2 className='font-heading text-lg font-semibold'>
                                    Order Summary
                                </h2>

                                <div className='mt-6 space-y-4 border-t border-neutral-200 pt-5'>

                                    <div className='flex items-center justify-between'>
                                        <span className='font-body text-sm text-neutral-500'>
                                            Subtotal
                                        </span>

                                        <span className='font-price text-sm font-semibold text-neutral-900'>
                                            ${subtotal.toFixed(2)}
                                        </span>
                                    </div>

                                    <div className='flex items-center justify-between'>
                                        <span className='font-body text-sm text-neutral-500'>
                                            Shipping
                                        </span>

                                        <span className='font-price text-sm font-semibold text-neutral-900'>
                                            ${shipping.toFixed(2)}
                                        </span>
                                    </div>

                                </div>

                                <div className='mt-5 flex items-center justify-between border-t border-neutral-200 pt-5'>
                                    <span className='font-heading text-base font-semibold text-neutral-900'>
                                        Total
                                    </span>

                                    <span className='font-price text-lg font-bold text-neutral-900'>
                                        ${total.toFixed(2)}
                                    </span>
                                </div>

                                <Link
                                    href="/checkout"
                                    className='mt-6 flex w-full items-center justify-center bg-black py-3.5 font-body text-xs font-semibold tracking-widest text-white transition-colors duration-200 hover:bg-neutral-700'
                                >
                                    PROCEED TO CHECKOUT
                                </Link>
                            </>

                        )}

                    </aside>

                </div>

            </div>

        </main>
    )
}
