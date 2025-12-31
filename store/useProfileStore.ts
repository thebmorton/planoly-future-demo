import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface ProfileData {
  // Step 1: Business basics
  businessName: string
  mainOffering: string

  // Step 2: Target customer
  targetCustomer: string

  // Step 3: Goals (multi-select)
  goals: string[]

  // Step 4: Challenges (multi-select)
  challenges: string[]

  // Step 5: Content types (multi-select)
  contentTypes: string[]

  // Step 6: Selling approach (multi-select)
  sellingTypes: string[]

  // Completion tracking
  onboardingComplete: boolean
}

interface ProfileStore {
  profile: ProfileData
  setProfile: (data: Partial<ProfileData>) => void
  completeOnboarding: () => void
  isOnboardingComplete: () => boolean
  resetProfile: () => void
}

const initialProfile: ProfileData = {
  businessName: '',
  mainOffering: '',
  targetCustomer: '',
  goals: [],
  challenges: [],
  contentTypes: [],
  sellingTypes: [],
  onboardingComplete: false,
}

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set, get) => ({
      profile: initialProfile,

      setProfile: (data) =>
        set((state) => ({
          profile: { ...state.profile, ...data },
        })),

      completeOnboarding: () =>
        set((state) => ({
          profile: { ...state.profile, onboardingComplete: true },
        })),

      isOnboardingComplete: () => get().profile.onboardingComplete,

      resetProfile: () => set({ profile: initialProfile }),
    }),
    {
      name: 'planoly-profile-storage',
    }
  )
)
