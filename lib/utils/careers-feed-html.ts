// lib/utils/careers-feed-html.ts
//
// The HTML of a job description in the Indeed feed. Feed only: the job page and
// Google's JobPosting markup keep their own text.
//
// Indeed's feed review (mail of 2027-01-02) refused the "HTML formatting" of
// the descriptions. 330 of 369 jobs were one plain line from MyJKKN with no tag
// at all, and the others carried <u>, <ol>, empty paragraphs and <p> inside
// <li>. The guide (docs.indeed.com/job-sync-xml/xml-feed, "Formatting
// guidelines") names b, h1-h6, br, p, ul, li, strong, em and simple tables.
//
// Only tags are added or removed here. The words stay exactly HR's, in order.

const BLOCK = new Set(['p', 'ul', 'ol', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'table'])
const TABLE = new Set(['table', 'thead', 'tbody', 'tr', 'th', 'td'])
const INLINE = new Set(['strong', 'b', 'em'])
const SAME: Record<string, string> = { ol: 'ul', i: 'em' }

// Section names HR uses, HR's own misspellings included. Longest first, so
// "Job Description" is never cut into "Job" + "Description".
const SECTION_NAMES = [
  'About the Dental College and Hospital', 'About Dental College and Hospital', 'About JKKN Educational Institutions?',
  'About the Organi[sz]ation', 'About the ?Institution', 'About the ?Institute', 'About the ?College', 'About the ?School',
  'Other desirable qualities', 'Other relevant Fields', 'Preferred Qualifications?', 'Required Qualifications?',
  'Key Responsibilities', 'Roles and Responsibilities', 'Eligib?le Fields?', 'Eligibility Fields?', 'Job Description',
  'Accountabilities', 'Responsibilities', 'Qualifications?', 'Requirements', 'Description', 'Purpose', 'Roles', 'Note',
]
const SECTION = new RegExp(`(?<![A-Za-z&-] ?(?:and|of|the|&) )(?<![A-Za-z])(${SECTION_NAMES.join('|')})\\s?:`, 'gi')
const LIST_SECTION = /responsib|qualif|accountab|requirements|desirable/i
// "B.E." / "Ph.D." / "Dr." end in a full stop but do not end a sentence; neither does a
// list number standing alone ("2.").
const ABBREVIATION = /(?:^|[\s(,/])(?:(?:[A-Z][A-Za-z]{0,2}\.)+|e\.g\.|i\.e\.)$|^\d{1,2}\.$/

function sentences(text: string): string[] {
  const out: string[] = []
  for (const part of text.split(/(?<=[.!?])\s+(?=[A-Z]|\d{1,2}\. [A-Z])/)) {
    if (out.length && ABBREVIATION.test(out[out.length - 1])) out[out.length - 1] += ` ${part}`
    else out.push(part)
  }
  return out.map(s => s.trim()).filter(Boolean)
}

/** Plain words as paragraphs; a very long run is broken every three sentences. */
function paragraphs(text: string): string {
  const all = sentences(text)
  if (text.length <= 600) return all.length ? `<p>${all.join(' ')}</p>` : ''
  let out = ''
  for (let i = 0; i < all.length; i += 3) out += `<p>${all.slice(i, i + 3).join(' ')}</p>`
  return out
}

function sectionBody(name: string, text: string): string {
  const all = sentences(text)
  return LIST_SECTION.test(name) && all.length > 1
    ? `<ul>${all.map(s => `<li>${s}</li>`).join('')}</ul>`
    : paragraphs(text)
}

/** One block of plain text: its section names become bold lines, the rest paragraphs and lists. */
function plainBlock(text: string): string {
  const heads = [...text.matchAll(SECTION)].filter(m => /^[A-Z]/.test(m[1]))
  if (!heads.length) return paragraphs(text)
  let out = paragraphs(text.slice(0, heads[0].index).trim())
  heads.forEach((m, i) => {
    const body = text.slice(m.index! + m[0].length, heads[i + 1]?.index ?? text.length).trim()
    out += `<p><strong>${m[0]}</strong></p>${sectionBody(m[1], body)}`
  })
  return out
}

/** Plain text, or the markdown two jobs were pasted with. */
function plainToHtml(value: string): string {
  const lines = value.replace(/<(?=[a-z/!?])/gi, '< ').split(/\n+/).map(l => l.trim()).filter(Boolean)
  let out = ''
  for (const line of lines) {
    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(line)) continue
    const bullet = /^(?:[-*•●▪]|\d+[.)](?=\s+\*\*))\s+(.*)$/.exec(line)
    const heading = /^#{1,6}\s+(.*)$/.exec(line)
    const bold = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    if (heading) out += `<p><strong>${heading[1].replace(/\*\*/g, '')}</strong></p>`
    else if (bullet && /^[-*•●▪]/.test(line)) out += `<ul><li>${bold(bullet[1])}</li></ul>`
    else if (line.includes('**')) out += `<p>${bold(line)}</p>`
    else out += plainBlock(line)
  }
  return out.replace(/<\/ul><ul>/g, '')
}

