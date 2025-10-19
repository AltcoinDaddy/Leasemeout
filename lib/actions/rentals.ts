"use server"

import { revalidatePath } from "next/cache"
import type { Rental, Listing } from "@/lib/types"

// Mock rentals data store
const mockRentals: Rental[] = [
  {
    id: "rental-1",
    listingId: "1",
    listing: {
      id: "1",
      nftId: "nft-1",
      nft: {
        id: "nft-1",
        name: "Cool Cat #1234",
        collection: "Cool Cats",
        image: "/cool-cat-nft.jpg",
        tokenId: "4321",
        contractAddress: "0x...",
        owner: "0x123",
      },
      price: "5.00",
      duration: 7,
      status: "rented",
      rentals: 1,
      earnings: "5.00",
      createdAt: new Date().toISOString(),
    },
    renter: "0xabc",
    startDate: "2025-01-10",
    endDate: "2025-01-17",
    price: "5.00",
    status: "active",
  },
  {
    id: "rental-2",
    listingId: "3",
    listing: {
      id: "3",
      nftId: "nft-3",
      nft: {
        id: "nft-3",
        name: "Azuki #3456",
        collection: "Azuki",
        image: "/nft-azuki.png",
        tokenId: "3456",
        contractAddress: "0x...",
        owner: "0x456",
      },
      price: "8.00",
      duration: 10,
      status: "rented",
      rentals: 1,
      earnings: "8.00",
      createdAt: new Date().toISOString(),
    },
    renter: "0xabc",
    startDate: "2025-01-08",
    endDate: "2025-01-18",
    price: "8.00",
    status: "active",
  },
]

export async function getRentals(walletAddress: string): Promise<Rental[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  return mockRentals.filter((r) => r.renter === walletAddress)
}

export async function createRental(data: {
  listingId: string
  walletAddress: string
  duration: number
}): Promise<{ success: boolean; rental?: Rental; error?: string }> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Mock listing data - in production, fetch from database
    const mockListing: Listing = {
      id: data.listingId,
      nftId: "nft-temp",
      nft: {
        id: "nft-temp",
        name: "NFT Name",
        collection: "Collection",
        image: "/placeholder.svg?height=400&width=400",
        tokenId: "1234",
        contractAddress: "0x...",
        owner: "0x123",
      },
      price: "10.00",
      duration: data.duration,
      status: "rented",
      rentals: 1,
      earnings: "10.00",
      createdAt: new Date().toISOString(),
    }

    const startDate = new Date()
    const endDate = new Date()
    endDate.setDate(endDate.getDate() + data.duration)

    const newRental: Rental = {
      id: `rental-${Date.now()}`,
      listingId: data.listingId,
      listing: mockListing,
      renter: data.walletAddress,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      price: mockListing.price,
      status: "active",
    }

    mockRentals.push(newRental)
    revalidatePath("/rentals")
    revalidatePath("/marketplace")

    return { success: true, rental: newRental }
  } catch (error) {
    return { success: false, error: "Failed to create rental" }
  }
}

export async function extendRental(
  rentalId: string,
  additionalDays: number,
): Promise<{ success: boolean; rental?: Rental; error?: string }> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const rentalIndex = mockRentals.findIndex((r) => r.id === rentalId)
    if (rentalIndex === -1) {
      return { success: false, error: "Rental not found" }
    }

    const rental = mockRentals[rentalIndex]
    const newEndDate = new Date(rental.endDate)
    newEndDate.setDate(newEndDate.getDate() + additionalDays)

    mockRentals[rentalIndex] = {
      ...rental,
      endDate: newEndDate.toISOString(),
    }

    revalidatePath("/rentals")
    return { success: true, rental: mockRentals[rentalIndex] }
  } catch (error) {
    return { success: false, error: "Failed to extend rental" }
  }
}

export async function getMarketplaceListings(): Promise<Listing[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  // Mock marketplace listings
  return [
    {
      id: "listing-1",
      nftId: "nft-1",
      nft: {
        id: "nft-1",
        name: "Cool Cat #1234",
        collection: "Cool Cats",
        image: "/cool-cat-nft.jpg",
        tokenId: "1234",
        contractAddress: "0x...",
        owner: "0x123",
      },
      price: "5.00",
      duration: 7,
      status: "active",
      rentals: 3,
      earnings: "15.00",
      createdAt: new Date().toISOString(),
    },
    {
      id: "listing-2",
      nftId: "nft-2",
      nft: {
        id: "nft-2",
        name: "Bored Ape #5678",
        collection: "Bored Ape Yacht Club",
        image: "/abstract-ape-art.png",
        tokenId: "5678",
        contractAddress: "0x...",
        owner: "0x456",
      },
      price: "12.50",
      duration: 14,
      status: "rented",
      rentals: 5,
      earnings: "62.50",
      createdAt: new Date().toISOString(),
    },
    {
      id: "listing-3",
      nftId: "nft-3",
      nft: {
        id: "nft-3",
        name: "Doodle #9012",
        collection: "Doodles",
        image: "/doodle-nft.jpg",
        tokenId: "9012",
        contractAddress: "0x...",
        owner: "0x789",
      },
      price: "3.75",
      duration: 3,
      status: "active",
      rentals: 2,
      earnings: "7.50",
      createdAt: new Date().toISOString(),
    },
    {
      id: "listing-4",
      nftId: "nft-4",
      nft: {
        id: "nft-4",
        name: "Azuki #3456",
        collection: "Azuki",
        image: "/nft-azuki.png",
        tokenId: "3456",
        contractAddress: "0x...",
        owner: "0xabc",
      },
      price: "8.00",
      duration: 10,
      status: "active",
      rentals: 4,
      earnings: "32.00",
      createdAt: new Date().toISOString(),
    },
    {
      id: "listing-5",
      nftId: "nft-5",
      nft: {
        id: "nft-5",
        name: "Pudgy Penguin #7890",
        collection: "Pudgy Penguins",
        image: "/pudgy-penguin-nft.jpg",
        tokenId: "7890",
        contractAddress: "0x...",
        owner: "0xdef",
      },
      price: "6.25",
      duration: 5,
      status: "active",
      rentals: 1,
      earnings: "6.25",
      createdAt: new Date().toISOString(),
    },
    {
      id: "listing-6",
      nftId: "nft-6",
      nft: {
        id: "nft-6",
        name: "Clone X #2345",
        collection: "Clone X",
        image: "/nft-clonex.png",
        tokenId: "2345",
        contractAddress: "0x...",
        owner: "0xghi",
      },
      price: "10.00",
      duration: 7,
      status: "rented",
      rentals: 6,
      earnings: "60.00",
      createdAt: new Date().toISOString(),
    },
  ]
}
