import { analysis } from "./analysisPlots"
import { basicProbability } from "./probabilityPlots"
import { processes } from "./processPlots"
import { statistics } from "./statisticsPlots"
import { fmt, type Plot } from "./graph"

export const plots: Record<string,Plot> = { ...analysis, ...basicProbability, ...processes, ...statistics }

export function mountPlot(fig: HTMLElement, key: string, title: string) {
  const spec = plots[key]
  if (!spec) {fig.remove();return () => {}}
  const heading=document.createElement("figcaption")
  heading.textContent=title
  heading.id="plot-heading"
  const chart=document.createElement("div")
  chart.className="plot-frame"
  const keys=document.createElement("ul")
  keys.className="plot-keys"
  const sliders=document.createElement("div")
  sliders.className="plot-options"
  const result=document.createElement("output")
  result.id="plot-result"
  result.className="plot-caption"
  result.setAttribute("aria-live","polite")
  const values=spec.controls.map(c=>c[4])
  let width=0, lastLegend=""
  function paint() {
    width=Math.round(Math.min(760, Math.max(322,chart.clientWidth)))
    const view=spec.draw(values,width)
    // Geometry is generated exclusively from typed numeric parameters and local formulas.
    chart.innerHTML=view.image
    result.textContent=view.detail
    const id=view.keys.join("\n")
    if(id!==lastLegend) {
      lastLegend=id
      keys.replaceChildren(...view.keys.map(label=>{
        const item=document.createElement("li")
        item.textContent=label
        return item
      }))
    }
  }
  spec.controls.forEach(([label,min,max,step,init,show=x=>fmt(x)],i)=>{
    const row=document.createElement("div")
    const input=document.createElement("input")
    input.type="range"
    input.min=String(min);input.max=String(max);input.step=String(step);input.value=String(init)
    input.id="plot-parameter-"+i
    input.setAttribute("aria-valuetext",show(init))
    const caption=document.createElement("label")
    caption.htmlFor=input.id
    caption.textContent=label
    const val=document.createElement("span")
    val.className="plot-value";val.textContent=show(init)
    row.append(caption,val,input)
    sliders.append(row)
    result.htmlFor.add(input.id)
    input.addEventListener("input",()=>{
      values[i]=input.valueAsNumber
      val.textContent=show(values[i])
      input.setAttribute("aria-valuetext",show(values[i]))
      paint()
    })
  })
  fig.append(heading,keys,chart,sliders,result)
  paint()
  const observer=new ResizeObserver(()=>{
    if (Math.round(Math.min(760,Math.max(322,chart.clientWidth)))!==width) paint()
  })
  observer.observe(chart)
  return ()=>observer.disconnect()
}
