'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function AuthClient() {
    const [isSignup, setIsSignup] = useState(false)
    const router = useRouter()
    const [signInEmail, setSignInEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const clearMessages = () => {
        setError('')
        setSuccess('')
    }

    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
    }

    const handleSignIn = async (e) => {
        e.preventDefault()

        clearMessages()

        const email = e.target.email.value.trim()
        const password = e.target.password.value

        if (!isValidEmail(email)) {
            setError('Please enter a valid email address.')
            return
        }

        setLoading(true)

        try {
            const supabase = createClient()

            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) {
                throw error
            }

            router.push('/')
            router.refresh()
        } catch (error) {
            setError(error.message || 'Something went wrong.')
        } finally {
            setLoading(false)
        }
    }

    const handleSignUp = async (e) => {
        e.preventDefault()

        clearMessages()

        const form = e.target

        const fullName = form.fullName.value.trim()
        const email = form.email.value.trim()
        const password = form.password.value
        const age = form.age.value
        const phone = form.phone.value.trim()

        if (!isValidEmail(email)) {
            setError('Please enter a valid email address.')
            return
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/

        if (!passwordRegex.test(password)) {
            setError(
                'Password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number.'
            )
            return
        }

        setLoading(true)

        try {
            const supabase = createClient()

            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: fullName,
                        age: age || null,
                        phone: phone || null,
                    },
                },
            })

            if (error) {
                throw error
            }

            setSignInEmail(email)

            setIsSignup(false)

            setSuccess('Account created successfully! Please sign in.')

            form.reset()
        } catch (error) {
            setError(error.message || 'Something went wrong.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page">
            <div className={`auth-card ${isSignup ? 'is-signup' : ''}`}>

                <section
                    className="auth-pane auth-pane--signin"
                    aria-hidden={isSignup}
                >
                    <h1 className="auth-title">Sign in to Nova</h1>

                    <p className="auth-hint">
                        or use your email account
                    </p>

                    <form
                        className="auth-form"
                        onSubmit={handleSignIn}
                    >
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            aria-label="Email"
                            autoComplete="email"
                            value={signInEmail}
                            onChange={(e) => setSignInEmail(e.target.value)}
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            aria-label="Password"
                            autoComplete="current-password"
                            required
                        />

                        <button
                            className="auth-btn"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Please wait...' : 'Sign in'}
                        </button>
                    </form>

                    {error && !isSignup && (
                        <p
                            className="mt-4 max-w-107.5 text-sm text-red-600"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}

                    {success && !isSignup && (
                        <p
                            className="mt-4 max-w-107.5 text-sm text-green-700"
                            role="status"
                        >
                            {success}
                        </p>
                    )}

                    <p className="auth-swap">
                        No account yet?
                        <button
                            type="button"
                            onClick={() => {
                                setIsSignup(true)
                                clearMessages()
                            }}
                        >
                            Sign up
                        </button>
                    </p>
                </section>

                <section
                    className="auth-pane auth-pane--signup"
                    aria-hidden={!isSignup}
                >
                    <h1 className="auth-title">Create Account</h1>

                    <p className="auth-hint">
                        or use email for registration
                    </p>

                    <form
                        className="auth-form"
                        onSubmit={handleSignUp}
                    >
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            aria-label="Full Name"
                            autoComplete="name"
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            aria-label="Email"
                            autoComplete="email"
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            aria-label="Password"
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />

                        <input
                            type="number"
                            name="age"
                            placeholder="Age (Optional)"
                            aria-label="Age"
                            min="1"
                        />

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number (Optional)"
                            aria-label="Phone Number"
                            autoComplete="tel"
                        />

                        <button
                            className="auth-btn"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Please wait...' : 'Sign up'}
                        </button>
                    </form>

                    {error && isSignup && (
                        <p
                            className="mt-3 max-w-107.5 text-center text-sm text-red-600"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}

                    {success && isSignup && (
                        <p
                            className="mt-3 max-w-107.5 text-center text-sm text-green-700"
                            role="status"
                        >
                            {success}
                        </p>
                    )}

                    <p className="auth-swap">
                        Already have an account?
                        <button
                            type="button"
                            onClick={() => {
                                setIsSignup(false)
                                clearMessages()
                            }}
                        >
                            Sign in
                        </button>
                    </p>
                </section>

                <aside className="auth-panel">

                    <div className="auth-circle auth-circle--top" />
                    <div className="auth-circle auth-circle--bottom" />

                    <div className="auth-message auth-message--hello">
                        <h2>Hello Friend!</h2>

                        <p>
                            Enter your personal details and start
                            your journey with us.
                        </p>

                        <button
                            type="button"
                            className="auth-btn"
                            onClick={() => {
                                setIsSignup(true)
                                clearMessages()
                            }}
                        >
                            Sign up
                        </button>
                    </div>

                    <div className="auth-message auth-message--back">
                        <h2>Welcome Back!</h2>

                        <p>
                            To keep connected with us, please login
                            with your personal info.
                        </p>

                        <button
                            type="button"
                            className="auth-btn"
                            onClick={() => {
                                setIsSignup(false)
                                clearMessages()
                            }}
                        >
                            Sign in
                        </button>
                    </div>

                </aside>
            </div>
        </div>
    )
}
