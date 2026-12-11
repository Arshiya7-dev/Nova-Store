import AuthClient from '@/components/auth/AuthClient'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export const metadata = {
    title: 'My Account | Nova Store',
    description: 'Sign in or create your Nova Store account.',
}

export default async function AccountPage() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (user) {
        redirect('/')
    }

    return (
        <main className="min-h-screen">
            <AuthClient />
        </main>
    )
}
