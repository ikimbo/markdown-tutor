const lessons = [
    {
        id: 1,
        title: "Headers - Structure Your Thoughts",
        description: "Headers create hierarchy in your documents. They help both humans and AI understand the structure of your content. Use # for headings - more # means smaller heading.",
        tips: "💡 <strong>LLM Tip:</strong> When prompting AI, use headers to separate different sections like '## Context', '## Task', '## Requirements'. This helps the AI parse your request more accurately.",
        example: "# Main Title\n## Section Title\n### Subsection\n#### Minor Heading",
        exercise: {
            prompt: "Create a document structure about a recipe with: a main title, sections for Ingredients and Instructions, and subsections under Instructions for Prep and Cooking.",
            hint: "Start with # for the recipe name, ## for main sections, and ### for subsections.",
            validation: (input) => {
                const has_h1 = /^# (?!#)/m.test(input);
                const has_h2 = /^## (?!#)/m.test(input);
                const has_h3 = /^### (?!#)/m.test(input);
                const has_ingredients = /ingredients/i.test(input);
                const has_instructions = /instructions/i.test(input);

                if (!has_h1) return { valid: false, message: "Missing main title (use # for H1)" };
                if (!has_h2) return { valid: false, message: "Missing section headers (use ## for H2)" };
                if (!has_h3) return { valid: false, message: "Missing subsection headers (use ### for H3)" };
                if (!has_ingredients || !has_instructions) return { valid: false, message: "Make sure to include Ingredients and Instructions sections" };

                return { valid: true, message: "Perfect! You've created a clear document hierarchy." };
            },
            answer: "# Chocolate Chip Cookies\n\n## Ingredients\n- 2 cups flour\n- 1 cup sugar\n\n## Instructions\n\n### Prep\n- Mix dry ingredients\n\n### Cooking\n- Bake at 350°F for 12 minutes"
        }
    },
    {
        id: 2,
        title: "Emphasis - Bold and Italic",
        description: "Make text stand out using asterisks or underscores. Use *italic* for emphasis and **bold** for strong emphasis. You can also combine them.",
        tips: "💡 <strong>GitHub Tip:</strong> Use bold for important commands or warnings in your README files. Use italic for file names or technical terms.",
        example: "*This is italic*\n**This is bold**\n***This is bold and italic***\n_Also italic_\n__Also bold__",
        exercise: {
            prompt: "Write a sentence about markdown that includes: the word 'markdown' in italic, the phrase 'super easy' in bold, and the word 'powerful' in both bold and italic.",
            hint: "Use *word* for italic, **word** for bold, and ***word*** for both.",
            validation: (input) => {
                const has_italic_markdown = /\*markdown\*/.test(input) || /_markdown_/.test(input);
                const has_bold_easy = /\*\*super easy\*\*/.test(input) || /__super easy__/.test(input);
                const has_both_powerful = /\*\*\*powerful\*\*\*/.test(input) || /___powerful___/.test(input);

                if (!has_italic_markdown) return { valid: false, message: "Make sure 'markdown' is in italic (*markdown*)" };
                if (!has_bold_easy) return { valid: false, message: "Make sure 'super easy' is in bold (**super easy**)" };
                if (!has_both_powerful) return { valid: false, message: "Make sure 'powerful' is both bold AND italic (***powerful***)" };

                return { valid: true, message: "Excellent! You've mastered text emphasis." };
            },
            answer: "Learning *markdown* is **super easy** and ***powerful*** for writing!"
        }
    },
    {
        id: 3,
        title: "Lists - Organize Information",
        description: "Create ordered lists with numbers (1. 2. 3.) or unordered lists with dashes, asterisks, or plus signs (- * +). Indent with spaces or tabs for nested lists.",
        tips: "💡 <strong>LLM Tip:</strong> Use lists to structure your requirements or questions. AI models parse bullet points more clearly than long paragraphs.",
        example: "Unordered:\n- First item\n- Second item\n  - Nested item\n  - Another nested\n\nOrdered:\n1. First step\n2. Second step\n3. Third step",
        exercise: {
            prompt: "Create a shopping list with 3 categories (Dairy, Produce, Snacks). Each category should be numbered, and have at least 2 items as nested bullet points.",
            hint: "Use numbers (1. 2. 3.) for categories, then indent with spaces and use - for items under each category.",
            validation: (input) => {
                const has_numbers = /^\d+\./m.test(input);
                const has_nested = /^[ \t]+-/m.test(input);
                const line_count = input.split('\n').filter(line => /^[ \t]*-/.test(line)).length;

                if (!has_numbers) return { valid: false, message: "Use numbered lists (1. 2. 3.) for categories" };
                if (!has_nested) return { valid: false, message: "Add nested bullet points with - under each category" };
                if (line_count < 6) return { valid: false, message: "Each category needs at least 2 items (6 total items)" };

                return { valid: true, message: "Great job! Your list is well-organized and easy to read." };
            },
            answer: "1. Dairy\n   - Milk\n   - Cheese\n2. Produce\n   - Apples\n   - Carrots\n3. Snacks\n   - Chips\n   - Cookies"
        }
    },
    {
        id: 4,
        title: "Links - Connect Ideas",
        description: "Create clickable links using [text](URL). The text in brackets is what users see, and the URL in parentheses is where they go.",
        tips: "💡 <strong>General Tip:</strong> Keep link text descriptive. Instead of 'click here', use meaningful text like 'view the documentation'.",
        example: "[GitHub](https://github.com)\n[OpenAI](https://openai.com)\n\nYou can also add titles:\n[Google](https://google.com \"Search Engine\")",
        exercise: {
            prompt: "Write a sentence with two links: one to GitHub (https://github.com) and one to Stack Overflow (https://stackoverflow.com). Use descriptive link text.",
            hint: "Format: [descriptive text](URL)",
            validation: (input) => {
                const has_github = /\[.+\]\(https?:\/\/(www\.)?github\.com\)/i.test(input);
                const has_stackoverflow = /\[.+\]\(https?:\/\/(www\.)?stackoverflow\.com\)/i.test(input);
                const not_just_url = !/\[https?:\/\/\]/.test(input);

                if (!has_github) return { valid: false, message: "Add a link to GitHub (https://github.com)" };
                if (!has_stackoverflow) return { valid: false, message: "Add a link to Stack Overflow (https://stackoverflow.com)" };
                if (!not_just_url) return { valid: false, message: "Use descriptive text, not just the URL in brackets" };

                return { valid: true, message: "Perfect! Your links are clear and descriptive." };
            },
            answer: "Check out [GitHub](https://github.com) for code repositories and [Stack Overflow](https://stackoverflow.com) for programming help."
        }
    },
    {
        id: 5,
        title: "Code - Inline and Blocks",
        description: "Use backticks for inline code `like this`, and triple backticks for code blocks. You can specify the language for syntax highlighting.",
        tips: "💡 <strong>LLM Tip:</strong> When sharing code with AI, always use code blocks with the language specified. This helps the AI understand context and provide better suggestions.",
        example: "Inline: Use `console.log()` to print.\n\nBlock:\n```javascript\nfunction greet() {\n  console.log('Hello!');\n}\n```",
        exercise: {
            prompt: "Write a paragraph explaining how to print in Python. Use inline code for the function name, and a code block to show an example with the language specified.",
            hint: "Use single backticks `code` for inline, and triple backticks with language name for blocks: ```python",
            validation: (input) => {
                const has_inline = /`[^`]+`/.test(input);
                const has_block = /```[a-z]*\n[\s\S]*```/.test(input);
                const has_python = /```python/i.test(input);
                const has_print = /print/i.test(input);

                if (!has_inline) return { valid: false, message: "Use inline code with single backticks `like this`" };
                if (!has_block) return { valid: false, message: "Add a code block using triple backticks ```" };
                if (!has_python) return { valid: false, message: "Specify the language: ```python" };
                if (!has_print) return { valid: false, message: "Your example should show how to print in Python" };

                return { valid: true, message: "Excellent! Your code formatting is spot-on." };
            },
            answer: "In Python, use the `print()` function to display output:\n\n```python\nprint('Hello, World!')\n```"
        }
    },
    {
        id: 6,
        title: "Blockquotes - Highlight Important Text",
        description: "Use > to create blockquotes. They're perfect for highlighting important information, quotes, or callouts. You can nest them with >>.",
        tips: "💡 <strong>General Tip:</strong> Use blockquotes in documentation for warnings, notes, or important callouts.",
        example: "> This is a quote\n> It can span multiple lines\n\n> Important note\n>> Nested quote",
        exercise: {
            prompt: "Create a warning message about API rate limits using a blockquote. Include a nested blockquote with a tip about handling rate limit errors.",
            hint: "Use > for the main quote and >> for nested content",
            validation: (input) => {
                const has_quote = /^>/m.test(input);
                const has_nested = /^>>/m.test(input);
                const has_content = input.length > 20;

                if (!has_quote) return { valid: false, message: "Start with > to create a blockquote" };
                if (!has_nested) return { valid: false, message: "Add a nested blockquote with >> for the tip" };
                if (!has_content) return { valid: false, message: "Add more content about rate limits" };

                return { valid: true, message: "Great! Blockquotes make your warnings stand out." };
            },
            answer: "> ⚠️ Warning: This API has a rate limit of 100 requests per hour.\n>> Tip: Implement exponential backoff when you receive a 429 error."
        }
    },
    {
        id: 7,
        title: "Horizontal Rules - Divide Sections",
        description: "Create visual breaks with three or more hyphens (---), asterisks (***), or underscores (___) on a line by themselves.",
        tips: "💡 <strong>General Tip:</strong> Use horizontal rules sparingly to separate major sections, not between every paragraph.",
        example: "Section one content\n\n---\n\nSection two content\n\n***\n\nSection three content",
        exercise: {
            prompt: "Create a document with three sections about learning markdown: Introduction, Benefits, and Getting Started. Separate each section with a horizontal rule.",
            hint: "Use --- on its own line between sections",
            validation: (input) => {
                const hr_count = (input.match(/^(---|___|\*\*\*)$/gm) || []).length;
                const has_intro = /introduction/i.test(input);
                const has_benefits = /benefits/i.test(input);
                const has_started = /getting started/i.test(input);

                if (hr_count < 2) return { valid: false, message: "Add horizontal rules (---) between sections" };
                if (!has_intro || !has_benefits || !has_started) return { valid: false, message: "Include all three sections: Introduction, Benefits, Getting Started" };

                return { valid: true, message: "Perfect! Your sections are clearly divided." };
            },
            answer: "## Introduction\nMarkdown is a simple formatting language.\n\n---\n\n## Benefits\nEasy to learn and widely supported.\n\n---\n\n## Getting Started\nStart practicing today!"
        }
    },
    {
        id: 8,
        title: "Tables - Organize Data",
        description: "Create tables using pipes | and hyphens -. The first row is headers, second row defines alignment, and remaining rows are data.",
        tips: "💡 <strong>GitHub Tip:</strong> Tables are great for README files to display feature comparisons or configuration options.",
        example: "| Header 1 | Header 2 |\n|----------|----------|\n| Cell 1   | Cell 2   |\n| Cell 3   | Cell 4   |\n\nAlignment:\n| Left | Center | Right |\n|:-----|:------:|------:|\n| L    | C      | R     |",
        exercise: {
            prompt: "Create a comparison table of three markdown editors with columns: Name, Platform, and Price. Include at least 3 rows of data.",
            hint: "Use | to separate columns, and a row of |---|---| for the header separator",
            validation: (input) => {
                const has_table = /\|.+\|/.test(input);
                const has_separator = /\|[-:]+\|[-:]+\|[-:]+\|/.test(input);
                const row_count = (input.match(/\|.*\|.*\|.*\|/g) || []).length;

                if (!has_table) return { valid: false, message: "Create a table using pipes |" };
                if (!has_separator) return { valid: false, message: "Add a separator row with |---|---|---|" };
                if (row_count < 4) return { valid: false, message: "Include header + separator + at least 3 data rows" };

                return { valid: true, message: "Excellent! Your table is well-formatted." };
            },
            answer: "| Name | Platform | Price |\n|------|----------|-------|\n| Typora | Desktop | $15 |\n| iA Writer | Desktop/Mobile | $30 |\n| Obsidian | Desktop | Free |"
        }
    },
    {
        id: 9,
        title: "Task Lists - Track Progress",
        description: "Create checkboxes with - [ ] for incomplete tasks and - [x] for completed ones. Perfect for GitHub issues and pull requests.",
        tips: "💡 <strong>GitHub Tip:</strong> Task lists in issues and PRs are interactive on GitHub - you can check them off directly!",
        example: "- [x] Completed task\n- [ ] Pending task\n- [ ] Another pending task",
        exercise: {
            prompt: "Create a project checklist with 5 tasks for building a website. Mark the first 2 as complete and leave the rest incomplete.",
            hint: "Use - [x] for completed and - [ ] for incomplete",
            validation: (input) => {
                const completed = (input.match(/- \[x\]/gi) || []).length;
                const incomplete = (input.match(/- \[ \]/g) || []).length;

                if (completed < 2) return { valid: false, message: "Mark at least 2 tasks as complete with - [x]" };
                if (incomplete < 3) return { valid: false, message: "Have at least 3 incomplete tasks with - [ ]" };

                return { valid: true, message: "Perfect! Your task list is ready to track progress." };
            },
            answer: "- [x] Design mockups\n- [x] Set up project structure\n- [ ] Build homepage\n- [ ] Add contact form\n- [ ] Deploy to production"
        }
    },
    {
        id: 10,
        title: "Escaping Characters - Show Markdown Literally",
        description: "Use backslash \\ to display markdown characters literally instead of formatting them. This is useful when you want to show markdown syntax itself.",
        tips: "💡 <strong>LLM Tip:</strong> When asking AI about markdown syntax, escape characters so the AI sees the literal symbols.",
        example: "To show \\*asterisks\\* without italics\n\nTo show \\# without a heading\n\nTo show \\[links\\] without making them clickable",
        exercise: {
            prompt: "Write a sentence that literally displays: *This is not italic* and **This is not bold** (without the formatting being applied).",
            hint: "Put a backslash \\ before each asterisk: \\* and \\*\\*",
            validation: (input) => {
                const has_escaped_italic = /\\\*[^*]+\\\*/.test(input);
                const has_escaped_bold = /\\\*\\\*[^*]+\\\*\\\*/.test(input);
                const no_actual_italic = !/<em>|<i>/.test(input);

                if (!has_escaped_italic) return { valid: false, message: "Escape the single asterisks with \\*text\\*" };
                if (!has_escaped_bold) return { valid: false, message: "Escape the double asterisks with \\*\\*text\\*\\*" };

                return { valid: true, message: "Great! You can now show markdown syntax literally." };
            },
            answer: "Here's how to format: \\*This is not italic\\* and \\*\\*This is not bold\\*\\*"
        }
    },
    {
        id: 11,
        title: "LLM Prompting - Structure Matters",
        description: "When working with AI, structure your prompts with clear sections. Use headers to separate context, instructions, examples, and expected output format.",
        tips: "💡 <strong>LLM Pro Tip:</strong> Well-structured markdown helps AI understand what's background info vs what's the actual task. This leads to more accurate responses.",
        example: "# Task\nWrite a product description\n\n## Context\n- Target audience: developers\n- Product: API service\n\n## Requirements\n- Keep under 100 words\n- Focus on benefits\n\n## Output Format\nMarkdown with bullet points",
        exercise: {
            prompt: "Create a structured prompt asking an AI to write a blog post. Include sections for: Task (## Task), Context (## Context with 2+ bullet points), and Requirements (## Requirements with 2+ items).",
            hint: "Use ## for section headers and - for bullet points",
            validation: (input) => {
                const has_task = /^##\s+task/im.test(input);
                const has_context = /^##\s+context/im.test(input);
                const has_requirements = /^##\s+requirements/im.test(input);
                const bullet_count = (input.match(/^[\s]*-/gm) || []).length;

                if (!has_task) return { valid: false, message: "Add a ## Task section" };
                if (!has_context) return { valid: false, message: "Add a ## Context section" };
                if (!has_requirements) return { valid: false, message: "Add a ## Requirements section" };
                if (bullet_count < 4) return { valid: false, message: "Add at least 2 bullets in Context and 2 in Requirements" };

                return { valid: true, message: "Excellent! This prompt structure will get great AI responses." };
            },
            answer: "## Task\nWrite a blog post about productivity tips\n\n## Context\n- Target audience: remote workers\n- Tone: friendly and practical\n\n## Requirements\n- 500 words\n- Include actionable examples"
        }
    },
    {
        id: 12,
        title: "LLM Examples - Show Don't Tell",
        description: "When prompting AI, provide examples of your desired output. Use code blocks or blockquotes to clearly separate examples from instructions.",
        tips: "💡 <strong>LLM Pro Tip:</strong> Few-shot learning (giving examples) dramatically improves AI output quality. Format examples clearly with markdown.",
        example: "Convert these to formal tone:\n\n**Example:**\n> Input: \"Hey, can you help?\"\n> Output: \"Hello, I would appreciate your assistance.\"\n\nNow convert:\n> Input: \"This is cool!\"",
        exercise: {
            prompt: "Create a prompt asking AI to write product names. Include 2 example pairs showing input (product description) and output (creative name). Use blockquotes for examples.",
            hint: "Use > for blockquotes, and show Input/Output pairs clearly",
            validation: (input) => {
                const has_quotes = (input.match(/^>/gm) || []).length >= 4;
                const has_input = /input/i.test(input);
                const has_output = /output/i.test(input);
                const has_example = /example/i.test(input);

                if (!has_example) return { valid: false, message: "Label your examples clearly" };
                if (!has_input || !has_output) return { valid: false, message: "Show both Input and Output in your examples" };
                if (!has_quotes) return { valid: false, message: "Use > blockquotes for at least 2 example pairs (4+ quote lines)" };

                return { valid: true, message: "Perfect! Your examples will guide the AI effectively." };
            },
            answer: "Create creative product names:\n\n**Example 1:**\n> Input: Coffee mug that keeps drinks hot\n> Output: ThermoSip Pro\n\n**Example 2:**\n> Input: Running shoes with extra cushioning\n> Output: CloudStride"
        }
    },
    {
        id: 13,
        title: "LLM Constraints - Define Boundaries",
        description: "Use lists to clearly specify what the AI should and shouldn't do. This prevents unwanted behavior and keeps responses focused.",
        tips: "💡 <strong>LLM Pro Tip:</strong> Explicitly state constraints like word count, tone, format, and what to avoid. AI follows clear boundaries better than vague instructions.",
        example: "Write a summary:\n\n**Do:**\n- Keep under 50 words\n- Use bullet points\n- Focus on key facts\n\n**Don't:**\n- Include opinions\n- Use jargon\n- Exceed 3 bullets",
        exercise: {
            prompt: "Write a prompt asking AI to explain quantum computing. Include a 'Do' list with 3+ items and a 'Don't' list with 2+ items to constrain the response.",
            hint: "Use **Do:** and **Don't:** with bullet lists under each",
            validation: (input) => {
                const has_do = /\*\*do[:\*]/i.test(input);
                const has_dont = /\*\*don'?t[:\*]/i.test(input);
                const lines = input.split('\n');
                const do_bullets = lines.filter((line, i) => {
                    const prev = lines.slice(Math.max(0, i - 5), i).join('\n');
                    return /^\s*-/.test(line) && /\*\*do[:\*]/i.test(prev);
                }).length;
                const dont_bullets = lines.filter((line, i) => {
                    const prev = lines.slice(Math.max(0, i - 5), i).join('\n');
                    return /^\s*-/.test(line) && /\*\*don'?t[:\*]/i.test(prev);
                }).length;

                if (!has_do) return { valid: false, message: "Add a **Do:** section" };
                if (!has_dont) return { valid: false, message: "Add a **Don't:** section" };
                if (do_bullets < 3) return { valid: false, message: "Add at least 3 items in the Do list" };
                if (dont_bullets < 2) return { valid: false, message: "Add at least 2 items in the Don't list" };

                return { valid: true, message: "Excellent! Clear constraints lead to better AI outputs." };
            },
            answer: "Explain quantum computing:\n\n**Do:**\n- Use simple analogies\n- Keep under 150 words\n- Focus on practical applications\n\n**Don't:**\n- Use complex equations\n- Assume physics background"
        }
    },
    {
        id: 14,
        title: "GitHub README Best Practices",
        description: "A great README uses markdown to create clear, scannable documentation. Combine headers, badges, code blocks, and lists to make your project shine.",
        tips: "💡 <strong>GitHub Pro Tip:</strong> Start with # Project Name, add a brief description, then use ## for major sections like Installation, Usage, and Contributing.",
        example: "# My Awesome Project\n\nBrief description here.\n\n## Installation\n\n```bash\nnpm install awesome\n```\n\n## Features\n\n- Fast\n- Easy\n- Powerful",
        exercise: {
            prompt: "Create a mini README for a todo app. Include: H1 title, brief description, ## Installation section with a code block, and ## Features section with 3+ bullet points.",
            hint: "Combine what you've learned: #, ##, ```, and -",
            validation: (input) => {
                const has_h1 = /^# /m.test(input);
                const has_h2 = /^## /m.test(input);
                const has_code_block = /```[\s\S]*```/.test(input);
                const has_installation = /installation/i.test(input);
                const has_features = /features/i.test(input);
                const bullet_count = (input.match(/^[\s]*-/gm) || []).length;

                if (!has_h1) return { valid: false, message: "Start with # for the main title" };
                if (!has_h2) return { valid: false, message: "Use ## for Installation and Features sections" };
                if (!has_installation) return { valid: false, message: "Include an ## Installation section" };
                if (!has_code_block) return { valid: false, message: "Add a code block in the Installation section" };
                if (!has_features || bullet_count < 3) return { valid: false, message: "Add ## Features with at least 3 bullet points" };

                return { valid: true, message: "Amazing! Your README looks professional." };
            },
            answer: "# TaskMaster\n\nA simple todo app to boost productivity.\n\n## Installation\n\n```bash\nnpm install taskmaster\n```\n\n## Features\n\n- Create and edit tasks\n- Set priorities\n- Track completion"
        }
    },
    {
        id: 15,
        title: "Master Exercise - Complete Documentation",
        description: "Combine everything you've learned to create comprehensive documentation. This is your final test - use multiple markdown features together effectively.",
        tips: "💡 <strong>Master Tip:</strong> Great documentation uses variety - mix headers, lists, code, tables, and examples. Think about the reader's journey through your content.",
        example: "# API Documentation\n\n## Overview\nBrief intro here.\n\n## Authentication\n\n```javascript\nconst api = require('api');\n```\n\n| Method | Endpoint | Auth |\n|--------|----------|------|\n| GET    | /users   | Yes  |\n\n> **Note:** All requests require API key",
        exercise: {
            prompt: "Create documentation for a weather API. Must include: H1 title, introduction, ## Endpoints section with a table (3 endpoints), ## Example section with a code block, and a blockquote warning about rate limits. Use at least 6 different markdown features.",
            hint: "Combine: #, ##, tables, code blocks, blockquotes, and lists",
            validation: (input) => {
                const has_h1 = /^# /m.test(input);
                const has_h2 = /^## /m.test(input);
                const has_table = /\|.+\|/.test(input) && /\|[-:]+\|/.test(input);
                const has_code_block = /```[\s\S]*```/.test(input);
                const has_blockquote = /^>/m.test(input);
                const has_endpoints = /endpoints/i.test(input);
                const has_example = /example/i.test(input);

                const features = [has_h1, has_h2, has_table, has_code_block, has_blockquote].filter(Boolean).length;

                if (!has_h1) return { valid: false, message: "Start with # for the main title" };
                if (!has_h2) return { valid: false, message: "Use ## for Endpoints and Example sections" };
                if (!has_endpoints) return { valid: false, message: "Include an ## Endpoints section with a table" };
                if (!has_table) return { valid: false, message: "Add a table showing the endpoints" };
                if (!has_example) return { valid: false, message: "Include an ## Example section with code" };
                if (!has_code_block) return { valid: false, message: "Show a code example" };
                if (!has_blockquote) return { valid: false, message: "Add a blockquote warning about rate limits" };
                if (features < 5) return { valid: false, message: "Use at least 6 different markdown features" };

                return { valid: true, message: "🎉 Congratulations! You've mastered markdown! You can now write documentation, structure LLM prompts, and create professional README files with confidence. Keep practicing daily!" };
            },
            answer: "# Weather API\n\nGet real-time weather data for any location.\n\n## Endpoints\n\n| Method | Endpoint | Description |\n|--------|----------|-------------|\n| GET | /current | Current weather |\n| GET | /forecast | 7-day forecast |\n| GET | /history | Historical data |\n\n## Example\n\n```javascript\nfetch('/current?city=London')\n  .then(res => res.json())\n```\n\n> ⚠️ Rate limit: 100 requests/hour"
        }
    }
];
