"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Shield, Zap, TrendingUp, Wallet, Sparkles, Clock, DollarSign } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)
  const statsRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in")
        }
      })
    }, observerOptions)

    if (statsRef.current) observer.observe(statsRef.current)
    if (featuresRef.current) observer.observe(featuresRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <div className="flex flex-col overflow-hidden">
      {/* Hero Section - Restructured */}
      <section className="relative container mx-auto px-4 py-24 md:py-40">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] animate-grid-flow" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-foreground/5 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-foreground/5 rounded-full blur-3xl animate-pulse-slow-delayed" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary rounded-full text-sm font-medium animate-fade-in border border-foreground/10">
              <Sparkles className="h-3.5 w-3.5" />
              Built for the Dapper Ecosystem
            </div>
            <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-balance leading-tight animate-fade-in-up">
              Unlock the Value of Your{" "}
              <span className="relative inline-block">
                <span className="relative z-10">NFTs</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-foreground/10 -rotate-1 animate-highlight" />
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-pretty max-w-xl animate-fade-in-up-delayed leading-relaxed">
              Rent out your digital collectibles and earn passive income, or rent NFTs to access exclusive experiences
              without buying.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in-up-more-delayed">
              <Link href="/marketplace">
                <Button size="lg" className="gap-2 text-base group w-full sm:w-auto">
                  Browse Marketplace
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/my-listings">
                <Button size="lg" variant="outline" className="gap-2 text-base bg-transparent group w-full sm:w-auto">
                  List Your NFTs
                  <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Visual - Animated Cards */}
          <div className="relative h-96 md:h-full min-h-96 hidden lg:flex items-center justify-center">
            <div className="relative w-full h-full">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 bg-foreground/5 rounded-2xl animate-float" />
              </div>
              <div className="absolute top-12 right-12 w-40 h-40 bg-secondary border-2 border-foreground/20 rounded-xl animate-slide-in-right shadow-lg" />
              <div className="absolute bottom-12 left-12 w-40 h-40 bg-secondary border-2 border-foreground/20 rounded-xl animate-slide-in-left shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Enhanced */}
      <section
        ref={statsRef}
        className="border-y border-border bg-secondary/30 opacity-0 translate-y-4 transition-all duration-700"
      >
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { value: "$2.5M+", label: "Total Volume" },
              { value: "15K+", label: "NFTs Listed" },
              { value: "8K+", label: "Active Users" },
            ].map((stat, i) => (
              <div
                key={i}
                className="text-center space-y-3 group cursor-pointer"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="text-5xl font-bold transition-all duration-300 group-hover:scale-110 group-hover:text-foreground">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Asymmetric Grid */}
      <section className="container mx-auto px-4 py-24">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">Why Choose Leasemeout</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              The most secure and efficient way to rent NFTs on the Flow blockchain
            </p>
          </div>

          <div
            ref={featuresRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-0 translate-y-4 transition-all duration-700"
          >
            {[
              {
                icon: Shield,
                title: "Secure & Trustless",
                description:
                  "Smart contracts ensure your NFTs are protected. Automated escrow handles all transactions securely.",
              },
              {
                icon: Zap,
                title: "Instant Rentals",
                description: "Browse, rent, and start using NFTs immediately. No waiting periods or complex processes.",
              },
              {
                icon: TrendingUp,
                title: "Maximize Returns",
                description: "Earn passive income from idle NFTs. Set your own rental terms and pricing.",
              },
            ].map((feature, i) => {
              const Icon = feature.icon
              return (
                <Card
                  key={i}
                  className="border-2 group hover:border-foreground/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 overflow-hidden"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <CardContent className="pt-6 space-y-4 relative">
                    <div className="h-14 w-14 bg-foreground rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg">
                      <Icon className="h-7 w-7 text-background" />
                    </div>
                    <h3 className="text-2xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works - Restructured */}
      <section className="bg-secondary/30 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="text-center space-y-4">
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight">How It Works</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* For Owners */}
              <div className="space-y-8">
                <div className="flex items-center gap-3 mb-8">
                  <DollarSign className="h-8 w-8" />
                  <h3 className="text-3xl font-bold">For NFT Owners</h3>
                </div>
                <div className="space-y-6">
                  {[
                    {
                      num: 1,
                      title: "Connect Your Wallet",
                      desc: "Link your Dapper Wallet to access your NFT collection",
                    },
                    { num: 2, title: "List Your NFTs", desc: "Set rental price, duration, and terms for your NFTs" },
                    {
                      num: 3,
                      title: "Earn Passive Income",
                      desc: "Receive payments automatically when your NFTs are rented",
                    },
                  ].map((step) => (
                    <div key={step.num} className="flex gap-4 group cursor-pointer">
                      <div className="flex-shrink-0 h-12 w-12 bg-foreground text-background rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                        {step.num}
                      </div>
                      <div className="space-y-1 transition-all duration-300 group-hover:translate-x-2">
                        <h4 className="font-semibold text-lg">{step.title}</h4>
                        <p className="text-muted-foreground">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* For Renters */}
              <div className="space-y-8">
                <div className="flex items-center gap-3 mb-8">
                  <Clock className="h-8 w-8" />
                  <h3 className="text-3xl font-bold">For Renters</h3>
                </div>
                <div className="space-y-6">
                  {[
                    { num: 1, title: "Browse Marketplace", desc: "Explore thousands of NFTs available for rent" },
                    { num: 2, title: "Rent Instantly", desc: "Choose rental duration and complete payment securely" },
                    { num: 3, title: "Use & Enjoy", desc: "Access exclusive benefits and experiences immediately" },
                  ].map((step) => (
                    <div key={step.num} className="flex gap-4 group cursor-pointer">
                      <div className="flex-shrink-0 h-12 w-12 bg-foreground text-background rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                        {step.num}
                      </div>
                      <div className="space-y-1 transition-all duration-300 group-hover:translate-x-2">
                        <h4 className="font-semibold text-lg">{step.title}</h4>
                        <p className="text-muted-foreground">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Modern Design */}
      <section className="container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 bg-foreground text-background relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-background/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <CardContent className="p-12 text-center space-y-8 relative">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Ready to Get Started?</h2>
              <p className="text-lg text-background/80 max-w-2xl mx-auto leading-relaxed">
                Join thousands of users already earning and renting on Leasemeout
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" variant="secondary" className="gap-2 text-base group/btn">
                  <Wallet className="h-4 w-4 transition-transform group-hover/btn:scale-110" />
                  Connect Dapper Wallet
                </Button>
                <Link href="/marketplace">
                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-2 text-base bg-transparent text-background border-background hover:bg-background/10 group/btn w-full sm:w-auto"
                  >
                    Explore Marketplace
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
