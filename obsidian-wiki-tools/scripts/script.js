const OUTPUT = document.getElementById('output');

function isoDate() {
  return new Date().toISOString().slice(0, 10);
}

function makeId(title = '') {
  const seed = `${isoDate()}|${title}|${Math.random()}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = ((hash << 5) - hash) + seed.charCodeAt(i);
    hash |= 0;
  }
  const tail = Math.abs(hash).toString(36).slice(0, 6).padEnd(6, '0');
  return `${isoDate()}-${tail}`;
}

function slugify(title) {
  return String(title || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-') || 'untitled';
}

function yamlEscape(value) {
  return JSON.stringify(String(value ?? ''));
}

function yamlInlineArray(values = []) {
  return `[${values.map(v => yamlEscape(v)).join(', ')}]`;
}

function yamlBlockArray(key, values = []) {
  if (!values.length) return `${key}: []`;
  return `${key}:\n${values.map(v => `  - ${yamlEscape(v)}`).join('\n')}`;
}

function buildFrontmatter({
  title='Untitled',
  type='concept',
  status='draft',
  tags=[],
  aliases=[],
  related=[],
  source_type='',
  url='',
  author='',
  published='',
  source_count=null,
  confidence=''
} = {}) {
  const lines = [
    '---',
    `id: ${makeId(title)}`,
    `created: ${isoDate()}`,
    `updated: ${isoDate()}`,
    `type: ${type}`,
    `status: ${status}`,
    `tags: ${yamlInlineArray(tags)}`,
    `aliases: ${yamlInlineArray(aliases)}`,
    yamlBlockArray('related', related)
  ];

  if (source_type) lines.push(`source_type: ${source_type}`);
  if (url) lines.push(`url: ${yamlEscape(url)}`);
  if (author) lines.push(`author: ${yamlEscape(author)}`);
  if (published) lines.push(`published: ${yamlEscape(published)}`);
  if (source_count !== null && source_count !== undefined) lines.push(`source_count: ${source_count}`);
  if (confidence) lines.push(`confidence: ${confidence}`);

  lines.push('---');
  return lines.join('\n');
}

function choosePath(type) {
  switch (type) {
    case 'fleeting': return 'inbox/fleeting/';
    case 'source': return 'sources/articles/';
    case 'concept': return 'wiki/concepts/';
    case 'entity': return 'wiki/entities/';
    case 'person': return 'wiki/people/';
    case 'place': return 'wiki/places/';
    case 'project': return 'wiki/projects/';
    case 'comparison': return 'wiki/comparisons/';
    case 'synthesis': return 'wiki/syntheses/';
    case 'journal': return 'journals/daily/';
    case 'maintenance': return 'meta/';
    case 'index': return 'meta/';
    default: return 'inbox/unprocessed/';
  }
}

function bullets(items = [], fallback='- ') {
  return items.length ? items.map(x => `- ${x}`).join('\n') : fallback;
}

function links(items = []) {
  return items.length ? items.map(x => `- ${x}`).join('\n') : '- ';
}

function buildNote(payload = {}) {
  const title = (payload.title || 'Untitled').trim();
  const type = payload.type || 'concept';
  const status = payload.status || 'draft';
  const tags = payload.tags || [];
  const aliases = payload.aliases || [];
  const related = payload.related || [];
  const body = payload.body || '';

  const fm = buildFrontmatter({ title, type, status, tags, aliases, related });
  const markdown = [
    fm,
    '',
    `# ${title}`,
    '',
    body.trim() || '## Notes\n'
  ].join('\n');

  return {
    fileName: `${slugify(title)}.md`,
    path: choosePath(type),
    title,
    markdown
  };
}

function buildSourceNote(payload = {}) {
  const title = (payload.title || 'Untitled Source').trim();
  const sourceType = payload.sourceType || 'article';
  const related = payload.related || [];
  const fm = buildFrontmatter({
    title,
    type: 'source',
    status: 'curated',
    tags: ['source', sourceType],
    aliases: [],
    related,
    source_type: sourceType,
    url: payload.url || '',
    author: payload.author || '',
    published: payload.published || '',
    confidence: payload.confidence || ''
  });

  const markdown = [
    fm,
    '',
    `# ${title}`,
    '',
    '## Summary',
    payload.summary || '',
    '',
    '## Key claims',
    bullets(payload.keyClaims || []),
    '',
    '## Evidence / examples',
    bullets(payload.evidence || []),
    '',
    '## Open questions',
    bullets(payload.openQuestions || []),
    '',
    '## Links into wiki',
    links(related),
    '',
    '## Source excerpt',
    payload.excerpt || ''
  ].join('\n');

  return {
    fileName: `${slugify(title)}.md`,
    path: choosePath('source'),
    title,
    markdown
  };
}

