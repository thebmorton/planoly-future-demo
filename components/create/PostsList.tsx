"use client"

import { useMemo } from "react"
import { Card } from "@/components/ui/card"
import { usePostsStore, Post } from "@/store/usePostsStore"
import { usePillarsStore } from "@/store/usePillarsStore"
import { Edit3, Trash2, Calendar, FileText } from "lucide-react"

interface PostsListProps {
  onEditPost: (post: Post) => void
}

export function PostsList({ onEditPost }: PostsListProps) {
  const posts = usePostsStore((state) => state.posts)
  const deletePost = usePostsStore((state) => state.deletePost)
  const pillars = usePillarsStore((state) => state.pillars)

  // Memoize filtered and sorted posts to prevent infinite re-renders
  const drafts = useMemo(() => {
    return posts.filter((post) => post.status === 'draft')
  }, [posts])

  const scheduled = useMemo(() => {
    return posts
      .filter((post) => post.status === 'scheduled')
      .sort((a, b) => {
        const dateA = new Date(`${a.scheduledDate} ${a.scheduledTime}`)
        const dateB = new Date(`${b.scheduledDate} ${b.scheduledTime}`)
        return dateA.getTime() - dateB.getTime()
      })
  }, [posts])

  const getPillarById = (id: string) => pillars.find((p) => p.id === id)

  const formatDate = (dateStr: string, timeStr: string) => {
    if (!dateStr) return "Not scheduled"
    const date = new Date(`${dateStr} ${timeStr || "00:00"}`)
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: timeStr ? "numeric" : undefined,
      minute: timeStr ? "2-digit" : undefined,
    })
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this post?")) {
      deletePost(id)
    }
  }

  const renderPost = (post: Post) => {
    const pillar = getPillarById(post.pillarId)

    return (
      <Card key={post.id} className="bg-white border-warm-border p-4 hover:shadow-sm transition-shadow">
        <div className="flex items-start gap-4">
          {/* Media Thumbnail or Pillar Color */}
          {post.mediaUrl ? (
            <img
              src={post.mediaUrl}
              alt="Post thumbnail"
              className="w-20 h-20 object-cover rounded flex-shrink-0"
            />
          ) : pillar ? (
            <div
              className="w-10 h-10 rounded-full flex-shrink-0 mt-1"
              style={{ backgroundColor: pillar.color }}
            />
          ) : null}

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex-1">
                <p className="text-sm font-medium text-warm-text-primary mb-1">
                  {pillar?.name || "Unknown Pillar"}
                </p>
                <p className="text-sm text-warm-text-secondary line-clamp-2">
                  {post.caption || "No caption"}
                </p>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <button
                  onClick={() => onEditPost(post)}
                  className="p-1.5 rounded-md hover:bg-warm-card text-warm-text-secondary hover:text-warm-text-primary transition-colors"
                  title="Edit post"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="p-1.5 rounded-md hover:bg-warm-card text-warm-text-secondary hover:text-red-500 transition-colors"
                  title="Delete post"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-warm-text-tertiary">
              {post.status === "scheduled" && post.scheduledDate && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(post.scheduledDate, post.scheduledTime)}
                </span>
              )}
              {post.hashtags && (
                <span className="truncate">{post.hashtags}</span>
              )}
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Scheduled Posts */}
      {scheduled.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-warm-accent" />
            <h2 className="text-xl font-semibold text-warm-text-primary">
              Scheduled Posts
            </h2>
            <span className="text-sm text-warm-text-tertiary">
              ({scheduled.length})
            </span>
          </div>
          <div className="grid gap-3">
            {scheduled.map(renderPost)}
          </div>
        </div>
      )}

      {/* Drafts */}
      {drafts.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-warm-accent" />
            <h2 className="text-xl font-semibold text-warm-text-primary">
              Drafts
            </h2>
            <span className="text-sm text-warm-text-tertiary">
              ({drafts.length})
            </span>
          </div>
          <div className="grid gap-3">
            {drafts.map(renderPost)}
          </div>
        </div>
      )}

      {/* Empty State */}
      {scheduled.length === 0 && drafts.length === 0 && (
        <Card className="bg-warm-card border-warm-border p-12">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-warm-accent" />
            </div>
            <h3 className="text-xl font-serif font-normal text-warm-text-primary mb-2">
              No Posts Yet
            </h3>
            <p className="text-warm-text-secondary max-w-md mx-auto">
              Create your first post using a template or start from scratch.
            </p>
          </div>
        </Card>
      )}
    </div>
  )
}
