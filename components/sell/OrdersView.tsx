"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { ShoppingCart, Search, Check, Clock, Package, X, Mail, User } from "lucide-react"

type OrderStatus = 'pending' | 'processing' | 'fulfilled' | 'cancelled'

interface Order {
  id: string
  orderNumber: string
  customerName: string
  customerEmail: string
  productName: string
  amount: number
  status: OrderStatus
  date: string
  paymentMethod: string
}

const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: '#ORD-1247',
    customerName: 'Sarah Mitchell',
    customerEmail: 'sarah.m@email.com',
    productName: 'Content Strategy Masterclass',
    amount: 297,
    status: 'fulfilled',
    date: '2024-12-28',
    paymentMethod: 'Credit Card'
  },
  {
    id: '2',
    orderNumber: '#ORD-1246',
    customerName: 'Jessica Chen',
    customerEmail: 'jchen@email.com',
    productName: 'Instagram Grid Planning Template',
    amount: 29,
    status: 'fulfilled',
    date: '2024-12-28',
    paymentMethod: 'PayPal'
  },
  {
    id: '3',
    orderNumber: '#ORD-1245',
    customerName: 'Alex Rivera',
    customerEmail: 'alex.r@email.com',
    productName: '1:1 Strategy Consultation',
    amount: 150,
    status: 'processing',
    date: '2024-12-27',
    paymentMethod: 'Credit Card'
  },
  {
    id: '4',
    orderNumber: '#ORD-1244',
    customerName: 'Maya Patel',
    customerEmail: 'maya.patel@email.com',
    productName: 'Content Strategy Masterclass',
    amount: 297,
    status: 'processing',
    date: '2024-12-27',
    paymentMethod: 'Credit Card'
  },
  {
    id: '5',
    orderNumber: '#ORD-1243',
    customerName: 'David Kim',
    customerEmail: 'dkim@email.com',
    productName: 'Instagram Grid Planning Template',
    amount: 29,
    status: 'pending',
    date: '2024-12-26',
    paymentMethod: 'PayPal'
  },
  {
    id: '6',
    orderNumber: '#ORD-1242',
    customerName: 'Emma Thompson',
    customerEmail: 'e.thompson@email.com',
    productName: '1:1 Strategy Consultation',
    amount: 150,
    status: 'fulfilled',
    date: '2024-12-25',
    paymentMethod: 'Credit Card'
  }
]

