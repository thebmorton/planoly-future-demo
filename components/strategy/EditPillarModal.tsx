"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { usePillarsStore, Pillar } from "@/store/usePillarsStore"

interface EditPillarModalProps {
  isOpen: boolean
  onClose: () => void
  pillar: Pillar | null
}

const PILLAR_COLORS = [
  { name: "Coral", hex: "#ebc7be" },      // Tomato/200
  { name: "Mint", hex: "#c3edd9" },       // Leaf/200
  { name: "Gold", hex: "#fae5bf" },       // Gold/200
  { name: "Blue", hex: "#dde1ec" },       // Cornflower/200
  { name: "Yellow", hex: "#eae4b7" },     // Starfruit/200
  { name: "Rose", hex: "#d1b5b6" },       // Berry/200
]

const FREQUENCY_OPTIONS = [
  "1x per week",
  "2-3x per week",
  "4-5x per week",
  "Daily",
  "As needed",
]

export function EditPillarModal({ isOpen, onClose, pillar }: EditPillarModalProps) {
  const updatePillar = usePillarsStore((state) => state.updatePillar)

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [selectedColor, setSelectedColor] = useState(PILLAR_COLORS[0].hex)
  const [frequency, setFrequency] = useState(FREQUENCY_OPTIONS[1])

  // Pre-fill form when pillar changes
  useEffect(() => {
    if (pillar) {
      setName(pillar.name)
      setDescription(pillar.description)
      setSelectedColor(pillar.color)
      setFrequency(pillar.frequency)
    }
  }, [pillar])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim() || !pillar) return

    updatePillar(pillar.id, {
      name: name.trim(),
      description: description.trim(),
      color: selectedColor,
      frequency,
    })

    onClose()
  }

  const handleClose = () => {
    onClose()
  }

  if (!pillar) return null

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif font-normal text-warm-text-primary">
            Edit Content Pillar
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-warm-text-primary font-medium">
              Pillar Name *
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Behind the Scenes"
              className="border-warm-border focus:border-warm-accent"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-warm-text-primary font-medium">
              Description
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What will you share in this pillar?"
              className="border-warm-border focus:border-warm-accent min-h-[80px]"
            />
          </div>

          {/* Color Picker */}
          <div className="space-y-2">
            <Label className="text-warm-text-primary font-medium">
              Color
            </Label>
            <div className="flex gap-2">
              {PILLAR_COLORS.map((color) => (
                <button
                  key={color.hex}
                  type="button"
                  onClick={() => setSelectedColor(color.hex)}
                  className={`w-10 h-10 rounded-full transition-all ${
                    selectedColor === color.hex
                      ? "ring-2 ring-warm-accent ring-offset-2"
                      : "hover:scale-110"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Frequency */}
          <div className="space-y-2">
            <Label className="text-warm-text-primary font-medium">
              Posting Frequency
            </Label>
            <div className="grid grid-cols-2 gap-2">
              {FREQUENCY_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFrequency(option)}
                  className={`px-3 py-2 rounded-md text-sm transition-all ${
                    frequency === option
                      ? "bg-warm-accent text-white"
                      : "bg-warm-card text-warm-text-primary hover:bg-warm-card-alt"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="border-warm-border text-warm-text-primary hover:bg-warm-card"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-warm-accent hover:bg-warm-accent-hover text-white"
            >
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
