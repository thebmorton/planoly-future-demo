"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Package, Plus, Edit2, Trash2, Copy, ExternalLink, X } from "lucide-react"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  status: 'active' | 'draft'
  sales: number
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Content Strategy Masterclass',
    description: 'Complete course on building a content strategy that drives growth. Includes templates, worksheets, and 1-on-1 support.',
    price: 297,
    image: 'https://via.placeholder.com/200x200/F5F1EE/6E655A?text=Course',
    category: 'Course',
    status: 'active',
    sales: 47
  },
  {
    id: '2',
    name: 'Instagram Grid Planning Template',
    description: 'Notion template for planning your Instagram grid 2-3 weeks ahead. Includes color coding and pillar tracking.',
    price: 29,
    image: 'https://via.placeholder.com/200x200/F5F1EE/6E655A?text=Template',
    category: 'Template',
    status: 'active',
    sales: 183
  },
  {
    id: '3',
    name: '1:1 Strategy Consultation',
    description: '90-minute deep dive into your content strategy. Get personalized recommendations and an action plan.',
    price: 150,
    image: 'https://via.placeholder.com/200x200/F5F1EE/6E655A?text=Consulting',
    category: 'Service',
    status: 'active',
    sales: 28
  },
  {
    id: '4',
    name: 'Content Pillar Workbook',
    description: 'Step-by-step guide to discovering and defining your content pillars. Digital PDF workbook.',
    price: 19,
    image: 'https://via.placeholder.com/200x200/F5F1EE/6E655A?text=Workbook',
    category: 'Digital Product',
    status: 'draft',
    sales: 0
  }
]

