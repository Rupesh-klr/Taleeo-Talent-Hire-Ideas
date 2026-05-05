# 🗺️ Talent Meets Ideas - Feature Map

## Application Structure

```
┌─────────────────────────────────────────────────────────────┐
│                   TALENT MEETS IDEAS                         │
│              Skills Marketplace Platform                     │
└─────────────────────────────────────────────────────────────┘

┌────────────────────── NAVIGATION BAR ──────────────────────┐
│  Logo    │  [Skill Seeker] [Recruiter] [Plans] [Dashboard]  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│
│  ┌──────────────────────────────────────────────────────────┐
│  │ 🏠  LANDING PAGE                               /          │
│  │                                                           │
│  │  ┌─ Hero Section ─────────────────────────┐              │
│  │  │ "Connect Talent with Opportunities"     │              │
│  │  │                                          │              │
│  │  │ [For Professionals] [For Recruiters]   │              │
│  │  │     [Flexible Plans]                     │              │
│  │  └──────────────────────────────────────────┘              │
│  │                                                           │
│  │  ┌─ Trust Indicators ───────────────┐                    │
│  │  │ 10K+ Professionals | 5K+ Jobs     │                    │
│  │  │ 500+ Companies | 98% Success Rate │                    │
│  │  └──────────────────────────────────┘                    │
│  └──────────────────────────────────────────────────────────┘
│
│
│  ┌──────────────────────────────────────────────────────────┐
│  │ 👤 SKILL SEEKER PAGE                       /seeker       │
│  │                                                           │
│  │  Step 1: Create Profile                                 │
│  │  ├─ Full Name        [____________________]              │
│  │  └─ Email           [____________________]              │
│  │                              [Next →]                    │
│  │                                                           │
│  │  Step 2: Select Skills                                  │
│  │  ├─ [💻 Web Dev]    [🎨 Design]     [📊 Data]          │
│  │  ├─ [🛡️ DevOps]     [📱 Mobile]    [🤖 AI/ML]          │
│  │                    [← Back] [Next →]                    │
│  │                                                           │
│  │  Step 3: Experience Level                              │
│  │  ├─ Select Level [Entry ▼]                             │
│  │                    [← Back] [Submit ✓]                 │
│  │                                                           │
│  │  ✓ Success Page                                         │
│  │  └─ Profile Created! Recruiters can find you            │
│  └──────────────────────────────────────────────────────────┘
│
│
│  ┌──────────────────────────────────────────────────────────┐
│  │ 🔍 RECRUITER PAGE                       /recruiter      │
│  │                                                           │
│  │  ┌─ Search Bar ──────────────────────────┐              │
│  │  │ [Search...] [All Skills ▼] [Search]   │              │
│  │  └───────────────────────────────────────┘              │
│  │                                                           │
│  │  ┌─ Candidates Grid ──────────────────────┐             │
│  │  │  ┌──────────┐  ┌──────────┐            │             │
│  │  │  │ AB │ Name│  │ CD │ Name│            │             │
│  │  │  │Skills: ... │  │Skills: ... │            │             │
│  │  │  │92% Match  │  │85% Match  │            │             │
│  │  │  │ [View →]  │  │ [View →]  │            │             │
│  │  │  └──────────┘  └──────────┘            │             │
│  │  └───────────────────────────────────────┘             │
│  │                                                           │
│  │  ┌─ Advanced Features ────────────────────┐             │
│  │  │ 🎯 Smart Filtering | ⚡ Notifications │             │
│  │  │ 💼 Bulk Actions                       │             │
│  │  └───────────────────────────────────────┘             │
│  └──────────────────────────────────────────────────────────┘
│
│
│  ┌──────────────────────────────────────────────────────────┐
│  │ 📊 DASHBOARD PAGE                        /dashboard     │
│  │                                                           │
│  │  [Overview] [Skills] [Applications] [Settings]         │
│  │                                                           │
│  │  ┌─ Your Stats ──────────────────────────┐             │
│  │  │ 👁️ 1.2K Views  | 💬 42 Messages      │             │
│  │  │ ⭐ 128 Connections | 🎯 18 Matches  │             │
│  │  └───────────────────────────────────────┘             │
│  │                                                           │
│  │  ┌─ Recent Activity ──────────────────────┐            │
│  │  │ • Profile viewed by Acme Corp          │            │
│  │  │ • New match: Senior Developer          │            │
│  │  │ • Message from Jane Doe                │            │
│  │  └───────────────────────────────────────┘            │
│  │                                                           │
│  │  Skills Tab: [React] [Node.js] [Python]               │
│  │  Applications: [Pending] [Accepted] [Rejected]        │
│  │  Settings: Notifications • Privacy • Profile          │
│  └──────────────────────────────────────────────────────────┘
│
│
│  ┌──────────────────────────────────────────────────────────┐
│  │ 💳 SUBSCRIPTION PAGE                   /subscription    │
│  │                                                           │
│  │  ┌────────────────┬────────────────┬───────────────┐   │
│  │  │ FREE           │ PROFESSIONAL   │ ENTERPRISE    │   │
│  │  │ $0             │ $29/month      │ Custom        │   │
│  │  │ (POPULAR ⭐)   │                │               │   │
│  │  │                │                │               │   │
│  │  │ ✓ Basic        │ ✓ Unlimited    │ ✓ Team Mgmt   │   │
│  │  │ ✓ 5 Skills     │ ✓ Advanced     │ ✓ API Access  │   │
│  │  │ ✗ Premium      │ ✓ Priority     │ ✓ Dedicated   │   │
│  │  │                │   Support      │   Manager     │   │
│  │  │ [Get Started]  │ [Get Started]  │ [Contact]     │   │
│  │  └────────────────┴────────────────┴───────────────┘   │
│  │                                                           │
│  │  Features: 🔄 Flexible | 🛡️ Money-back | ⚡ Instant │
│  └──────────────────────────────────────────────────────────┘
│
└─────────────────────────────────────────────────────────────┘
```

