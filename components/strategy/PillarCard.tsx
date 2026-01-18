"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Pillar } from "@/store/usePillarsStore"
import { Edit3, Trash2, Sparkles } from "lucide-react"

interface PillarCardProps {
  pillar: Pillar
  onEdit: (pillar: Pillar) => void
  onDelete: (id: string) => void
}

export function PillarCard({ pillar, onEdit, onDelete }: PillarCardProps) {
  return (
    <Card className="bg-white border-warm-border p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        {/* Color Badge */}
        <div
          className="w-12 h-12 rounded-full flex-shrink-0 mt-1"
          style={{ backgroundColor: pillar.color }}
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-lg font-semibold text-warm-text-primary">
              {pillar.name}
            </h3>
            <div className="flex gap-1 flex-shrink-0">
              <button
                onClick={() => onEdit(pillar)}
                className="p-1.5 rounded-md hover:bg-warm-card text-warm-text-secondary hover:text-warm-text-primary transition-colors"
                title="Edit pillar"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(pillar.id)}
                className="p-1.5 rounded-md hover:bg-warm-card text-warm-text-secondary hover:text-red-500 transition-colors"
                title="Delete pillar"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {pillar.description && (
            <p className="text-warm-text-secondary text-sm mb-3 leading-relaxed">
              {pillar.description}
            </p>
          )}

          <div className="flex items-center gap-4 text-xs text-warm-text-tertiary">
            <span className="flex items-center gap-1">
              <span className="font-medium text-warm-text-secondary">
                {pillar.frequency}
              </span>
            </span>
          </div>

          {/* Generate Ideas Button */}
          <div className="mt-4 pt-4 border-t border-warm-border-light">
            <Button
              variant="outline"
              size="sm"
              className="border-warm-border text-warm-text-primary hover:bg-warm-card flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Generate Content Ideas
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