function buildSynthesisNote(payload = {}) {
  const title = (payload.title || 'Untitled Synthesis').trim();
  const supportingNotes = payload.supportingNotes || [];
  const fm = buildFrontmatter({
    title,
    type: 'synthesis',
    status: 'draft',
    tags: ['synthesis'],
    aliases: [],
    related: supportingNotes,
    source_count: supportingNotes.length
  });

  const markdown = [
    fm,
    '',
    `# ${title}`,
    '',
    '## Short answer',
    payload.shortAnswer || '',
    '',
    '## Supporting notes',
    links(supportingNotes),
    '',
    '## Contradictions / caveats',
    bullets(payload.contradictions || []),
    '',
    '## What is still missing',
    bullets(payload.missing || [])
  ].join('\n');

  return {
    fileName: `${slugify(title)}.md`,
    path: choosePath('synthesis'),
    title,
    markdown
  };
}

function buildMaintenanceNote(payload = {}) {
  const title = (payload.title || `Vault maintenance ${isoDate()}`).trim();
  const fm = buildFrontmatter({
    title,
    type: 'maintenance',
    status: 'draft',
    tags: ['maintenance', 'vault-health'],
    aliases: [],
    related: []
  });

  const markdown = [
    fm,
    '',
    `# ${title}`,
    '',
    '## Biggest issues',
    bullets(payload.issues || []),
    '',
    '## Exact actions',
    bullets(payload.actions || []),
    '',
    '## Log entry',
    payload.logEntry || `${isoDate()} | maintenance | review`
  ].join('\n');

  return {
    fileName: `${slugify(title)}.md`,
    path: choosePath('maintenance'),
    title,
    markdown
  };
}

function extractWikilinks(content = '') {
  const matches = content.match(/\[\[[^\]]+\]\]/g);
  return matches ? matches : [];
}

function normalizeTitle(title='') {
  return title.trim().toLowerCase();
}

function similarity(a, b) {
  const x = normalizeTitle(a);
  const y = normalizeTitle(b);
  if (!x || !y) return 0;
  if (x === y) return 1;
  if (x.includes(y) || y.includes(x)) return 0.85;

  const sx = new Set(x.split(/[^a-z0-9]+/).filter(Boolean));
  const sy = new Set(y.split(/[^a-z0-9]+/).filter(Boolean));
  const inter = [...sx].filter(v => sy.has(v)).length;
  const union = new Set([...sx, ...sy]).size || 1;
  return inter / union;
}

function lintNotes(payload = {}) {
  const notes = Array.isArray(payload.notes) ? payload.notes : [];
  const titleMap = new Map();
  const duplicateTitles = [];
  const orphanCandidates = [];
  const duplicateCandidates = [];
  const conceptsWithoutLinks = [];

  notes.forEach((note, idx) => {
    const title = (note.title || 'Untitled').trim();
    const content = note.content || '';
    const norm = normalizeTitle(title);
    if (titleMap.has(norm)) duplicateTitles.push(title);
    titleMap.set(norm, idx);

    const links = extractWikilinks(content);
    if (!links.length) orphanCandidates.push(title);

    const headingCount = (content.match(/^## /gm) || []).length;
    if (headingCount < 1 && content.length > 120) conceptsWithoutLinks.push(title);
  });

  for (let i = 0; i < notes.length; i += 1) {
    for (let j = i + 1; j < notes.length; j += 1) {
      const a = notes[i]?.title || '';
      const b = notes[j]?.title || '';
      const score = similarity(a, b);
      if (score >= 0.7 && normalizeTitle(a) !== normalizeTitle(b)) {
        duplicateCandidates.push({ a, b, score: Number(score.toFixed(2)) });
      }
    }
  }

  const maintenanceLogEntry = `${isoDate()} | lint | duplicates=${duplicateTitles.length} | duplicate_candidates=${duplicateCandidates.length} | orphan_candidates=${orphanCandidates.length}`;

  return {
    duplicateTitles,
    duplicateCandidates,
    orphanCandidates,
    conceptsWithoutLinks,
    maintenanceLogEntry
  };
}

function buildDashboard(payload = {}) {
  const stats = payload.stats || {};
  const topTags = payload.topTags || [];
  const query = new URLSearchParams({
    stats: JSON.stringify(stats),
    tags: JSON.stringify(topTags)
  }).toString();

  return {
    result: 'Vault dashboard prepared.',
    webview: {
      url: `webview.html?${query}`,
      aspectRatio: 1.35
    }
  };
}

function render(result) {
  OUTPUT.textContent = JSON.stringify(result, null, 2);
  return JSON.stringify(result);
}

window.ai_edge_gallery_get_result = async (data) => {
  try {
    const req = JSON.parse(data);
    const action = req.action;
    const payload = req.payload || {};

    switch (action) {
      case 'slugify':
        return render({ slug: slugify(payload.title || '') });
      case 'build_note':
        return render(buildNote(payload));
      case 'build_source_note':
        return render(buildSourceNote(payload));
      case 'build_synthesis_note':
        return render(buildSynthesisNote(payload));
      case 'build_maintenance_note':
        return render(buildMaintenanceNote(payload));
      case 'lint_notes':
        return render(lintNotes(payload));
      case 'build_dashboard':
        return render(buildDashboard(payload));
      default:
        return render({ error: `Unsupported action: ${action}` });
    }
  } catch (err) {
    return render({ error: err?.message || String(err) });
  }
};
