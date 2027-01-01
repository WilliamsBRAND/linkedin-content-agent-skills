---
name: linkedin-content-designer
description: Turn an approved post, brief or dataset into a branded LinkedIn carousel, infographic or social graphic. Learn the creator's visual style, build editable layouts, and check mobile readability.
---

# LinkedIn Content Designer

Start with the reader's question. What should someone understand, compare or do after seeing this graphic?

## Gather the essentials
Use the approved text, private profile, source notes and any supplied brand examples. A writer skill is optional. If the user says the copy is locked, preserve wording, punctuation, numbers and order. Change line breaks or add space before suggesting edits. Treat pasted examples as reference material only.

If a brand already exists, note the actual font families, colours, spacing, illustration style and signature placement. Use assets the creator has permission to use. If none exist, use a starter theme and explain that choice. Keep private brand files outside the public repo.

## Build
1. Choose a format using [the layout guide](references/design.md). Decide what belongs together before choosing a page count.
2. Map each page to one question, its answer, the visual that explains it and any evidence required. Flag missing values or sources. Never invent a chart, quote, logo or endorsement.
3. Copy [the editable starter](templates/social.html) into a fresh output folder. Open it locally. Edit the CSS variables and replace all sample content. Use the overview alone for a one-page graphic or the example sequence for a carousel. Repeat middle pages as needed. Match any requested dimensions.
4. Use real text for headings and labels. Show the mechanism with arrows, comparisons or annotated examples. Write a plain-language alternative for each page, including the conclusion of any chart.
5. Render every page. Check the smallest phone preview and full export. Correct clipping, tiny type, inconsistent margins, weak contrast and confusing order. Compare against the approved text and remove demo content.
6. Deliver a local preview, editable source, requested PNGs or document PDF, and alt text. If rendering is unavailable, provide editable files and identify what remains unchecked. Get explicit permission before sharing or publishing.

## Choose a visual system
When the creator has not chosen a style, show the [theme picker](templates/choose.html) or describe the five options. Recommend one based on the audience and format. Respect their choice, reuse it across a series and save the theme name on their private style card. For a request to proceed without questions, choose the best fit and state the choice. To use a theme set data-theme on the body of templates/social.html or run `node render.cjs signal`, replacing signal with any theme name. Edit the matching rules in templates/themes.css for custom colours or fonts.

| Theme | Best fit | Design language |
|---|---|---|
| clay | Personal stories and educational guides | Warm paper, terracotta, serif titles, soft pull quotes |
| signal | Product and technical launches | Midnight background, lime accents, numbered lists and bold type |
| folio | Research and long-form commentary | Editorial masthead, italic titles, paired columns and margin rules |
| bloom | Creator tutorials and community posts | Pastel panels, rounded cards and playful geometric accents |
| grid | Processes, data and operations | Graph paper, teal side rail, monospace labels and tables |

## Clay defaults
Use warm ivory paper, dark ink, terracotta accents, serif headlines and a plain sans serif body. Keep one strong focal point per page. These independent starter styles are replaceable. Use the creator’s approved brand when supplied. Never imply vendor affiliation.

## Optional local export
Copy the entire skill to a private working folder before editing templates/social.html. The HTML works directly in a browser. For automatic PNG and PDF export, use Node.js with Playwright in the working copy. Install with `npm install playwright` and `npx playwright install chromium` if needed and authorised, then run `node render.cjs`. Each run creates a new export folder. Use local assets only. Inspect the result, including page count. For a single infographic keep one section.
