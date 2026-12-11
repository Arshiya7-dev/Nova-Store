import Link from 'next/link'

const trendingItems = [
    {
        title: 'Shoulder Bags',
        term: 'shoulder bags',
    },
    {
        title: 'Blazer',
        term: 'blazer',
    },
    {
        title: 'Oversized',
        term: 'oversized',
    },
    {
        title: 'Jacket',
        term: 'jacket',
    },
    {
        title: 'Shirt',
        term: 'shirt',
    },
    {
        title: 'Cotton',
        term: 'cotton',
    },
    {
        title: 'Jeans',
        term: 'jeans',
    },
    {
        title: 'Long Sleeve',
        term: 'long sleeve',
    },
]

export default function TrendingNowSection() {

    return (
        <section className='overflow-hidden bg-[#222529] px-5 py-16 text-white sm:px-8 lg:px-10'>

            <div className='mb-10 overflow-hidden'>
                <div className='flex w-max animate-[trending-marquee_30s_linear_infinite] whitespace-nowrap text-[clamp(55px,7vw,110px)] font-medium tracking-[12px] text-transparent [-webkit-text-stroke:1.5px_#414448]'>

                    <span>
                        TRENDING NOW - TRENDING NOW - TRENDING NOW -
                    </span>

                    <span aria-hidden='true'>
                        TRENDING NOW - TRENDING NOW - TRENDING NOW -
                    </span>

                </div>
            </div>

            <div className='grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3'>

                {trendingItems.map((item) => (
                    <Link
                        key={item.term}
                        href={`/shop?term=${encodeURIComponent(item.term)}`}
                        className='border-b border-[#484b4e] py-4 text-2xl font-semibold tracking-tight transition-colors duration-300 hover:text-gray-400 sm:text-3xl'
                    >
                        {item.title}
                    </Link>
                ))}

            </div>

        </section>
    )
}
