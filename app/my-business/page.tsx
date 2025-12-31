"use client"

import { useProfileStore } from "@/store/useProfileStore"
import { useAccountsStore } from "@/store/useAccountsStore"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Target, Lightbulb, AlertCircle, FileText, DollarSign, Instagram } from "lucide-react"

export default function MyBusinessPage() {
  const { profile, isOnboardingComplete, resetProfile } = useProfileStore()
  const { accounts } = useAccountsStore()

  if (!isOnboardingComplete()) {
    return (
      <div className="flex items-center justify-center h-full p-8">
        <Card className="max-w-md p-8 text-center">
          <AlertCircle className="w-12 h-12 text-warm-accent mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-warm-text-primary mb-2">
            Complete onboarding first
          </h2>
          <p className="text-warm-text-secondary mb-4">
            You haven't completed your business profile yet. Please complete the onboarding to see your profile.
          </p>
          <Button
            onClick={() => window.location.reload()}
            className="bg-warm-accent hover:bg-warm-accent-hover text-white"
          >
            Start Onboarding
          </Button>
        </Card>
      </div>
    )
  }

  const TagBadge = ({ children, color }: { children: React.ReactNode; color: string }) => (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-warm-text-primary"
      style={{ backgroundColor: color }}
    >
      {children}
    </span>
  )

  // Figma design system 200 shades for pill badges (lighter, calming tones)
  const colors = [
    '#d1b5b6', // Berry/200 - light dusty rose
    '#dde1ec', // Cornflower/200 - light soft blue
    '#eae4b7', // Starfruit/200 - light soft yellow
    '#ebc7be', // Tomato/200 - light coral (substituting for Magic)
    '#c3edd9', // Leaf/200 - light mint green
    '#fae5bf', // Gold/200 - light warm gold
  ]

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-serif font-normal text-warm-text-primary mb-2">My Business Profile</h1>
          <p className="text-warm-text-secondary">Your business information and preferences</p>
        </div>
        <Button
          variant="outline"
          onClick={resetProfile}
          className="text-warm-text-secondary"
        >
          Reset Profile
        </Button>
      </div>

      <div className="space-y-6">
        {/* Business Basics */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-warm-card-alt flex items-center justify-center">
              <User className="w-5 h-5 text-warm-brown" />
            </div>
            <h2 className="text-xl font-semibold text-warm-text-primary">Business Basics</h2>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-warm-text-secondary mb-1">Business Name</p>
              <p className="text-lg text-warm-text-primary">{profile.businessName}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-warm-text-secondary mb-1">What You Offer</p>
              <p className="text-warm-text-primary">{profile.mainOffering}</p>
            </div>
          </div>
        </Card>

        {/* Target Customer */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-warm-card-alt flex items-center justify-center">
              <Target className="w-5 h-5 text-warm-brown" />
            </div>
            <h2 className="text-xl font-semibold text-warm-text-primary">Target Customer</h2>
          </div>
          <p className="text-warm-text-primary">{profile.targetCustomer}</p>
        </Card>

        {/* Goals */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-warm-card-alt flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-warm-brown" />
            </div>
            <h2 className="text-xl font-semibold text-warm-text-primary">Goals</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.goals.map((goal, index) => (
              <TagBadge key={goal} color={colors[index % colors.length]}>
                {goal}
              </TagBadge>
            ))}
          </div>
        </Card>

        {/* Challenges */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-warm-card-alt flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-warm-brown" />
            </div>
            <h2 className="text-xl font-semibold text-warm-text-primary">Challenges</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.challenges.map((challenge, index) => (
              <TagBadge key={challenge} color={colors[index % colors.length]}>
                {challenge}
              </TagBadge>
            ))}
          </div>
        </Card>

        {/* Content Types */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-warm-card-alt flex items-center justify-center">
              <FileText className="w-5 h-5 text-warm-brown" />
            </div>
            <h2 className="text-xl font-semibold text-warm-text-primary">Content Types</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.contentTypes.map((type, index) => (
              <TagBadge key={type} color={colors[index % colors.length]}>
                {type}
              </TagBadge>
            ))}
          </div>
        </Card>

        {/* Selling Types */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-warm-card-alt flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-warm-brown" />
            </div>
            <h2 className="text-xl font-semibold text-warm-text-primary">What You Sell</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.sellingTypes.map((type, index) => (
              <TagBadge key={type} color={colors[index % colors.length]}>
                {type}
              </TagBadge>
            ))}
          </div>
        </Card>

        {/* Connected Accounts */}
        {accounts.length > 0 && (
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-warm-card-alt flex items-center justify-center">
                <Instagram className="w-5 h-5 text-warm-brown" />
              </div>
              <h2 className="text-xl font-semibold text-warm-text-primary">Connected Accounts</h2>
            </div>
            <div className="space-y-3">
              {accounts.map((account) => (
                <div key={account.platform} className="flex items-center gap-3 p-3 bg-warm-card rounded-lg">
                  <Instagram className="w-5 h-5 text-warm-brown" />
                  <div>
                    <p className="font-medium text-warm-text-primary">{account.username}</p>
                    <p className="text-sm text-warm-text-secondary">{account.followers?.toLocaleString()} followers</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
