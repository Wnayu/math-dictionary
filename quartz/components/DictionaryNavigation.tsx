import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { joinSegments, pathToRoot } from "../util/path"
import { catalog, subjects } from "./dictionaryCatalog"

const glyphs = [
  "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  "M2 19h20M2 16c6 0 5-12 10-12s4 12 10 12",
  "M3 18h18M7 21V3M2 14c6 6 11-2 13-6s4-4 6-2",
  "M3 20h18M5 16V9h3v7M11 16V4h3v12M17 16v-5h3v5",
  "M4 3h16v18H4zM8 3v18M11 9h6m-6 4h4",
  "M18 6c-1-3-6-4-6 2v8c0 6-5 5-6 2M7 12h10",
  "M3 3v17h18M6 14l4-5 4 4 6-8M18 5h2v2",
]
export default (() => {
  const Navigation: QuartzComponent = ({ fileData }) => {
    const current = fileData.slug!
    const base = pathToRoot(current)
    const section = catalog.get(current)?.slug
    const links = [
      { name: "分类", slug: "index" },
      ...subjects,
      { name: "术语索引", slug: "词条索引" },
      { name: "记号索引", slug: "记号索引" },
      { name: "图解索引", slug: "图解索引" },
    ]
    return (
      <nav class="dictionary-navigation" aria-label="数学词典">
        {links.map(({name, slug}, i) => (
          <a class={"internal dict-link-" + i}
            href={joinSegments(base, slug === "index" ? "" : slug)}
            aria-current={current === slug ? "page" : section === slug ? "location" : undefined}
            data-no-popover="true"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d={glyphs[i]} />
            </svg>
            {name}
          </a>
        ))}
      </nav>
    )
  }
  return Navigation
}) satisfies QuartzComponentConstructor
