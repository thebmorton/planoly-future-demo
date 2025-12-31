"use client"

import { useState } from "react"
import { useProfileStore } from "@/store/useProfileStore"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"

interface OnboardingWizardProps {
  isOpen: boolean
  onClose: () => void
  onComplete: () => void
}

const GOALS_OPTIONS = [
  "Build brand awareness",
  "Grow my audience",
  "Drive sales",
  "Build community",
  "Establish thought leadership",
]

const CHALLENGES_OPTIONS = [
  "Finding time to create content",
  "Coming up with fresh ideas",
  "Staying consistent",
  "Understanding what works",
  "Managing multiple platforms",
]

const CONTENT_TYPES_OPTIONS = [
  "Educational posts",
  "Behind-the-scenes",
  "Product showcases",
  "Customer stories",
  "Tips & tutorials",
]

const SELLING_TYPES_OPTIONS = [
  "Physical products",
  "Digital products",
  "Services",
  "Courses",
  "Memberships",
]

export function OnboardingWizard({ isOpen, onClose, onComplete }: OnboardingWizardProps) {
  const [step, setStep] = useState(1)
  const { profile, setProfile, completeOnboarding } = useProfileStore()

  const [localData, setLocalData] = useState({
    businessName: profile.businessName,
    mainOffering: profile.mainOffering,
    targetCustomer: profile.targetCustomer,
    goals: profile.goals,
    challenges: profile.challenges,
    contentTypes: profile.contentTypes,
    sellingTypes: profile.sellingTypes,
  })

  const totalSteps = 6
  const progress = (step / totalSteps) * 100

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
    } else {
      // Final step - save and complete
      setProfile(localData)
      completeOnboarding()
      onComplete()
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const toggleMultiSelect = (field: 'goals' | 'challenges' | 'contentTypes' | 'sellingTypes', value: string) => {
    setLocalData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }))
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return localData.businessName.length >= 2 && localData.mainOffering.length >= 20
      case 2:
        return localData.targetCustomer.length >= 20
      case 3:
        return localData.goals.length > 0
      case 4:
        return localData.challenges.length > 0
      case 5:
        return localData.contentTypes.length > 0
      case 6:
        return localData.sellingTypes.length > 0
      default:
        return false
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-warm-text-primary">
            Let's set up your profile
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Bar */}
          <div>
            <div className="flex justify-between text-sm text-warm-text-secondary mb-2">
              <span>Step {step} of {totalSteps}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Step Content */}
          <div className="min-h-[300px]">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-warm-text-primary">Tell us about your business</h3>
                <div className="space-y-2">
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input
                    id="businessName"
                    placeholder="e.g., The Crafty Corner"
                    value={localData.businessName}
                    onChange={(e) => setLocalData({ ...localData, businessName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mainOffering">What do you offer? (20 chars min)</Label>
                  <Textarea
                    id="mainOffering"
                    placeholder="e.g., Handmade jewelry and accessories for modern women who love unique, sustainable fashion"
                    value={localData.mainOffering}
                    onChange={(e) => setLocalData({ ...localData, mainOffering: e.target.value })}
                    rows={4}
                  />
                  <p className="text-xs text-warm-text-tertiary">{localData.mainOffering.length} / 20</p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-warm-text-primary">Who's your ideal customer?</h3>
                <div className="space-y-2">
                  <Label htmlFor="targetCustomer">Describe your target customer (20 chars min)</Label>
                  <Textarea
                    id="targetCustomer"
                    placeholder="e.g., Creative women aged 25-40 who value sustainability and want to express their unique style"
                    value={localData.targetCustomer}
                    onChange={(e) => setLocalData({ ...localData, targetCustomer: e.target.value })}
                    rows={4}
                  />
                  <p className="text-xs text-warm-text-tertiary">{localData.targetCustomer.length} / 20</p>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-warm-text-primary">What are your goals?</h3>
                <p className="text-warm-text-secondary">Select all that apply</p>
                <div className="space-y-3">
                  {GOALS_OPTIONS.map((goal) => (
                    <div key={goal} className="flex items-center space-x-2">
                      <Checkbox
                        id={`goal-${goal}`}
                        checked={localData.goals.includes(goal)}
                        onCheckedChange={() => toggleMultiSelect('goals', goal)}
                      />
                      <Label htmlFor={`goal-${goal}`} className="font-normal cursor-pointer">
                        {goal}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-warm-text-primary">What challenges do you face?</h3>
                <p className="text-warm-text-secondary">Select all that apply</p>
                <div className="space-y-3">
                  {CHALLENGES_OPTIONS.map((challenge) => (
                    <div key={challenge} className="flex items-center space-x-2">
                      <Checkbox
                        id={`challenge-${challenge}`}
                        checked={localData.challenges.includes(challenge)}
                        onCheckedChange={() => toggleMultiSelect('challenges', challenge)}
                      />
                      <Label htmlFor={`challenge-${challenge}`} className="font-normal cursor-pointer">
                        {challenge}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-warm-text-primary">What content do you create?</h3>
                <p className="text-warm-text-secondary">Select all that apply</p>
                <div className="space-y-3">
                  {CONTENT_TYPES_OPTIONS.map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={`content-${type}`}
                        checked={localData.contentTypes.includes(type)}
                        onCheckedChange={() => toggleMultiSelect('contentTypes', type)}
                      />
                      <Label htmlFor={`content-${type}`} className="font-normal cursor-pointer">
                        {type}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-warm-text-primary">What do you sell?</h3>
                <p className="text-warm-text-secondary">Select all that apply</p>
                <div className="space-y-3">
                  {SELLING_TYPES_OPTIONS.map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={`selling-${type}`}
                        checked={localData.sellingTypes.includes(type)}
                        onCheckedChange={() => toggleMultiSelect('sellingTypes', type)}
                      />
                      <Label htmlFor={`selling-${type}`} className="font-normal cursor-pointer">
                        {type}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4 border-t border-warm-border">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
            >
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="bg-warm-accent hover:bg-warm-accent-hover text-white"
            >
              {step === totalSteps ? "Complete" : "Continue"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
