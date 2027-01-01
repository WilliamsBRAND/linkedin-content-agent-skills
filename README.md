# LinkedIn Content Agent Skills

By Tomide Williams. Five complementary AI agent skills for researching, planning, writing, designing and building resources for LinkedIn content in your own voice.

## Meet your AI content team

| Agent | Responsibilities |
|---|---|
| [Content Researcher](skills/linkedin-content-researcher/SKILL.md) | Spots trends, studies successful posts, verifies sources and discovers fresh ideas. |
| [Content Strategist](skills/linkedin-content-strategist/SKILL.md) | Groups ideas by theme, selects formats and builds the publishing calendar. |
| [Content Writer](skills/linkedin-content-writer/SKILL.md) | Learns your voice, writes posts and refines hooks. |
| [Content Designer](skills/linkedin-content-designer/SKILL.md) | Uses your design system, fonts and colours to create carousels, infographics and supporting visuals. |
| [Resource Builder](skills/linkedin-resource-builder/SKILL.md) | Builds useful guides, ebooks, templates, spreadsheets and resource kits to accompany your content. |

Copy the complete skill folders, including templates and references. Open [the theme picker](skills/linkedin-content-designer/templates/choose.html) locally to compare Clay, Signal, Folio, Bloom and Grid. Both skills include an optional local PNG and PDF exporter.

## Choose a workbook

The [Resource Builder](skills/linkedin-resource-builder/SKILL.md) includes two editable A4 workbooks. Each pairs a worked example with a blank worksheet. Download the whole skill folder and open the HTML locally. GitHub displays the source code.

| Style | Best for | Files |
|---|---|---|
| Fieldwork | Practical exercises, project handoffs and checklists | [Preview](skills/linkedin-resource-builder/fieldwork.png) · [Template](skills/linkedin-resource-builder/templates/fieldwork.html) · [Styles](skills/linkedin-resource-builder/templates/fieldwork.css) |
| Clay | Reading guides and reflective exercises | [Template](skills/linkedin-resource-builder/templates/workbook.html) |

![Fieldwork example and blank worksheet](skills/linkedin-resource-builder/fieldwork.png)

Keep Fieldwork’s HTML and CSS together. In the skill folder, run `node render.cjs fieldwork` for Fieldwork or `node render.cjs` for Clay after following the [export setup](skills/linkedin-resource-builder/SKILL.md#optional-local-export). To save answers typed in the browser, use Print → Save as PDF before closing.

## How the team works

Research → Strategy → Writing → Design and resource production → Human review → Publication → Performance review.

Not every post needs a visual or downloadable resource. The strategist identifies what is needed; the designer and resource builder work from approved briefs. Confirm resources are complete and accessible before announcing them.

## Getting started
Clone this repository. Copy the folders under skills/ into .claude/skills/ for Claude Code or .agents/skills/ for Codex where supported. For other assistants, provide SKILL.md and its references manually. No API keys are included; browsing and file access depend on your assistant.

1. Copy [profile template](templates/profile.md) into a private workspace.
2. Ask your assistant to interview you using that questionnaire, one section at a time.
3. Provide 5–10 posts you wrote, examples you dislike, your calendar and any analytics you can share.
4. Run the [researcher](skills/linkedin-content-researcher/SKILL.md), then run the [strategist](skills/linkedin-content-strategist/SKILL.md) to build and approve a calendar, then run the [writer](skills/linkedin-content-writer/SKILL.md).
5. For visual posts, give the approved copy and brand guidelines to the designer. For resource-led posts, give the resource builder a clear scope, format and acceptance criteria.
6. Review the copy, visuals, resource quality and access links before publishing.

## What is included
- [Content strategist](skills/linkedin-content-strategist/SKILL.md)
- [Strategy and planning methodology](skills/linkedin-content-strategist/references/planning.md)
- [Monthly calendar template](templates/calendar.md)
- [Research methodology](skills/linkedin-content-researcher/references/research.md)
- [Writing frameworks](skills/linkedin-content-writer/references/writing.md)
- [Onboarding questionnaire](templates/profile.md)
- [Briefs, calendar and evaluation templates](templates/workflow.md)
- [Worked example](examples/example.md)

## Additional onboarding for design and resources
- What are your brand colours, fonts, logo, design references and preferred visual formats?
- Which design tools and export formats do you use? What accessibility and readability standards apply?
- What kinds of resources do you share, who are they for, and where should they be hosted?
- What templates, examples, source requirements, branding and quality checks should resource creation follow?

## Try these prompts
- Show me the five design themes, then turn this brief into a three-page carousel using Folio.
- Use Fieldwork to create a printable workbook with one completed example and a blank worksheet.
- Turn this approved post into a carousel using my brand guidelines.
- Build a practical downloadable checklist from this approved content brief.
- Turn approved research into a balanced 30-day LinkedIn calendar with formats, dates and dependencies.
- Interview me and build my LinkedIn content profile.
- Find ten relevant content ideas from the last 30 days, with source links.
- Analyze these posts and explain what made them interesting without copying them.
- Turn brief R-001 into a post in my voice.
- Edit only the hook; preserve everything else.
- Review my monthly analytics and propose three experiments.

## Privacy and limitations
Keep personal profiles, analytics and confidential materials outside this public repo. Never invent facts, experiences, engagement numbers or sources. Do not bypass platform restrictions. These are instruction-based skills, not hosted agents; they do not automatically publish or engage. Human approval is required before publication.
