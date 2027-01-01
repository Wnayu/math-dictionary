import { Graph, even, fmt, samples, seq, percent, phi, normalDraws, type Plot, type Pt } from "./graph"
export const obs = [1, 2, 2, 4, 7]
const horizontal = [0,1,2,3,4,5,6,7,8]
export function edf(x:number) { return obs.filter(v=>v<=x).length/obs.length }
function staircase(w: number) {
  const g = new Graph(w,0,8,0,1.04).axes(horizontal,even(0,1,5),"观测值 x")
  let x=0
  for (const v of [...new Set(obs),8]) {
    const before=edf(x),after=edf(v)
    g.line([[x,before],[v,before]],"a",2.6)
    if (v<8) {
      g.line([[v,before],[v,after]],"a",1.1,"2 3")
      g.dot(v,before,"a",3.4,true)
      g.dot(v,after)
    }
    x=v
  }
  return g
}
export function power5(p: number) {
  const exactly4=5*p**4*(1-p), all=p**5
  return [all,all+.12*exactly4,all+exactly4+10*p**3*(1-p)**2]
}
export function kde(x:number, h:number) {
  return obs.reduce((t,y)=>t+phi((x-y)/h),0)/(h*obs.length)
}
function likelihood(n:number,k:number,p:number) {
  return (p**k)*((1-p)**(n-k))
}
const gaussianMeans=normalDraws(375206,40)
export const statistics: Record<string,Plot> = {
  "empirical-distribution": {
    controls:[["位置 x",0,8,.1,2]],
    draw:([x],w)=>{
      const g=staircase(w), y=edf(x)
      const left=obs.filter(t=>t<x).length/5
      g.vertical(x,y,"b")
      g.line([[0,y],[x,y]],"b",1.4,"4 4")
      g.dot(x,y,"b",4.5)
      return g.finish("不超过 "+fmt(x)+" 的观测有 "+Math.round(y*5)+" 个，Fₙ(x) = "+fmt(y)+"。经验分布函数在该点的跳跃大小为 "+fmt(y-left)+"。","样本 1, 2, 2, 4, 7","Fₙ(x)")
    }
  },
  "sample-quantile": {
    controls:[["分位水平 p",.01,.99,.01,.5]],
    draw:([p],w)=>{
      const g=staircase(w)
      const k=Math.ceil((Math.round(100*p)*5)/100)
      const x=obs[k-1]
      g.line([[0,p],[x,p],[x,0]],"b",1.8,"5 3")
      g.dot(x,p,"b",4)
      return g.finish("取使经验分布函数不小于 "+fmt(p)+" 的最小实数。此时 ⌈5p⌉ = "+k+"，取第 "+k+" 小的观测，得到 "+x+"。","经验分布函数","样本 p 分位数")
    }
  },
  "kernel-density-estimator": {
    controls:[["带宽 h",.15,2,.05,.55]],
    draw:([h],w)=>{
      const g=new Graph(w,-3,11,0,1.15).axes([-2,0,2,4,6,8,10],even(0,1),"观测值 x")
      const all=samples(-3,11,400,x=>kde(x,h))
      g.area([[-3,0],...all,[11,0]])
      for(const x of obs) g.line(samples(-3,11,240,t=>phi((t-x)/h)/(5*h)),"b",1.4,"4 3")
      g.line(all,"a",2.6)
      for(const x of obs)g.dot(x,0,"ink",2.6)
      return g.finish("样本为 1, 2, 2, 4, 7。在 x = 2 处，估计密度为 "+fmt(kde(2,h),4)+"。每一项在实轴上的积分为 1/5，两个等于 2 的观测所对应的两项之和的积分为 2/5。","核密度估计","单个正态核的贡献")
    }
  },
  "power-function": {
    controls:[["真实成功概率 p",0,1,.01,.5]],
    draw:([p],w)=>{
      const g=new Graph(w,0,1,0,1).axes(even(0,1),even(0,1),"真实成功概率 p",x=>fmt(x),x=>percent(x,0))
      g.box(0,0,.5,1,"ink",.06)
      g.vertical(.5,1,"ink")
      g.text(.25,.93,"H₀: p ≤ 1/2")
      g.line([[0,.05],[.5,.05]],"ink",1.1,"3 3")
      const order=[0,2,1] as const
      const ys=order.map(j=>power5(p)[j])
      g.vertical(p,Math.max(...ys),"ink")
      const colors = ["a","b","c"] as const
      colors.forEach((c,i)=>{
        g.line(samples(0,1,160,x=>power5(x)[order[i]]),c,2.35,i===2?"5 3":"")
        g.dot(p,ys[i],c,4.4-i)
      })
      return g.finish("设 K 为 5 次独立 Bernoulli(p) 试验的成功次数。p = "+fmt(p)+" 时，β₁、β₂、β₃ 依次为 "+ys.map(t=>percent(t,3)).join("、")+"。"+(p===.5?"在 p = 1/2 处，第三个检验的拒绝概率恰为 5%，这也是它的检验大小。":p<=.5?"此时原假设成立，三项都是第一类错误概率。":"此时备择假设成立，三项都是检验的功效。"),"β₁  仅在 K = 5 时拒绝","β₂  在 K ≥ 3 时拒绝","β₃  K = 5 时拒绝，K = 4 时以概率 0.12 拒绝")
    }
  },
  "maximum-likelihood-estimator": {
    controls:[["五次试验中的成功次数 k",0,5,1,3]],
    draw:([k],w)=>{
      const p=k/5, m=likelihood(5,k,p), boundary=k===0||k===5
      const g=new Graph(w,0,1,0,1.04).axes(even(0,1,5),even(0,1),"候选成功概率 p")
      const pts=samples(0,1,200,x=>likelihood(5,k,x)/m)
      g.area([[0,0],...pts,[1,0]])
      g.line(pts)
      g.vertical(p,1)
      g.dot(p,1,"b",4.2)
      return g.finish(boundary?"在开区间 (0, 1) 上，似然的上确界为 1，且取不到。在 [0, 1] 上，最大点为 "+fmt(p)+"。":"在 p = "+fmt(p)+" 处达到唯一最大值。纵坐标为 L(p) / L(k/5)。","似然值与最大值之比","[0, 1] 上的最大点")
    }
  },
  "mean-squared-error": {
    controls:[["样本均值的系数 a",0,1,.05,.5],["真实均值 θ",-.8,.8,.05,.35]],
    draw:([a,theta],w)=>{
      const g=new Graph(w,0,1,0,.66).axes(even(0,1),even(0,.6,3),"样本均值的系数 a")
      const bias2=(v:number)=>(1-v)**2*theta**2, variance=(v:number)=>v*v/10
      const mse=(v:number)=>variance(v)+bias2(v)
      g.line(samples(0,1,100,variance),"b",1.9,"5 3")
      g.line(samples(0,1,100,bias2),"c",1.9,"2 3")
      g.line(samples(0,1,100,mse))
      g.vertical(a,mse(a),"ink")
      g.dot(a,mse(a))
      return g.finish("10 个观测相互独立，均服从 N(θ, 1)。样本均值乘以 a = "+fmt(a,2)+" 后，方差为 "+fmt(variance(a),4)+"，偏差平方为 "+fmt(bias2(a),4)+"，均方误差为 "+fmt(mse(a),4)+"。样本均值本身的均方误差为 0.1。","均方误差","方差","偏差平方")
    }
  },
  "confidence-set": {
    controls:[["置信水平",0,3,1,2,x=>["80%","90%","95%","99%"][x]],["样本量 n",4,100,4,16]],
    draw:([level,n],w)=>{
      const z=[1.2815515655,1.6448536270,1.9599639845,2.5758293035][level]
      const d=z/Math.sqrt(n)
      const g=new Graph(w,-3,3,0,41,300).axes(even(-3,3,6),[1,10,20,30,40],"40 次模拟的区间，真值 μ = 0")
      g.vertical(0,41,"ink")
      let hits=0
      gaussianMeans.forEach((v,i)=>{
        const c=v/Math.sqrt(n), hit=Math.abs(v)<=z, col=hit?"a":"b"
        if(hit) hits++
        g.line([[c-d,i+1],[c+d,i+1]],col,1.55)
        g.dot(c,i+1,col,1.35)
      })
      return g.finish("从 N(0, 1) 独立抽样，σ = 1 已知。双侧置信区间的长度为 "+fmt(2*d)+"。调整参数时固定原来的 40 个标准正态随机数。40 个区间中有 "+hits+" 个包含 0，比例为 "+percent(hits/40,1)+"。该比例不一定等于置信水平。","覆盖 μ","未覆盖 μ")
    }
  },
  bootstrap: {
    controls:[["样本量 n",2,80,1,8]],
    draw:([n],w)=>{
      const mass=(k:number)=>1-(1-1/k)**k, limit=1-1/Math.E
      const g=new Graph(w,2,80,.55,.8).axes([2,20,40,60,80],even(.55,.8,5),"样本量 n",x=>fmt(x),y=>percent(y,0))
      g.line([[2,limit],[80,limit]],"b",1.7,"5 4")
      g.line(seq(79,i=>i+2).map(k=>[k,mass(k)] as Pt))
      g.vertical(n,mass(n),"ink",.55)
      g.dot(n,mass(n))
      return g.finish("原样本来自 (0, 1) 上的均匀分布，最大值几乎必然只出现一次。给定原样本，有放回地重抽 n 次，所得最大值与原最大值相等的概率为 "+percent(mass(n),2)+"。它趋向 1 − e⁻¹ ≈ 63.21%，而 n(1 − Mₙ) 的极限分布是速率为 1 的指数分布，在零点的概率为 0。","零点的概率质量","极限值")
    }
  },
}
