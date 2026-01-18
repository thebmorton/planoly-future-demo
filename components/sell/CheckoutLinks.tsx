"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Link2, Plus, Copy, ExternalLink, Trash2, Check } from "lucide-react"

interface CheckoutLink {
  id: string
  productName: string
  productId: string
  slug: string
  url: string
  clicks: number
  conversions: number
  revenue: number
  createdAt: string
}

const mockLinks: CheckoutLink[] = [
  {
    id: '1',
    productName: 'Content Strategy Masterclass',
    productId: '1',
    slug: 'content-masterclass',
    url: 'planoly.co/shop/content-masterclass',
    clicks: 247,
    conversions: 47,
    revenue: 13959,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    productName: 'Instagram Grid Planning Template',
    productId: '2',
    slug: 'grid-template',
    url: 'planoly.co/shop/grid-template',
    clicks: 892,
    conversions: 183,
    revenue: 5307,
    createdAt: '2024-01-10'
  },
  {
    id: '3',
    productName: '1:1 Strategy Consultation',
    productId: '3',
    slug: 'consultation',
    url: 'planoly.co/shop/consultation',
    clicks: 156,
    conversions: 28,
    revenue: 4200,
    createdAt: '2024-01-20'
  }
]

const mockProducts = [
  { id: '1', name: 'Content Strategy Masterclass' },
  { id: '2', name: 'Instagram Grid Planning Template' },
  { id: '3', name: '1:1 Strategy Consultation' },
  { id: '4', name: 'Content Pillar Workbook' }
]

