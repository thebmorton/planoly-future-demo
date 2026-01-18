"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Target, Sparkles, Plus, Loader2 } from "lucide-react"
import { usePillarsStore, Pillar } from "@/store/usePillarsStore"
import { useProfileStore } from "@/store/useProfileStore"
import { CreatePillarModal } from "./CreatePillarModal"
import { EditPillarModal } from "./EditPillarModal"
import { PillarCard } from "./PillarCard"

export function PillarsTab() {
  const pillars = usePillarsStore((state) => state.pillars)
  const addPillar = usePillarsStore((state) => state.addPillar)
  const deletePillar = usePillarsStore((state) => state.deletePillar)
  const profile = useProfileStore((state) => state.profile)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingPillar, setEditingPillar] = useState<Pillar | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleEdit = (pillar: Pillar) => {
    setEditingPillar(pillar)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this pillar?")) {
      deletePillar(id)
    }
  }

  const handleGeneratePillars = async () => {
    console.log('🎨 Generating pillars...', {
      hasProfile: !!profile,
      businessName: profile?.businessName
    })

    setIsGenerating(true)

    try {
      const response = await fetch('/api/generate-pillars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile })
      })

      console.log('📡 API response status:', response.status)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate pillars')
      }

      const data = await response.json() as {
        pillars: Array<{
          name: string
          description: string
          color: string
          frequency: string
          exampleTopics: string[]
        }>
      }
      console.log('✅ Generated pillars:', data.pillars)

      // Add each pillar to store
      data.pillars.forEach((pillar) => {
        addPillar({
          name: pillar.name,
          description: pillar.description,
          color: pillar.color,
          frequency: pillar.frequency,
          exampleTopics: pillar.exampleTopics,
        })
      })

    } catch (err) {
      const error = err as { message?: string }
      console.error('Error generating pillars:', err)
      alert(error.message || 'Failed to generate pillars. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  // Show pillar cards if pillars exist
  if (pillars.length > 0) {
    return (
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-warm-text-primary mb-1">
              Your Content Pillars
            </h2>
            <p className="text-sm text-warm-text-secondary">
              {pillars.length} {pillars.length === 1 ? "pillar" : "pillars"} defined
            </p>
          </div>
          <Button
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-warm-accent hover:bg-warm-accent-hover text-white flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Pillar
          </Button>
        </div>

        {/* Pillar Cards Grid */}
        <div className="grid gap-4">
          {pillars
            .sort((a, b) => a.order - b.order)
            .map((pillar) => (
              <PillarCard
                key={pillar.id}
                pillar={pillar}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
        </div>

        {/* Modals */}
        <CreatePillarModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
        />
        <EditPillarModal
          isOpen={editingPillar !== null}
          onClose={() => setEditingPillar(null)}
          pillar={editingPillar}
        />
      </div>
    )
  }

  // Show empty state if no pillars
  return (
    <div className="max-w-5xl mx-auto">
      {/* Empty State */}
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-20 h-20 rounded-full bg-warm-card flex items-center justify-center mb-6">
          <Target className="w-10 h-10 text-warm-accent" />
        </div>
        <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-3">
          Define Your Content Pillars
        </h2>
        <p className="text-warm-text-secondary text-center max-w-md mb-8">
          Content pillars are the 3-5 core topics you'll consistently post about.
          They help you stay focused and build expertise in your niche.
        </p>

        {/* Example Pillars Card */}
        <Card className="bg-warm-card border-warm-border p-6 mb-8 max-w-2xl">
          <h3 className="text-sm font-semibold text-warm-brown mb-4">Example Pillars</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-3 h-3 rounded-full bg-[#ebc7be] mt-1.5"></div>
              <div>
                <p className="font-medium text-warm-text-primary">Product Showcases</p>
                <p className="text-sm text-warm-text-secondary">Highlight features and benefits of your offerings</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-3 h-3 rounded-full bg-[#c3edd9] mt-1.5"></div>
              <div>
                <p className="font-medium text-warm-text-primary">Behind the Scenes</p>
                <p className="text-sm text-warm-text-secondary">Share your process and build authentic connections</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-3 h-3 rounded-full bg-[#eae4b7] mt-1.5"></div>
              <div>
                <p className="font-medium text-warm-text-primary">Educational Tips</p>
                <p className="text-sm text-warm-text-secondary">Teach your audience valuable skills or knowledge</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-3 h-3 rounded-full bg-[#dde1ec] mt-1.5"></div>
              <div>
                <p className="font-medium text-warm-text-primary">Customer Stories</p>
                <p className="text-sm text-warm-text-secondary">Showcase testimonials and success stories</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={handleGeneratePillars}
            disabled={isGenerating}
            className="bg-warm-accent hover:bg-warm-accent-hover text-white flex items-center gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate My Pillars with AI
              </>
            )}
          </Button>
          <Button
            onClick={() => setIsCreateModalOpen(true)}
            variant="outline"
            className="border-warm-border text-warm-text-primary hover:bg-warm-card flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Manually
          </Button>
        </div>

        {/* Helper Text */}
        <p className="text-xs text-warm-text-tertiary mt-6">
          AI will use your business info from onboarding to suggest personalized pillars
        </p>
      </div>

      {/* Modals */}
      <CreatePillarModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
      <EditPillarModal
        isOpen={editingPillar !== null}
        onClose={() => setEditingPillar(null)}
        pillar={editingPillar}
      />
    </div>
  )
}
