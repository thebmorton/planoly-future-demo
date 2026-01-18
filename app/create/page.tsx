"use client"

import { useState } from "react"
import { TemplateSelector } from "@/components/create/TemplateSelector"
import { PostCreator } from "@/components/create/PostCreator"
import { PostsList } from "@/components/create/PostsList"
import { Post } from "@/store/usePostsStore"

export default function CreatePage() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [showPostCreator, setShowPostCreator] = useState(false)
  const [editingPost, setEditingPost] = useState<Post | null>(null)

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId)
    setEditingPost(null)
    setShowPostCreator(true)
  }

  const handleStartBlank = () => {
    setSelectedTemplate("blank")
    setEditingPost(null)
    setShowPostCreator(true)
  }

  const handleEditPost = (post: Post) => {
    setEditingPost(post)
    setSelectedTemplate(null)
    setShowPostCreator(true)
  }

  const handleBack = () => {
    setShowPostCreator(false)
    setSelectedTemplate(null)
    setEditingPost(null)
  }

  if (showPostCreator) {
    return (
      <PostCreator
        templateId={selectedTemplate}
        editingPost={editingPost}
        onBack={handleBack}
      />
    )
  }

  return (
    <div className="flex flex-col h-full bg-warm-bg">
      {/* Page Header */}
      <div className="border-b border-warm-border bg-white px-8 py-6">
        <div>
          <h1 className="text-4xl font-serif font-normal text-warm-text-primary mb-2">
            Create Content
          </h1>
          <p className="text-warm-text-secondary">
            Choose a template to get started, or start from scratch
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto p-8">
        <div className="space-y-12">
          {/* Template Selector */}
          <TemplateSelector
            onSelectTemplate={handleTemplateSelect}
            onStartBlank={handleStartBlank}
          />

          {/* Posts List */}
          <PostsList onEditPost={handleEditPost} />
        </div>
      </div>
    </div>
  )
}
