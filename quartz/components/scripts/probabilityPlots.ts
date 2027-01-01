import { Graph, even, fmt, seq, path, samples, percent, phi, binomial, type Plot } from "./graph"

const mean = (a:number[]) => a.reduce((s,v)=>s+v,0)/a.length
export const basicProbability: Record<string,Plot> = {
  "conditional-expectation": {
    controls:[["划分中的组数",0,3,1,2,x=>String(2**x)]],
    draw:([level],w)=>{
      const values=[1,5,3,2,6,4,2,4], m=8/(2**level)
      const g=new Graph(w,.5,8.5,0,8).axes(seq(8,i=>i+1),even(0,8),"八种等可能的结果")
      let loss=0
      for(let i=0;i<8;i+=m){
        const a=mean(values.slice(i,i+m))
        g.box(i+.5,0,i+m+.5,8,"a",(i/m)%2?.035:.095)
        for(let j=i;j<i+m;j++){
          loss+=(values[j]-a)**2/8
          g.line([[j+1,values[j]],[j+1,a]],"ink",1.1,"3 3");g.dot(j+1,values[j])
        }
        g.line([[i+.54,a],[i+m+.46,a]],"b",2.8)
      }
      return g.finish("每组含 "+m+" 个连续编号的结果。组内平均值就是给定该组时 X 的条件期望。条件期望的均值为 "+fmt(mean(values))+"，与 E[X] 相同。以条件期望预测 X，均方误差为 "+fmt(loss)+"。","原变量 X","给定组别的条件期望")
    }
  },
  independence:{
    controls:[["P(B = 1) = r",0,.5,.01,0]],
    draw:([r],w)=>{
      const labels=["00","01","10","11"]
      const g=new Graph(w,-.5,3.5,0,1).axes([0,1,2,3],even(0,1),"横坐标表示 (X, Y) 的取值",x=>labels[x])
      const q=[r,1-r,1-r,r]
      q.forEach((v,i)=>g.box(i-.29,0,i+.29,v,"a",.72))
      g.line([[-.5,.5],[3.5,.5]],"b",2,"5 4")
      return g.finish("X 和 Y 各以相同概率取 0 或 1。B 取 1 的概率为 r，取 0 的概率为 1 − r。X、Y、B 相互独立。令 Z = (X + Y + B) mod 2，则 P(Z = 1 ∣ X) = P(Z = 1 ∣ Y) = 1/2。"+(r===.5?"r = 1/2 时四根柱的高度都是 1/2，X、Y、Z 相互独立。":"X = Y 时柱高为 "+fmt(r)+"，X ≠ Y 时为 "+fmt(1-r)+"。X、Y、Z 两两独立，但不相互独立。"),"P(Z = 1 ∣ X,Y)","P(Z = 1)")
    }
  },
  "characteristic-function":{
    controls:[["成功概率 p",0,1,.01,.5],["自变量 t / π",0,2,.02,.72]],
    draw:([p,u],w)=>{
      const t=Math.PI*u, a=Math.cos(t),b=Math.sin(t)
      const re=1-p+p*a,im=p*b
      const span=(w-69)/192*1.1
      const g=new Graph(w,-span,span,-1.1,1.1,251).axes([-1,0,1],[-1,0,1],"复平面（横轴为实部，纵轴为虚部）")
      g.line([[0,-1.1],[0,1.1]],"ink",1)
      g.line(path(201,i=>[Math.cos(Math.PI*i/100),Math.sin(Math.PI*i/100)]),"ink",1.4)
      g.line([[1,0],[a,b]],"b",2,"4 3")
      g.dot(1,0,"b");g.dot(a,b,"b")
      g.line([[0,0],[re,im]],"a",2.5)
      g.dot(re,im,"a",4.2)
      return g.finish("X 服从 Bernoulli(p)。φ(t) = 1 − p + p exp(it)，实部 "+fmt(re)+"，虚部 "+fmt(im)+"，模为 "+fmt(Math.hypot(re,im))+"。","从原点到 φ(t) 的线段","从 1 到 exp(it) 的线段")
    }
  },
  "central-limit-theorem":{
    controls:[["独立试验次数 n",2,100,1,12]],
    draw:([n],w)=>{
      const g=new Graph(w,-4,4,0,.46).axes(even(-4,4,w<410?4:8),even(0,.4),"标准化成功次数 (K − n/2) / (√n/2)")
      const h=2/Math.sqrt(n)
      const probs=binomial(n,.5)
      probs.forEach((p,k)=>{
        const x=(k-n/2)*h
        g.box(x-h/2,0,x+h/2,p/h,"a",.3)
        g.line([[x-h/2,0],[x-h/2,p/h],[x+h/2,p/h],[x+h/2,0]],"a",1.1)
      })
      g.line(samples(-4,4,160,phi),"b",2.3)
      return g.finish("K 为 "+n+" 次相互独立、成功概率为 1/2 的试验中的成功次数。每根柱的面积等于对应的二项概率。相邻柱的中心间距为 2/√n ≈ "+fmt(h)+"，柱高等于概率除以这个间距。图中只显示横坐标在 [−4, 4] 内的部分。","二项分布的标准化直方图","标准正态密度")
    }
  },
  "random-walk":{
    controls:[["起点 i",1,9,1,4],["向右概率 p",.1,.9,.01,.5]],
    draw:([i,p],w)=>{
      const g=new Graph(w,0,10,0,1).axes(even(0,10,5),even(0,1),"起点 i")
      const r=(1-p)/p
      const chance=(x:number)=>p===.5?x/10:(1-r**x)/(1-r**10)
      g.line([[0,0],[10,1]],"b",1.8,"4 3")
      const pts=path(11,j=>[j,chance(j)])
      g.line(pts,"a",1.5)
      pts.forEach(([x,y])=>g.dot(x,y,"a",2.4))
      g.vertical(i,chance(i),"c")
      g.dot(i,chance(i),"c",4.2)
      return g.finish("各步独立，以概率 p 向右走 1，以概率 1 − p 向左走 1。到达 0 或 10 时停止。从 "+i+" 出发，先到达 10 的概率为 "+percent(chance(i),3)+"。","先到达 10 的概率","p = 1/2 时的概率 i/10","选定的起点")
    }
  },
  "markov-chain-convergence":{
    controls:[["每步换到另一状态的概率 r",.02,1,.01,.9],["观察步数 n",1,24,1,12]],
    draw:([r,n],w)=>{
      const g=new Graph(w,0,24,0,1).axes(even(0,24,6),even(0,1),"时间 k")
      const ps=seq(25,i=>(1+(1-2*r)**i)/2)
      const means=seq(25,i=>mean(ps.slice(0,i+1)))
      g.line([[0,.5],[24,.5]],"c",1.6,"4 3")
      g.line(path(25,i=>[i,ps[i]]),"a",1.9)
      ps.forEach((v,i)=>g.dot(i,v,"a",1.9))
      g.line(path(25,i=>[i,means[i]]),"b",2)
      g.vertical(n,1,"ink")
      g.dot(n,ps[n]);g.dot(n,means[n],"b")
      return g.finish("初始状态为 0。经过 "+n+" 步后处于 0 的概率为 "+fmt(ps[n],4)+"，第 0 步到第 "+n+" 步的概率的算术平均值为 "+fmt(means[n],4)+"。"+(r===1?"每一步都改变状态，概率在 0 和 1 之间交替，算术平均值收敛到 1/2。":""),"处于 0 的概率","前 k + 1 项的算术平均","状态 0 的平稳概率 1/2")
    }
  },
  "determinantal-process": {
    controls:[["非对角元 c",-.5,.5,.01,.3]],
    draw:([c],w)=>{
      const g=new Graph(w,-.52,3.52,0,.56).axes([0,1,2,3],[0,.125,.25,.375,.5],"选中的点",x=>["无","仅 1","仅 2","1 和 2"][x],y=>percent(y,1))
      const a=.25-c*c,b=.25+c*c
      const masses=[a,b,b,a]
      masses.forEach((v,i)=>g.box(i-.32,0,i+.32,v,"a",.76))
      g.line([[-.48,.25],[3.48,.25]],"b",2,"5 4")
      return g.finish("对角元均为 1/2，核的特征值为 "+fmt(.5-c)+" 和 "+fmt(.5+c)+"。两点同时出现的概率为 "+percent(a,2)+"，指示变量的协方差为 "+fmt(-c*c,4)+"。"+(c===0?"此时两点独立。":"互斥效应只取决于 c 的平方。"),"四个互斥事件的概率","独立情形")
    }
  },
  "benford-law": {
    controls:[["首位数字 d",1,9,1,1]],
    draw:([d],w)=>{
      const g=new Graph(w,.45,9.55,0,.333).axes(seq(9,i=>i+1),[0,.1,.2,.3],"十进制首位数字",x=>String(x),x=>percent(x,0))
      const p=(k:number)=>Math.log10(1+1/k)
      for(let k=1;k<=9;k++)g.box(k-.33,0,k+.33,p(k),k===d?"b":"a",.8)
      g.line([[.48,1/9],[9.52,1/9]],"c",1.65,"5 3")
      return g.finish("对数的小数部分落入 ["+fmt(Math.log10(d),4)+", "+fmt(Math.log10(d+1),4)+") 时，首位为 "+d+"。区间长约 "+percent(p(d),3)+"，这就是相应的概率。","Benford 概率","所选数字","均匀分配 1/9")
    }
  },
  "shannon-entropy": {
    controls:[["翻转概率 p",0,1,.01,.12]],
    draw:([p],w)=>{
      const h=(q:number)=>q<=0||q>=1?0:-q*Math.log2(q)-(1-q)*Math.log2(1-q)
      const g=new Graph(w,0,1,0,1.06).axes(even(0,1),even(0,1),"翻转概率 p")
      g.line(samples(0,1,240,h))
      g.line(samples(0,1,240,x=>1-h(x)),"b")
      g.vertical(p,1,"ink")
      g.dot(p,h(p),"a");g.dot(p,1-h(p),"b")
      return g.finish("以 2 为底。公平比特 X 以概率 p 独立翻转得到 Y。已知 X 时 Y 的条件熵为 "+fmt(h(p),4)+" 比特，互信息为 "+fmt(1-h(p),4)+" 比特。"+(p===.5?"此时 X 与 Y 独立。":p===1?"必定翻转仍可完全恢复 X。":""),"条件熵 H(Y | X)","互信息 I(X;Y)")
    }
  },
  "khintchine-inequality": {
    controls:[["项数 n",1,26,1,8]],
    draw:([n],w)=>{
      const mass=binomial(n,.5),m=mass.reduce((s,v,j)=>s+v*Math.abs(2*j-n),0)
      const g=new Graph(w,-n-.7,n+.7,0,.555).axes(n<4?[-n,0,n]:[-n,-Math.ceil(n/2),0,Math.ceil(n/2),n],[0,.1,.2,.3,.4,.5],"正负号之和",x=>fmt(x),x=>percent(x,0))
      mass.forEach((p,i)=>g.box(2*i-n-.56,0,2*i-n+.56,p,"a",.78))
      g.vertical(-m,.53,"b");g.vertical(m,.53,"b")
      return g.finish("每项系数为 1。由二项概率精确求和，绝对值的期望为 "+fmt(m,4)+"，下界为 "+fmt(Math.sqrt(n/3),4)+"，上界为 "+fmt(Math.sqrt(n),4)+"。","各可能取值的概率","±E|S|")
    }
  },
  "pareto-distribution": {
    controls:[["尾指数 β",.5,3,.05,1.2],["阈值 u",1,4,.1,2]],
    draw:([b,u],w)=>{
      const g=new Graph(w,1,8,0,1.05).axes([1,2,3,4,5,6,7,8],even(0,1),"阈值 x")
      const surv=(x:number)=>x**(-b)
      g.line(samples(1,8,300,surv))
      g.line(samples(1,8,300,x=>Math.min(1,surv(x/u))),"b",2.1,"5 3")
      g.vertical(u,1,"c")
      g.dot(2*u,surv(2),"b")
      return g.finish("最小值为 1。超过 "+fmt(u)+" 的概率为 "+percent(surv(u),2)+"。在已经超过它的条件下，再超过两倍阈值的概率为 "+percent(surv(2),2)+"，与阈值的选择无关。","原始尾概率","条件尾概率","给定的阈值")
    }
  },
  "zipf-law": {
    controls:[["幂指数 α",.3,2,.05,1],["排名 k",1,100,1,10]],
    draw:([a,k],w)=>{
      const z=seq(100,i=>(i+1)**(-a)).reduce((s,x)=>s+x,0)
      const y=(u:number)=>-a*u-Math.log10(z)
      const g=new Graph(w,0,2,-4.5,0).axes([0,Math.log10(2),Math.log10(5),1,Math.log10(20),Math.log10(50),2],[-4,-3,-2,-1,0],"名次（对数刻度）",x=>String(Math.round(10**x)),x=>fmt(10**x,4))
      g.line([[0,y(0)],[2,y(2)]])
      g.dot(Math.log10(k),y(Math.log10(k)),"b")
      return g.finish("在 100 个名次上将概率归一化。第 "+k+" 名的频率为 "+percent(k**(-a)/z,4)+"，约是第一名的 "+percent(k**(-a),3)+"。双对数图中的斜率为 −"+fmt(a)+"。","归一化频率（对数刻度）","所选名次")
    }
  },
}
