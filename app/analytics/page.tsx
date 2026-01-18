"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, TrendingUp, Users, Clock, Sparkles } from "lucide-react"
import { PerformanceMetrics } from "@/components/analytics/PerformanceMetrics"
import { AudienceInsights } from "@/components/analytics/AudienceInsights"
import { BestTimesAnalysis } from "@/components/analytics/BestTimesAnalysis"
import { AIRecommendations } from "@/components/analytics/AIRecommendations"

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col h-full bg-warm-bg">
      {/* Page Header */}
      <div className="border-b border-warm-border bg-white px-8 py-6">
        <div>
          <h1 className="text-4xl font-serif font-normal text-warm-text-primary mb-2">
            Analytics
          </h1>
          <p className="text-warm-text-secondary">
            Track your performance, understand your audience, and optimize your strategy
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="performance" className="flex-1 flex flex-col">
        <div className="border-b border-warm-border bg-white px-8">
          <TabsList className="bg-transparent border-0 h-auto p-0 space-x-6">
            <TabsTrigger
              value="performance"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              Performance
            </TabsTrigger>
            <TabsTrigger
              value="audience"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <Users className="w-4 h-4" />
              Audience
            </TabsTrigger>
            <TabsTrigger
              value="timing"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <Clock className="w-4 h-4" />
              Best Times
            </TabsTrigger>
            <TabsTrigger
              value="recommendations"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              AI Insights
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-auto">
          <TabsContent value="performance" className="h-full m-0 p-8">
            <PerformanceMetrics />
          </TabsContent>
          <TabsContent value="audience" className="h-full m-0 p-8">
            <AudienceInsights />
          </TabsContent>
          <TabsContent value="timing" className="h-full m-0 p-8">
            <BestTimesAnalysis />
          </TabsContent>
          <TabsContent value="recommendations" className="h-full m-0 p-8">
            <AIRecommendations />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
