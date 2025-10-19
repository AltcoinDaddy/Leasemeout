"use server"

import { revalidatePath } from "next/cache"
import type { Listing, NFT } from "@/lib/types"

// Mock data store (in production, this would be a database)
const mockListings: Listing[] = [
  {
    id: "1",
    nftId: "nft-1",
    nft: {
      id: "nft-1",
      name: "Crypto Punk #4321",
      collection: "CryptoPunks",
      image: "/crypto-punk-nft.jpg",
      tokenId: "4321",
      contractAddress: "0x...",
      owner: "0x123",
    },
    price: "15.00",
    duration: 7,
    status: "active",
    rentals: 3,
    earnings: "45.00",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    nftId: "nft-2",
    nft: {
      id: "nft-2",
      name: "Moonbird #8765",
      collection: "Moonbirds",
      image: "/moonbird-nft.jpg",
      tokenId: "8765",
      contractAddress: "0x...",
      owner: "0x123",
    },
    price: "8.50",
    duration: 14,
    status: "rented",
    rentals: 5,
    earnings: "42.50",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    nftId: "nft-3",
    nft: {
      id: "nft-3",
      name: "Mutant Ape #2468",
      collection: "Mutant Ape Yacht Club",
      image: "/mutant-ape-nft.jpg",
      tokenId: "2468",
      contractAddress: "0x...",
      owner: "0x123",
    },
    price: "10.00",
    duration: 10,
    status: "active",
    rentals: 2,
    earnings: "20.00",
    createdAt: new Date().toISOString(),
  },
]

export async function getListings(walletAddress?: string): Promise<Listing[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100))
  return mockListings
}

export async function createListing(data: {
  nftId: string
  price: string
  duration: number
  description?: string
  walletAddress: string
}): Promise<{ success: boolean; listing?: Listing; error?: string }> {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const newListing: Listing = {
      id: `listing-${Date.now()}`,
      nftId: data.nftId,
      nft: {
        id: data.nftId,
        name: "New NFT",
        collection: "Collection",
        image: "/placeholder.svg?height=400&width=400",
        tokenId: data.nftId,
        contractAddress: "0x...",
        owner: data.walletAddress,
      },
      price: data.price,
      duration: data.duration,
      status: "active",
      rentals: 0,
      earnings: "0.00",
      createdAt: new Date().toISOString(),
      description: data.description,
    }

    mockListings.push(newListing)
    revalidatePath("/my-listings")

    return { success: true, listing: newListing }
  } catch (error) {
    return { success: false, error: "Failed to create listing" }
  }
}

export async function updateListing(
  listingId: string,
  data: {
    price?: string
    duration?: number
    description?: string
    status?: "active" | "inactive"
  },
): Promise<{ success: boolean; listing?: Listing; error?: string }> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const listingIndex = mockListings.findIndex((l) => l.id === listingId)
    if (listingIndex === -1) {
      return { success: false, error: "Listing not found" }
    }

    mockListings[listingIndex] = {
      ...mockListings[listingIndex],
      ...data,
    }

    revalidatePath("/my-listings")
    return { success: true, listing: mockListings[listingIndex] }
  } catch (error) {
    return { success: false, error: "Failed to update listing" }
  }
}

export async function deleteListing(listingId: string): Promise<{ success: boolean; error?: string }> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const listingIndex = mockListings.findIndex((l) => l.id === listingId)
    if (listingIndex === -1) {
      return { success: false, error: "Listing not found" }
    }

    mockListings.splice(listingIndex, 1)
    revalidatePath("/my-listings")

    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to delete listing" }
  }
}

// Mock function to get user's NFTs from wallet
export async function getUserNFTs(walletAddress: string): Promise<NFT[]> {
  await new Promise((resolve) => setTimeout(resolve, 300))

  return [
    {
      id: "nft-new-1",
      name: "Cool Cat #1234",
      collection: "Cool Cats",
      image: "/cool-cat-nft.jpg",
      tokenId: "1234",
      contractAddress: "0xabc...",
      owner: walletAddress,
    },
    {
      id: "nft-new-2",
      name: "Doodle #5678",
      collection: "Doodles",
      image: "/doodle-nft.jpg",
      tokenId: "5678",
      contractAddress: "0xdef...",
      owner: walletAddress,
    },
    {
      id: "nft-new-3",
      name: "Azuki #9012",
      collection: "Azuki",
      image: "/nft-azuki.png",
      tokenId: "9012",
      contractAddress: "0xghi...",
      owner: walletAddress,
    },
  ]
}
