import Image from "next/image";
import Link from "next/link";

export default function SlideTwo({ isActive, parallaxX }) {
    return (
        <section className="relative w-full overflow-hidden lg:min-h-175">
            <Image
                src="/images/slider/slide-2-bg.jpg"
                alt="Summer collection background"
                fill
                className="object-cover"
            />

            <div className="relative z-10 mx-auto grid max-w-360 grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:min-h-175 lg:grid-cols-2 lg:gap-0 lg:px-10 lg:py-0">

                <div className="relative flex h-full items-center justify-center pt-12 sm:pt-24 md:pt-32 lg:pt-0 lg:-translate-x-12 lg:-translate-y-16">
                    <div className="relative flex flex-col items-center lg:top-15">

                        <span className={`font-heading text-[40px] sm:text-[70px] md:text-[90px] lg:text-[120px] leading-[0.95] font-black text-transparent [-webkit-text-stroke:1px_white] lg:[-webkit-text-stroke:2px_white] ${isActive ? "animate-scale-in" : "opacity-0"
                            }`}>
                            Sunglasses
                        </span>

                        <span className={`font-heading text-[40px] sm:text-[70px] md:text-[90px] lg:text-[120px] leading-[0.95] font-black text-white ${isActive ? "animate-scale-in [animation-delay:200ms]" : "opacity-0"
                            }`}>
                            Sunglasses
                        </span>

                        <span className={`font-heading text-[40px] sm:text-[70px] md:text-[90px] lg:text-[120px] leading-[0.95] font-black text-transparent [-webkit-text-stroke:1px_white] lg:[-webkit-text-stroke:2px_white] ${isActive ? "animate-scale-in [animation-delay:400ms]" : "opacity-0"
                            }`}>
                            Sunglasses
                        </span>

                        <div
                            className="absolute z-10 -top-12 left-8 sm:-top-24 sm:left-14 md:-top-30 md:left-18 lg:-top-40 lg:left-25 -translate-x-1/2"
                            style={{ translate: `${parallaxX}px 0` }}                        >
                            <Image
                                src="/images/slider/slide-2-women.png"
                                alt="Woman wearing sunglasses"
                                width={700}
                                height={800}
                                className={`h-auto w-32 sm:w-56 md:w-72 lg:w-100 object-contain ${isActive
                                    ? "animate-scale-in [animation-delay:300ms]"
                                    : "opacity-0"
                                    }`}
                            />
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:pl-35">
                    <h3 className={`font-label mb-3 text-sm sm:text-base sm:pt-20 md:pt-40 lg:mb-5 lg:text-[20px] font-medium uppercase tracking-[2px] lg:tracking-[4px] text-neutral-500 ${isActive ? "animate-slide-right" : "opacity-0"
                        }`}>
                        New Collection
                    </h3>

                    <h2 className={`font-heading max-w-137.5 text-4xl sm:text-5xl md:text-6xl md:pt-8 lg:text-[70px] font-extrabold leading-tight text-neutral-900 ${isActive
                        ? "animate-slide-right [animation-delay:200ms]"
                        : "opacity-0"
                        }`}>
                        Summer Sale Up to 70% OFF
                    </h2>

                    <Link
                        href="/shop"
                        className={`font-body mt-6 lg:mt-9 border-b border-black pb-1 text-lg sm:text-xl lg:text-[25px] font-semibold text-black transition-colors hover:text-neutral-500 ${isActive
                            ? "animate-slide-up [animation-delay:400ms]"
                            : "opacity-0"
                            }`}
                    >
                        Shop Fashion
                    </Link>
                </div>

            </div>
        </section>
    );
}