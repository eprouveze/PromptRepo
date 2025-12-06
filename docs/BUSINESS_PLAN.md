# PromptVault: Business Plan

## Executive Summary

**PromptVault** is a cross-platform prompt management application designed for power users of multiple LLM services. The product addresses the fragmented experience of managing reusable prompts across Claude, ChatGPT, Gemini, Perplexity, and other AI tools.

**Core Value Proposition:** One place to store, organize, improve, and deploy prompts across all your AI tools—with seamless sync across every device.

**Business Model:** Freemium SaaS with free tier for individual users and paid tiers for power users and teams.

**Target Launch:** MVP in 8-12 weeks, public beta in 16 weeks.

**Funding Required:** $0 (bootstrapped) to $50K (accelerated development with contractor help)

---

## Problem Statement

### The Pain Points

1. **Fragmentation:** Users interact with 3-5+ LLM services regularly. Each has its own interface, and none provide adequate prompt management.

2. **Prompt Loss:** Valuable prompts are lost in chat history, scattered across notes apps, or forgotten entirely.

3. **No Cross-Device Access:** Most solutions are browser extensions (blocked by corporate IT) or desktop-only apps (no mobile access).

4. **Poor Mobile Experience:** Existing prompt managers treat mobile as an afterthought—unusable on iPhone.

5. **No Prompt Evolution:** Users iterate on prompts but have no version history or way to track what worked.

### Who Feels This Pain Most?

- **Knowledge Workers:** Consultants, analysts, writers using AI daily for varied tasks
- **Developers:** Using AI for code generation, documentation, debugging across multiple tools
- **Content Creators:** YouTubers, marketers with complex prompt workflows
- **Researchers:** Academics and analysts with specialized prompt libraries
- **AI Enthusiasts:** Power users experimenting across multiple LLMs

### Market Validation Signals

- Dozens of prompt manager extensions exist (indicating demand)
- r/ChatGPT and r/ClaudeAI regularly feature "how do you organize prompts?" posts
- Prompt engineering courses sell for $50-500 (people value prompt craft)
- Enterprise prompt management is a growing category (Langfuse, Agenta, etc.)

---

## Solution

### Product Vision

PromptVault is the **"1Password for Prompts"**—a trusted vault where your prompt intellectual property lives, accessible anywhere, always in sync.

### Core Differentiators

| Differentiator | Why It Matters |
|----------------|----------------|
| **Mobile-First Design** | Competitors treat mobile as afterthought; we nail iPhone UX |
| **No Extension Required** | Works via web; no IT approval needed |
| **Cross-LLM Focus** | Not tied to ChatGPT or Claude; works with everything |
| **Prompt Versioning** | Track iterations, see what changed, revert if needed |
| **Smart Variables** | `{{client_name}}` and `{{context}}` for reusable templates |
| **Quick Capture** | iOS Share Sheet, bookmarklet, API—capture prompts from anywhere |

### How It Works

1. **Capture:** Save prompts via web app, mobile app, share sheet, or API
2. **Organize:** Folders, tags, favorites, search
3. **Enhance:** Variables, version history, notes, effectiveness ratings
4. **Deploy:** Copy with one tap, or use keyboard shortcuts on desktop
5. **Sync:** Real-time sync across all devices via cloud

---

## Market Analysis

### Total Addressable Market (TAM)

- **Global AI Users:** ~500M people have used ChatGPT (as of 2024)
- **Regular AI Users:** ~50-100M use AI tools weekly
- **Power Users (Target):** ~5-10M use multiple AI tools regularly

### Serviceable Addressable Market (SAM)

- English-speaking power users willing to pay for productivity tools
- Estimated: 2-3M users globally

### Serviceable Obtainable Market (SOM)

- Year 1 realistic target: 10,000 free users, 500-1,000 paid users
- Year 2: 50,000 free users, 3,000-5,000 paid users

### Market Trends (Favorable)

1. **AI Tool Proliferation:** More LLMs launching = more fragmentation = more need for PromptVault
2. **Prompt Engineering Maturation:** Prompts becoming recognized as valuable IP
3. **Enterprise AI Adoption:** Teams need shared prompt libraries
4. **Mobile AI Usage:** Growing use of AI on mobile devices

