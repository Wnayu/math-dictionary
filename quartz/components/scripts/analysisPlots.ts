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
  "equicontinuity": {
    controls:[["幂次 n",1,48,1,8]],
    draw:([n],w)=>{
      const g=unit(w), x0=2**(-1/n)
      g.line([[0,0],[1,1]],"b",1.6,"5 4")
      g.line(samples(0,1,320,x=>x**n))
      g.vertical(x0,.5,"c")
      g.line([[x0,.5],[1,.5],[1,1]],"c",1.7,"4 3")
      g.dot(x0,.5,"c");g.dot(1,1,"a")
      return g.finish("当 x = "+fmt(x0,5)+" 时，xⁿ = 1/2。它与 1 的距离只有 "+fmt(1-x0,5)+"，两处的函数值却始终相差 1/2。","xⁿ","x","xⁿ = 1/2 的位置")
    }
  },
  "helly-selection": {
    controls:[["序号 n",1,16,1,3]],
    draw:([n],w)=>{
      const g=new Graph(w,0,1,-.18,1.18).axes(even(0,1),[0,1],"x")
      const a=1/(2*n),b=1/n
      g.box(a,0,b,1,"c",.15)
      g.line([[0,0],[b,0]],"a")
      if (b<1) g.line([[b,1],[1,1]],"a")
      g.line([[0,0],[a,0]],"b",2.4,"6 4")
      g.line([[a,1],[1,1]],"b",2.4,"6 4")
      g.dot(b,0,"a",3,true);g.dot(b,1,"a",3)
      g.dot(a,0,"b",3,true);g.dot(a,1,"b",3)
      return g.finish("两函数仅在 ["+fmt(a,4)+", "+fmt(b,4)+") 上不同。绝对差的积分为 "+fmt(a,4)+"，但最大差始终为 1。空心点表示不取该值。","第 n 项","第 2n 项","两项不同的区间")
    }
  },
  "compact-convergence": {
    controls:[["中心 n",1,12,1,5],["紧区间半径 R",.5,10,.5,3]],
    draw:([n,r],w)=>{
      const g=new Graph(w,-10,13,0,1.05).axes([-10,-5,0,5,10],even(0,1),"x")
      const m=Math.max(0,1-Math.max(n-r,0))
      g.box(-r,0,r,1.05,"b",.12)
      g.line([[-10,0],[n-1,0],[n,1],[n+1,0],[13,0]],"a")
      g.dot(Math.min(r,n),m,"c")
      return g.finish("在 [−"+fmt(r)+", "+fmt(r)+"] 上最大值为 "+fmt(m)+"，在整条实线上为 1。固定 R，当 n ≥ R + 1 时，整个区间上的值都为零。","平移后的函数","固定紧区间","区间内的最大值")
    }
  },
  "gram-matrix": {
    controls:[["夹角 θ",0,180,1,63,x=>x+"°"]],
    draw:([a],w)=>{
      const t=a*Math.PI/180, x=Math.cos(t),y=Math.sin(t)
      const h=Math.min(326,Math.round(59+(w-69)*1.35/3.4))
      const span=(w-69)*1.35/(h-59)
      const g=new Graph(w,.5-span/2,.5+span/2,-.15,1.2,h).axes([-1,0,1,2],[0,.5,1],"")
      g.area([[0,0],[1,0],[1+x,y],[x,y]],"c",.15)
      g.line([[x,y],[1+x,y],[1,0]],"c",1.4,"4 4")
      g.line([[0,0],[1,0]],"a",3)
      g.line([[0,0],[x,y]],"b",2.5)
      g.dot(x,y,"b");g.dot(1,0,"a")
      return g.finish("两个单位向量的内积为 "+fmt(x,4)+"。平行四边形面积为 "+fmt(y,4)+"，Gram 行列式为面积的平方 "+fmt(y*y,4)+"。"+(a===0||a===180?"两向量共线，矩阵奇异。":"两向量线性无关。"),"第一个单位向量","第二个单位向量","平行四边形")
    }
  },
  "young-convolution": {
    controls:[["位置 x",-.5,2.5,.01,1.35]],
    draw:([x],w)=>{
      const a=Math.max(0,x-1),b=Math.min(x,1),v=Math.max(0,b-a)
      const g=new Graph(w,-1.55,2.55,-.68,1.06).axes([-1,0,1,2],[0,.5,1],"位置")
      g.line([[-1.55,0],[0,0],[1,1],[2,0],[2.55,0]],"a")
      g.line([[0,-.23],[1,-.23]],"b",6)
      g.line([[x-1,-.46],[x,-.46]],"c",6)
      if(v>0) g.box(a,-.57,b,-.12,"a",.17)
      g.vertical(x,v,"a");g.dot(x,v,"a")
      return g.finish("下方两线段的重叠长度为 "+fmt(v)+"。它等于在 x = "+fmt(x)+" 处的卷积值。卷积曲线下的总面积为 1。","卷积","区间 [0, 1]","移动区间 [x − 1, x]")
    }
  },
  "gaussian-wave-packet": {
    controls:[["空间尺度 R",.35,3,.05,1.5]],
    draw:([r],w)=>{
      const a=(s:number,x:number)=>Math.SQRT2/s*Math.exp(-2*Math.PI*(x/s)**2)
      const g=new Graph(w,-2.6,2.6,0,4.35).axes([-2,-1,0,1,2],[0,1,2,3,4],"空间坐标 x 或频率 ξ")
      g.area([[-2.6,0],...samples(-2.6,2.6,360,x=>a(r,x)),[2.6,0]],"a")
      g.line(samples(-2.6,2.6,360,x=>a(r,x)))
      g.line(samples(-2.6,2.6,360,x=>a(1/r,x)),"b",2.3,"5 3")
      const s=r/(2*Math.sqrt(Math.PI)),v=s/r**2
      return g.finish("取中心位置和中心频率均为零。两条密度的标准差分别为 "+fmt(s,4)+" 和 "+fmt(v,4)+"，乘积恒为 1/(4π) ≈ "+fmt(s*v,5)+"。","空间密度 |f|²","频率密度 |f̂|²")
    }
  },
  "heat-kernel": {
    controls:[["时间 t",.04,2,.02,.34]],
    draw:([t],w)=>{
      const f=(s:number,x:number)=>Math.exp(-x*x/(4*s))/Math.sqrt(4*Math.PI*s)
      const g=new Graph(w,-6,6,0,1.48).axes([-6,-3,0,3,6],[0,.35,.7,1.05,1.4],"空间坐标 x")
      const s=Math.sqrt(2*t)
      g.line(samples(-6,6,380,x=>f(.1,x)),"b",1.8,"5 3")
      g.area([[-s,0],...samples(-s,s,90,x=>f(t,x)),[s,0]],"c",.19)
      g.line(samples(-6,6,380,x=>f(t,x)),"a")
      return g.finish("整条实线上热核的积分始终为 1。当前峰高为 "+fmt(f(t,0),4)+"，方差为 "+fmt(2*t)+"。阴影在零点两侧各取一个标准差，质量约为 68.27%。","时刻 t","时刻 0.1","一个标准差以内")
    }
  },
  "fourier-series": {
    controls:[["截断阶数 N",2,60,1,12]],
    draw:([n],w)=>{
      const g=new Graph(w,-.5,.5,-1.34,1.34).axes([-.5,-.25,0,.25,.5],[-1,-.5,0,.5,1],"周期坐标 x")
      const wave=(x:number,smooth:boolean)=>{
        let a=0
        for(let j=1;j<=n;j+=2)a+=(smooth?1-j/n:1)*4*Math.sin(2*Math.PI*j*x)/(Math.PI*j)
        return a
      }
      g.line([[-.5,-1],[0,-1]],"c",2,"5 4");g.line([[0,1],[.5,1]],"c",2,"5 4")
      g.line(samples(-.5,.5,960,x=>wave(x,false)),"a",1.9)
      g.line(samples(-.5,.5,960,x=>wave(x,true)),"b",2.2)
      const x=1/(4*Math.ceil(n/2))
      return g.finish("取周期为 1 的方波 sgn(sin(2πx))。在部分和的第一个正峰 x ≈ "+fmt(x,5)+" 处，部分和为 "+fmt(wave(x,false),4)+"，平均值为 "+fmt(wave(x,true),4)+"。两条曲线在跳点处都取左右极限的平均值 0。","部分和","前 N 项部分和的平均","方波")
    }
  },
  "holder-space": {
    controls:[["函数指数 α",.1,.9,.05,.5],["比较指数 β",.1,1,.05,.75]],
    draw:([a,b],w)=>{
      const g=new Graph(w,0,4,-4,4).axes([0,1,2,3,4],[-4,-2,0,2,4],"k    (x = 10⁻ᵏ)")
      g.line([[0,0],[4,4*(b-a)]])
      for(let i=0;i<=4;i++)g.dot(i,i*(b-a))
      const d=b-a
      return g.finish("函数为 xᵅ，纵轴为差商的常用对数。当 x = 0.0001 时，差商约为 "+fmt(10**(4*d),5)+"。"+(Math.abs(d)<1e-7?"两个指数相等，差商恒为 1。":d>0?"β 较大，沿此序列差商趋于无穷。":"β 较小，沿此序列差商趋于零。"),"log₁₀(xᵅ / xᵝ)")
    }
  },
  "self-similar-set": {
    controls:[["缩放比例 r",.18,.48,.01,.25],["层数 m",1,5,1,4]],
    draw:([r,n],w)=>{
      const g=new Graph(w,0,1,0,5,226).axes([0,.25,.5,.75,1],seq(6,i=>i),"区间位置 x",x=>fmt(x),y=>"层 "+(5-y))
      let spans:Pt[]=[[0,1]]
      for(let i=0;i<=n;i++){
        const next:Pt[]=[]
        for(const [a,b] of spans){
          const h=(b-a)*r
          g.line([[a,5-i],[b,5-i]],i===n?"b":"a",4)
          next.push([a,a+h],[b-h,b])
        }
        spans=next
      }
      return g.finish("本层有 "+2**n+" 段，每段长约 "+fmt(r**n,6)+"。极限集的维数为 log 2 / log(1/r) ≈ "+fmt(Math.log(2)/Math.log(1/r),4)+"。当 r = 1/4 时正好是 1/2。","前面各层","当前层")
    }
  },
  "spectral-radius": {
    controls:[["上三角元素 a",0,3,.05,1]],
    draw:([a],w)=>{
      const g=new Graph(w,0,3,0,3.1).axes([0,1,2,3],[0,1,2,3],"矩阵右上角元素 a")
      g.line([[0,0],[3,3]],"a")
      g.line([[0,0],[3,0]],"b")
      g.vertical(a,a,"c");g.dot(a,a,"a");g.dot(a,0,"b")
      return g.finish("A(x,y) = (ay,0)，取欧氏范数。当前算子范数为 "+fmt(a)+"，但 A² = 0，故谱半径为 0。"+(a===0?"此时 A 是零矩阵。":"此时 A 不是正规矩阵。"),"算子范数","谱半径","两者之差")
    }
  },
}
