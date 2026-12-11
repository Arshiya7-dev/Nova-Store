'use client'

import { usePathname } from 'next/navigation'
import Footer from '@/components/layout/Footer'

export default function ConditionalFooter() {
    const pathname = usePathname()

    const hiddenPaths = ['/checkout', '/account']

    if (hiddenPaths.includes(pathname)) {
        return null
    }

    return <Footer />
}