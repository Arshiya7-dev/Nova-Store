'use client'
import React from 'react'
import Link from 'next/link'
import { Heart } from 'lucide-react'
import useWishlistStore from '@/store/wishlistStore'

export default function WishlistHeaderButton() {

    const count = useWishlistStore(
        (state) => state.wishlist.length
    )

    const hasHydrated = useWishlistStore(
        (state) => state.hasHydrated
    )

    return (
        <Link
            href='/wishlist'
            aria-label={`Wishlist, ${count} items`}
            className='relative transition-colors hover:text-neutral-500'
        >
            <Heart size={21} strokeWidth={1.7} />

            {hasHydrated && count > 0 && (
                <span className='absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-semibold text-white'>
                    {count > 99 ? '99+' : count}
                </span>
            )}
        </Link>
    )
}
