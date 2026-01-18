"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Package, GraduationCap, MessageSquare, Megaphone, Heart } from "lucide-react"

interface Template {
  id: string
  name: string
  description: string
  category: string
  icon: React.ReactNode
}

const TEMPLATES: Template[] = [
  {
    id: "product-showcase",
    name: "Product Showcase",
    description: "Highlight a product's features and benefits",
    category: "Product",
    icon: <Package className="w-5 h-5" />,
  },
  {
    id: "behind-the-scenes",
    name: "Behind the Scenes",
    description: "Share your creative process",
    category: "Storytelling",
    icon: <Heart className="w-5 h-5" />,
  },
  {
    id: "educational-carousel",
    name: "Educational Carousel",
    description: "Teach your audience with a multi-slide post",
    category: "Education",
    icon: <GraduationCap className="w-5 h-5" />,
  },
  {
    id: "testimonial",
    name: "Customer Testimonial",
    description: "Showcase social proof and success stories",
    category: "Product",
    icon: <MessageSquare className="w-5 h-5" />,
  },
  {
    id: "how-to-guide",
    name: "How-To Guide",
    description: "Step-by-step tutorial or instructions",
    category: "Education",
    icon: <FileText className="w-5 h-5" />,
  },
  {
    id: "launch-announcement",
    name: "Launch Announcement",
    description: "Announce a new product or feature",
    category: "Promotion",
    icon: <Megaphone className="w-5 h-5" />,
  },
]

interface TemplateSelectorProps {
  onSelectTemplate: (templateId: string) => void
  onStartBlank: () => void
}

export function TemplateSelector({ onSelectTemplate, onStartBlank }: TemplateSelectorProps) {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Start Blank Option */}
      <Card
        className="bg-white border-2 border-warm-accent border-dashed p-6 mb-8 cursor-pointer hover:bg-warm-card transition-colors"
        onClick={onStartBlank}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-warm-accent/10 flex items-center justify-center flex-shrink-0">
            <FileText className="w-6 h-6 text-warm-accent" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-warm-text-primary mb-1">
              Start from Blank
            </h3>
            <p className="text-sm text-warm-text-secondary">
              Create a post from scratch without a template
            </p>
          </div>
          <Button className="bg-warm-accent hover:bg-warm-accent-hover text-white">
            Start Blank
          </Button>
        </div>
      </Card>

      {/* Templates Grid */}
      <div>
        <h2 className="text-xl font-semibold text-warm-text-primary mb-4">
          Choose a Template
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {TEMPLATES.map((template) => (
            <Card
              key={template.id}
              className="bg-white border-warm-border p-6 cursor-pointer hover:shadow-md hover:border-warm-accent transition-all"
              onClick={() => onSelectTemplate(template.id)}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-warm-card flex items-center justify-center flex-shrink-0 text-warm-accent">
                  {template.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-warm-text-primary">
                      {template.name}
                    </h3>
                    <span className="text-xs text-warm-text-tertiary bg-warm-card px-2 py-1 rounded whitespace-nowrap">
                      {template.category}
                    </span>
                  </div>
                  <p className="text-sm text-warm-text-secondary leading-relaxed">
                    {template.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Helper Text */}
      <p className="text-xs text-warm-text-tertiary mt-6 text-center">
        Templates provide suggested structure and caption hooks to help you create faster
      </p>
    </div>
  )
}
