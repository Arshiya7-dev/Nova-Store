import Link from 'next/link'
import InstagramGallery from '@/components/layout/InstagramGallery'

const socialLinks = [
    {
        name: 'Instagram',
        href: 'https://www.instagram.com/arshiya_dev',
        icon: 'ri-instagram-line',
        hoverColor: 'hover:bg-[#E4405F]',
    },
    {
        name: 'LinkedIn',
        href: 'https://www.linkedin.com/in/arshiya-hasani/',
        icon: 'ri-linkedin-fill',
        hoverColor: 'hover:bg-[#0A66C2]',
    },
    {
        name: 'GitHub',
        href: 'https://github.com/Arshiya7-dev',
        icon: 'ri-github-fill',
        hoverColor: 'hover:bg-[#2DA44E]',
    },
]

const quickLinks = [
    { title: 'Home', href: '/' },
    { title: 'Shop All', href: '/shop' },
    { title: 'New Arrivals', href: '/shop?category=new' },
    { title: 'Best Sellers', href: '/shop?category=bestsellers' },
    { title: 'Wishlist', href: '/wishlist' },
    { title: 'Shopping Cart', href: '/cart' },
]

const customerServices = [
    { title: 'Contact' },
    { title: 'FAQ' },
    { title: 'Shipping & Returns' },
    { title: 'Privacy Policy' },
    { title: 'Terms & Conditions' },
]

const paymentMethods = [
    {
        name: 'Visa',
        icon: 'ri-visa-line',
        hover: 'hover:bg-[#1A1F71] hover:border-[#1A1F71]',
    },
    {
        name: 'Mastercard',
        icon: 'ri-mastercard-line',
        hover: 'hover:bg-[#EB001B] hover:border-[#EB001B]',
    },
    {
        name: 'PayPal',
        icon: 'ri-paypal-line',
        hover: 'hover:bg-[#003087] hover:border-[#003087]',
    },
    {
        name: 'Stripe',
        hover: 'hover:bg-[#635BFF] hover:border-[#635BFF]',
    },
]

export default function Footer() {
    return (
        <footer className='bg-[#f3f2ef] px-4 pt-16 text-[#222529] sm:px-8 sm:pt-20 lg:px-12 lg:pt-24'>

            <div className='mx-auto grid max-w-360 grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4 lg:gap-8'>

                <div className='min-w-0'>
                    <h3 className='mb-6 text-lg font-semibold sm:mb-8 sm:text-xl'>
                        Our Stores
                    </h3>

                    <div className='mt-5'>
                        <p className='mb-2 text-xs uppercase tracking-wide sm:text-sm'>
                            Address
                        </p>
                        <p className='text-sm font-semibold sm:text-base'>
                            123 Street Name, City, US
                        </p>
                    </div>

                    <div className='mt-5'>
                        <p className='mb-2 text-xs uppercase tracking-wide sm:text-sm'>
                            Phone
                        </p>
                        <p className='text-sm font-semibold sm:text-base'>
                            Toll Free (123) 456-7890
                        </p>
                    </div>

                    <div className='mt-5'>
                        <p className='mb-2 text-xs uppercase tracking-wide sm:text-sm'>
                            Email
                        </p>
                        <a
                            href='mailto:arshiya.hasanii1386@gmail.com'
                            className='break-all text-sm font-semibold transition-colors hover:text-[#777777] sm:text-base'
                        >
                            arshiya.hasanii1386@gmail.com
                        </a>
                    </div>

                    <div className='mt-6 flex flex-wrap items-center gap-3'>
                        {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label={social.name}
                                className={`flex size-11 items-center justify-center rounded-full bg-[#222529] text-white transition-all duration-300 hover:-translate-y-1 ${social.hoverColor}`}
                            >
                                <i className={`${social.icon} text-lg`} />
                            </a>
                        ))}
                    </div>
                </div>

                <div className='min-w-0'>
                    <h3 className='mb-6 text-lg font-semibold sm:mb-8 sm:text-xl'>
                        Quick Links
                    </h3>

                    <ul className='flex flex-col items-start gap-4'>
                        {quickLinks.map((item) => (
                            <li key={item.title}>
                                <Link
                                    href={item.href}
                                    className='text-sm text-[#777777] transition-colors duration-300 hover:text-[#222529]'
                                >
                                    {item.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className='min-w-0'>
                    <h3 className='mb-6 text-lg font-semibold sm:mb-8 sm:text-xl'>
                        Customer Services
                    </h3>

                    <ul className='flex flex-col items-start gap-4'>
                        {customerServices.map((item) => (
                            <li key={item.title}>
                                <button
                                    type='button'
                                    className='text-left text-sm text-[#777777] transition-colors duration-300 hover:text-[#222529]'
                                >
                                    {item.title}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className='min-w-0'>
                    <InstagramGallery />
                </div>

            </div>

            <div className='mx-auto mt-12 max-w-360 border-t border-[#222529] py-7 sm:mt-16 sm:py-8'>
                <div className='flex flex-col justify-between gap-7 lg:flex-row lg:items-center lg:gap-10'>

                    <div className='max-w-xl'>
                        <h3 className='mb-3 text-base font-semibold sm:text-lg'>
                            About Developer
                        </h3>

                        <p className='text-xs leading-6 text-[#777777] sm:text-sm sm:leading-7'>
                            Nova Store is a fashion e-commerce project designed and developed by Arshiya Hasani.
                        </p>
                    </div>

                    <div className='flex flex-wrap items-center gap-2 sm:gap-3'>
                        {paymentMethods.map((method) => (
                            <Link
                                key={method.name}
                                href='/checkout'
                                aria-label={`Pay with ${method.name}`}
                                className={`flex h-10 min-w-14 items-center justify-center rounded-md border border-[#dedbd5] bg-white px-2.5 text-[#222529] transition-all duration-300 hover:-translate-y-1 hover:text-white sm:h-11 sm:min-w-16 sm:px-3 ${method.hover}`}
                            >
                                {method.icon ? (
                                    <i className={`${method.icon} text-2xl sm:text-3xl`} />
                                ) : (
                                    <span className='text-base font-bold sm:text-lg'>
                                        Stripe
                                    </span>
                                )}
                            </Link>
                        ))}
                    </div>

                </div>
            </div>

        </footer>
    )
}
