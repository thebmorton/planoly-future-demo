"use client"

import { Card } from "@/components/ui/card"
import { Clock, Calendar, TrendingUp, Star } from "lucide-react"

interface TimeSlot {
  hour: number
  engagement: number
  label: string
}

interface DayData {
  day: string
  engagement: number
  posts: number
  bestTime: string
}

const mockDayData: DayData[] = [
  { day: 'Monday', engagement: 6.2, posts: 12, bestTime: '10:00 AM' },
  { day: 'Tuesday', engagement: 7.1, posts: 15, bestTime: '11:00 AM' },
  { day: 'Wednesday', engagement: 6.8, posts: 14, bestTime: '12:00 PM' },
  { day: 'Thursday', engagement: 8.9, posts: 16, bestTime: '2:00 PM' },
  { day: 'Friday', engagement: 7.4, posts: 13, bestTime: '3:00 PM' },
  { day: 'Saturday', engagement: 5.8, posts: 8, bestTime: '11:00 AM' },
  { day: 'Sunday', engagement: 5.2, posts: 7, bestTime: '6:00 PM' }
]

const mockHeatmapData = [
  // Monday through Sunday (rows) x 24 hours (columns)
  // Values represent engagement score (0-10)
  [3, 2, 1, 1, 1, 2, 3, 5, 7, 8, 9, 8, 7, 6, 8, 7, 6, 7, 8, 7, 5, 4, 3, 2], // Mon
  [3, 2, 1, 1, 1, 2, 4, 6, 8, 9, 10, 9, 8, 7, 8, 7, 6, 7, 8, 6, 5, 4, 3, 2], // Tue
  [3, 2, 1, 1, 1, 2, 3, 5, 7, 8, 9, 10, 9, 8, 8, 7, 6, 7, 8, 7, 5, 4, 3, 2], // Wed
  [3, 2, 1, 1, 1, 2, 4, 6, 8, 9, 9, 9, 10, 10, 10, 9, 8, 8, 9, 7, 6, 5, 4, 3], // Thu
  [3, 2, 1, 1, 1, 2, 3, 5, 7, 8, 8, 8, 9, 9, 10, 9, 8, 8, 9, 8, 6, 5, 4, 3], // Fri
  [4, 3, 2, 1, 1, 2, 3, 4, 5, 6, 8, 7, 6, 6, 7, 6, 6, 7, 9, 8, 7, 6, 5, 4], // Sat
  [4, 3, 2, 1, 1, 2, 2, 3, 4, 5, 6, 5, 5, 5, 6, 6, 7, 8, 9, 8, 7, 6, 5, 4]  // Sun
]

const getHeatmapColor = (value: number) => {
  if (value >= 9) return 'bg-warm-accent'
  if (value >= 7) return 'bg-[#ef8f7f]'
  if (value >= 5) return 'bg-[#f5b5a9]'
  if (value >= 3) return 'bg-[#fad4cc]'
  return 'bg-warm-card'
}

const formatHour = (hour: number) => {
  if (hour === 0) return '12am'
  if (hour === 12) return '12pm'
  if (hour < 12) return `${hour}am`
  return `${hour - 12}pm`
}

