'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function SummerHatsComparisonSection() {

    const [position, setPosition] = useState(50)
    const [isDragging, setIsDragging] = useState(false)

    const comparisonRef = useRef(null)

    const handlePointerDown = (e) => {
        setIsDragging(true)
        e.currentTarget.setPointerCapture(e.pointerId)
    }

    const handlePointerMove = (e) => {
        if (!isDragging || !comparisonRef.current) return

        const rect = comparisonRef.current.getBoundingClientRect()

        const newPosition =
            ((e.clientX - rect.left) / rect.width) * 100

        setPosition(Math.min(100, Math.max(0, newPosition)))
    }

    const handlePointerUp = () => {
        setIsDragging(false)
    }

    return (
        <section className='grid grid-cols-1 items-center gap-10 bg-white px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-12'>

            <div className='flex flex-col items-center text-center'>

                <p className='text-lg tracking-[3px] text-gray-600'>
                    STARTING AT $19
                </p>

                <h2 className='mt-10 max-w-150 font-serif text-[clamp(42px,4.5vw,76px)] leading-[1.12] font-black text-[#222529]'>
                    Porto Summer Hats Essential
                </h2>

                <Link
                    href='/shop'
                    className='mt-12 border-b border-[#222529] pb-1 text-xl font-medium text-[#222529] transition-colors hover:text-gray-500'
                >
                    Shop Fashion
                </Link>

            </div>

            <div
                ref={comparisonRef}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className='group relative aspect-4/3 w-full overflow-hidden'
            >

                <Image
                    src='/images/home/summer-hats-before.PNG'
                    alt='Summer hats before'
                    fill
                    priority
                    draggable={false}
                    className='object-cover'
                />

                <div
                    className='absolute inset-0'
                    style={{
                        clipPath: `inset(0 ${100 - position}% 0 0)`,
                    }}
                >
                    <Image
                        src='/images/home/summer-hats-after.PNG'
                        alt='Summer hats after'
                        fill
                        draggable={false}
                        className='object-cover'
                    />
                </div>

                <div className='pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/30' />

                <div
                    className='absolute inset-y-0 z-10 flex -translate-x-1/2 items-center'
                    style={{ left: `${position}%` }}
                >

                    <div className='h-full w-0.75 bg-white' />

                    <button
                        type='button'
                        aria-label='Drag to compare images'
                        onPointerDown={handlePointerDown}
                        className='absolute left-1/2 flex size-16 -translate-x-1/2 items-center justify-center rounded-full bg-white text-2xl text-gray-500 shadow-md cursor-ew-resize touch-none'
                    >
                        Ⅲ
                    </button>

                </div>

            </div>

        </section>
    )
}
