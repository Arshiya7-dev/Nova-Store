'use client'

import { usePathname } from 'next/navigation'

export default function HeaderVisibility({ children }) {
    const pathname = usePathname()

    const hiddenPaths = ['/account', '/checkout']

    if (hiddenPaths.includes(pathname)) {
        return null
    }

    return children
}