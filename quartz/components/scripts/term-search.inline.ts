import { fold, prepare, rank, sectionFor, type Candidate } from "./termRank"

declare const fetchData: Promise<Record<string, { content?: string }>>
let terms: Candidate[] | undefined
let pending: Promise<Candidate[]> | undefined
let texts: Map<string,string> | undefined
const indexTerms = (url:string) => {
  if (!pending) pending = fetch(url).then(res=>{
    if(!res.ok) throw Error("Term list unavailable")
    return res.json()
  }).then(prepare).then(data=>terms=data).catch(err=>{pending=undefined; throw err})
  return pending
}

document.addEventListener("nav",()=>{
  const box=document.querySelector<HTMLElement>(".sidebar.left .search")
  if (!box) return
  const open=box.querySelector<HTMLButtonElement>(".search-button")!
  const dialog=box.querySelector("dialog")!
  const input=dialog.querySelector("input")!
  const close=dialog.querySelector("button")!
  const status=dialog.querySelector<HTMLElement>(".term-status")!
  const list=dialog.querySelector<HTMLElement>("#term-matches")!
  const abort=new AbortController()
  const opt={signal:abort.signal}
  const root=box.dataset.root!.replace(/\/$/,"")+"/"
  let links: HTMLAnchorElement[]=[]
  let current=-1
  let failed=false
  const select=(i:number,scroll=false)=>{
    if(!links.length) return
    if(links[current]) links[current].setAttribute("aria-selected","false")
    current=(i+links.length)%links.length
    const active=links[current]
    active.setAttribute("aria-selected","true")
    input.setAttribute("aria-activedescendant",active.id)
    if(scroll)active.scrollIntoView({block:"nearest"})
  }
  function draw(){
    if(!dialog.open || abort.signal.aborted)return
    const q=input.value.trim()
    list.replaceChildren()
    links=[]
    current=-1
    input.setAttribute("aria-expanded","false")
    input.removeAttribute("aria-activedescendant")
    status.textContent=""
    if(!q)return
    if(!terms) {
      status.textContent=failed ? "索引暂时无法加载，请从分类页浏览。" : "正在加载…"
      return
    }
    links=rank(terms,q,texts).map((term,i)=>{
      const a=document.createElement("a")
      const section=sectionFor(term,q)
      a.href=root+term.slug+(section?"#"+encodeURIComponent(section.id):"")
      a.id="term-result-"+i
      a.setAttribute("role","option")
      a.tabIndex=-1
      a.setAttribute("aria-selected","false")
      const name=document.createElement("span")
      const alias=section?.aliases.find(a=>fold(a)===fold(q))
      name.textContent=alias??term.title
      const topic=document.createElement("small")
      topic.textContent=section ? term.title.split("（")[0]+" / "+section.title : term.subject+" / "+term.topic
      a.append(name,topic)
      a.addEventListener("pointermove",()=>select(i))
      a.addEventListener("click",()=>dialog.close())
      return a
    })
    list.replaceChildren(...links)
    list.scrollTop=0
    if(!links.length)status.textContent="未找到相关词条"
    else{input.setAttribute("aria-expanded","true");select(0)}
  }
  function show(){
    if(!dialog.open)dialog.showModal()
    input.value=""
    input.focus()
    draw()
    failed=false
    indexTerms(box!.dataset.list!).then(()=>{draw()}).catch(()=>{failed=true;draw()})
    if(!texts && typeof fetchData!=="undefined"){
      fetchData.then(data=>{
        if(!texts)texts=new Map(Object.entries(data).map(([k,v])=>[k,fold(v.content??"")]))
        if(current<1)draw()
      }).catch(()=>{}) // Name and alias search remain usable without the full-text index.
    }
  }
  open.addEventListener("click",show,opt)
  open.disabled=false
  close.addEventListener("click",()=>dialog.close(),opt)
  dialog.addEventListener("click",e=>{
    const r=dialog.getBoundingClientRect()
    if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()
  },opt)
  document.addEventListener("keydown",e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){
      e.preventDefault()
      if(dialog.open)input.select()
      else show()
    }
  },opt)
  input.addEventListener("input",draw,opt)
  input.addEventListener("keydown",e=>{
    if(e.isComposing || !links.length)return
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){
      e.preventDefault()
      select(current+(e.key==="ArrowDown"?1:-1),true)
    }else if(e.key==="Enter"){
      e.preventDefault()
      links[current]?.click()
    }
  },opt)
  window.addCleanup(()=>{abort.abort();if(dialog.open)dialog.close()})
})
