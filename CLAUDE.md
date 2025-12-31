# Planoly Future Demo

## 🎯 Project Overview

**Purpose:** Standalone Next.js prototype for Solo Seller Mode (renamed "Future Demo")
**User:** Ben Morton (Product Manager)
**Target Audience:** Direct-to-audience sellers (creators, product makers, service providers)

This is a **separate repository** from the unified Planoly prototype, focused exclusively on building out the future vision for solo creators who sell products/services directly to their audience.

**Live URL:** TBD (deploy with `vercel --prod`)
**Repository:** TBD
**Local Dev:** http://localhost:3001

---

## 📋 What Is Future Demo?

Reimagined content planning experience for **solo sellers** who need:
- Strategic guidance (not just scheduling tools)
- AI-powered business context
- Content strategy workspace (pillars, themes, campaigns)
- Simplified creation flow with templates
- Visual planning with strategic insights

**Core Differentiator:** AI-powered 8-stage business framework that transforms onboarding data into personalized content strategy.

**See:** `SOLO_SELLER_MODE_PROPOSAL.md` for complete product vision and implementation plan

---

## 🏗️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Figma design tokens
- **UI Components:** shadcn/ui (Radix UI primitives)
- **State Management:** Zustand with persist middleware
- **Fonts:** Google Fonts (DM Sans + Libre Caslon Text)
- **AI:** OpenAI API via Next.js API routes (future)
- **Deployment:** Vercel

---

## 🎨 Design System

### Color Palette (Figma Design System)

**CSS Variables** (defined in `app/globals.css`):

```css
/* Backgrounds */
--warm-bg: #FBFAF9;          /* Neutral/50 - lightest warm white */
--warm-card: #F5F1EE;        /* Almond/100 - warm beige card */
--warm-card-alt: #F2ECE6;    /* Almond/200 - deeper beige variation */

/* Borders */
--warm-border: #EAE1D6;      /* Almond/300 - warm taupe border */
--warm-border-light: #D9D5D3; /* Neutral/200 - lighter border */

/* Accents */
--warm-accent: #E97460;      /* Tomato/500 - warm coral (primary) */
--warm-accent-hover: #D8604C; /* Tomato/600 - deeper coral (hover) */
--warm-brown: #B1A28F;       /* Almond/600 - muted warm brown */
--warm-brown-dark: #6E655A;  /* Almond/900 - deeper brown */
--warm-berry: #A36B6E;       /* Berry/400 - dusty rose accent */

/* Text */
--text-primary: #3A3A3A;     /* Neutral/800 - dark charcoal */
--text-secondary: #6F6E6D;   /* Neutral/600 - medium gray */
--text-tertiary: #BEBBB9;    /* Neutral/300 - light gray */
```

**Tailwind Utilities** (use these in components):
- Backgrounds: `bg-warm-bg`, `bg-warm-card`, `bg-warm-card-alt`
- Borders: `border-warm-border`, `border-warm-border-light`
- Accents: `text-warm-accent`, `bg-warm-accent`, `hover:bg-warm-accent-hover`
- Browns: `text-warm-brown`, `text-warm-brown-dark`
- Text: `text-warm-text-primary`, `text-warm-text-secondary`, `text-warm-text-tertiary`

**Pill Badge Colors** (200 shades from Figma):
```typescript
const colors = [
  '#d1b5b6', // Berry/200 - light dusty rose
  '#dde1ec', // Cornflower/200 - light soft blue
  '#eae4b7', // Starfruit/200 - light soft yellow
  '#ebc7be', // Tomato/200 - light coral
  '#c3edd9', // Leaf/200 - light mint green
  '#fae5bf', // Gold/200 - light warm gold
]
```

### Typography

**Font Stack:**
- **Serif** (headings): Libre Caslon Text → Crimson Text → Georgia
- **Sans** (body/UI): DM Sans → Inter → system-ui

