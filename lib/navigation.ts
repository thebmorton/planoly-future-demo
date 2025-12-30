import { Target, Sparkles, Calendar, MessageCircle, DollarSign, BarChart3, User, HelpCircle, type LucideIcon } from "lucide-react"

export interface NavItem {
  icon: LucideIcon
  text: string
  path?: string
  comingSoon?: boolean
}

export interface NavigationConfig {
  main: NavItem[]
  footer: NavItem[]
}

export const NAVIGATION: NavigationConfig = {
  main: [
    {
      icon: Target,
      text: "Strategy",
      path: "/strategy",
    },
    {
      icon: Sparkles,
      text: "Create",
      comingSoon: true,
    },
    {
      icon: Calendar,
      text: "Calendar",
      comingSoon: true,
    },
    {
      icon: MessageCircle,
      text: "Engage",
      comingSoon: true,
    },
    {
      icon: DollarSign,
      text: "Sell",
      comingSoon: true,
    },
    {
      icon: BarChart3,
      text: "Analytics",
      comingSoon: true,
    },
  ],
  footer: [
    {
      icon: User,
      text: "My Business",
      path: "/my-business",
    },
    {
      icon: HelpCircle,
      text: "Help",
    },
  ],
}
