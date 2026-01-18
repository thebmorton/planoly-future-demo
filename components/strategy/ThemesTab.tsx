"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Sparkles, Edit3 } from "lucide-react"

export function ThemesTab() {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Empty State */}
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-20 h-20 rounded-full bg-warm-card flex items-center justify-center mb-6">
          <Calendar className="w-10 h-10 text-warm-accent" />
        </div>
        <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-3">
          Plan Your Monthly Themes
        </h2>
        <p className="text-warm-text-secondary text-center max-w-md mb-8">
          Organize your content around monthly themes to create seasonal relevance
          and narrative flow throughout the year.
        </p>

        {/* Example Themes Card */}
        <Card className="bg-warm-card border-warm-border p-6 mb-8 max-w-2xl">
          <h3 className="text-sm font-semibold text-warm-brown mb-4">Example Themes</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-white rounded-lg border border-warm-border-light">
              <p className="font-medium text-warm-text-primary text-sm">January: Fresh Starts</p>
              <p className="text-xs text-warm-text-secondary mt-1">New year, new goals, resolutions</p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-warm-border-light">
              <p className="font-medium text-warm-text-primary text-sm">February: Love & Connection</p>
              <p className="text-xs text-warm-text-secondary mt-1">Relationships, community, gratitude</p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-warm-border-light">
              <p className="font-medium text-warm-text-primary text-sm">March: Growth & Renewal</p>
              <p className="text-xs text-warm-text-secondary mt-1">Spring themes, fresh perspectives</p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-warm-border-light">
              <p className="font-medium text-warm-text-primary text-sm">April: Momentum</p>
              <p className="text-xs text-warm-text-secondary mt-1">Progress updates, milestone celebrations</p>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button className="bg-warm-accent hover:bg-warm-accent-hover text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Generate Theme Ideas
          </Button>
          <Button variant="outline" className="border-warm-border text-warm-text-primary hover:bg-warm-card flex items-center gap-2">
            <Edit3 className="w-4 h-4" />
            Plan Manually
          </Button>
        </div>

        {/* Helper Text */}
        <p className="text-xs text-warm-text-tertiary mt-6">
          Themes are optional but help create cohesive storytelling
        </p>
      </div>
    </div>
  )
}
