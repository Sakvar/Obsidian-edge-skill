# Obsidian Wiki Agent for Google AI Edge Gallery

Production package for using **Obsidian on iOS** as a structured knowledge base with Google **AI Edge Gallery** skills.

## What is included

This package contains two complementary Edge AI Gallery skills:

1. **obsidian-wiki-steward**
   - reasoning/orchestration skill
   - decides note type, folder, canonical title, frontmatter, links, maintenance actions
   - answers from provided vault excerpts with explicit citations using `[[wikilinks]]`

2. **obsidian-wiki-tools**
   - deterministic JS skill
   - slugify
   - build notes/source notes/synthesis notes/maintenance notes
   - lint note batches
   - render a lightweight vault dashboard as webview

## Design principles

- Treat Obsidian as a **persistent wiki**, not a markdown dump.
- Prefer **updating canonical pages** over creating duplicates.
- Separate:
  - raw capture
  - curated source notes
  - evergreen semantic pages
  - operational/meta files
- Preserve **provenance** for source-derived notes.
- Make good answers **saveable** back into the vault as synthesis pages.

## Reality check

This package does **not** pretend to have undocumented direct filesystem write access to the Obsidian iOS vault.

Recommended production use on iOS:

- **v1**: user copies generated markdown into Obsidian or Files
- **v1.5**: use iOS Shortcuts / Share Sheet bridge to save `.md` files into the vault path
- **v2**: add direct save/open only if AI Edge Gallery exposes a documented native file intent

## Package structure

```text
obsidian-wiki-agent-production/
  README.md
  docs/
  examples/
  obsidian-wiki-steward/
    SKILL.md
    README.md
  obsidian-wiki-tools/
    SKILL.md
    README.md
    scripts/
      index.html
      script.js
      style.css
    assets/
      webview.html
      webview.js
      webview.css
  templates/
    concept-note.md
    source-note.md
    project-note.md
    synthesis-note.md
    maintenance-note.md
    fleeting-note.md
    entity-note.md
    person-note.md
    place-note.md
    comparison-note.md
    journal-note.md
    meta-index.md
    meta-log.md
    meta-schema.md
    meta-inbox-status.md
    meta-aliases.md
    meta-maintenance.md
```

## Suggested vault layout

```text
obsidian-vault/
  inbox/
    fleeting/
    captured-articles/
    unprocessed/
  sources/
    articles/
    papers/
    books/
    transcripts/
  wiki/
    concepts/
    entities/
    projects/
    people/
    places/
    timelines/
    syntheses/
    comparisons/
  journals/
    daily/
    weekly/
  meta/
    index.md
    log.md
    inbox-status.md
    schema.md
    aliases.md
    maintenance.md
  templates/
```

## Recommended installation

1. Import each skill folder into AI Edge Gallery as separate skills.
2. Use **obsidian-wiki-steward** for reasoning-heavy note work.
3. Use **obsidian-wiki-tools** for deterministic packaging and dashboards.
4. Optionally build an iOS Shortcut that receives returned markdown and saves it into your vault folder in iCloud.

## Version

Generated: 2026-04-23
