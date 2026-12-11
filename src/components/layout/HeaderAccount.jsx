'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { UserRound } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export default function HeaderAccount() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        const supabase = createClient()

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null)
            setLoading(false)
        })

        supabase.auth.getUser().then(({ data, error }) => {
            if (!error) {
                setUser(data.user)
            }

            setLoading(false)
        })

        return () => {
            subscription.unsubscribe()
        }
    }, [])

    const handleLogout = async () => {
        setLoading(true)

        const supabase = createClient()

        const { error } = await supabase.auth.signOut()

        if (error) {
            setLoading(false)
            return
        }

        setUser(null)
        router.push('/account')
        router.refresh()
    }

    if (loading) {
        return (
            <div className="hidden size-6 sm:block" aria-hidden="true" />
        )
    }

    return (
        <div className="flex items-center gap-4">
            <Link
                href="/account"
                aria-label="Account"
                className="hidden transition-colors hover:text-neutral-500 sm:block"
            >
                <UserRound size={21} strokeWidth={1.7} />
            </Link>

            {user && (
                <button
                    type="button"
                    onClick={handleLogout}
                    className="whitespace-nowrap font-body text-xs text-red-600 cursor-pointer font-semibold transition-colors hover:text-neutral-500"
                    disabled={loading}
                >
                    Log out
                </button>
            )}
        </div>
    )
}
