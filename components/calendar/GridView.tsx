"use client"

import { useState, useMemo } from "react"
import { usePostsStore } from "@/store/usePostsStore"
import { usePillarsStore } from "@/store/usePillarsStore"
import { Card } from "@/components/ui/card"
import { Upload, Info, GripVertical, Instagram } from "lucide-react"

// Mock Instagram posts (from user's actual Instagram feed - simulated)
const mockInstagramPosts = [
  {
    id: 'ig_1',
    image: 'https://via.placeholder.com/400x500/E97460/FFFFFF?text=Latest+Post',
    likes: 487,
    comments: 42
  },
  {
    id: 'ig_2',
    image: 'https://via.placeholder.com/400x500/6E9BD4/FFFFFF?text=Educational',
    likes: 392,
    comments: 31
  },
  {
    id: 'ig_3',
    image: 'https://via.placeholder.com/400x500/B5C99A/FFFFFF?text=Behind+Scenes',
    likes: 564,
    comments: 67
  },
  {
    id: 'ig_4',
    image: 'https://via.placeholder.com/400x500/E8D387/FFFFFF?text=Tips+%26+Tricks',
    likes: 421,
    comments: 38
  },
  {
    id: 'ig_5',
    image: 'https://via.placeholder.com/400x500/A36B6E/FFFFFF?text=Personal',
    likes: 318,
    comments: 52
  },
  {
    id: 'ig_6',
    image: 'https://via.placeholder.com/400x500/D1B5B6/FFFFFF?text=Community',
    likes: 456,
    comments: 44
  },
  {
    id: 'ig_7',
    image: 'https://via.placeholder.com/400x500/DDE1EC/FFFFFF?text=Strategy',
    likes: 398,
    comments: 36
  },
  {
    id: 'ig_8',
    image: 'https://via.placeholder.com/400x500/EAE4B7/FFFFFF?text=Tutorial',
    likes: 512,
    comments: 58
  },
  {
    id: 'ig_9',
    image: 'https://via.placeholder.com/400x500/EBC7BE/FFFFFF?text=Announcement',
    likes: 445,
    comments: 41
  }
]