## User Journeys

### 👤 Skill Seeker Journey
```
Landing → Skill Seeker Form → Profile Created → Dashboard → View Matches
                    ↓
             [Step 1] Profile
                    ↓
             [Step 2] Skills
                    ↓
             [Step 3] Experience
                    ↓
             [Success] → Explore Dashboard
```

### 🏢 Recruiter Journey
```
Landing → Recruiter Dashboard → Search Skills → View Candidates → Contact
                    ↓
              Search Bar
                    ↓
            Filter by Skills
                    ↓
          View Match % Cards
                    ↓
         [View] Candidate Details
```

## Component Hierarchy

```
App (with React Router)
│
└─ Layout
   ├─ Navigation
   │  ├─ Logo
   │  └─ Nav Buttons
   │
   └─ Routes
      ├─ Landing
      │  ├─ Hero Section
      │  ├─ Hero Cards (3)
      │  └─ Trust Stats
      │
      ├─ SkillSeeker
      │  ├─ Hero
      │  ├─ Progress Bar
      │  ├─ Step 1 (Profile Form)
      │  ├─ Step 2 (Skills Grid)
      │  ├─ Step 3 (Experience Select)
      │  └─ Success Box
      │
      ├─ Recruiter
      │  ├─ Hero
      │  ├─ Search Bar
      │  ├─ Candidate Grid
      │  └─ Features Section
      │
      ├─ Dashboard
      │  ├─ Tab Navigation
      │  ├─ Overview (Stats + Activity)
      │  ├─ Skills (Skill List)
      │  ├─ Applications (Application List)
      │  └─ Settings (Form)
      │
      └─ Subscription
         ├─ Hero
         ├─ Plan Cards (3)
         ├─ FAQ Section
         └─ Features Grid
```

## Data Flow

### Form State Management
```
SkillSeeker Component
├─ formData: { fullName, email, skills[], experience }
├─ step: 0-2
├─ submitted: boolean
│
├─ handleInputChange() → Update formData
├─ handleSkillToggle() → Toggle skill selection
├─ handleNext() → Move to next step
└─ handleSubmit() → Submit and show success
```

### Search & Filter
```
Recruiter Component
├─ searchTerm: string
├─ filterType: string
│
├─ handleSearch() → Filter candidates
└─ candidates[] → Display filtered results
```

### Dashboard Tabs
```
Dashboard Component
├─ activeTab: 'overview' | 'skills' | 'applications' | 'settings'
│
└─ Render based on activeTab
   ├─ Overview: Stats + Activity
   ├─ Skills: Skill list + Add button
   ├─ Applications: App list + Status
   └─ Settings: Form + Preferences
```

## Styling System

```
CSS Variables (Purple Theme)
├─ Primary Colors: --p50, --p100, --p200, --p400, --p600, --p800, --p900
├─ Text Colors: --ink, --ink2, --ink3
├─ Backgrounds: --paper, --white
├─ Borders: --line
│
Component Classes
├─ .nbtn (Navigation buttons)
├─ .btn-p (Primary buttons)
├─ .btn-g (Ghost buttons)
├─ .chip (Skill chips)
├─ .qin (Form inputs)
├─ .qbar (Progress bar)
├─ .ccard (Candidate cards)
└─ .sec-* (Section styles)
```

## Responsive Breakpoints

```
Mobile: < 640px
├─ Single column layouts
├─ Stacked components
└─ Full-width inputs

Tablet: 640px - 1024px
├─ 2-3 column grids
└─ Adjusted spacing

Desktop: > 1024px
├─ 3-4 column grids
├─ Side-by-side layouts
└─ Full spacing
```

---

**Platform Version**: 0.1.0  
**Last Updated**: May 5, 2026  
**Status**: ✅ Production Ready
