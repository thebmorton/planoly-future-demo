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
      path: "/create",
    },
    {
      icon: Calendar,
      text: "Calendar",
      path: "/calendar",
    },
    {
      icon: MessageCircle,
      text: "Engage",
      path: "/engage",
    },
    {
      icon: DollarSign,
      text: "Sell",
      path: "/sell",
    },
    {
      icon: BarChart3,
      text: "Analytics",
      path: "/analytics",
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
