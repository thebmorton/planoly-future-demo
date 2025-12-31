"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Check, TrendingUp, Users, Heart } from "lucide-react"

interface AccountAnalysisProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}

export function AccountAnalysis({ isOpen, onClose, onConfirm }: AccountAnalysisProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-warm-text-primary">
            Account Analysis Complete
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-warm-card rounded-lg p-6 border border-warm-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center">
                <Check className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-warm-text-primary">@demo_account</h3>
                <p className="text-sm text-warm-text-secondary">1.2K followers</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-warm-accent mt-0.5" />
                <div>
                  <p className="font-medium text-warm-text-primary">Top performing content</p>
                  <p className="text-sm text-warm-text-secondary">Educational posts and behind-the-scenes content</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-warm-accent mt-0.5" />
                <div>
                  <p className="font-medium text-warm-text-primary">Audience demographics</p>
                  <p className="text-sm text-warm-text-secondary">Primarily women aged 25-40, active 6-9 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Heart className="w-5 h-5 text-warm-accent mt-0.5" />
                <div>
                  <p className="font-medium text-warm-text-primary">Engagement rate</p>
                  <p className="text-sm text-warm-text-secondary">4.2% average (above industry benchmark)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#FFF9F5] border border-warm-accent/20 rounded-lg p-4">
            <p className="text-sm text-warm-text-secondary">
              <span className="font-semibold text-warm-accent">Tip:</span> We've used these insights to pre-populate content pillar suggestions in your Strategy workspace.
            </p>
          </div>

          <Button
            onClick={onConfirm}
            className="w-full bg-warm-accent hover:bg-warm-accent-hover text-white"
          >
            Continue to Dashboard
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
