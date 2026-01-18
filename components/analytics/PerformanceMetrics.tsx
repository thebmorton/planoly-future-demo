"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, MessageCircle, Eye, Share2, TrendingUp, TrendingDown, BarChart3 } from "lucide-react"

interface MetricData {
  name: string
  value: number
  change: number
  trend: 'up' | 'down'
}

interface PostPerformance {
  id: string
  caption: string
  date: string
  likes: number
  comments: number
  saves: number
  shares: number
  reach: number
  engagement: number
}

const mockMetrics: MetricData[] = [
  { name: 'Total Reach', value: 45289, change: 12.5, trend: 'up' },
  { name: 'Engagement Rate', value: 6.8, change: 2.3, trend: 'up' },
  { name: 'Total Likes', value: 3084, change: 8.4, trend: 'up' },
  { name: 'Total Comments', value: 412, change: -3.2, trend: 'down' },
  { name: 'Total Saves', value: 892, change: 15.7, trend: 'up' },
  { name: 'Total Shares', value: 234, change: 5.1, trend: 'up' }
]

const mockPosts: PostPerformance[] = [
  {
    id: '1',
    caption: '5 essential pillars every content creator needs to build a cohesive strategy...',
    date: '2024-12-28',
    likes: 487,
    comments: 42,
    saves: 124,
    shares: 28,
    reach: 8420,
    engagement: 8.1
  },
  {
    id: '2',
    caption: 'Behind the scenes of my content planning process + free template link in bio!',
    date: '2024-12-26',
    likes: 392,
    comments: 31,
    saves: 98,
    shares: 19,
    reach: 6830,
    engagement: 7.9
  },
  {
    id: '3',
    caption: 'How I grew my audience by 10k followers in 3 months using this simple strategy...',
    date: '2024-12-24',
    likes: 564,
    comments: 67,
    saves: 156,
    shares: 41,
    reach: 12450,
    engagement: 6.6
  },
  {
    id: '4',
    caption: 'Content creation tips that actually work (saved this one for you!)',
    date: '2024-12-22',
    likes: 421,
    comments: 38,
    saves: 112,
    shares: 24,
    reach: 7290,
    engagement: 8.2
  },
  {
    id: '5',
    caption: 'Real talk: What nobody tells you about being a content creator in 2024',
    date: '2024-12-20',
    likes: 318,
    comments: 52,
    saves: 89,
    shares: 15,
    reach: 5840,
    engagement: 8.1
  }
]

