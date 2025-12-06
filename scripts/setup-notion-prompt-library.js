#!/usr/bin/env node

/**
 * Notion Prompt Library Setup Script
 *
 * Creates a fully configured prompt database in Notion with:
 * - All properties (Category, LLM, Tags, Favorite, etc.)
 * - Pre-configured views
 * - Starter prompts
 *
 * Usage:
 *   1. Create a Notion integration at https://www.notion.so/my-integrations
 *   2. Copy the "Internal Integration Secret"
 *   3. Create a page in Notion where you want the database
 *   4. Share that page with your integration (... menu → Connections → Add your integration)
 *   5. Get the page ID from the URL (notion.so/YOUR-PAGE-ID)
 *   6. Run: NOTION_API_KEY=secret_xxx NOTION_PAGE_ID=xxx node setup-notion-prompt-library.js
 */

const NOTION_API_KEY = process.env.NOTION_API_KEY;
const NOTION_PAGE_ID = process.env.NOTION_PAGE_ID;

if (!NOTION_API_KEY || !NOTION_PAGE_ID) {
  console.error(`
Missing required environment variables.

Usage:
  NOTION_API_KEY=secret_xxx NOTION_PAGE_ID=xxx node setup-notion-prompt-library.js

To get these:
  1. Create integration: https://www.notion.so/my-integrations
  2. Copy the "Internal Integration Secret" → NOTION_API_KEY
  3. Create a page in Notion, share it with your integration
  4. Copy page ID from URL (notion.so/PAGE-ID-HERE) → NOTION_PAGE_ID
`);
  process.exit(1);
}

const NOTION_API_BASE = 'https://api.notion.com/v1';

