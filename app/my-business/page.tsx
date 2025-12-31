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
          <AlertCircle className="w-12 h-12 text-[#D97757] mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-[#2D2A27] mb-2">
            Complete onboarding first
          </h2>
          <p className="text-[#6B6560] mb-4">
            You haven't completed your business profile yet. Please complete the onboarding to see your profile.
          </p>
          <Button
            onClick={() => window.location.reload()}
            className="bg-[#D97757] hover:bg-[#C86847] text-white"
          >
            Start Onboarding
          </Button>
        </Card>
      </div>
    )
  }

  const TagBadge = ({ children, color }: { children: React.ReactNode; color: string }) => (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
      style={{ backgroundColor: color, color: '#2D2A27' }}
    >
      {children}
    </span>
  )

  const colors = ['#FFE4E1', '#E6F3FF', '#FFF4E6', '#E8F5E9', '#F3E5F5', '#FFF9C4']

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#2D2A27] mb-2">My Business Profile</h1>
          <p className="text-[#6B6560]">Your business information and preferences</p>
        </div>
        <Button
          variant="outline"
          onClick={resetProfile}
          className="text-[#6B6560]"
        >
          Reset Profile
        </Button>
      </div>

      <div className="space-y-6">
        {/* Business Basics */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#F0EBE3] flex items-center justify-center">
              <User className="w-5 h-5 text-[#8B7355]" />
            </div>
            <h2 className="text-xl font-semibold text-[#2D2A27]">Business Basics</h2>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-[#6B6560] mb-1">Business Name</p>
              <p className="text-lg text-[#2D2A27]">{profile.businessName}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-[#6B6560] mb-1">What You Offer</p>
              <p className="text-[#2D2A27]">{profile.mainOffering}</p>
            </div>
          </div>
        </Card>

        {/* Target Customer */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#F0EBE3] flex items-center justify-center">
              <Target className="w-5 h-5 text-[#8B7355]" />
            </div>
            <h2 className="text-xl font-semibold text-[#2D2A27]">Target Customer</h2>
          </div>
          <p className="text-[#2D2A27]">{profile.targetCustomer}</p>
        </Card>

        {/* Goals */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#F0EBE3] flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-[#8B7355]" />
            </div>
            <h2 className="text-xl font-semibold text-[#2D2A27]">Goals</h2>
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
            <div className="w-10 h-10 rounded-full bg-[#F0EBE3] flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-[#8B7355]" />
            </div>
            <h2 className="text-xl font-semibold text-[#2D2A27]">Challenges</h2>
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
            <div className="w-10 h-10 rounded-full bg-[#F0EBE3] flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#8B7355]" />
            </div>
            <h2 className="text-xl font-semibold text-[#2D2A27]">Content Types</h2>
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
            <div className="w-10 h-10 rounded-full bg-[#F0EBE3] flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-[#8B7355]" />
            </div>
            <h2 className="text-xl font-semibold text-[#2D2A27]">What You Sell</h2>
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
              <div className="w-10 h-10 rounded-full bg-[#F0EBE3] flex items-center justify-center">
                <Instagram className="w-5 h-5 text-[#8B7355]" />
              </div>
              <h2 className="text-xl font-semibold text-[#2D2A27]">Connected Accounts</h2>
            </div>
            <div className="space-y-3">
              {accounts.map((account) => (
                <div key={account.platform} className="flex items-center gap-3 p-3 bg-[#F7F6F4] rounded-lg">
                  <Instagram className="w-5 h-5 text-[#8B7355]" />
                  <div>
                    <p className="font-medium text-[#2D2A27]">{account.username}</p>
                    <p className="text-sm text-[#6B6560]">{account.followers?.toLocaleString()} followers</p>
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
