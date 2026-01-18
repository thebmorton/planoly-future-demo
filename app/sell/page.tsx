"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Package, Link2, ShoppingCart, DollarSign } from "lucide-react"
import { ProductCatalog } from "@/components/sell/ProductCatalog"
import { CheckoutLinks } from "@/components/sell/CheckoutLinks"
import { OrdersView } from "@/components/sell/OrdersView"
import { RevenueAnalytics } from "@/components/sell/RevenueAnalytics"

export default function SellPage() {
  return (
    <div className="flex flex-col h-full bg-warm-bg">
      {/* Page Header */}
      <div className="border-b border-warm-border bg-white px-8 py-6">
        <div>
          <h1 className="text-4xl font-serif font-normal text-warm-text-primary mb-2">
            Sell
          </h1>
          <p className="text-warm-text-secondary">
            Manage your products, checkout links, and track sales revenue
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="products" className="flex-1 flex flex-col">
        <div className="border-b border-warm-border bg-white px-8">
          <TabsList className="bg-transparent border-0 h-auto p-0 space-x-6">
            <TabsTrigger
              value="products"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <Package className="w-4 h-4" />
              Products
            </TabsTrigger>
            <TabsTrigger
              value="checkout"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <Link2 className="w-4 h-4" />
              Checkout Links
            </TabsTrigger>
            <TabsTrigger
              value="orders"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger
              value="revenue"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <DollarSign className="w-4 h-4" />
              Revenue
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-auto">
          <TabsContent value="products" className="h-full m-0 p-8">
            <ProductCatalog />
          </TabsContent>
          <TabsContent value="checkout" className="h-full m-0 p-8">
            <CheckoutLinks />
          </TabsContent>
          <TabsContent value="orders" className="h-full m-0 p-8">
            <OrdersView />
          </TabsContent>
          <TabsContent value="revenue" className="h-full m-0 p-8">
            <RevenueAnalytics />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
