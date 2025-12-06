# Personal Prompt Manager: Quick Setup Guide

## Your Requirements Recap

- ✅ Sync across Mac, iPhone, and work computer
- ✅ No browser extension needed
- ✅ Good mobile UX
- ✅ Copy/paste workflow is acceptable
- ✅ Free or very cheap
- ✅ Quick to set up (not building an app)

---

## Recommendation: Notion

**Winner: Notion** — Here's why:

| Criteria | Notion | GitHub Gists |
|----------|--------|--------------|
| Mobile app quality | ⭐⭐⭐⭐⭐ Excellent | ⭐⭐ Browser only, clunky |
| Work computer access | ✅ Web app | ✅ Web app |
| Sync reliability | ✅ Instant | ✅ Instant |
| Organization | Databases, tags, filters | Files, naming conventions |
| Variables/templates | ✅ Template buttons | ❌ Manual |
| Search | ✅ Excellent | ✅ Good |
| Copy experience | 1-2 taps | 3-4 taps |
| Setup time | 20 minutes | 30 minutes |
| Version history | ✅ Built-in | ✅ Git-based |
| Cost | Free | Free |

**Gists would only win if:** You want version control history for prompts (Git-style diffs) or prefer a developer-centric workflow.

---

## Notion Setup: Step-by-Step

### Step 1: Create the Database (5 min)

1. Create a new Notion page called "Prompt Library"
2. Add a **Database - Full page**
3. Configure these properties:

| Property | Type | Purpose |
|----------|------|---------|
| Name | Title | Prompt name |
| Prompt | Text | The actual prompt content |
| Category | Select | Writing, Code, Analysis, Research, etc. |
| LLM | Multi-select | Claude, ChatGPT, Gemini, Perplexity, etc. |
| Tags | Multi-select | Custom tags |
| Favorite | Checkbox | Quick filter |
| Use Count | Number | Track how often you use it |
| Last Used | Date | When you last used it |
| Notes | Text | Tips on using this prompt |

### Step 2: Create Useful Views (5 min)

Create these views in your database:

**1. "All Prompts" (Table)**
- Default view
- Sort by Last Used (descending)

**2. "Favorites" (Table)**
- Filter: Favorite = checked
- Sort by Name

**3. "By Category" (Board)**
- Group by: Category
- Good for visual browsing

**4. "Quick Copy" (Gallery)**
- Card preview: Prompt (first 200 chars)
- Good for mobile—see prompt preview without opening

### Step 3: Add Your First Prompts (10 min)

Start with 5-10 of your most-used prompts. Example:

```
Name: Code Review
Category: Code
LLM: Claude, ChatGPT
Tags: development, review
Prompt:
Review this code for:
- Security vulnerabilities
- Performance issues
- Best practices violations
- Readability improvements

Be specific about line numbers and provide fixed code.

Code:
[paste code here]
```

### Step 4: Create Templates for Variables (Optional)

For prompts with variables, use Notion's template feature:

1. In your database, click "New" dropdown → "New template"
2. Create a template like:

```
Name: Client Analysis - [CLIENT NAME]
Category: Analysis
Prompt:
Analyze [CLIENT NAME] for:
1. Market position
2. Competitive advantages
3. Potential risks
4. Growth opportunities

Focus on their [INDUSTRY] segment.
```

When you use the template, replace bracketed placeholders.

### Step 5: Mobile Optimization

1. **Download Notion app** on iPhone
2. **Add to favorites:** Long-press "Prompt Library" → Add to Favorites
3. **Widget:** Add Notion widget to home screen for 1-tap access
4. **Quick access:** Favorites appear at top of mobile app

### Step 6: Work Computer Access

1. Go to notion.so
2. Log in (no install needed)
3. Bookmark your Prompt Library page
4. Done—no extension, no IT approval

---

## Your Daily Workflow

### Adding a New Prompt

**On Mac/Work:**
1. Open Notion (app or web)
2. Go to Prompt Library
3. Click "New"
4. Fill in Name, Prompt, Category
5. Done (auto-saves)

