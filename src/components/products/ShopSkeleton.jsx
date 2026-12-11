import { Skeleton } from '@/components/ui/skeleton'

export default function ShopSkeleton({ count = 9 }) {
    return (
        <section className='mx-auto max-w-360 px-4 py-8 sm:px-6 sm:py-10 lg:px-6 lg:py-12'>
            <div className='grid grid-cols-1 gap-8 md:grid-cols-10 lg:gap-8'>

                <aside className='col-span-1 md:col-span-3'>
                    <Skeleton className='h-6 w-40' />

                    <Skeleton className='mt-4 h-11 w-full sm:mt-6 sm:h-12' />

                    <Skeleton className='mt-5 h-5 w-24 sm:mt-7' />

                    <div className='mt-5 flex flex-wrap gap-4 md:flex-col md:gap-5'>
                        {Array.from({ length: 7 }).map((_, index) => (
                            <Skeleton key={index} className='h-4 w-28' />
                        ))}
                    </div>
                </aside>

                <div className='col-span-1 md:col-span-7'>
                    <div className='grid grid-cols-2 gap-3 lg:grid-cols-3'>
                        {Array.from({ length: count }).map((_, index) => (
                            <div key={index} className='product-card p-2 sm:p-4'>
                                <Skeleton className='h-4 w-24' />
                                <Skeleton className='mt-2 h-5 w-32 max-w-full' />
                                <Skeleton className='mt-4 h-36 w-full sm:h-48' />
                                <Skeleton className='mt-4 h-5 w-20' />
                            </div>
                        ))}
                    </div>

                    <div className='mt-8 flex justify-center gap-2 sm:mt-12'>
                        {Array.from({ length: 4 }).map((_, index) => (
                            <Skeleton key={index} className='size-9 sm:size-10' />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}
