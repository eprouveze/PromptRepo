# PromptVault: MVP Product Requirements Document

## Document Info

| Field | Value |
|-------|-------|
| Product | PromptVault |
| Version | MVP (1.0) |
| Author | Product Team |
| Last Updated | December 2024 |
| Status | Draft |

---

## Table of Contents

1. [Product Vision](#product-vision)
2. [Target Users](#target-users)
3. [User Research Summary](#user-research-summary)
4. [Jobs to be Done](#jobs-to-be-done)
5. [MVP Scope](#mvp-scope)
6. [Feature Requirements](#feature-requirements)
7. [User Flows](#user-flows)
8. [Information Architecture](#information-architecture)
9. [Wireframes](#wireframes)
10. [Technical Requirements](#technical-requirements)
11. [Non-Functional Requirements](#non-functional-requirements)
12. [Success Metrics](#success-metrics)
13. [Launch Checklist](#launch-checklist)
14. [Future Considerations](#future-considerations)

---

## Product Vision

### Vision Statement

PromptVault is the trusted home for your AI prompts—accessible everywhere, always in sync, designed for how you actually work.

### Problem Statement

People who use multiple AI tools (ChatGPT, Claude, Gemini, Perplexity, etc.) have no good way to save, organize, and reuse their best prompts. Existing solutions are:
- Browser extensions (blocked by corporate IT, desktop-only)
- Desktop apps without sync (defeats the purpose)
- Note apps (not optimized for prompt workflow)
- Platform-specific (tied to one AI tool)

### Solution

A cross-platform prompt manager that:
- Works on any device via web (no install required)
- Syncs in real-time
- Has excellent mobile UX
- Supports variables for reusable templates
- Gets out of the way—fast capture, fast retrieval

### Success Definition

MVP is successful if:
1. 1,000 users sign up in first 8 weeks
2. 300+ users are weekly active (copy ≥1 prompt/week)
3. 50+ users convert to paid within 12 weeks
4. NPS score > 30 from user survey

---

## Target Users

### Primary Persona: "Alex the AI Power User"

**Demographics:**
- Age: 28-45
- Role: Knowledge worker (consultant, developer, marketer, analyst)
- Technical comfort: High
- AI usage: Daily, 3+ different tools

**Behaviors:**
- Uses ChatGPT, Claude, and at least one other AI tool weekly
- Has discovered certain prompts that work really well
- Currently saves prompts in Notes, Notion, or scattered docs
- Frustrated when they can't find that "perfect prompt" they wrote
- Works from laptop, sometimes phone, sometimes office computer

**Goals:**
- Stop reinventing prompts
- Build a personal library of effective prompts
- Access prompts from any device quickly
- Iterate and improve prompts over time

**Frustrations:**
- "I wrote a great prompt last week but can't find it"
- "I can't install extensions on my work computer"
- "Every prompt manager has terrible mobile UX"
- "I use 4 different AI tools—why do I need 4 different ways to save prompts?"

### Secondary Persona: "Jordan the Team Lead"

**Demographics:**
- Age: 32-50
- Role: Team lead, manager, or consultant
- Manages 3-15 people who use AI

**Behaviors:**
- Wants to share effective prompts with team
- Concerned about prompt quality consistency
- Needs visibility into what prompts team uses

**Goals:**
- Standardize prompt quality across team
- Reduce ramp-up time for new team members
- Share best practices easily

*(Note: Team features are post-MVP, but this persona informs roadmap)*

### Anti-Personas (Not Target Users for MVP)

- **Enterprise IT Admins:** Need SSO, compliance, audit logs—not MVP scope
- **Casual AI Users:** Use ChatGPT occasionally, don't need organization
- **Prompt Sellers:** Want marketplace features—not MVP scope
- **Developers Building AI Apps:** Need programmatic access, versioning—better served by Langfuse/etc.

---

## User Research Summary

### Research Methods

1. Reddit analysis (r/ChatGPT, r/ClaudeAI, r/productivity)
2. Competitor reviews (App Store, Chrome Web Store)
3. Twitter/X discussions
4. Direct interviews with 5 AI power users

### Key Findings

#### Finding 1: Fragmentation is the Core Problem
> "I have prompts in Apple Notes, a Google Doc, some in ChatGPT history, some I just remember. It's chaos." — Reddit user

#### Finding 2: Mobile Matters More Than Expected
> "I often want to look up a prompt when I'm on my phone, but every app sucks on mobile." — Interview participant

#### Finding 3: Extensions Are a Barrier
> "My company blocks Chrome extensions. So all those prompt managers are useless to me." — Interview participant

#### Finding 4: Variables Are a Power Feature
> "I have a 'client analysis' prompt that I use for every client. I just change the name. Would love to template this." — Interview participant

#### Finding 5: Simple > Feature-Rich
> "I tried PromptDrive but it's overwhelming. I just want to save and find prompts fast." — App Store review

### Implications for MVP

| Finding | Implication |
|---------|-------------|
| Fragmentation | Build for multi-LLM users, not single platform |
| Mobile matters | Mobile-first design, not responsive afterthought |
| Extension barrier | Web-only MVP, no extension dependency |
| Variables wanted | Include basic variable support in MVP |
| Simple > rich | Ruthlessly cut features, nail core UX |

---

## Jobs to be Done

### Primary JTBD

**When** I discover or create a useful prompt,
**I want to** save it somewhere I'll actually find it again,
**So that** I can reuse it without rewriting from scratch.

### Supporting JTBDs

**When** I need a prompt I've used before,
**I want to** find it in seconds,
**So that** I don't waste time searching or recreating.

**When** I have prompts that are similar but for different contexts,
**I want to** create a template with placeholders,
**So that** I can quickly customize for each use case.

**When** I'm on a different device than usual,
**I want to** access all my prompts,
**So that** I'm not blocked by where I saved things.

**When** I'm on my phone and need a prompt,
**I want to** navigate and copy easily with one hand,
**So that** mobile isn't a frustrating experience.

---

## MVP Scope

### In Scope (Must Have)

| Feature | Priority | Rationale |
|---------|----------|-----------|
| User authentication | P0 | Required for cloud sync |
| Create/edit/delete prompts | P0 | Core functionality |
| Prompt list view | P0 | Core functionality |
| Search (full-text) | P0 | Key to "find it fast" |
| One-tap copy | P0 | Core action users take |
| Folders | P0 | Basic organization |
| Cloud sync | P0 | Cross-device is core value prop |
| Mobile-optimized UI | P0 | Differentiator |
| PWA support | P0 | "Install" on phone without app store |
| Free tier (50 prompts) | P0 | Freemium model |

### In Scope (Should Have)

| Feature | Priority | Rationale |
|---------|----------|-----------|
| Tags | P1 | Cross-folder organization |
| Favorites | P1 | Quick access to most-used |
| Variables ({{placeholder}}) | P1 | Power user need from research |
| Dark mode | P1 | Expected by technical users |
| Pro tier + payment | P1 | Revenue required for sustainability |

### Out of Scope (MVP)

| Feature | Why Excluded | When to Add |
|---------|--------------|-------------|
| Native iOS/Android apps | PWA is faster to market | v1.5 if PWA engagement is strong |
| Version history | Complexity; validate need first | v1.5 |
| Team workspaces | B2B features need separate focus | v2.0 |
| Sharing/public prompts | Adds moderation burden | v1.5 |
| Browser extension | Not differentiated; adds support burden | v2.0 |
| AI prompt improvement | Nice to have, not core | v2.0 |
| Import/export | Lower priority than core UX | v1.5 |
| API access | Developer feature | v2.0 |
| Keyboard shortcuts | Desktop power user feature | v1.5 |

---

## Feature Requirements

### F1: Authentication

**Description:** Users can create an account and log in to access their prompts from any device.

**Requirements:**

| ID | Requirement | Priority |
|----|-------------|----------|
| F1.1 | Support email + password signup | P0 |
| F1.2 | Support "Sign in with Google" | P0 |
| F1.3 | Support "Sign in with Apple" | P1 |
| F1.4 | Email verification for email signups | P0 |
| F1.5 | Password reset flow | P0 |
| F1.6 | Persistent login (remember me) | P0 |
| F1.7 | Session management (logout all devices) | P2 |

**Acceptance Criteria:**
- User can sign up with email or Google in < 30 seconds
- User remains logged in across browser sessions (unless explicitly logged out)
- User sees their prompts immediately after login

---

### F2: Prompt CRUD

**Description:** Users can create, read, update, and delete prompts.

**Requirements:**

| ID | Requirement | Priority |
|----|-------------|----------|
| F2.1 | Create prompt with title and content | P0 |
| F2.2 | Title auto-generated from first line if not provided | P1 |
| F2.3 | Edit prompt title and content | P0 |
| F2.4 | Delete prompt (with confirmation) | P0 |
| F2.5 | Soft delete with 30-day recovery (Pro) | P2 |
| F2.6 | Prompt content supports multi-line text | P0 |
| F2.7 | Prompt content preserves formatting | P0 |
| F2.8 | Timestamps: created_at, updated_at (visible in detail view) | P1 |
| F2.9 | Character count display | P2 |

**Acceptance Criteria:**
- User can create a prompt in < 10 seconds
- Prompts save automatically (no manual save button)
- Deleted prompts are removed from list immediately
- Formatting (line breaks, indentation) is preserved exactly

---

### F3: Prompt Organization

**Description:** Users can organize prompts into folders and apply tags.

**Requirements:**

| ID | Requirement | Priority |
|----|-------------|----------|
| F3.1 | Create folders with custom names | P0 |
| F3.2 | Assign prompt to one folder | P0 |
| F3.3 | Move prompt between folders | P0 |
| F3.4 | "Unfiled" default for prompts without folder | P0 |
| F3.5 | Rename folders | P0 |
| F3.6 | Delete folders (prompts move to Unfiled) | P0 |
| F3.7 | Reorder folders (drag or manual sort) | P1 |
| F3.8 | Folder colors/icons | P2 |
| F3.9 | Add tags to prompts (multiple) | P1 |
| F3.10 | Filter by tag | P1 |
| F3.11 | Tag autocomplete from existing tags | P1 |
| F3.12 | Mark prompts as favorite | P1 |
| F3.13 | "Favorites" virtual folder/filter | P1 |

**Acceptance Criteria:**
- User can create folder and add prompt to it in < 15 seconds
- Folders appear in sidebar/navigation
- Tags are displayed on prompt cards
- Clicking a tag filters to show all prompts with that tag

**Free Tier Limits:**
- 3 folders maximum
- Unlimited tags

**Pro Tier:**
- Unlimited folders

---

### F4: Search

**Description:** Users can search across all prompts to find what they need quickly.

**Requirements:**

| ID | Requirement | Priority |
|----|-------------|----------|
| F4.1 | Full-text search across title and content | P0 |
| F4.2 | Search results update as user types (debounced) | P0 |
| F4.3 | Search highlights matching text | P1 |
| F4.4 | Search is case-insensitive | P0 |
| F4.5 | Search respects current folder filter (optional toggle) | P2 |
| F4.6 | Recent searches (last 5) | P2 |
| F4.7 | Empty state with suggestions when no results | P1 |

**Acceptance Criteria:**
- Search returns results in < 200ms for libraries up to 500 prompts
- User can find a prompt by typing any word in its content
- Search bar is immediately accessible (top of screen or keyboard shortcut)

---

### F5: Copy to Clipboard

**Description:** Users can copy prompt content to clipboard with one action.

**Requirements:**

| ID | Requirement | Priority |
|----|-------------|----------|
| F5.1 | One-tap copy button on prompt card | P0 |
| F5.2 | Copy button in prompt detail view | P0 |
| F5.3 | Visual feedback on successful copy (toast/animation) | P0 |
| F5.4 | Copy includes full content (not truncated) | P0 |
| F5.5 | Increment usage counter on copy | P1 |
| F5.6 | Long-press to copy on mobile | P2 |

**Acceptance Criteria:**
- User can copy a prompt in 1 tap from list view
- Toast confirmation appears for 2 seconds
- Clipboard contains exact prompt content with formatting preserved

---

### F6: Variables

**Description:** Users can define placeholders in prompts that can be filled in before copying.

**Requirements:**

| ID | Requirement | Priority |
|----|-------------|----------|
| F6.1 | Detect `{{variable_name}}` syntax in prompt content | P1 |
| F6.2 | When copying prompt with variables, show fill-in modal | P1 |
| F6.3 | Variable names displayed as labels in fill-in modal | P1 |
| F6.4 | Support multiple variables in one prompt | P1 |
| F6.5 | Allow copying without filling variables (skip option) | P1 |
| F6.6 | Remember last-used values for variables (optional) | P2 |
| F6.7 | Preview filled prompt before copying | P2 |

**Variable Syntax:**
```
Analyze {{company_name}} for potential investment opportunities.
Focus on their {{specific_area}} and compare to {{competitor}}.
```

**Acceptance Criteria:**
- Variables are visually highlighted in prompt content
- Fill-in modal appears automatically when copying prompt with variables
- User can fill multiple variables and copy in < 10 seconds
- Empty variables are replaced with the placeholder text if skipped

---

### F7: Cloud Sync

**Description:** Prompts sync in real-time across all user devices.

**Requirements:**

| ID | Requirement | Priority |
|----|-------------|----------|
| F7.1 | Prompts sync within 2 seconds of creation/edit | P0 |
| F7.2 | Offline support: queue changes when offline | P1 |
| F7.3 | Conflict resolution: last-write-wins with timestamp | P1 |
| F7.4 | Sync status indicator (synced/syncing/offline) | P1 |
| F7.5 | Sync works across browser tabs | P0 |
| F7.6 | Initial load shows cached data while fetching latest | P1 |

**Acceptance Criteria:**
- User creates prompt on laptop; appears on phone within 5 seconds
- User can use app offline; changes sync when back online
- No data loss in normal usage scenarios

---

### F8: User Interface

**Description:** The UI is clean, fast, and works excellently on mobile.

**Requirements:**

| ID | Requirement | Priority |
|----|-------------|----------|
| F8.1 | Responsive design: mobile (320px) to desktop (1920px) | P0 |
| F8.2 | Mobile-first: design for phone first, scale up | P0 |
| F8.3 | Touch-friendly: tap targets ≥ 44px | P0 |
| F8.4 | Swipe actions on mobile (delete, favorite) | P2 |
| F8.5 | Dark mode support | P1 |
| F8.6 | System theme detection | P1 |
| F8.7 | Loading states for async operations | P0 |
| F8.8 | Empty states with helpful guidance | P0 |
| F8.9 | Error states with retry options | P0 |
| F8.10 | Page load < 2 seconds on 3G | P0 |
| F8.11 | Smooth animations (60fps) | P1 |

**Acceptance Criteria:**
- App is fully usable one-handed on iPhone SE (smallest common screen)
- Designer/developer would rate mobile UX ≥ 8/10
- Lighthouse performance score ≥ 90

---

### F9: PWA Support

**Description:** App can be "installed" on devices for app-like experience.

**Requirements:**

| ID | Requirement | Priority |
|----|-------------|----------|
| F9.1 | Valid web app manifest | P0 |
| F9.2 | Service worker for offline support | P1 |
| F9.3 | Install prompt on eligible browsers | P0 |
| F9.4 | App icon (all required sizes) | P0 |
| F9.5 | Splash screen on launch | P1 |
| F9.6 | Standalone display mode (no browser chrome) | P0 |
| F9.7 | Works when added to iOS home screen | P0 |

**Acceptance Criteria:**
- iOS user can add to home screen and launch like native app
- Android user sees install prompt
- App works offline (cached prompts, queue for sync)

---

### F10: Billing and Pro Tier

**Description:** Users can upgrade to Pro for additional features.

**Requirements:**

| ID | Requirement | Priority |
|----|-------------|----------|
| F10.1 | Display upgrade prompts when hitting free limits | P1 |
| F10.2 | Pro pricing page with feature comparison | P1 |
| F10.3 | Stripe Checkout integration | P1 |
| F10.4 | Support monthly and annual billing | P1 |
| F10.5 | Billing management (cancel, update card) via Stripe Portal | P1 |
| F10.6 | Graceful degradation if subscription lapses | P1 |
| F10.7 | Trial period (7 days Pro, optional) | P2 |
| F10.8 | Receipt emails via Stripe | P1 |

**Free vs Pro:**

| Feature | Free | Pro ($5/mo) |
|---------|------|-------------|
| Prompts | 50 | Unlimited |
| Folders | 3 | Unlimited |
| Search | Basic | Advanced filters |
| Variables | ✓ | ✓ |
| Version history | ✗ | ✓ (post-MVP) |
| Priority support | ✗ | ✓ |

**Acceptance Criteria:**
- User can upgrade in < 60 seconds
- Payment is secure (no card data on our servers)
- Pro features unlock immediately after payment
- User can cancel anytime without contacting support

---

## User Flows

### Flow 1: New User Onboarding

```
Landing Page
    ↓
[Sign up with Google] or [Sign up with Email]
    ↓
(If email: verify email)
    ↓
Empty State Dashboard
"Create your first prompt"
    ↓
Create Prompt Modal
    ↓
Prompt Saved → Dashboard with 1 prompt
    ↓
(Optional) Tooltip: "Tap to copy"
```

### Flow 2: Save New Prompt

```
Dashboard
    ↓
[+ New Prompt] button (FAB on mobile)
    ↓
Create Prompt Screen
- Title field (optional, auto-generate)
- Content field (required)
- Folder dropdown
- Tags input
    ↓
[Save] or auto-save on blur
    ↓
Return to Dashboard, new prompt visible
Toast: "Prompt saved"
```

### Flow 3: Find and Copy Prompt

```
Dashboard
    ↓
[Search icon] or focus search bar
    ↓
Type search query
Results filter in real-time
    ↓
Tap prompt card
    ↓
Prompt Detail View
    ↓
[Copy] button
    ↓
(If variables exist: Fill Variables Modal)
    ↓
Toast: "Copied to clipboard"
    ↓
Switch to AI tool, paste
```

### Flow 4: Copy with Variables

```
Prompt Detail View
(Prompt contains {{client}} and {{project}})
    ↓
[Copy] button
    ↓
Fill Variables Modal
- Client: [input field]
- Project: [input field]
[Copy with values] [Copy raw]
    ↓
User fills in values
    ↓
[Copy with values]
    ↓
Clipboard contains filled prompt
Toast: "Copied to clipboard"
```

### Flow 5: Mobile Quick Copy (Optimized)

```
Open PWA on iPhone
    ↓
Dashboard loads (< 1s from cache)
    ↓
Scroll or search to find prompt
    ↓
Tap copy icon on prompt card (no need to open detail)
    ↓
Toast: "Copied"
    ↓
Total time: < 5 seconds
```

### Flow 6: Upgrade to Pro

```
User creates 51st prompt (exceeds free limit)
    ↓
Modal: "You've reached the free limit"
"Upgrade to Pro for unlimited prompts"
[See Pro features] [Maybe later]
    ↓
[See Pro features]
    ↓
Pro Pricing Page
Feature comparison table
[$5/month] [$48/year - Save 20%]
    ↓
[Subscribe] → Stripe Checkout
    ↓
Payment complete
    ↓
Redirect to app
Toast: "Welcome to Pro!"
Modal: "You now have unlimited prompts"
```

---

## Information Architecture

### Navigation Structure

```
├── Dashboard (Home)
│   ├── Search bar
│   ├── Folder sidebar (desktop) / bottom sheet (mobile)
│   ├── Prompt list
│   └── FAB: New Prompt
│
├── Prompt Detail
│   ├── Title
│   ├── Content (with variable highlighting)
│   ├── Tags
│   ├── Folder assignment
│   ├── Metadata (created, updated, use count)
│   ├── [Copy] button
│   ├── [Edit] button
│   └── [Delete] button
│
├── Settings
│   ├── Account
│   │   ├── Email
│   │   ├── Change password
│   │   └── Delete account
│   ├── Appearance
│   │   ├── Theme (light/dark/system)
│   │   └── Compact mode (future)
│   ├── Subscription
│   │   ├── Current plan
│   │   ├── Upgrade / Manage
│   │   └── Billing history
│   └── About
│       ├── Version
│       ├── Terms of Service
│       └── Privacy Policy
│
└── Auth
    ├── Login
    ├── Sign up
    ├── Forgot password
    └── Verify email
```

### URL Structure

```
/                   → Dashboard (requires auth)
/login              → Login page
/signup             → Signup page
/prompt/:id         → Prompt detail view
/settings           → Settings page
/settings/billing   → Billing management
/pricing            → Pro pricing page (public)
```

---

## Wireframes

### Mobile Dashboard (ASCII)

```
┌─────────────────────────┐
│ ≡  PromptVault     🔍   │
├─────────────────────────┤
│ ┌─────────────────────┐ │
│ │ 🔍 Search prompts...│ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ All (47)  Work (12)  ▼  │
├─────────────────────────┤
│ ┌─────────────────────┐ │
│ │ Code Review Prompt  │ │
│ │ Review this code... │ │
│ │ #dev  #review   📋  │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Client Analysis     │ │
│ │ Analyze {{client}}..│ │
│ │ #consulting     📋  │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Email Writer        │ │
│ │ Write a profession..│ │
│ │ #writing        📋  │ │
│ └─────────────────────┘ │
│                         │
│                    (＋) │ ← FAB
└─────────────────────────┘
```

### Mobile Prompt Detail (ASCII)

```
┌─────────────────────────┐
│ ←  Code Review Prompt   │
├─────────────────────────┤
│                         │
│ Review this code for:   │
│ - Security issues       │
│ - Performance           │
│ - Best practices        │
│ - Readability           │
│                         │
│ Code:                   │
│ {{code_snippet}}        │
│                         │
│ Language: {{language}}  │
│                         │
├─────────────────────────┤
│ Folder: Work            │
│ Tags: dev, review       │
│ Used: 23 times          │
├─────────────────────────┤
│                         │
│  ┌───────────────────┐  │
│  │    📋 Copy        │  │
│  └───────────────────┘  │
│                         │
│  [Edit]     [Delete]    │
└─────────────────────────┘
```

### Variable Fill Modal (ASCII)

```
┌─────────────────────────┐
│     Fill Variables      │
├─────────────────────────┤
│                         │
│ code_snippet            │
│ ┌─────────────────────┐ │
│ │                     │ │
│ │                     │ │
│ └─────────────────────┘ │
│                         │
│ language                │
│ ┌─────────────────────┐ │
│ │ Python              │ │
│ └─────────────────────┘ │
│                         │
├─────────────────────────┤
│ ┌─────────────────────┐ │
│ │  Copy with values   │ │
│ └─────────────────────┘ │
│       Copy raw →        │
└─────────────────────────┘
```

---

## Technical Requirements

### Tech Stack

| Component | Technology | Version |
|-----------|------------|---------|
| Framework | Next.js | 14.x (App Router) |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 3.x |
| UI Components | shadcn/ui | Latest |
| Backend | Supabase | Latest |
| Database | PostgreSQL | Via Supabase |
| Auth | Supabase Auth | Via Supabase |
| Realtime | Supabase Realtime | Via Supabase |
| Payments | Stripe | Latest API |
| Hosting | Vercel | N/A |
| Analytics | PostHog or Plausible | Latest |

### Database Schema

```sql
-- Users (managed by Supabase Auth, extended)
create table public.profiles (
  id uuid references auth.users primary key,
  email text,
  plan text default 'free' check (plan in ('free', 'pro', 'team')),
  stripe_customer_id text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Folders
create table public.folders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles not null,
  name text not null,
  color text,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Prompts
create table public.prompts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles not null,
  folder_id uuid references public.folders,
  title text not null,
  content text not null,
  tags text[] default '{}',
  is_favorite boolean default false,
  use_count integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Indexes
create index prompts_user_id_idx on public.prompts(user_id);
create index prompts_folder_id_idx on public.prompts(folder_id);
create index prompts_content_search_idx on public.prompts
  using gin(to_tsvector('english', title || ' ' || content));

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.folders enable row level security;
alter table public.prompts enable row level security;

create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Users can CRUD own folders"
  on public.folders for all using (auth.uid() = user_id);

create policy "Users can CRUD own prompts"
  on public.prompts for all using (auth.uid() = user_id);
```

### API Endpoints (Supabase handles most)

Custom API routes needed:

```
POST /api/stripe/create-checkout
- Creates Stripe checkout session for upgrade

POST /api/stripe/webhook
- Handles Stripe webhooks (subscription created, cancelled, etc.)

GET /api/stripe/portal
- Returns Stripe billing portal URL
```

### Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_APP_URL=
```

---

## Non-Functional Requirements

### Performance

| Metric | Target |
|--------|--------|
| First Contentful Paint | < 1.5s |
| Time to Interactive | < 3s |
| Lighthouse Performance | > 90 |
| API response time (p95) | < 200ms |
| Search response time | < 100ms for 500 prompts |

### Reliability

| Metric | Target |
|--------|--------|
| Uptime | 99.9% |
| Data durability | 99.999% (Supabase handles) |
| Backup frequency | Daily (Supabase handles) |

### Security

| Requirement | Implementation |
|-------------|----------------|
| Authentication | Supabase Auth (bcrypt, JWT) |
| Authorization | Row Level Security |
| Data in transit | HTTPS only |
| Data at rest | Encrypted (Supabase) |
| Secrets management | Environment variables |
| XSS prevention | React escaping + CSP |
| CSRF prevention | SameSite cookies |

### Accessibility

| Requirement | Target |
|-------------|--------|
| WCAG compliance | 2.1 AA |
| Keyboard navigation | Full support |
| Screen reader | Tested with VoiceOver |
| Color contrast | 4.5:1 minimum |

### Browser Support

| Browser | Version |
|---------|---------|
| Chrome | Last 2 versions |
| Firefox | Last 2 versions |
| Safari | Last 2 versions |
| Edge | Last 2 versions |
| iOS Safari | iOS 15+ |
| Chrome Android | Last 2 versions |

---

## Success Metrics

### Primary Metrics

| Metric | Definition | MVP Target |
|--------|------------|------------|
| **WAU** | Users who visit app in week | 500 |
| **Weekly Active Prompters** | Users who copy ≥1 prompt/week | 300 |
| **Prompts Created** | Total prompts in system | 10,000 |
| **Free→Pro Conversion** | % of free users who upgrade | 3% |

### Secondary Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| Retention D7 | % users active 7 days after signup | > 40% |
| Retention D30 | % users active 30 days after signup | > 25% |
| Prompts/User | Average prompts per active user | > 15 |
| Copies/User/Week | Average copies per active user per week | > 5 |
| Mobile Usage | % of sessions from mobile | > 30% |
| NPS | Net Promoter Score | > 30 |

### Instrumentation Plan

Events to track:

```
user_signed_up { method: 'google' | 'email' }
user_logged_in { method: 'google' | 'email' }
prompt_created { has_variables: boolean, has_tags: boolean }
prompt_edited { field: 'title' | 'content' | 'tags' | 'folder' }
prompt_deleted {}
prompt_copied { has_variables: boolean, variables_filled: boolean }
folder_created {}
search_performed { query_length: number, results_count: number }
upgrade_modal_shown { trigger: 'prompt_limit' | 'folder_limit' }
upgrade_clicked {}
upgrade_completed { plan: 'monthly' | 'annual' }
pwa_installed {}
```

---

## Launch Checklist

### Pre-Launch (1 week before)

- [ ] All P0 features complete and tested
- [ ] P1 features complete (or consciously deferred)
- [ ] Mobile UX reviewed on real devices (iPhone SE, iPhone 14, Android)
- [ ] Performance audit (Lighthouse > 90)
- [ ] Security audit (OWASP top 10)
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Error monitoring setup (Sentry or similar)
- [ ] Analytics implemented
- [ ] Terms of Service written
- [ ] Privacy Policy written
- [ ] Stripe production keys configured
- [ ] Domain and SSL configured
- [ ] Backup/restore procedure tested

### Launch Day

- [ ] Deploy to production
- [ ] Verify payments work (test transaction)
- [ ] Verify email flows work
- [ ] Monitor error rates
- [ ] Post to Reddit, Twitter, HN
- [ ] Set up customer support channel (email or Discord)

### Post-Launch (Week 1)

- [ ] Monitor metrics daily
- [ ] Respond to all user feedback within 24h
- [ ] Fix critical bugs within 24h
- [ ] Document learnings
- [ ] Plan v1.1 based on feedback

---

## Future Considerations

### V1.5 Features (Post-MVP, based on feedback)

- Native iOS app (if PWA engagement warrants)
- Prompt version history
- Import from Notion/competitors
- Export (JSON, Markdown)
- Basic sharing (public link)
- Keyboard shortcuts
- More search filters

### V2.0 Features (Growth phase)

- Team workspaces
- Shared prompt libraries
- AI prompt improver
- Browser extension (optional)
- API access
- Integrations (Raycast, Alfred, Shortcuts)
- Cross-LLM testing

### V3.0 Features (Expansion)

- Prompt marketplace
- Enterprise features (SSO, audit, compliance)
- White-label option
- Advanced analytics
- Prompt effectiveness scoring

---

## Appendix

### Competitive Screenshots

*(To be added during design phase)*

### User Interview Notes

*(To be added from research)*

### Design System

*(To be created during design phase)*

---

*Document Version: 1.0*
*Last Updated: December 2024*
