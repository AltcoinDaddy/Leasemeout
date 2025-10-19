"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, Calendar, AlertCircle, Loader2 } from "lucide-react"
import { useRentals } from "@/hooks/use-rentals"
import { useWallet } from "@/lib/wallet-context"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"
import Link from "next/link"

export default function RentalsPage() {
  const { isConnected } = useWallet()
  const { activeRentals, expiredRentals, loading, extend } = useRentals()
  const { toast } = useToast()
  const [extendingId, setExtendingId] = useState<string | null>(null)

  const handleExtend = async (rentalId: string) => {
    try {
      setExtendingId(rentalId)
      await extend(rentalId, 7)
      toast({
        title: "Rental extended",
        description: "Your rental has been extended by 7 days",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to extend rental",
        variant: "destructive",
      })
    } finally {
      setExtendingId(null)
    }
  }

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <h1 className="text-3xl font-bold">Connect Your Wallet</h1>
          <p className="text-muted-foreground">Please connect your Dapper Wallet to view your rentals</p>
          <Link href="/">
            <Button size="lg">Go to Home</Button>
          </Link>
        </div>
      </div>
    )
  }

  const totalSpent = [...activeRentals, ...expiredRentals]
    .reduce((sum, r) => sum + Number.parseFloat(r.price), 0)
    .toFixed(2)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-2 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">My Rentals</h1>
          <p className="text-xl text-muted-foreground">Track your active and past NFT rentals</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up-delayed">
          {[
            { label: "Active Rentals", value: activeRentals.length, icon: "🔄" },
            { label: "Total Spent", value: `$${totalSpent}`, icon: "💳" },
            { label: "Lifetime Rentals", value: activeRentals.length + expiredRentals.length, icon: "📈" },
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
        ) : (
          <Tabs defaultValue="active" className="space-y-6">
            <TabsList>
              <TabsTrigger value="active">Active Rentals</TabsTrigger>
              <TabsTrigger value="history">Rental History</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-4">
              {activeRentals.length === 0 ? (
                <Card className="border-2">
                  <CardContent className="py-16 text-center space-y-4">
                    <div className="h-16 w-16 bg-secondary rounded-full flex items-center justify-center mx-auto">
                      <Clock className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold">No Active Rentals</h3>
                      <p className="text-muted-foreground">Browse the marketplace to rent your first NFT</p>
                    </div>
                    <Link href="/marketplace">
                      <Button>Browse Marketplace</Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                activeRentals.map((rental, i) => {
                  const startDate = new Date(rental.startDate)
                  const endDate = new Date(rental.endDate)
                  const now = new Date()
                  const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
                  const daysRemaining = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
                  const progress = ((totalDays - daysRemaining) / totalDays) * 100
                  const isExpiringSoon = daysRemaining <= 2

                  return (
                    <Card
                      key={rental.id}
                      className="border-2 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg animate-fade-in-up"
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex gap-4">
                            <div className="h-24 w-24 bg-secondary rounded-lg overflow-hidden flex-shrink-0 border-2 border-foreground/10">
                              <img
                                src={rental.listing.nft.image || "/placeholder.svg"}
                                alt={rental.listing.nft.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="space-y-2">
                              <CardTitle className="text-2xl">{rental.listing.nft.name}</CardTitle>
                              <p className="text-muted-foreground">{rental.listing.nft.collection}</p>
                              <Badge variant={isExpiringSoon ? "destructive" : "secondary"}>
                                {isExpiringSoon ? "Expiring Soon" : "Active"}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Rental Price</p>
                            <p className="font-bold text-lg">${rental.price}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              Start Date
                            </p>
                            <p className="font-semibold">{startDate.toLocaleDateString()}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              End Date
                            </p>
                            <p className="font-semibold">{endDate.toLocaleDateString()}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Owner</p>
                            <p className="font-mono text-sm truncate">{rental.listing.nft.owner}</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Rental Period Progress</span>
                            <span className="font-bold">
                              {daysRemaining} {daysRemaining === 1 ? "day" : "days"} remaining
                            </span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>

                        {isExpiringSoon && (
                          <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0" />
                            <p className="text-sm text-destructive font-medium">
                              This rental is expiring soon. Extend now to continue using this NFT.
                            </p>
                          </div>
                        )}

                        <div className="flex gap-2 pt-2">
                          <Button
                            className="flex-1"
                            onClick={() => handleExtend(rental.id)}
                            disabled={extendingId === rental.id}
                          >
                            {extendingId === rental.id ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Extending...
                              </>
                            ) : (
                              "Extend Rental"
                            )}
                          </Button>
                          <Button variant="outline" className="flex-1 bg-transparent">
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })
              )}
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              {expiredRentals.length === 0 ? (
                <Card className="border-2 border-dashed">
                  <CardContent className="py-12 text-center">
                    <p className="text-muted-foreground">No rental history yet</p>
                  </CardContent>
                </Card>
              ) : (
                expiredRentals.map((rental, i) => {
                  const startDate = new Date(rental.startDate)
                  const endDate = new Date(rental.endDate)
                  const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))

                  return (
                    <Card
                      key={rental.id}
                      className="border-2 opacity-75 hover:opacity-100 transition-opacity duration-300 animate-fade-in-up"
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex gap-4">
                            <div className="h-24 w-24 bg-secondary rounded-lg overflow-hidden flex-shrink-0 border-2 border-foreground/10">
                              <img
                                src={rental.listing.nft.image || "/placeholder.svg"}
                                alt={rental.listing.nft.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="space-y-2">
                              <CardTitle className="text-2xl">{rental.listing.nft.name}</CardTitle>
                              <p className="text-muted-foreground">{rental.listing.nft.collection}</p>
                              <Badge variant="outline">Expired</Badge>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Rental Price</p>
                            <p className="font-semibold">${rental.price}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Start Date</p>
                            <p className="font-semibold">{startDate.toLocaleDateString()}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">End Date</p>
                            <p className="font-semibold">{endDate.toLocaleDateString()}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Duration</p>
                            <p className="font-semibold">{totalDays} days</p>
                          </div>
                        </div>
                        <div className="mt-4">
                          <Button variant="outline" className="w-full bg-transparent">
                            Rent Again
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })
              )}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  )
}
