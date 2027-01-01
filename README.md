# LinkedIn Content Agent Skills

By Tomide Williams. Three reusable skills to research and write LinkedIn content in your own voice.

## Getting started
Clone this repository. Copy the folders under skills/ into .claude/skills/ for Claude Code or .agents/skills/ for Codex where supported. For other assistants, provide SKILL.md and its references manually. No API keys are included; browsing and file access depend on your assistant.

1. Copy [profile template](templates/profile.md) into a private workspace.
2. Ask your assistant to interview you using that questionnaire, one section at a time.
3. Provide 5–10 posts you wrote, examples you dislike, your calendar and any analytics you can share.
4. Run the [researcher](skills/linkedin-content-researcher/SKILL.md), then run the [strategist](skills/linkedin-content-strategist/SKILL.md) to build and approve a calendar, then run the [writer](skills/linkedin-content-writer/SKILL.md).
5. Review the final draft before publishing.

## What is included
- [Content strategist](skills/linkedin-content-strategist/SKILL.md)
- [Strategy and planning methodology](skills/linkedin-content-strategist/references/planning.md)
- [Monthly calendar template](templates/calendar.md)
- [Research methodology](skills/linkedin-content-researcher/references/research.md)
- [Writing frameworks](skills/linkedin-content-writer/references/writing.md)
- [Onboarding questionnaire](templates/profile.md)
- [Briefs, calendar and evaluation templates](templates/workflow.md)
- [Worked example](examples/example.md)

## Try these prompts
- Turn approved research into a balanced 30-day LinkedIn calendar with formats, dates and dependencies.
- Interview me and build my LinkedIn content profile.
- Find ten relevant content ideas from the last 30 days, with source links.
- Analyze these posts and explain what made them interesting without copying them.
- Turn brief R-001 into a post in my voice.
- Edit only the hook; preserve everything else.
- Review my monthly analytics and propose three experiments.

## Privacy and limitations
Keep personal profiles, analytics and confidential materials outside this public repo. Never invent facts, experiences, engagement numbers or sources. Do not bypass platform restrictions. These are instruction-based skills, not hosted agents; they do not automatically publish or engage. Human approval is required before publication.
