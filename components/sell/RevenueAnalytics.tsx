"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DollarSign, TrendingUp, TrendingDown, Package, ShoppingCart, Users } from "lucide-react"

interface RevenueData {
  period: string
  revenue: number
  orders: number
  customers: number
}

interface ProductRevenue {
  name: string
  revenue: number
  orders: number
  percentage: number
  color: string
}

const mockRevenueData: RevenueData[] = [
  { period: 'Dec 25', revenue: 1247, orders: 8, customers: 7 },
  { period: 'Dec 26', revenue: 2156, orders: 14, customers: 13 },
  { period: 'Dec 27', revenue: 3420, orders: 19, customers: 18 },
  { period: 'Dec 28', revenue: 2890, orders: 16, customers: 15 },
  { period: 'Dec 29', revenue: 4125, orders: 22, customers: 20 },
  { period: 'Dec 30', revenue: 3675, orders: 20, customers: 19 },
  { period: 'Dec 31', revenue: 5953, orders: 29, customers: 26 }
]

const mockProductRevenue: ProductRevenue[] = [
  {
    name: 'Content Strategy Masterclass',
    revenue: 13959,
    orders: 47,
    percentage: 59.4,
    color: '#E97460'
  },
  {
    name: 'Instagram Grid Planning Template',
    revenue: 5307,
    orders: 183,
    percentage: 22.6,
    color: '#6E9BD4'
  },
  {
    name: '1:1 Strategy Consultation',
    revenue: 4200,
    orders: 28,
    percentage: 17.9,
    color: '#B5C99A'
  }
]

export function RevenueAnalytics() {
  const [timeRange, setTimeRange] = useState('7days')

  const totalRevenue = mockProductRevenue.reduce((sum, p) => sum + p.revenue, 0)
  const totalOrders = mockProductRevenue.reduce((sum, p) => sum + p.orders, 0)
  const averageOrderValue = totalRevenue / totalOrders

  // Calculate growth metrics (comparing last 7 days to previous 7 days)
  const revenueGrowth = 18.4
  const ordersGrowth = 12.3
  const avgOrderGrowth = 5.4

  const maxRevenue = Math.max(...mockRevenueData.map(d => d.revenue))

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
            Revenue Analytics
          </h2>
          <p className="text-warm-text-secondary">
            Track your sales performance and revenue trends
          </p>
        </div>

        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40 border-warm-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7days">Last 7 Days</SelectItem>
            <SelectItem value="30days">Last 30 Days</SelectItem>
            <SelectItem value="90days">Last 90 Days</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Total Revenue</span>
            <DollarSign className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-accent mb-1">
            ${totalRevenue.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp className="w-3 h-3 text-green-600" />
            <span className="text-green-600 font-medium">+{revenueGrowth}%</span>
            <span className="text-warm-text-tertiary">vs previous period</span>
          </div>
        </Card>

        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Total Orders</span>
            <ShoppingCart className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary mb-1">
            {totalOrders}
          </div>
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp className="w-3 h-3 text-green-600" />
            <span className="text-green-600 font-medium">+{ordersGrowth}%</span>
            <span className="text-warm-text-tertiary">vs previous period</span>
          </div>
        </Card>

        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Avg. Order Value</span>
            <DollarSign className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary mb-1">
            ${averageOrderValue.toFixed(0)}
          </div>
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp className="w-3 h-3 text-green-600" />
            <span className="text-green-600 font-medium">+{avgOrderGrowth}%</span>
            <span className="text-warm-text-tertiary">vs previous period</span>
          </div>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card className="bg-white border-warm-border p-6 mb-6">
        <h3 className="text-lg font-semibold text-warm-text-primary mb-6">Revenue Over Time</h3>

        <div className="space-y-2">
          {mockRevenueData.map((data, index) => {
            const barWidth = (data.revenue / maxRevenue) * 100
            const isLastDay = index === mockRevenueData.length - 1

            return (
              <div key={data.period} className="flex items-center gap-4">
                <div className="w-16 text-xs text-warm-text-tertiary">{data.period}</div>
                <div className="flex-1">
                  <div className="relative h-10 bg-warm-card rounded overflow-hidden">
                    <div
                      className={`h-full ${isLastDay ? 'bg-warm-accent' : 'bg-warm-brown'} transition-all duration-300 flex items-center justify-end pr-3`}
                      style={{ width: `${barWidth}%` }}
                    >
                      <span className="text-xs font-medium text-white">
                        ${data.revenue.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="w-20 text-right">
                  <div className="text-sm font-medium text-warm-text-primary">{data.orders} orders</div>
                  <div className="text-xs text-warm-text-tertiary">{data.customers} customers</div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Revenue by Product */}
      <Card className="bg-white border-warm-border p-6">
        <h3 className="text-lg font-semibold text-warm-text-primary mb-6">Revenue by Product</h3>

        <div className="space-y-4">
          {mockProductRevenue.map((product) => (
            <div key={product.name}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: product.color }}
                  />
                  <span className="font-medium text-warm-text-primary">{product.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-bold text-warm-accent">${product.revenue.toLocaleString()}</div>
                  <div className="text-xs text-warm-text-tertiary">{product.orders} orders</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative h-2 bg-warm-card rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${product.percentage}%`,
                    backgroundColor: product.color
                  }}
                />
              </div>

              <div className="mt-1 text-xs text-warm-text-tertiary">
                {product.percentage}% of total revenue
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-6 pt-6 border-t border-warm-border">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-warm-text-primary">Total</span>
            <span className="text-xl font-bold text-warm-accent">${totalRevenue.toLocaleString()}</span>
          </div>
        </div>
      </Card>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <Card className="bg-warm-card border-warm-border p-5">
          <div className="flex items-center gap-3 mb-2">
            <Package className="w-5 h-5 text-warm-accent" />
            <span className="text-sm font-medium text-warm-text-primary">Best Selling Product</span>
          </div>
          <div className="font-semibold text-warm-text-primary">Instagram Grid Planning Template</div>
          <div className="text-xs text-warm-text-tertiary mt-1">183 orders</div>
        </Card>

        <Card className="bg-warm-card border-warm-border p-5">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-5 h-5 text-warm-accent" />
            <span className="text-sm font-medium text-warm-text-primary">Highest Revenue Product</span>
          </div>
          <div className="font-semibold text-warm-text-primary">Content Strategy Masterclass</div>
          <div className="text-xs text-warm-text-tertiary mt-1">$13,959 total revenue</div>
        </Card>

        <Card className="bg-warm-card border-warm-border p-5">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-5 h-5 text-warm-accent" />
            <span className="text-sm font-medium text-warm-text-primary">Total Customers</span>
          </div>
          <div className="font-semibold text-warm-text-primary">238 unique buyers</div>
          <div className="text-xs text-warm-text-tertiary mt-1">+42 this period</div>
        </Card>
      </div>
    </div>
  )
}
