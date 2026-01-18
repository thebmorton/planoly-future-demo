"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Zap, AlertCircle, Users, MessageSquare, Clock } from "lucide-react"

interface AutoDMConfig {
  enabled: boolean
  welcomeMessage: string
  sendToNewFollowers: boolean
  sendToStoryReplies: boolean
  dailyLimit: number
}

const mockConfig: AutoDMConfig = {
  enabled: true,
  welcomeMessage: "Hey! 👋 Thanks so much for following me! I share tips on content strategy and social media planning every week. What brings you here today?",
  sendToNewFollowers: true,
  sendToStoryReplies: false,
  dailyLimit: 50
}

const mockStats = {
  sentToday: 12,
  sentThisWeek: 47,
  sentThisMonth: 183,
  averageResponseRate: 34
}

export function AutoDMTab() {
  const [config, setConfig] = useState<AutoDMConfig>(mockConfig)
  const [hasChanges, setHasChanges] = useState(false)

  const handleConfigChange = (updates: Partial<AutoDMConfig>) => {
    setConfig({ ...config, ...updates })
    setHasChanges(true)
  }

  const handleSave = () => {
    // In real app, would save to API/store
    setHasChanges(false)
  }

  const handleReset = () => {
    setConfig(mockConfig)
    setHasChanges(false)
  }

  const dailyLimitOptions = [10, 25, 50, 100, 250]

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-serif font-normal text-warm-text-primary mb-1">
          Auto-DM Settings
        </h2>
        <p className="text-warm-text-secondary">
          Automatically send welcome messages to new followers and story interactions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Master Toggle */}
          <Card className="bg-white border-warm-border p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-warm-accent/10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-warm-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-warm-text-primary">
                    Auto-DM {config.enabled ? 'Enabled' : 'Disabled'}
                  </h3>
                  <p className="text-sm text-warm-text-secondary">
                    {config.enabled ? 'Automatically sending messages' : 'No messages will be sent'}
                  </p>
                </div>
              </div>
              <Switch
                checked={config.enabled}
                onCheckedChange={(checked) => handleConfigChange({ enabled: checked })}
              />
            </div>
          </Card>

          {/* Welcome Message */}
          <Card className="bg-white border-warm-border p-6">
            <h3 className="font-semibold text-warm-text-primary mb-1">
              Welcome Message
            </h3>
            <p className="text-sm text-warm-text-secondary mb-4">
              This message will be sent automatically to trigger actions below
            </p>
            <Textarea
              value={config.welcomeMessage}
              onChange={(e) => handleConfigChange({ welcomeMessage: e.target.value })}
              rows={5}
              className="border-warm-border focus-visible:ring-warm-accent resize-none"
              placeholder="Type your welcome message..."
              disabled={!config.enabled}
            />
            <div className="flex items-center gap-2 mt-3 text-xs text-warm-text-tertiary">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Personalize with emojis and friendly language for better engagement</span>
            </div>
          </Card>

          {/* Trigger Settings */}
          <Card className="bg-white border-warm-border p-6">
            <h3 className="font-semibold text-warm-text-primary mb-4">
              Send Auto-DM When...
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border border-warm-border hover:bg-warm-bg transition-colors">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-warm-accent" />
                  <div>
                    <div className="font-medium text-warm-text-primary">
                      New Follower
                    </div>
                    <div className="text-sm text-warm-text-secondary">
                      Someone follows your account
                    </div>
                  </div>
                </div>
                <Switch
                  checked={config.sendToNewFollowers}
                  onCheckedChange={(checked) => handleConfigChange({ sendToNewFollowers: checked })}
                  disabled={!config.enabled}
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border border-warm-border hover:bg-warm-bg transition-colors">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-warm-accent" />
                  <div>
                    <div className="font-medium text-warm-text-primary">
                      Story Reply
                    </div>
                    <div className="text-sm text-warm-text-secondary">
                      Someone replies to your story
                    </div>
                  </div>
                </div>
                <Switch
                  checked={config.sendToStoryReplies}
                  onCheckedChange={(checked) => handleConfigChange({ sendToStoryReplies: checked })}
                  disabled={!config.enabled}
                />
              </div>
            </div>
          </Card>

          {/* Daily Limit */}
          <Card className="bg-white border-warm-border p-6">
            <h3 className="font-semibold text-warm-text-primary mb-1">
              Daily Limit
            </h3>
            <p className="text-sm text-warm-text-secondary mb-4">
              Maximum number of auto-DMs to send per day (prevents spam)
            </p>
            <div className="flex gap-2">
              {dailyLimitOptions.map((limit) => (
                <Button
                  key={limit}
                  variant={config.dailyLimit === limit ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleConfigChange({ dailyLimit: limit })}
                  disabled={!config.enabled}
                  className={config.dailyLimit === limit
                    ? 'bg-warm-accent text-white hover:bg-warm-accent/90'
                    : 'border-warm-border text-warm-text-secondary hover:bg-warm-card'}
                >
                  {limit}
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-3 text-xs text-warm-text-tertiary">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Today: {mockStats.sentToday} / {config.dailyLimit} sent</span>
            </div>
          </Card>

          {/* Save Changes */}
          {hasChanges && (
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={handleReset}
                className="border-warm-border text-warm-text-secondary hover:bg-warm-card"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                className="bg-warm-accent text-white hover:bg-warm-accent-hover"
              >
                Save Changes
              </Button>
            </div>
          )}
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-4">
          <Card className="bg-warm-card border-warm-border p-5">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-warm-accent" />
              <h3 className="font-semibold text-warm-text-primary">
                Usage Stats
              </h3>
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-2xl font-bold text-warm-text-primary">
                  {mockStats.sentToday}
                </div>
                <div className="text-sm text-warm-text-secondary">
                  Sent today
                </div>
              </div>
              <div className="h-px bg-warm-border" />
              <div>
                <div className="text-xl font-semibold text-warm-text-primary">
                  {mockStats.sentThisWeek}
                </div>
                <div className="text-sm text-warm-text-secondary">
                  This week
                </div>
              </div>
              <div className="h-px bg-warm-border" />
              <div>
                <div className="text-xl font-semibold text-warm-text-primary">
                  {mockStats.sentThisMonth}
                </div>
                <div className="text-sm text-warm-text-secondary">
                  This month
                </div>
              </div>
              <div className="h-px bg-warm-border" />
              <div>
                <div className="text-xl font-semibold text-warm-accent">
                  {mockStats.averageResponseRate}%
                </div>
                <div className="text-sm text-warm-text-secondary">
                  Response rate
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-blue-50 border-blue-200 p-5">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900">
                <p className="font-medium mb-1">Instagram Limits</p>
                <p className="text-blue-800">
                  Instagram has daily DM limits to prevent spam. Keep your daily limit reasonable to avoid restrictions.
                </p>
              </div>
            </div>
          </Card>

          <Card className="bg-warm-card border-warm-border p-5">
            <h3 className="font-semibold text-warm-text-primary mb-2">
              Best Practices
            </h3>
            <ul className="text-sm text-warm-text-secondary space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-warm-accent">•</span>
                <span>Keep messages short and friendly</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-warm-accent">•</span>
                <span>Ask an engaging question</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-warm-accent">•</span>
                <span>Avoid links in first message</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-warm-accent">•</span>
                <span>Use emojis to add personality</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  )
}
