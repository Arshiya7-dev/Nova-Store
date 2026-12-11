import WishlistClient from '@/components/products/WishlistClient'

export const metadata = {
    title: 'Wishlist',
    description: 'Your favorite products at Nova Store.'
}

export default function WishlistPage() {
    return (
        <main className='min-h-screen bg-[#F2F2F0]'>
            <WishlistClient />
        </main>
    )
}