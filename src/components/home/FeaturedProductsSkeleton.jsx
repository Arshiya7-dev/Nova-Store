import { Skeleton } from '@/components/ui/skeleton'

export default function FeaturedProductsSkeleton() {

    return (
        <section className='bg-[#F2F2F0] px-6 py-16'>

            <h2 className='font-heading text-center text-xl font-bold'>
                Featured Products
            </h2>

            <div className='mt-8 flex justify-center gap-10'>

                <Skeleton className='h-12 w-48' />
                <Skeleton className='h-12 w-48' />

            </div>

            <div className='mt-10 grid grid-cols-5 gap-3'>

                {Array.from({ length: 10 }).map((_, index) => (
                    <div
                        key={index}
                        className='product-card'
                    >

                        <Skeleton className='h-4 w-24' />

                        <Skeleton className='mt-2 h-5 w-32' />

                        <Skeleton className='mt-4 h-48 w-full' />

                        <Skeleton className='mt-4 h-5 w-20' />

                    </div>
                ))}

            </div>

            <div className='mt-12 flex justify-center'>
                <Skeleton className='h-5 w-28' />
            </div>

        </section>
    )
}
