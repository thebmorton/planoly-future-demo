"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PillarsTab } from "@/components/strategy/PillarsTab"
import { ThemesTab } from "@/components/strategy/ThemesTab"
import { CampaignsTab } from "@/components/strategy/CampaignsTab"
import { OverviewTab } from "@/components/strategy/OverviewTab"
import { ArchiveTab } from "@/components/strategy/ArchiveTab"
import { GenerateStrategyModal } from "@/components/strategy/GenerateStrategyModal"
import { Target, Calendar, Rocket, BarChart3, Archive, Sparkles } from "lucide-react"

export default function StrategyPage() {
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false)
  return (
    <div className="flex flex-col h-full bg-warm-bg">
      {/* Page Header */}
      <div className="border-b border-warm-border bg-white px-8 py-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-serif font-normal text-warm-text-primary mb-2">
              Content Strategy
            </h1>
            <p className="text-warm-text-secondary">
              Define your content pillars, themes, and campaigns to create a cohesive brand presence
            </p>
          </div>
          <button
            onClick={() => setIsGenerateModalOpen(true)}
            className="px-4 py-2 bg-warm-accent hover:bg-warm-accent-hover text-white rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Generate Strategy
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="pillars" className="h-full flex flex-col">
          <div className="border-b border-warm-border bg-white px-8">
            <TabsList className="bg-transparent border-none h-14 gap-2">
              <TabsTrigger
                value="pillars"
                className="data-[state=active]:bg-warm-card data-[state=active]:text-warm-text-primary text-warm-text-secondary hover:text-warm-text-primary px-4 py-2 rounded-md transition-all flex items-center gap-2"
              >
                <Target className="w-4 h-4" />
                Pillars
              </TabsTrigger>
              <TabsTrigger
                value="themes"
                className="data-[state=active]:bg-warm-card data-[state=active]:text-warm-text-primary text-warm-text-secondary hover:text-warm-text-primary px-4 py-2 rounded-md transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Themes
              </TabsTrigger>
              <TabsTrigger
                value="campaigns"
                className="data-[state=active]:bg-warm-card data-[state=active]:text-warm-text-primary text-warm-text-secondary hover:text-warm-text-primary px-4 py-2 rounded-md transition-all flex items-center gap-2"
              >
                <Rocket className="w-4 h-4" />
                Campaigns
              </TabsTrigger>
              <TabsTrigger
                value="overview"
                className="data-[state=active]:bg-warm-card data-[state=active]:text-warm-text-primary text-warm-text-secondary hover:text-warm-text-primary px-4 py-2 rounded-md transition-all flex items-center gap-2"
              >
                <BarChart3 className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="archive"
                className="data-[state=active]:bg-warm-card data-[state=active]:text-warm-text-primary text-warm-text-secondary hover:text-warm-text-primary px-4 py-2 rounded-md transition-all flex items-center gap-2"
              >
                <Archive className="w-4 h-4" />
                Archive
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-auto">
            <TabsContent value="pillars" className="h-full m-0 p-8">
              <PillarsTab />
            </TabsContent>
            <TabsContent value="themes" className="h-full m-0 p-8">
              <ThemesTab />
            </TabsContent>
            <TabsContent value="campaigns" className="h-full m-0 p-8">
              <CampaignsTab />
            </TabsContent>
            <TabsContent value="overview" className="h-full m-0 p-8">
              <OverviewTab />
            </TabsContent>
            <TabsContent value="archive" className="h-full m-0 p-8">
              <ArchiveTab />
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Generate Strategy Modal */}
      <GenerateStrategyModal
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
      />
    </div>
  )
}
