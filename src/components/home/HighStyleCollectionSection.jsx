'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function HighStyleCollectionSection() {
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
            { threshold: 0.2 }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect()
    }, [])

    return (
        <section
            ref={sectionRef}
            className={`high-style-section overflow-hidden bg-[#f3f3f2] ${isVisible ? 'is-visible' : ''
                }`}
        >
            {/* Main Banner */}
            <div className='grid min-h-148 grid-cols-1 md:grid-cols-2'>

                <div className='relative min-h-125 overflow-hidden bg-[linear-gradient(115deg,#a7b8f5_0%,#a89af5_48%,#ad7df3_100%)] md:min-h-148'>

                    <div className='absolute left-1/2 top-[27%] flex h-[38%] w-[64%] -translate-x-1/2 flex-col items-center justify-between'>

                        <span
                            className={`scale-0 text-[clamp(70px,8vw,150px)] leading-none font-black text-transparent opacity-0 transition-all duration-700 ease-out [-webkit-text-stroke:1.5px_rgba(255,255,255,0.35)] ${isVisible ? 'scale-100 opacity-100' : ''
                                }`}
                        >
                            SALE
                        </span>

                        <div
                            className={`flex h-full w-full scale-0 items-center justify-center border-[5px] border-white opacity-0 transition-all delay-200 duration-700 ease-out ${isVisible ? 'scale-100 opacity-100' : ''
                                }`}
                        >
                            <span className='text-[clamp(70px,8vw,150px)] leading-none font-black text-white'>
                                SALE
                            </span>
                        </div>

                        <span
                            className={`scale-0 text-[clamp(70px,8vw,150px)] leading-none font-black text-transparent opacity-0 transition-all delay-[400ms] duration-700 ease-out [-webkit-text-stroke:1.5px_rgba(255,255,255,0.35)] ${isVisible ? 'scale-100 opacity-100' : ''
                                }`}
                        >
                            SALE
                        </span>

                    </div>

                    <div className='absolute bottom-[-2%] left-[-5%] z-10 w-[110%] rotate-[9deg] overflow-hidden bg-white py-3'>
                        <div className='flex w-max gap-8 whitespace-nowrap text-[23px] font-black text-[#24272b]'>
                            <span>
                                SALE - SALE - SALE - SALE - SALE - SALE -
                            </span>
                            <span aria-hidden='true'>
                                SALE - SALE - SALE - SALE - SALE - SALE -
                            </span>
                        </div>
                    </div>


                    <div
                        className={`absolute bottom-[10%] right-[5%] z-20 text-right font-bold tracking-[1.5px] text-white opacity-0 ${isVisible
                                ? 'animate-[sale-info-enter_700ms_ease-out_1s_both]'
                                : ''
                            }`}
                    >
                        <p className='text-[clamp(14px,1.4vw,24px)]'>
                            30+ TOP BRANDS
                        </p>

                        <p className='text-[clamp(14px,1.4vw,24px)]'>
                            UP TO 70% OFF
                        </p>
                    </div>


                </div>

                <div className='flex flex-col items-start justify-center bg-[#f3f3f2] px-8 py-20 sm:px-12 lg:px-15'>

                    <p
                        className={`mb-5.5 translate-x-12 text-xl tracking-[2px] text-[#696969] opacity-0 transition-all duration-700 ease-out sm:text-2xl ${isVisible ? 'translate-x-0 opacity-100' : ''
                            }`}
                    >
                        NEW COLLECTION
                    </p>

                    <h2
                        className={`max-w-162.5 translate-x-12 font-serif text-[clamp(42px,4.2vw,76px)] leading-[1.12] font-black text-[#222529] opacity-0 transition-all delay-200 duration-700 ease-out ${isVisible ? 'translate-x-0 opacity-100' : ''
                            }`}
                    >
                        Porto High Style Collection
                    </h2>


                    <Button
                        nativeButton={false}
                        render={<Link href='/shop' />}
                        variant='link'
                        className={`mt-10 h-auto translate-x-12 rounded-none px-0 text-lg font-medium text-[#222529] opacity-0 transition-all delay-[400ms] duration-700 ease-out sm:text-[22px] ${isVisible ? 'translate-x-0 opacity-100' : ''
                            }`}
                    >
                        Shop Fashion
                    </Button>


                </div>

            </div>

            <div className='overflow-hidden bg-[#f3f3f2] py-10 sm:py-13.75'>
                <div className='flex w-max animate-[high-style-marquee_30s_linear_infinite] gap-15 whitespace-nowrap text-[clamp(50px,6vw,100px)] font-normal tracking-[12px] text-transparent [-webkit-text-stroke:1.5px_#dedede]'>

                    <span>
                        HIGH STYLE COLLECTION - HIGH STYLE COLLECTION -
                        HIGH STYLE COLLECTION - HIGH STYLE COLLECTION -
                    </span>

                    <span aria-hidden='true'>
                        HIGH STYLE COLLECTION - HIGH STYLE COLLECTION -
                        HIGH STYLE COLLECTION - HIGH STYLE COLLECTION -
                    </span>

                </div>
            </div>

        </section>
    )

}
