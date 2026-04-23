# iOS Integration Strategy

## Practical production path

### v1
- User sends text/article to AI Edge Gallery
- Skill returns:
  - path
  - filename
  - full markdown
- User pastes into Obsidian manually

### v1.5
Use iOS Shortcuts:
1. Receive returned markdown from AI Edge Gallery
2. Save text as `.md`
3. Move file into the Obsidian vault folder in iCloud Drive
4. Optionally open Obsidian using a URL scheme

### v2
Only add direct save/open if AI Edge Gallery exposes a documented native file intent.

## Why this matters
Do not build the architecture around undocumented direct vault write access. That is fragile and likely to break.
