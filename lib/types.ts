export interface NFT {
  id: string
  name: string
  collection: string
  image: string
  tokenId: string
  contractAddress: string
  owner: string
}

export interface Listing {
  id: string
  nftId: string
  nft: NFT
  price: string
  duration: number // in days
  status: "active" | "rented" | "inactive"
  rentals: number
  earnings: string
  createdAt: string
  description?: string
}

export interface Rental {
  id: string
  listingId: string
  listing: Listing
  renter: string
  startDate: string
  endDate: string
  price: string
  status: "active" | "completed" | "expired"
}

export interface Transaction {
  id: string
  listingId: string
  nftName: string
  nftImage: string
  renter: string
  amount: string
  date: string
  status: "completed" | "pending"
}

export interface EarningsData {
  totalEarnings: number
  thisMonth: number
  pending: number
  totalRentals: number
  transactions: Transaction[]
  monthlyData: { month: string; earnings: number }[]
}