export function CheckoutLinks() {
  const [links, setLinks] = useState<CheckoutLink[]>(mockLinks)
  const [showLinkDialog, setShowLinkDialog] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    productId: '',
    slug: ''
  })

  const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0)
  const totalConversions = links.reduce((sum, link) => sum + link.conversions, 0)
  const totalRevenue = links.reduce((sum, link) => sum + link.revenue, 0)

  const handleOpenDialog = () => {
    setFormData({ productId: '', slug: '' })
    setShowLinkDialog(true)
  }

  const handleCloseDialog = () => {
    setShowLinkDialog(false)
  }

  const handleCreateLink = () => {
    const product = mockProducts.find(p => p.id === formData.productId)
    if (!product) return

    const newLink: CheckoutLink = {
      id: Date.now().toString(),
      productName: product.name,
      productId: formData.productId,
      slug: formData.slug || product.name.toLowerCase().replace(/\s+/g, '-'),
      url: `planoly.co/shop/${formData.slug || product.name.toLowerCase().replace(/\s+/g, '-')}`,
      clicks: 0,
      conversions: 0,
      revenue: 0,
      createdAt: new Date().toISOString().split('T')[0]
    }

    setLinks([newLink, ...links])
    handleCloseDialog()
  }

  const handleCopyLink = (link: CheckoutLink) => {
    navigator.clipboard.writeText(`https://${link.url}`)
    setCopiedId(link.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleDeleteLink = (id: string) => {
    if (confirm('Are you sure you want to delete this checkout link?')) {
      setLinks(links.filter(l => l.id !== id))
    }
  }

  const getConversionRate = (link: CheckoutLink) => {
    if (link.clicks === 0) return 0
    return ((link.conversions / link.clicks) * 100).toFixed(1)
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
            Checkout Links
          </h2>
          <p className="text-warm-text-secondary">
            {links.length} active links • {totalClicks.toLocaleString()} total clicks
          </p>
        </div>
        <Button
          onClick={handleOpenDialog}
          className="bg-warm-accent text-white hover:bg-warm-accent-hover"
        >
          <Plus className="w-4 h-4 mr-1" />
          Create Link
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Total Clicks</span>
            <Link2 className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary">{totalClicks.toLocaleString()}</div>
        </Card>
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Conversions</span>
            <Check className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary">{totalConversions}</div>
        </Card>
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Revenue from Links</span>
            <ExternalLink className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-accent">
            ${totalRevenue.toLocaleString()}
          </div>
        </Card>
      </div>

      {/* Links List */}
      <div className="space-y-3">
        {links.map((link) => (
          <Card key={link.id} className="bg-white border-warm-border p-5 hover:shadow-sm transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-warm-text-primary mb-1">{link.productName}</h4>

                <div className="flex items-center gap-2 mb-3">
                  <code className="text-sm text-warm-text-secondary bg-warm-card px-2 py-1 rounded">
                    {link.url}
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopyLink(link)}
                    className="h-7 px-2 text-warm-text-tertiary hover:text-warm-text-secondary"
                  >
                    {copiedId === link.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 mr-1 text-green-600" />
                        <span className="text-green-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <div className="text-xs text-warm-text-tertiary mb-0.5">Clicks</div>
                    <div className="text-lg font-bold text-warm-text-primary">{link.clicks}</div>
                  </div>
                  <div>
                    <div className="text-xs text-warm-text-tertiary mb-0.5">Conversions</div>
                    <div className="text-lg font-bold text-warm-text-primary">{link.conversions}</div>
                  </div>
                  <div>
                    <div className="text-xs text-warm-text-tertiary mb-0.5">Conv. Rate</div>
                    <div className="text-lg font-bold text-warm-accent">{getConversionRate(link)}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-warm-text-tertiary mb-0.5">Revenue</div>
                    <div className="text-lg font-bold text-warm-accent">${link.revenue.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-warm-border text-warm-text-secondary hover:bg-warm-card"
                >
                  <ExternalLink className="w-3.5 h-3.5 mr-1" />
                  Visit
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteLink(link.id)}
                  className="h-8 w-8 text-warm-text-tertiary hover:text-red-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {links.length === 0 && (
        <Card className="bg-warm-card border-warm-border p-12">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
              <Link2 className="w-8 h-8 text-warm-accent" />
            </div>
            <h3 className="text-xl font-serif font-normal text-warm-text-primary mb-2">
              No checkout links yet
            </h3>
            <p className="text-warm-text-secondary max-w-md mx-auto mb-4">
              Create shareable links for your products to track clicks and conversions
            </p>
            <Button
              onClick={handleOpenDialog}
              className="bg-warm-accent text-white hover:bg-warm-accent-hover"
            >
              <Plus className="w-4 h-4 mr-1" />
              Create First Link
            </Button>
          </div>
        </Card>
      )}

      {/* Create Link Dialog */}
      <Dialog open={showLinkDialog} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-lg bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-warm-text-primary">
              Create Checkout Link
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* Product Selection */}
            <div>
              <Label htmlFor="product" className="text-sm font-medium text-warm-text-primary">
                Select Product *
              </Label>
              <Select
                value={formData.productId}
                onValueChange={(value) => {
                  const product = mockProducts.find(p => p.id === value)
                  setFormData({
                    productId: value,
                    slug: product ? product.name.toLowerCase().replace(/\s+/g, '-') : ''
                  })
                }}
              >
                <SelectTrigger className="mt-1.5 border-warm-border focus:border-warm-accent">
                  <SelectValue placeholder="Choose a product" />
                </SelectTrigger>
                <SelectContent>
                  {mockProducts.map((product) => (
                    <SelectItem key={product.id} value={product.id}>
                      {product.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Custom Slug */}
            <div>
              <Label htmlFor="slug" className="text-sm font-medium text-warm-text-primary">
                Custom Link Slug
              </Label>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="text-sm text-warm-text-tertiary">planoly.co/shop/</span>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                  placeholder="custom-link-name"
                  className="flex-1 border-warm-border focus:border-warm-accent"
                />
              </div>
              <p className="text-xs text-warm-text-tertiary mt-1">
                Optional - a default slug will be generated from the product name
              </p>
            </div>

            {/* Preview */}
            {formData.productId && (
              <div className="bg-warm-card p-4 rounded-lg border border-warm-border">
                <div className="text-xs text-warm-text-tertiary mb-1">Link Preview</div>
                <code className="text-sm text-warm-text-primary">
                  https://planoly.co/shop/{formData.slug}
                </code>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-warm-border">
              <Button
                variant="outline"
                onClick={handleCloseDialog}
                className="border-warm-border text-warm-text-secondary hover:bg-warm-card"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateLink}
                disabled={!formData.productId}
                className="bg-warm-accent text-white hover:bg-warm-accent-hover disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Link
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
