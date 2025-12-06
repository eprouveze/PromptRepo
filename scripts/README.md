# Notion Prompt Library Setup

One-command setup for your Notion prompt database.

## Prerequisites

- Node.js 18+ (uses native fetch)
- A Notion account

## Setup Steps

### 1. Create a Notion Integration

1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Click "New integration"
3. Name it "Prompt Library Setup"
4. Select your workspace
5. Click "Submit"
6. Copy the "Internal Integration Secret" (starts with `secret_`)

### 2. Create a Parent Page in Notion

1. In Notion, create a new page where you want your Prompt Library
2. Name it anything (e.g., "AI Tools" or just use an existing page)
3. Click the `...` menu in the top right
4. Click "Connections" → "Add connections"
5. Select your "Prompt Library Setup" integration

### 3. Get the Page ID

From the page URL:
```
https://www.notion.so/My-Page-abc123def456...
                       ^^^^^^^^^^^^^^^^
                       This is your PAGE_ID
```

Or if it has a custom domain:
```
https://notion.so/yourworkspace/abc123def456...
                                ^^^^^^^^^^^^^^^^
                                This is your PAGE_ID
```

### 4. Run the Script

```bash
cd scripts

NOTION_API_KEY=secret_xxx NOTION_PAGE_ID=abc123def456 node setup-notion-prompt-library.js
```

## What It Creates

**Database with properties:**
- Name (title)
- Prompt (text)
- Category (select: Writing, Code, Analysis, Research, Email, Creative, Learning, Other)
- LLM (multi-select: Claude, ChatGPT, Gemini, Perplexity, NotebookLM, Copilot, Any)
- Tags (multi-select)
- Favorite (checkbox)
- Use Count (number)
- Last Used (date)
- Notes (text)
- Created (auto timestamp)
- Updated (auto timestamp)

**8 starter prompts:**
1. Code Review
2. Explain Like I'm 5
3. Professional Email
4. Meeting Summary
5. Debug Helper
6. Content Improver
7. Research Summary
8. Brainstorm Ideas

## After Setup

In Notion, create these views for better organization:

1. **Favorites** - Filter: Favorite = checked
2. **By Category** - Board view grouped by Category
3. **Gallery** - Gallery view for quick mobile browsing

## Troubleshooting

**"Could not find page"**
- Make sure you shared the page with your integration
- Check the page ID is correct (no extra characters)

**"Invalid API key"**
- Copy the full secret including `secret_` prefix
- Make sure there are no spaces

**"Rate limited"**
- Wait a minute and try again
- Notion allows 3 requests/second
