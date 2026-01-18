"use client"

import { useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { NAVIGATION, type NavItem } from "@/lib/navigation"

interface SidebarItemProps {
  icon: React.ReactNode
  text: string
  isActive?: boolean
  onClick?: () => void
  comingSoon?: boolean
}

function SidebarItem({ icon, text, isActive, onClick, comingSoon }: SidebarItemProps) {
  const [showTooltip, setShowTooltip] = useState(false)

  const baseClasses =
    "flex items-center h-12 cursor-pointer font-medium text-[15px] relative py-1 mx-0.5 whitespace-nowrap overflow-hidden transition-all duration-200"

  const activeClasses = isActive
    ? "bg-warm-card-alt text-warm-brown border-l-4 border-warm-accent rounded-r-lg pl-1 pr-2"
    : "text-warm-text-secondary hover:bg-warm-card rounded-lg px-2"

  const handleClick = () => {
    if (comingSoon) {
      return
    }
    onClick?.()
  }

  return (
    <div className="relative">
      <div
        className={`${baseClasses} ${activeClasses} ${comingSoon ? "cursor-not-allowed opacity-60" : ""}`}
        onClick={handleClick}
        onMouseEnter={() => comingSoon && setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <span className="flex items-center justify-center w-8 shrink-0">{icon}</span>
        <span className="ml-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden">
          {text}
        </span>
      </div>

      {/* Coming Soon Tooltip */}
      {comingSoon && showTooltip && (
        <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 z-50 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-md whitespace-nowrap pointer-events-none">
          Coming soon
          <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
        </div>
      )}
    </div>
  )
}

export function Sidebar() {
  const router = useRouter()
  const pathname = usePathname()

  const handleNavClick = (item: NavItem) => {
    if (item.comingSoon) {
      return
    }

    if (item.path) {
      router.push(item.path)
    }
  }

  return (
    <nav className="group flex flex-col justify-between min-h-full w-[68px] hover:w-60 overflow-x-hidden border-r border-warm-border p-2 text-sm font-sans transition-all duration-300 ease-in-out hover:delay-300 z-10 flex-shrink-0 bg-warm-bg">
      <div>
        {/* Logo Section */}
        <div className="flex cursor-pointer my-3 mb-8 whitespace-nowrap items-center">
          <div className="w-8 h-8 flex items-center justify-center mx-3 shrink-0">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Workmark%3DFalse%2C%20Icon%3DTrue-3RlwBc8UUsG1S3CA7KN64UK1zxV3Vx.png"
              alt="Planoly Logo"
              className="w-8 h-8 object-contain"
            />
          </div>
          <div className="h-6 flex items-center transition-opacity duration-300 opacity-0 group-hover:opacity-100">
            <svg
              width="96"
              height="12"
              viewBox="0 0 192 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-24 h-6"
            >
              <path
                d="M84.5505 1.59924C84.5505 1.59924 88.0174 1.59924 89.7323 1.59924C89.9353 1.59924 90.0902 1.73015 90.2014 1.85888C94.3403 6.71561 98.4705 11.5789 102.601 16.44C102.686 16.5403 102.78 16.6363 102.935 16.8087V1.61015H107.512V22.2829C107.512 22.2829 104.01 22.2894 102.468 22.2894C102.171 22.2894 101.983 22.2912 101.796 21.9687C97.7265 17.1622 93.6531 12.3622 89.5774 7.56215C89.4531 7.41597 89.3265 7.26979 89.1367 7.04943V22.2523H84.5483V1.59924H84.5505Z"
                fill="#3A3A3A"
              />
              <path
                d="M126.723 22.8764C123.187 22.8676 120.023 21.8313 117.387 19.4182C112.747 15.168 112.993 8.00508 117.9 4.06036C120.817 1.7149 124.177 0.84872 127.869 1.09963C130.747 1.29381 133.336 2.23636 135.577 4.07127C139.24 7.07127 140.432 11.904 138.503 16.1214C137.366 18.6044 135.429 20.3214 133 21.5084C131.024 22.4749 128.918 22.8873 126.725 22.8764H126.723ZM126.732 18.5084C128.421 18.5127 130.018 18.1462 131.512 17.3433C135.806 15.0349 135.8 9.38836 132.082 6.92508C129.084 4.93963 124.315 4.95054 121.345 6.97745C117.71 9.45599 117.773 14.7251 121.528 17.0793C123.121 18.0785 124.869 18.5062 126.734 18.5084H126.732Z"
                fill="#3A3A3A"
              />
              <path
                d="M2.27637 1.63415C2.27637 1.63415 10.9665 1.59488 15.1905 1.63851C17.5273 1.66251 19.528 2.50033 20.9069 4.48142C22.9862 7.46615 22.6436 12.936 17.9309 14.8407C17.1105 15.1723 16.1789 15.3578 15.2931 15.3818C12.6596 15.4538 6.86473 15.4145 6.86473 15.4145V22.2829H2.27637V1.63415ZM6.86691 11.3912C6.86691 11.3912 12.3345 11.3956 15.0836 11.3869C15.8145 11.3825 16.4516 11.064 16.888 10.4727C17.6647 9.42324 17.7018 8.25379 17.1891 7.1127C16.7156 6.0567 15.7884 5.6356 14.6385 5.6356C12.1556 5.6356 6.86473 5.63779 6.86473 5.63779V11.3912H6.86691Z"
                fill="#3A3A3A"
              />
              <path d="M33.0113 18.3011H46.8222V22.2873H28.4404V1.64294H33.0113V18.3011Z" fill="#3A3A3A" />
              <path d="M164.296 18.2727V22.2916H145.927V1.65161H150.487V18.2727H164.296Z" fill="#3A3A3A" />
              <path
                d="M179.627 11.6793C181.949 9.36873 189.771 1.62109 189.771 1.62109C189.771 1.62109 184.299 1.632 184.277 1.632C184.227 1.632 184.174 1.63855 184.12 1.65164C184.065 1.66473 184.013 1.68218 183.96 1.704C183.838 1.752 183.723 1.81964 183.64 1.90037C183.173 2.34982 177.02 8.24291 177.02 8.24291C177.02 8.24291 170.867 2.352 170.4 1.90037C170.315 1.81964 170.2 1.752 170.08 1.704C170.027 1.68218 169.975 1.66255 169.92 1.65164C169.866 1.64073 169.814 1.632 169.763 1.632C169.739 1.632 164.27 1.62109 164.27 1.62109C164.27 1.62109 172.091 9.36873 174.413 11.6793C174.629 11.8953 174.712 12.1069 174.712 12.4102C174.703 14.8778 174.723 22.2895 174.723 22.2895H179.32C179.32 22.2895 179.339 14.88 179.331 12.4102C179.331 12.1091 179.414 11.8953 179.63 11.6793"
                fill="#3A3A3A"
              />
              <path
                d="M68.104 1.84798V1.85889C68.104 1.85889 68.104 1.85234 68.0997 1.85016C67.9884 1.62761 67.8488 1.60361 67.6459 1.60361C67.6044 1.59925 63.6946 1.59925 63.6531 1.60361C63.4502 1.60361 63.3106 1.62761 63.1993 1.85016C59.8328 8.59416 53.0059 22.2742 53.0059 22.2742C53.0059 22.2742 57.0509 22.2742 57.5811 22.2742C57.8909 22.2742 58.0197 22.2585 58.1419 21.9054C58.6109 20.928 59.0364 19.9767 59.4815 19.0123C59.6386 18.6873 59.7979 18.3622 59.9528 18.0371C60.0684 17.7949 60.2059 17.7011 60.4764 17.6989C62.2 17.7033 70.3426 17.6989 70.827 17.6989C71.0975 17.7011 71.235 17.7927 71.3506 18.0371C71.5055 18.3622 71.6648 18.6873 71.8219 19.0123C72.267 19.9767 72.6924 20.928 73.1615 21.9054C73.2837 22.2585 73.4124 22.2742 73.7222 22.2742C74.2524 22.2742 78.2975 22.2742 78.2975 22.2742C78.2975 22.2742 71.4706 8.59198 68.104 1.85016V1.84798ZM62.0997 13.6582L65.6517 6.36216L69.2037 13.6582H62.1019H62.0997Z"
                fill="#3A3A3A"
              />
            </svg>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="space-y-1">
          {NAVIGATION.main.map((item, index) => {
            const IconComponent = item.icon
            const isActive = item.path ? pathname === item.path : false

            return (
              <SidebarItem
                key={index}
                icon={<IconComponent className="w-5 h-5" />}
                text={item.text}
                isActive={isActive}
                onClick={() => handleNavClick(item)}
                comingSoon={item.comingSoon}
              />
            )
          })}
        </div>
      </div>

      {/* Footer Section */}
      <div className="pb-3 pt-2 border-t border-warm-border">
        <div className="px-2 space-y-2">
          {NAVIGATION.footer.map((item, index) => {
            const IconComponent = item.icon
            const isActive = item.path ? pathname === item.path : false
            return (
              <SidebarItem
                key={index}
                icon={<IconComponent className="w-5 h-5" />}
                text={item.text}
                isActive={isActive}
                onClick={() => handleNavClick(item)}
              />
            )
          })}
        </div>
      </div>
    </nav>
  )
}
