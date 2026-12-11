'use client'

export default function BackToTopButton() {
    return (
        <button
            type='button'
            onClick={() => window.scrollTo({
                top: 0,
                behavior: 'smooth',
            })}
            aria-label='Back to top'
            className='fixed bottom-6 right-6 z-50 flex size-12 items-center justify-center rounded-full bg-[#222529] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#444444]'
        >
            <i className='ri-arrow-up-line text-xl' />
        </button>
    )
}