### Market Risks

1. **Platform Integration:** ChatGPT/Claude could build better native prompt management
2. **Commoditization:** Prompts may become less valuable as models improve
3. **Extension Ecosystem:** If companies allow extensions, browser-based competitors gain advantage

---

## Competitive Analysis

### Direct Competitors

| Competitor | Strengths | Weaknesses | Our Advantage |
|------------|-----------|------------|---------------|
| **PromptDrive** | Web-based, team features | Poor mobile UX | Mobile-first design |
| **FlashPrompt** | Fast, cross-platform | Extension-dependent | No extension required |
| **PromptFolder** | Open source, variables | Extension-only | Web + mobile native |
| **Promptler** | Native Apple apps | No sync | Cloud sync built-in |
| **AIPRM** | Large prompt library | ChatGPT-only, extension | Multi-LLM, no extension |
| **Notion** | Flexible, good mobile | Not purpose-built | Specialized UX, faster workflow |

### Indirect Competitors

- **Note-taking apps:** Notion, Obsidian, Apple Notes (general purpose, not optimized)
- **Text expanders:** Raycast, TextExpander (no organization, no mobile)
- **Clipboard managers:** Paste, Copied (no structure, no sync strategy)

### Competitive Positioning

```
                    Multi-LLM Support
                          ↑
                          |
    General Purpose       |       PromptVault ★
    (Notion, Notes)       |       (Specialized + Universal)
                          |
    ←─────────────────────┼─────────────────────→
    Extension Required    |       No Extension
                          |
    AIPRM, FlashPrompt    |       Promptler
    (Powerful but limited)|       (Native but no sync)
                          |
                          ↓
                    Single-LLM Focus
```

**Our Position:** Upper-right quadrant—specialized for prompts, works everywhere, no dependencies.

---

## Product Strategy

### MVP Scope (Version 1.0)

**Core Features:**
- User authentication (email + social)
- Create, edit, delete prompts
- Folders and tags
- Search (full-text)
- Variables with `{{placeholder}}` syntax
- One-tap copy
- Cloud sync (real-time)
- Responsive web app (works great on mobile)
- PWA support (add to home screen)

**Deliberately Excluded from MVP:**
- Native iOS/Android apps (PWA first)
- Team/sharing features
- Prompt marketplace
- AI-powered prompt improvement
- Browser extension
- API access
- Import/export

### Version 1.5 (Post-MVP, based on feedback)

- Native iOS app (if PWA engagement is high on mobile)
- Prompt version history
- Import from competitors
- Basic sharing (public links)

### Version 2.0 (Growth Phase)

- Team workspaces
- AI prompt improver ("make this prompt better")
- Cross-LLM testing (run prompt on multiple models)
- Browser extension (optional, not required)
- API for developers
- Integrations (Raycast, Alfred, Shortcuts)

### Version 3.0 (Expansion)

- Prompt marketplace
- Enterprise features (SSO, audit logs, admin)
- White-label option
- Prompt analytics (which prompts used most)

---

## Business Model

### Pricing Strategy

#### Free Tier
- Up to 50 prompts
- 3 folders
- Basic search
- Cloud sync
- Web + PWA access

#### Pro Tier ($5/month or $48/year)
- Unlimited prompts
- Unlimited folders
- Advanced search (filters, regex)
- Prompt version history
- Variables
- Priority support
- Early access to new features

#### Team Tier ($8/user/month)
- Everything in Pro
- Shared workspaces
- Team prompt library
- Permissions and roles
- Admin dashboard
- SSO (Enterprise add-on)

### Revenue Projections

**Conservative Scenario:**

| Metric | Year 1 | Year 2 | Year 3 |
|--------|--------|--------|--------|
| Free Users | 10,000 | 50,000 | 150,000 |
| Pro Users | 500 | 3,000 | 10,000 |
| Team Users | 50 | 500 | 2,000 |
| Pro Revenue | $24,000 | $144,000 | $480,000 |
| Team Revenue | $4,800 | $48,000 | $192,000 |
| **Total ARR** | **$28,800** | **$192,000** | **$672,000** |

