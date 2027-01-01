import { Graph, even, fmt, samples, seq, type Pt, type Plot } from "./graph"

export function cantor(n:number) {
  let spans: Pt[]=[[0,1]]
  for (let i=0;i<n;i++) {
    const next:Pt[]=[]
    for(const [a,b] of spans) next.push([a,(2*a+b)/3],[(a+2*b)/3,b])
    spans=next
  }
  return spans
}
function unit(w:number, label="x") {return new Graph(w,0,1,0,1).axes(even(0,1),even(0,1),label)}

export const analysis: Record<string,Plot> = {
  "cantor-set": {
    controls:[["构造步数 n",0,5,1,3]],
    draw:([n],w)=>{
      const g=new Graph(w,0,1,0,5,218).axes([0,1/3,2/3,1],seq(6,i=>i),"区间位置 x",x=>x===0?"0":x===1?"1":x<.5?"1/3":"2/3",y=>"第 "+(5-y)+" 步")
      for(let i=0;i<=n;i++)for(const [a,b] of cantor(i)) g.box(a,5-i-.065,b,5-i+.065,i===n?"b":"a",.98)
      return g.finish("第 "+n+" 步留下 "+2**n+" 个区间。单段长 1/"+3**n+"，总长为 "+2**n+"/"+3**n+" ≈ "+fmt((2/3)**n,4)+"。","先前各步","当前一步")
    }
  },
  "cantor-function": {
    controls:[["构造步数 n",0,7,1,3]],
    draw:([n],w)=>{
      const g=unit(w)
      const ls = cantor(n), ps:Pt[]=[]
      ls.forEach(([a,b],i)=>ps.push([a,i/ls.length],[b,(i+1)/ls.length]))
      g.line(ps)
      if(n>0) {
        g.line([[1/3,.5],[2/3,.5]],"b",3.1)
        g.dot(1/3,.5,"b",2.8);g.dot(2/3,.5,"b",2.8)
      }
      return g.finish("第 "+n+" 步有 "+(ls.length-1)+" 段水平区间。其余区间上斜率为 "+fmt(1.5**n,3)+"，上升区间总长为 "+fmt((2/3)**n,4)+"。函数的总增量始终为 1。","分段线性近似",...(n>0?["区间 [1/3, 2/3] 上的常值段"]:[]))
    }
  },
  "simple-function-approximation":{
    controls:[["分层次数 n",0,6,1,3]],
    draw:([n],w)=>{
      const m=2**n
      const g=unit(w)
      let total=0
      for (let i=0;i<m;i++){
        const a=Math.sqrt(i/m), b=Math.sqrt((i+1)/m), y=i/m
        total+=(b-a)*y
        g.box(a,0,b,y,"a",.15)
        g.line([[a,y],[b,y]],"a",1.8)
        g.line([[b,y],[b,(i+1)/m]],"a",.8,"2 3")
        if (m<=16) {g.dot(a,y,"a",2.5);g.dot(b,y,"a",2.4,true)}
      }
      g.line(samples(0,1,140,x=>x*x),"b",2,"5 3");g.dot(1,1,"a",2.6)
      return g.finish("将 x² 向下取整到 1/"+m+" 的整数倍。这个简单函数在 [0, 1] 上的积分约为 "+fmt(total,5)+"，与 1/3 的差的绝对值约为 "+fmt(1/3-total,5)+"。","简单函数","x²")
    }
  },
  "layer-cake-formula": {
    controls:[["水平截面的高度 t",0,1,.01,.36],["幂次 a",1,5,.5,2]],
    draw:([t,a],w)=>{
      const x=t**(1/a),g=unit(w)
      const ps=samples(0,1,170,v=>v**a)
      g.area([...ps,[1,0]],"a",.15)
      g.line(ps); g.vertical(x,t)
      g.line([[0,t],[x,t]],"ink",1.2,"3 3")
      if (t<1) {
        g.line([[x,t],[1,t]],"b",4)
        g.dot(x,t,"b",3,true);g.dot(1,t,"b",3)
      }
      const slice=t===1 ? "t = 1 时超水平集为空，长度为 0" : "t = "+fmt(t)+"，超水平集为 ("+fmt(x)+", 1]，长度为 "+fmt(1-x)
      return g.finish(slice+"。对超水平集的长度关于 t 积分，得到面积 1/(a + 1) ≈ "+fmt(1/(a+1),4)+"。","曲线 y = xᵃ","超水平集的长度")
    }
  },
  "fubini-theorem": {
    controls:[["截面位置 t",0,1,.01,.35]],
    draw:([t],w)=>{
      const g=unit(w,"x")
      g.area([[0,0],[1,0],[1,1]],"a",.1)
      g.line([[0,0],[1,1]],"ink",1.5,"4 3")
      g.line([[t,0],[t,t]],"a",3.7);g.line([[t,t],[1,t]],"b",3.7)
      g.dot(t,t,"ink",2.8)
      g.text(.21,.8,"0 ≤ y ≤ x")
      return g.finish("在 0 ≤ y ≤ x ≤ 1 内，固定 x = t 得竖段长 "+fmt(t)+"，固定 y = t 得横段长 "+fmt(1-t)+"。分别对 t 从 0 到 1 积分，面积都为 1/2。","固定 x","固定 y")
    }
  },
  "dominated-convergence-theorem":{
    controls:[["幂次 n",1,40,1,6],["乘以 n + 1",0,1,1,1,t=>t?"是":"否"]],
    draw:([n,v],w)=>{
      const h=v?n+1:1
      const g=new Graph(w,0,1,0,h).axes(even(0,1),even(0,h),"x")
      const pts=samples(0,1,320,x=>h*x**n)
      g.area([...pts,[1,0]],"a",.15);g.line(pts)
      g.line([[0,1],[1,1]],"b",1.6,"4 4")
      return g.finish(v?"最大值为 "+h+"，积分恒为 1。对每个 0 ≤ x < 1，函数值趋于 0。因此不存在共同的可积控制函数。":"高度不超过 1，面积为 1/"+(n+1)+" ≈ "+fmt(1/(n+1),4)+"。常函数 1 是一个可积控制函数。",v?"(n + 1)xⁿ":"xⁿ","高度 1")
    }
  },
  "convergence-in-measure":{
    controls:[["序号 n",1,63,1,11],["固定点 x",0,.99,.01,.42]],
    draw:([n,x],w)=>{
      const k=Math.floor(Math.log2(n)),m=2**k,j=n-m,a=j/m,b=(j+1)/m
      const g=new Graph(w,0,1,0,1.15).axes(even(0,1),[0,1],"x")
      const hit=a<=x&&x<b
      g.box(a,0,b,1,"a",.15)
      if (a>0) g.line([[0,0],[a,0]])
      g.line([[a,1],[b,1]])
      if (b<1) g.line([[b,0],[1,0]])
      if (a>0) g.dot(a,0,"a",3,true)
      if (b<1) g.dot(b,0,"a",3)
      g.dot(a,1,"a",3);g.dot(b,1,"a",3,true)
      g.vertical(x,1.12,"b");g.dot(x,hit?1:0,"b",4)
      return g.finish("第 "+k+" 层的第 "+(j+1)+" 个区间为 ["+j+"/"+m+", "+(j+1)+"/"+m+")，长度为 1/"+m+"。在 x = "+fmt(x)+" 处，函数值为 "+(hit?1:0)+"。每层只有一个区间包含这个固定点。","指示函数取值为 1 的区间","fₙ(x)")
    }
  },
  "lp-space":{
    controls:[["函数的最大值 n",1,30,1,5],["指数 p",.5,6,.25,2]],
    draw:([n,p],w)=>{
      const g=new Graph(w,0,1,0,n).axes(even(0,1),even(0,n),"x")
      g.box(0,0,1/n,n,"a",.15)
      g.line([[0,n],[1/n,n]])
      if(n>1)g.line([[1/n,0],[1,0]])
      for(const a of [0,1/n]){g.dot(a,n,"a",2.8,true);g.dot(a,0,"a",2.8)}
      g.line([[0,1],[1,1]],"b",1.8,"4 4")
      const name=p<1?"拟范数":"范数"
      return g.finish("函数在 (0, 1/"+n+") 上取值 "+n+"，在其余点取值 0。积分为 1，Lᵖ "+name+"为 n 的 (1 − 1/p) 次方，约为 "+fmt(n**(1-1/p),5)+"。本质上确界为 "+n+"。","指示函数的 n 倍","常数 1")
    }
  },
  "jensen-inequality":{
    controls:[["取值 2 的概率 p",0,1,.01,.4]],
    draw:([p],w)=>{
      const g=new Graph(w,-1,2,-.1,4.2).axes([-1,0,1,2],[0,1,2,3,4],"随机变量的取值")
      const m=3*p-1,h=1+3*p
      g.line(samples(-1,2,180,t=>t*t))
      g.line([[-1,1],[2,4]],"b",1.8,"5 3")
      g.line([[m,m*m],[m,h]],"c",3.5)
      g.dot(m,m*m);g.dot(m,h,"b")
      return g.finish("X 取 −1 或 2。均值为 "+fmt(m)+"，均值的平方为 "+fmt(m*m,4)+"，平方的均值为 "+fmt(h)+"，两者相差 "+fmt(9*p*(1-p),4)+"，恰等于方差。","平方函数","端点连线","方差")
    }
  },
}
