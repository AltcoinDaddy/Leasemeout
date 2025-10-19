"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Clock, TrendingUp, Loader2 } from "lucide-react"
import { getMarketplaceListings } from "@/lib/actions/rentals"
import { useRentals } from "@/hooks/use-rentals"
import { useWallet } from "@/lib/wallet-context"
import { useToast } from "@/hooks/use-toast"
import type { Listing } from "@/lib/types"
import Link from "next/link"

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("trending")
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)
  const [rentingId, setRentingId] = useState<string | null>(null)

  const { isConnected } = useWallet()
  const { rent } = useRentals()
  const { toast } = useToast()

  useEffect(() => {
    const fetchListings = async () => {
      try {
        setLoading(true)
        const data = await getMarketplaceListings()
        setListings(data)
      } catch (error) {
        console.error("Failed to fetch listings:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchListings()
  }, [])

  const handleRent = async (listing: Listing) => {
    if (!isConnected) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to rent NFTs",
        variant: "destructive",
      })
      return
    }

    try {
      setRentingId(listing.id)
      await rent(listing.id, listing.duration)

      toast({
        title: "Rental successful",
        description: `You've successfully rented ${listing.nft.name}`,
      })

      setListings((prev) => prev.map((l) => (l.id === listing.id ? { ...l, status: "rented" as const } : l)))
    } catch (error) {
      toast({
        title: "Rental failed",
        description: error instanceof Error ? error.message : "Failed to rent NFT",
        variant: "destructive",
      })
    } finally {
      setRentingId(null)
    }
  }

  const filteredListings = listings.filter(
    (nft) =>
      nft.nft.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      nft.nft.collection.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">NFT Marketplace</h1>
          <p className="text-xl text-muted-foreground">Browse and rent NFTs from top collections</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 animate-fade-in-up-delayed">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search NFTs or collections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-[200px] h-12">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="trending">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Trending
                </div>
              </SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="duration">Duration</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredListings.map((listing, i) => (
              <Card
                key={listing.id}
                className="overflow-hidden border-2 hover:border-foreground transition-all duration-300 group hover:shadow-xl hover:-translate-y-1 animate-scale-in"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <Link href={`/nft/${listing.id}`}>
                  <div className="aspect-square relative bg-secondary overflow-hidden cursor-pointer">
                    <img
                      src={listing.nft.image || "/placeholder.svg"}
                      alt={listing.nft.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    {listing.status === "rented" && (
                      <Badge className="absolute top-3 right-3 bg-foreground text-background animate-pulse">
                        Currently Rented
                      </Badge>
                    )}
                  </div>
                </Link>
                <CardContent className="p-4 space-y-3">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">{listing.nft.collection}</p>
                    <Link href={`/nft/${listing.id}`}>
                      <h3 className="font-semibold text-lg hover:underline cursor-pointer line-clamp-1">
                        {listing.nft.name}
                      </h3>
                    </Link>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="space-y-1">
                      <p className="text-muted-foreground">Rental Price</p>
                      <p className="font-bold text-lg">${listing.price}</p>
                    </div>
                    <div className="space-y-1 text-right">
                      <p className="text-muted-foreground flex items-center gap-1 justify-end">
                        <Clock className="h-3 w-3" />
                        Duration
                      </p>
                      <p className="font-medium">{listing.duration}d</p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 gap-2">
                  <Link href={`/nft/${listing.id}`} className="flex-1">
                    <Button variant="outline" className="w-full bg-transparent">
                      Details
                    </Button>
                  </Link>
                  <Button
                    className="flex-1"
                    disabled={listing.status === "rented" || rentingId === listing.id}
                    onClick={() => handleRent(listing)}
                  >
                    {rentingId === listing.id ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Renting...
                      </>
                    ) : listing.status === "rented" ? (
                      "Rented"
                    ) : (
                      "Rent"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
