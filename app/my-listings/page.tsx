"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Edit, Trash2, Clock, DollarSign, Loader2 } from "lucide-react"
import { useListings } from "@/hooks/use-listings"
import { useWallet } from "@/lib/wallet-context"
import { CreateListingDialog } from "@/components/create-listing-dialog"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"
import Link from "next/link"

export default function MyListingsPage() {
  const { isConnected } = useWallet()
  const { listings, loading, remove } = useListings()
  const { toast } = useToast()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (listingId: string) => {
    if (!confirm("Are you sure you want to delete this listing?")) return

    try {
      setDeletingId(listingId)
      await remove(listingId)
      toast({
        title: "Listing deleted",
        description: "Your listing has been removed successfully",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete listing",
        variant: "destructive",
      })
    } finally {
      setDeletingId(null)
    }
  }

  const stats = {
    active: listings.filter((l) => l.status === "active").length,
    totalRentals: listings.reduce((sum, l) => sum + l.rentals, 0),
    totalEarnings: listings.reduce((sum, l) => sum + Number.parseFloat(l.earnings), 0).toFixed(2),
  }

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <h1 className="text-3xl font-bold">Connect Your Wallet</h1>
          <p className="text-muted-foreground">Please connect your Dapper Wallet to view and manage your listings</p>
          <Link href="/">
            <Button size="lg">Go to Home</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-in-up">
          <div className="space-y-2">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">My Listings</h1>
            <p className="text-xl text-muted-foreground">Manage your NFT rental listings</p>
          </div>
          <CreateListingDialog />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up-delayed">
          {[
            { label: "Active Listings", value: stats.active, icon: "📊" },
            { label: "Total Rentals", value: stats.totalRentals, icon: "🔄" },
            { label: "Total Earnings", value: `$${stats.totalEarnings}`, icon: "💰" },
          ].map((stat, i) => (
            <Card
              key={i}
              className="border-2 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group cursor-pointer"
            >
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="text-3xl">{stat.icon}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-4xl font-bold transition-transform duration-300 group-hover:scale-105">
                    {stat.value}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : listings.length === 0 ? (
          <Card className="border-2 border-dashed">
            <CardContent className="py-16 text-center space-y-4">
              <p className="text-lg text-muted-foreground">No listings yet</p>
              <p className="text-sm text-muted-foreground">Create your first listing to start earning</p>
            </CardContent>
          </Card>
        ) : (
          <Tabs defaultValue="all" className="space-y-6">
            <TabsList>
              <TabsTrigger value="all">All Listings</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="rented">Currently Rented</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {listings.map((listing, i) => (
                <Card
                  key={listing.id}
                  className="border-2 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg animate-fade-in-up group"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex gap-4">
                        <div className="h-24 w-24 bg-secondary rounded-lg overflow-hidden flex-shrink-0 border-2 border-foreground/10">
                          <img
                            src={listing.nft.image || "/placeholder.svg"}
                            alt={listing.nft.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-2xl font-bold">{listing.nft.name}</h3>
                          <p className="text-muted-foreground">{listing.nft.collection}</p>
                          <Badge variant={listing.status === "active" ? "secondary" : "default"}>
                            {listing.status === "active" ? "Available" : "Currently Rented"}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="icon" className="hover:bg-foreground/10 bg-transparent">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleDelete(listing.id)}
                          disabled={deletingId === listing.id}
                          className="hover:bg-destructive/10"
                        >
                          {deletingId === listing.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />
                          Rental Price
                        </p>
                        <p className="font-bold text-lg">${listing.price}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Duration
                        </p>
                        <p className="font-bold text-lg">{listing.duration}d</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Total Rentals</p>
                        <p className="font-bold text-lg">{listing.rentals}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Total Earnings</p>
                        <p className="font-bold text-lg">${listing.earnings}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="active" className="space-y-4">
              {listings
                .filter((l) => l.status === "active")
                .map((listing, i) => (
                  <Card
                    key={listing.id}
                    className="border-2 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg animate-fade-in-up"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex gap-4">
                          <div className="h-24 w-24 bg-secondary rounded-lg overflow-hidden flex-shrink-0 border-2 border-foreground/10">
                            <img
                              src={listing.nft.image || "/placeholder.svg"}
                              alt={listing.nft.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="space-y-2">
                            <h3 className="text-2xl font-bold">{listing.nft.name}</h3>
                            <p className="text-muted-foreground">{listing.nft.collection}</p>
                            <Badge variant="secondary">Available</Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="icon" className="hover:bg-foreground/10 bg-transparent">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleDelete(listing.id)}
                            disabled={deletingId === listing.id}
                            className="hover:bg-destructive/10"
                          >
                            {deletingId === listing.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            Rental Price
                          </p>
                          <p className="font-bold text-lg">${listing.price}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Duration
                          </p>
                          <p className="font-bold text-lg">{listing.duration}d</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">Total Rentals</p>
                          <p className="font-bold text-lg">{listing.rentals}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">Total Earnings</p>
                          <p className="font-bold text-lg">${listing.earnings}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </TabsContent>

            <TabsContent value="rented" className="space-y-4">
              {listings
                .filter((l) => l.status === "rented")
                .map((listing, i) => (
                  <Card
                    key={listing.id}
                    className="border-2 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg animate-fade-in-up"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex gap-4">
                          <div className="h-24 w-24 bg-secondary rounded-lg overflow-hidden flex-shrink-0 border-2 border-foreground/10">
                            <img
                              src={listing.nft.image || "/placeholder.svg"}
                              alt={listing.nft.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="space-y-2">
                            <h3 className="text-2xl font-bold">{listing.nft.name}</h3>
                            <p className="text-muted-foreground">{listing.nft.collection}</p>
                            <Badge>Currently Rented</Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="icon" className="hover:bg-foreground/10 bg-transparent">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleDelete(listing.id)}
                            disabled={deletingId === listing.id}
                            className="hover:bg-destructive/10"
                          >
                            {deletingId === listing.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            Rental Price
                          </p>
                          <p className="font-bold text-lg">${listing.price}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Duration
                          </p>
                          <p className="font-bold text-lg">{listing.duration}d</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">Total Rentals</p>
                          <p className="font-bold text-lg">{listing.rentals}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">Total Earnings</p>
                          <p className="font-bold text-lg">${listing.earnings}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  )
}