export function BestTimesAnalysis() {
  const bestDay = mockDayData.reduce((prev, current) =>
    current.engagement > prev.engagement ? current : prev
  )

  const bestOverallTime = '2:00 PM on Thursday'

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
          Best Times to Post
        </h2>
        <p className="text-warm-text-secondary">
          Optimize your posting schedule based on when your audience is most active
        </p>
      </div>

      {/* Key Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Best Day</span>
            <Calendar className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-accent mb-1">
            {bestDay.day}
          </div>
          <div className="text-xs text-warm-text-tertiary">
            {bestDay.engagement}% avg engagement
          </div>
        </Card>

        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Best Time</span>
            <Clock className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-accent mb-1">
            {bestDay.bestTime}
          </div>
          <div className="text-xs text-warm-text-tertiary">
            Peak audience activity
          </div>
        </Card>

        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Optimal Frequency</span>
            <Star className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary mb-1">
            3-4 posts
          </div>
          <div className="text-xs text-warm-text-tertiary">
            Per week for best results
          </div>
        </Card>
      </div>

      {/* Activity Heatmap */}
      <Card className="bg-white border-warm-border p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-warm-text-primary mb-1">
              Audience Activity Heatmap
            </h3>
            <p className="text-sm text-warm-text-secondary">
              Darker colors indicate higher engagement
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-warm-text-tertiary">Low</span>
            <div className="flex gap-1">
              <div className="w-4 h-4 rounded bg-warm-card" />
              <div className="w-4 h-4 rounded bg-[#fad4cc]" />
              <div className="w-4 h-4 rounded bg-[#f5b5a9]" />
              <div className="w-4 h-4 rounded bg-[#ef8f7f]" />
              <div className="w-4 h-4 rounded bg-warm-accent" />
            </div>
            <span className="text-warm-text-tertiary">High</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Hour labels */}
            <div className="flex mb-2">
              <div className="w-20" /> {/* Day label spacer */}
              {Array.from({ length: 24 }).map((_, hour) => (
                <div
                  key={hour}
                  className="flex-1 text-center text-xs text-warm-text-tertiary"
                >
                  {hour % 3 === 0 ? formatHour(hour) : ''}
                </div>
              ))}
            </div>

            {/* Heatmap rows */}
            {mockHeatmapData.map((dayData, dayIndex) => (
              <div key={dayIndex} className="flex items-center mb-2">
                <div className="w-20 text-sm text-warm-text-secondary pr-3 text-right">
                  {mockDayData[dayIndex].day.substring(0, 3)}
                </div>
                <div className="flex-1 flex gap-1">
                  {dayData.map((value, hourIndex) => (
                    <div
                      key={hourIndex}
                      className={`flex-1 h-8 rounded ${getHeatmapColor(value)} transition-all hover:opacity-80 cursor-pointer`}
                      title={`${mockDayData[dayIndex].day} ${formatHour(hourIndex)}: ${value}/10`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Performance by Day */}
      <Card className="bg-white border-warm-border p-6 mb-6">
        <h3 className="text-lg font-semibold text-warm-text-primary mb-6">
          Performance by Day of Week
        </h3>

        <div className="space-y-3">
          {mockDayData.map((day, index) => {
            const maxEngagement = Math.max(...mockDayData.map(d => d.engagement))
            const barWidth = (day.engagement / maxEngagement) * 100
            const isBestDay = day.day === bestDay.day

            return (
              <div key={day.day} className="flex items-center gap-4">
                <div className="w-24 text-sm font-medium text-warm-text-primary">
                  {day.day}
                </div>

                <div className="flex-1">
                  <div className="relative h-10 bg-warm-card rounded overflow-hidden">
                    <div
                      className={`h-full ${isBestDay ? 'bg-warm-accent' : 'bg-warm-brown'} transition-all duration-300 flex items-center justify-between px-3`}
                      style={{ width: `${barWidth}%` }}
                    >
                      <span className="text-xs font-medium text-white">
                        {day.engagement}%
                      </span>
                      {isBestDay && (
                        <Star className="w-4 h-4 text-white fill-white" />
                      )}
                    </div>
                  </div>
                </div>

                <div className="w-28 text-right">
                  <div className="text-sm text-warm-text-primary">{day.bestTime}</div>
                  <div className="text-xs text-warm-text-tertiary">{day.posts} posts</div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-warm-card border-warm-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-warm-accent flex items-center justify-center">
              <Star className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-warm-text-primary">
              Top Recommendation
            </h3>
          </div>

          <p className="text-sm text-warm-text-secondary mb-4">
            Based on your audience activity patterns, posting at <strong className="text-warm-accent">{bestOverallTime}</strong> will likely result in the highest engagement.
          </p>

          <div className="bg-white border border-warm-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-warm-text-secondary">Expected Engagement</span>
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-warm-accent">8.9%</div>
            <div className="text-xs text-warm-text-tertiary mt-1">
              +31% above your average
            </div>
          </div>
        </Card>

        <Card className="bg-white border-warm-border p-6">
          <h3 className="text-lg font-semibold text-warm-text-primary mb-4">
            Posting Guidelines
          </h3>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-warm-accent text-white flex items-center justify-center text-xs font-bold">
                1
              </div>
              <div>
                <div className="text-sm font-medium text-warm-text-primary mb-0.5">
                  Prioritize mid-week posts
                </div>
                <div className="text-xs text-warm-text-tertiary">
                  Tuesday through Thursday show 25% higher engagement
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-warm-accent text-white flex items-center justify-center text-xs font-bold">
                2
              </div>
              <div>
                <div className="text-sm font-medium text-warm-text-primary mb-0.5">
                  Post during lunch hours
                </div>
                <div className="text-xs text-warm-text-tertiary">
                  11am - 3pm shows peak audience activity
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-warm-accent text-white flex items-center justify-center text-xs font-bold">
                3
              </div>
              <div>
                <div className="text-sm font-medium text-warm-text-primary mb-0.5">
                  Maintain consistent frequency
                </div>
                <div className="text-xs text-warm-text-tertiary">
                  3-4 posts per week for optimal reach and engagement
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-warm-accent text-white flex items-center justify-center text-xs font-bold">
                4
              </div>
              <div>
                <div className="text-sm font-medium text-warm-text-primary mb-0.5">
                  Avoid early mornings and late nights
                </div>
                <div className="text-xs text-warm-text-tertiary">
                  Engagement drops significantly before 8am and after 10pm
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
