"use client"

import { useState, useMemo, useRef } from "react"
import { usePostsStore } from "@/store/usePostsStore"
import { usePillarsStore } from "@/store/usePillarsStore"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, GripVertical } from "lucide-react"

export function CalendarView() {
  const [weekOffset, setWeekOffset] = useState(0) // How many weeks to offset from current week
  const posts = usePostsStore((state) => state.posts)
  const updatePost = usePostsStore((state) => state.updatePost)
  const pillars = usePillarsStore((state) => state.pillars)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const [draggedPost, setDraggedPost] = useState<string | null>(null)
  const [dragOverDate, setDragOverDate] = useState<string | null>(null)

  // Get start of current week (Sunday)
  const getWeekStart = (date: Date) => {
    const d = new Date(date)
    const day = d.getDay()
    d.setDate(d.getDate() - day)
    d.setHours(0, 0, 0, 0)
    return d
  }

  // Get the start of the week that contains today
  const currentWeekStart = getWeekStart(new Date())

  // Calculate weeks to display (8 weeks total, current week is 2nd)
  const weeksToDisplay = 8
  const startWeekOffset = weekOffset - 1 // Current week should be 2nd row

  const weeks = useMemo(() => {
    const result = []
    for (let i = 0; i < weeksToDisplay; i++) {
      const weekStart = new Date(currentWeekStart)
      weekStart.setDate(weekStart.getDate() + (startWeekOffset + i) * 7)

      const days = []
      for (let j = 0; j < 7; j++) {
        const day = new Date(weekStart)
        day.setDate(day.getDate() + j)
        days.push(day)
      }
      result.push(days)
    }
    return result
  }, [weekOffset])

  // Filter scheduled posts
  const scheduledPosts = useMemo(() => {
    return posts.filter((post) => post.status === 'scheduled')
  }, [posts])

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

  const handleScrollUp = () => {
    setWeekOffset(weekOffset - 4)
  }

  const handleScrollDown = () => {
    setWeekOffset(weekOffset + 4)
  }

  const handleToday = () => {
    setWeekOffset(0)
  }

  const getPillarColor = (pillarId: string) => {
    return pillars.find((p) => p.id === pillarId)?.color || '#ddd'
  }

  // Drag and drop handlers
  const handleDragStart = (postId: string) => {
    setDraggedPost(postId)
  }

  const handleDragOver = (e: React.DragEvent, dateStr: string) => {
    e.preventDefault()

    // Don't allow dragging to past dates (but today is OK)
    const targetDate = new Date(dateStr)
    if (isPastDate(targetDate)) {
      return
    }

    setDragOverDate(dateStr)
  }

  const handleDrop = (e: React.DragEvent, dateStr: string) => {
    e.preventDefault()

    if (!draggedPost) {
      setDraggedPost(null)
      setDragOverDate(null)
      return
    }

    // Don't allow dropping on past dates (but today is OK)
    const targetDate = new Date(dateStr)
    if (isPastDate(targetDate)) {
      setDraggedPost(null)
      setDragOverDate(null)
      return
    }

    // Update the post's scheduled date
    updatePost(draggedPost, { scheduledDate: dateStr })

    setDraggedPost(null)
    setDragOverDate(null)
  }

  const handleDragEnd = () => {
    setDraggedPost(null)
    setDragOverDate(null)
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isPastDate = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const checkDate = new Date(date)
    checkDate.setHours(0, 0, 0, 0)
    return checkDate < today
  }

  const isCurrentWeek = (weekIndex: number) => {
    return weekIndex === 1 // 2nd row (0-indexed)
  }

  const renderDay = (date: Date, weekIndex: number) => {
    const dateStr = date.toISOString().split('T')[0]
    const dayPosts = postsByDate[dateStr] || []
    const isDragOver = dragOverDate === dateStr
    const today = isToday(date)
    const past = isPastDate(date)
    const currentWeek = isCurrentWeek(weekIndex)

    return (
      <div
        key={dateStr}
        onDragOver={(e) => !past && handleDragOver(e, dateStr)}
        onDrop={(e) => !past && handleDrop(e, dateStr)}
        className={`min-h-[140px] border border-warm-border p-3 transition-all ${
          past
            ? 'bg-gray-50 opacity-50 cursor-not-allowed'
            : currentWeek
              ? 'bg-warm-bg'
              : 'bg-white'
        } ${
          today ? 'ring-2 ring-warm-accent ring-inset' : ''
        } ${
          isDragOver && !past ? 'bg-blue-50 border-warm-accent' : ''
        }`}
      >
        <div className={`text-sm font-medium mb-3 ${
          today ? 'text-warm-accent' : past ? 'text-gray-400 line-through' : 'text-warm-text-primary'
        }`}>
          {date.getDate()}
        </div>

        {/* Posts for this day */}
        <div className="space-y-2">
          {dayPosts.map((post) => (
            <div
              key={post.id}
              draggable
              onDragStart={() => handleDragStart(post.id)}
              onDragEnd={handleDragEnd}
              className={`flex items-center gap-2 text-xs p-2 rounded bg-warm-card hover:bg-warm-border transition-colors cursor-move group ${
                draggedPost === post.id ? 'opacity-50 scale-95' : ''
              }`}
              title={post.caption}
            >
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: getPillarColor(post.pillarId) }}
              />
              <div className="flex-1 min-w-0">
                <div className="text-warm-text-tertiary mb-0.5">{post.scheduledTime}</div>
                <div className="truncate text-warm-text-secondary">{post.caption.substring(0, 30)}...</div>
              </div>
              <GripVertical className="w-3 h-3 text-warm-text-tertiary opacity-0 group-hover:opacity-100 flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto flex flex-col h-full">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-serif font-normal text-warm-text-primary">
            Weekly View
          </h2>
          <p className="text-sm text-warm-text-secondary">
            Drag posts between dates to reschedule
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handleToday}
            className="border-warm-border text-warm-text-primary hover:bg-warm-card"
          >
            Today
          </Button>
          <Button
            variant="outline"
            onClick={handleScrollUp}
            className="border-warm-border text-warm-text-primary hover:bg-warm-card"
          >
            ↑ Earlier
          </Button>
          <Button
            variant="outline"
            onClick={handleScrollDown}
            className="border-warm-border text-warm-text-primary hover:bg-warm-card"
          >
            ↓ Later
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div ref={scrollContainerRef} className="flex-1 overflow-auto">
        <Card className="bg-white border-warm-border overflow-hidden">
          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-warm-border sticky top-0 bg-warm-bg z-10">
            {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
              <div
                key={day}
                className="px-4 py-3 text-center text-sm font-semibold text-warm-text-secondary border-r border-warm-border last:border-r-0"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar weeks */}
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="grid grid-cols-7 border-b border-warm-border last:border-b-0">
              {week.map((day) => renderDay(day, weekIndex))}
            </div>
          ))}
        </Card>
      </div>

      {/* Empty state */}
      {scheduledPosts.length === 0 && (
        <Card className="bg-warm-card border-warm-border p-8 mt-6">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mx-auto mb-3">
              <Upload className="w-6 h-6 text-warm-accent" />
            </div>
            <h3 className="text-lg font-semibold text-warm-text-primary mb-1">
              No Scheduled Posts
            </h3>
            <p className="text-sm text-warm-text-secondary">
              Posts you schedule in the Create tab will appear here
            </p>
          </div>
        </Card>
      )}
    </div>
  )
}
