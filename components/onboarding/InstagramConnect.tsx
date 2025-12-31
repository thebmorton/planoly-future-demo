"use client"

import { useState } from "react"
import { useAccountsStore } from "@/store/useAccountsStore"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Instagram } from "lucide-react"

interface InstagramConnectProps {
  isOpen: boolean
  onClose: () => void
  onConnect: () => void
  onSkip: () => void
}

export function InstagramConnect({ isOpen, onClose, onConnect, onSkip }: InstagramConnectProps) {
  const [isConnecting, setIsConnecting] = useState(false)
  const { addAccount } = useAccountsStore()

  const handleConnect = () => {
    setIsConnecting(true)

    // Simulate OAuth flow
    setTimeout(() => {
      addAccount({
        platform: 'instagram',
        username: '@demo_account',
        profileImage: 'https://via.placeholder.com/40',
        followers: 1250,
        connectedAt: new Date().toISOString(),
      })
      setIsConnecting(false)
      onConnect()
    }, 1500)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-warm-text-primary">
            Connect your Instagram
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="text-center py-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 mb-4">
              <Instagram className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-warm-text-primary mb-2">
              Get AI-powered insights
            </h3>
            <p className="text-warm-text-secondary">
              Connect your Instagram account to receive personalized content strategy recommendations based on your actual performance.
            </p>
          </div>

          <div className="space-y-3">
            <Button
              onClick={handleConnect}
              disabled={isConnecting}
              className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white"
            >
              {isConnecting ? "Connecting..." : "Connect Instagram"}
            </Button>
            <Button
              variant="outline"
              onClick={onSkip}
              className="w-full"
            >
              Skip for now
            </Button>
          </div>

          <p className="text-xs text-warm-text-tertiary text-center">
            We'll never post without your permission
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
