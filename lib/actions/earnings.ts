"use server"

import { revalidatePath } from "next/cache"
import type { EarningsData, Transaction } from "@/lib/types"

// Mock transactions data
const mockTransactions: Transaction[] = [
  {
    id: "tx-1",
    listingId: "1",
    nftName: "Crypto Punk #4321",
    nftImage: "/crypto-punk-nft.jpg",
    renter: "0xabcd...1234",
    amount: "15.00",
    date: "2025-01-15",
    status: "completed",
  },
  {
    id: "tx-2",
    listingId: "2",
    nftName: "Moonbird #8765",
    nftImage: "/moonbird-nft.jpg",
    renter: "0xefgh...5678",
    amount: "8.50",
    date: "2025-01-14",
    status: "completed",
  },
  {
    id: "tx-3",
    listingId: "3",
    nftName: "Mutant Ape #2468",
    nftImage: "/mutant-ape-nft.jpg",
    renter: "0xijkl...9012",
    amount: "10.00",
    date: "2025-01-12",
    status: "completed",
  },
  {
    id: "tx-4",
    listingId: "1",
    nftName: "Crypto Punk #4321",
    nftImage: "/crypto-punk-nft.jpg",
    renter: "0xmnop...3456",
    amount: "15.00",
    date: "2025-01-10",
    status: "pending",
  },
  {
    id: "tx-5",
    listingId: "2",
    nftName: "Moonbird #8765",
    nftImage: "/moonbird-nft.jpg",
    renter: "0xqrst...7890",
    amount: "8.50",
    date: "2024-12-28",
    status: "completed",
  },
]

export async function getEarningsData(walletAddress: string): Promise<EarningsData> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const completedTransactions = mockTransactions.filter((t) => t.status === "completed")
  const pendingTransactions = mockTransactions.filter((t) => t.status === "pending")

  const totalEarnings = completedTransactions.reduce((sum, t) => sum + Number.parseFloat(t.amount), 0)

  const thisMonthTransactions = completedTransactions.filter((t) => {
    const txDate = new Date(t.date)
    const now = new Date()
    return txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear()
  })
  const thisMonth = thisMonthTransactions.reduce((sum, t) => sum + Number.parseFloat(t.amount), 0)

  const pending = pendingTransactions.reduce((sum, t) => sum + Number.parseFloat(t.amount), 0)

  // Generate monthly data for chart
  const monthlyData = [
    { month: "Jan", earnings: 45 },
    { month: "Feb", earnings: 78 },
    { month: "Mar", earnings: 92 },
    { month: "Apr", earnings: 67 },
    { month: "May", earnings: 105 },
    { month: "Jun", earnings: 134 },
  ]

  return {
    totalEarnings,
    thisMonth,
    pending,
    totalRentals: mockTransactions.length,
    transactions: mockTransactions,
    monthlyData,
  }
}

export async function withdrawEarnings(
  walletAddress: string,
  amount: number,
): Promise<{ success: boolean; error?: string }> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Simulate withdrawal process
    // In production, this would interact with smart contracts
    console.log(`[v0] Withdrawing $${amount} to ${walletAddress}`)

    revalidatePath("/earnings")
    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to process withdrawal" }
  }
}

export async function exportEarningsReport(walletAddress: string): Promise<{ success: boolean; error?: string }> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Simulate report generation
    console.log(`[v0] Generating earnings report for ${walletAddress}`)

    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to generate report" }
  }
}
