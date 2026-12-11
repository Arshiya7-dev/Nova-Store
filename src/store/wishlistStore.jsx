import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useWishlistStore = create(
    persist(
        (set, get) => ({
            wishlist: [],

            hasHydrated: false,

            toggleWishlist: (product) => {
                const exists = get().wishlist.some(
                    (item) => item.id === product.id
                )

                if (exists) {
                    set((state) => ({
                        wishlist: state.wishlist.filter(
                            (item) => item.id !== product.id
                        ),
                    }))
                } else {
                    set((state) => ({
                        wishlist: [...state.wishlist, product],
                    }))
                }
            },

            removeFromWishlist: (productId) => {
                set((state) => ({
                    wishlist: state.wishlist.filter(
                        (item) => item.id !== productId
                    ),
                }))
            },

            isInWishlist: (productId) => {
                return get().wishlist.some(
                    (item) => item.id === productId
                )
            },

            setHasHydrated: (value) => {
                set({ hasHydrated: value })
            },
        }),
        {
            name: 'nova-wishlist',
            skipHydration: true,

            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true)
            },
        }
    )
)

export default useWishlistStore
