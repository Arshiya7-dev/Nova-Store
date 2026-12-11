'use client'
import useWishlistStore from '@/store/wishlistStore'
import React, { useEffect } from 'react'

export default function WishlistHydration() {

    useEffect(()=>{
        useWishlistStore.persist.rehydrate()
    }, [])

  return null 
}
