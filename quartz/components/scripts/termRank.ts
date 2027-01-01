export type Term = {
  slug: string
  title: string
  aliases: string[]
  subject: string
  topic: string
  sections?: { id: string; title: string; aliases: string[] }[]
}
export type Candidate = Term & { forms: string[], names: string[] }

// Accents, Unicode dash variants, spaces and apostrophes do not change a lookup.
// Keep mathematical symbols and digits, including subscripts under NFKD.
export function fold(v: string) {
  return v.normalize("NFKD").toLowerCase()
    .replace(/[\p{M}\s\p{Dash_Punctuation}'’·._^{}]/gu, "")
    .replaceAll("ł","l").replaceAll("ø","o")
}
export function prepare(terms: Term[]): Candidate[] {
  return terms.map(t => {
    const pair = t.title.match(/^(.+?)（(.+)）$/)
    const names = (pair ? [pair[1],pair[2],t.title] : [t.title]).map(fold)
    const forms = [...new Set([...names,...t.aliases.map(fold)])].filter(Boolean)
    return { ...t, names, forms }
  })
}
// A title match should always lead to the start of the article.
export function sectionFor(term: Candidate, query: string) {
  const q = fold(query)
  if (!q || term.names.includes(q)) return undefined
  return term.sections?.find(section =>
    section.aliases.some(a => term.aliases.includes(a) && fold(a) === q))
}
export function rank(terms: Candidate[], query: string, body?: Map<string,string>, limit = 16) {
  const q = fold(query)
  if (!q) return []
  const words = query.split(/\s+/).map(fold).filter(Boolean)
  function grade(t: Candidate) {
    if (t.names.includes(q)) return 0
    if (t.forms.includes(q)) return 1
    if (t.names.some(n => n.startsWith(q))) return 2
    if (t.forms.some(n => n.startsWith(q))) return 3
    if (t.names.some(n => n.includes(q))) return 4
    if (t.forms.some(n => n.includes(q))) return 5
    if (words.length>1 && words.every(w=>t.forms.some(n=>n.includes(w)))) return 6
    if (fold(t.topic).includes(q) || fold(t.subject)===q) return 7
    const text=body?.get(t.slug)
    if (text && (text.includes(q) || (words.length>1 && words.every(w=>text.includes(w))))) return 8
    return Infinity
  }
  return terms.map(t=>({t,score:grade(t)})).filter(r=>Number.isFinite(r.score))
    .sort((a,b)=>a.score-b.score || a.t.title.length-b.t.title.length || a.t.slug.localeCompare(b.t.slug))
    .slice(0,limit).map(r=>r.t)
}
