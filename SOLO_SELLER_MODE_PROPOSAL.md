# Solo Seller Mode: Product Proposal
**Planoly Unified Prototype - Mode Toggle Experience**

*Target: Direct-to-audience sellers (non-technical, solo entrepreneurs)*
*Build Approach: Desktop-first, incremental key screens*
*Visual Style: Notion-like minimalism + iOS-native elegance*

---

## Executive Summary

Transform Planoly into a comprehensive business and content platform for solo sellers through a new "Solo Seller Mode" toggle. This mode reimagines the product for digital creators, physical product makers, and service providers who need strategic guidance, not just scheduling tools.

**Core Innovation**: AI-powered 8-stage business framework (Goal → Monetization → Strategy → Creation → Distribution → Engagement → Sales → Analytics) with Notion-like organizational flexibility.

**Key Differentiators**:
- Guided business setup that creates personalized AI context
- Content strategy workspace (not just calendar scheduling)
- Template library for non-designers
- Unified social inbox with AI-powered engagement prompts
- Integrated link-in-bio with booking and checkout
- Instagram analytics with actionable AI insights
- Consumer-grade simplicity (remove enterprise complexity)

---

## Target Audience

**Primary Users: Direct-to-Audience Sellers**
- **Digital product creators** - Course creators, template sellers, ebook authors, membership communities
- **Physical product makers** - Etsy sellers, handmade goods, small batch products, print-on-demand
- **Service providers** - Coaches, consultants, freelancers, personal trainers, photographers, event planners

**User Characteristics**:
- Work solo (minimal team collaboration needed)
- Not tech-savvy or familiar with enterprise software
- Need strategic guidance, not just tools
- Monetize directly through audience (not brand sponsorships)
- Struggle with content strategy and consistency

---

## The 8-Stage User Flow

### Implementation: Hybrid Progressive System

**Stages 1-2: Guided Onboarding** (one-time setup wizard, can be revisited)
- Goal Setting: Why am I doing this?
- Monetization: What am I selling?

**Stages 3-8: Persistent Workspace Tabs** (soft-guided progression, all accessible)
- Content Strategy: Define pillars, themes, campaigns
- Content Creation: Make posts using templates + AI
- Distribution/Planning: Calendar scheduling
- Engagement: Unified inbox, auto-DMs, comment management
- Sale/Checkout: Link-in-bio, bookings, checkout flow
- Analytics/Performance: Instagram insights + AI recommendations

### Detailed Stage Breakdown

#### Stage 1: Goal Setting
**Purpose**: Understand user's "why" to power better AI recommendations

**Questions**:
1. "What's your main goal with social media?"
   - Sell products/services
   - Build community
   - Get clients/customers
   - Grow audience
   - Multiple goals

2. "In 90 days, you'd love to..." (free text)
   - Example: "Have 50 paying customers for my course"

3. "Your biggest challenge right now:"
   - Don't know what to post
   - Not enough time
   - Content doesn't get engagement
   - Can't convert followers to customers

**Data Captured**: `SoloSellerProfile` (goal, success vision, challenges)

---

#### Stage 2: Monetization
**Purpose**: Define what they're selling to create targeted content strategy

**Questions**:
1. "What are you selling?"
   - Digital products (courses, templates, ebooks)
   - Physical products (handmade, Etsy, small batch)
   - Services (coaching, consulting, freelance)
   - Multiple things
   - Still figuring it out

2. "What's your main product or service?" (input)
   - Example: "1:1 life coaching for busy moms"

3. "What problem does it solve?" (textarea)
   - Example: "Helps moms find balance and purpose"

4. "What makes yours unique?" (textarea)
   - Example: "I've raised 3 kids while building a 6-figure business"

5. "Who's your dream customer?" (textarea)
   - Prompt: "Be specific! Age, lifestyle, pain points, what they care about"

**Data Captured**: `MonetizationProfile` (offering, problem, unique value, target customer)

**AI Trigger**: After completion, generate initial content strategy

---

#### Stage 2.5: Social Account Linking (Optional but Recommended)
**Purpose**: Connect Instagram to personalize experience and reduce empty states

**Timing**: Between Monetization (Stage 2) and Strategy (Stage 3)

**Presentation**:
```
"Connect your Instagram to personalize your experience"

✨ We'll use your account to:
- Pre-fill your business info (from bio)
- Analyze your content style (existing posts)
- Import your conversations (DMs, comments)
- Show real performance data (analytics)

[Connect Instagram]  [Skip for now]
```

**If Connected - Data Used**:
1. **Profile Analysis** (for onboarding refinement)
   - Instagram bio → Suggest business description, detect keywords
   - Follower count → Set realistic goals
   - Existing posts → Detect content themes
   - **Confirmation step**: "We noticed you post about [topics]. Is this correct?"

2. **Content Import** (for calendar/grid)
   - Recent published posts (last 30-90 days) → Populate grid/calendar as historical content
   - Post media and captions → Import to content library
   - Caption analysis → Detect brand voice and tone
   - **User control**: "Show these in your grid?" (yes/no toggle)
   - **Note**: Only posts created within Planoly will show as "scheduled" for future dates

3. **Engagement Import** (for inbox)
   - Last 30 days of DMs → Populate unified inbox
   - Recent comments → Show in comment manager
   - **Privacy note**: "This data stays local, never shared"

4. **Analytics Baseline** (for performance tracking)
   - Last 90 days of post performance → Show real data
   - Follower growth → Trend analysis
   - Best performing content → Inform AI recommendations

**If Skipped**:
- Onboarding proceeds with manual input
- Empty states show "Connect Instagram to see real data"
- Can connect later from Settings or any empty state
- Mock data used for demo purposes

