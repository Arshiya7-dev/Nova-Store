import Image from "next/image";
import Link from "next/link";

export default function SlideOne({ isActive, parallaxX }) {
    return (
        <section className="relative min-h-125 w-full overflow-hidden sm:min-h-150 lg:min-h-175">

            <Image
                src="/images/slider/slide-1-bg.jpg"
                alt="Shoes collection background"
                fill
                sizes="100vw"
                className="object-cover"
            />

            <div className="relative z-10 mx-auto grid min-h-125 max-w-360 grid-cols-1 items-center px-12 py-10 sm:min-h-150 sm:px-14 lg:min-h-175 lg:grid-cols-2 lg:px-10 lg:py-0">

                <div className="flex flex-col items-start">

                    <h3
                        className={`font-label mb-3 text-xs font-medium uppercase tracking-[2px] text-neutral-500 sm:mb-5 sm:text-base sm:tracking-[3px] lg:text-[25px] lg:tracking-[4px] ${isActive ? "animate-slide-left" : "opacity-0"
                            }`}
                    >
                        New Collection
                    </h3>

                    <h1
                        className={`font-heading max-w-125 text-3xl font-extrabold leading-tight text-neutral-900 sm:text-5xl lg:text-[70px] ${isActive ? "animate-slide-left [animation-delay:200ms]" : "opacity-0"
                            }`}
                    >
                        Porto Shoes Sale Up to 50% OFF
                    </h1>

                    <Link
                        href="/shop"
                        className={`font-body mt-5 border-b border-black pb-1 text-base font-semibold text-black transition-colors hover:text-neutral-500 sm:mt-7 sm:text-xl lg:mt-9 lg:text-[25px] ${isActive ? "animate-slide-up [animation-delay:400ms]" : "opacity-0"
                            }`}
                    >
                        Shop Fashion
                    </Link>

                </div>

                <div className="mt-8 flex h-full items-center justify-center lg:mt-0">

                    <div className="flex w-full flex-col items-center">

                        <span
                            className={`font-heading text-5xl font-black text-white sm:text-7xl lg:text-[100px] ${isActive ? "animate-slide-up [animation-delay:200ms]" : "opacity-0"
                                }`}
                        >
                            Speed
                        </span>

                        <div
                            className="w-full max-w-100 lg:max-w-none"
                            style={{
                                transform: `translateX(-${parallaxX}px)`,
                            }}
                        >
                            <Image
                                src="/images/slider/slide-1-shoes.png"
                                alt="Porto Speed Sneakers"
                                width={650}
                                height={420}
                                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 650px"
                                className={`h-auto w-full object-contain lg:w-auto ${isActive
                                        ? "animate-scale-in [animation-delay:400ms]"
                                        : "opacity-0"
                                    }`}
                            />
                        </div>

                        <div
                            className={`mt-2 w-full pr-1 text-center lg:text-right ${isActive ? "animate-slide-up [animation-delay:600ms]" : "opacity-0"
                                }`}
                        >
                            <h2 className="font-body text-base font-semibold text-neutral-900 sm:text-xl lg:text-[30px]">
                                Porto Speed Sneakers
                            </h2>

                            <div className="font-price mt-2 flex items-center justify-center gap-2 lg:justify-end lg:gap-3">
                                <span className="text-lg text-neutral-400 line-through sm:text-2xl lg:text-[30px]">
                                    $59.00
                                </span>

                                <span className="text-2xl font-bold text-neutral-900 sm:text-3xl lg:text-[40px]">
                                    $49.00
                                </span>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
