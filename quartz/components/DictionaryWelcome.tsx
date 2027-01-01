import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { slug as headingId } from "github-slugger"
import { joinSegments, pathToRoot } from "../util/path"
import { catalog, subjects } from "./dictionaryCatalog"
// @ts-expect-error Quartz bundles .inline.ts files as browser script strings.
import script from "./scripts/dictionary-welcome.inline"

export default (() => {
  const ArticleContext: QuartzComponent = ({ fileData }) => {
    const current = fileData.slug!
    const base = pathToRoot(current)
    const item = catalog.get(current)
    if (current === "index") return null
    if (!item) {
      if (!subjects.some((v) => v.slug === current)) return null
      return <div class="dict-subject-marker" aria-hidden="true" />
    }
    const parent = joinSegments(base, item.slug)
    return (
      <>
        <nav class="dict-breadcrumb" aria-label="词条位置">
          <a class="internal" href={parent} data-no-popover="true">{item.name}</a>
          <span aria-hidden="true">/</span>
          <a class="internal" href={parent + "#" + headingId(item.topic)} data-no-popover="true">{item.topic}</a>
        </nav>
        {item.source && (
          <div class="dict-byline">
            <a href={"#user-content-fn-" + item.ref} class="dict-source" data-no-popover="true">
              <span>主参考</span> <cite>{item.source}</cite>
            </a>
          </div>
        )}
      </>
    )
  }
  ArticleContext.afterDOMLoaded = script
  return ArticleContext
}) satisfies QuartzComponentConstructor
