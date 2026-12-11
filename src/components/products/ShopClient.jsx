'use client'

import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search } from 'lucide-react'
import ProductCard from '@/components/products/ProductCard'
import CartToast from '@/components/cart/CartToast'
import QuickViewModal from '@/components/products/QuickViewModal'

const PRODUCTS_PER_PAGE = 9

export default function ShopClient({ products }) {

    const searchParams = useSearchParams()

    const [headerFilter, setHeaderFilter] = useState('')
    const [termFilter, setTermFilter] = useState('')

    useEffect(() => {
        const category = searchParams.get('category')

        const validFilters = [
            'new',
            'clothing',
            'accessories',
            'sale',
        ]

        setHeaderFilter(
            validFilters.includes(category) ? category : ''
        )

        const term = searchParams.get('term') || ''

        setTermFilter(term.trim().toLowerCase())
        setCurrentPage(1)
    }, [searchParams])

    const [searchQuery, setSearchQuery] = useState('')
    const [activeCategory, setActiveCategory] = useState('All Products')
    const [currentPage, setCurrentPage] = useState(1)

    const [toastProduct, setToastProduct] = useState(null)
    const [quickViewProduct, setQuickViewProduct] = useState(null)

    const categories = useMemo(() => {
        return [
            'All Products',
            ...new Set(products.map((product) => product.category).filter(Boolean))
        ]
    }, [products])


    const filteredProducts = useMemo(() => {

        return products.filter((product) => {

            const productCategories = (product.category || '')
                .split(',')
                .map((category) => category.trim().toLowerCase())

            const matchesSidebarCategory =
                activeCategory === 'All Products' ||
                productCategories.includes(activeCategory.toLowerCase())

            const matchesSearch =
                product.name.toLowerCase().includes(
                    searchQuery.trim().toLowerCase()
                )

            let matchesHeaderFilter = true

            if (headerFilter === 'new') {
                matchesHeaderFilter =
                    product.collection === 'new-arrivals'
            }

            if (headerFilter === 'clothing') {
                matchesHeaderFilter = productCategories.some((category) =>
                    ['jacket', 'jeans', 'shirt', 'cotton', 'oversized', 'long sleeve']
                        .includes(category)
                )
            }

            if (headerFilter === 'accessories') {
                matchesHeaderFilter = productCategories.some((category) =>
                    ['glasses', 'belt', 'shoulder bags']
                        .includes(category)
                )
            }

            if (headerFilter === 'sale') {
                matchesHeaderFilter =
                    Number(product.oldPrice) > Number(product.price)
            }

            const matchesTerm =
                !termFilter || productCategories.includes(termFilter)

            return (
                matchesSidebarCategory &&
                matchesSearch &&
                matchesHeaderFilter &&
                matchesTerm
            )

        })

    }, [products, activeCategory, searchQuery, headerFilter, termFilter])


    const isFiltered =
        activeCategory !== 'All Products' ||
        searchQuery.trim() !== '' ||
        headerFilter !== '' ||
        termFilter !== ''

    const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE)

    const displayedProducts = useMemo(() => {

        if (isFiltered) return filteredProducts

        const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE

        return filteredProducts.slice(
            startIndex,
            startIndex + PRODUCTS_PER_PAGE
        )

    }, [filteredProducts, currentPage, isFiltered])

    const handleSearch = (value) => {
        setSearchQuery(value)
        setCurrentPage(1)
    }

    const handleCategoryChange = (category) => {
        setActiveCategory(category)
        setCurrentPage(1)
    }

    const handlePageChange = (page) => {
        setCurrentPage(page)
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        })
    }

    return (
        <>
            <section className='mx-auto max-w-360 px-4 py-8 sm:px-6 sm:py-10 lg:px-6 lg:py-12'>

                <div className='grid grid-cols-1 gap-8 md:grid-cols-10 lg:gap-8'>

                    <aside className='col-span-1 md:col-span-3'>

                        <h2 className='font-heading text-base font-bold sm:text-lg'>
                            Product categories
                        </h2>

                        <div className='relative mt-4 sm:mt-6'>

                            <input
                                type='text'
                                value={searchQuery}
                                onChange={(event) => handleSearch(event.target.value)}
                                placeholder='Search for Product categories...'
                                className='h-11 w-full rounded-md border border-neutral-300 bg-white py-3 pl-4 pr-11 font-body text-xs outline-none transition-colors placeholder:text-neutral-400 focus:border-black sm:h-12 sm:text-sm'
                            />

                            <Search
                                size={19}
                                strokeWidth={1.7}
                                className='absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500'
                            />

                        </div>

                        <div className='mt-5 sm:mt-7'>

                            <h3 className='font-body mb-3 text-sm font-semibold sm:mb-4'>
                                Categories
                            </h3>

                            <ul className='flex flex-wrap gap-x-4 gap-y-3 md:flex-col md:gap-4'>

                                {categories.map((category) => (
                                    <li key={category}>

                                        <button
                                            type='button'
                                            onClick={() => handleCategoryChange(category)}
                                            className={`font-body text-xs transition-colors hover:text-black sm:text-sm ${activeCategory === category
                                                ? 'font-semibold text-black'
                                                : 'text-neutral-500'
                                                }`}
                                        >
                                            {category}
                                        </button>

                                    </li>
                                ))}

                            </ul>

                        </div>

                    </aside>

                    <div className='col-span-1 md:col-span-7'>

                        <div className='grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3'>

                            {displayedProducts.map((product) => (

                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onQuickView={setQuickViewProduct}
                                    onCartAdded={setToastProduct}
                                />

                            ))}

                        </div>

                        {displayedProducts.length === 0 && (

                            <div className='flex min-h-60 items-center justify-center'>
                                <p className='font-body text-sm text-neutral-500'>
                                    No products found.
                                </p>
                            </div>

                        )}

                        {!isFiltered && (

                            <div className='mt-8 flex flex-wrap justify-center gap-2 sm:mt-12'>

                                {Array.from(
                                    { length: totalPages },
                                    (_, index) => index + 1
                                ).map((page) => (

                                    <button
                                        key={page}
                                        type='button'
                                        onClick={() => handlePageChange(page)}
                                        className={`flex size-9 items-center justify-center border text-xs transition-colors sm:size-10 sm:text-sm ${currentPage === page
                                            ? 'border-black bg-black text-white'
                                            : 'border-neutral-300 bg-white text-black hover:border-black'
                                            }`}
                                    >
                                        {page}
                                    </button>

                                ))}

                            </div>

                        )}

                    </div>

                </div>

            </section>

            {toastProduct && (
                <CartToast
                    key={toastProduct.toastId}
                    product={toastProduct}
                    onClose={() => setToastProduct(null)}
                />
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
