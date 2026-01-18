"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Grid3x3, List } from "lucide-react"
import { CalendarView } from "@/components/calendar/CalendarView"
import { GridView } from "@/components/calendar/GridView"
import { QueueView } from "@/components/calendar/QueueView"

export default function CalendarPage() {
  return (
    <div className="flex flex-col h-full bg-warm-bg">
      {/* Page Header */}
      <div className="border-b border-warm-border bg-white px-8 py-6">
        <div>
          <h1 className="text-4xl font-serif font-normal text-warm-text-primary mb-2">
            Content Calendar
          </h1>
          <p className="text-warm-text-secondary">
            Plan and visualize your content schedule
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="calendar" className="flex-1 flex flex-col">
        <div className="border-b border-warm-border bg-white px-8">
          <TabsList className="bg-transparent border-0 h-auto p-0 space-x-6">
            <TabsTrigger
              value="calendar"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Calendar
            </TabsTrigger>
            <TabsTrigger
              value="grid"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <Grid3x3 className="w-4 h-4" />
              Grid
            </TabsTrigger>
            <TabsTrigger
              value="queue"
              className="bg-transparent border-0 border-b-2 border-transparent data-[state=active]:border-warm-accent data-[state=active]:bg-transparent rounded-none px-0 pb-3 font-medium text-warm-text-secondary data-[state=active]:text-warm-accent data-[state=active]:shadow-none flex items-center gap-2"
            >
              <List className="w-4 h-4" />
              Queue
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-auto">
          <TabsContent value="calendar" className="h-full m-0 p-8">
            <CalendarView />
          </TabsContent>
          <TabsContent value="grid" className="h-full m-0 p-8">
            <GridView />
          </TabsContent>
          <TabsContent value="queue" className="h-full m-0 p-8">
            <QueueView />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
