'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function CollectionSection() {

    const sectionRef = useRef(null)
    const [isVisible, setIsVisible] = useState(false)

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

    return (
        <section
            ref={sectionRef}
            className='bg-white py-12 sm:py-16 lg:py-20'
        >
            <div className='mx-auto grid max-w-360 grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 md:grid-cols-2 lg:gap-12 lg:px-10'>

                <div className='flex items-center justify-center'>
                    <h2 className='text-center font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-5xl'>
                        New Arrivals and Amazing Collections for You!
                    </h2>
                </div>

                <div className='mx-auto w-full max-w-135'>

                    <div className='collection-image-wrapper relative aspect-square w-full overflow-hidden'>
                        <div className={`collection-image ${isVisible ? 'is-visible' : ''}`}>
                            <div className='collection-photo'>
                                <Image
                                    src='/images/home/fresh-style-collection.JPEG'
                                    alt='Fresh Style Looks Collection'
                                    fill
                                    sizes='(max-width: 768px) 100vw, 50vw'
                                    className='object-cover'
                                />
                            </div>

                            <div className='collection-curtain' />
                        </div>
                    </div>

                    <div className='mt-5 sm:mt-6'>
                        <h3 className='font-heading text-lg font-bold sm:text-xl'>
                            Fresh Style Looks Collection
                        </h3>

                        <Link
                            href='/shop'
                            className='mt-3 inline-block border-b border-black pb-1 font-body text-xs font-semibold tracking-wider transition-colors hover:text-neutral-500 hover:border-neutral-500'
                        >
                            SHOP NOW
                        </Link>
                    </div>

                </div>

            </div>
        </section>
    )
}
