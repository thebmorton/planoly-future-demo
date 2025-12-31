"use client"

import { useEffect, useState } from "react"
import { useProfileStore } from "@/store/useProfileStore"
import { useAccountsStore } from "@/store/useAccountsStore"
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard"
import { InstagramConnect } from "@/components/onboarding/InstagramConnect"
import { AccountAnalysis } from "@/components/onboarding/AccountAnalysis"

export default function Home() {
  const { isOnboardingComplete } = useProfileStore()
  const { isConnected } = useAccountsStore()
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [showInstagramConnect, setShowInstagramConnect] = useState(false)
  const [showAccountAnalysis, setShowAccountAnalysis] = useState(false)

  // Check if onboarding should be triggered
  useEffect(() => {
    if (!isOnboardingComplete()) {
      setShowOnboarding(true)
    }
  }, [isOnboardingComplete])

  // Handle onboarding completion
  const handleOnboardingComplete = () => {
    setShowOnboarding(false)
    // Optionally show Instagram connect flow
    if (!isConnected('instagram')) {
      setTimeout(() => {
        setShowInstagramConnect(true)
      }, 500)
    }
  }

  // Handle Instagram connection
  const handleInstagramConnect = () => {
    setShowInstagramConnect(false)
    setTimeout(() => {
      setShowAccountAnalysis(true)
    }, 500)
  }

  return (
    <>
      <div className="flex flex-col items-center justify-center h-full p-8">
        <div className="max-w-2xl text-center space-y-4">
          <h1 className="text-5xl font-serif font-normal text-warm-text-primary">
            Welcome to Planoly Future Demo
          </h1>
          <p className="text-lg text-warm-text-secondary">
            This is the Future Demo - a reimagined experience for content creators and business owners.
          </p>
          <div className="mt-8 p-6 bg-warm-card rounded-lg border border-warm-border">
            <h2 className="text-xl font-semibold text-warm-brown mb-3">Getting Started</h2>
            <p className="text-warm-text-secondary">
              Navigate to <span className="font-semibold text-warm-accent">Strategy</span> in the sidebar
              to begin building your content pillars and planning your social media strategy.
            </p>
          </div>
        </div>
      </div>

      {/* Onboarding Modals */}
      <OnboardingWizard
        isOpen={showOnboarding}
        onClose={() => setShowOnboarding(false)}
        onComplete={handleOnboardingComplete}
      />

      <InstagramConnect
        isOpen={showInstagramConnect}
        onClose={() => setShowInstagramConnect(false)}
        onConnect={handleInstagramConnect}
        onSkip={() => setShowInstagramConnect(false)}
      />

      <AccountAnalysis
        isOpen={showAccountAnalysis}
        onClose={() => setShowAccountAnalysis(false)}
        onConfirm={() => setShowAccountAnalysis(false)}
      />
    </>
  );
}