export function OrdersView() {
  const [orders, setOrders] = useState<Order[]>(mockOrders)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [showOrderDialog, setShowOrderDialog] = useState(false)

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.productName.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === 'all' || order.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const ordersByStatus = {
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    fulfilled: orders.filter(o => o.status === 'fulfilled').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length
  }

  const totalRevenue = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.amount, 0)

  const getStatusBadge = (status: OrderStatus) => {
    const variants = {
      pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      processing: 'bg-blue-100 text-blue-700 border-blue-200',
      fulfilled: 'bg-green-100 text-green-700 border-green-200',
      cancelled: 'bg-red-100 text-red-700 border-red-200'
    }

    const icons = {
      pending: Clock,
      processing: Package,
      fulfilled: Check,
      cancelled: X
    }

    const Icon = icons[status]

    return (
      <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${variants[status]}`}>
        <Icon className="w-3 h-3" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </div>
    )
  }

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order)
    setShowOrderDialog(true)
  }

  const handleUpdateStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(orders.map(o =>
      o.id === orderId ? { ...o, status: newStatus } : o
    ))
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus })
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
          Orders
        </h2>
        <p className="text-warm-text-secondary">
          {orders.length} total orders • ${totalRevenue.toLocaleString()} in revenue
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Pending</span>
            <Clock className="w-4 h-4 text-yellow-600" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary">{ordersByStatus.pending}</div>
        </Card>
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Processing</span>
            <Package className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary">{ordersByStatus.processing}</div>
        </Card>
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Fulfilled</span>
            <Check className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary">{ordersByStatus.fulfilled}</div>
        </Card>
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Total Revenue</span>
            <ShoppingCart className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-accent">${totalRevenue.toLocaleString()}</div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-text-tertiary" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search orders, customers, or products..."
            className="pl-9 border-warm-border focus:border-warm-accent"
          />
        </div>

        <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as OrderStatus | 'all')}>
          <SelectTrigger className="w-40 border-warm-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="fulfilled">Fulfilled</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders List */}
      <div className="space-y-3">
        {filteredOrders.map((order) => (
          <Card key={order.id} className="bg-white border-warm-border p-5 hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-sm font-medium text-warm-text-primary">{order.orderNumber}</span>
                  {getStatusBadge(order.status)}
                </div>

                <div className="grid grid-cols-2 gap-x-8 gap-y-1 mb-2">
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-warm-text-tertiary" />
                    <span className="text-sm text-warm-text-primary font-medium">{order.customerName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-warm-text-tertiary" />
                    <span className="text-sm text-warm-text-secondary">{order.customerEmail}</span>
                  </div>
                  <div className="text-sm text-warm-text-secondary">
                    {order.productName}
                  </div>
                  <div className="text-sm text-warm-text-tertiary">
                    {formatDate(order.date)}
                  </div>
                </div>

                <div className="text-lg font-bold text-warm-accent">${order.amount}</div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleViewOrder(order)}
                  className="border-warm-border text-warm-text-secondary hover:bg-warm-card"
                >
                  View Details
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredOrders.length === 0 && (
        <Card className="bg-warm-card border-warm-border p-12">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-warm-accent" />
            </div>
            <h3 className="text-xl font-serif font-normal text-warm-text-primary mb-2">
              No orders found
            </h3>
            <p className="text-warm-text-secondary max-w-md mx-auto">
              {searchQuery || statusFilter !== 'all'
                ? 'Try adjusting your filters or search query'
                : 'Your orders will appear here as customers make purchases'}
            </p>
          </div>
        </Card>
      )}

      {/* Order Details Dialog */}
      {selectedOrder && (
        <Dialog open={showOrderDialog} onOpenChange={setShowOrderDialog}>
          <DialogContent className="max-w-2xl bg-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-warm-text-primary">
                Order Details
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Order Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-mono text-lg font-medium text-warm-text-primary mb-1">
                    {selectedOrder.orderNumber}
                  </div>
                  <div className="text-sm text-warm-text-tertiary">
                    Placed on {formatDate(selectedOrder.date)}
                  </div>
                </div>
                {getStatusBadge(selectedOrder.status)}
              </div>

              {/* Customer Info */}
              <div className="bg-warm-card p-4 rounded-lg border border-warm-border">
                <h4 className="font-semibold text-warm-text-primary mb-3">Customer Information</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-warm-text-tertiary" />
                    <span className="text-sm text-warm-text-primary">{selectedOrder.customerName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-warm-text-tertiary" />
                    <span className="text-sm text-warm-text-secondary">{selectedOrder.customerEmail}</span>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="bg-warm-card p-4 rounded-lg border border-warm-border">
                <h4 className="font-semibold text-warm-text-primary mb-3">Order Items</h4>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-warm-text-primary">{selectedOrder.productName}</div>
                  <div className="font-bold text-warm-accent">${selectedOrder.amount}</div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-warm-card p-4 rounded-lg border border-warm-border">
                <h4 className="font-semibold text-warm-text-primary mb-3">Payment Information</h4>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-warm-text-tertiary">Payment Method</span>
                  <span className="text-warm-text-primary">{selectedOrder.paymentMethod}</span>
                </div>
              </div>

              {/* Update Status */}
              <div>
                <Label className="text-sm font-medium text-warm-text-primary mb-2 block">
                  Update Order Status
                </Label>
                <Select
                  value={selectedOrder.status}
                  onValueChange={(value) => handleUpdateStatus(selectedOrder.id, value as OrderStatus)}
                >
                  <SelectTrigger className="border-warm-border focus:border-warm-accent">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="fulfilled">Fulfilled</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-warm-border">
                <Button
                  variant="outline"
                  onClick={() => setShowOrderDialog(false)}
                  className="border-warm-border text-warm-text-secondary hover:bg-warm-card"
                >
                  Close
                </Button>
                <Button
                  className="bg-warm-accent text-white hover:bg-warm-accent-hover"
                >
                  <Mail className="w-4 h-4 mr-1" />
                  Email Customer
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
