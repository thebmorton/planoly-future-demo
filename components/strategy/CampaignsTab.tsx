"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Rocket, Sparkles, Plus } from "lucide-react"

export function CampaignsTab() {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Empty State */}
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-20 h-20 rounded-full bg-warm-card flex items-center justify-center mb-6">
          <Rocket className="w-10 h-10 text-warm-accent" />
        </div>
        <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-3">
          Launch Strategic Campaigns
        </h2>
        <p className="text-warm-text-secondary text-center max-w-md mb-8">
          Campaigns are coordinated series of posts designed to achieve a specific goal,
          like launching a product or promoting a seasonal offer.
        </p>

        {/* Example Campaigns Card */}
        <Card className="bg-warm-card border-warm-border p-6 mb-8 max-w-2xl">
          <h3 className="text-sm font-semibold text-warm-brown mb-4">Campaign Ideas</h3>
          <div className="space-y-3">
            <div className="p-4 bg-white rounded-lg border border-warm-border-light">
              <div className="flex items-start justify-between mb-2">
                <p className="font-medium text-warm-text-primary">Product Launch</p>
                <span className="text-xs text-warm-text-tertiary">7-10 posts</span>
              </div>
              <p className="text-sm text-warm-text-secondary">
                Tease → Reveal → Benefits → Social Proof → Last Call
              </p>
            </div>
            <div className="p-4 bg-white rounded-lg border border-warm-border-light">
              <div className="flex items-start justify-between mb-2">
                <p className="font-medium text-warm-text-primary">Challenge Series</p>
                <span className="text-xs text-warm-text-tertiary">5-7 posts</span>
              </div>
              <p className="text-sm text-warm-text-secondary">
                Daily prompts to engage your audience and build community
              </p>
            </div>
            <div className="p-4 bg-white rounded-lg border border-warm-border-light">
              <div className="flex items-start justify-between mb-2">
                <p className="font-medium text-warm-text-primary">Seasonal Promotion</p>
                <span className="text-xs text-warm-text-tertiary">5-8 posts</span>
              </div>
              <p className="text-sm text-warm-text-secondary">
                Limited-time offer tied to holiday or season
              </p>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button className="bg-warm-accent hover:bg-warm-accent-hover text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Generate Campaign Plan
          </Button>
          <Button variant="outline" className="border-warm-border text-warm-text-primary hover:bg-warm-card flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create Campaign
          </Button>
        </div>

        {/* Helper Text */}
        <p className="text-xs text-warm-text-tertiary mt-6">
          AI will suggest campaign structures based on your business goals
        </p>
      </div>
    </div>
  )
}
