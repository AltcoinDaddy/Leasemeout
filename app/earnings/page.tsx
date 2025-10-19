"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DollarSign, Calendar, Download, Loader2 } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { useEarnings } from "@/hooks/use-earnings"
import { useWallet } from "@/lib/wallet-context"
import { useToast } from "@/hooks/use-toast"
import { WithdrawDialog } from "@/components/withdraw-dialog"
import { useState } from "react"
import Link from "next/link"

const chartConfig = {
  earnings: {
    label: "Earnings",
    color: "hsl(var(--foreground))",
  },
}

export default function EarningsPage() {
  const { isConnected } = useWallet()
  const { data, loading, exportReport } = useEarnings()
  const { toast } = useToast()
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = async () => {
    try {
      setIsExporting(true)
      await exportReport()
      toast({
        title: "Report exported",
        description: "Your earnings report has been generated successfully",
      })
    } catch (error) {
      toast({
        title: "Export failed",
        description: error instanceof Error ? error.message : "Failed to export report",
        variant: "destructive",
      })
    } finally {
      setIsExporting(false)
    }
  }

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <h1 className="text-3xl font-bold">Connect Your Wallet</h1>
          <p className="text-muted-foreground">Please connect your Dapper Wallet to view your earnings</p>
          <Link href="/">
            <Button size="lg">Go to Home</Button>
          </Link>
        </div>
      </div>
    )
  }

  if (loading || !data) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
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
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Earnings</h1>
            <p className="text-xl text-muted-foreground">Track your rental income and payouts</p>
          </div>
          <Button size="lg" className="gap-2" onClick={handleExport} disabled={isExporting}>
            {isExporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Export Report
              </>
            )}
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up-delayed">
          {[
            {
              label: "Total Earnings",
              value: `$${data.totalEarnings.toFixed(2)}`,
              trend: "+12.5% from last month",
              icon: "💰",
            },
            { label: "This Month", value: `$${data.thisMonth.toFixed(2)}`, icon: "📊" },
            { label: "Pending", value: `$${data.pending.toFixed(2)}`, icon: "⏳" },
            { label: "Total Rentals", value: data.totalRentals, icon: "🔄" },
          ].map((stat, i) => (
            <Card
              key={i}
              className="border-2 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group cursor-pointer"
            >
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="text-3xl">{stat.icon}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold transition-transform duration-300 group-hover:scale-105">
                    {stat.value}
                  </p>
                  {stat.trend && <div className="flex items-center gap-1 text-sm text-green-600">{stat.trend}</div>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Earnings Chart */}
        <Card className="border-2 hover:border-foreground/20 transition-all duration-300 animate-fade-in-up">
          <CardHeader>
            <CardTitle className="text-2xl">Earnings Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <AreaChart data={data.monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `$${value}`} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="earnings"
                  stroke="hsl(var(--foreground))"
                  fill="hsl(var(--foreground))"
                  fillOpacity={0.1}
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Transactions */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All Transactions</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {data.transactions.map((transaction, i) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary/50 transition-all duration-300 hover:translate-x-1 animate-fade-in-up group cursor-pointer"
                      style={{ animationDelay: `${i * 30}ms` }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-foreground rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                          <DollarSign className="h-6 w-6 text-background" />
                        </div>
                        <div className="space-y-1">
                          <p className="font-semibold">{transaction.nftName}</p>
                          <p className="text-sm text-muted-foreground">Rented by {transaction.renter}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right space-y-1">
                          <p className="font-bold text-lg">${transaction.amount}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(transaction.date).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant={transaction.status === "completed" ? "secondary" : "outline"}>
                          {transaction.status === "completed" ? "Completed" : "Pending"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Completed Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {data.transactions
                    .filter((t) => t.status === "completed")
                    .map((transaction, i) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary/50 transition-all duration-300 hover:translate-x-1 animate-fade-in-up group cursor-pointer"
                        style={{ animationDelay: `${i * 30}ms` }}
                      >
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 bg-foreground rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                            <DollarSign className="h-6 w-6 text-background" />
                          </div>
                          <div className="space-y-1">
                            <p className="font-semibold">{transaction.nftName}</p>
                            <p className="text-sm text-muted-foreground">Rented by {transaction.renter}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right space-y-1">
                            <p className="font-bold text-lg">${transaction.amount}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(transaction.date).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge variant="secondary">Completed</Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pending" className="space-y-4">
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Pending Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {data.transactions
                    .filter((t) => t.status === "pending")
                    .map((transaction, i) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary/50 transition-all duration-300 hover:translate-x-1 animate-fade-in-up group cursor-pointer"
                        style={{ animationDelay: `${i * 30}ms` }}
                      >
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 bg-foreground rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                            <DollarSign className="h-6 w-6 text-background" />
                          </div>
                          <div className="space-y-1">
                            <p className="font-semibold">{transaction.nftName}</p>
                            <p className="text-sm text-muted-foreground">Rented by {transaction.renter}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right space-y-1">
                            <p className="font-bold text-lg">${transaction.amount}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(transaction.date).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge variant="outline">Pending</Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Payout Card */}
        <Card className="border-2 bg-foreground text-background relative overflow-hidden group hover:shadow-xl transition-all duration-300 animate-fade-in-up">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-background/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <CardContent className="p-8 relative">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-3">
                <h3 className="text-3xl font-bold">Ready to withdraw?</h3>
                <p className="text-lg text-background/80">
                  You have ${data.totalEarnings.toFixed(2)} available for withdrawal
                </p>
              </div>
              <WithdrawDialog availableAmount={data.totalEarnings} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
