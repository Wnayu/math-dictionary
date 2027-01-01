import { previousHeadings } from "./legacyHeadings"
import { illustrations } from "./plotIndex"
import { mountPlot } from "./plots"

const plotIcon = '<svg class="dict-plot-mark" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3v14h16M5 12l4-4 3 3 5-7"/></svg>'
function bilingual(el: HTMLElement | null, css: string) {
  if (!el || el.querySelector("." + css)) return
  const parts = (el.textContent ?? "").trim().match(/^(.+?)（(.+)）$/)
  if (!parts) return
  const en = document.createElement("span")
  en.className = css
  en.lang = "en"
  en.textContent = parts[2]
  el.replaceChildren(parts[1], en)
}

document.addEventListener("nav", () => {
  const slug = document.body.dataset.slug ?? ""
  const article = document.querySelector<HTMLElement>(".center article > .markdown-rendered")
  if (!article) return
  // The route first scrolls to raw Markdown. Re-align after bilingual lines
  // and interactive figures change the heights above a deep link.
  let syncAnchor = 0
  function alignSection() {
    cancelAnimationFrame(syncAnchor)
    const hash = location.hash
    if (hash.length < 2 || !article) return
    syncAnchor = requestAnimationFrame(() => {
      if (location.hash !== hash || !article.isConnected) return
      let id = hash.slice(1)
      try { id = decodeURIComponent(id) } catch { return }
      const index = previousHeadings[slug]?.[id]
      const node = document.getElementById(id) || (typeof index === "number" &&
        article.querySelectorAll<HTMLElement>(":scope > h2")[index])
      if (node) node.scrollIntoView({block:"start",behavior:"instant"})
    })
  }
  alignSection()
  window.addEventListener("hashchange", alignSection)
  window.addCleanup(() => {
    window.removeEventListener("hashchange", alignSection)
    cancelAnimationFrame(syncAnchor)
  })
  if (slug.endsWith("导航")) {
    for (const a of article.querySelectorAll<HTMLAnchorElement>("li > a.internal")) {
      const key = a.dataset.slug?.split("/").pop()?.toLowerCase()
      bilingual(a, "dict-term-en")
      if (key && illustrations[key] && !a.querySelector(".dict-plot-mark")) {
        a.querySelector(".dict-term-en")?.insertAdjacentHTML("beforebegin", plotIcon)
      }
    }
  }
  if (slug === "图解索引") {
    for (const a of article.querySelectorAll<HTMLAnchorElement>("li > a.internal")) {
      const key = a.dataset.slug?.split("/").pop()?.split("#")[0]?.toLowerCase()
      if (!key || !illustrations[key]) continue
      const label = document.createElement("span")
      label.className = "dict-graphic-name"
      label.textContent = a.textContent?.split("（")[0] ?? ""
      const caption = document.createElement("span")
      caption.className = "dict-graphic-caption"
      caption.textContent = illustrations[key].title
      a.replaceChildren(label,caption)
      a.parentElement?.replaceChildren(a)
    }
  }
  if (!slug.startsWith("词条/")) return
  bilingual(document.querySelector(".article-title"), "english-name")
  const id = slug.slice("词条/".length).toLowerCase()
  const item = illustrations[id]
  if (!item) return
  const head = [...article.querySelectorAll<HTMLElement>(":scope > h2")]
    .find(h => h.textContent?.trim() === item.heading)
  if (!head || article.querySelector(".math-plot")) return
  const fig = document.createElement("figure")
  fig.className = "math-plot"
  fig.id = "illustration"
  // Keep a formula with its lead-in. Prefer the end of the first complete paragraph.
  let after: Element = head
  for (let sibling = head.nextElementSibling; sibling; sibling = sibling.nextElementSibling) {
    if (sibling.matches("h2,h3,.callout,blockquote,section,hr")) break
    if (sibling.querySelector('a[href$="导航"]')) break
    after = sibling
    if (sibling.matches("p") && /[。！？][0-9]*$/.test(sibling.textContent?.trim() ?? "")) break
  }
  after.after(fig)
  const dispose = mountPlot(fig, id, item.title)
  const byline = document.querySelector(".dict-byline")
  if (byline && !byline.querySelector(".dict-illustration-link")) {
    const link = document.createElement("a")
    link.className = "dict-illustration-link"
    link.href = "#illustration"
    link.innerHTML = plotIcon + "图解"
    link.title = item.title
    byline.append(link)
  }
  window.addCleanup(() => { dispose(); fig.remove() })
})