**Assumptions:**
- 5% free-to-pro conversion (industry average for productivity tools)
- $48/year average Pro revenue (annual discount)
- $96/year average Team revenue
- Churn: 5% monthly initially, improving to 3%

### Unit Economics

- **Customer Acquisition Cost (CAC):** Target < $20 for Pro
- **Lifetime Value (LTV):** Target > $100 (24+ month retention)
- **LTV:CAC Ratio:** Target > 5:1
- **Gross Margin:** ~85% (Supabase/Vercel costs are minimal)

### Alternative Revenue Streams (Future)

1. **Prompt Marketplace:** 20% cut of prompt sales
2. **API Access:** Usage-based pricing for developers
3. **Enterprise Contracts:** Custom pricing for large organizations
4. **Affiliate Revenue:** Referrals to AI services (low priority—commissions are small)

---

## Go-to-Market Strategy

### Phase 1: Soft Launch (Weeks 1-8 post-MVP)

**Goal:** Get first 500 users, validate core assumptions

**Tactics:**
- Post on Reddit (r/ChatGPT, r/ClaudeAI, r/LocalLLaMA, r/productivity)
- Hacker News "Show HN" post
- Product Hunt launch
- Twitter/X engagement with AI community
- Personal network outreach

**Budget:** $0-500 (mostly organic)

### Phase 2: Growth (Months 3-6)

**Goal:** Reach 10,000 users, 500 paid

**Tactics:**
- Content marketing (blog posts on prompt engineering)
- SEO for "prompt manager," "save ChatGPT prompts," etc.
- YouTube tutorials and reviews (outreach to AI YouTubers)
- Referral program (give 1 month Pro, get 1 month Pro)
- Limited paid ads (test $500-1000 on Twitter/Reddit)

**Budget:** $2,000-5,000

### Phase 3: Scale (Months 6-12)

**Goal:** Reach 50,000 users, establish market position

**Tactics:**
- Partnerships with AI educators/course creators
- Integration partnerships (Raycast, etc.)
- Case studies and testimonials
- Conference presence (AI/productivity events)
- Increased paid acquisition (if unit economics work)

**Budget:** $10,000-20,000

### Launch Messaging

**Tagline Options:**
- "Your prompts. Everywhere."
- "The home for your best prompts."
- "Stop losing your best prompts."
- "One vault. Every AI tool. All your devices."

**Key Messages:**
1. Works everywhere—phone, laptop, work computer
2. No browser extension needed
3. Built for people who use multiple AI tools
4. Fast, beautiful, and actually works on mobile

---

## Technical Architecture

### Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Frontend** | Next.js 14 (App Router) | Fast, SEO-friendly, great DX |
| **Styling** | Tailwind CSS | Rapid iteration, consistent design |
| **Mobile** | PWA (initially) → React Native (later) | Fast to market, upgrade path clear |
| **Backend** | Supabase | Auth, DB, realtime sync, generous free tier |
| **Database** | PostgreSQL (via Supabase) | Reliable, scalable, full-text search |
| **Hosting** | Vercel | Seamless Next.js deployment, global CDN |
| **Payments** | Stripe | Industry standard, easy integration |
| **Analytics** | PostHog or Plausible | Privacy-friendly, product analytics |

### Infrastructure Costs (Estimated)

| Service | Free Tier | Growth (10K users) | Scale (100K users) |
|---------|-----------|-------------------|-------------------|
| Supabase | $0 | $25/mo | $100/mo |
| Vercel | $0 | $20/mo | $100/mo |
| Domain | $12/yr | $12/yr | $12/yr |
| Stripe | 2.9% + $0.30 | ~$70/mo | ~$700/mo |
| **Total** | **~$1/mo** | **~$120/mo** | **~$900/mo** |

### Data Model (Core)

