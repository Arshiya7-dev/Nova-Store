import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useCartStore = create(
    persist(
        (set, get) => ({
            cartItems: [],

            hasHydrated: false,

            addToCart: (product, quantity = 1) => {
                const exists = get().cartItems.some(
                    (item) => item.id === product.id
                )

                if (exists) {
                    set((state) => ({
                        cartItems: state.cartItems.map((item) =>
                            item.id === product.id
                                ? { ...item, quantity: item.quantity + quantity }
                                : item
                        ),
                    }))
                } else {
                    set((state) => ({
                        cartItems: [
                            ...state.cartItems,
                            { ...product, quantity },
                        ],
                    }))
                }
            },

            removeFromCart: (productId) => {
                set((state) => ({
                    cartItems: state.cartItems.filter(
                        (item) => item.id !== productId
                    ),
                }))
            },

            updateQuantity: (productId, quantity) => {
                if (quantity < 1) return

                set((state) => ({
                    cartItems: state.cartItems.map((item) =>
                        item.id === productId
                            ? { ...item, quantity }
                            : item
                    ),
                }))
            },

            clearCart: () => {
                set({ cartItems: [] })
            },

            setHasHydrated: (value) => {
                set({ hasHydrated: value })
            },
        }),
        {
            name: 'nova-cart',
            skipHydration: true,

            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true)
            },
        }
    )
)

export default useCartStore