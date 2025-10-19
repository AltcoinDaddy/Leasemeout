"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowUpRight, Loader2, Wallet } from "lucide-react"
import { useEarnings } from "@/hooks/use-earnings"
import { useToast } from "@/hooks/use-toast"

interface WithdrawDialogProps {
  availableAmount: number
}

export function WithdrawDialog({ availableAmount }: WithdrawDialogProps) {
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { withdraw } = useEarnings()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const withdrawAmount = Number.parseFloat(amount)

    if (!amount || withdrawAmount <= 0) {
      toast({
        title: "Invalid amount",
        description: "Please enter a valid withdrawal amount",
        variant: "destructive",
      })
      return
    }

    if (withdrawAmount > availableAmount) {
      toast({
        title: "Insufficient funds",
        description: `You can only withdraw up to $${availableAmount.toFixed(2)}`,
        variant: "destructive",
      })
      return
    }

    try {
      setIsSubmitting(true)
      await withdraw(withdrawAmount)

      toast({
        title: "Withdrawal successful",
        description: `$${withdrawAmount.toFixed(2)} has been sent to your wallet`,
      })

      setAmount("")
      setOpen(false)
    } catch (error) {
      toast({
        title: "Withdrawal failed",
        description: error instanceof Error ? error.message : "Failed to process withdrawal",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleMaxClick = () => {
    setAmount(availableAmount.toFixed(2))
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" variant="secondary" className="gap-2">
          Withdraw Earnings
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle>Withdraw Earnings</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="space-y-4">
            <div className="p-4 bg-secondary rounded-lg space-y-2">
              <p className="text-sm text-muted-foreground">Available Balance</p>
              <p className="text-3xl font-bold">${availableAmount.toFixed(2)}</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Withdrawal Amount ($)</Label>
              <div className="relative">
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  max={availableAmount}
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-7"
                  onClick={handleMaxClick}
                >
                  MAX
                </Button>
              </div>
            </div>

            <div className="p-4 border border-border rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Wallet className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Withdrawal destination</span>
              </div>
              <p className="text-sm font-mono">Connected Dapper Wallet</p>
            </div>
          </div>

          <div className="space-y-2">
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  Confirm Withdrawal
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              Funds will be transferred to your connected wallet within 24 hours
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
