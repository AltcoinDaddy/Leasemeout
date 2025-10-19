"use client"

import { useState, useEffect } from "react"
import { getEarningsData, withdrawEarnings, exportEarningsReport } from "@/lib/actions/earnings"
import type { EarningsData } from "@/lib/types"
import { useWallet } from "@/lib/wallet-context"

export function useEarnings() {
  const { address } = useWallet()
  const [data, setData] = useState<EarningsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchEarnings = async () => {
    if (!address) {
      setData(null)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const earningsData = await getEarningsData(address)
      setData(earningsData)
      setError(null)
    } catch (err) {
      setError("Failed to fetch earnings data")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEarnings()
  }, [address])

  const withdraw = async (amount: number) => {
    if (!address) {
      throw new Error("Wallet not connected")
    }

    const result = await withdrawEarnings(address, amount)
    if (result.success) {
      await fetchEarnings()
    } else {
      throw new Error(result.error || "Failed to withdraw earnings")
    }
  }

  const exportReport = async () => {
    if (!address) {
      throw new Error("Wallet not connected")
    }

    const result = await exportEarningsReport(address)
    if (!result.success) {
      throw new Error(result.error || "Failed to export report")
    }
  }

  return {
    data,
    loading,
    error,
    withdraw,
    exportReport,
    refresh: fetchEarnings,
  }
}
