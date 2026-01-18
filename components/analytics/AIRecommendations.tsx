"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, TrendingUp, Target, Lightbulb, AlertCircle, CheckCircle2, RefreshCw } from "lucide-react"
import { usePostsStore } from "@/store/usePostsStore"

interface RecommendationAction {
  label: string
  route: string
  icon?: React.ReactNode
}

interface Recommendation {
  id: string
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  category: string
  actions?: RecommendationAction[]
}

// Legacy interface for backwards compatibility
interface LegacyRecommendation {
  id: string
  type: 'opportunity' | 'suggestion' | 'warning' | 'trend'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  pillar?: string
}

interface TrendingTopic {
  topic: string
  growth: number
  relevance: number
}

interface ContentGap {
  pillar: string
  gap: string
  opportunity: string
  color: string
}

const mockTrendingTopics: TrendingTopic[] = [
  { topic: 'Content Pillars Strategy', growth: 127, relevance: 95 },
  { topic: 'Instagram Grid Planning', growth: 89, relevance: 92 },
  { topic: 'Batch Content Creation', growth: 76, relevance: 88 },
  { topic: 'Engagement Strategies 2025', growth: 64, relevance: 85 },
  { topic: 'Creator Monetization', growth: 58, relevance: 78 }
]

const mockContentGaps: ContentGap[] = [
  {
    pillar: 'Educational',
    gap: 'Advanced strategy tutorials',
    opportunity: 'Create a 3-part series on advanced content planning techniques',
    color: '#E97460'
  },
  {
    pillar: 'Personal',
    gap: 'Day-in-the-life content',
    opportunity: 'Share your daily routine and content creation workflow',
    color: '#6E9BD4'
  },
  {
    pillar: 'Community',
    gap: 'User-generated content',
    opportunity: 'Feature follower success stories and testimonials',
    color: '#B5C99A'
  }
]

