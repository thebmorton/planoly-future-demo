"use client"

import { useState, useMemo } from "react"
import { usePostsStore } from "@/store/usePostsStore"
import { usePillarsStore } from "@/store/usePillarsStore"
import { Card } from "@/components/ui/card"
import { Calendar, Clock, Upload, FileText, GripVertical } from "lucide-react"

export function QueueView() {
  const posts = usePostsStore((state) => state.posts)
  const updatePost = usePostsStore((state) => state.updatePost)
  const pillars = usePillarsStore((state) => state.pillars)

  const [draggedPost, setDraggedPost] = useState<string | null>(null)
  const [dragOverDate, setDragOverDate] = useState<string | null>(null)

  // Get all scheduled posts in chronological order (only future posts)
  const scheduledPosts = useMemo(() => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    return posts
      .filter((post) => {
        if (post.status !== 'scheduled') return false

        // Only include posts scheduled for today or future
        const postDate = new Date(post.scheduledDate)
        return postDate >= today
      })
      .sort((a, b) => {
        const dateA = new Date(`${a.scheduledDate} ${a.scheduledTime}`)
        const dateB = new Date(`${b.scheduledDate} ${b.scheduledTime}`)
        return dateA.getTime() - dateB.getTime()
      })
  }, [posts])

  // Generate next 60 days (starting from today)
  const futureDates = useMemo(() => {
    const dates = []
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()) // Normalize to midnight

    for (let i = 0; i < 60; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() + i)
      const dateStr = date.toISOString().split('T')[0]

      // Double-check we're not adding past dates (safety check)
      const checkDate = new Date(dateStr)
      if (checkDate >= today) {
        dates.push(dateStr)
      }
    }
    return dates
  }, [])

  // Group posts by date
  const postsByDate = useMemo(() => {
    const grouped: Record<string, typeof scheduledPosts> = {}
    scheduledPosts.forEach((post) => {
      if (post.scheduledDate) {
        if (!grouped[post.scheduledDate]) {
          grouped[post.scheduledDate] = []
        }
        grouped[post.scheduledDate].push(post)
      }
    })
    return grouped
  }, [scheduledPosts])

  const getPillarColor = (pillarId: string) => {
    return pillars.find((p) => p.id === pillarId)?.color || '#ddd'
  }

  const getPillarName = (pillarId: string) => {
    return pillars.find((p) => p.id === pillarId)?.name || 'Unknown'
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    // Check if it's today or tomorrow
    if (date.toDateString() === today.toDateString()) {
      return 'Today'
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow'
    }

    // Otherwise, show the full date
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
    })
  }

  const formatTime = (timeStr: string) => {
    if (!timeStr) return 'No time set'
    const [hours, minutes] = timeStr.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const hour12 = hour % 12 || 12
    return `${hour12}:${minutes} ${ampm}`
  }

  // Drag and drop handlers
  const handleDragStart = (postId: string) => {
    setDraggedPost(postId)
  }

  const handleDragOver = (e: React.DragEvent, dateStr: string) => {
    e.preventDefault()
    setDragOverDate(dateStr)
  }

  const handleDrop = (e: React.DragEvent, targetDate: string) => {
    e.preventDefault()

    if (!draggedPost) {
      setDraggedPost(null)
      setDragOverDate(null)
      return
    }

    const draggedPostObj = scheduledPosts.find((p) => p.id === draggedPost)
    if (!draggedPostObj) {
      setDraggedPost(null)
      setDragOverDate(null)
      return
    }

    // Get all posts on the target date
    const postsOnTargetDate = postsByDate[targetDate] || []

    // Calculate new time to maintain chronological order
    let newTime = draggedPostObj.scheduledTime

    if (postsOnTargetDate.length > 0) {
      // Find the last post's time and add 1 hour
      const lastPost = postsOnTargetDate[postsOnTargetDate.length - 1]
      if (lastPost.id !== draggedPost) {
        // Only adjust time if we're not already on this date
        const [hours, minutes] = lastPost.scheduledTime.split(':')
        let newHour = parseInt(hours) + 1

        // If we're past 23:00, reset to 00:00 the next day (edge case)
        if (newHour >= 24) {
          newHour = 0
        }

        newTime = `${String(newHour).padStart(2, '0')}:${minutes}`
      }
    } else {
      // No posts on this date, use a default time (9:00 AM)
      newTime = '09:00'
    }

    // Update the post's scheduled date and time
    updatePost(draggedPost, {
      scheduledDate: targetDate,
      scheduledTime: newTime
    })

    setDraggedPost(null)
    setDragOverDate(null)
  }

  const handleDragEnd = () => {
    setDraggedPost(null)
    setDragOverDate(null)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
          Scheduled Queue
        </h2>
        <p className="text-warm-text-secondary">
          {scheduledPosts.length} {scheduledPosts.length === 1 ? 'post' : 'posts'} in your queue • Drag posts to any date
        </p>
      </div>

      {futureDates.length > 0 ? (
        <div className="space-y-3">
          {futureDates.map((dateStr) => {
            // Additional safety check: skip past dates
            const checkDate = new Date(dateStr)
            const now = new Date()
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

            if (checkDate < today) {
              return null // Skip past dates
            }

            const dayPosts = postsByDate[dateStr] || []
            const isDragOver = dragOverDate === dateStr
            const hasContent = dayPosts.length > 0

            return (
              <div
                key={dateStr}
                onDragOver={(e) => handleDragOver(e, dateStr)}
                onDrop={(e) => handleDrop(e, dateStr)}
                className={`transition-all ${
                  isDragOver ? 'scale-[1.02]' : ''
                }`}
              >
                {/* Date header - always visible */}
                <div className={`flex items-center gap-3 mb-2 p-3 rounded-lg border-2 transition-all ${
                  isDragOver
                    ? 'border-warm-accent bg-blue-50'
                    : hasContent
                      ? 'border-transparent'
                      : 'border-dashed border-warm-border bg-warm-bg hover:bg-warm-card'
                }`}>
                  <Calendar className={`w-4 h-4 ${isDragOver ? 'text-warm-accent' : 'text-warm-text-tertiary'}`} />
                  <div className="flex-1">
                    <span className={`text-sm font-medium ${
                      isDragOver ? 'text-warm-accent' : hasContent ? 'text-warm-text-primary' : 'text-warm-text-tertiary'
                    }`}>
                      {formatDate(dateStr)}
                    </span>
                  </div>
                  {hasContent && (
                    <span className="text-xs text-warm-text-tertiary">
                      {dayPosts.length} {dayPosts.length === 1 ? 'post' : 'posts'}
                    </span>
                  )}
                  {!hasContent && (
                    <span className="text-xs text-warm-text-tertiary italic">
                      Drop here to schedule
                    </span>
                  )}
                </div>

                {/* Posts for this date */}
                {hasContent && (
                  <div className="space-y-2 ml-7 mb-2">
                    {dayPosts.map((post) => {
                      const isDragging = draggedPost === post.id

                      return (
                        <Card
                          key={post.id}
                          draggable
                          onDragStart={() => handleDragStart(post.id)}
                          onDragEnd={handleDragEnd}
                          className={`bg-white border-warm-border p-3 transition-all cursor-move group ${
                            isDragging ? 'opacity-50 scale-95' : 'hover:shadow-sm'
                          }`}
                        >
                          <div className="flex gap-3">
                            {/* Drag handle */}
                            <div className="flex items-center">
                              <GripVertical className="w-4 h-4 text-warm-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                            </div>

                            {/* Media thumbnail placeholder */}
                            <div className="w-16 h-20 bg-warm-card rounded-lg flex items-center justify-center flex-shrink-0">
                              <Upload className="w-5 h-5 text-warm-text-tertiary" />
                            </div>

                            {/* Post details */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-3 mb-1.5">
                                <div className="flex items-center gap-2">
                                  <div
                                    className="w-5 h-5 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: getPillarColor(post.pillarId) }}
                                    title={getPillarName(post.pillarId)}
                                  />
                                  <span className="text-xs font-medium text-warm-text-secondary">
                                    {getPillarName(post.pillarId)}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1 text-xs text-warm-text-tertiary">
                                  <Clock className="w-3.5 h-3.5" />
                                  {formatTime(post.scheduledTime)}
                                </div>
                              </div>

                              <p className="text-sm text-warm-text-primary line-clamp-2 mb-1">
                                {post.caption || 'No caption'}
                              </p>

                              {post.hashtags && (
                                <p className="text-xs text-warm-text-tertiary truncate">
                                  {post.hashtags}
                                </p>
                              )}
                            </div>
                          </div>
                        </Card>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        // Empty state
        <Card className="bg-warm-card border-warm-border p-12">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-warm-accent" />
            </div>
            <h3 className="text-xl font-serif font-normal text-warm-text-primary mb-2">
              No Posts in Queue
            </h3>
            <p className="text-warm-text-secondary max-w-md mx-auto">
              Schedule posts in the Create tab to build your content queue
            </p>
          </div>
        </Card>
      )}
    </div>
  )
}
