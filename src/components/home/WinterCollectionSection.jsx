'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const INITIAL_TIME = 270 * 24 * 60 * 60 + 16 * 60 * 60 + 40 * 60 + 50

export default function WinterCollectionSection() {

    const sectionRef = useRef(null)
    const [isVisible, setIsVisible] = useState(false)
    const [remainingTime, setRemainingTime] = useState(INITIAL_TIME)

    useEffect(() => {

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            {
                threshold: 0.25,
            }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect()

    }, [])

    useEffect(() => {

        const timer = setInterval(() => {
            setRemainingTime((previousTime) =>
                Math.max(previousTime - 1, 0)
            )
        }, 1000)

        return () => clearInterval(timer)

    }, [])

    const days = Math.floor(remainingTime / (24 * 60 * 60))
    const hours = Math.floor((remainingTime % (24 * 60 * 60)) / (60 * 60))
    const minutes = Math.floor((remainingTime % (60 * 60)) / 60)
    const seconds = remainingTime % 60

    const countdownItems = [
        { value: days, label: 'DAYS' },
        { value: hours, label: 'HOURS' },
        { value: minutes, label: 'MINUTES' },
        { value: seconds, label: 'SECONDS' },
    ]

    return (
        <section
            ref={sectionRef}
            className='bg-white py-12 sm:py-16 lg:py-20'
        >
            <div className='mx-auto grid max-w-360 grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 md:grid-cols-2 lg:gap-12 lg:px-10'>

                <div className='mx-auto w-full max-w-110'>

                    <div className='collection-image-wrapper relative aspect-3/4 w-full overflow-hidden'>

                        <div className={`collection-image ${isVisible ? 'is-visible' : ''}`}>

                            <div className='collection-photo'>
                                <Image
                                    src='/images/home/winter-looks-collection.JPEG'
                                    alt='Winter Looks Collection'
                                    fill
                                    sizes='(max-width: 768px) 100vw, 40vw'
                                    className='object-cover'
                                />
                            </div>

                            <div className='collection-curtain' />

                        </div>

                    </div>

                    <div className='mt-5 sm:mt-6'>
                        <h3 className='font-heading text-xl font-bold sm:text-2xl'>
                            Winter Looks Collection
                        </h3>

                        <Link
                            href='/shop'
                            className='mt-3 inline-block border-b border-black pb-1 font-body text-xs font-semibold tracking-wider transition-colors hover:text-neutral-500 hover:border-neutral-500'
                        >
                            SHOP NOW
                        </Link>
                    </div>

                </div>

                <div className='flex items-center justify-center'>

                    <div className='w-full max-w-2xl bg-[#343434] px-4 py-9 text-white sm:px-10 sm:py-14 lg:px-6 lg:py-12'>

                        <h2 className='text-center font-heading text-2xl font-bold leading-tight sm:text-4xl'>
                            Don't Miss Our Amazing Offers!
                        </h2>

                        <div className='mt-7 flex flex-wrap items-center justify-center gap-6 sm:mt-10 sm:gap-8'>

                            <div className='grid grid-cols-4 gap-3 sm:gap-8'>

                                {countdownItems.map((item) => (

                                    <div
                                        key={item.label}
                                        className='flex flex-col items-center'
                                    >
                                        <span className='font-price text-xl font-bold tabular-nums sm:text-3xl'>
                                            {String(item.value).padStart(2, '0')}
                                        </span>

                                        <span className='mt-2 font-label text-[8px] tracking-wider sm:text-[10px]'>
                                            {item.label}
                                        </span>
                                    </div>

                                ))}

                            </div>

                            <Link
                                href='/shop'
                                className='border-b border-white pb-1 font-body text-xs font-semibold tracking-wider transition-colors hover:text-neutral-300 hover:border-neutral-300'
                            >
                                SHOP NOW
                            </Link>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    )
}
