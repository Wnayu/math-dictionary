---
title: "Markov 链的收敛（Convergence of Markov chains）"
aliases: ["Markov 链的收敛", "Convergence of Markov chains", "Markov链遍历定理", "耦合", "Coupling"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Durrett 的收敛定理（convergence theorem）给出从一个初始状态出发的分布趋于平稳分布的条件。对不可约正常返链，时间平均的收敛无需非周期性。[^1]

## 不可约非周期链的收敛定理

设可数状态齐次[Markov 链（Markov chain）](Markov-chain.md)不可约、非周期，并存在[平稳分布（Stationary distribution）](Stationary-distribution.md) $\pi$。则对任意初始状态 $x$，
$$
\sum_y|p^n(x,y)-\pi(y)|\longrightarrow0.
$$
对可数状态空间 $S$ 上的概率测度，总变差距离（total variation distance）定义为
$$
\begin{aligned}
d_{\mathrm{TV}}(\mu,\nu)
&=\sup_{A\subseteq S}|\mu(A)-\nu(A)|\\
&=\frac12\sum_{y\in S}|\mu(y)-\nu(y)|.
\end{aligned}
$$
第二个等号可通过选取 $A=\{y:\mu(y)\ge\nu(y)\}$ 验证。因为两测度的总质量相同，差值的正部之和等于负部之和，任意子集上差值之和的绝对值均不超过这个共同值。

用这个记号，上述结论就是 $d_{\mathrm{TV}}(p^n(x,\cdot),\pi)\to0$。因此对每个 $y$ 都有 $p^n(x,y)\to\pi(y)$。任意初始分布 $\mu$ 也满足 $d_{\mathrm{TV}}(\mu P^n,\pi)\to0$。[^1]

> [!proof]- 耦合证明
> 先独立运行 $X_0=x$ 与 $Y_0\sim\pi$ 两条链。其乘积链转移为 $\bar p((u,v),(u',v'))=p(u,u')p(v,v')$。利用非负项求和，
> $$
> \sum_{u,v}\pi(u)\pi(v)\bar p((u,v),(u',v'))
> =\left(\sum_u\pi(u)p(u,u')\right)\left(\sum_v\pi(v)p(v,v')\right)=\pi(u')\pi(v'),
> $$
> 且 $\sum_{u,v}\pi(u)\pi(v)=1$，所以 $\pi\otimes\pi$ 确为平稳概率分布。不可约与非周期性意味着对任意两状态，所有充分大的步数都具有正的转移概率。因此对乘积链的任意两个给定状态同时取足够大的 $n$，便有
> $$\bar p^n((u,v),(u',v'))=p^n(u,u')p^n(v,v')>0.$$
> 因此乘积链不可约，由平稳分布与正常返分类知其正常返。[^2]
>
> 任取一个状态 $z$。乘积链几乎必然到达 $(z,z)$，故首次相遇时刻 $T=\inf\{n:X_n=Y_n\}$ 几乎必然有限。在 $T$ 之后把 $Y$ 的路径改为 $X$ 的路径，由[强 Markov 性（Strong Markov property）](Strong-Markov-property.md)可知，此修改保持 $Y$ 的分布并保证 $n\ge T$ 时 $X_n=Y_n$。这种构造称耦合（coupling），即在一个概率空间上实现给定的两个边缘分布。
>
> 对任意 $A\subseteq S$，$|P(X_n\in A)-P(Y_n\in A)|\le P(T>n)$。对两概率向量，正差总和等于负差绝对值总和，因而
> $$
> \sum_y|p^n(x,y)-\pi(y)|\le2P(T>n)\to0.
> $$
> 最后对 $x$ 按 $\mu$ 积分，并用上界 $2$ 控制，即得任意初始分布版本。

## 周期性与时间平均

若链不可约且[正常返（positive recurrent）](Recurrence-and-transience.md)，则对任意 $x,y$，由 Durrett 的 Theorem 5.6.1 及平稳分布公式，[^1]
$$
\frac1n\sum_{k=0}^{n-1}\mathbf1_{\{X_k=y\}}
\longrightarrow \frac1{\mathbb E_y T_y^+}=\pi(y)
\qquad P_x\text{-几乎必然},
$$
其中 $T_y^+=\inf\{k\ge1:X_k=y\}$。取期望并用有界收敛，得到 Cesàro 平均 $n^{-1}\sum_{k=0}^{n-1}p^k(x,y)\to\pi(y)$。此处允许链有周期。

例如两状态确定性交替链从 $0$ 出发时，$p^{2n}(0,0)=1$、$p^{2n+1}(0,0)=0$，时间平均仍趋于 $1/2$。下面的例子还说明，即使限制在不可约非周期的两状态链中，收敛速度也随转移概率而变。

## 例：两状态链的转移概率

给定 $0\le r\le1$，设每一步以概率 $r$ 切换状态，以概率 $1-r$ 留在原处。记 $u_n=P_0(X_n=0)$。由 $u_{n+1}=r+(1-2r)u_n$ 得
$$
u_n-\tfrac12=\tfrac12(1-2r)^n.
$$
当 $0<r<1/2$ 时单调接近 $1/2$，当 $1/2<r<1$ 时交替接近。$r=1/2$ 时一步即达平稳分布。$r=1$ 时振幅恒定，$r=0$ 时两个状态都是吸收态。对 $0<r<1$ 和 $n\ge1$，总变差距离恰为 $|1-2r|^n/2$，固定 $n$ 令 $r\downarrow0$ 可见在这族链上不存在共同趋零的上界。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§5.6，第 310–314 页，Theorem 5.6.1、式 (5.6.1)、Example 5.6.2、Lemma 5.6.5 及 Theorem 5.6.6 证明末尾的总变差估计。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 85–86 页，Theorem 3.90 及其乘积链证明。
