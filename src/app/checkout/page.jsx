'use client'

import { useState } from 'react'
import PaymentCard from "@/components/checkout/PaymentCard";
import useCartStore from '@/store/cartStore'

export default function CheckoutPage() {

    const [cardNumber, setCardNumber] = useState('')
    const [cardName, setCardName] = useState('')
    const [expiryMonth, setExpiryMonth] = useState('')
    const [expiryYear, setExpiryYear] = useState('')
    const [cvv, setCvv] = useState('')
    const [isCardFlipped, setIsCardFlipped] = useState(false)
    const [paymentMethod, setPaymentMethod] = useState('visa')
    const cartItems = useCartStore((state) => state.cartItems)
    const hasHydrated = useCartStore((state) => state.hasHydrated)

    const subtotal = cartItems.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    )

    const shipping = 0

    const total = subtotal + shipping

    return (
        <main className="min-h-screen bg-[#f3f2ef] px-4 py-10 sm:px-6 sm:py-14 lg:px-12">
            <div className="mx-auto w-full max-w-7xl">

                <div className="mb-10 text-center">
                    <h1 className="font-heading text-3xl font-semibold text-[#222529] sm:text-4xl">
                        Checkout
                    </h1>

                    <p className="mt-3 font-body text-sm text-[#777777] sm:text-base">
                        Complete your order securely.
                    </p>
                </div>

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">

                    <section className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-8">
                        <h2 className="font-heading text-xl font-semibold text-[#222529]">
                            Payment Details
                        </h2>

                        <div className="mt-8">
                            <PaymentCard
                                cardNumber={cardNumber}
                                cardName={cardName}
                                expiryMonth={expiryMonth}
                                expiryYear={expiryYear}
                                cvv={cvv}
                                isCardFlipped={isCardFlipped}
                                paymentMethod={paymentMethod}
                            />
                        </div>

                        <div className="mt-8 space-y-5">

                            <div>
                                <label className="mb-2 text-center block font-label text-sm font-medium text-[#444]">
                                    Card Number
                                </label>

                                <input
                                    type="text"
                                    inputMode="numeric"
                                    placeholder="0000 0000 0000 0000"
                                    value={cardNumber}
                                    onChange={(e) => {
                                        const value = e.target.value
                                            .replace(/\D/g, '')
                                            .slice(0, 16)

                                        const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ')

                                        setCardNumber(formatted)
                                    }}
                                    className="mx-auto block w-full max-w-90 rounded-md border border-[#e5e5e5] px-3 py-2 font-price text-xs tracking-wider outline-none transition focus:border-[#0a98ae]"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-center font-label text-sm font-medium text-[#444]">
                                Cardholder Name
                            </label>

                            <input
                                type="text"
                                placeholder="YOUR NAME"
                                value={cardName}
                                onChange={(e) => {
                                    setCardName(e.target.value.toUpperCase())
                                }}
                                className="mx-auto block w-full max-w-90 rounded-md border border-[#e5e5e5] px-3 py-2 text-center font-label text-xs tracking-wider outline-none transition focus:border-[#0a98ae]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-center font-label text-sm font-medium text-[#444]">
                                Expiry Date
                            </label>

                            <div className="mx-auto flex max-w-90 gap-3">

                                <input
                                    type="text"
                                    inputMode="numeric"
                                    placeholder="MM"
                                    maxLength={2}
                                    value={expiryMonth}
                                    onChange={(e) => {
                                        const value = e.target.value.replace(/\D/g, '').slice(0, 2)

                                        if (Number(value) > 12) return

                                        setExpiryMonth(value)
                                    }}
                                    className="w-full rounded-md border border-[#e5e5e5] px-3 py-2 text-center font-price text-xs tracking-wider outline-none transition focus:border-[#0a98ae]"
                                />

                                <span className="self-center text-[#999]">/</span>

                                <input
                                    type="text"
                                    inputMode="numeric"
                                    placeholder="YY"
                                    maxLength={2}
                                    value={expiryYear}
                                    onChange={(e) => {
                                        const value = e.target.value.replace(/\D/g, '').slice(0, 2)

                                        setExpiryYear(value)
                                    }}
                                    className="w-full rounded-md border border-[#e5e5e5] px-3 py-2 text-center font-price text-xs tracking-wider outline-none transition focus:border-[#0a98ae]"
                                />

                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-center font-label text-sm font-medium text-[#444]">
                                CVV / CVV2
                            </label>

                            <input
                                type="password"
                                inputMode="numeric"
                                placeholder="123"
                                maxLength={4}
                                value={cvv}
                                onChange={(e) => {
                                    const value = e.target.value.replace(/\D/g, '').slice(0, 4)
                                    setCvv(value)
                                }}
                                onFocus={() => setIsCardFlipped(true)}
                                onBlur={() => setIsCardFlipped(false)}
                                className="mx-auto block w-full max-w-90 rounded-md border border-[#e5e5e5] px-3 py-2 text-center font-price text-xs tracking-wider outline-none transition focus:border-[#0a98ae]"
                            />
                        </div>

                        <div className="pt-3">
                            <p className="mb-3 text-center font-label text-sm font-medium text-[#444]">
                                Payment Method
                            </p>

                            <div className="mx-auto grid max-w-90 grid-cols-4 gap-2">

                                {[
                                    { id: 'visa', label: 'VISA' },
                                    { id: 'mastercard', label: 'Mastercard' },
                                    { id: 'paypal', label: 'PayPal' },
                                    { id: 'stripe', label: 'Stripe' },
                                ].map((method) => (
                                    <button
                                        key={method.id}
                                        type="button"
                                        onClick={() => setPaymentMethod(method.id)}
                                        className={`flex h-11 items-center justify-center rounded-md border text-[10px] font-semibold transition sm:text-xs ${paymentMethod === method.id
                                            ? 'border-[#0a98ae] bg-[#e9fafa] text-[#0a98ae]'
                                            : 'border-[#e5e5e5] bg-white text-[#666] hover:border-[#0a98ae]'
                                            }`}
                                    >
                                        {method.label}
                                    </button>
                                ))}

                            </div>
                        </div>

                        <button
                            type="button"
                            className="mx-auto mt-8 block w-full cursor-pointer max-w-90 bg-[#222529] py-3.5 font-body text-xs font-semibold tracking-widest text-white transition-colors duration-300 hover:bg-[#0a98ae]"
                        >
                            PAY NOW
                        </button>
                    </section>


                    <section className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-8">

                        <h2 className="font-heading text-xl font-semibold text-[#222529]">
                            Order Summary
                        </h2>

                        {!hasHydrated ? (
                            <p className="mt-6 text-center text-sm text-[#888]">
                                Loading your order...
                            </p>
                        ) : cartItems.length === 0 ? (
                            <p className="mt-6 text-center text-sm text-[#888]">
                                Your cart is empty.
                            </p>
                        ) : (
                            <>
                                <div className="mt-7 space-y-5">
                                    {cartItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center gap-4"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name || item.title || 'Product'}
                                                className="size-16 shrink-0 rounded-lg bg-[#f5f5f5] object-cover"
                                            />

                                            <div className="min-w-0 flex-1">
                                                <h3 className="truncate font-label text-sm font-medium text-[#222529]">
                                                    {item.name || item.title}
                                                </h3>

                                                <p className="mt-1 text-xs text-[#888]">
                                                    Qty: {item.quantity}
                                                </p>
                                            </div>

                                            <span className="shrink-0 font-price text-sm font-medium text-[#222529]">
                                                ${(Number(item.price) * item.quantity).toFixed(2)}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-7 space-y-4 border-t border-[#eeeeee] pt-5">

                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#777]">Subtotal</span>
                                        <span className="font-price text-[#222529]">
                                            ${subtotal.toFixed(2)}
                                        </span>
                                    </div>

                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#777]">Shipping</span>
                                        <span className="font-label text-green-600">
                                            Free
                                        </span>
                                    </div>

                                    <div className="flex justify-between border-t border-[#eeeeee] pt-5">
                                        <span className="font-heading font-semibold text-[#222529]">
                                            Total
                                        </span>

                                        <span className="font-price text-lg font-bold text-[#222529]">
                                            ${total.toFixed(2)}
                                        </span>
                                    </div>

                                </div>
                            </>
                        )}

                    </section>

                </div>
            </div>
        </main>
    )
}
