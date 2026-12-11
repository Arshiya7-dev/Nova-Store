'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

const images = [
    '/images/footer/instagram-1.PNG.png',
    '/images/footer/instagram-2.PNG.png',
    '/images/footer/instagram-3.PNG.png',
]

export default function InstagramGallery() {
    const [activeIndex, setActiveIndex] = useState(0)
    const [isSliding, setIsSliding] = useState(false)

    const nextIndex = (activeIndex + 1) % images.length

    useEffect(() => {
        const interval = setInterval(() => {
            setIsSliding(true)
        }, 5000)

        return () => clearInterval(interval)
    }, [])

    const handleSlideEnd = () => {
        if (!isSliding) return

        setActiveIndex(nextIndex)
        setIsSliding(false)
    }

    return (
        <div className='w-full'>
            <h3 className='mb-6 text-lg font-semibold sm:mb-8 sm:text-xl'>
                Instagram
            </h3>

            <a
                href='https://www.instagram.com/arshiya_dev'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 text-sm text-[#777777] transition-colors hover:text-[#222529]'
            >
                <i className='ri-instagram-line text-lg' />
                @arshiya_dev
            </a>

            <div className='mt-5 w-full max-w-64'>
                <div className='overflow-hidden rounded-xl border border-[#dedbd5] bg-white p-2 shadow-sm'>
                    <div className='overflow-hidden rounded-lg'>
                        <div
                            onTransitionEnd={handleSlideEnd}
                            className={`flex w-[200%] ${
                                isSliding
                                    ? 'transition-transform duration-500 ease-in-out'
                                    : 'transition-none'
                            }`}
                            style={{
                                transform: isSliding
                                    ? 'translateX(-50%)'
                                    : 'translateX(0)',
                            }}
                        >
                            {[activeIndex, nextIndex].map((imageIndex, index) => (
                                <div
                                    key={`${activeIndex}-${index}`}
                                    className='w-1/2 shrink-0'
                                >
                                    <Image
                                        src={images[imageIndex]}
                                        alt={`Instagram post ${imageIndex + 1}`}
                                        width={400}
                                        height={500}
                                        className='aspect-4/5 w-full object-cover object-center'
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className='mt-4 flex items-center justify-center gap-3'>
                {images.map((_, index) => (
                    <button
                        key={index}
                        type='button'
                        onClick={() => {
                            setActiveIndex(index)
                            setIsSliding(false)
                        }}
                        aria-label={`Go to image ${index + 1}`}
                        className={`size-3 rounded-full transition-all duration-300 ${
                            activeIndex === index
                                ? 'w-6 bg-[#222529]'
                                : 'bg-[#c5c2bc] hover:bg-[#777777]'
                        }`}
                    />
                ))}
            </div>
        </div>
    )
}
