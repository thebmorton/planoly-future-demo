"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, TrendingUp, MapPin, Globe, Award } from "lucide-react"

interface GrowthData {
  period: string
  followers: number
  growth: number
}

interface Demographics {
  label: string
  value: number
  percentage: number
  color: string
}

const mockGrowthData: GrowthData[] = [
  { period: 'Dec 25', followers: 12420, growth: 87 },
  { period: 'Dec 26', followers: 12563, growth: 143 },
  { period: 'Dec 27', followers: 12698, growth: 135 },
  { period: 'Dec 28', followers: 12842, growth: 144 },
  { period: 'Dec 29', followers: 12997, growth: 155 },
  { period: 'Dec 30', followers: 13156, growth: 159 },
  { period: 'Dec 31', followers: 13328, growth: 172 }
]

const mockAgeGroups: Demographics[] = [
  { label: '18-24', value: 3998, percentage: 30, color: '#E97460' },
  { label: '25-34', value: 5331, percentage: 40, color: '#6E9BD4' },
  { label: '35-44', value: 2665, percentage: 20, color: '#B5C99A' },
  { label: '45-54', value: 1066, percentage: 8, color: '#E8D387' },
  { label: '55+', value: 266, percentage: 2, color: '#A36B6E' }
]

const mockGenderSplit: Demographics[] = [
  { label: 'Female', value: 8930, percentage: 67, color: '#E97460' },
  { label: 'Male', value: 3999, percentage: 30, color: '#6E9BD4' },
  { label: 'Non-binary', value: 399, percentage: 3, color: '#B5C99A' }
]

const mockTopLocations: Demographics[] = [
  { label: 'United States', value: 5331, percentage: 40, color: '#E97460' },
  { label: 'United Kingdom', value: 2665, percentage: 20, color: '#6E9BD4' },
  { label: 'Canada', value: 1999, percentage: 15, color: '#B5C99A' },
  { label: 'Australia', value: 1333, percentage: 10, color: '#E8D387' },
  { label: 'Other', value: 1999, percentage: 15, color: '#A36B6E' }
]

