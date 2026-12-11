'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function CartToast({ product, onClose }) {

    const [isExiting, setIsExiting] = useState(false)

    useEffect(() => {
        let exitTimer

        const displayTimer = setTimeout(() => {
            setIsExiting(true)

            exitTimer = setTimeout(() => {
                onClose()
            }, 450)

        }, 5000)

        return () => {
            clearTimeout(displayTimer)
            clearTimeout(exitTimer)
        }
    }, [onClose])

    return (
        <div
            className={`fixed bottom-6 right-6 z-50 w-90 max-w-[calc(100%-32px)] bg-white p-4 shadow-xl ${isExiting
                    ? 'animate-cart-toast-out'
                    : 'animate-cart-toast-in'
                }`}
        >

            <div className='flex items-start gap-4'>

                <div className='relative size-16 shrink-0'>
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes='64px'
                        className='object-contain'
                    />
                </div>

                <div className='min-w-0 pt-1'>

                    <h3 className='font-body text-sm font-semibold text-black'>
                        {product.name}
                    </h3>

                    <p className='mt-1 font-body text-xs text-gray-500'>
                        has been added to your cart.
                    </p>

                </div>

            </div>

            <div className='mt-4 flex justify-center'>

                <Link
                    href='/cart'
                    className='bg-black px-6 py-2 font-body text-[11px] font-semibold tracking-wider text-white transition-colors hover:bg-neutral-700'
                >
                    VIEW CART
                </Link>

            </div>

        </div>
    )
}
