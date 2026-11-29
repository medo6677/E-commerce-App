"use client"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { WishlistPageHeader } from "./wishlist-page-header"
import { WishlistItemsTable } from "./wishlist-items-table"
import { WishlistSkeleton } from "./wishlist-skeleton"
import { WishlistEmpty } from "./wishlist-empty"

import { GetLoggedUserWishlist } from "@/app/actions/wishlist.actions"
import { useEffect, useState } from "react"
import { WishlistI } from "@/types/wishlist/wishlist.type"

export function WishlistPageContent() {
  // Wishlist data and loading state
  const [userWishlist, setUserWishlist] = useState<WishlistI | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Refresh saved products
  async function getUserWishList() {
    try {
      const response: WishlistI = await GetLoggedUserWishlist()
      setUserWishlist(response)
      console.log(response, "all")
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getUserWishList()
  }, [])

  const products = userWishlist?.data ?? []

  // Render wishlist states
  return (
    <div className="space-y-5">
      <WishlistPageHeader itemCount={products.length} />

      {isLoading ? (
        <WishlistSkeleton />
      ) : products.length === 0 ? (
        <WishlistEmpty />
      ) : (
        <>
          <WishlistItemsTable
            getUserWishList={getUserWishList}
            products={products}
          />
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" />
            Continue Shopping
          </Link>
        </>
      )}
    </div>
  )
}