**Technical Implementation** (Mock for Prototype):
- OAuth flow simulation (show connect screen, don't actually auth)
- Use mock data that looks like imported Instagram data
- Demonstrate value without building real integration
- "Connected" state shows: profile pic, @username, follower count

**Privacy & Trust**:
- Clear explanation of what data is accessed
- Emphasize local storage (not uploaded to servers)
- Option to disconnect anytime
- Only request Instagram Basic Display API permissions (read-only)

**Data Model Addition**:
```typescript
interface ConnectedAccount {
  platform: 'instagram' | 'tiktok' | 'facebook',
  connected: boolean,
  username: string,
  profilePicture: string,
  followerCount: number,
  connectedAt: string,
  lastSyncAt: string,
  permissions: string[]
}
```

---

#### Stage 3: Content Strategy Workspace
**Purpose**: Notion-like workspace for defining brand and content approach

**Sections**:

1. **Brand Voice & Values** (AI-generated, user-editable)
   - Tone words (e.g., "authentic", "encouraging", "professional")
   - Words to avoid
   - Key messaging themes

2. **Content Pillars** (3-5 core topics)
   - Card-based layout with drag-to-reorder
   - Each pillar:
     - Title (e.g., "Behind My Process")
     - Description
     - Color code (for calendar)
     - Post frequency
     - Example topics list
     - "Generate ideas" AI button
   - Can add, edit, delete pillars

3. **Monthly Themes** (optional)
   - Calendar-style view
   - Assign theme to each month
   - Link to relevant pillars
   - Example: "January: New Year Fresh Starts"

4. **Campaign Ideas** (saved from AI)
   - Product launches
   - Seasonal promotions
   - Engagement campaigns
   - Multi-post sequences

**AI Integration**:
- Initial strategy generation (uses Goal + Monetization data)
- "Regenerate strategy" button
- Per-pillar idea generation
- Content gap alerts ("You haven't posted about [pillar] in 2 weeks")

**Database Views** (top-right toggle):
- Cards view (default)
- Table view
- Calendar view (themes)

---

#### Stage 4: Content Creation
**Purpose**: Simplified post creation with templates and AI assistance

**Workflow**:

1. **Entry Points**:
   - "Create Post" button → Template selector
   - Calendar date click → Quick create
   - AI suggestion → One-click create from suggestion

2. **Template Selector** (modal)
   - Categories: Product, Education, Engagement, Promotion, Storytelling
   - Templates:
     - Product showcase
     - Behind-the-scenes
     - Educational carousel
     - Testimonial
     - How-to guide
     - Myth-busting
     - Personal story
     - Question/poll
     - Launch announcement
   - Each template shows preview + description
   - Click template → Pre-filled creator

3. **Simplified Post Creator**
   - Step 1: Select template (or start blank)
   - Step 2: Choose content pillar (auto-tags, color-codes)
   - Step 3: Upload media
   - Step 4: Write caption
     - AI button: "Generate caption for this"
     - Hook suggestions (contextual to pillar)
     - Hashtag auto-suggestions
   - Step 5: Schedule
     - "Best time" (AI recommendation) - one click
     - Or pick custom date/time
   - Platform: Instagram pre-selected (can add others)

**AI Touchpoints**:
- Caption generation (based on pillar + user profile)
- Hook suggestions (real-time as they type)
- Hashtag recommendations
- Best posting time prediction
- Image optimization suggestions

**Removed from Team Mode**:
- Channel-specific caption variations
- Approval workflows
- Advanced scheduling options
- Bulk operations (moved to separate feature)

---

#### Stage 5: Distribution/Planning
**Purpose**: Visual-first planning combining calendar scheduling and Instagram grid aesthetics

**Core Philosophy**:
Instagram users treat their grid as their homepage/landing page. They need to plan aesthetically (not just chronologically) to maintain visual cohesion and brand identity. This stage provides three complementary views for different planning mindsets.

---

### Three Planning Views

#### 1. 📅 Calendar View
**Purpose**: Timeline-based scheduling across platforms

**Enhancements to Existing Calendar**:
- **Color-coded by pillar** (not by label)
- **Pillar distribution visibility**: See at-a-glance if one pillar is over/under-represented
- **"Suggested next post"** card based on gaps
- **One-click reschedule** (drag-drop already exists)
- **Campaign view mode**: Filter to show only campaign posts
- **Drag from drafts**: Pull unscheduled content directly onto calendar dates

**AI Integration**:
- Smart scheduling: "Post this [pillar] on Tuesday at 2pm"
- Gap alerts: "You need a [pillar] post this week"
- Campaign planning wizard: "Plan a launch campaign"
- Batch scheduling: "Schedule next 7 days of content"

---

#### 2. 📱 Grid View (NEW - Critical Feature)
**Purpose**: Instagram visual aesthetic planning - see and arrange your grid before it goes live

**Why This Matters**:
- Users plan visually, not just chronologically
- Instagram grid is their digital storefront/homepage
- Aesthetic patterns matter (color flow, content balance, composition)
- Need to see the "before and after" transformation

**Layout**:
```
┌─────────────────────────────────────────────────────────┐
│  Current Grid (Published)    Future Grid (Scheduled)    │
│  ┌─────────────────────┐    ┌─────────────────────┐    │
│  │ [post] [post] [post]│    │ [post] [post] [post]│    │
│  │ [post] [post] [post]│    │ [post] [post] [post]│    │
│  │ [post] [post] [post]│    │ [post] [post] [post]│    │
│  └─────────────────────┘    └─────────────────────┘    │
│  ⚠️ 2 collab posts missing   Drag to reorder →        │
└─────────────────────────────────────────────────────────┘
```

**Key Features**:

1. **Last 9 Published Posts** (Current Grid)
   - Fetched from Instagram API
   - 4:5 aspect ratio thumbnails (true Instagram proportions)
   - **Collaboration post awareness**:
     - Display "⚠️ X collab posts not shown" indicator
     - Explain: "Instagram doesn't share collab posts via API"
     - Option to manually upload missing posts to fill gaps
   - Read-only (can't reorder published content)
   - Click to see post analytics

2. **Upcoming Posts Grid** (Future Grid)
   - Shows next 9+ scheduled posts in grid order
   - **Fully drag-and-drop reorderable**
   - Color-coded badges showing content pillar
   - Hover to see post caption preview
   - Schedule date stamp on each thumbnail
   - Visual indicators:
     - Green check: Fully ready to publish
     - Yellow clock: Needs caption/hashtags
     - Blue wand: AI-suggested placement

3. **Side-by-Side Preview**
   - See transformation: Current → Future
   - Detect aesthetic patterns:
     - "Your grid alternates product/lifestyle every 3 posts"
     - "Color flow: Warm → Cool → Warm detected"
   - AI suggestions:
     - "Try moving the pink post here for better balance"
     - "Your grid is heavy on product posts - add 1-2 lifestyle posts"

4. **Content Pillar Visual Indicators**
   - Subtle color badges on thumbnails
   - Example: Product Launch (coral), BTS (mint), Educational (gold)
   - Toggle to see pillar distribution overlay
   - Click pillar badge to filter grid by that pillar

5. **Drag-and-Drop Capabilities**:
   - Reorder within grid (swap positions)
   - Drag from Content Bank → Grid
   - Drag from Grid → Calendar (converts to date-specific post)
   - Drag from Calendar → Grid (removes specific date, adds to queue)

**Edge Cases Handled**:
- **Fewer than 9 scheduled posts**: Show empty grid slots with "Add post" prompt
- **More than 9 scheduled posts**: Scroll to see additional rows (12, 15, 18 posts)
- **Missing collaboration posts**:
  - Show count of missing posts
  - Provide manual upload option
  - Explain in onboarding: "We show what we can access from Instagram's API"

**Mobile Considerations** (for future):
- Grid view works best on desktop (primary use case)
- Mobile: Show vertical scrolling list of upcoming posts
- Tap to reorder (not drag-and-drop on mobile)

---

#### 3. 📋 Queue View
**Purpose**: Simple linear post queue for users who don't care about grid aesthetics

**Features**:
- Vertical list of upcoming posts
- Shows next 20-30 posts in chronological order
- Quick actions: Edit, Delete, Duplicate, Reschedule
- Drag to reorder (changes publish date)
- Best for users who:
  - Don't focus on Instagram grid aesthetics
  - Plan for multiple platforms equally
  - Prefer list-based workflows

---

### Content Bank / Drafts Sidebar
**Purpose**: Hold unscheduled content that can be dragged onto calendar or grid

**Features**:
- Sidebar panel (collapsible)
- Shows all content that has:
  - No publish date set
  - Been created but not scheduled
  - Been removed from calendar/grid
- Filterable by:
  - Content pillar
  - Media type (photo, carousel, video, story)
  - Creation date
  - AI-suggested ("Ready to publish")
- Actions:
  - Drag to calendar or grid
  - Quick edit
  - Delete
  - Duplicate

**Visual Design**:
- Small thumbnail previews (2:3 aspect ratio for sidebar space)
- First line of caption shown
- Content pillar color badge
- Status indicator (draft, needs review, ready)

---

### Cross-View Interactions

**Drag-and-Drop Between Views**:
- Calendar → Grid: Removes date, adds to grid queue
- Grid → Calendar: Opens date picker, schedules
- Drafts → Calendar: Opens date picker
- Drafts → Grid: Adds to grid queue
- Grid → Drafts: Unschedules, moves to drafts

**Unified State Management**:
- All views share same content data
- Changes in one view instantly reflected in others
- Undo/redo support across all views

---

### AI Integration for Distribution

**Smart Grid Suggestions**:
- "Your grid looks better with the blue post here" (visual harmony)
- "Try posting this pillar type on Thursdays - they perform 40% better"
- "Alternate product/lifestyle posts for engagement balance"

**Pattern Detection**:
- Analyze successful grid arrangements from past performance
- Detect user's aesthetic preferences (color patterns, composition flow)
- Suggest posting rhythm: "You typically post Mon/Wed/Fri - continue?"

**Simplified from Team Mode**:
- Remove: Multi-account switching, team collaboration, complex filters
- Keep: Visual planning, drag-drop, quick add, notes, multiple views

---

#### Stage 6: Engagement
**Purpose**: Manage audience interactions and build relationships

**Core Features**:

1. **Unified Social Inbox** (Primary View)
   - All Instagram interactions in one place:
     - Direct messages (DMs)
     - Post comments
     - Story replies
     - Mentions
   - Layout:
     - Left sidebar: Conversation list (sortable by unread, date, importance)
     - Main area: Active conversation thread
     - Right panel: Quick info (user profile, past interactions, customer tags)
   - Mock data showing realistic conversations with customers

2. **Auto-DM Templates & Triggers**
   - Template Library:
     - "Thanks for following!"
     - "Product inquiry response"
     - "Booking confirmation"
     - "Shipping update"
     - Custom templates (user-created)
   - Trigger Setup (Mock UI):
     - When: New follower, Specific keyword, Story reaction, Post save
     - Send: Selected template
     - Personalization: Insert {name}, {product}, {link}
   - Settings panel showing active triggers

3. **Comment Management**
   - Comment feed view (all recent comments across posts)
   - Quick actions:
     - Reply with template
     - Hide spam
     - Pin important comments
     - Like comment
   - Saved responses library:
     - "Thanks for asking! Here's the link: {link}"
     - "This product is available in {colors}"
     - "Shipping usually takes {time}"
   - Filter: By post, by date, unresponded, flagged

4. **AI Engagement Prompts & Reminders**
   - Dashboard widget: "Your Engagement To-Do"
     - "Reply to these 5 comments (2hrs ago)"
     - "Follow up with @username - they asked about pricing"
     - "3 DMs waiting for response"
   - Suggested responses:
     - AI analyzes comment/DM context
     - Suggests 3 response options
     - User can edit before sending
   - Engagement score: "You're responding 30% faster than last week!"

**AI Integration**:
- Smart prioritization: "These 3 conversations are likely sales opportunities"
- Response suggestions: Context-aware reply options
- Sentiment analysis: Flag negative comments for immediate attention
- Follow-up reminders: "Check in with this customer in 2 days"

**Mock Data Scenarios**:
- Customer asking product questions → Template response suggestion
- Follower thanking for content → Auto-DM opportunity
- Negative comment → Priority flag + suggested empathetic response
- Repeat customer DM → Past interaction history shown

**Pattern**: Unified inbox interface similar to Instagram's native DM view, but enhanced with templates, AI suggestions, and cross-platform (future: bring in TikTok, Facebook comments too)

---

#### Stage 7: Sale/Checkout Experience
**Purpose**: Convert followers into customers with integrated booking and checkout

**Core Concept**: Not building a full link-in-bio builder - instead, showing that one exists and demonstrating its booking + checkout capabilities

**Features (Demo/Mock Interface)**:

1. **Link-in-Bio Landing Page** (Mock Preview)
   - URL: `planoly.link/@username`
   - Layout Demo:
     - Header: Profile photo, name, bio
     - Action cards:
       - "Book a Session" (service providers)
       - "Shop My Products" (product sellers)
       - "Free Guide Download" (lead magnets)
       - "Latest Content" (posts/reels)
   - Mobile-first design (shown in iPhone frame)
   - Customization options (shown in sidebar):
     - Theme colors
     - Card layout (grid vs list)
     - Add/remove/reorder cards

2. **Booking System** (Mock Flow)
   - Entry: Click "Book a Session" card
   - Calendar Selection:
     - Shows available time slots
     - User selects date + time
     - Timezone auto-detected
   - Form:
     - Name, email, phone (optional)
     - Service type (dropdown: 1:1 Coaching, Group Session, etc.)
     - Special requests (textarea)
   - Confirmation:
     - "Booking confirmed! Check your email"
     - Calendar invite sent (mock email shown)
     - Auto-DM sent to customer (connects to Engagement stage)
   - Pattern: Similar to Calendly, but integrated with Planoly

3. **Checkout Flow** (Mock Interface)
   - Entry: Click "Shop My Products" card
   - Product Page:
     - Product image, title, price
     - Description
     - "Add to Cart" button
   - Cart:
     - Item summary
     - Quantity selector
     - Total price
   - Checkout:
     - Email (for digital product delivery)
     - Payment method (Stripe mock UI)
     - "Complete Purchase" button
   - Confirmation:
     - "Order complete! Check your email for access"
     - Download link / access instructions
     - Follow-up DM sent (connects to Engagement stage)
   - Pattern: Simple checkout similar to Gumroad, not a full e-commerce builder

4. **Order Tracking** (For Physical Products - Light Demo)
   - Dashboard widget showing:
     - Recent orders (mock list)
     - Status: "Pending", "Shipped", "Delivered"
     - Customer info
   - Click order → Details:
     - Shipping address
     - Order contents
     - Tracking number (if applicable)
     - Send update button (triggers DM/email)
   - Pattern: Simple order management, not full fulfillment software

5. **Link-in-Bio & Sales Analytics** (Mock Dashboard)
   - **Purpose**: Show creators how their link-in-bio drives revenue
   - **Top KPI Cards** (4 metrics with trend indicators):
     - Store Visits (total visits to bio link)
     - Earnings (total revenue generated)
     - Orders (number of purchases/bookings)
     - Customers (unique customers)
   - **Performance Chart**:
     - Dual-line graph: Page Views vs Clicks over time
     - Date range selector (Last 7/30/90 days)
     - Hover tooltip showing daily breakdown
   - **Product Performance Table**:
     - Columns: Product | Category | Number Sold | Total Earnings | Clicks | Conversion Rate | Top Posts
     - Sortable by any column
     - Product thumbnails
     - Category tags (Digital Product, Physical Product, Service, Tip)
     - Pagination for long lists
     - **New Top Posts Column**:
       - Shows 2-3 thumbnails of posts that drove most sales for this product
       - Hover tooltip: "Post from [date] drove X sales"
       - Click thumbnail → Navigate to post in Instagram Analytics
   - **Traffic Sources** ("Where are my customers from?"):
     - Horizontal bar chart showing referral sources
     - Examples: Direct, Instagram.com, LinkedIn.com, Planoly.store
     - Page view count per source
   - **Link Click Performance** ("Which links do my customers click?"):
     - Horizontal bar chart of link-in-bio card clicks
     - Examples: "Ask me anything", "Productivity course", "My newest ebook!"
     - Click count per link
   - **Pattern**: Similar to Shopify/Gumroad analytics but simplified for solo sellers

**Integration Points**:
- Posts can tag products: "Shop this post" button links to product card
- Bio link auto-updates when new products added
- Booking availability syncs with calendar (mock Google Calendar integration)
- Sales trigger engagement automations (purchase confirmation DM)

**AI Integration**:
- Product description generator (based on user's business profile)
- Pricing suggestions based on market data (mock analysis)
- Booking optimization: "Your best booking times are Tuesday/Thursday 2-4pm"

**Data Model Extension**:
```typescript
interface Product {
  id: string,
  name: string,
  type: 'digital' | 'physical' | 'service',
  price: number,
  description: string,
  imageUrl: string,
  status: 'active' | 'hidden' | 'sold-out',
  linkToPosts: string[] // post IDs featuring this product
}

interface Booking {
  id: string,
  serviceType: string,
  date: string,
  time: string,
  customerName: string,
  customerEmail: string,
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled',
  notes?: string
}
```

**Mock Scenarios**:
- Service provider: Shows booking calendar with 3 upcoming appointments
- Digital product seller: Shows 5 products, checkout flow for ebook
- Physical product maker: Shows Etsy-style product cards, order tracking for recent shipments

**Why This Approach**:
- Demonstrates value without building full Linktree competitor
- Shows integration between content → engagement → sales
- Validates that users see the connection: "I post → people engage → I make sales"
- Faster to prototype (mock interfaces vs. functional payment processing)

---

#### Stage 8: Analytics/Performance
**Purpose**: Instagram insights with AI-powered recommendations

**Dashboard Layout**:

**Top: Overview Cards**
- Followers (count + growth %)
- Engagement rate (avg across posts)
- Top-performing post (thumbnail + metrics)
- This week's performance vs. last week

**Main: Post Performance Table**
- Columns: Thumbnail, Caption preview, Date, Pillar, Likes, Comments, Saves, Engagement %, Store Visits, Sales, Revenue
- Sortable by any metric
- Color-coded by pillar
- Click row → Post details view with attribution breakdown
- **New Attribution Columns**:
  - Store Visits: Number of link-in-bio visits in 24h after post (with ↑ indicator if above baseline)
  - Sales: Number of orders attributed to post
  - Revenue: Dollar amount generated (with $ formatting)

**Section: Stories Insights**
- Story thumbnails with views, completion rate, replies
- Best-performing story types

**Right Sidebar: AI Insights Panel** (persistent)
- "What's working"
  - "Your [pillar] posts get 2x engagement"
  - "Reels posted on Thursdays perform best"
- "Try this next"
  - "Create more [content type] - they're trending for your audience"
  - "Post about [topic] - your audience engages with this"
- "Predictions"
  - "This post will likely get [range] likes based on similar content"
  - "Best time to post today: 2pm"

**Section: Post-to-Sale Attribution** (NEW - Dedicated Tab)
- **Purpose**: Show creators which posts drive traffic and sales
- **Layout**: Dedicated "Attribution" tab in Analytics view
- **Filter Controls**:
  - Date range: Last 7/30/90 days
  - Post type: All posts / Posts with product tags / High-converting posts
  - Confidence level: All / High / Medium / Low
- **Attribution Table**:
  - Columns: Post (thumbnail + caption preview) | Traffic | Sales | Revenue | Confidence
  - Sortable by Traffic, Sales, Revenue
  - Color-coded confidence badges (green = high, yellow = medium, gray = low)
  - Click row → Expanded post detail modal with full attribution breakdown
- **Post Attribution Detail Modal**:
  - Instagram Metrics: Likes, Comments, Saves, Engagement Rate
  - Sales Impact (24h/48h/7d after post):
    - Store Visits: [number] visits
    - Sales: [number] orders
    - Revenue: $[amount]
    - Conversion Rate: [percentage]%
  - Tagged Products (if any):
    - Product name | Units sold | Revenue
  - Related Product Sales (if cross-sell occurred):
    - Product name | Units sold | Revenue
    - ⓘ Tooltip: "No other posts about this product in this period" OR "Also promoted in Post #[ID]"
  - Attribution Confidence: [High/Medium/Low] with explanatory tooltip
    - High: "This post tagged specific products and only those products sold in the attribution window"
    - Medium: "Sales include products not tagged in this post. Other posts or traffic sources may have contributed"
    - Low: "Multiple posts published within 24h. Sales attribution is less certain"
- **Empty State**: "No sales data yet. Tag products in your posts to see attribution"
- **Export**: CSV download button for reporting

**Data Source**: Mock Instagram API data (realistic but fake)

**Removed from Team Mode**:
- Multi-platform comparison
- Technical metrics (reach rate, impressions, etc.)
- Export features

---

## Mode Toggle Implementation

### Visual Design

**Location**: Top-right of top bar (next to user profile)

**Component**:
```
┌─────────────────────────────────┐
│ [👥 Team] [✨ Solo Seller]      │  ← Segmented control style
└─────────────────────────────────┘
```

**States**:
- Team mode: Team button dark gray, Solo Seller button light gray
- Solo Seller mode: Team button light gray, Solo Seller button purple gradient

### What Changes When Toggled

| Element | Team Mode | Solo Seller Mode |
|---------|-----------|------------------|
| **Sidebar Navigation** | Full nav | Simplified (8 stages + templates + library) |
| **AI Integration** | Manual trigger | Proactive suggestions |
| **Terminology** | "Drafts", "Labels", "Posts" | "Ideas", "Pillars", "Content" |
| **Calendar** | All features | Color-coded by pillar, simplified |
| **Analytics** | Basic multi-platform | Instagram-focused + AI insights |
| **Create Flow** | Technical multi-step | Guided with templates |
| **First-Time Experience** | None | Onboarding wizard |

### Navigation Changes

**Desktop Sidebar (Solo Seller Mode)**:
```
Getting Started ⭐ (soft-guided checklist)
─────────────
My Business
Content Strategy
Create Content
Calendar & Schedule
Engagement
Sales & Checkout
Performance
─────────────
Templates
Content Library
─────────────
Settings
Help
```

**Hidden in Solo Seller Mode**:
- Labels
- Marketplace
- Ambassador Program
- Advanced settings

---

## Key New Features & Components

### 1. Onboarding Wizard
- **Component**: `<SoloSellerOnboarding />`
- **Steps**: 6-step modal (see Stages 1-2 above)
- **Pattern**: Multi-step modal with progress indicator
- **Trigger**: First time entering Solo Seller mode OR from "Getting Started" nav item
- **Data**: Saves to `useSoloSellerProfileStore`

### 2. Content Strategy Workspace
- **Component**: `<StrategyWorkspace />` page at `/strategy`
- **Sub-components**:
  - `<BrandVoiceCard />` - Editable card with tone, values, keywords
  - `<ContentPillarsList />` - Drag-drop cards with expand/collapse
  - `<MonthlyThemeCalendar />` - Mini calendar with theme assignments
  - `<CampaignIdeasGrid />` - Saved campaign templates
- **Pattern**: Notion-like sections with expandable/collapsible areas
- **AI**: "Regenerate strategy" button, per-pillar "Generate ideas"

### 3. Template Library
- **Component**: `<TemplateLibrary />` modal
- **Layout**:
  - Sidebar: Category filter (Product, Education, Engagement, Promotion, Storytelling)
  - Main: Grid of template cards (thumbnail + description)
  - Preview: Click to see full template details
- **Action**: "Use Template" → Pre-fills post creator with adapted content
- **Templates**: 10-15 post templates + 4-5 campaign templates

### 4. Content Database Views
- **Component**: `<ContentDatabase />` page at `/library`
- **Views** (toggle top-right):
  - List view - Table with sortable columns
  - Card view - Grid of post cards
  - Calendar view - Existing calendar
  - Pillar view - Kanban-style grouped by pillar
- **Filters**: By pillar, status (draft/scheduled/posted), platform, performance
- **Pattern**: Reuse existing view toggle pattern from `DraftsList`

### 5. Simplified Post Creator
- **Component**: `<SoloSellerPostCreator />` (simplified version of `NewPostModal`)
- **Workflow**: Template → Pillar → Media → Caption → Schedule
- **AI Buttons**:
  - "Generate caption" (full generation)
  - "Improve caption" (refinement)
  - "Get hooks" (opening line suggestions)
  - "Add hashtags" (auto-insert relevant tags)
- **Smart Defaults**: Instagram pre-selected, best time auto-filled, pillar-based hashtags

### 6. Engagement Hub (Unified Inbox)
- **Component**: `<EngagementHub />` page at `/engagement`
- **Sub-components**:
  - `<UnifiedInbox />` - DMs, comments, mentions in one view
  - `<AutoDMTemplates />` - Template library and trigger setup
  - `<CommentManager />` - Comment feed with quick actions
  - `<EngagementPrompts />` - AI to-do widget
- **Pattern**: Three-column layout (conversation list | active thread | context panel)
- **Data**: Mock Instagram conversations, comments, DM threads
- **AI**: Response suggestions, sentiment analysis, follow-up reminders

### 7. Sales & Checkout System
- **Component**: `<SalesHub />` page at `/sales`
- **Sub-components**:
  - `<LinkInBioPreview />` - Mock landing page (planoly.link/@username)
  - `<BookingSystem />` - Calendar selection + booking flow
  - `<CheckoutFlow />` - Product selection → cart → checkout
  - `<OrderTracking />` - Order list and fulfillment status
- **Pattern**: Tab-based interface (Bio Preview | Bookings | Products | Orders)
- **Data**: Mock products, bookings, orders
- **Integration**: Tag products in posts, booking calendar, DM automation

### 8. AI Insights Panel
- **Component**: `<AIInsightsPanel />` (right sidebar, persistent)
- **Context-Aware Content**:
  - Strategy page: Pillar suggestions, theme ideas
  - Creation page: Caption hooks, hashtag suggestions
  - Calendar: Scheduling recommendations, gap alerts
  - Engagement page: Priority conversations, response suggestions
  - Sales page: Pricing optimization, booking time recommendations
  - Analytics: Performance insights, next post suggestions
- **Pattern**: Slide-in panel (similar to existing sidebar hover expand)
- **Always Accessible**: Floating "AI" button if panel is closed

### 9. Instagram Analytics Dashboard
- **Component**: `<InstagramAnalytics />` page at `/performance`
- **Sections**:
  - Overview cards (followers, engagement, top post)
  - Post performance table (sortable, filterable)
  - Stories insights
  - Reels insights
  - AI insights panel (right sidebar)
- **Data**: Mock Instagram API responses (lib/analytics/mockInstagramData.ts)
- **Pattern**: Reuse existing analytics dashboard components

### 10. My Business Profile Page
- **Component**: `<BusinessProfile />` page at `/my-business`
- **Purpose**: View/edit Goal + Monetization data from onboarding
- **Sections**:
  - Goal summary card
  - Offering details card
  - Target customer card
  - "Regenerate strategy based on updates" button
- **Pattern**: Card-based layout similar to analytics

---

## Data Model Extensions

### New Zustand Stores

#### 1. `useAppModeStore.ts`
```typescript
{
  mode: 'team' | 'solo-seller',
  setMode: (mode) => void,
  isSoloSellerMode: () => boolean
}
```
**Persistence**: localStorage (`planoly_app_mode`)

---

#### 2. `useSoloSellerProfileStore.ts`
```typescript
{
  profile: {
    // Goal Setting
    mainGoal: 'sell' | 'community' | 'clients' | 'audience' | 'multiple',
    successVision: string,
    biggestChallenge: string,

    // Monetization
    sellingType: 'digital' | 'physical' | 'services' | 'multiple' | 'figuring-out',
    mainOffering: string,
    problemSolved: string,
    uniqueValue: string,
    targetCustomer: string,
    pricePoint?: string,

    // Status
    onboardingCompleted: boolean,
    setupCompletedAt?: string,
    lastUpdated: string
  },
  updateProfile: (updates) => void,
  resetProfile: () => void,
  isOnboardingComplete: () => boolean
}
```
**Persistence**: localStorage (`planoly_solo_seller_profile`)

---

#### 3. `useContentStrategyStore.ts`
```typescript
{
  pillars: ContentPillar[],
  monthlyThemes: MonthlyTheme[],
  campaigns: Campaign[],
  brandVoice: {
    tone: string[],
    avoid: string[],
    keywords: string[]
  },
  postingSchedule: {
    frequency: number,
    bestTimes: string[],
    preferredDays: number[]
  },

  // Actions
  updatePillars: (pillars) => void,
  addPillar: (pillar) => void,
  updatePillar: (id, updates) => void,
  deletePillar: (id) => void,
  reorderPillars: (pillarIds) => void,
  addTheme: (theme) => void,
  addCampaign: (campaign) => void,
  updateBrandVoice: (voice) => void,
  regenerateStrategy: () => Promise<void>
}
```

**Types**:
```typescript
interface ContentPillar {
  id: string,
  title: string,
  description: string,
  colorCode: string, // hex
  postFrequency: 'daily' | 'twice-week' | 'weekly',
  exampleTopics: string[],
  order: number
}

interface MonthlyTheme {
  id: string,
  month: string, // 'YYYY-MM'
  theme: string,
  description: string,
  relatedPillars: string[] // pillar IDs
}

interface Campaign {
  id: string,
  name: string,
  type: 'launch' | 'promo' | 'awareness' | 'engagement',
  startDate: string,
  endDate: string,
  posts: string[], // post IDs
  pillarIds: string[]
}
```
**Persistence**: localStorage (`planoly_content_strategy`)

---

#### 4. `useEngagementStore.ts`
```typescript
{
  conversations: Conversation[],
  templates: DMTemplate[],
  triggers: AutoDMTrigger[],
  comments: Comment[],
  engagementToDo: EngagementTask[],

  // Actions
  addConversation: (conversation) => void,
  updateConversation: (id, updates) => void,
  markAsRead: (conversationId) => void,
  addTemplate: (template) => void,
  updateTemplate: (id, updates) => void,
  deleteTemplate: (id) => void,
  addTrigger: (trigger) => void,
  updateTrigger: (id, updates) => void,
  deleteTrigger: (id) => void,
  addComment: (comment) => void,
  replyToComment: (commentId, reply) => void,
  hideComment: (commentId) => void
}
```

**Types**:
```typescript
interface Conversation {
  id: string,
  userId: string,
  userName: string,
  userAvatar: string,
  lastMessage: string,
  lastMessageAt: string,
  unread: boolean,
  messages: Message[],
  tags: string[], // 'potential-customer', 'repeat-buyer', etc.
  priority: 'low' | 'medium' | 'high'
}

interface DMTemplate {
  id: string,
  name: string,
  content: string, // with {placeholders}
  category: 'welcome' | 'inquiry' | 'booking' | 'shipping' | 'custom'
}

interface AutoDMTrigger {
  id: string,
  name: string,
  when: 'new-follower' | 'keyword' | 'story-reaction' | 'post-save',
  keyword?: string,
  templateId: string,
  active: boolean
}

interface Comment {
  id: string,
  postId: string,
  userId: string,
  userName: string,
  content: string,
  createdAt: string,
  replied: boolean,
  hidden: boolean
}

interface EngagementTask {
  id: string,
  type: 'comment-reply' | 'dm-follow-up' | 'sentiment-alert',
  priority: 'low' | 'medium' | 'high',
  conversationId?: string,
  commentId?: string,
  message: string,
  createdAt: string
}
```
**Persistence**: localStorage (`planoly_engagement_data`)

---

#### 5. `useSalesStore.ts`
```typescript
{
  products: Product[],
  bookings: Booking[],
  orders: Order[],
  linkInBioSettings: LinkInBioSettings,
  analytics: SalesAnalytics,

  // Actions
  addProduct: (product) => void,
  updateProduct: (id, updates) => void,
  deleteProduct: (id) => void,
  addBooking: (booking) => void,
  updateBooking: (id, updates) => void,
  cancelBooking: (id) => void,
  addOrder: (order) => void,
  updateOrder: (id, updates) => void,
  updateLinkInBioSettings: (settings) => void,
  refreshAnalytics: () => void, // Recalculate analytics from orders/bookings/products
  getAnalyticsByDateRange: (startDate: string, endDate: string) => SalesAnalytics
}
```

**Types**:
```typescript
interface Product {
  id: string,
  name: string,
  type: 'digital' | 'physical' | 'service',
  price: number,
  description: string,
  imageUrl: string,
  status: 'active' | 'hidden' | 'sold-out',
  linkToPosts: string[] // post IDs featuring this product
}

interface Booking {
  id: string,
  serviceType: string,
  date: string,
  time: string,
  customerName: string,
  customerEmail: string,
  customerPhone?: string,
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled',
  notes?: string,
  createdAt: string
}

interface Order {
  id: string,
  productId: string,
  customerName: string,
  customerEmail: string,
  shippingAddress?: string,
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled',
  trackingNumber?: string,
  total: number,
  createdAt: string,
  completedAt?: string
}

interface LinkInBioSettings {
  url: string, // planoly.link/@username
  themeColor: string,
  layout: 'grid' | 'list',
  cards: LinkInBioCard[]
}

interface LinkInBioCard {
  id: string,
  type: 'booking' | 'product' | 'link' | 'content',
  title: string,
  url?: string,
  productId?: string,
  order: number
}

// Analytics Data Models
interface SalesAnalytics {
  storeVisits: AnalyticsMetric,
  earnings: AnalyticsMetric,
  orders: AnalyticsMetric,
  customers: AnalyticsMetric,
  chartData: ChartDataPoint[],
  productPerformance: ProductPerformance[],
  trafficSources: TrafficSource[],
  linkClickPerformance: LinkClickPerformance[]
}

interface AnalyticsMetric {
  value: number | string, // number for counts, string for currency
  trend: number, // percentage change (e.g., 36 for +36%, -36 for -36%)
  trendDirection: 'up' | 'down' | 'neutral'
}

interface ChartDataPoint {
  date: string, // YYYY-MM-DD
  pageViews: number,
  clicks: number
}

interface ProductPerformance {
  productId: string,
  productName: string,
  productImage: string,
  category: 'Digital Product' | 'Physical Product' | 'Service' | 'Tip' | 'Meriting',
  numberSold: number,
  totalEarnings: number,
  clicks: number,
  conversionRate: number, // percentage as decimal (0.12 = 12%)

  // Top posts that drove sales for this product
  topPosts?: {
    postId: string,
    postImage: string,
    salesDriven: number,
    revenue: number,
    publishedAt: string
  }[]
}

interface TrafficSource {
  source: string, // 'Direct', 'Instagram.com', 'LinkedIn.com', etc.
  pageViews: number
}

interface LinkClickPerformance {
  linkId: string,
  linkTitle: string, // e.g., "Ask me anything", "Productivity course"
  clicks: number
}

// Post-to-Sale Attribution Data Models
interface PostAttribution {
  // Traffic metrics (absolute numbers only)
  storeVisits: number,             // visits to link-in-bio in attribution window

  // Product-specific (if productIds tagged)
  taggedProductSales?: {
    productId: string,
    productName: string,
    unitsSold: number,
    revenue: number
  }[],

  // Cross-product sales (products sold but NOT tagged in this post)
  relatedProductSales?: {
    productId: string,
    productName: string,
    unitsSold: number,
    revenue: number,
    hasOtherPost: boolean,         // true if another post about this product exists in window
    otherPostId?: string           // ID of the other post (if hasOtherPost = true)
  }[],

  // Overall sales (all products: tagged + related)
  totalSales: number,              // number of orders in window
  totalRevenue: number,            // $ generated in window
  conversionRate: number,          // totalSales / storeVisits

  // Link clicks (if CTA matches link-in-bio card)
  matchedLinkClicks?: {
    linkId: string,
    linkTitle: string,
    clicks: number
  },

  // Attribution metadata
  attributionWindow: '24h' | '48h' | '7d',
  publishedAt: string,             // ISO timestamp when post went live
  windowStart: string,             // ISO timestamp
  windowEnd: string,               // ISO timestamp

  // Confidence with explanation
  confidence: 'high' | 'medium' | 'low',
  confidenceReason: string         // Tooltip text explaining why this confidence level
}
```
**Persistence**: localStorage (`planoly_sales_data`)

---

### Extended Existing Store: `usePostsStore.ts`

Add to `SavedPost` interface:
```typescript
{
  // ... existing fields ...

  // Solo Seller additions
  pillarId?: string,
  campaignId?: string,
  monthlyTheme?: string,
  performanceScore?: number, // 0-100 AI-calculated
  aiGenerated?: boolean,
  templateId?: string,
  targetFunnelStage?: 'awareness' | 'consideration' | 'conversion' | 'retention',
  productIds?: string[],
  callToAction?: string,
  expectedEngagement?: 'low' | 'medium' | 'high',

  // Post-to-Sale Attribution
  attribution?: PostAttribution
}
```

---

## AI Integration Strategy

### AI Touchpoints Across 8 Stages

#### Stage 1-2: Onboarding
**Purpose**: Collect data, validate inputs
**Pattern**: Minimal AI (just data collection)
**Enhancement**: After completion, use all data to generate personalized strategy

---

#### Stage 3: Content Strategy
**AI Role**: Strategy Architect

**Touchpoints**:
1. **Initial strategy generation** (after onboarding)
   - Input: `SoloSellerProfile` + `MonetizationProfile`
   - Output: 3-5 content pillars, brand voice, posting schedule
   - Pattern: Loading state → Results modal → Save to store

2. **Pillar refinement** (per pillar)
   - Button: "Improve this pillar"
   - Input: Current pillar + user profile
   - Output: Enhanced description, better example topics

3. **Theme suggestions** (monthly)
   - Button: "Suggest monthly themes"
   - Input: Pillars + current month + user profile
   - Output: 12 monthly themes with descriptions

4. **Content gap analysis** (automatic)
   - Trigger: Calendar view, when calendar has posts
   - Analysis: Which pillars are under-represented
   - Output: Alert badge + suggestion card

**API Endpoint**: Extend `/api/build-strategy`

---

#### Stage 4: Content Creation
**AI Role**: Writing Assistant

**Touchpoints**:
1. **Caption generation**
   - Trigger: "Generate caption" button
   - Input: Image (optional), pillar, template, user profile
   - Output: Full caption with hook, body, CTA, hashtags
   - Pattern: Modal with regenerate options

2. **Hook suggestions** (real-time)
   - Trigger: Focus on caption field
   - Input: Pillar, post type
   - Output: 5 hook options
   - Pattern: Dropdown below input, click to insert

3. **Hashtag generation**
   - Trigger: "Add hashtags" button OR automatic when pillar selected
   - Input: Pillar, caption, user profile
   - Output: 10-15 relevant hashtags
   - Pattern: Auto-insert at end of caption

4. **Image recommendations**
   - Trigger: After media upload
   - Analysis: Detect image content
   - Output: "This would work great for [pillar]"
   - Pattern: Toast notification

5. **Best time prediction**
   - Trigger: Reach scheduling step
   - Input: Pillar, past performance data (mock)
   - Output: Specific date/time recommendation
   - Pattern: Pre-filled in scheduler, explanation tooltip

**API Endpoints**:
- `/api/generate-caption` (new)
- `/api/generate-hooks` (new)
- `/api/generate-hashtags` (new)

---

#### Stage 5: Calendar/Planning
**AI Role**: Planning Assistant

**Touchpoints**:
1. **Smart scheduling**
   - Trigger: Drag post to calendar
   - Input: Post pillar, existing calendar
   - Output: Best time slot suggestion (inline)
   - Pattern: Highlight suggested time slots on drag

2. **Gap alerts**
   - Trigger: View calendar
   - Analysis: Pillar distribution over time
   - Output: Alert card "You need a [pillar] post this week"
   - Pattern: Banner at top of calendar

3. **Campaign planning wizard**
   - Trigger: "Plan a campaign" button
   - Input: Campaign type, product, duration
   - Output: Multi-post sequence with suggested dates
   - Pattern: Modal wizard → Generate posts → Add to calendar

4. **Batch scheduling**
   - Trigger: "Auto-schedule" on multiple selected posts
   - Input: Selected posts, available calendar slots
   - Output: Optimized schedule across week
   - Pattern: Confirm modal → Apply to calendar

**API Endpoints**:
- `/api/suggest-schedule` (new)
- `/api/plan-campaign` (new)

---

#### Stage 6: Engagement
**AI Role**: Conversation Intelligence

**Touchpoints**:
1. **Smart conversation prioritization** (automatic)
   - Trigger: Load engagement inbox
   - Analysis: Conversation sentiment, keywords, urgency
   - Output: "These 3 conversations are sales opportunities"
   - Pattern: Priority badges, reordered inbox

2. **Response suggestions** (contextual)
   - Trigger: Click into a conversation or comment
   - Input: Conversation history, user profile, product catalog
   - Output: 3 suggested responses (friendly, professional, sales-focused)
   - Pattern: Suggestion chips below input field, click to insert

3. **Auto-DM personalization** (template enhancement)
   - Trigger: Create/edit auto-DM template
   - Input: Template with {placeholders}, user's business profile
   - Output: Personalized template suggestions
   - Pattern: AI button next to template editor

4. **Sentiment analysis** (automatic background)
   - Trigger: New comment or DM received
   - Analysis: Positive, neutral, negative, urgent
   - Output: Flag negative/urgent for immediate attention
   - Pattern: Color-coded badges, priority sorting

5. **Follow-up reminders** (proactive)
   - Analysis: Unanswered conversations, timing patterns
   - Output: "Follow up with @customer - 2 days since inquiry"
   - Pattern: Dashboard widget, push notification (mock)

**API Endpoints**:
- `/api/analyze-conversation` (sentiment + priority)
- `/api/suggest-response` (context-aware replies)
- `/api/generate-dm-template` (template creation)

---

#### Stage 7: Sales/Checkout
**AI Role**: Sales Optimizer

**Touchpoints**:
1. **Product description generator** (on-demand)
   - Trigger: Add new product
   - Input: Product name, type, user's business profile
   - Output: Compelling product description
   - Pattern: Modal generation flow

2. **Pricing suggestions** (analysis-based)
   - Trigger: Set product price
   - Input: Product type, target customer, market data (mock)
   - Output: Suggested price range with reasoning
   - Pattern: Inline suggestion tooltip

3. **Booking time optimization** (automatic)
   - Analysis: Past bookings, customer timezone patterns (mock data)
   - Output: "Your best booking times are Tue/Thu 2-4pm"
   - Pattern: Insight card on booking calendar

4. **Cross-sell recommendations** (automatic)
   - Trigger: Customer books/purchases
   - Analysis: Purchase history, related products
   - Output: "Suggest {product} to this customer"
   - Pattern: Notification in order details

5. **Link-in-bio optimization** (suggestions)
   - Analysis: Post performance, product clicks (mock)
   - Output: "Move 'Book Session' card to top - it gets most clicks"
   - Pattern: Settings panel suggestions

**API Endpoints**:
- `/api/generate-product-description`
- `/api/suggest-pricing`
- `/api/optimize-bio-layout`

---

#### Stage 8: Analytics
**AI Role**: Insights Analyst

**Touchpoints**:
1. **Performance summary** (automatic)
   - Trigger: Load analytics page
   - Analysis: Mock performance data by pillar
   - Output: "Your [pillar] posts get 2x engagement"
   - Pattern: Insight cards at top

2. **Optimization suggestions** (automatic)
   - Analysis: Best posting times, content types, topics
   - Output: "Try posting Reels on Thursdays"
   - Pattern: AI Insights Panel (right sidebar)

3. **Content recommendations** (automatic)
   - Analysis: High-performing content types
   - Output: "Create more [type] - they perform best"
   - Pattern: Actionable suggestion with "Create now" button

4. **Trend detection** (automatic)
   - Analysis: Engagement patterns over time
   - Output: "Your audience engages most with [topic]"
   - Pattern: Insight card with chart

5. **Next post suggestion** (automatic)
   - Input: Performance data, calendar gaps, pillars
   - Output: "Based on performance, try posting [topic] on [date]"
   - Pattern: Suggestion card with "Create post" button

**API Endpoint**: `/api/analyze-performance` (new, uses mock data)

---

### AI Implementation Patterns

**Pattern 1: Modal Generation** (full AI workflow)
- Used for: Strategy generation, campaign planning, caption generation
- Flow: Button → Loading modal → Results → Edit → Save
- Example: Generate content strategy

**Pattern 2: Inline Suggestions** (contextual help)
- Used for: Hooks, hashtags, scheduling
- Flow: Action → Inline suggestions appear → Click to use
- Example: Hook suggestions while typing

**Pattern 3: Persistent Panel** (ongoing assistance)
- Used for: AI Insights Panel (analytics, strategy pages)
- Flow: Always visible → Context-aware content → Click suggestions to act
- Example: Performance insights sidebar

**Pattern 4: Automatic Background** (proactive alerts)
- Used for: Gap alerts, performance summaries
- Flow: AI analyzes in background → Shows alerts/badges → User acts
- Example: "Missing pillar" alert on calendar

---

## Notion-Like Flexibility

### 1. Database Views

**Implementation**: Same post data, viewed 4 different ways

**List View** (Table):
- Component: `<ContentDatabaseTable />`
- Columns: Thumbnail | Title | Pillar | Status | Scheduled | Performance | Actions
- Features: Sort any column, filter, multi-select, bulk edit
- Pattern: Reuse analytics table components

**Card View** (Grid):
- Component: `<ContentDatabaseCards />`
- Layout: Masonry grid of post cards
- Card shows: Large image, title, pillar badge, status dot, quick actions (edit/delete/duplicate)
- Pattern: Enhanced version of existing DraftsList grid view

**Calendar View**:
- Component: Existing `<Calendar />`
- Enhancement: Color-code by pillar (not label), show pillar icon on each post

**Pillar View** (Kanban):
- Component: `<ContentDatabasePillarView />`
- Layout: Vertical columns, one per pillar
- Cards: Draggable between pillars
- Purpose: See content distribution, rebalance pillars

**View Toggle**:
```
[📄 List] [🗂️ Cards] [📅 Calendar] [📊 Pillars]
```
Stored in `useAppStore` → persisted preference

---

### 2. Custom Properties

**Available Properties** (on each post):
- Content Pillar (select)
- Campaign (select)
- Monthly Theme (select)
- Performance Score (auto-calculated, read-only)
- Products (multi-select)
- Funnel Stage (select: Awareness, Consideration, Conversion, Retention)
- Template Used (read-only)

**Property Editor**:
- Accessible in: Post creator, post edit modal, database table cells
- Pattern: Click cell → Dropdown selector → Update

**Filtering**:
- All views have filter bar
- Filter by any property
- Multiple filters combine (AND logic)

---

### 3. Nested Pages/Sections

**Strategy Workspace Hierarchy**:
```
Strategy Workspace (main page)
├── Brand Voice & Values (collapsible section)
├── Content Pillars (collapsible section)
│   ├── Pillar 1: [Title] (expandable card)
│   │   ├── Description
│   │   ├── Example topics
│   │   ├── Related posts (filtered view link)
│   │   └── [Generate ideas] button
│   ├── Pillar 2: [Title]
│   └── ...
├── Monthly Themes (collapsible section)
│   ├── January 2025 (expandable)
│   ├── February 2025
│   └── ...
└── Campaigns (collapsible section)
    ├── Spring Launch (expandable)
    └── ...
```

**Implementation**:
- Radix UI `<Collapsible>` for sections
- Radix UI `<Accordion>` for pillar cards
- State in `useContentStrategyStore`
- Drag-drop for pillar reordering (react-dnd)

---

### 4. Templates & Systems

**Post Templates** (10-15):
1. Product Showcase - "Introduce your offering with benefits"
2. Behind-the-Scenes - "Show your process or workspace"
3. Educational Carousel - "Teach something valuable (swipe format)"
4. Customer Testimonial - "Share social proof"
5. How-To Guide - "Step-by-step tutorial"
6. Myth-Busting - "Debunk common misconceptions"
7. Personal Story - "Share your journey or experience"
8. Question/Poll - "Engage with audience input"
9. Launch Announcement - "Introduce something new"
10. Sale/Promotion - "Limited-time offer"

**Campaign Templates** (4-5):
1. Product Launch (7-post sequence over 10 days)
   - Day 1: Teaser
   - Day 3: Problem it solves
   - Day 5: Behind-the-scenes
   - Day 7: Benefits/features
   - Day 8: Testimonial
   - Day 9: How to get it
   - Day 10: Last chance

2. Flash Sale (3-post sequence)
   - Day 1: Announcement
   - Day 2: Reminder + benefits
   - Day 3: Last hours

3. Educational Challenge (10-post sequence)
   - Daily tips/lessons for 10 days

4. Behind-the-Scenes Week (5-post sequence)
   - One BTS post per day for a week

**Template Structure**:
```typescript
{
  id, name, description, thumbnail,
  category: 'product' | 'education' | 'engagement' | 'promotion' | 'storytelling',
  captionStructure: string, // with {placeholders}
  hooks: string[], // example hooks
  callToActions: string[],
  aiPrompt: string // how AI should personalize it
}
```

**Usage Flow**:
1. Click "Create Post"
2. Template library opens
3. Browse by category or search
4. Click template
5. AI adapts template to user's business
6. User edits and publishes

---

## Visual Design Direction

### Design System: Notion Minimalism + iOS Native Elegance

**Color Palette**:
- **Base**: White backgrounds, subtle gray borders (#e5e7eb)
- **Text**: Near-black (#1f2937) for primary, medium gray (#6b7280) for secondary
- **Accent**: Soft purple gradient (#8b5cf6 → #ec4899) for AI features, Solo Seller mode
- **Pillars**: User-selectable from palette (8 colors: blue, green, yellow, orange, red, purple, pink, teal)
- **Success**: Green (#10b981), Warning: Amber (#f59e0b), Error: Red (#ef4444)

**Typography**:
- **Desktop**: System font stack (SF Pro, Segoe UI, Inter fallback)
- **Sizes**:
  - Headers: 24px (page titles), 18px (section headers)
  - Body: 16px (default), 14px (secondary)
  - Captions: 12px
- **Weight**: Regular (400) for body, Medium (500) for labels, Semibold (600) for headers

**Spacing**:
- Base unit: 4px
- Common: 8px, 12px, 16px, 24px, 32px, 48px
- Generous whitespace (Notion-like breathability)

**Borders & Shadows**:
- Borders: 1px solid #e5e7eb (very subtle)
- Border radius: 8px (cards), 6px (buttons), 4px (inputs)
- Shadows: Minimal
  - Cards: `0 1px 3px rgba(0,0,0,0.1)`
  - Modals: `0 10px 40px rgba(0,0,0,0.15)`
  - Hover: `0 2px 8px rgba(0,0,0,0.12)`

**Interactive Elements**:
- **Buttons**:
  - Primary: Purple gradient with white text
  - Secondary: White with gray border
  - Ghost: No border, gray text, hover background
  - Sizes: sm (32px), md (40px), lg (48px)
- **Inputs**:
  - Border: 1px gray, focus: 2px purple
  - Height: 40px (desktop), 48px (mobile for touch)
  - Rounded: 6px
- **Cards**:
  - White background
  - Subtle border
  - Hover: slight shadow increase

**Iconography**:
- Library: Lucide React (clean, consistent, lightweight)
- Style: 2px stroke, rounded caps
- Size: 16px (inline), 20px (buttons), 24px (headers)

**Layout**:
- **Max width**: 1400px (center-aligned)
- **Sidebar**: 240px (expanded), 68px (collapsed)
- **Content**: Flexible, responsive
- **Spacing**: Generous (24-32px between sections)

**Empty States**:
- Illustration + friendly message + primary action
- Example: "No posts yet → Create your first post"
- Style: Simple line art, purple accent

---

## Simplification Strategy

### What Changes from Team Mode

**Hidden Features** (in Solo Seller Mode):
- Labels (replaced by Pillars)
- Ambassador Program
- Marketplace
- Bulk upload (replaced by "Batch Create")
- Advanced analytics (multi-platform, technical metrics)
- Team collaboration features
- Approval workflows

**Simplified Features**:

**Calendar**:
- Remove: Multi-account toggle, complex filters, advanced settings
- Keep: Visual grid, drag-drop, quick add, notes
- Add: Pillar color-coding, gap alerts

**Post Creation**:
- Remove: Per-channel caption variations, advanced scheduling options
- Keep: Core creation, media upload, basic scheduling
- Simplify: Template-first workflow, one-click best time

**Analytics**:
- Remove: Technical metrics (reach rate, impressions breakdown), export features, multi-platform comparison
- Keep: Core Instagram metrics (followers, engagement, likes, comments, saves)
- Add: AI insights panel, actionable recommendations

**Language Changes**:
| Team Mode | Solo Seller Mode |
|-----------|------------------|
| Drafts | Ideas in Progress |
| Labels | Content Topics (hidden) |
| Schedule | Plan & Publish |
| Auto-post | Publish Automatically |
| Caption | What you'll say |
| Channels | Platforms |

---

## Implementation Plan

### Phase 1: Foundation (Priority 1) ✅ Start Here
**Goal**: Enable mode switching and onboarding flow

**Build**:
1. App mode toggle component + store (`useAppModeStore`)
   - Location: TopBar
   - Persistence: localStorage
   - Conditional rendering throughout app

2. Solo Seller profile store (`useSoloSellerProfileStore`)
   - Data model
   - localStorage persistence
   - Validation

3. Onboarding wizard component (`<SoloSellerOnboarding />`)
   - Step 1-2: Goal Setting questions
   - Step 3-5: Monetization questions
   - Step 6: Instagram connection (optional)
   - Progress indicator
   - Form validation
   - Save to store

4. Instagram connection flow (mock)
   - OAuth simulation screen
   - "Analyzing your account" loading state
   - Confirmation: "We found [X] posts about [topics]"
   - User can confirm or skip

5. Mock business profile page (`<BusinessProfile />` at `/my-business`)
   - Display Goal + Monetization data
   - Edit functionality
   - "Regenerate strategy" button (triggers next phase)

**Files to Modify**:
- `/app/page.tsx` - Add onboarding trigger
- `/components/layout/top-bar.tsx` - Add mode toggle
- Create: `/store/useAppModeStore.ts`
- Create: `/store/useSoloSellerProfileStore.ts`
- Create: `/store/useConnectedAccountsStore.ts` (Instagram connection state)
- Create: `/components/solo-seller/SoloSellerOnboarding.tsx`
- Create: `/components/solo-seller/InstagramConnect.tsx` (OAuth flow mock)
- Create: `/components/solo-seller/AccountAnalysis.tsx` (loading + confirmation)
- Create: `/app/my-business/page.tsx`
- Create: `/lib/instagram/mockImportData.ts` (realistic mock data)

**Success Criteria**:
- ✅ Can toggle between Team and Solo Seller mode
- ✅ First-time Solo Seller users see onboarding
- ✅ Onboarding data saves to store
- ✅ Can connect Instagram (mock flow)
- ✅ Shows "imported" data if connected (mock)
- ✅ Can view/edit business profile

---

### Phase 2: Content Strategy Workspace (Priority 2)
**Goal**: Build Notion-like strategy workspace

**Build**:
1. Content strategy store (`useContentStrategyStore`)
   - Pillars, themes, campaigns, brand voice
   - CRUD operations
   - localStorage persistence

2. Strategy workspace page (`<StrategyWorkspace />` at `/strategy`)
   - Brand voice section
   - Content pillars list (with drag-drop reordering)
   - Monthly themes section
   - Campaign ideas section

3. AI strategy generation
   - API endpoint: `/api/generate-strategy`
   - Input: Solo seller profile + monetization
   - Output: Pillars, brand voice, posting schedule
   - Integration: "Regenerate strategy" button

4. Per-pillar AI idea generation
   - Button on each pillar card
   - Modal with loading state → ideas list
   - Save ideas to drafts

**Files to Create**:
- `/store/useContentStrategyStore.ts`
- `/app/strategy/page.tsx`
- `/components/solo-seller/BrandVoiceCard.tsx`
- `/components/solo-seller/ContentPillarsList.tsx`
- `/components/solo-seller/ContentPillarCard.tsx` (with expand/collapse)
- `/components/solo-seller/MonthlyThemeCalendar.tsx`
- `/components/solo-seller/CampaignIdeasGrid.tsx`
- `/app/api/generate-strategy/route.ts`

**Success Criteria**:
- ✅ Can view generated content strategy
- ✅ Can add/edit/delete/reorder pillars
- ✅ Can regenerate strategy via AI
- ✅ Can generate ideas per pillar

---

### Phase 3: Simplified Creation Flow (Priority 3)
**Goal**: Template-based post creation with AI assistance

**Build**:
1. Template library
   - Create 10 post templates (data structure)
   - Template selector modal (`<TemplateLibrary />`)
   - Category filtering
   - Template preview

2. Simplified post creator (`<SoloSellerPostCreator />`)
   - Template selection step
   - Pillar selection step
   - Media upload
   - Caption input with AI buttons
   - One-click scheduling

3. AI caption generation
   - API endpoint: `/api/generate-caption`
   - Input: Template, pillar, user profile, image (optional)
   - Output: Full caption with hook, body, CTA, hashtags
   - Modal: Show result with regenerate option

4. AI hooks & hashtags
   - Hooks: Dropdown suggestions while typing
   - Hashtags: Auto-suggest based on pillar
   - API endpoints: `/api/generate-hooks`, `/api/generate-hashtags`

**Files to Create**:
- `/lib/templates/postTemplates.ts` (template data)
- `/components/solo-seller/TemplateLibrary.tsx`
- `/components/solo-seller/SoloSellerPostCreator.tsx`
- `/components/solo-seller/HooksSuggestions.tsx`
- `/app/api/generate-caption/route.ts`
- `/app/api/generate-hooks/route.ts`
- `/app/api/generate-hashtags/route.ts`

**Files to Modify**:
- `/store/postsStore.ts` - Add pillar, template, campaign fields to SavedPost

**Success Criteria**:
- ✅ Can browse and select templates
- ✅ Template pre-fills post creator
- ✅ Can generate AI caption
- ✅ Can see hook suggestions
- ✅ Can auto-add hashtags
- ✅ Posts save with pillar association

---

### Phase 4: Enhanced Calendar (Priority 4)
**Goal**: Add pillar color-coding and smart scheduling

**Build**:
1. Pillar color-coding on calendar
   - Modify calendar to show pillar color on post cards
   - Add pillar icon/badge
   - Filter by pillar

2. Content gap alerts
   - Analyze calendar for pillar distribution
   - Show alert banner if pillar is missing
   - Suggest which pillar to post next

3. Smart scheduling suggestions
   - Highlight recommended time slots when dragging
   - "Best time" auto-fill in scheduler
   - Based on pillar + mock performance data

**Files to Modify**:
- `/components/shared/Calendar.tsx` - Add pillar color-coding
- `/app/page.tsx` - Add gap alert banner
- `/components/post-creation/SchedulingPanel.tsx` - Add "best time" button

**Files to Create**:
- `/lib/analytics/contentGapAnalyzer.ts`
- `/components/solo-seller/ContentGapAlert.tsx`
- `/app/api/suggest-schedule/route.ts`

**Success Criteria**:
- ✅ Calendar posts show pillar colors
- ✅ Gap alerts appear when pillar is under-represented
- ✅ Smart scheduling suggests optimal times

---

### Phase 5: Engagement Hub (Priority 5)
**Goal**: Build unified social inbox with engagement tools

**Build**:
1. Engagement store (`useEngagementStore`)
   - Conversations, templates, triggers, comments
   - CRUD operations
   - localStorage persistence

2. Unified Inbox (`<EngagementHub />` at `/engagement`)
   - Three-column layout (conversation list | active thread | context panel)
   - DM thread view with realistic mock conversations
   - Comment feed view
   - Mention notifications

3. Auto-DM Templates
   - Template library (welcome, inquiry, booking, shipping, custom)
   - Template editor with {placeholder} support
   - Template preview

4. Auto-DM Triggers
   - Trigger setup UI (when → send template)
   - Active triggers list
   - Enable/disable toggles

5. Comment Management
   - All comments feed across posts
   - Quick reply with templates
   - Hide/pin/like actions
   - Filter by post, date, status

6. AI Engagement Prompts
   - "Your Engagement To-Do" widget
   - Priority conversation highlighting
   - Response suggestions (3 options per conversation)
   - Sentiment badges (positive/negative/urgent)

**Files to Create**:
- `/store/useEngagementStore.ts`
- `/app/engagement/page.tsx`
- `/components/solo-seller/UnifiedInbox.tsx`
- `/components/solo-seller/ConversationList.tsx`
- `/components/solo-seller/MessageThread.tsx`
- `/components/solo-seller/AutoDMTemplates.tsx`
- `/components/solo-seller/AutoDMTriggers.tsx`
- `/components/solo-seller/CommentManager.tsx`
- `/components/solo-seller/EngagementPrompts.tsx`
- `/lib/engagement/mockConversations.ts`
- `/app/api/analyze-conversation/route.ts`
- `/app/api/suggest-response/route.ts`

**Success Criteria**:
- ✅ Can view unified inbox with mock DMs/comments
- ✅ Can create and edit auto-DM templates
- ✅ Can set up auto-DM triggers
- ✅ Can reply to comments with templates
- ✅ AI suggests responses to conversations
- ✅ Engagement to-do widget shows priority tasks

---

### Phase 6: Sales & Checkout System (Priority 6)
**Goal**: Demo link-in-bio with booking and checkout flows

**Build**:
1. Sales store (`useSalesStore`)
   - Products, bookings, orders
   - Link-in-bio settings
   - CRUD operations
   - localStorage persistence

2. Sales Hub (`<SalesHub />` at `/sales`)
   - Tab-based interface (Bio Preview | Bookings | Products | Orders)
   - Main dashboard showing recent activity

3. Link-in-Bio Preview
   - Mock landing page (planoly.link/@username)
   - Mobile iPhone frame wrapper
   - Customization sidebar (colors, layout, card order)
   - Add/edit/delete cards

4. Booking System (Mock Flow)
   - Calendar selector with available time slots
   - Booking form (name, email, service type, notes)
   - Confirmation screen
   - Upcoming bookings list

5. Checkout Flow (Mock Interface)
   - Product gallery
   - Product detail page
   - Add to cart
   - Checkout form (email, payment method)
   - Order confirmation

6. Order Tracking
   - Order list (status, customer, total)
   - Order details view
   - Status update (triggers mock DM)

7. Link-in-Bio & Sales Analytics Dashboard
   - Tab in Sales Hub: "Analytics"
   - 4 KPI cards (Store Visits, Earnings, Orders, Customers) with trend indicators
   - Dual-line performance chart (Page Views vs Clicks)
   - Date range selector (Last 7/30/90 days)
   - Product performance table (sortable, paginated)
   - Traffic sources horizontal bar chart
   - Link click performance horizontal bar chart
   - Real-time analytics calculation from orders/bookings data

**Files to Create**:
- `/store/useSalesStore.ts`
- `/app/sales/page.tsx`
- `/components/solo-seller/SalesHub.tsx`
- `/components/solo-seller/LinkInBioPreview.tsx`
- `/components/solo-seller/LinkInBioEditor.tsx`
- `/components/solo-seller/BookingSystem.tsx`
- `/components/solo-seller/BookingCalendar.tsx`
- `/components/solo-seller/CheckoutFlow.tsx`
- `/components/solo-seller/ProductGallery.tsx`
- `/components/solo-seller/OrderTracking.tsx`
- `/components/solo-seller/SalesAnalyticsDashboard.tsx` (NEW)
- `/components/solo-seller/SalesKPICards.tsx` (NEW)
- `/components/solo-seller/SalesPerformanceChart.tsx` (NEW)
- `/components/solo-seller/ProductPerformanceTable.tsx` (NEW)
- `/components/solo-seller/TrafficSourcesChart.tsx` (NEW)
- `/components/solo-seller/LinkClicksChart.tsx` (NEW)
- `/lib/sales/mockProducts.ts`
- `/lib/sales/mockBookings.ts`
- `/lib/sales/mockOrders.ts`
- `/lib/sales/mockSalesAnalytics.ts` (NEW - realistic analytics data)
- `/lib/sales/analyticsCalculator.ts` (NEW - calculate metrics from orders)
- `/app/api/generate-product-description/route.ts`
- `/app/api/suggest-pricing/route.ts`

**Success Criteria**:
- ✅ Can preview link-in-bio landing page
- ✅ Can customize bio link appearance
- ✅ Booking flow works end-to-end (mock)
- ✅ Checkout flow works end-to-end (mock)
- ✅ Can view and manage mock orders
- ✅ AI generates product descriptions and pricing suggestions
- ✅ Analytics dashboard shows KPIs with trend indicators
- ✅ Performance chart displays page views vs clicks over time
- ✅ Product performance table is sortable and shows conversion rates
- ✅ Traffic sources and link clicks display as horizontal bar charts
- ✅ Date range selector filters analytics data correctly

---

### Phase 7: Instagram Analytics Dashboard (Priority 7)
**Goal**: Rich Instagram insights with AI recommendations

**Build**:
1. Mock Instagram data
   - Create realistic mock API responses
   - Include: follower growth, post performance, stories, reels
   - File: `/lib/analytics/mockInstagramData.ts`

2. Analytics dashboard (`<InstagramAnalytics />` at `/performance`)
   - Overview cards (followers, engagement, top post)
   - Post performance table (sortable)
   - Stories insights section
   - Reels insights section

3. AI Insights Panel
   - Right sidebar component
   - Sections: "What's working", "Try this next", "Predictions"
   - Context-aware based on current page
   - Actionable suggestions with buttons

4. Performance scoring
   - Calculate engagement score per post
   - Show in post cards and database views
   - Color-coded (green/yellow/red)

**Files to Create**:
- `/lib/analytics/mockInstagramData.ts`
- `/app/performance/page.tsx`
- `/components/solo-seller/InstagramOverview.tsx`
- `/components/solo-seller/PostPerformanceTable.tsx` (updated with attribution columns)
- `/components/solo-seller/StoriesInsights.tsx`
- `/components/solo-seller/AIInsightsPanel.tsx` (reusable)
- `/components/solo-seller/PostToSaleAttribution.tsx` (NEW - dedicated attribution view)
- `/components/solo-seller/PostAttributionDetailModal.tsx` (NEW - full attribution breakdown)
- `/components/solo-seller/TopPostsThumbnails.tsx` (NEW - mini thumbnails for product table)
- `/lib/analytics/attributionCalculator.ts` (NEW - calculate attribution metrics)
- `/lib/analytics/mockPostAttribution.ts` (NEW - realistic attribution data)
- `/app/api/analyze-performance/route.ts`

**Success Criteria**:
- ✅ Can view Instagram analytics dashboard
- ✅ Post performance table shows realistic data with attribution columns
- ✅ AI insights panel shows recommendations
- ✅ Performance scores calculate correctly
- ✅ Post-to-Sale Attribution tab shows posts with traffic and sales metrics
- ✅ Attribution detail modal shows full breakdown with confidence indicators
- ✅ Cross-product sales logic works (related products shown when applicable)
- ✅ Confidence tooltips explain attribution accuracy
- ✅ Can filter attribution by date range, post type, and confidence level
- ✅ Top Posts thumbnails appear in product performance table

---

### Phase 8: Content Database Views (Priority 8)
**Goal**: Notion-like multiple views of content

**Build**:
1. Content database page (`<ContentDatabase />` at `/library`)
   - View toggle (List / Cards / Calendar / Pillars)
   - Filter bar (by pillar, status, platform, performance)
   - Bulk actions (multi-select)

2. List view (table)
   - Sortable columns
   - Inline editing (click to edit title, pillar, etc.)
   - Reuse analytics table patterns

3. Card view (grid)
   - Masonry layout
   - Large image previews
   - Quick actions on hover

4. Pillar view (Kanban)
   - Vertical columns per pillar
   - Drag posts between pillars
   - Show post count per pillar

**Files to Create**:
- `/app/library/page.tsx`
- `/components/solo-seller/ContentDatabaseTable.tsx`
- `/components/solo-seller/ContentDatabaseCards.tsx`
- `/components/solo-seller/ContentDatabasePillarView.tsx`
- `/components/solo-seller/FilterBar.tsx`

**Success Criteria**:
- ✅ Can switch between 4 database views
- ✅ Can filter by multiple criteria
- ✅ Can drag posts between pillars
- ✅ View preference persists

---

### Phase 9: Polish & Responsive (Priority 9)
**Goal**: Mobile optimization, empty states, error handling

**Build**:
1. Mobile layout adjustments
   - Test all screens at 375px width
   - Adjust spacing, font sizes
   - Fix any touch target issues

2. Empty states
   - Design for: No pillars, no posts, no analytics data
   - Include illustrations + primary action

3. Loading states
   - Skeleton screens for data loading
   - AI generation loading (with fun messages)

4. Error handling
   - Friendly error messages
   - Retry mechanisms
   - Fallback UI

5. Dark mode support (optional)
   - CSS variable-based theme switching
   - Respect system preference

**Files to Create**:
- `/components/solo-seller/EmptyStates.tsx` (various)
- `/components/solo-seller/LoadingStates.tsx` (various)

**Files to Modify**:
- Review all components for responsive breakpoints
- Add error boundaries

**Success Criteria**:
- ✅ Works perfectly on mobile (375px - 768px)
- ✅ Empty states guide users to action
- ✅ Loading states feel polished
- ✅ Errors don't break the experience

---

## Next Steps

### Immediate Actions
1. **Create feature branch**: `git checkout -b feature/solo-seller-mode`
2. **Start with Phase 1**: Build foundation (mode toggle + onboarding)
3. **Test with stakeholders**: Share early prototype for feedback
4. **Iterate**: Refine based on feedback before moving to Phase 2

### Key Decisions to Validate
- [ ] Is the 6-stage flow the right mental model?
- [ ] Are the onboarding questions sufficient but not overwhelming?
- [ ] Does the pillar-based organization resonate with users?
- [ ] Is AI integration helpful or intrusive?
- [ ] Does the visual style feel "consumer-grade" enough?

### Success Metrics (for stakeholder presentation)
- Time to first post (Goal: < 10 minutes from signup)
- Strategy completion rate (Goal: > 80% complete onboarding)
- Template usage rate (Goal: > 60% use templates)
- Calendar coverage (Goal: Average 5+ posts per week planned)
- AI acceptance rate (Goal: > 50% use AI suggestions)

---

## File Structure Overview

```
/app
  /my-business/page.tsx          (NEW - Business profile)
  /strategy/page.tsx             (NEW - Content strategy workspace)
  /library/page.tsx              (NEW - Database views)
  /engagement/page.tsx           (NEW - Unified inbox & engagement)
  /sales/page.tsx                (NEW - Link-in-bio, bookings, checkout)
  /performance/page.tsx          (NEW - Instagram analytics)
  /api
    /generate-strategy/route.ts  (NEW - AI strategy generation)
    /generate-caption/route.ts   (NEW - AI caption writing)
    /generate-hooks/route.ts     (NEW - Hook suggestions)
    /generate-hashtags/route.ts  (NEW - Hashtag suggestions)
    /suggest-schedule/route.ts   (NEW - Smart scheduling)
    /analyze-conversation/route.ts (NEW - Engagement sentiment/priority)
    /suggest-response/route.ts   (NEW - AI conversation responses)
    /generate-product-description/route.ts (NEW - Product copy)
    /suggest-pricing/route.ts    (NEW - Pricing recommendations)
    /analyze-performance/route.ts (NEW - Performance insights)

/components
  /solo-seller/                   (NEW - All Solo Seller components)
    SoloSellerOnboarding.tsx
    InstagramConnect.tsx
    AccountAnalysis.tsx
    BusinessProfile.tsx
    StrategyWorkspace.tsx
    ContentPillarsList.tsx
    ContentPillarCard.tsx
    BrandVoiceCard.tsx
    MonthlyThemeCalendar.tsx
    TemplateLibrary.tsx
    SoloSellerPostCreator.tsx
    EngagementHub.tsx
    UnifiedInbox.tsx
    ConversationList.tsx
    MessageThread.tsx
    AutoDMTemplates.tsx
    AutoDMTriggers.tsx
    CommentManager.tsx
    EngagementPrompts.tsx
    SalesHub.tsx
    LinkInBioPreview.tsx
    LinkInBioEditor.tsx
    BookingSystem.tsx
    BookingCalendar.tsx
    CheckoutFlow.tsx
    ProductGallery.tsx
    OrderTracking.tsx
    SalesAnalyticsDashboard.tsx
    SalesKPICards.tsx
    SalesPerformanceChart.tsx
    ProductPerformanceTable.tsx
    TrafficSourcesChart.tsx
    LinkClicksChart.tsx
    AIInsightsPanel.tsx
    InstagramOverview.tsx
    PostPerformanceTable.tsx
    StoriesInsights.tsx
    PostToSaleAttribution.tsx
    PostAttributionDetailModal.tsx
    TopPostsThumbnails.tsx
    ContentDatabaseTable.tsx
    ContentDatabaseCards.tsx
    ContentDatabasePillarView.tsx
    FilterBar.tsx
    EmptyStates.tsx
    LoadingStates.tsx
  /layout/
    top-bar.tsx                   (MODIFY - Add mode toggle)
    sidebar.tsx                   (MODIFY - Conditional nav)

/store
  useAppModeStore.ts              (NEW - Mode toggle state)
  useSoloSellerProfileStore.ts    (NEW - User profile)
  useContentStrategyStore.ts      (NEW - Strategy data)
  useEngagementStore.ts           (NEW - Engagement inbox, templates, triggers)
  useSalesStore.ts                (NEW - Products, orders, analytics)
  postsStore.ts                   (MODIFY - Add pillar fields)

/lib
  /templates/
    postTemplates.ts              (NEW - Template definitions)
    campaignTemplates.ts          (NEW - Campaign sequences)
  /analytics/
    mockInstagramData.ts          (NEW - Realistic mock data)
    contentGapAnalyzer.ts         (NEW - Gap detection logic)
    performanceScorer.ts          (NEW - Score calculation)
    attributionCalculator.ts      (NEW - Calculate post-to-sale attribution metrics)
    mockPostAttribution.ts        (NEW - Realistic attribution data)
  /sales/
    mockProducts.ts               (NEW - Product catalog data)
    mockBookings.ts               (NEW - Booking appointments)
    mockOrders.ts                 (NEW - Order history)
    mockSalesAnalytics.ts         (NEW - Link-in-bio analytics data)
    analyticsCalculator.ts        (NEW - Calculate metrics from orders)
```

---

## Design Principles Summary

1. **Consumer-Grade Simplicity** - Remove jargon, use conversational language, prioritize visual over text
2. **AI as Partner** - Proactive suggestions, always editable, learns preferences
3. **Content Shines** - Large previews, image-first, minimal chrome
4. **Progressive Mastery** - Simple on day 1, powerful over time, celebrate milestones
5. **Mobile-Native** - Touch-first, thumb-friendly, swipe gestures, offline-capable

---

*This proposal builds upon the existing unified prototype foundation at `/Users/benjaminmorton/AI Prototyping Projects/Social Planner - Prototype Unified/` and introduces a fundamentally different experience for solo sellers through a mode toggle approach.*

**Ready to build incrementally, starting with Phase 1: Foundation** 🚀
