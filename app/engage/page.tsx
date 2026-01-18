"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Inbox, MessageSquare, Zap, BarChart3 } from "lucide-react"
import { InboxTab } from "@/components/engage/InboxTab"
import { QuickRepliesTab } from "@/components/engage/QuickRepliesTab"
import { AutoDMTab } from "@/components/engage/AutoDMTab"
import { EngagementAnalytics } from "@/components/engage/EngagementAnalytics"

export default function EngagePage() {
  return (
    <div className="flex flex-col h-full bg-warm-bg">
      {/* Page Header */}
      <div className="border-b border-warm-border bg-white px-8 py-6">
        <div>
          <h1 className="text-4xl font-serif font-normal text-warm-text-primary mb-2">
            Engage
          </h1>
          <p className="text-warm-text-secondary">
            Manage conversations and build relationships with your audience
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="inbox" className="flex-1 flex flex-col">
        <div className="border-b border-warm-border bg-white px-8">
          <TabsList className="bg-transparent border-0 h-auto p-0 space-x-6">
            <TabsTrigger
              value="inbox"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <Inbox className="w-4 h-4" />
              Inbox
            </TabsTrigger>
            <TabsTrigger
              value="quick-replies"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Quick Replies
            </TabsTrigger>
            <TabsTrigger
              value="auto-dm"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <Zap className="w-4 h-4" />
              Auto-DM
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              Analytics
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-auto">
          <TabsContent value="inbox" className="h-full m-0 p-8">
            <InboxTab />
          </TabsContent>
          <TabsContent value="quick-replies" className="h-full m-0 p-8">
            <QuickRepliesTab />
          </TabsContent>
          <TabsContent value="auto-dm" className="h-full m-0 p-8">
            <AutoDMTab />
          </TabsContent>
          <TabsContent value="analytics" className="h-full m-0 p-8">
            <EngagementAnalytics />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
