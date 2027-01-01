import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { pathToRoot,joinSegments } from "../util/path"
// @ts-expect-error Quartz turns .inline.ts into a bundled script.
import script from "./scripts/term-search.inline"

export default (() => {
  const TermSearch: QuartzComponent = ({fileData}) => {
    const base=pathToRoot(fileData.slug!)
    return (
      <div class="search" data-root={base} data-list={joinSegments(base,"static/dictionary-terms.json")}>
        <button type="button" disabled class="search-button" aria-label="搜索" aria-haspopup="dialog" aria-controls="term-search">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
            <circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>
          </svg>
          <p>搜索</p>
        </button>
        <dialog id="term-search" aria-label="搜索数学词典">
          <div class="term-head">
            <input type="text" role="combobox" aria-autocomplete="list" aria-expanded="false"
              aria-controls="term-matches" aria-label="搜索中文或英文术语" placeholder="搜索中文或英文术语"
              autocomplete="off" autocapitalize="off" spellcheck={false}/>
            <button type="button" aria-label="关闭搜索">关闭</button>
          </div>
          <div class="term-status" role="status"></div>
          <div id="term-matches" role="listbox" aria-label="搜索结果"></div>
        </dialog>
      </div>
    )
  }
  TermSearch.afterDOMLoaded=script
  return TermSearch
}) satisfies QuartzComponentConstructor
