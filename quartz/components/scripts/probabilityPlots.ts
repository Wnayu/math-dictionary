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
}
