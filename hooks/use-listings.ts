"use client"

import { useState, useEffect } from "react"
import { getListings, createListing, updateListing, deleteListing, getUserNFTs } from "@/lib/actions/listings"
import type { Listing, NFT } from "@/lib/types"
import { useWallet } from "@/lib/wallet-context"

export function useListings() {
  const { address } = useWallet()
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchListings = async () => {
    if (!address) {
      setListings([])
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const data = await getListings(address)
      setListings(data)
      setError(null)
    } catch (err) {
      setError("Failed to fetch listings")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchListings()
  }, [address])

  const create = async (data: { nftId: string; price: string; duration: number; description?: string }) => {
    if (!address) {
      throw new Error("Wallet not connected")
    }

    const result = await createListing({ ...data, walletAddress: address })
    if (result.success && result.listing) {
      setListings((prev) => [...prev, result.listing!])
      return result.listing
    } else {
      throw new Error(result.error || "Failed to create listing")
    }
  }

  const update = async (
    listingId: string,
    data: { price?: string; duration?: number; description?: string; status?: "active" | "inactive" },
  ) => {
    const result = await updateListing(listingId, data)
    if (result.success && result.listing) {
      setListings((prev) => prev.map((l) => (l.id === listingId ? result.listing! : l)))
      return result.listing
    } else {
      throw new Error(result.error || "Failed to update listing")
    }
  }

  const remove = async (listingId: string) => {
    const result = await deleteListing(listingId)
    if (result.success) {
      setListings((prev) => prev.filter((l) => l.id !== listingId))
    } else {
      throw new Error(result.error || "Failed to delete listing")
    }
  }

  return {
    listings,
    loading,
    error,
    create,
    update,
    remove,
    refresh: fetchListings,
  }
}

export function useUserNFTs() {
  const { address } = useWallet()
  const [nfts, setNfts] = useState<NFT[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchNFTs = async () => {
      if (!address) {
        setNfts([])
        return
      }

      try {
        setLoading(true)
        const data = await getUserNFTs(address)
        setNfts(data)
      } catch (err) {
        console.error("Failed to fetch NFTs:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchNFTs()
  }, [address])

  return { nfts, loading }
}
