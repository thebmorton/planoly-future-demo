"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { usePillarsStore } from "@/store/usePillarsStore"
import { usePostsStore, Post } from "@/store/usePostsStore"
import { useProfileStore } from "@/store/useProfileStore"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Upload, Sparkles, Loader2 } from "lucide-react"

interface PostCreatorProps {
  templateId: string | null
  editingPost?: Post | null
  onBack: () => void
  onSave?: () => void
}

export function PostCreator({ templateId, editingPost, onBack, onSave }: PostCreatorProps) {
  const pillars = usePillarsStore((state) => state.pillars) // All pillars for lookups
  const getActivePillars = usePillarsStore((state) => state.getActivePillars)
  const activePillars = getActivePillars() // Only active pillars for selector
  const posts = usePostsStore((state) => state.posts)
  const addPost = usePostsStore((state) => state.addPost)
  const updatePost = usePostsStore((state) => state.updatePost)
  const profile = useProfileStore((state) => state.profile)
  const { toast } = useToast()

  const [selectedPillar, setSelectedPillar] = useState<string | null>(editingPost?.pillarId || null)
  const [caption, setCaption] = useState(editingPost?.caption || "")
  const [hashtags, setHashtags] = useState(editingPost?.hashtags || "")
  const [scheduledDate, setScheduledDate] = useState(editingPost?.scheduledDate || "")
  const [scheduledTime, setScheduledTime] = useState(editingPost?.scheduledTime || "")
  const [mediaUrl, setMediaUrl] = useState(editingPost?.mediaUrl || "")
  const [isGeneratingCaption, setIsGeneratingCaption] = useState(false)

  const selectedPillarData = pillars.find((p) => p.id === selectedPillar)

  // Helper function to get pillar name by ID
  const getPillarName = (pillarId: string): string => {
    const pillar = pillars.find(p => p.id === pillarId)
    return pillar?.name || 'this pillar'
  }

  // Helper function to get next occurrence of a specific day
  const getNextDayOfWeek = (dayOfWeek: number): Date => {
    const today = new Date()
    const daysUntil = (dayOfWeek - today.getDay() + 7) % 7 || 7
    const nextDate = new Date(today)
    nextDate.setDate(today.getDate() + daysUntil)
    return nextDate
  }

  // Data-driven best time calculation
  const getBestTimeForPillar = (pillarId: string) => {
    console.log('📊 Calculating best time for pillar:', pillarId)

    // Filter posts by pillar and published status with engagement data
    const pillarPosts = posts.filter(p =>
      p.pillarId === pillarId &&
      p.status === 'published' &&
      p.likes !== undefined
    )

    console.log('📈 Found', pillarPosts.length, 'published posts with engagement data')

    // Not enough data - return default
    if (pillarPosts.length < 3) {
      const nextThursday = getNextDayOfWeek(4) // Thursday
      return {
        date: nextThursday.toISOString().split('T')[0],
        time: '14:00',
        reason: 'Default recommendation (not enough data yet - need at least 3 published posts)'
      }
    }

    // Analyze engagement by day of week and hour
    const performanceByTime: Record<string, { total: number, count: number }> = {}

    pillarPosts.forEach(post => {
      try {
        const postDateTime = new Date(post.scheduledDate + 'T' + post.scheduledTime)
        const dayOfWeek = postDateTime.getDay() // 0-6 (Sunday-Saturday)
        const hour = parseInt(post.scheduledTime.split(':')[0], 10)
        const key = `${dayOfWeek}-${hour}`

        // Calculate engagement: likes + (comments * 3) - weight comments higher
        const engagement = (post.likes || 0) + (post.comments || 0) * 3

        if (!performanceByTime[key]) {
          performanceByTime[key] = { total: 0, count: 0 }
        }
        performanceByTime[key].total += engagement
        performanceByTime[key].count += 1

        console.log(`📅 Post on ${dayOfWeek} at ${hour}:00 - Engagement: ${engagement}`)
      } catch (error) {
        console.error('Error parsing post date:', error)
      }
    })

    // Find best performing time slot
    let bestSlot = { day: 4, hour: 14, avgEngagement: 0 }

    Object.entries(performanceByTime).forEach(([key, data]) => {
      const avgEngagement = data.total / data.count
      if (avgEngagement > bestSlot.avgEngagement) {
        const [day, hour] = key.split('-').map(Number)
        bestSlot = { day, hour, avgEngagement }
      }
    })

    console.log('🎯 Best slot found:', bestSlot)

    // Calculate next occurrence of best day
    const nextBestDate = getNextDayOfWeek(bestSlot.day)

    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const pillarName = getPillarName(pillarId)

    return {
      date: nextBestDate.toISOString().split('T')[0],
      time: `${bestSlot.hour.toString().padStart(2, '0')}:00`,
      reason: `Your ${pillarName} posts perform best on ${dayNames[bestSlot.day]} at ${bestSlot.hour}:00 (avg ${Math.round(bestSlot.avgEngagement)} engagement)`
    }
  }

  // Auto-populate best time when pillar is selected
  useEffect(() => {
    if (selectedPillar && !scheduledDate && !editingPost) {
      console.log('🔮 Auto-populating best time for pillar:', selectedPillar)
      const bestTime = getBestTimeForPillar(selectedPillar)
      setScheduledDate(bestTime.date)
      setScheduledTime(bestTime.time)

      // Show toast notification with reasoning
      toast({
        title: "Best Time Suggested",
        description: bestTime.reason,
        duration: 5000,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPillar, scheduledDate, editingPost])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Convert to base64 for easy storage in localStorage
    const reader = new FileReader()
    reader.onloadend = () => {
      setMediaUrl(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleSuggestBestTime = () => {
    if (!selectedPillar) {
      alert('Please select a content pillar first')
      return
    }

    const bestTime = getBestTimeForPillar(selectedPillar)
    setScheduledDate(bestTime.date)
    setScheduledTime(bestTime.time)

    // Show toast notification with reasoning
    toast({
      title: "Best Time Suggested",
      description: bestTime.reason,
      duration: 5000,
    })

    console.log('💡 Best time suggested:', bestTime)
  }

  const handleGenerateCaption = async () => {
    if (!selectedPillar) {
      alert('Please select a content pillar first')
      return
    }

    console.log('🎨 Generating caption...', {
      pillarName: selectedPillarData?.name,
      hasProfile: !!profile
    })

    setIsGeneratingCaption(true)

    try {
      const response = await fetch('/api/generate-caption', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          pillarName: selectedPillarData?.name,
          pillarDescription: selectedPillarData?.description,
          existingCaption: caption || undefined,
          profile: profile
        }),
      })

      console.log('📡 API response status:', response.status)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate caption')
      }

      const data = await response.json()
      setCaption(data.caption)
    } catch (err) {
      const error = err as { message?: string }
      console.error('Error generating caption:', err)
      alert(error.message || 'Failed to generate caption. Please try again.')
    } finally {
      setIsGeneratingCaption(false)
    }
  }

  const handleSaveDraft = () => {
    if (!selectedPillar || !caption) return

    if (editingPost) {
      // Update existing post
      updatePost(editingPost.id, {
        pillarId: selectedPillar,
        caption,
        hashtags,
        scheduledDate,
        scheduledTime,
        mediaUrl,
        status: 'draft',
      })
    } else {
      // Create new draft
      addPost({
        pillarId: selectedPillar,
        caption,
        hashtags,
        scheduledDate,
        scheduledTime,
        mediaUrl,
        templateId,
        status: 'draft',
      })
    }

    onSave?.()
    onBack()
  }

  const handleSchedule = () => {
    if (!selectedPillar || !caption || !scheduledDate || !scheduledTime) return

    if (editingPost) {
      // Update existing post
      updatePost(editingPost.id, {
        pillarId: selectedPillar,
        caption,
        hashtags,
        scheduledDate,
        scheduledTime,
        mediaUrl,
        status: 'scheduled',
      })
    } else {
      // Create new scheduled post
      addPost({
        pillarId: selectedPillar,
        caption,
        hashtags,
        scheduledDate,
        scheduledTime,
        mediaUrl,
        templateId,
        status: 'scheduled',
      })
    }

    onSave?.()
    onBack()
  }

  return (
    <div className="flex flex-col h-full bg-warm-bg">
      {/* Header */}
      <div className="border-b border-warm-border bg-white px-8 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-warm-card rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-warm-text-secondary" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-serif font-normal text-warm-text-primary">
              {editingPost ? "Edit Post" : templateId === "blank" ? "Create Post" : `Create ${templateId?.replace(/-/g, " ")}`}
            </h1>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleSaveDraft}
              className="border-warm-border text-warm-text-primary hover:bg-warm-card"
            >
              Save Draft
            </Button>
            <Button
              onClick={handleSchedule}
              className="bg-warm-accent hover:bg-warm-accent-hover text-white"
              disabled={!selectedPillar || !caption || !scheduledDate || !scheduledTime}
            >
              {editingPost ? "Update Post" : "Schedule Post"}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto p-8">
          <div className="grid grid-cols-2 gap-8">
            {/* Left Column - Preview */}
            <div>
              <h2 className="text-lg font-semibold text-warm-text-primary mb-4">Preview</h2>
              <Card className="bg-white border-warm-border p-4 aspect-square flex items-center justify-center relative overflow-hidden">
                {mediaUrl ? (
                  <>
                    <img
                      src={mediaUrl}
                      alt="Post preview"
                      className="w-full h-full object-cover rounded"
                    />
                    <button
                      onClick={() => setMediaUrl("")}
                      className="absolute top-2 right-2 bg-warm-text-primary/80 hover:bg-warm-text-primary text-white rounded-full p-2 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </>
                ) : (
                  <label htmlFor="media-upload" className="cursor-pointer w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <Upload className="w-12 h-12 text-warm-text-tertiary mx-auto mb-3" />
                      <p className="text-sm text-warm-text-secondary">Upload media</p>
                      <p className="text-xs text-warm-text-tertiary mt-1">or drag and drop</p>
                    </div>
                    <input
                      id="media-upload"
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </Card>

              {/* Caption Preview */}
              {caption && (
                <Card className="bg-white border-warm-border p-4 mt-4">
                  <div className="flex items-start gap-3 mb-3">
                    {selectedPillarData && (
                      <div
                        className="w-8 h-8 rounded-full flex-shrink-0"
                        style={{ backgroundColor: selectedPillarData.color }}
                      />
                    )}
                    <div>
                      <p className="font-semibold text-sm text-warm-text-primary">Your Business</p>
                      <p className="text-xs text-warm-text-tertiary">Just now</p>
                    </div>
                  </div>
                  {mediaUrl && (
                    <img
                      src={mediaUrl}
                      alt="Post"
                      className="w-full rounded mb-3"
                    />
                  )}
                  <p className="text-sm text-warm-text-primary whitespace-pre-wrap">{caption}</p>
                </Card>
              )}
            </div>

            {/* Right Column - Form */}
            <div className="space-y-6">
              {/* Content Pillar Selection */}
              <div>
                <Label className="text-warm-text-primary font-medium mb-3 block">
                  Content Pillar *
                </Label>
                {activePillars.length > 0 ? (
                  <div className="grid gap-2">
                    {activePillars.map((pillar) => (
                      <button
                        key={pillar.id}
                        onClick={() => setSelectedPillar(pillar.id)}
                        className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                          selectedPillar === pillar.id
                            ? "border-warm-accent bg-warm-card"
                            : "border-warm-border hover:bg-warm-bg"
                        }`}
                      >
                        <div
                          className="w-6 h-6 rounded-full flex-shrink-0"
                          style={{ backgroundColor: pillar.color }}
                        />
                        <div className="flex-1 text-left">
                          <p className="font-medium text-warm-text-primary text-sm">{pillar.name}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <Card className="bg-warm-card border-warm-border p-4">
                    <p className="text-sm text-warm-text-secondary">
                      No active content pillars. Create pillars in the Strategy tab or check the Archive tab for archived pillars.
                    </p>
                  </Card>
                )}
              </div>

              {/* Caption */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label htmlFor="caption" className="text-warm-text-primary font-medium">
                    Caption *
                  </Label>
                  <Button
                    onClick={handleGenerateCaption}
                    disabled={isGeneratingCaption || !selectedPillar}
                    variant="outline"
                    size="sm"
                    className="border-warm-border text-warm-text-primary hover:bg-warm-card flex items-center gap-2"
                  >
                    {isGeneratingCaption ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" />
                    )}
                    {isGeneratingCaption ? 'Generating...' : 'Generate with AI'}
                  </Button>
                </div>
                <Textarea
                  id="caption"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Write your caption here..."
                  className="border-warm-border focus:border-warm-accent min-h-[200px]"
                />
                <p className="text-xs text-warm-text-tertiary mt-2">
                  {caption.length} characters
                </p>
              </div>

              {/* Hashtags */}
              <div>
                <Label htmlFor="hashtags" className="text-warm-text-primary font-medium mb-2 block">
                  Hashtags (optional)
                </Label>
                <Input
                  id="hashtags"
                  value={hashtags}
                  onChange={(e) => setHashtags(e.target.value)}
                  placeholder="#yourhashtags #gohere"
                  className="border-warm-border focus:border-warm-accent"
                />
              </div>

              {/* Scheduling */}
              <div>
                <Label className="text-warm-text-primary font-medium mb-3 block">
                  Schedule
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Input
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="border-warm-border focus:border-warm-accent"
                    />
                  </div>
                  <div>
                    <Input
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="border-warm-border focus:border-warm-accent"
                    />
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSuggestBestTime}
                  className="border-warm-border text-warm-text-primary hover:bg-warm-card mt-2 flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Suggest Best Time
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