export function GridView() {
  const posts = usePostsStore((state) => state.posts)
  const updatePost = usePostsStore((state) => state.updatePost)
  const pillars = usePillarsStore((state) => state.pillars)

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  // Get published posts (simulating "current grid" - in real app, these would be fetched from Instagram API)
  const publishedPosts = useMemo(() => {
    return posts
      .filter((post) => post.status === 'published')
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 9)
  }, [posts])

  // Get scheduled posts (future grid) - ALL posts in reverse chronological order
  const scheduledPosts = useMemo(() => {
    return posts
      .filter((post) => post.status === 'scheduled')
      .sort((a, b) => {
        const dateA = new Date(`${a.scheduledDate} ${a.scheduledTime}`)
        const dateB = new Date(`${b.scheduledDate} ${b.scheduledTime}`)
        // Reverse chronological - most recent first (simulating Instagram feed order)
        return dateB.getTime() - dateA.getTime()
      })
  }, [posts])

  // Get upcoming posts with media for Instagram grid preview
  const upcomingPostsWithMedia = useMemo(() => {
    return posts
      .filter(p => p.status === 'scheduled' && p.mediaUrl)
      .slice(0, 3) // Only show next 3 upcoming posts
  }, [posts])

  // Combine upcoming posts with existing Instagram feed
  const instagramGridPosts = useMemo(() => {
    const scheduledWithMedia = upcomingPostsWithMedia.map(post => {
      const pillar = pillars.find(p => p.id === post.pillarId)
      return {
        id: post.id,
        image: post.mediaUrl!,
        isScheduled: true,
        scheduledDate: post.scheduledDate,
        scheduledTime: post.scheduledTime,
        pillarColor: pillar?.color
      }
    })

    return [
      ...scheduledWithMedia,
      ...mockInstagramPosts.slice(0, 9 - upcomingPostsWithMedia.length)
    ]
  }, [upcomingPostsWithMedia, pillars])

  const getPillarColor = (pillarId: string) => {
    return pillars.find((p) => p.id === pillarId)?.color || '#ddd'
  }

  const getPillarName = (pillarId: string) => {
    return pillars.find((p) => p.id === pillarId)?.name || 'Unknown'
  }

  // Handle drag and drop for reordering the future grid
  const handleDragStart = (index: number) => {
    setDraggedIndex(index)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    setDragOverIndex(index)
  }

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()

    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null)
      setDragOverIndex(null)
      return
    }

    // Reorder the posts by swapping scheduled dates/times
    const draggedPost = scheduledPosts[draggedIndex]
    const targetPost = scheduledPosts[dropIndex]

    if (draggedPost && targetPost) {
      // Swap the scheduled dates and times
      updatePost(draggedPost.id, {
        scheduledDate: targetPost.scheduledDate,
        scheduledTime: targetPost.scheduledTime,
      })
      updatePost(targetPost.id, {
        scheduledDate: draggedPost.scheduledDate,
        scheduledTime: draggedPost.scheduledTime,
      })
    }

    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const renderGridCell = (post: typeof posts[0] | null, index: number, isDraggable: boolean = false) => {
    const isBeingDragged = draggedIndex === index
    const isDragOver = dragOverIndex === index

    if (!post) {
      return (
        <div
          key={`empty-${index}`}
          className="aspect-[4/5] bg-warm-card border-2 border-dashed border-warm-border rounded-lg flex items-center justify-center"
        >
          <Upload className="w-8 h-8 text-warm-text-tertiary" />
        </div>
      )
    }

    return (
      <div
        key={post.id}
        draggable={isDraggable}
        onDragStart={() => isDraggable && handleDragStart(index)}
        onDragOver={(e) => isDraggable && handleDragOver(e, index)}
        onDrop={(e) => isDraggable && handleDrop(e, index)}
        onDragEnd={handleDragEnd}
        className={`aspect-[4/5] bg-warm-card border-2 rounded-lg overflow-hidden relative group transition-all ${
          isDraggable ? 'cursor-move' : 'cursor-pointer'
        } ${
          isBeingDragged ? 'opacity-50 scale-95 border-warm-accent' : 'border-warm-border hover:border-warm-accent'
        } ${
          isDragOver && !isBeingDragged ? 'ring-2 ring-warm-accent ring-offset-2' : ''
        }`}
        title={post.caption}
      >
        {/* Media placeholder */}
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-warm-card to-warm-border">
          <Upload className="w-12 h-12 text-warm-text-tertiary opacity-30" />
        </div>

        {/* Drag handle (only visible on Future Grid) */}
        {isDraggable && (
          <div className="absolute top-2 right-2 bg-white/90 rounded p-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <GripVertical className="w-4 h-4 text-warm-text-secondary" />
          </div>
        )}

        {/* Pillar indicator */}
        <div className="absolute top-2 left-2">
          <div
            className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
            style={{ backgroundColor: getPillarColor(post.pillarId) }}
            title={getPillarName(post.pillarId)}
          />
        </div>

        {/* Hover overlay with caption preview */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all flex items-end p-3 opacity-0 group-hover:opacity-100">
          <p className="text-white text-xs line-clamp-4">
            {post.caption}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Instagram Grid Preview - How your feed will look with scheduled posts */}
      <Card className="bg-white border-warm-border p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Instagram className="w-5 h-5 text-warm-accent" />
          <h2 className="text-2xl font-serif font-normal text-warm-text-primary">
            Instagram Grid Preview
          </h2>
        </div>

        <p className="text-sm text-warm-text-secondary mb-6">
          See how your upcoming posts will appear on your feed (3x3 grid showing next 9 posts)
        </p>

        {/* 3x3 Grid */}
        <div className="grid grid-cols-3 gap-1 bg-warm-bg p-1 rounded-lg mb-4">
          {instagramGridPosts.map((post, index) => (
            <div
              key={post.id}
              className="aspect-square relative group overflow-hidden rounded"
            >
              <img
                src={post.image}
                alt={`Grid post ${index + 1}`}
                className="w-full h-full object-cover"
              />

              {/* Scheduled Badge */}
              {'isScheduled' in post && post.isScheduled && (
                <>
                  <div className="absolute inset-0 bg-warm-accent/10 border-2 border-warm-accent" />
                  <div className="absolute top-1 right-1">
                    <div
                      className="w-3 h-3 rounded-full border-2 border-white"
                      style={{ backgroundColor: post.pillarColor || '#E97460' }}
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-warm-text-primary/80 to-transparent p-2">
                    <div className="text-white text-xs font-medium">
                      Scheduled
                    </div>
                    <div className="text-white/80 text-[10px]">
                      {new Date(post.scheduledDate + 'T' + post.scheduledTime).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* Hover Stats (for published posts) */}
              {!('isScheduled' in post) && 'likes' in post && (
                <div className="absolute inset-0 bg-warm-text-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-sm font-semibold">{post.likes}</div>
                    <div className="text-xs">likes</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {upcomingPostsWithMedia.length > 0 && (
          <div className="p-3 bg-warm-card rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-warm-accent animate-pulse" />
              <p className="text-xs text-warm-text-secondary">
                <strong className="text-warm-text-primary">{upcomingPostsWithMedia.length}</strong> scheduled {upcomingPostsWithMedia.length === 1 ? 'post' : 'posts'} will appear at the top of your grid
              </p>
            </div>
          </div>
        )}

        {upcomingPostsWithMedia.length === 0 && (
          <div className="text-center">
            <p className="text-xs text-warm-text-tertiary">
              Schedule posts with media to see them in the preview
            </p>
          </div>
        )}
      </Card>

      {/* Info banner about collaboration posts */}
      <Card className="bg-blue-50 border-blue-200 p-4 mb-6 flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-blue-900 mb-1">
            About Instagram Grid Planning
          </h3>
          <p className="text-sm text-blue-800">
            Note: Instagram doesn't share collaboration posts via their API, so your actual grid may include posts not shown in the "Current Grid" below. Use the "Future Grid" to plan your upcoming aesthetic.
          </p>
        </div>
      </Card>

      {/* Future Grid - Shows ALL scheduled posts */}
      <div className="mb-12">
        <div className="mb-4">
          <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
            Your Instagram Grid
          </h2>
          <p className="text-sm text-warm-text-secondary">
            {scheduledPosts.length > 0
              ? `${scheduledPosts.length} scheduled ${scheduledPosts.length === 1 ? 'post' : 'posts'} (drag to reorder)`
              : 'Schedule posts to plan your grid aesthetic'}
          </p>
        </div>

        {scheduledPosts.length > 0 ? (
          <div className="grid grid-cols-3 gap-2">
            {scheduledPosts.map((post, i) => renderGridCell(post, i, true))}
          </div>
        ) : (
          <Card className="bg-warm-card border-warm-border p-12">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-warm-accent" />
              </div>
              <h3 className="text-lg font-semibold text-warm-text-primary mb-2">
                No Scheduled Posts Yet
              </h3>
              <p className="text-sm text-warm-text-secondary">
                Schedule posts in the Create tab to visualize your Instagram grid
              </p>
            </div>
          </Card>
        )}
      </div>

      {/* Current Grid - Last 9 published (shows what's actually on Instagram) */}
      {publishedPosts.length > 0 && (
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-warm-text-primary mb-1">
              Current Grid (Published)
            </h2>
            <p className="text-sm text-warm-text-secondary">
              Last 9 published posts
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }, (_, i) => renderGridCell(publishedPosts[i] || null, i, false))}
          </div>
        </div>
      )}

      {/* Pillar Legend */}
      {pillars.length > 0 && (
        <Card className="bg-white border-warm-border p-6 mt-8">
          <h3 className="text-sm font-semibold text-warm-text-primary mb-4">
            Content Pillars
          </h3>
          <div className="flex flex-wrap gap-4">
            {pillars.map((pillar) => (
              <div key={pillar.id} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full border border-warm-border"
                  style={{ backgroundColor: pillar.color }}
                />
                <span className="text-sm text-warm-text-secondary">{pillar.name}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
