import {
    Truck,
    RefreshCcw,
    Headset,
    ShieldCheck,
} from 'lucide-react'

const benefits = [
    {
        icon: Truck,
        title: 'Free Shipping & Returns',
        description: 'Free shipping on all orders over $99.',
    },
    {
        icon: RefreshCcw,
        title: 'Money Back Guarantee',
        description: '100% money back guarantee',
    },
    {
        icon: Headset,
        title: 'Online Support 24/7',
        description: 'Lorem ipsum dolor sit amet.',
    },
    {
        icon: ShieldCheck,
        title: 'Secure Payment',
        description: 'Lorem ipsum dolor sit amet.',
    },
]

export default function StoreBenefits() {
    return (
        <section className='bg-white px-5 py-12 sm:px-8 lg:px-12'>
            <div className='grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4'>
                {benefits.map((benefit) => {
                    const Icon = benefit.icon

                    return (
                        <div key={benefit.title} className='flex items-center gap-4'>
                            <div className='shrink-0 text-[#777777] transition-transform duration-300 hover:scale-125'>
                                <Icon size={38} strokeWidth={1.5} />
                            </div>

                            <div>
                                <h3 className='text-base font-semibold text-[#222529]'>
                                    {benefit.title}
                                </h3>

                                <p className='mt-1 text-sm text-[#777777]'>
                                    {benefit.description}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