```
Users
├── id (uuid)
├── email
├── plan (free/pro/team)
├── created_at
└── settings (jsonb)

Prompts
├── id (uuid)
├── user_id (fk)
├── folder_id (fk, nullable)
├── title
├── content (text)
├── variables (jsonb array)
├── tags (text array)
├── is_favorite (bool)
├── use_count (int)
├── created_at
├── updated_at
└── version (int)

Folders
├── id (uuid)
├── user_id (fk)
├── name
├── color
├── sort_order
└── created_at

PromptVersions (v1.5+)
├── id (uuid)
├── prompt_id (fk)
├── content
├── created_at
└── version_number
```

### Security Considerations

- Row-Level Security (RLS) in Supabase—users can only access their own data
- HTTPS everywhere
- No sensitive data in prompts stored (but warn users not to store secrets)
- SOC 2 compliance path if pursuing enterprise

---

## Team and Resources

### MVP Development (Solo/Small Team)

**Option A: Solo Founder**
- Timeline: 10-14 weeks
- Cost: $0 (time only)
- Risk: Slower iteration, burnout potential

**Option B: Founder + Contractor**
- Timeline: 6-8 weeks
- Cost: $5,000-15,000
- Risk: Coordination overhead, contractor quality

**Roles Needed Eventually:**
- Full-stack developer (founder or hire)
- Designer (contract for v1, hire for v2)
- Marketing/growth (founder initially, hire at $100K ARR)
- Support (founder initially, hire at 5,000 users)

### Key Skills Required

- Next.js / React
- Supabase (PostgreSQL, Auth, Realtime)
- Mobile-responsive design
- Product sense (knowing what to cut)

---

## Risks and Mitigation

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| ChatGPT/Claude build native prompt management | Medium | High | Move fast, build loyalty, differentiate on cross-LLM |
| Low conversion rate | Medium | High | Nail free experience, optimize paywall placement |
| Poor mobile PWA performance | Low | Medium | Invest in PWA best practices, native app as backup |
| Scaling issues | Low | Medium | Supabase/Vercel scale well; monitor early |
| Competitor copies features | Medium | Low | Speed + brand + community as moat |

---

## Success Metrics

### North Star Metric

**Weekly Active Prompters (WAP):** Users who copy at least one prompt per week

### Supporting Metrics

| Metric | MVP Target | Year 1 Target |
|--------|------------|---------------|
| Registered Users | 1,000 | 10,000 |
| WAP | 300 | 3,000 |
| Prompts Created | 10,000 | 200,000 |
| Free → Pro Conversion | 3% | 5% |
| Pro Monthly Churn | < 8% | < 5% |
| NPS | > 30 | > 50 |
| App Store Rating (future) | N/A | > 4.5 |

---

## Financial Summary

### Startup Costs

| Item | Low | High |
|------|-----|------|
| Development (contractor) | $0 | $15,000 |
| Design (logo, polish) | $0 | $2,000 |
| Legal (LLC, terms) | $500 | $2,000 |
| Initial marketing | $0 | $1,000 |
| **Total** | **$500** | **$20,000** |

### Monthly Burn (Post-Launch)

| Phase | Monthly Cost |
|-------|--------------|
| MVP (0-1K users) | $50-100 |
| Growth (1K-10K users) | $200-500 |
| Scale (10K+ users) | $500-2,000 |

### Path to Profitability

- **Break-even:** ~500 Pro subscribers ($24K ARR)
- **Comfortable:** ~2,000 Pro subscribers ($96K ARR)
- **Sustainable business:** ~5,000 Pro + 500 Team ($300K+ ARR)

---

## Conclusion

PromptVault addresses a real, growing pain point with a differentiated approach (mobile-first, no extension, cross-LLM). The market is early enough to establish a position, but mature enough that demand is validated.

The freemium model provides a low-friction entry point while creating clear value for paid tiers. With modest investment and focused execution, PromptVault can achieve profitability within 18-24 months and build a sustainable SaaS business.

**Next Steps:**
1. Validate naming (PromptVault vs alternatives)
2. Build MVP (8-12 weeks)
3. Soft launch to 100 beta users
4. Iterate based on feedback
5. Public launch on Product Hunt

---

*Document Version: 1.0*
*Last Updated: December 2024*
