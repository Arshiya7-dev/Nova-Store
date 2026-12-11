export default function PaymentCard({ cardNumber, cardName, expiryMonth, expiryYear, cvv, isCardFlipped, paymentMethod }) {
    return (
        <div className="mx-auto w-full max-w-105 perspective-distant">

            <div
                className={`relative aspect-[1.586/1] w-full transition-transform duration-700 transform-3d ${isCardFlipped
                    ? 'transform-[rotateY(180deg)]'
                    : 'transform-[rotateY(0deg)]'
                    }`}
            >

                <div className="absolute inset-0 overflow-hidden rounded-2xl bg-linear-to-br from-[#14c8bd] via-[#0a98ae] to-[#0b5fa8] p-5 text-white shadow-xl backface-hidden sm:p-7">

                    <div className="flex items-start justify-between">
                        <span className="font-heading text-lg font-semibold tracking-wider">
                            NOVA
                        </span>

                        <i className="ri-wifi-line rotate-90 text-2xl" />
                    </div>

                    <div className="mt-7 sm:mt-9">
                        <div className="h-8 w-11 rounded-md border border-white/50 bg-linear-to-br from-[#e8d9a8] to-[#a99b6d] shadow-inner sm:h-10 sm:w-14" />
                    </div>

                    <div className="mt-5 font-price text-lg tracking-[0.16em] sm:mt-6 sm:text-2xl sm:tracking-[0.2em]">
                        {cardNumber || '0000 0000 0000 0000'}
                    </div>

                    <div className="mt-5 flex items-end justify-between sm:mt-6">
                        <div className="min-w-0">
                            <p className="text-[8px] uppercase tracking-[0.2em] text-white/70 sm:text-[10px]">
                                Card Holder
                            </p>

                            <p className="mt-1 truncate font-label text-xs font-medium uppercase tracking-wider sm:text-sm">
                                {cardName || 'YOUR NAME'}
                            </p>
                        </div>

                        <div>
                            <p className="text-[8px] uppercase tracking-[0.2em] text-white/70 sm:text-[10px]">
                                Expires
                            </p>

                            <p className="mt-1 font-price text-xs tracking-wider sm:text-sm">
                                {expiryMonth || 'MM'}/{expiryYear || 'YY'}
                            </p>
                        </div>

                        {paymentMethod === 'stripe' ? (
                            <span className="font-heading text-2xl font-bold tracking-tight italic">
                                stripe
                            </span>
                        ) : (
                            <i
                                className={`ri-${paymentMethod}-line text-3xl sm:text-4xl`}
                                title={paymentMethod.toUpperCase()}
                            />
                        )}
                    </div>
                </div>

                <div className="absolute inset-0 overflow-hidden rounded-2xl bg-linear-to-br from-[#0a98ae] to-[#0b5fa8] text-white shadow-xl backface-hidden transform-[rotateY(180deg)]">

                    <div className="mt-7 h-12 w-full bg-[#222529] sm:mt-9 sm:h-14" />

                    <div className="mx-5 mt-5 sm:mx-7 sm:mt-6">
                        <p className="mb-2 text-right text-[9px] uppercase tracking-widest text-white/70">
                            CVV / CVV2
                        </p>

                        <div className="flex h-9 items-center justify-end rounded bg-white px-4 sm:h-11">
                            <span className="font-price text-sm font-semibold tracking-[0.3em] text-[#222529]">
                                {cvv || '•••'}
                            </span>
                        </div>
                    </div>

                    <p className="absolute bottom-4 left-5 right-5 text-center text-[8px] text-white/70 sm:bottom-5 sm:text-[10px]">
                        This card is a visual preview only.
                    </p>

                </div>

            </div>
        </div>
    )
}
