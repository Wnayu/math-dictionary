import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { slugifyFilePath, type FilePath } from "../util/path"

// The three Obsidian outlines are the single source of subject membership.
// Run at build time only. No published page needs a second request for categories or books.
export const subjects = [
  { name: "概率论", slug: "概率论导航" },
  { name: "分析学", slug: "测度论导航" },
  { name: "统计学", slug: "统计学导航" },
]
type Location = { name: string; slug: string; topic: string; source?: string; ref?: string }
export const catalog = new Map<string, Location>()
const titleForms: [RegExp, string][] = [
  [/^Terence Tao.*epsilon of room/i, "Terence Tao · An epsilon of room"],
  [/^Terence Tao/, "Terence Tao · Probability Theory"],
  [/^Gerald B. Folland/, "Gerald B. Folland · Real Analysis"],
  [/^Rick Durrett/, "Rick Durrett · Probability: Theory and Examples"],
  [/^David Applebaum/, "David Applebaum · Lévy Processes and Stochastic Calculus"],
  [/^Olav Kallenberg/, "Olav Kallenberg · Foundations of Modern Probability"],
  [/^Jun Shao/, "Jun Shao · Mathematical Statistics"],
  [/^Richard F. Bass/, "Richard F. Bass · Real Analysis for Graduate Students"],
  [/^Jean-François Le Gall/, "Jean-François Le Gall · Brownian Motion, Martingales, and Stochastic Calculus"],
  [/^Bing-Yi Jing/, "Bing-Yi Jing · Advanced Probability Theory"],
  [/^Russell Lyons/, "Russell Lyons · Stochastic Calculus"],
]
for (const subject of subjects) {
  const outline = join(process.cwd(), "content", subject.slug + ".md")
  if (!existsSync(outline)) continue
  let topic = ""
  for (const line of readFileSync(outline, "utf8").split(/\r?\n/)) {
    if (line.startsWith("## ")) topic = line.slice(3).trim()
    const relative = line.match(/^- \[.*\]\((词条\/[^/\\]+\.md)\)\s*$/)?.[1]
    if (!relative || !topic) continue
    const slug = slugifyFilePath(relative as FilePath)
    const file = join(process.cwd(), "content", relative)
    if (!existsSync(file)) continue
    const note = readFileSync(file, "utf8")
    const ref = note.match(/^primaryReference:\s*(\d+)\s*$/m)?.[1] ?? "1"
    const citation = note.split(/\r?\n/).find((s) => s.startsWith("[^" + ref + "]: "))?.replace(/^\[\^\d+\]: /, "")
    const source = citation && (titleForms.find(([re]) => re.test(citation))?.[1] ??
      citation.match(/\*([^*]+)\*/)?.[1] ?? citation.split(/[，,。]/)[0])
    catalog.set(slug, { ...subject, topic, source, ref })
  }
}
