import { Graph, even, fmt, seq, path, samples, percent, phi, binomial, type Plot } from "./graph"

const mean = (a:number[]) => a.reduce((s,v)=>s+v,0)/a.length
export const basicProbability: Record<string,Plot> = {
  "conditional-expectation": {
    controls:[["可区分的组数",0,3,1,2,x=>String(2**x)]],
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
      return g.finish("把相邻的 "+m+" 个结果归为一组，组内取平均。总均值仍是 "+fmt(mean(values))+"，预测的均方误差为 "+fmt(loss)+"。","原变量 X","给定组别的条件期望")
    }
  },
  independence:{
    controls:[["P(B = 1) = r",0,.5,.01,0]],
    draw:([r],w)=>{
      const labels=["00","01","10","11"]
      const g=new Graph(w,-.5,3.5,0,1).axes([0,1,2,3],even(0,1),"给定 (X,Y) 的取值",x=>labels[x])
      const q=[r,1-r,1-r,r]
      q.forEach((v,i)=>g.box(i-.29,0,i+.29,v,"a",.72))
      g.line([[-.5,.5],[3.5,.5]],"b",2,"5 4")
      return g.finish("X、Y 相互独立，Z = (X + Y + B) mod 2。给定 X 或给定 Y 时，Z = 1 的条件概率均为 1/2。"+(r===.5?"此时三者相互独立。":"给定 (X,Y) 时，该条件概率等于 r 或 1 − r，故三者两两独立但不相互独立。"),"P(Z = 1 ∣ X,Y)","P(Z = 1)")
    }
  },
  "characteristic-function":{
    controls:[["成功概率 p",0,1,.01,.5],["角度 t / π",0,2,.02,.72]],
    draw:([p,u],w)=>{
      const t=Math.PI*u, a=Math.cos(t),b=Math.sin(t)
      const re=1-p+p*a,im=p*b
      const span=(w-69)/192*1.1
      const g=new Graph(w,-span,span,-1.1,1.1,251).axes([-1,0,1],[-1,0,1],"复平面 · 水平为实部，竖直为虚部")
      g.line([[0,-1.1],[0,1.1]],"ink",1)
      g.line(path(201,i=>[Math.cos(Math.PI*i/100),Math.sin(Math.PI*i/100)]),"ink",1.4)
      g.line([[1,0],[a,b]],"b",2,"4 3")
      g.dot(1,0,"b");g.dot(a,b,"b")
      g.line([[0,0],[re,im]],"a",2.5)
      g.dot(re,im,"a",4.2)
      return g.finish("X 服从 Bernoulli(p)。φ(t) = 1 − p + p exp(it)，实部 "+fmt(re)+"，虚部 "+fmt(im)+"，模为 "+fmt(Math.hypot(re,im))+"。","特征函数","1 与 exp(it) 的连线")
    }
  },
  "central-limit-theorem":{
    controls:[["独立试验次数 n",2,100,1,12]],
    draw:([n],w)=>{
      const g=new Graph(w,-4,4,0,.46).axes(even(-4,4,w<410?4:8),even(0,.4),"标准化成功次数")
      const h=2/Math.sqrt(n)
      const probs=binomial(n,.5)
      probs.forEach((p,k)=>{
        const x=(k-n/2)*h
        g.box(x-h/2,0,x+h/2,p/h,"a",.3)
        g.line([[x-h/2,0],[x-h/2,p/h],[x+h/2,p/h],[x+h/2,0]],"a",1.1)
      })
      g.line(samples(-4,4,160,phi),"b",2.3)
      return g.finish("n 次公平试验，每根柱的面积等于对应的二项概率。横轴间距 2/√n ≈ "+fmt(h)+"，柱高等于概率除以这个间距。","二项分布的标准化直方图","标准正态密度")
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
      return g.finish("每一步向右或向左移动 1，碰到 0 或 10 就停止。从 "+i+" 出发，先碰到 10 的概率为 "+percent(chance(i),3)+"。","当前概率","公平情形 i/10","选定的起点")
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
      return g.finish("从状态 0 出发，经过 "+n+" 步仍在 0 的概率为 "+fmt(ps[n],4)+"，从第 0 步到第 n 步的平均概率为 "+fmt(means[n],4)+"。"+(r===1?"换到另一状态是确定的，逐时概率不收敛。":""),"处于 0 的概率","前 k + 1 项平均","平稳概率")
    }
  },
}
