import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Pillar {
  id: string
  name: string
  description: string
  color: string
  frequency: string // e.g., "2-3x per week"
  exampleTopics: string[]
  order: number
  archived: boolean // Whether this pillar has been archived (replaced by new strategy)
}

interface PillarsStore {
  pillars: Pillar[]
  addPillar: (pillar: Omit<Pillar, 'id' | 'order' | 'archived'>) => void
  updatePillar: (id: string, updates: Partial<Pillar>) => void
  deletePillar: (id: string) => void
  reorderPillars: (pillars: Pillar[]) => void
  archiveAllPillars: () => void
  getPillarById: (id: string) => Pillar | undefined
  getActivePillars: () => Pillar[]
  getArchivedPillars: () => Pillar[]
}

export const usePillarsStore = create<PillarsStore>()(
  persist(
    (set, get) => ({
      pillars: [],

      addPillar: (pillarData) => {
        const newPillar: Pillar = {
          ...pillarData,
          id: `pillar_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          order: get().pillars.length,
          archived: false, // New pillars are always active
        }
        set((state) => ({
          pillars: [...state.pillars, newPillar],
        }))
      },

      updatePillar: (id, updates) => {
        set((state) => ({
          pillars: state.pillars.map((pillar) =>
            pillar.id === id ? { ...pillar, ...updates } : pillar
          ),
        }))
      },

      deletePillar: (id) => {
        set((state) => ({
          pillars: state.pillars
            .filter((pillar) => pillar.id !== id)
            .map((pillar, index) => ({ ...pillar, order: index })),
        }))
      },

      reorderPillars: (pillars) => {
        set({
          pillars: pillars.map((pillar, index) => ({
            ...pillar,
            order: index,
          })),
        })
      },

      getPillarById: (id) => {
        return get().pillars.find((pillar) => pillar.id === id)
      },

      archiveAllPillars: () => {
        set((state) => ({
          pillars: state.pillars.map((pillar) => ({
            ...pillar,
            archived: true,
          })),
        }))
      },

      getActivePillars: () => {
        return get().pillars.filter((pillar) => !pillar.archived)
      },

      getArchivedPillars: () => {
        return get().pillars.filter((pillar) => pillar.archived)
      },
    }),
    {
      name: 'planoly-pillars-storage',
    }
  )
)