export function AIRecommendations() {
  const router = useRouter()
  const posts = usePostsStore((state) => state.posts)
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Auto-run insights on page load if enough data
  useEffect(() => {
    // Auto-generate if enough data and no existing recommendations
    if (posts.length >= 5 && recommendations.length === 0 && !error && !isLoading) {
      console.log('🚀 Auto-generating insights on page load with', posts.length, 'posts')
      generateInsights()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [posts.length]) // Only depend on posts.length to avoid infinite loops

  const generateInsights = async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Prepare analytics data from posts
      const totalLikes = posts.reduce((sum, post) => sum + (post.likes || 0), 0)
      const totalComments = posts.reduce((sum, post) => sum + (post.comments || 0), 0)
      const totalEngagement = totalLikes + totalComments
      const avgEngagement = posts.length > 0 ? (totalEngagement / posts.length / 1000 * 100).toFixed(1) : '0'

      const response = await fetch('/api/generate-insights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          posts: posts.slice(0, 10), // Send top 10 posts
          audienceData: {
            followerGrowth: '+12.5% this month'
          },
          engagementMetrics: {
            averageEngagement: avgEngagement,
            totalLikes,
            totalComments
          }
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate insights')
      }

      const data = await response.json()
      setRecommendations(data.insights || [])
    } catch (err) {
      console.error('Error generating insights:', err)
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate AI insights. Please try again.'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  // Convert new recommendation format to legacy format for UI compatibility
  const getLegacyType = (category: string): LegacyRecommendation['type'] => {
    if (category.toLowerCase().includes('timing')) return 'trend'
    if (category.toLowerCase().includes('content')) return 'opportunity'
    if (category.toLowerCase().includes('engagement')) return 'suggestion'
    return 'suggestion'
  }

  const legacyRecommendations: LegacyRecommendation[] = recommendations.map(rec => ({
    id: rec.id,
    type: getLegacyType(rec.category),
    title: rec.title,
    description: rec.description,
    impact: rec.priority,
    pillar: rec.category
  }))

  const getTypeIcon = (type: LegacyRecommendation['type']) => {
    switch (type) {
      case 'opportunity':
        return <Target className="w-4 h-4" />
      case 'trend':
        return <TrendingUp className="w-4 h-4" />
      case 'suggestion':
        return <Lightbulb className="w-4 h-4" />
      case 'warning':
        return <AlertCircle className="w-4 h-4" />
    }
  }

  const getTypeColor = (type: Recommendation['type']) => {
    switch (type) {
      case 'opportunity':
        return 'bg-green-100 text-green-700 border-green-200'
      case 'trend':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'suggestion':
        return 'bg-purple-100 text-purple-700 border-purple-200'
      case 'warning':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200'
    }
  }

  const getImpactBadge = (impact: Recommendation['impact']) => {
    const colors = {
      high: 'bg-warm-accent text-white',
      medium: 'bg-warm-brown text-white',
      low: 'bg-warm-border text-warm-text-secondary'
    }

    return (
      <Badge className={`${colors[impact]} border-0`}>
        {impact.charAt(0).toUpperCase() + impact.slice(1)} Impact
      </Badge>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-6 h-6 text-warm-accent" />
          <h2 className="text-2xl font-serif font-normal text-warm-text-primary">
            AI-Powered Insights
          </h2>
        </div>
        <p className="text-warm-text-secondary">
          Personalized recommendations to optimize your content strategy
        </p>
      </div>

      {/* Generate Insights CTA or AI Summary */}
      {recommendations.length === 0 && !isLoading && !error ? (
        <Card className="bg-gradient-to-br from-warm-accent/10 to-warm-brown/10 border-warm-accent/20 p-8 mb-6">
          <div className="text-center">
            <div className="flex-shrink-0 w-16 h-16 rounded-full bg-warm-accent flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-warm-text-primary mb-2">
              Get AI-Powered Recommendations
            </h3>
            <p className="text-sm text-warm-text-secondary mb-6 max-w-md mx-auto">
              Analyze your content performance and get personalized insights to optimize your strategy
            </p>
            <Button
              onClick={generateInsights}
              className="bg-warm-accent hover:bg-warm-accent-hover text-white"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Insights
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="bg-gradient-to-br from-warm-accent/10 to-warm-brown/10 border-warm-accent/20 p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-warm-accent flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-warm-text-primary">
                  AI-Generated Insights
                </h3>
                <Button
                  onClick={generateInsights}
                  disabled={isLoading}
                  variant="outline"
                  size="sm"
                  className="border-warm-border hover:bg-warm-card"
                >
                  <RefreshCw className={`w-3 h-3 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
              </div>
              <p className="text-sm text-warm-text-secondary mb-4">
                Based on your recent performance data, here are the top opportunities to improve your content strategy.
              </p>
              {recommendations.length > 0 && (
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-warm-text-secondary">
                    <strong className="text-warm-text-primary">{recommendations.length} recommendations</strong> identified
                  </span>
                </div>
              )}
            </div>
          </div>
        </Card>
      )}

      {/* Error State */}
      {error && (
        <Card className="bg-red-50 border-red-200 p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-red-900 mb-1">Error Generating Insights</h4>
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Recommendations */}
      {legacyRecommendations.length > 0 && !isLoading && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-warm-text-primary mb-4">
            Personalized Recommendations
          </h3>

          <div className="space-y-3">
            {legacyRecommendations.map((rec) => (
              <Card key={rec.id} className="bg-white border-warm-border p-5 hover:shadow-sm transition-shadow">
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full ${getTypeColor(rec.type)} flex items-center justify-center`}>
                    {getTypeIcon(rec.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h4 className="font-semibold text-warm-text-primary">{rec.title}</h4>
                      {getImpactBadge(rec.impact)}
                    </div>

                    <p className="text-sm text-warm-text-secondary mb-3">
                      {rec.description}
                    </p>

                    <div className="flex items-center gap-3">
                      {rec.pillar && (
                        <div className="text-xs text-warm-text-tertiary">
                          Category: <span className="font-medium text-warm-accent">{rec.pillar}</span>
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    {recommendations.find(r => r.id === rec.id)?.actions && recommendations.find(r => r.id === rec.id)!.actions!.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-warm-border flex gap-2">
                        {recommendations.find(r => r.id === rec.id)!.actions!.map((action, idx) => (
                          <Button
                            key={idx}
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              console.log('📍 Navigating to:', action.route)
                              router.push(action.route)
                            }}
                            className="text-xs border-warm-border hover:bg-warm-card"
                          >
                            {action.icon}
                            {action.label}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="mb-6 text-center py-12">
          <RefreshCw className="w-8 h-8 text-warm-accent animate-spin mx-auto mb-4" />
          <p className="text-warm-text-secondary">Analyzing your content performance...</p>
        </div>
      )}

      {/* Trending Topics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card className="bg-white border-warm-border p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-warm-accent" />
            <h3 className="text-lg font-semibold text-warm-text-primary">
              Trending in Your Niche
            </h3>
          </div>

          <div className="space-y-3">
            {mockTrendingTopics.map((topic, index) => (
              <div key={topic.topic} className="flex items-center gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-warm-accent text-white flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-warm-text-primary truncate">
                      {topic.topic}
                    </span>
                    <span className="flex-shrink-0 text-xs font-semibold text-green-600">
                      +{topic.growth}%
                    </span>
                  </div>

                  <div className="relative h-1.5 bg-warm-card rounded-full overflow-hidden">
                    <div
                      className="h-full bg-warm-accent transition-all duration-300"
                      style={{ width: `${topic.relevance}%` }}
                    />
                  </div>

                  <div className="mt-1 text-xs text-warm-text-tertiary">
                    {topic.relevance}% relevance to your content
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-white border-warm-border p-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-warm-accent" />
            <h3 className="text-lg font-semibold text-warm-text-primary">
              Content Gaps to Fill
            </h3>
          </div>

          <div className="space-y-4">
            {mockContentGaps.map((gap) => (
              <div key={gap.pillar} className="border-l-4 pl-4 py-2" style={{ borderColor: gap.color }}>
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: gap.color }}
                  />
                  <span className="text-sm font-semibold text-warm-text-primary">
                    {gap.pillar}
                  </span>
                </div>

                <div className="text-sm text-warm-text-secondary mb-2">
                  <strong>Gap:</strong> {gap.gap}
                </div>

                <div className="text-xs text-warm-text-tertiary">
                  💡 {gap.opportunity}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Performance Insights */}
      <Card className="bg-warm-card border-warm-border p-6">
        <h3 className="text-lg font-semibold text-warm-text-primary mb-4">
          What's Working Well
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg border border-warm-border p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-warm-text-primary">Content Mix</span>
            </div>
            <p className="text-xs text-warm-text-secondary">
              Your 70/30 split between educational and promotional content is ideal for audience growth
            </p>
          </div>

          <div className="bg-white rounded-lg border border-warm-border p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-warm-text-primary">Posting Consistency</span>
            </div>
            <p className="text-xs text-warm-text-secondary">
              3-4 posts per week keeps your audience engaged without overwhelming them
            </p>
          </div>

          <div className="bg-white rounded-lg border border-warm-border p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-warm-text-primary">Engagement Rate</span>
            </div>
            <p className="text-xs text-warm-text-secondary">
              Your 6.8% engagement rate is 31% above the industry average
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