export function AudienceInsights() {
  const [timeRange, setTimeRange] = useState('7days')

  const currentFollowers = mockGrowthData[mockGrowthData.length - 1].followers
  const previousFollowers = mockGrowthData[0].followers
  const totalGrowth = currentFollowers - previousFollowers
  const growthPercentage = ((totalGrowth / previousFollowers) * 100).toFixed(1)

  const maxGrowth = Math.max(...mockGrowthData.map(d => d.growth))

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
            Audience Insights
          </h2>
          <p className="text-warm-text-secondary">
            Understand who your audience is and how they're growing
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

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Total Followers</span>
            <Users className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-accent mb-1">
            {currentFollowers.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp className="w-3 h-3 text-green-600" />
            <span className="text-green-600 font-medium">+{growthPercentage}%</span>
            <span className="text-warm-text-tertiary">this period</span>
          </div>
        </Card>

        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">New Followers</span>
            <Users className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary mb-1">
            +{totalGrowth.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-xs">
            <span className="text-warm-text-tertiary">Avg {Math.round(totalGrowth / mockGrowthData.length)}/day</span>
          </div>
        </Card>

        <Card className="bg-white border-warm-border p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-warm-text-secondary">Engagement Rate</span>
            <Award className="w-4 h-4 text-warm-accent" />
          </div>
          <div className="text-2xl font-bold text-warm-text-primary mb-1">
            6.8%
          </div>
          <div className="flex items-center gap-1 text-xs">
            <span className="text-warm-text-tertiary">Industry avg: 5.2%</span>
          </div>
        </Card>
      </div>

      {/* Follower Growth Chart */}
      <Card className="bg-white border-warm-border p-6 mb-6">
        <h3 className="text-lg font-semibold text-warm-text-primary mb-6">Follower Growth</h3>

        <div className="space-y-2">
          {mockGrowthData.map((data, index) => {
            const barWidth = (data.growth / maxGrowth) * 100

            return (
              <div key={data.period} className="flex items-center gap-4">
                <div className="w-16 text-xs text-warm-text-tertiary">{data.period}</div>
                <div className="flex-1">
                  <div className="relative h-10 bg-warm-card rounded overflow-hidden">
                    <div
                      className="h-full bg-warm-accent transition-all duration-300 flex items-center justify-end pr-3"
                      style={{ width: `${barWidth}%` }}
                    >
                      <span className="text-xs font-medium text-white">
                        +{data.growth}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="w-24 text-right">
                  <div className="text-sm font-medium text-warm-text-primary">
                    {data.followers.toLocaleString()}
                  </div>
                  <div className="text-xs text-warm-text-tertiary">followers</div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Demographics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Age Groups */}
        <Card className="bg-white border-warm-border p-6">
          <h3 className="text-lg font-semibold text-warm-text-primary mb-6">Age Distribution</h3>

          <div className="space-y-4">
            {mockAgeGroups.map((group) => (
              <div key={group.label}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: group.color }}
                    />
                    <span className="text-sm font-medium text-warm-text-primary">{group.label}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-warm-text-primary">
                      {group.value.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="relative h-2 bg-warm-card rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${group.percentage}%`,
                      backgroundColor: group.color
                    }}
                  />
                </div>

                <div className="mt-1 text-xs text-warm-text-tertiary">
                  {group.percentage}% of audience
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Gender Split */}
        <Card className="bg-white border-warm-border p-6">
          <h3 className="text-lg font-semibold text-warm-text-primary mb-6">Gender Split</h3>

          <div className="space-y-4">
            {mockGenderSplit.map((group) => (
              <div key={group.label}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: group.color }}
                    />
                    <span className="text-sm font-medium text-warm-text-primary">{group.label}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-warm-text-primary">
                      {group.value.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="relative h-2 bg-warm-card rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${group.percentage}%`,
                      backgroundColor: group.color
                    }}
                  />
                </div>

                <div className="mt-1 text-xs text-warm-text-tertiary">
                  {group.percentage}% of audience
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Locations */}
      <Card className="bg-white border-warm-border p-6">
        <div className="flex items-center gap-2 mb-6">
          <MapPin className="w-5 h-5 text-warm-accent" />
          <h3 className="text-lg font-semibold text-warm-text-primary">Top Locations</h3>
        </div>

        <div className="space-y-4">
          {mockTopLocations.map((location, index) => (
            <div key={location.label} className="flex items-center gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-warm-card text-warm-text-primary flex items-center justify-center font-semibold text-sm">
                {index + 1}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-warm-text-primary">{location.label}</span>
                  <span className="font-semibold text-warm-text-primary">
                    {location.value.toLocaleString()}
                  </span>
                </div>

                <div className="relative h-2 bg-warm-card rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${location.percentage}%`,
                      backgroundColor: location.color
                    }}
                  />
                </div>

                <div className="mt-1 text-xs text-warm-text-tertiary">
                  {location.percentage}% of audience
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Insights Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <Card className="bg-warm-card border-warm-border p-5">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-5 h-5 text-warm-accent" />
            <span className="text-sm font-medium text-warm-text-primary">Primary Audience</span>
          </div>
          <div className="font-semibold text-warm-text-primary">Women 25-34</div>
          <div className="text-xs text-warm-text-tertiary mt-1">Your most engaged demographic</div>
        </Card>

        <Card className="bg-warm-card border-warm-border p-5">
          <div className="flex items-center gap-3 mb-2">
            <Globe className="w-5 h-5 text-warm-accent" />
            <span className="text-sm font-medium text-warm-text-primary">Global Reach</span>
          </div>
          <div className="font-semibold text-warm-text-primary">42 countries</div>
          <div className="text-xs text-warm-text-tertiary mt-1">Top 5 make up 85% of audience</div>
        </Card>

        <Card className="bg-warm-card border-warm-border p-5">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-warm-accent" />
            <span className="text-sm font-medium text-warm-text-primary">Growth Trend</span>
          </div>
          <div className="font-semibold text-warm-accent">Accelerating</div>
          <div className="text-xs text-warm-text-tertiary mt-1">+18% faster than last period</div>
        </Card>
      </div>
    </div>
  )
}