/** HR's editor HTML, cut down to the tags Indeed lists, every tag closed and in a legal place. */
function tidyHtml(value: string): string {
  let out = ''
  let loose = '' // text and inline tags that stand outside every block
  const open: string[] = []
  const flush = () => {
    if (loose.trim()) out += /<[a-z]/i.test(loose) ? `<p>${loose.trim()}</p>` : plainToHtml(loose)
    loose = ''
  }
  const inBlock = () => open.some(t => !INLINE.has(t))
  const put = (s: string) => { if (inBlock()) out += s; else loose += s }
  const close = (tag: string) => {
    while (open.includes(tag)) {
      const t = open.pop()!
      if (INLINE.has(t) && !inBlock()) loose += `</${t}>`
      else out += `</${t}>`
      if (t === tag) break
    }
  }

  for (const [token] of value.matchAll(/<\/?[a-z][a-z0-9]*\b[^>]*>|[^<]+|</gi)) {
    const m = /^<(\/?)([a-z][a-z0-9]*)/i.exec(token)
    if (!m) { put(token); continue }
    const closing = m[1] === '/'
    const tag = SAME[m[2].toLowerCase()] ?? m[2].toLowerCase()
    if (tag === 'br') { put('<br>'); continue }
    if (tag !== 'li' && !BLOCK.has(tag) && !TABLE.has(tag) && !INLINE.has(tag)) continue
    // A paragraph inside a list item or a cell: only the break between two is kept.
    if (tag === 'p' && open.some(t => t === 'li' || t === 'td' || t === 'th')) {
      if (!closing && !/<(?:li|td|th|br)>$|<\/ul>$/.test(out)) out += '<br>'
      continue
    }
    if (closing) { close(tag); continue }
    if (BLOCK.has(tag)) {
      while (open.length && INLINE.has(open[open.length - 1])) close(open[open.length - 1])
      if (open.includes('p')) close('p')
      if (!open.length) flush()
    }
    if (tag === 'li') {
      if (open.lastIndexOf('li') > open.lastIndexOf('ul')) close('li')
      if (!open.includes('ul')) { flush(); open.push('ul'); out += '<ul>' }
    }
    if (INLINE.has(tag) && !inBlock()) loose += `<${tag}>`
    else out += `<${tag}>`
    open.push(tag)
  }
  while (open.length) close(open[open.length - 1])
  flush()
  for (let before = ''; before !== out;) {
    before = out
    out = out.replace(/<(p|li|ul|strong|b|em|h[1-6])>(?:\s|<br>)*<\/\1>/g, ' ')
  }
  return out.replace(/(?:<br>\s*)+(?=<\/(?:p|li)>)/g, '').replace(/(<\/(?:p|ul|h[1-6]|table)>)\s+(?=<)/g, '$1').trim()
}

/** A job description as HTML Indeed supports: paragraphs, bold section names, bullet lists. */
export function feedDescriptionHtml(value: string): string {
  return /<(?:p|br|ul|ol|li|div|h[1-6]|strong|b|em|table)\b[^>]*>/i.test(value) ? tidyHtml(value) : plainToHtml(value)
}
