'use client'

import { useEffect, useRef, useState } from 'react'
import SlideOne from './SlideOne'
import SlideTwo from './SlideTwo'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function HeroSlider() {
    const [activeSlide, setActiveSlide] = useState(0)
    const [scrollY, setScrollY] = useState(0)
    const sliderRef = useRef(null)
    const initialScrollY = useRef(0)

    const nextSlide = () => {
        setActiveSlide((prev) => (prev === 0 ? 1 : 0))
    }

    const prevSlide = () => {
        setActiveSlide((prev) => (prev === 0 ? 1 : 0))
    }

    useEffect(() => {
        initialScrollY.current = window.scrollY

        const handleScroll = () => {
            const scrollProgress = Math.max(
                0,
                window.scrollY - initialScrollY.current
            )

            setScrollY(scrollProgress)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const parallaxX = Math.min(scrollY * 0.08, 100)

    return (
        <section
            className='relative w-full overflow-hidden'
            ref={sliderRef}
        >
            <div
                className='flex transition-transform duration-700 ease-in-out'
                style={{
                    transform: `translateX(-${activeSlide * 100}%)`,
                }}
            >
                <div className='w-full shrink-0'>
                    <SlideOne
                        isActive={activeSlide === 0}
                        parallaxX={parallaxX}
                    />
                </div>

                <div className='w-full shrink-0'>
                    <SlideTwo
                        isActive={activeSlide === 1}
                        parallaxX={parallaxX}
                    />
                </div>
            </div>

            <button
                type='button'
                onClick={prevSlide}
                aria-label='Previous slide'
                className='absolute left-2 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-neutral-900 shadow-sm transition-colors hover:bg-white sm:left-4 sm:size-11 md:left-5'
            >
                <ChevronLeft size={24} />
            </button>

            <button
                type='button'
                onClick={nextSlide}
                aria-label='Next slide'
                className='absolute right-2 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-neutral-900 shadow-sm transition-colors hover:bg-white sm:right-4 sm:size-11 md:right-5'
            >
                <ChevronRight size={24} />
            </button>
        </section>
    )
}
