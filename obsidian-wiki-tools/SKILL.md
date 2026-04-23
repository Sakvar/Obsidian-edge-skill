---
name: obsidian-wiki-tools
description: Deterministic tools for Obsidian markdown packaging, frontmatter generation, slug creation, note export, and simple vault dashboards.
---

# obsidian-wiki-tools

Use this skill when the task is mostly deterministic formatting or packaging for an Obsidian vault.

## Use cases
- generate a safe markdown filename
- build YAML frontmatter
- normalize note metadata
- package a note as structured JSON
- build a simple vault dashboard
- create a note bundle from article text and metadata
- build a maintenance note
- lint notes for duplicate titles and orphan candidates

## Instructions
Call the `run_js` tool with the following exact parameters:
- script name: `index.html`
- data: a JSON string with these fields:
  - action: string
  - payload: object

Supported actions:
- `slugify`
- `build_note`
- `build_source_note`
- `build_synthesis_note`
- `build_maintenance_note`
- `lint_notes`
- `build_dashboard`

## Action schemas

### action = `slugify`
```json
{
  "action": "slugify",
  "payload": {
    "title": "Obsidian as IDE for thinking"
  }
}
```

### action = `build_note`
```json
{
  "action": "build_note",
  "payload": {
    "title": "Local-First Knowledge Bases",
    "type": "concept",
    "status": "draft",
    "tags": ["knowledge-base", "local-first"],
    "aliases": [],
    "related": ["[[Obsidian]]", "[[Local-first software]]"],
    "body": "## One-line definition\n\n..."
  }
}
```

### action = `build_source_note`
```json
{
  "action": "build_source_note",
  "payload": {
    "title": "Original article title",
    "sourceType": "article",
    "url": "https://example.com/article",
    "author": "Author Name",
    "published": "2026-04-22",
    "summary": "Short article summary",
    "keyClaims": ["Claim 1", "Claim 2"],
    "evidence": ["Example 1", "Example 2"],
    "openQuestions": ["Question 1"],
    "related": ["[[Relevant Concept]]"],
    "excerpt": "Optional source excerpt"
  }
}
```

### action = `build_synthesis_note`
```json
{
  "action": "build_synthesis_note",
  "payload": {
    "title": "Why local-first matters",
    "shortAnswer": "It improves ownership and resilience.",
    "supportingNotes": ["[[Obsidian]]", "[[Local-first software]]"],
    "contradictions": ["Offline sync can create conflict-resolution costs."],
    "missing": ["Need empirical adoption examples."]
  }
}
```

### action = `build_maintenance_note`
```json
{
  "action": "build_maintenance_note",
  "payload": {
    "title": "Vault maintenance 2026-04-22",
    "issues": [
      "3 orphan pages",
      "2 duplicate concept candidates"
    ],
    "actions": [
      "Merge [[RAG]] and [[Retrieval Augmented Generation]]",
      "Link [[Vector database benchmarking]] to [[RAG]]"
    ],
    "logEntry": "2026-04-22 | lint | duplicates=2 | orphans=3"
  }
}
```

### action = `lint_notes`
```json
{
  "action": "lint_notes",
  "payload": {
    "notes": [
      {"title": "RAG", "content": "# RAG\nSee [[Vector DB]]"},
      {"title": "Retrieval Augmented Generation", "content": "# Retrieval Augmented Generation"}
    ]
  }
}
```

### action = `build_dashboard`
```json
{
  "action": "build_dashboard",
  "payload": {
    "stats": {
      "inbox": 12,
      "sources": 20,
      "concepts": 48,
      "orphans": 7,
      "stale": 5
    },
    "topTags": [
      {"tag": "ai", "count": 14},
      {"tag": "obsidian", "count": 9}
    ]
  }
}
```

## Output expectations
Return JSON only.
Do not add prose around the result.
If an action is invalid, return:
```json
{"error":"Unsupported action: ..."}
```
