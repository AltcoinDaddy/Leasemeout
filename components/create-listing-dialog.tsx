"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Loader2 } from "lucide-react"
import { useListings, useUserNFTs } from "@/hooks/use-listings"
import { useWallet } from "@/lib/wallet-context"
import { useToast } from "@/hooks/use-toast"

export function CreateListingDialog() {
  const [open, setOpen] = useState(false)
  const [selectedNFT, setSelectedNFT] = useState("")
  const [price, setPrice] = useState("")
  const [duration, setDuration] = useState("")
  const [description, setDescription] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { isConnected } = useWallet()
  const { nfts, loading: nftsLoading } = useUserNFTs()
  const { create } = useListings()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedNFT || !price || !duration) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    try {
      setIsSubmitting(true)
      await create({
        nftId: selectedNFT,
        price,
        duration: Number.parseInt(duration),
        description: description || undefined,
      })

      toast({
        title: "Listing created",
        description: "Your NFT has been listed successfully",
      })

      // Reset form
      setSelectedNFT("")
      setPrice("")
      setDuration("")
      setDescription("")
      setOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create listing",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isConnected) {
    return (
      <Button size="lg" className="gap-2" disabled>
        <Plus className="h-4 w-4" />
        Connect Wallet to List
      </Button>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="gap-2">
          <Plus className="h-4 w-4" />
          Create New Listing
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Listing</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="nft-select">Select NFT *</Label>
            <Select value={selectedNFT} onValueChange={setSelectedNFT} disabled={nftsLoading}>
              <SelectTrigger id="nft-select">
                <SelectValue placeholder={nftsLoading ? "Loading NFTs..." : "Choose from your wallet..."} />
              </SelectTrigger>
              <SelectContent>
                {nfts.map((nft) => (
                  <SelectItem key={nft.id} value={nft.id}>
                    {nft.name} - {nft.collection}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Rental Price ($) *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (days) *</Label>
              <Input
                id="duration"
                type="number"
                min="1"
                placeholder="7"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Add details about your NFT..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              "Create Listing"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
