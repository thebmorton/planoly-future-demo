"use client"

import { Card } from "@/components/ui/card"
import { BarChart3, Target } from "lucide-react"
import { usePillarsStore } from "@/store/usePillarsStore"

export function OverviewTab() {
  const pillars = usePillarsStore((state) => state.pillars)

  return (
    <div className="max-w-5xl mx-auto">
      {/* Strategy Summary */}
      <div className="mb-8">
        <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-4">
          Your Content Strategy at a Glance
        </h2>
        <p className="text-warm-text-secondary mb-6">
          A high-level view of your content approach, pillars, themes, and upcoming campaigns.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <Card className="bg-white border-warm-border p-6">
          <div className="text-3xl font-serif text-warm-accent mb-2">{pillars.length}</div>
          <div className="text-sm text-warm-text-secondary">Content Pillars</div>
        </Card>
        <Card className="bg-white border-warm-border p-6">
          <div className="text-3xl font-serif text-warm-accent mb-2">0</div>
          <div className="text-sm text-warm-text-secondary">Monthly Themes</div>
        </Card>
        <Card className="bg-white border-warm-border p-6">
          <div className="text-3xl font-serif text-warm-accent mb-2">0</div>
          <div className="text-sm text-warm-text-secondary">Active Campaigns</div>
        </Card>
        <Card className="bg-white border-warm-border p-6">
          <div className="text-3xl font-serif text-warm-accent mb-2">0</div>
          <div className="text-sm text-warm-text-secondary">Posts Planned</div>
        </Card>
      </div>

      {/* Content Pillars Summary or Empty State */}
      {pillars.length > 0 ? (
        <Card className="bg-white border-warm-border p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-warm-accent" />
            <h3 className="text-lg font-semibold text-warm-text-primary">Your Content Pillars</h3>
          </div>
          <div className="grid gap-3">
            {pillars
              .sort((a, b) => a.order - b.order)
              .map((pillar) => (
                <div key={pillar.id} className="flex items-center gap-3 p-3 rounded-lg bg-warm-bg border border-warm-border-light">
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0"
                    style={{ backgroundColor: pillar.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-warm-text-primary">{pillar.name}</p>
                    {pillar.description && (
                      <p className="text-sm text-warm-text-secondary truncate">{pillar.description}</p>
                    )}
                  </div>
                  <div className="text-xs text-warm-text-tertiary whitespace-nowrap">
                    {pillar.frequency}
                  </div>
                </div>
              ))}
          </div>
        </Card>
      ) : (
        <Card className="bg-warm-card border-warm-border p-12">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-8 h-8 text-warm-accent" />
            </div>
            <h3 className="text-xl font-serif font-normal text-warm-text-primary mb-2">
              Start Building Your Strategy
            </h3>
            <p className="text-warm-text-secondary mb-6 max-w-md mx-auto">
              Define your content pillars to see insights, patterns, and recommendations here.
            </p>
          </div>
        </Card>
      )}

      {/* Future: Brand Voice Section */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-warm-text-primary mb-4">Brand Voice & Values</h3>
        <Card className="bg-white border-warm-border p-6">
          <p className="text-sm text-warm-text-secondary italic">
            Your brand voice will be generated based on your onboarding responses and analyzed content.
            This will include tone words, messaging themes, and words to avoid.
          </p>
        </Card>
      </div>
    </div>
  )
}
