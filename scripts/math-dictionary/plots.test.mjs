import assert from "node:assert/strict"
import { test } from "node:test"
import { build } from "esbuild"
import { fileURLToPath } from "node:url"

const scripts = fileURLToPath(new URL("../../quartz/components/scripts/", import.meta.url))
const { outputFiles } = await build({
  stdin: {
    resolveDir: scripts,
    contents: [
      'export { plots } from "./plots"',
      'export { illustrations } from "./plotIndex"',
      'export { power5, kde, edf } from "./statisticsPlots"',
      'export { cantor } from "./analysisPlots"',
      'export { dyadic, compensated } from "./processPlots"',
      'export { binomial } from "./graph"',
    ].join("\n"),
  },
  write:false, bundle:true, platform:"node", format:"esm",
})
const code = Buffer.from(outputFiles[0].contents).toString("base64")
const { plots, illustrations, power5, kde, edf, cantor, dyadic, compensated, binomial } =
  await import("data:text/javascript;base64," + code)

function near(a,b,eps=1e-10) { assert.ok(Math.abs(a-b)<=eps, a+" ≠ "+b) }
test("Every indexed diagram renders on narrow and wide screens, including control endpoints",()=>{
  assert.deepEqual(Object.keys(plots).sort(),Object.keys(illustrations).sort())
  for(const [id,spec] of Object.entries(plots)){
    const points=spec.controls.reduce((rows,[,min,max,,init])=>
      rows.flatMap(v=>[min,init,max].map(x=>[...v,x])),[[]])
    for(const w of [322,716])for(const params of points) {
      const { image, detail, keys }=spec.draw(params,w)
      assert.match(image,/^<svg /,id)
      assert.doesNotMatch(image+detail,/NaN|Infinity|undefined|null|<script/i,id)
      assert.ok(keys.length>0 && detail.length>10,id)
      assert.match(image,/aria-labelledby="plot-heading plot-result"/,id)
    }
  }
})
test("Tail rules have the advertised sizes and increasing power",()=>{
  const thresholds=[1/32,.05,.5]
  power5(.5).forEach((v,i)=>near(v,thresholds[i]))
  for(let j=0;j<=100;j++) {
    const p=j/100
    const a=power5(p),b=binomial(5,p)
    near(a[0],b[5]);near(a[1],b[5]+.12*b[4]);near(a[2],b[3]+b[4]+b[5])
    if(j>0)a.forEach((v,i)=>assert.ok(v>=power5(p-.01)[i]-1e-12))
  }
  for(let n=2;n<=100;n++) {
    const pk=binomial(n,.5)
    near(pk.reduce((a,b)=>a+b),1)
    near(pk.reduce((a,b,i)=>a+b*(2*i-n)**2/n,0),1)
  }
})
test("Repeated observations, left quantile convention and kernel mass",()=>{
  near(edf(1.999),.2);near(edf(2),.6);near(edf(8),1)
  for(let i=1;i<=99;i++){
    const p=i/100
    const x=[1,2,2,4,7].find(t=>edf(t)>=p)
    assert.match(plots["sample-quantile"].draw([p],400).detail,new RegExp("得到 "+x+"。"))
  }
  for(const h of [.15,.55,2]){
    let area=0
    for(let i=0;i<50000;i++)area+=kde(-20+i/1000,h)/1000
    near(area,1,1e-8)
  }
})
test("Cantor covers have the correct count, lengths and gaps",()=>{
  for(let j=0;j<=7;j++){
    const spans=cantor(j)
    assert.equal(spans.length,2**j)
    near(spans.reduce((s,[a,b])=>s+b-a,0),(2/3)**j)
    spans.forEach(([a,b],i)=>{
      near(b-a,3**(-j))
      if(i>0)assert.ok(a>spans[i-1][1])
    })
  }
})
test("Nested Brownian grids preserve both path values and discrete stochastic identities",()=>{
  let previous
  for(let m=1;m<=11;m++){
    const step=dyadic(m)
    near(step.r-step.l,step.q)
    near(2*step.l+step.q,step.terminal**2)
    if(previous)previous.xs.forEach(([t,x],i)=>assert.deepEqual(step.xs[2*i],[t,x]))
    for(let j=0;j<=step.n;j++){
      near(step.right[j][1]-step.left[j][1],step.squares[j][1])
      near(step.xs[j][1]**2,2*step.left[j][1]+step.squares[j][1])
    }
    previous=step
  }
})
test("Compensated Poisson layers subtract one unit of drift per layer",()=>{
  for(let m=1;m<=7;m++){
    const pts=compensated(m)
    let jumps=0
    for(let i=1;i<pts.length;i++){
      const [t,y]=pts[i], [s,x]=pts[i-1]
      assert.ok(t>=s && t<=1)
      if(t===s)jumps+=y-x
      else near(y-x,-m*(t-s))
    }
    near(pts.at(-1)[1],jumps-m)
  }
})
