'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Search, X, LoaderCircle } from 'lucide-react'
import { getProducts } from '@/lib/api'
import QuickViewModal from '@/components/products/QuickViewModal'

export default function HeaderSearch() {

    const [isOpen, setIsOpen] = useState(false)
    const [query, setQuery] = useState('')
    const [products, setProducts] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [quickViewProduct, setQuickViewProduct] = useState(null)

    useEffect(() => {

        if (!isOpen || products.length > 0) return

        let isActive = true

        async function fetchProducts() {
            setIsLoading(true)

            try {
                const data = await getProducts()

                if (isActive) {
                    setProducts(data)
                }
            } catch (error) {
                console.error('Failed to fetch products:', error)
            } finally {
                if (isActive) {
                    setIsLoading(false)
                }
            }
        }

        fetchProducts()

        return () => {
            isActive = false
        }

    }, [isOpen, products.length])

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(query.trim().toLowerCase())
    ).slice(0, 5)

    useEffect(() => {

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false)
            }
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }

    }, [])

    return (
        <>
            <button
                type='button'
                aria-label='Search products'
                onClick={() => setIsOpen(true)}
                className='transition-colors cursor-pointer hover:text-neutral-500'
            >
                <Search size={21} strokeWidth={1.7} />
            </button>

            {isOpen && (
                <div
                    className='fixed inset-0 z-50 bg-black/50 px-4 py-10'
                    onClick={() => setIsOpen(false)}
                >
                    <div
                        className='mx-auto w-full max-w-3xl bg-white p-6 sm:p-8'
                        onClick={(event) => event.stopPropagation()}
                    >

                        <div className='flex items-center justify-between'>
                            <h2 className='font-heading text-xl font-bold'>
                                Search Products
                            </h2>

                            <button
                                type='button'
                                onClick={() => setIsOpen(false)}
                                aria-label='Close search'
                                className='cursor-pointer'
                            >
                                <X size={23} />
                            </button>
                        </div>

                        <div className='relative mt-7'>
                            <input
                                type='text'
                                autoFocus
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder='Search for products...'
                                className='h-12 w-full border-b border-neutral-300 pr-10 font-body text-sm outline-none transition-colors focus:border-black'
                            />

                            <Search
                                size={19}
                                strokeWidth={1.7}
                                className='absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500'
                            />
                        </div>

                        <div className='mt-6 space-y-4'>

                            {isLoading ? (

                                <div className='flex justify-center py-10'>
                                    <LoaderCircle
                                        size={27}
                                        className='animate-spin'
                                    />
                                </div>

                            ) : query.trim() === '' ? (

                                <p className='py-6 text-center font-body text-sm text-neutral-500'>
                                    Start typing to search products.
                                </p>

                            ) : filteredProducts.length > 0 ? (

                                filteredProducts.map((product) => (
                                    <button
                                        key={product.id}
                                        type='button'
                                        onClick={() => {
                                            setQuickViewProduct(product)
                                            setIsOpen(false)
                                            setQuery('')
                                        }}
                                        className='flex w-full items-center gap-4 border-b border-neutral-100 pb-4 text-left transition-colors hover:bg-neutral-50'
                                    >
                                        <div className='relative size-16 shrink-0 bg-neutral-50'>
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                fill
                                                sizes='64px'
                                                className='object-contain'
                                            />
                                        </div>

                                        <div className='min-w-0 flex-1'>
                                            <p className='font-body text-sm font-medium'>
                                                {product.name}
                                            </p>

                                            <p className='mt-1 font-price text-sm text-neutral-500'>
                                                ${product.price}
                                            </p>
                                        </div>
                                    </button>
                                ))

                            ) : (

                                <p className='py-6 text-center font-body text-sm text-neutral-500'>
                                    No products found.
                                </p>

                            )}

                        </div>

                    </div>
                </div>
            )}

            {quickViewProduct && (
                <QuickViewModal
                    product={quickViewProduct}
                    onClose={() => setQuickViewProduct(null)}
                />
            )}
        </>
    )
}