**Usage:**
- Main page titles: `font-serif` + `text-4xl` or `text-5xl`
- Section headings: `font-sans` + `text-xl` or `text-2xl` + `font-semibold`
- Body text: `font-sans` + `text-base`
- Secondary text: `text-sm` + `text-warm-text-secondary`

**Example:**
```tsx
<h1 className="text-5xl font-serif font-normal text-warm-text-primary">
  Welcome to Planoly Future Demo
</h1>
```

---

## 📁 Current Implementation Status

### ✅ Phase 1: Foundation (COMPLETE)

**Implemented:**
- Root layout with sidebar navigation
- Warm neutral color palette from Figma
- Typography system (DM Sans + Libre Caslon Text)
- Onboarding wizard (6 steps: business basics, target customer, goals, challenges, content types, selling types)
- Instagram connection flow (mock OAuth)
- Account analysis confirmation screen
- Business profile page (`/my-business`)
- Zustand stores with localStorage persistence

**Files Created:**
- `app/layout.tsx` - Root layout with fonts
- `app/page.tsx` - Homepage with onboarding trigger
- `app/my-business/page.tsx` - Business profile display
- `app/globals.css` - Figma color variables
- `tailwind.config.ts` - Extended color palette + fonts
- `components/layout/sidebar.tsx` - Navigation sidebar
- `components/layout/top-bar.tsx` - Top navigation bar
- `components/onboarding/OnboardingWizard.tsx` - 6-step wizard
- `components/onboarding/InstagramConnect.tsx` - OAuth flow mock
- `components/onboarding/AccountAnalysis.tsx` - Analysis confirmation
- `store/useProfileStore.ts` - Profile state management
- `store/useAccountsStore.ts` - Connected accounts state

**Data Model:**
```typescript
// Profile Store
interface Profile {
  businessName: string
  mainOffering: string
  targetCustomer: string
  goals: string[]
  challenges: string[]
  contentTypes: string[]
  sellingTypes: string[]
}

// Accounts Store
interface Account {
  platform: 'instagram'
  username: string
  followers: number
  profilePicture?: string
}
```

### 🚧 Phase 2A: Strategy Workspace Shell (NEXT)

**To Implement:**
- Strategy page with 4 tabs (Pillars | Themes | Campaigns | Overview)
- Onboarding tour (4-step walkthrough)
- Empty states for each tab
- Tab navigation with active states

**Files to Create:**
- `app/strategy/page.tsx`
- `components/strategy/OnboardingTour.tsx`
- `components/strategy/PillarsTab.tsx`
- `components/strategy/ThemesTab.tsx`
- `components/strategy/CampaignsTab.tsx`
- `components/strategy/OverviewTab.tsx`

### 🔜 Phase 2B: Pillars Tab with AI (FUTURE)

**To Implement:**
- Pillar CRUD operations
- OpenAI integration for pillar suggestions
- Pillar cards with colors and descriptions
- Empty state with "Generate AI suggestions" button

**Files to Create:**
- `store/useStrategyStore.ts`
- `app/api/generate-pillars/route.ts`
- `components/strategy/PillarCard.tsx`
- `components/strategy/CreatePillarDialog.tsx`
- `components/strategy/AIPillarSuggestions.tsx`
- `components/strategy/EmptyPillarsState.tsx`

---

## 🗂️ File Structure

