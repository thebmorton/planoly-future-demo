"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MessageSquare, Plus, Edit2, Trash2, Copy, Check } from "lucide-react"

interface QuickReply {
  id: string
  title: string
  content: string
  category: 'general' | 'business' | 'support'
  usageCount: number
}

const mockQuickReplies: QuickReply[] = [
  {
    id: '1',
    title: 'Thank You',
    content: 'Thanks so much for your support! 💙 I really appreciate you being part of this community.',
    category: 'general',
    usageCount: 45
  },
  {
    id: '2',
    title: 'Coming Soon',
    content: 'Great question! I\'ll be posting more about this topic soon. Stay tuned! 🙌',
    category: 'general',
    usageCount: 32
  },
  {
    id: '3',
    title: 'Link in Bio',
    content: 'Check out the link in my bio for all the resources you need! Let me know if you have any questions.',
    category: 'business',
    usageCount: 28
  },
  {
    id: '4',
    title: 'Consulting Inquiry',
    content: 'Thanks for your interest! I offer 1:1 consulting sessions. DM me for details and pricing! 📧',
    category: 'business',
    usageCount: 19
  },
  {
    id: '5',
    title: 'Product Question',
    content: 'That\'s a great question about [product name]. You can find all the details on my website. Direct link: [URL]',
    category: 'support',
    usageCount: 15
  },
  {
    id: '6',
    title: 'Collaboration',
    content: 'I\'d love to collaborate! Please send me an email at [email] with your proposal and we can chat. ✨',
    category: 'business',
    usageCount: 12
  }
]

const categories = [
  { id: 'all', label: 'All Templates' },
  { id: 'general', label: 'General' },
  { id: 'business', label: 'Business' },
  { id: 'support', label: 'Support' }
]

export function QuickRepliesTab() {
  const [filter, setFilter] = useState<'all' | QuickReply['category']>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [showNewReply, setShowNewReply] = useState(false)
  const [newReply, setNewReply] = useState({ title: '', content: '', category: 'general' as QuickReply['category'] })

  const filteredReplies = mockQuickReplies
    .filter((reply) => filter === 'all' || reply.category === filter)
    .filter((reply) =>
      searchQuery === '' ||
      reply.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reply.content.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => b.usageCount - a.usageCount)

  const handleCopy = (id: string, content: string) => {
    navigator.clipboard.writeText(content)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleSaveNew = () => {
    // In real app, would save to store/API
    setShowNewReply(false)
    setNewReply({ title: '', content: '', category: 'general' })
  }

  const getCategoryColor = (category: QuickReply['category']) => {
    switch (category) {
      case 'general': return 'bg-blue-100 text-blue-700'
      case 'business': return 'bg-purple-100 text-purple-700'
      case 'support': return 'bg-green-100 text-green-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
            Quick Replies
          </h2>
          <p className="text-warm-text-secondary">
            Save time with pre-written responses for common questions
          </p>
        </div>
        <Button
          onClick={() => setShowNewReply(true)}
          className="bg-warm-accent text-white hover:bg-warm-accent-hover"
        >
          <Plus className="w-4 h-4 mr-1" />
          New Reply
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="bg-white border-warm-border p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Category Filters */}
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={filter === cat.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter(cat.id as typeof filter)}
                className={filter === cat.id
                  ? 'bg-warm-accent text-white hover:bg-warm-accent/90'
                  : 'border-warm-border text-warm-text-secondary hover:bg-warm-card'}
              >
                {cat.label}
              </Button>
            ))}
          </div>

          {/* Search */}
          <div className="flex-1">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates..."
              className="border-warm-border focus-visible:ring-warm-accent"
            />
          </div>
        </div>
      </Card>

      {/* New Reply Form */}
      {showNewReply && (
        <Card className="bg-warm-card border-warm-accent border-2 p-6 mb-6">
          <h3 className="text-lg font-semibold text-warm-text-primary mb-4">
            Create New Quick Reply
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-warm-text-secondary mb-1.5 block">
                Template Name
              </label>
              <Input
                value={newReply.title}
                onChange={(e) => setNewReply({ ...newReply, title: e.target.value })}
                placeholder="e.g., Product Inquiry"
                className="border-warm-border focus-visible:ring-warm-accent"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-warm-text-secondary mb-1.5 block">
                Message
              </label>
              <Textarea
                value={newReply.content}
                onChange={(e) => setNewReply({ ...newReply, content: e.target.value })}
                placeholder="Type your response template..."
                rows={4}
                className="border-warm-border focus-visible:ring-warm-accent resize-none"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-warm-text-secondary mb-1.5 block">
                Category
              </label>
              <div className="flex gap-2">
                {(['general', 'business', 'support'] as const).map((cat) => (
                  <Button
                    key={cat}
                    variant={newReply.category === cat ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setNewReply({ ...newReply, category: cat })}
                    className={newReply.category === cat
                      ? 'bg-warm-accent text-white hover:bg-warm-accent/90'
                      : 'border-warm-border text-warm-text-secondary hover:bg-warm-card'}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </Button>
                ))}
              </div>
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <Button
                variant="outline"
                onClick={() => {
                  setShowNewReply(false)
                  setNewReply({ title: '', content: '', category: 'general' })
                }}
                className="border-warm-border text-warm-text-secondary hover:bg-warm-card"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveNew}
                disabled={!newReply.title || !newReply.content}
                className="bg-warm-accent text-white hover:bg-warm-accent-hover"
              >
                Save Template
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Quick Replies Grid */}
      {filteredReplies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredReplies.map((reply) => (
            <Card key={reply.id} className="bg-white border-warm-border p-5 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-warm-text-primary">{reply.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getCategoryColor(reply.category)}`}>
                    {reply.category}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-warm-text-tertiary hover:text-warm-text-secondary hover:bg-warm-card"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-warm-text-tertiary hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              <p className="text-sm text-warm-text-secondary mb-4 leading-relaxed">
                {reply.content}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-warm-border">
                <span className="text-xs text-warm-text-tertiary">
                  Used {reply.usageCount} times
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy(reply.id, reply.content)}
                  className="border-warm-border text-warm-text-secondary hover:bg-warm-card"
                >
                  {copiedId === reply.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 mr-1" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="bg-warm-card border-warm-border p-12">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-warm-accent" />
            </div>
            <h3 className="text-xl font-serif font-normal text-warm-text-primary mb-2">
              {searchQuery ? 'No matches found' : 'No quick replies yet'}
            </h3>
            <p className="text-warm-text-secondary max-w-md mx-auto mb-4">
              {searchQuery
                ? 'Try adjusting your search or filters'
                : 'Create your first quick reply template to save time responding to common questions'
              }
            </p>
            {!searchQuery && (
              <Button
                onClick={() => setShowNewReply(true)}
                className="bg-warm-accent text-white hover:bg-warm-accent-hover"
              >
                <Plus className="w-4 h-4 mr-1" />
                Create First Template
              </Button>
            )}
          </div>
        </Card>
      )}
    </div>
  )
}
