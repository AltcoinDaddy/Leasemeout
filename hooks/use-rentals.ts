"use client"

import { useState, useEffect } from "react"
import { getRentals, createRental, extendRental } from "@/lib/actions/rentals"
import type { Rental } from "@/lib/types"
import { useWallet } from "@/lib/wallet-context"

export function useRentals() {
  const { address } = useWallet()
  const [rentals, setRentals] = useState<Rental[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchRentals = async () => {
    if (!address) {
      setRentals([])
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const data = await getRentals(address)
      setRentals(data)
      setError(null)
    } catch (err) {
      setError("Failed to fetch rentals")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRentals()
  }, [address])

  const rent = async (listingId: string, duration: number) => {
    if (!address) {
      throw new Error("Wallet not connected")
    }

    const result = await createRental({ listingId, walletAddress: address, duration })
    if (result.success && result.rental) {
      setRentals((prev) => [...prev, result.rental!])
      return result.rental
    } else {
      throw new Error(result.error || "Failed to create rental")
    }
  }

  const extend = async (rentalId: string, additionalDays: number) => {
    const result = await extendRental(rentalId, additionalDays)
    if (result.success && result.rental) {
      setRentals((prev) => prev.map((r) => (r.id === rentalId ? result.rental! : r)))
      return result.rental
    } else {
      throw new Error(result.error || "Failed to extend rental")
    }
  }

  const activeRentals = rentals.filter((r) => {
    const endDate = new Date(r.endDate)
    return endDate > new Date() && r.status === "active"
  })

  const expiredRentals = rentals.filter((r) => {
    const endDate = new Date(r.endDate)
    return endDate <= new Date() || r.status === "completed" || r.status === "expired"
  })

  return {
    rentals,
    activeRentals,
    expiredRentals,
    loading,
    error,
    rent,
    extend,
    refresh: fetchRentals,
  }
}