```
planoly-future-demo/
├── app/
│   ├── api/                        # API routes (future)
│   │   └── generate-pillars/       # OpenAI pillar suggestions
│   ├── my-business/
│   │   └── page.tsx                # Business profile page ✅
│   ├── strategy/                   # Strategy workspace (future)
│   │   └── page.tsx
│   ├── layout.tsx                  # Root layout with sidebar ✅
│   ├── page.tsx                    # Homepage with onboarding ✅
│   └── globals.css                 # Figma color variables ✅
│
├── components/
│   ├── layout/
│   │   ├── sidebar.tsx             # Navigation sidebar ✅
│   │   └── top-bar.tsx             # Top bar ✅
│   ├── onboarding/
│   │   ├── OnboardingWizard.tsx    # 6-step wizard ✅
│   │   ├── InstagramConnect.tsx    # OAuth mock ✅
│   │   └── AccountAnalysis.tsx     # Analysis screen ✅
│   ├── strategy/                   # Strategy components (future)
│   │   ├── OnboardingTour.tsx
│   │   ├── PillarsTab.tsx
│   │   ├── PillarCard.tsx
│   │   └── ...
│   └── ui/                         # shadcn components
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       └── ...
│
├── lib/
│   ├── navigation.ts               # Nav config (future)
│   └── utils.ts                    # Tailwind cn() helper
│
├── store/
│   ├── useProfileStore.ts          # Onboarding profile ✅
│   ├── useAccountsStore.ts         # Connected accounts ✅
│   └── useStrategyStore.ts         # Pillars, themes (future)
│
├── CLAUDE.md                       # This file
├── SOLO_SELLER_MODE_PROPOSAL.md    # Complete product vision
├── tailwind.config.ts              # Warm palette + fonts ✅
├── package.json
└── README.md
```

---

## 🚀 Quick Start Commands

```bash
# Navigate to project
cd "/Users/benjaminmorton/AI Prototyping Projects/planoly-future-demo"

# Install dependencies (if needed)
npm install

# Start development server
npm run dev
# → http://localhost:3001

# Build for production
npm run build

# Deploy to Vercel
vercel --prod

# Git workflow
git status
git add .
git commit -m "feat: description"
git push
```

---

## 🎯 Key Patterns & Conventions

### Color Usage
- **Always use Tailwind utilities** instead of hardcoded hex values
- **Main backgrounds:** `bg-warm-bg` (page) → `bg-warm-card` (cards)
- **Text hierarchy:** `text-warm-text-primary` (headings) → `text-warm-text-secondary` (body) → `text-warm-text-tertiary` (captions)
- **Interactive states:** `bg-warm-accent hover:bg-warm-accent-hover`

### Typography Usage
- **Large headings:** `font-serif font-normal` (editorial style)
- **UI headings:** `font-sans font-semibold`
- **Body text:** `font-sans font-normal`
- **Size scale:** text-sm (13px) → text-base (15px) → text-lg (17px) → text-xl (19px) → text-4xl (36px) → text-5xl (48px)

### Component Patterns
- **Cards:** Use shadcn `<Card>` with `bg-warm-card` and `border-warm-border`
- **Buttons:** Primary = `bg-warm-accent hover:bg-warm-accent-hover text-white`
- **Icons:** Lucide React (2px stroke, rounded caps)
- **Spacing:** 8px, 12px, 16px, 24px, 32px increments

### State Management
- **Zustand stores** for all state
- **localStorage persistence** via `persist` middleware
- **Naming:** `useProfileStore`, `useAccountsStore`, `useStrategyStore`

### Modal/Dialog Patterns
- Use shadcn `<Dialog>` components
- Standard structure:
  ```tsx
  <Dialog open={isOpen} onOpenChange={onClose}>
    <DialogContent className="max-w-lg bg-white">
      <DialogHeader>
        <DialogTitle className="text-2xl font-bold text-warm-text-primary">
          Title
        </DialogTitle>
      </DialogHeader>
      {/* Content */}
    </DialogContent>
  </Dialog>
  ```

---

## 📐 Design Principles

1. **Warm & Calming** - Neutral palette, generous whitespace, soft accents
2. **Editorial Typography** - Mix serif headings with clean sans-serif UI
3. **Visual Hierarchy** - Clear content structure with consistent spacing
4. **Mobile-First** - Responsive design from 375px up
5. **Figma Fidelity** - Match design system tokens exactly

---

## 🔗 Navigation Structure