export function PerformanceMetrics() {
  const [timeRange, setTimeRange] = useState('30days')
  const [sortBy, setSortBy] = useState('engagement')

  const sortedPosts = [...mockPosts].sort((a, b) => {
    switch (sortBy) {
      case 'engagement':
        return b.engagement - a.engagement
      case 'reach':
        return b.reach - a.reach
      case 'likes':
        return b.likes - a.likes
      case 'date':
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      default:
        return 0
    }
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
            Performance Overview
          </h2>
          <p className="text-warm-text-secondary">
            Track your key metrics and content performance
          </p>
        </div>

        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40 border-warm-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7days">Last 7 Days</SelectItem>
            <SelectItem value="30days">Last 30 Days</SelectItem>
            <SelectItem value="90days">Last 90 Days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {mockMetrics.map((metric) => {
          const Icon = metric.trend === 'up' ? TrendingUp : TrendingDown
          const trendColor = metric.trend === 'up' ? 'text-green-600' : 'text-red-600'

          return (
            <Card key={metric.name} className="bg-white border-warm-border p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-warm-text-secondary">{metric.name}</span>
                <BarChart3 className="w-4 h-4 text-warm-accent" />
              </div>
              <div className="text-2xl font-bold text-warm-text-primary mb-1">
                {metric.name === 'Engagement Rate' ? `${metric.value}%` : metric.value.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-xs">
                <Icon className={`w-3 h-3 ${trendColor}`} />
                <span className={`${trendColor} font-medium`}>
                  {metric.change > 0 ? '+' : ''}{metric.change}%
                </span>
                <span className="text-warm-text-tertiary">vs last period</span>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Top Posts */}
      <Card className="bg-white border-warm-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-warm-text-primary">Top Performing Posts</h3>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40 border-warm-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="engagement">Engagement Rate</SelectItem>
              <SelectItem value="reach">Reach</SelectItem>
              <SelectItem value="likes">Likes</SelectItem>
              <SelectItem value="date">Most Recent</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          {sortedPosts.map((post, index) => (
            <div
              key={post.id}
              className="flex items-start gap-4 pb-4 border-b border-warm-border last:border-0"
            >
              {/* Rank */}
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-warm-accent text-white flex items-center justify-center font-bold text-sm">
                {index + 1}
              </div>

              {/* Post Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-warm-text-primary line-clamp-2 mb-2">
                  {post.caption}
                </p>
                <div className="text-xs text-warm-text-tertiary mb-3">
                  {formatDate(post.date)}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-warm-text-tertiary" />
                    <div>
                      <div className="text-xs text-warm-text-tertiary">Reach</div>
                      <div className="font-semibold text-warm-text-primary">{post.reach.toLocaleString()}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-warm-text-tertiary" />
                    <div>
                      <div className="text-xs text-warm-text-tertiary">Likes</div>
                      <div className="font-semibold text-warm-text-primary">{post.likes}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-warm-text-tertiary" />
                    <div>
                      <div className="text-xs text-warm-text-tertiary">Comments</div>
                      <div className="font-semibold text-warm-text-primary">{post.comments}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-warm-text-tertiary" />
                    <div>
                      <div className="text-xs text-warm-text-tertiary">Saves</div>
                      <div className="font-semibold text-warm-text-primary">{post.saves}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-warm-text-tertiary" />
                    <div>
                      <div className="text-xs text-warm-text-tertiary">Shares</div>
                      <div className="font-semibold text-warm-text-primary">{post.shares}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-warm-accent" />
                    <div>
                      <div className="text-xs text-warm-text-tertiary">Engagement</div>
                      <div className="font-semibold text-warm-accent">{post.engagement}%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Engagement Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <Card className="bg-white border-warm-border p-6">
          <h3 className="text-lg font-semibold text-warm-text-primary mb-4">Engagement Breakdown</h3>

          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-warm-accent" />
                  <span className="text-sm text-warm-text-primary">Likes</span>
                </div>
                <span className="font-semibold text-warm-text-primary">3,084</span>
              </div>
              <div className="h-2 bg-warm-card rounded-full overflow-hidden">
                <div className="h-full bg-warm-accent" style={{ width: '65%' }} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-warm-brown" />
                  <span className="text-sm text-warm-text-primary">Saves</span>
                </div>
                <span className="font-semibold text-warm-text-primary">892</span>
              </div>
              <div className="h-2 bg-warm-card rounded-full overflow-hidden">
                <div className="h-full bg-warm-brown" style={{ width: '45%' }} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-warm-berry" />
                  <span className="text-sm text-warm-text-primary">Comments</span>
                </div>
                <span className="font-semibold text-warm-text-primary">412</span>
              </div>
              <div className="h-2 bg-warm-card rounded-full overflow-hidden">
                <div className="h-full bg-warm-berry" style={{ width: '25%' }} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-warm-text-primary">Shares</span>
                </div>
                <span className="font-semibold text-warm-text-primary">234</span>
              </div>
              <div className="h-2 bg-warm-card rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: '15%' }} />
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-warm-card border-warm-border p-6">
          <h3 className="text-lg font-semibold text-warm-text-primary mb-4">Performance Summary</h3>

          <div className="space-y-4">
            <div>
              <div className="text-sm text-warm-text-secondary mb-1">Avg. Engagement Rate</div>
              <div className="text-2xl font-bold text-warm-accent">6.8%</div>
              <div className="text-xs text-warm-text-tertiary mt-0.5">Above industry avg (5.2%)</div>
            </div>

            <div>
              <div className="text-sm text-warm-text-secondary mb-1">Best Performing Day</div>
              <div className="text-lg font-semibold text-warm-text-primary">Thursday</div>
              <div className="text-xs text-warm-text-tertiary mt-0.5">8.9% avg engagement</div>
            </div>

            <div>
              <div className="text-sm text-warm-text-secondary mb-1">Most Engaging Content</div>
              <div className="text-lg font-semibold text-warm-text-primary">Educational</div>
              <div className="text-xs text-warm-text-tertiary mt-0.5">42% of top posts</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
