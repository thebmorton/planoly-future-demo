"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { usePillarsStore } from "@/store/usePillarsStore"
import { usePostsStore } from "@/store/usePostsStore"
import { useProfileStore } from "@/store/useProfileStore"
import { useToast } from "@/hooks/use-toast"
import {
  Sparkles,
  Loader2,
  Info,
  CheckCircle,
  RefreshCw
} from "lucide-react"

type ModalStep = 'confirm' | 'loading' | 'preview' | 'success'

interface GeneratedPillar {
  name: string
  description: string
  color: string
  frequency: string
  exampleTopics: string[]
}

interface GenerateStrategyModalProps {
  isOpen: boolean
  onClose: () => void
}

export function GenerateStrategyModal({ isOpen, onClose }: GenerateStrategyModalProps) {
  const [step, setStep] = useState<ModalStep>('confirm')
  const [generatedPillars, setGeneratedPillars] = useState<GeneratedPillar[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const pillars = usePillarsStore(state => state.pillars)
  const addPillar = usePillarsStore(state => state.addPillar)
  const archiveAllPillars = usePillarsStore(state => state.archiveAllPillars)
  const posts = usePostsStore(state => state.posts)
  const profile = useProfileStore(state => state.profile)
  const { toast } = useToast()

  const currentPillarCount = pillars.filter(p => !p.archived).length
  const postsExist = posts.length > 0

  const handleGenerate = async () => {
    setStep('loading')
    setIsGenerating(true)

    try {
      const response = await fetch('/api/generate-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate strategy')
      }

      const data = await response.json()
      setGeneratedPillars(data.pillars)
      setStep('preview')
    } catch (error) {
      const err = error as { message?: string }
      toast({
        title: "Generation Failed",
        description: err.message || "Please try again",
        variant: "destructive"
      })
      setStep('confirm')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleAccept = () => {
    // Archive old pillars
    archiveAllPillars()

    // Add new pillars
    generatedPillars.forEach(pillar => {
      addPillar(pillar)
    })

    setStep('success')

    const postNote = postsExist ? ` Your ${posts.length} post${posts.length > 1 ? 's' : ''} will remain visible.` : ''

    toast({
      title: "Strategy Updated!",
      description: `${generatedPillars.length} new pillar${generatedPillars.length > 1 ? 's' : ''} created.${postNote}`,
    })

    setTimeout(() => {
      resetAndClose()
    }, 2000)
  }

  const resetAndClose = () => {
    setStep('confirm')
    setGeneratedPillars([])
    onClose()
  }

  const handleClose = () => {
    if (step === 'preview') {
      if (confirm('Discard generated strategy? Your current pillars will remain unchanged.')) {
        resetAndClose()
      }
    } else if (step !== 'loading') {
      resetAndClose()
    }
  }

  // STEP 1: Confirm
  if (step === 'confirm') {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-[500px] bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-serif font-normal text-warm-text-primary">
              Generate New Strategy
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <p className="text-warm-text-secondary">
              AI will analyze your business profile and create a personalized content strategy with 3-5 pillars.
            </p>

            {currentPillarCount > 0 && (
              <Card className="bg-blue-50 border-blue-200 p-4">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900 mb-1">
                      Your current strategy will be archived
                    </p>
                    <p className="text-sm text-blue-800">
                      Your {currentPillarCount} existing pillar{currentPillarCount > 1 ? 's' : ''} will be archived.
                      {postsExist && ` Your ${posts.length} post${posts.length > 1 ? 's' : ''} will remain visible with their original pillars.`}
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {postsExist && (
              <p className="text-sm text-warm-text-tertiary">
                You'll start creating content for your new strategy while keeping historical posts for analytics.
              </p>
            )}

            <div className="flex gap-2 pt-2">
              <Button
                onClick={handleGenerate}
                className="flex-1 bg-warm-accent hover:bg-warm-accent-hover text-white flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Generate Strategy
              </Button>
              <Button
                onClick={handleClose}
                variant="outline"
                className="border-warm-border"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  // STEP 2: Loading
  if (step === 'loading') {
    return (
      <Dialog open={isOpen} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-[500px] bg-white">
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 className="w-12 h-12 animate-spin text-warm-accent mb-4" />
            <h3 className="text-xl font-semibold text-warm-text-primary mb-2">
              Generating Your Strategy...
            </h3>
            <p className="text-sm text-warm-text-secondary text-center">
              Analyzing your business profile and creating personalized content pillars
            </p>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  // STEP 3: Preview
  if (step === 'preview') {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-[600px] bg-white max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-serif font-normal text-warm-text-primary">
              Review Your New Strategy
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            {/* Generated Pillars */}
            <div>
              <h3 className="font-semibold text-warm-text-primary mb-3">
                New Content Pillars ({generatedPillars.length})
              </h3>
              <div className="space-y-3">
                {generatedPillars.map((pillar, index) => (
                  <Card key={index} className="p-4 border-warm-border">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex-shrink-0"
                        style={{ backgroundColor: pillar.color }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-warm-text-primary mb-1">
                          {pillar.name}
                        </h4>
                        <p className="text-sm text-warm-text-secondary mb-2">
                          {pillar.description}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-warm-text-tertiary">
                          <span>{pillar.frequency}</span>
                          <span>•</span>
                          <span>{pillar.exampleTopics.length} example topics</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Info about what happens */}
            {currentPillarCount > 0 && (
              <Card className="bg-warm-card border-warm-border p-4">
                <p className="text-sm text-warm-text-secondary">
                  <strong className="text-warm-text-primary">What happens next:</strong>
                  {' '}Your {currentPillarCount} current pillar{currentPillarCount > 1 ? 's' : ''} will be archived
                  and these {generatedPillars.length} new pillars will become active.
                  {postsExist && ` Your ${posts.length} existing post${posts.length > 1 ? 's' : ''} will remain visible with their archived pillars for analytics.`}
                </p>
              </Card>
            )}

            {/* Actions */}
            <div className="flex gap-2 pt-2">
              <Button
                onClick={handleAccept}
                className="flex-1 bg-warm-accent hover:bg-warm-accent-hover text-white"
              >
                Accept New Strategy
              </Button>
              <Button
                onClick={handleGenerate}
                variant="outline"
                className="border-warm-border flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Regenerate
              </Button>
              <Button
                onClick={handleClose}
                variant="ghost"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  // STEP 4: Success
  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[400px] bg-white">
        <div className="flex flex-col items-center justify-center py-8">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-warm-text-primary mb-2">
            Strategy Updated!
          </h3>
          <p className="text-sm text-warm-text-secondary text-center">
            Your new content strategy is ready to use
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