**Current Sidebar (6 items):**
1. **Home** - `/` (onboarding trigger)
2. **Strategy** - `/strategy` (future - Phase 2A)
3. **Create** - Coming soon
4. **Calendar** - Coming soon
5. **Analytics** - Coming soon
6. **My Business** - `/my-business` ✅

**Future Additions** (see SOLO_SELLER_MODE_PROPOSAL.md):
- Engagement hub
- Sales & checkout
- Content library
- Templates

---

## 💡 Working with AI Context

### Before Starting New Features
1. Check `SOLO_SELLER_MODE_PROPOSAL.md` for feature specifications
2. Review existing component patterns in `components/`
3. Use existing colors from `app/globals.css`
4. Follow typography patterns from `app/layout.tsx`

### When Adding New Pages
1. Create route in `app/[page]/page.tsx`
2. Add navigation item to sidebar
3. Use consistent layout patterns
4. Add to this CLAUDE.md file

### When Updating Design Tokens
1. Update `app/globals.css` for new CSS variables
2. Update `tailwind.config.ts` for Tailwind utilities
3. Document changes in this file
4. Update components to use new tokens

---

## 🐛 Known Issues & Decisions

### Resolved
- ✅ Color palette migrated to Figma design system (Neutral, Almond, Tomato)
- ✅ Typography updated to DM Sans + Libre Caslon Text
- ✅ Pill badge colors lightened to 200 shades for better readability

### Pending
- ⏳ Sidebar footer formatting (My Business active state border)
- ⏳ Strategy workspace implementation
- ⏳ OpenAI integration for AI-powered features

### Intentional Decisions
- **"Solo Seller Mode"** renamed to **"Future Demo"** throughout codebase
- **No mode toggle** - This is a standalone experience, not a toggle
- **Mock data patterns** - Instagram connection and analysis are simulated
- **Figma color fidelity** - Match design tokens exactly, not approximate

---

## 📚 Reference Documents

1. **SOLO_SELLER_MODE_PROPOSAL.md** - Complete product vision, 8-stage framework, implementation phases
2. **Figma Design System:**
   - Colors: https://www.figma.com/design/ALfDm7NWhCidgNsgZGPeA6/%F0%9F%A7%A9-Foundations?node-id=2690-52522
   - Typography: https://www.figma.com/design/ALfDm7NWhCidgNsgZGPeA6/%F0%9F%A7%A9-Foundations?node-id=2630-51932

---

## 🚢 Deployment

**Vercel Setup:**
```bash
# First time
vercel link

# Add environment variables (future)
vercel env add OPENAI_API_KEY

# Deploy to production
vercel --prod
```

**Environment Variables** (future):
```bash
# .env.local
OPENAI_API_KEY=sk-proj-...
```

---

## 📝 Git Workflow

```bash
# Feature branches
git checkout -b feature/strategy-workspace

# Commits
git add .
git commit -m "feat: add strategy workspace shell

- Created strategy page with 4 tabs
- Added onboarding tour component
- Implemented empty states

🤖 Generated with Claude Code
Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"

# Push
git push -u origin feature/strategy-workspace
```

---

## ✅ Next Steps (for Next Session)

**Immediate (Phase 2A):**
1. Create strategy workspace page (`/strategy`)
2. Build 4-tab structure (Pillars | Themes | Campaigns | Overview)
3. Add onboarding tour component
4. Implement empty states for each tab

**Future (Phase 2B):**
1. Add Zustand strategy store
2. Build pillar CRUD operations
3. Integrate OpenAI API for pillar suggestions
4. Create pillar cards and empty state

**Reference:** See `SOLO_SELLER_MODE_PROPOSAL.md` Phase 2A and 2B for detailed specifications

---

*Last Updated: December 31, 2025*
*Current Status: Phase 1 Complete (Foundation + Onboarding)*
*Next Phase: Strategy Workspace Shell (Phase 2A)*
