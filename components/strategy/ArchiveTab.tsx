"use client"

import { Card } from "@/components/ui/card"
import { usePillarsStore } from "@/store/usePillarsStore"
import { usePostsStore } from "@/store/usePostsStore"
import { Archive, FileText } from "lucide-react"

export function ArchiveTab() {
  const getArchivedPillars = usePillarsStore(state => state.getArchivedPillars)
  const posts = usePostsStore(state => state.posts)

  const archivedPillars = getArchivedPillars()

  // Calculate post count for each archived pillar
  const pillarPostCounts = archivedPillars.map(pillar => ({
    ...pillar,
    postCount: posts.filter(p => p.pillarId === pillar.id).length
  }))

  if (archivedPillars.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-warm-card flex items-center justify-center mb-4">
          <Archive className="w-8 h-8 text-warm-text-tertiary" />
        </div>
        <h3 className="text-xl font-semibold text-warm-text-primary mb-2">
          No Archived Strategies
        </h3>
        <p className="text-warm-text-secondary max-w-md">
          When you generate a new strategy, your previous pillars will be archived here.
          This preserves your historical content and analytics data.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-warm-text-primary mb-2">
          Archived Strategies
        </h2>
        <p className="text-warm-text-secondary">
          Previous content pillars and their associated posts are preserved for historical reference and analytics.
        </p>
      </div>

      <div className="space-y-4">
        {pillarPostCounts.map((pillar) => (
          <Card key={pillar.id} className="p-5 border-warm-border hover:border-warm-brown transition-colors">
            <div className="flex items-start gap-4">
              {/* Pillar Color Badge */}
              <div
                className="w-12 h-12 rounded-full flex-shrink-0 opacity-60"
                style={{ backgroundColor: pillar.color }}
              />

              {/* Pillar Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-lg font-semibold text-warm-text-primary">
                    {pillar.name}
                    <span className="ml-2 text-xs font-normal text-warm-text-tertiary bg-warm-card px-2 py-1 rounded">
                      Archived
                    </span>
                  </h3>
                  <div className="flex items-center gap-1.5 text-warm-text-secondary flex-shrink-0">
                    <FileText className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      {pillar.postCount} {pillar.postCount === 1 ? 'post' : 'posts'}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-warm-text-secondary mb-3">
                  {pillar.description}
                </p>

                <div className="flex items-center gap-4 text-xs text-warm-text-tertiary">
                  <span>Frequency: {pillar.frequency}</span>
                  {pillar.exampleTopics && pillar.exampleTopics.length > 0 && (
                    <>
                      <span>•</span>
                      <span>{pillar.exampleTopics.length} example topics</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>Note:</strong> Posts created with archived pillars remain visible in your Calendar, Grid, and Create views.
          This preserves your content history for analytics while keeping your active strategy focused.
        </p>
      </div>
    </div>
  )
}