**On iPhone:**
1. Open Notion app
2. Tap Prompt Library (in Favorites)
3. Tap +
4. Fill in fields
5. Done

### Using a Prompt

**On Mac/Work:**
1. Open Prompt Library
2. Search or filter to find prompt
3. Click to open
4. Select prompt text → Cmd+C
5. Paste into Claude/ChatGPT/etc.

**On iPhone:**
1. Open Notion app
2. Open Prompt Library
3. Use Gallery view to see previews
4. Tap prompt to open
5. Long-press prompt text → Copy
6. Switch to AI app → Paste

**Pro tip:** Use the "Quick Copy" Gallery view on mobile—you can see the first ~200 chars without opening each prompt.

---

## Alternative: GitHub Gists Setup

If you prefer Gists (version control, developer workflow), here's how:

### Structure

Create gists with a naming convention:
```
prompt-[category]-[name].md
```

Examples:
```
prompt-code-review.md
prompt-writing-email-professional.md
prompt-analysis-competitor.md
```

### Gist Content Format

```markdown
# Code Review Prompt

**Category:** Code
**LLMs:** Claude, ChatGPT
**Tags:** development, review

---

Review this code for:
- Security vulnerabilities
- Performance issues
- Best practices violations
- Readability improvements

Be specific about line numbers and provide fixed code.

Code:
[paste code here]
```

### Access

- **Desktop:** gist.github.com or GitHub Desktop
- **Mobile:** Browser (not great) or third-party Gist app
- **Work:** gist.github.com (usually not blocked)

### Pros/Cons vs Notion

**Gists pros:**
- Full version history with diffs
- Markdown rendering
- Can clone locally
- API access if you want to build on it later

**Gists cons:**
- No mobile app (browser only)
- No database features (filtering, sorting)
- Copying requires more taps
- Organization is just naming conventions

---

## Hybrid: Notion Now, Build Later

A smart approach:

1. **Now:** Use Notion (20 min setup)
2. **Capture:** Build your prompt library over 2-4 weeks
3. **Learn:** Discover what features you actually need
4. **Later:** If you build PromptVault, export from Notion → import to your app

This way you're not blocked waiting for a custom app, and you validate your needs before building.

---

## Quick Start Checklist

- [ ] Create Notion account (if needed)
- [ ] Create "Prompt Library" page
- [ ] Set up database with properties
- [ ] Create 4 views (All, Favorites, By Category, Quick Copy)
- [ ] Add 5-10 starter prompts
- [ ] Install Notion on iPhone
- [ ] Add Prompt Library to Notion favorites
- [ ] Bookmark notion.so on work computer
- [ ] Use it for 1 week before evaluating

---

## Sample Prompts to Start With

Here are some starter prompts to populate your library:

### 1. Code Review
```
Review this code for security vulnerabilities, performance issues,
and best practices violations. Be specific about line numbers
and provide corrected code.

Language: [LANGUAGE]
Code:
[CODE]
```

### 2. Explain Like I'm 5
```
Explain [CONCEPT] in simple terms that a non-technical person
could understand. Use analogies and avoid jargon.
```

### 3. Email Writer
```
Write a professional email for the following situation:
- Recipient: [WHO]
- Purpose: [WHAT]
- Tone: [formal/friendly/apologetic/etc.]
- Key points to include: [POINTS]

Keep it concise (under 200 words).
```

### 4. Meeting Summary
```
Summarize these meeting notes into:
1. Key decisions made
2. Action items (with owners if mentioned)
3. Open questions
4. Next steps

Notes:
[NOTES]
```

### 5. Debug Helper
```
I'm getting this error. Help me understand what's wrong and how to fix it.

Error message:
[ERROR]

Relevant code:
[CODE]

What I was trying to do:
[CONTEXT]
```

### 6. Content Improver
```
Improve this text for clarity and impact.
Maintain the original meaning and tone.
Explain what you changed and why.

Original:
[TEXT]
```

---

*Setup time: ~20 minutes*
*You can be using this today.*
