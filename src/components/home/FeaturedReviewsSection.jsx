'use client'

import { useState } from 'react'

const reviews = [
    {
        quote: 'I recently purchased the XYZ Product, and I couldn’t be happier with my decision.',
        name: 'John Doe',
        location: 'Denver',
    },
    {
        quote: 'The quality, fit, and attention to detail exceeded my expectations. Everything arrived beautifully packaged, and I’ll definitely be shopping here again!',
        name: 'Emily Carter',
        location: 'New York',
    },
]

export default function FeaturedReviewsSection() {
    const [activeIndex, setActiveIndex] = useState(0)
    const [slideDirection, setSlideDirection] = useState('right')
    const [isAnimating, setIsAnimating] = useState(false)

    const currentReview = reviews[activeIndex]

    const changeReview = (direction) => {
        if (isAnimating) return

        setSlideDirection(direction)
        setIsAnimating(true)

        setTimeout(() => {
            setActiveIndex((prev) =>
                direction === 'right'
                    ? (prev + 1) % reviews.length
                    : (prev - 1 + reviews.length) % reviews.length
            )

            setIsAnimating(false)
        }, 300)
    }

    const handlePrevious = () => changeReview('left')
    const handleNext = () => changeReview('right')


    return (
        <section className='relative flex min-h-160 flex-col items-center justify-center overflow-hidden bg-[#f3f2ef] px-6 py-20 text-center'>

            <p className='text-lg font-medium tracking-[3px] text-[#555555]'>
                FEATURED REVIEWS
            </p>

            <div className='mt-12 flex items-center gap-1 text-[27px] leading-none text-[#222529]'>
                {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index}>★</span>
                ))}
            </div>

            <div
                className={`mt-16 w-full max-w-262.5 px-5 transition-all duration-300 ease-in-out ${isAnimating
                    ? slideDirection === 'right'
                        ? '-translate-x-12 opacity-0'
                        : 'translate-x-12 opacity-0'
                    : 'translate-x-0 opacity-100'
                    }`}
            >
                <blockquote className='font-serif text-[clamp(28px,2.7vw,46px)] leading-tight text-[#222529]'>
                    <span className='mr-3 text-[#222529]'>“</span>
                    {currentReview.quote}
                    <span className='ml-3 text-[#222529]'>”</span>
                </blockquote>

                <p className='mt-16 text-xl text-[#777777]'>
                    {currentReview.name}, {currentReview.location}
                </p>
            </div>


            <button
                type='button'
                onClick={handlePrevious}
                aria-label='Previous review'
                className='absolute left-[5%] top-1/2 -translate-y-1/2 text-5xl text-[#222529] transition-transform hover:scale-110'
            >
                ‹
            </button>

            <button
                type='button'
                onClick={handleNext}
                aria-label='Next review'
                className='absolute right-[5%] top-1/2 -translate-y-1/2 text-5xl text-[#222529] transition-transform hover:scale-110'
            >
                ›
            </button>

        </section>
    )

}
