"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface WalletContextType {
  address: string | null
  isConnected: boolean
  connect: () => Promise<void>
  disconnect: () => void
  balance: string
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null)
  const [balance, setBalance] = useState("0.00")

  const isConnected = !!address

  const connect = async () => {
    try {
      // Simulate Dapper Wallet connection
      // In production, this would use the actual Dapper SDK
      const mockAddress = `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`
      setAddress(mockAddress)
      setBalance("125.50")
      localStorage.setItem("wallet_address", mockAddress)
    } catch (error) {
      console.error("Failed to connect wallet:", error)
    }
  }

  const disconnect = () => {
    setAddress(null)
    setBalance("0.00")
    localStorage.removeItem("wallet_address")
  }

  useEffect(() => {
    // Check for existing connection
    const savedAddress = localStorage.getItem("wallet_address")
    if (savedAddress) {
      setAddress(savedAddress)
      setBalance("125.50")
    }
  }, [])

  return (
    <WalletContext.Provider value={{ address, isConnected, connect, disconnect, balance }}>
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider")
  }
  return context
}
