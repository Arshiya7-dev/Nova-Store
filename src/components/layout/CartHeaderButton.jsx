'use client'
import React from 'react'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import useCartStore from '@/store/cartStore'

export default function CartHeaderButton() {

    const count = useCartStore((state) =>
        state.cartItems.reduce(
            (total, item) => total + item.quantity,
            0
        )
    )

    const hasHydrated = useCartStore(
        (state) => state.hasHydrated
    )

    return (
        <Link
            href='/cart'
            aria-label={`Shopping cart, ${count} items`}
            className='relative transition-colors hover:text-neutral-500'
        >
            <ShoppingBag size={21} strokeWidth={1.7} />

            {hasHydrated && count > 0 && (
                <span className='absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-semibold text-white'>
                    {count > 99 ? '99+' : count}
                </span>
            )}
        </Link>
    )
}