export function ProductCatalog() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [showProductDialog, setShowProductDialog] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    category: 'Course',
    status: 'draft' as 'active' | 'draft'
  })

  const activeProducts = products.filter(p => p.status === 'active')
  const draftProducts = products.filter(p => p.status === 'draft')
  const totalRevenue = products.reduce((sum, p) => sum + (p.price * p.sales), 0)

  const handleOpenDialog = (product?: Product) => {
    if (product) {
      setEditingProduct(product)
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price.toString(),
        image: product.image,
        category: product.category,
        status: product.status
      })
    } else {
      setEditingProduct(null)
      setFormData({
        name: '',
        description: '',
        price: '',
        image: '',
        category: 'Course',
        status: 'draft'
      })
    }
    setShowProductDialog(true)
  }

  const handleCloseDialog = () => {
    setShowProductDialog(false)
    setEditingProduct(null)
  }

  const handleSaveProduct = () => {
    if (editingProduct) {
      // Update existing product
      setProducts(products.map(p =>
        p.id === editingProduct.id
          ? { ...p, ...formData, price: parseFloat(formData.price) }
          : p
      ))
    } else {
      // Create new product
      const newProduct: Product = {
        id: Date.now().toString(),
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        image: formData.image || 'https://via.placeholder.com/200x200/F5F1EE/6E655A?text=Product',
        category: formData.category,
        status: formData.status,
        sales: 0
      }
      setProducts([...products, newProduct])
    }
    handleCloseDialog()
  }

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id))
    }
  }

  const handlePublishProduct = (id: string) => {
    setProducts(products.map(p =>
      p.id === id ? { ...p, status: 'active' as const } : p
    ))
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
            Product Catalog
          </h2>
          <p className="text-warm-text-secondary">
            {activeProducts.length} active products • ${totalRevenue.toLocaleString()} total revenue
          </p>
        </div>
        <Button
          onClick={() => handleOpenDialog()}
          className="bg-warm-accent text-white hover:bg-warm-accent-hover"
        >
          <Plus className="w-4 h-4 mr-1" />
          Add Product
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Active Products</span>
            <Package className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary">{activeProducts.length}</div>
        </Card>
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Total Sales</span>
            <Package className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary">
            {products.reduce((sum, p) => sum + p.sales, 0)}
          </div>
        </Card>
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Total Revenue</span>
            <Package className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-accent">
            ${totalRevenue.toLocaleString()}
          </div>
        </Card>
      </div>

      {/* Active Products */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-warm-text-primary mb-4">Active Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeProducts.map((product) => (
            <Card key={product.id} className="bg-white border-warm-border p-5 hover:shadow-sm transition-shadow">
              <div className="flex gap-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-semibold text-warm-text-primary">{product.name}</h4>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleOpenDialog(product)}
                        className="h-8 w-8 text-warm-text-tertiary hover:text-warm-text-secondary"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteProduct(product.id)}
                        className="h-8 w-8 text-warm-text-tertiary hover:text-red-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-warm-text-tertiary mb-2">{product.category}</p>
                  <p className="text-sm text-warm-text-secondary line-clamp-2 mb-3">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-warm-accent">${product.price}</div>
                      <div className="text-xs text-warm-text-tertiary">{product.sales} sales</div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-warm-border text-warm-text-secondary hover:bg-warm-card"
                    >
                      <ExternalLink className="w-3.5 h-3.5 mr-1" />
                      View
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Draft Products */}
      {draftProducts.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-warm-text-primary mb-4">Drafts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {draftProducts.map((product) => (
              <Card key={product.id} className="bg-warm-card border-warm-border p-5 opacity-75">
                <div className="flex gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-semibold text-warm-text-primary">{product.name}</h4>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenDialog(product)}
                          className="h-8 w-8 text-warm-text-tertiary hover:text-warm-text-secondary"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteProduct(product.id)}
                          className="h-8 w-8 text-warm-text-tertiary hover:text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-xs text-warm-text-tertiary mb-2">{product.category} • Draft</p>
                    <p className="text-sm text-warm-text-secondary line-clamp-2 mb-3">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-bold text-warm-text-secondary">${product.price}</div>
                      <Button
                        size="sm"
                        onClick={() => handlePublishProduct(product.id)}
                        className="bg-warm-accent text-white hover:bg-warm-accent-hover"
                      >
                        Publish
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {products.length === 0 && (
        <Card className="bg-warm-card border-warm-border p-12">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-warm-accent" />
            </div>
            <h3 className="text-xl font-serif font-normal text-warm-text-primary mb-2">
              No products yet
            </h3>
            <p className="text-warm-text-secondary max-w-md mx-auto mb-4">
              Create your first product to start selling through Instagram
            </p>
            <Button
              onClick={() => handleOpenDialog()}
              className="bg-warm-accent text-white hover:bg-warm-accent-hover"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add First Product
            </Button>
          </div>
        </Card>
      )}

      {/* Product Dialog */}
      <Dialog open={showProductDialog} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-2xl bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-warm-text-primary">
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* Product Name */}
            <div>
              <Label htmlFor="name" className="text-sm font-medium text-warm-text-primary">
                Product Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Content Strategy Masterclass"
                className="mt-1.5 border-warm-border focus:border-warm-accent"
              />
            </div>

            {/* Category and Price */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category" className="text-sm font-medium text-warm-text-primary">
                  Category *
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="mt-1.5 border-warm-border focus:border-warm-accent">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Course">Course</SelectItem>
                    <SelectItem value="Template">Template</SelectItem>
                    <SelectItem value="Service">Service</SelectItem>
                    <SelectItem value="Digital Product">Digital Product</SelectItem>
                    <SelectItem value="Physical Product">Physical Product</SelectItem>
                    <SelectItem value="Membership">Membership</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="price" className="text-sm font-medium text-warm-text-primary">
                  Price ($) *
                </Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="29"
                  className="mt-1.5 border-warm-border focus:border-warm-accent"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-sm font-medium text-warm-text-primary">
                Description *
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Complete course on building a content strategy that drives growth..."
                rows={3}
                className="mt-1.5 border-warm-border focus:border-warm-accent"
              />
            </div>

            {/* Image URL */}
            <div>
              <Label htmlFor="image" className="text-sm font-medium text-warm-text-primary">
                Product Image URL
              </Label>
              <Input
                id="image"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="https://example.com/product-image.jpg"
                className="mt-1.5 border-warm-border focus:border-warm-accent"
              />
              <p className="text-xs text-warm-text-tertiary mt-1">
                Optional - a placeholder will be used if left empty
              </p>
            </div>

            {/* Status */}
            <div>
              <Label htmlFor="status" className="text-sm font-medium text-warm-text-primary">
                Status
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value as 'active' | 'draft' })}
              >
                <SelectTrigger className="mt-1.5 border-warm-border focus:border-warm-accent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                </SelectContent>
              </Select>
            </div>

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
                onClick={handleSaveProduct}
                disabled={!formData.name || !formData.description || !formData.price}
                className="bg-warm-accent text-white hover:bg-warm-accent-hover disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editingProduct ? 'Save Changes' : 'Create Product'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
