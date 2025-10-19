"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, DollarSign, User, Calendar, TrendingUp, Shield, ArrowLeft, Loader2, ExternalLink } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { getMarketplaceListings } from "@/lib/actions/rentals"
import { useRentals } from "@/hooks/use-rentals"
import { useWallet } from "@/lib/wallet-context"
import { useToast } from "@/hooks/use-toast"
import type { Listing } from "@/lib/types"

export function NFTDetailClient() {
  const params = useParams()
  const id = params.id as string
  const router = useRouter()
  const [listing, setListing] = useState<Listing | null>(null)
  const [loading, setLoading] = useState(true)
  const [renting, setRenting] = useState(false)

  const { isConnected } = useWallet()
  const { rent } = useRentals()
  const { toast } = useToast()

  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true)
        const listings = await getMarketplaceListings()
        const found = listings.find((l) => l.id === id)
        setListing(found || null)
      } catch (error) {
        console.error("Failed to fetch listing:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchListing()
  }, [id])

  const handleRent = async () => {
    if (!isConnected) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to rent NFTs",
        variant: "destructive",
      })
      return
    }

    if (!listing) return

    try {
      setRenting(true)
      await rent(listing.id, listing.duration)

      toast({
        title: "Rental successful",
        description: `You've successfully rented ${listing.nft.name}`,
      })

      router.push("/rentals")
    } catch (error) {
      toast({
        title: "Rental failed",
        description: error instanceof Error ? error.message : "Failed to rent NFT",
        variant: "destructive",
      })
    } finally {
      setRenting(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    )
  }

  if (!listing) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <h1 className="text-3xl font-bold">NFT Not Found</h1>
          <p className="text-muted-foreground">The NFT you're looking for doesn't exist or has been removed</p>
          <Link href="/marketplace">
            <Button size="lg">Back to Marketplace</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Back Button */}
        <Link href="/marketplace">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Marketplace
          </Button>
        </Link>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* NFT Image */}
          <div className="space-y-4">
            <Card className="overflow-hidden border-2">
              <div className="aspect-square relative bg-secondary">
                <img
                  src={listing.nft.image || "/placeholder.svg"}
                  alt={listing.nft.name}
                  className="w-full h-full object-cover"
                />
                {listing.status === "rented" && (
                  <Badge className="absolute top-4 right-4 bg-foreground text-background">Currently Rented</Badge>
                )}
              </div>
            </Card>

            {/* Properties */}
            <Card className="border-2">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-semibold text-lg">Properties</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <p className="text-xs text-muted-foreground mb-1">Collection</p>
                    <p className="font-semibold text-sm">{listing.nft.collection}</p>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <p className="text-xs text-muted-foreground mb-1">Token ID</p>
                    <p className="font-semibold text-sm">#{listing.nft.tokenId}</p>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <p className="text-xs text-muted-foreground mb-1">Total Rentals</p>
                    <p className="font-semibold text-sm">{listing.rentals}</p>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <p className="text-xs text-muted-foreground mb-1">Status</p>
                    <p className="font-semibold text-sm">{listing.status === "active" ? "Available" : "Rented"}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* NFT Details */}
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">{listing.nft.collection}</p>
                <h1 className="text-4xl font-bold tracking-tight">{listing.nft.name}</h1>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>Owned by</span>
                <span className="font-mono text-foreground">{listing.nft.owner}</span>
              </div>
            </div>

            <Separator />

            {/* Rental Info */}
            <Card className="border-2">
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Rental Price</span>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      <span className="text-3xl font-bold">${listing.price}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span className="font-semibold">{listing.duration} days</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Earnings</span>
                    <span className="font-semibold">${listing.earnings}</span>
                  </div>
                </div>

                <Separator />

                <Button
                  className="w-full"
                  size="lg"
                  disabled={listing.status === "rented" || renting}
                  onClick={handleRent}
                >
                  {renting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : listing.status === "rented" ? (
                    "Currently Rented"
                  ) : (
                    "Rent Now"
                  )}
                </Button>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    <span>Secured by smart contract escrow</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Automatic return after rental period</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Info */}
            <Tabs defaultValue="details" className="space-y-4">
              <TabsList className="w-full">
                <TabsTrigger value="details" className="flex-1">
                  Details
                </TabsTrigger>
                <TabsTrigger value="activity" className="flex-1">
                  Activity
                </TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4">
                <Card className="border-2">
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Contract Address</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm">{listing.nft.contractAddress}</span>
                          <ExternalLink className="h-3 w-3" />
                        </div>
                      </div>
                      <Separator />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Token Standard</span>
                        <span className="font-semibold">ERC-721</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Blockchain</span>
                        <span className="font-semibold">Flow</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Listed Date</span>
                        <span className="font-semibold">{new Date(listing.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activity" className="space-y-4">
                <Card className="border-2">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { action: "Listed", date: listing.createdAt, user: listing.nft.owner },
                        { action: "Rented", date: "2025-01-10", user: "0xabcd...1234" },
                        { action: "Returned", date: "2025-01-08", user: "0xefgh...5678" },
                      ].map((activity, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 bg-secondary rounded-full flex items-center justify-center">
                              <TrendingUp className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="font-semibold text-sm">{activity.action}</p>
                              <p className="text-xs text-muted-foreground">by {activity.user}</p>
                            </div>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {new Date(activity.date).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
