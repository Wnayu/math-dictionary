import { Graph, even, fmt, uniform, normalDraws, type Plot, type Pt } from "./graph"

function eventTimes(rate: number, horizon: number, seed: number) {
  const u=uniform(seed)
  const times:number[]=[]
  for(let t=-Math.log(u())/rate;t<=horizon;t-=Math.log(u())/rate) times.push(t)
  return times
}
export function compensated(level:number) {
  const events:Pt[]=[]
  // Marks 2^-j have independent Poisson counts of rate 2^j.
  for (let j=1;j<=level;j++) {
    for(const t of eventTimes(2**j,1,90125+8303*j)) events.push([t,2**(-j)])
  }
  const pts:Pt[]=[[0,0]]
  let sum=0
  for(const [t,z] of events.sort((a,b)=>a[0]-b[0])){
    pts.push([t,sum-level*t])
    sum+=z
    pts.push([t,sum-level*t])
  }
  pts.push([1,sum-level])
  return pts
}
const jumpLevels = Array.from({length:7},(_,i)=>compensated(i+1))
const jumpRange = Math.ceil(Math.max(...jumpLevels.flat().map(p=>Math.abs(p[1])))*2)/2
const jumps: Record<string,Plot> = {
  "poisson-process":{
    controls:[["到达速率 λ",.5,4,.1,2]],
    draw:([lambda],w)=>{
      const ts=eventTimes(lambda,5,387673)
      const points:Pt[]=[[0,0]]
      ts.forEach((t,i)=>points.push([t,i],[t,i+1]))
      points.push([5,ts.length])
      const m=4*Math.max(1,Math.ceil(Math.max(5*lambda,ts.length)/4))
      const g=new Graph(w,0,5,0,m).axes(even(0,5,5),even(0,m),"时间 t")
      g.line(points)
      g.line([[0,0],[5,5*lambda]],"b",1.9,"5 3")
      ts.forEach((t,i)=>g.dot(t,i+1,"a",2))
      return g.finish("将一列独立的标准指数随机变量除以 λ，得到相邻到达时刻之间的等待时间。到 t = 5 时累计到达 "+ts.length+" 次，理论均值为 "+fmt(5*lambda)+"，N(5) − 5λ 为 "+fmt(ts.length-5*lambda)+"。","计数 N(t)","均值 λt")
    }
  },
  "levy-ito-decomposition":{
    controls:[["保留层数 m",1,7,1,3]],
    draw:([m],w)=>{
      const g=new Graph(w,0,1,-jumpRange,jumpRange).axes(even(0,1),even(-jumpRange,jumpRange),"时间 t")
      g.line(jumpLevels[6],"b",1.45,"4 3")
      g.line(jumpLevels[m-1],"a",2.2)
      return g.finish("模拟中第 j 层的跳幅为 2⁻ʲ，速率为 2ʲ，每层减去期望 t。实线保留跳幅至少为 1/"+2**m+" 的各层。t = 1 时，相对于无穷级数的截断误差方差为 1/"+2**m+"。虚线只保留前七层。","前 m 层补偿后的和","七层近似")
    }
  }
}
const fineN=2**11
const increments=normalDraws(7713405,fineN).map(z=>z/Math.sqrt(fineN))
const grid=[0]
for(const v of increments)grid.push(grid[grid.length-1]+v)
export function dyadic(level:number) {
  const n=2**level
  const xs:Pt[]=[[0,0]], squares:Pt[]=[[0,0]], left:Pt[]=[[0,0]], right:Pt[]=[[0,0]]
  let q=0,l=0,r=0
  for(let i=1;i<=n;i++) {
    const x=grid[(i-1)*fineN/n],y=grid[i*fineN/n],d=y-x
    q+=d*d; l+=x*d; r+=y*d
    xs.push([i/n,y]);squares.push([i/n,q]);left.push([i/n,l]);right.push([i/n,r])
  }
  return {n,xs,squares,left,right,q,l,r,terminal:grid[fineN]}
}
const coupling = Array.from({length:11},(_,i)=>dyadic(i+1))
function motion(key:string): Plot {
  return {
    controls:[["等分区间数",1,11,1,6,x=>String(2**x)]],
    draw:([m],w)=>{
      const {n,xs,squares,left,right,q,l,r,terminal}=coupling[m-1]
      const caption="将 [0, 1] 分为 "+n+" 个等长区间，在同一条模拟路径上计算。"
      const domain=(series:Pt[][], min=0, max=0)=>{
        const ys=series.flat().map(p=>p[1])
        let a=Math.floor(Math.min(min,...ys)*2)/2,b=Math.ceil(Math.max(max,...ys)*2)/2
        if(a===b)b+=1
        return new Graph(w,0,1,a,b).axes(even(0,1),even(a,b),"时间 t")
      }
      if(key==="brownian-motion") {
        const g=domain([coupling[10].xs])
        g.line(coupling[10].xs,"b",1.1)
        g.line(xs,"a",1.9)
        if(n<=32)xs.forEach(([x,y])=>g.dot(x,y,"a",2.4))
        return g.finish("用 2048 个独立的 N(0, 1/2048) 增量模拟标准 Brownian 运动，并在较粗的网格上合并相邻增量。"+caption+"所有网格都有 B(1) = "+fmt(terminal,4)+"。","网格连线","最细网格")
      }
      if(key==="quadratic-variation") {
        const g=domain([squares],0,1)
        g.line(squares);g.line([[0,0],[1,1]],"b",1.9,"5 4")
        return g.finish(caption+"模拟的平方增量和为 "+fmt(q,4)+"。理论均值为 1，方差为 2/"+n+"。样本误差不必单调减小。","累计平方增量和","时间 t")
      }
      if(key==="stochastic-integral") {
        const g=domain([left,right])
        g.line(left,"a",2);g.line(right,"b",1.8,"5 3")
        return g.finish(caption+"左端点和为 "+fmt(l,4)+"，右端点和为 "+fmt(r,4)+"。两者相减（右减左）恰为平方增量和 "+fmt(q,4)+"。","左端点和","右端点和")
      }
      const halfSquare:Pt[]=xs.map(([t,x])=>[t,x*x/2])
      const corrected:Pt[]=left.map(([t,v])=>[t,v+t/2])
      const g=domain([left,halfSquare,corrected])
      g.line(left,"c",1.6)
      g.line(halfSquare,"a",2)
      g.line(corrected,"b",1.8,"4 3")
      return g.finish(caption+"B(1)²/2 为 "+fmt(terminal**2/2,4)+"。左端点和加 1/2 为 "+fmt(l+.5,4)+"，两者之差恰为 (Q − 1)/2 = "+fmt((q-1)/2,4)+"，Q 为平方增量和。","B(t)²/2","左端点和加 t/2","左端点和")
    },
  }
}
export const processes: Record<string,Plot> = {...jumps}
for(const id of ["brownian-motion","quadratic-variation","stochastic-integral","ito-formula"])processes[id]=motion(id)
