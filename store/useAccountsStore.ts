import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface ConnectedAccount {
  platform: 'instagram' | 'tiktok' | 'facebook' | 'pinterest'
  username: string
  profileImage?: string
  followers?: number
  connectedAt: string
}

interface AccountsStore {
  accounts: ConnectedAccount[]
  addAccount: (account: ConnectedAccount) => void
  removeAccount: (platform: string) => void
  isConnected: (platform: string) => boolean
  getAccount: (platform: string) => ConnectedAccount | undefined
}

export const useAccountsStore = create<AccountsStore>()(
  persist(
    (set, get) => ({
      accounts: [],

      addAccount: (account) =>
        set((state) => ({
          accounts: [...state.accounts.filter((a) => a.platform !== account.platform), account],
        })),

      removeAccount: (platform) =>
        set((state) => ({
          accounts: state.accounts.filter((a) => a.platform !== platform),
        })),

      isConnected: (platform) =>
        get().accounts.some((a) => a.platform === platform),

      getAccount: (platform) =>
        get().accounts.find((a) => a.platform === platform),
    }),
    {
      name: 'planoly-accounts-storage',
    }
  )
)
