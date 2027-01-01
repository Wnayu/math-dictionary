---
title: "重对数律（Law of the iterated logarithm）"
aliases: ["重对数律", "Law of the iterated logarithm", "LIL"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



重对数律（law of the iterated logarithm，LIL）给出独立同分布随机变量的中心化部分和在几乎每条样本路径上的上极限与下极限。标准化分母中出现 $\sqrt{\log\log n}$。[^1][^2]

## 独立同分布随机变量的重对数律

设 $X_k$ 独立同分布，$\mathbb EX_1=0$，$\operatorname{Var}(X_1)=\sigma^2\in(0,\infty)$。记 $S_n=\sum_{k=1}^n X_k$，则
$$
\limsup_{n\to\infty}\frac{\sum_{k=1}^nX_k}{\sqrt{2\sigma^2n\log\log n}}=1,
\qquad
\liminf_{n\to\infty}\frac{\sum_{k=1}^nX_k}{\sqrt{2\sigma^2n\log\log n}}=-1
\quad\text{几乎必然}.
$$
这里 $\log$ 表示自然对数，取 $n\ge3$ 即有 $\log\log n>0$。对 $X_k/\sigma$ 和 $-X_k/\sigma$ 分别应用单位方差情形的上极限结论，即得这两个等式。

## 超过给定阈值的概率与发生次数

令 $a_n=\sqrt{2\sigma^2n\log\log n}$，取 $0<\varepsilon<1$。沿几乎每条路径，$S_n>(1+\varepsilon)a_n$ 只发生有限多次，而 $S_n>(1-\varepsilon)a_n$ 发生无穷多次。对单个 $n$，由 $\operatorname{Var}(S_n)=n\sigma^2$ 与 Chebyshev 不等式可得
$$
P(S_n>(1-\varepsilon)a_n)
\le\frac{1}{2(1-\varepsilon)^2\log\log n}\to0.
$$

## Brownian 运动的重对数律

对标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)，
$$
\limsup_{t\to\infty}\frac{B_t}{\sqrt{2t\log\log t}}=1,
\qquad\liminf_{t\to\infty}\frac{B_t}{\sqrt{2t\log\log t}}=-1
\quad\text{几乎必然}.
$$

> [!proof]- 证明：Brownian 运动及独立和
> 写 $h(t)=\sqrt{2t\log\log t}$，只考虑 $t>e$。取 $c>1$、$1<q<c^2$ 及 $t_k=q^k$。由反射原理与正态尾界，对充分大的 $k$，
> $$
> P\!\left(\sup_{t_k\le t\le t_{k+1}}B_t>ch(t_k)\right)
> \le 2P(B_{t_{k+1}}>ch(t_k))
> \le 2(k\log q)^{-c^2/q}.
> $$
> 右侧可求和。由第一 Borel–Cantelli 引理和 $h$ 的单调性，最终有 $B_t\le ch(t)$。对 $-B$ 同理。取可数个 $c\downarrow1$，得到 $\limsup_{t\to\infty}|B_t|/h(t)\le1$ 几乎必然。
>
> 再取 $0<b<1$，令 $q$ 足够大使 $b^2/(1-1/q)<1$。在新取的 $t_k=q^k$ 上，增量 $B_{t_k}-B_{t_{k-1}}$ 相互独立。因 $P(Z>x)\ge Cx^{-1}e^{-x^2/2}$（$Z\sim N(0,1)$，$x\ge1$，将密度在 $[x,x+1/x]$ 上积分即可），增量超过 $bh(t_k)$ 的概率至少为常数乘 $k^{-b^2/(1-1/q)}(\log k)^{-1/2}$。其和发散。第二 Borel–Cantelli 引理给出该事件无穷多次发生。又 $h(t_{k-1})/h(t_k)\to q^{-1/2}$，用前面的绝对值上界得 $\limsup B_t/h(t)\ge b-q^{-1/2}$。依次取整数 $q\to\infty$ 和可数个 $b\uparrow1$，再用 $-B$ 得下极限。
>
> 对部分和，按 Durrett 的 Theorem 8.1.2 将整列 $(S_n/\sigma)$ 依分布实现为 $(B(T_n))$，$T_n/n\to1$ 几乎必然。下面给出从随机时刻返回确定时刻的误差估计。固定 $q>1$，令 $t_k=q^k$。对充分大的 $k$ 和 $t\in[t_k,t_{k+1}]$，$T_{\lfloor t\rfloor}$ 与 $t$ 都属于 $[t_{k-1},t_{k+2}]$。记 $d_k=(q^3-1)t_{k-1}$。由平稳增量、反射原理与正态尾界，
> $$
> P\!\left(\sup_{0\le s\le d_k}|B(t_{k-1}+s)-B(t_{k-1})|>
> \sqrt{4d_k\log k}\right)\le 4k^{-2}.
> $$
> 所以几乎必然对充分大的 $k$，$|B(T_{\lfloor t\rfloor})-B(t)|\le2\sqrt{4d_k\log k}$。除以 $h(t)$ 后的上极限至多为 $\sqrt{8(q^3-1)/q}$。沿可数列 $q\downarrow1$ 即得误差比值趋于零。最后用 $h(\lfloor t\rfloor)/h(t)\to1$，得到独立和的结论。

## 与中心极限定理的关系

[中心极限定理（Central limit theorem）](Central-limit-theorem.md)陈述 $S_n/(\sigma\sqrt n)$ 的分布极限；重对数律陈述同一无限序列上的上极限与下极限。两者使用不同量词，不能把路径上无限多次出现的大波动误解为分布不收敛。

**注**：上式假设方差有限且为正。若方差为零，以上中心化的部分和恒为零，不能用此分母标准化。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§8.5，第 416–419 页，Theorems 8.5.1–8.5.2 及式 (8.5.7)–(8.5.8)，嵌入见第 391 页 Theorem 8.1.2。证明中的几何时刻和常数按这里的记号重算。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 225 页，Corollary 12.8（law of the iterated logarithm, Hartman and Wintner）。