async function notionRequest(endpoint, method = 'GET', body = null) {
  const options = {
    method,
    headers: {
      'Authorization': `Bearer ${NOTION_API_KEY}`,
      'Notion-Version': '2022-06-28',
      'Content-Type': 'application/json',
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${NOTION_API_BASE}${endpoint}`, options);
  const data = await response.json();

  if (!response.ok) {
    console.error('Notion API Error:', JSON.stringify(data, null, 2));
    throw new Error(`Notion API error: ${data.message || response.statusText}`);
  }

  return data;
}

async function createDatabase() {
  console.log('Creating Prompt Library database...');

  const database = await notionRequest('/databases', 'POST', {
    parent: {
      type: 'page_id',
      page_id: NOTION_PAGE_ID,
    },
    icon: {
      type: 'emoji',
      emoji: '📝',
    },
    title: [
      {
        type: 'text',
        text: { content: 'Prompt Library' },
      },
    ],
    properties: {
      // Name (Title) - required, created automatically as "Name"
      Name: {
        title: {},
      },
      // Prompt content
      Prompt: {
        rich_text: {},
      },
      // Category selector
      Category: {
        select: {
          options: [
            { name: 'Writing', color: 'blue' },
            { name: 'Code', color: 'green' },
            { name: 'Analysis', color: 'purple' },
            { name: 'Research', color: 'orange' },
            { name: 'Email', color: 'yellow' },
            { name: 'Creative', color: 'pink' },
            { name: 'Learning', color: 'red' },
            { name: 'Other', color: 'gray' },
          ],
        },
      },
      // LLM multi-select
      LLM: {
        multi_select: {
          options: [
            { name: 'Claude', color: 'orange' },
            { name: 'ChatGPT', color: 'green' },
            { name: 'Gemini', color: 'blue' },
            { name: 'Perplexity', color: 'purple' },
            { name: 'NotebookLM', color: 'yellow' },
            { name: 'Copilot', color: 'gray' },
            { name: 'Any', color: 'default' },
          ],
        },
      },
      // Tags
      Tags: {
        multi_select: {
          options: [
            { name: 'favorite', color: 'red' },
            { name: 'work', color: 'blue' },
            { name: 'personal', color: 'green' },
            { name: 'template', color: 'purple' },
          ],
        },
      },
      // Favorite checkbox
      Favorite: {
        checkbox: {},
      },
      // Use count
      'Use Count': {
        number: {
          format: 'number',
        },
      },
      // Last used date
      'Last Used': {
        date: {},
      },
      // Notes
      Notes: {
        rich_text: {},
      },
      // Created time (auto)
      Created: {
        created_time: {},
      },
      // Last edited (auto)
      Updated: {
        last_edited_time: {},
      },
    },
  });

  console.log(`✓ Database created: ${database.id}`);
  return database.id;
}

async function addStarterPrompts(databaseId) {
  console.log('Adding starter prompts...');

  const starterPrompts = [
    {
      name: 'Code Review',
      prompt: `Review this code for:
- Security vulnerabilities
- Performance issues
- Best practices violations
- Readability improvements

Be specific about line numbers and provide corrected code.

Language: [LANGUAGE]

Code:
\`\`\`
[PASTE CODE HERE]
\`\`\``,
      category: 'Code',
      llms: ['Claude', 'ChatGPT'],
      tags: ['work', 'template'],
      notes: 'Replace [LANGUAGE] and [PASTE CODE HERE] with your code',
    },
    {
      name: 'Explain Like I\'m 5',
      prompt: `Explain [CONCEPT] in simple terms that a non-technical person could understand.

Use analogies and everyday examples. Avoid jargon.

If there are multiple aspects, break them down one by one.`,
      category: 'Learning',
      llms: ['Any'],
      tags: ['personal'],
      notes: 'Great for understanding complex topics quickly',
    },
    {
      name: 'Professional Email',
      prompt: `Write a professional email for the following situation:

- Recipient: [WHO]
- Purpose: [WHAT]
- Tone: [formal/friendly/apologetic/urgent]
- Key points to include:
  - [POINT 1]
  - [POINT 2]

Keep it concise (under 200 words). Include a clear subject line.`,
      category: 'Email',
      llms: ['Claude', 'ChatGPT'],
      tags: ['work', 'template'],
      notes: 'Customize tone based on recipient relationship',
    },
    {
      name: 'Meeting Summary',
      prompt: `Summarize these meeting notes into:

1. **Key Decisions Made**
2. **Action Items** (with owners if mentioned)
3. **Open Questions**
4. **Next Steps**

Keep each section brief and actionable.

Meeting Notes:
---
[PASTE NOTES HERE]
---`,
      category: 'Analysis',
      llms: ['Claude', 'ChatGPT', 'Gemini'],
      tags: ['work', 'template'],
      notes: 'Works great with raw/messy notes',
    },
    {
      name: 'Debug Helper',
      prompt: `I'm getting this error. Help me understand what's wrong and how to fix it.

**Error message:**
\`\`\`
[PASTE ERROR]
\`\`\`

**Relevant code:**
\`\`\`
[PASTE CODE]
\`\`\`

**What I was trying to do:**
[DESCRIBE GOAL]

**What I've already tried:**
[LIST ATTEMPTS]`,
      category: 'Code',
      llms: ['Claude', 'ChatGPT'],
      tags: ['work', 'template'],
      notes: 'The more context you provide, the better the help',
    },
    {
      name: 'Content Improver',
      prompt: `Improve this text for clarity, flow, and impact.

Requirements:
- Maintain the original meaning and tone
- Fix any grammar or spelling issues
- Make it more concise where possible
- Explain your key changes at the end

Original text:
---
[PASTE TEXT HERE]
---`,
      category: 'Writing',
      llms: ['Claude', 'ChatGPT'],
      tags: ['personal', 'template'],
      notes: 'Good for polishing drafts',
    },
    {
      name: 'Research Summary',
      prompt: `Research and summarize [TOPIC].

Provide:
1. **Overview** (2-3 sentences)
2. **Key Points** (5-7 bullets)
3. **Different Perspectives** (if applicable)
4. **What's Still Uncertain/Debated**
5. **Suggested Next Steps** for deeper understanding

Be balanced and cite limitations of your knowledge.`,
      category: 'Research',
      llms: ['Claude', 'Perplexity', 'Gemini'],
      tags: ['personal'],
      notes: 'Perplexity gives sources, Claude gives depth',
    },
    {
      name: 'Brainstorm Ideas',
      prompt: `Generate 10 creative ideas for [TOPIC/PROBLEM].

For each idea:
- One-line description
- Why it might work
- Potential challenge

Range from practical/obvious to unconventional/wild. I want variety.`,
      category: 'Creative',
      llms: ['Claude', 'ChatGPT'],
      tags: ['personal'],
      notes: 'Push back if ideas are too similar',
    },
  ];

  for (const prompt of starterPrompts) {
    await notionRequest('/pages', 'POST', {
      parent: { database_id: databaseId },
      properties: {
        Name: {
          title: [{ text: { content: prompt.name } }],
        },
        Prompt: {
          rich_text: [{ text: { content: prompt.prompt } }],
        },
        Category: {
          select: { name: prompt.category },
        },
        LLM: {
          multi_select: prompt.llms.map(llm => ({ name: llm })),
        },
        Tags: {
          multi_select: prompt.tags.map(tag => ({ name: tag })),
        },
        Favorite: {
          checkbox: false,
        },
        'Use Count': {
          number: 0,
        },
        Notes: {
          rich_text: [{ text: { content: prompt.notes } }],
        },
      },
    });
    console.log(`  ✓ Added: ${prompt.name}`);
  }

  console.log(`✓ Added ${starterPrompts.length} starter prompts`);
}

async function main() {
  console.log('\n🚀 Setting up Notion Prompt Library\n');

  try {
    // Verify connection
    console.log('Verifying Notion connection...');
    await notionRequest(`/pages/${NOTION_PAGE_ID}`);
    console.log('✓ Connected to Notion\n');

    // Create database
    const databaseId = await createDatabase();

    // Add starter prompts
    await addStarterPrompts(databaseId);

    console.log(`
✅ Setup complete!

Your Prompt Library is ready. Open Notion to see it.

Next steps:
1. Open the database in Notion
2. Create additional views:
   - "Favorites" view: Filter by Favorite = checked
   - "By Category" view: Board grouped by Category
   - "Gallery" view: For quick mobile browsing
3. Add your own prompts!

Database ID: ${databaseId}
`);
  } catch (error) {
    console.error('\n❌ Setup failed:', error.message);
    process.exit(1);
  }
}

main();
