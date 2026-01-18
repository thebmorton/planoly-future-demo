"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, MessageCircle, Heart, Users, Clock, Calendar } from "lucide-react"

interface MetricCard {
  label: string
  value: string
  change: number
  trend: 'up' | 'down'
  icon: React.ReactNode
}

const mockMetrics: MetricCard[] = [
  {
    label: 'Total Messages',
    value: '247',
    change: 12,
    trend: 'up',
    icon: <MessageCircle className="w-5 h-5" />
  },
  {
    label: 'Response Rate',
    value: '89%',
    change: 5,
    trend: 'up',
    icon: <Clock className="w-5 h-5" />
  },
  {
    label: 'Avg. Response Time',
    value: '2.3h',
    change: -15,
    trend: 'up',
    icon: <Clock className="w-5 h-5" />
  },
  {
    label: 'New Conversations',
    value: '34',
    change: -8,
    trend: 'down',
    icon: <Users className="w-5 h-5" />
  }
]

const topEngagementPosts = [
  {
    id: '1',
    caption: 'My 5-step content planning process that changed everything...',
    comments: 127,
    dms: 43,
    likes: 892,
    date: '3 days ago'
  },
  {
    id: '2',
    caption: 'Behind the scenes: How I plan my Instagram grid 2 weeks ahead',
    comments: 94,
    dms: 38,
    likes: 743,
    date: '1 week ago'
  },
  {
    id: '3',
    caption: 'The content pillars strategy that tripled my engagement',
    comments: 86,
    dms: 29,
    likes: 651,
    date: '2 weeks ago'
  }
]

const responseTimeData = [
  { hour: '< 1h', count: 45, percentage: 42 },
  { hour: '1-3h', count: 31, percentage: 29 },
  { hour: '3-6h', count: 18, percentage: 17 },
  { hour: '6-12h', count: 9, percentage: 8 },
  { hour: '> 12h', count: 4, percentage: 4 }
]

export function EngagementAnalytics() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d')

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
            Engagement Analytics
          </h2>
          <p className="text-warm-text-secondary">
            Track your conversation performance and response metrics
          </p>
        </div>
        <div className="flex gap-2">
          {(['7d', '30d', '90d'] as const).map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeRange(range)}
              className={timeRange === range
                ? 'bg-warm-accent text-white hover:bg-warm-accent/90'
                : 'border-warm-border text-warm-text-secondary hover:bg-warm-card'}
            >
              {range === '7d' ? 'Last 7 days' : range === '30d' ? 'Last 30 days' : 'Last 90 days'}
            </Button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {mockMetrics.map((metric) => (
          <Card key={metric.label} className="bg-white border-warm-border p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-warm-accent/10 flex items-center justify-center text-warm-accent">
                {metric.icon}
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {metric.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {Math.abs(metric.change)}%
              </div>
            </div>
            <div className="text-2xl font-bold text-warm-text-primary mb-1">
              {metric.value}
            </div>
            <div className="text-sm text-warm-text-secondary">
              {metric.label}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Engagement Posts */}
        <Card className="lg:col-span-2 bg-white border-warm-border p-6">
          <h3 className="font-semibold text-warm-text-primary mb-4">
            Top Engagement Posts
          </h3>
          <div className="space-y-3">
            {topEngagementPosts.map((post, index) => (
              <div
                key={post.id}
                className="p-4 rounded-lg border border-warm-border hover:bg-warm-bg transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded bg-warm-accent/10 flex items-center justify-center text-warm-accent font-semibold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-warm-text-primary mb-2 line-clamp-2">
                      {post.caption}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-warm-text-secondary">
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{post.comments} comments</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{post.dms} DMs</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5" />
                        <span>{post.likes} likes</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Response Time Distribution */}
        <Card className="bg-white border-warm-border p-6">
          <h3 className="font-semibold text-warm-text-primary mb-4">
            Response Time
          </h3>
          <div className="space-y-3">
            {responseTimeData.map((item) => (
              <div key={item.hour}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-warm-text-secondary">{item.hour}</span>
                  <span className="text-sm font-medium text-warm-text-primary">{item.count}</span>
                </div>
                <div className="h-2 bg-warm-bg rounded-full overflow-hidden">
                  <div
                    className="h-full bg-warm-accent rounded-full transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-5 border-t border-warm-border">
            <div className="flex items-center justify-between">
              <span className="text-sm text-warm-text-secondary">Average</span>
              <span className="text-lg font-semibold text-warm-accent">2.3 hours</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Message Volume Chart (Placeholder) */}
      <Card className="bg-white border-warm-border p-6 mt-6">
        <h3 className="font-semibold text-warm-text-primary mb-4">
          Message Volume Over Time
        </h3>
        <div className="h-64 flex items-center justify-center bg-warm-bg rounded-lg border-2 border-dashed border-warm-border">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-warm-accent/10 flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-warm-accent" />
            </div>
            <p className="text-warm-text-secondary">
              Chart visualization coming soon
            </p>
          </div>
        </div>
      </Card>

      {/* Engagement by Day of Week (Placeholder) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <Card className="bg-white border-warm-border p-6">
          <h3 className="font-semibold text-warm-text-primary mb-4">
            Best Days to Engage
          </h3>
          <div className="h-48 flex items-center justify-center bg-warm-bg rounded-lg border-2 border-dashed border-warm-border">
            <p className="text-warm-text-secondary text-sm">
              Day of week analysis coming soon
            </p>
          </div>
        </Card>

        <Card className="bg-white border-warm-border p-6">
          <h3 className="font-semibold text-warm-text-primary mb-4">
            Peak Engagement Hours
          </h3>
          <div className="h-48 flex items-center justify-center bg-warm-bg rounded-lg border-2 border-dashed border-warm-border">
            <p className="text-warm-text-secondary text-sm">
              Hourly analysis coming soon
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
