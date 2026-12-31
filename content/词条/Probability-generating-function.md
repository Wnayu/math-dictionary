---
title: "概率生成函数（Probability generating function）"
aliases: ["概率生成函数", "Probability generating function", "PGF"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



非负整数值随机变量的概率生成函数（probability generating function，PGF）是以各点概率为系数的幂级数。相互独立的随机变量相加时，概率生成函数相乘。[^1][^2]

## 定义

若 $N$ 取值于 $\{0,1,\ldots\}$，定义 $G_N(z)=Ez^N=\sum_{k=0}^\infty P(N=k)z^k$，至少在复数 $|z|\le1$ 绝对收敛；在 $z=0,N=0$ 的项按常数项 $1$ 解释。系数确定分布：$P(N=k)=G_N^{(k)}(0)/k!$。[^1]

## 例：Poisson 分布的稀疏化

设 $N$ 是非负整数值随机变量。给定 $N=n$ 后，对 $n$ 个点分别以概率 $p$ 独立保留，记保留点数为 $M$。这称为稀疏化（thinning）。[^1] 因为 $M$ 的条件分布为二项分布，$\mathbb E[s^M\mid N]=(1-p+ps)^N$，于是 $G_M(s)=G_N(1-p+ps)$。特别地，若 $N$ 服从参数为 $\lambda$ 的 Poisson 分布，则 $G_M(s)=e^{\lambda p(s-1)}$，即 $M$ 服从参数为 $\lambda p$ 的 Poisson 分布。

## 独立随机变量之和与随机项数之和

若 $N_1,N_2$ 是独立的非负整数值随机变量，则 $G_{N_1+N_2}=G_{N_1}G_{N_2}$。若 $M$ 为非负整数值随机变量，且与由非负整数值随机变量组成的独立同分布序列 $(N_j)$ 独立，则对 $0\le z\le1$，随机和 $S=\sum_{j=1}^MN_j$ 满足 $G_S(z)=G_M(G_{N_1}(z))$；当 $M=0$ 时约定空和等于 $0$。给定 $M=m$ 后乘积为 $G_{N_1}(z)^m$，再取期望即可。

## 阶乘矩

对正整数 $r$，称 $E[N(N-1)\cdots(N-r+1)]$ 为 $N$ 的 $r$ 阶阶乘矩（factorial moment）。[^2] 它等于 $\lim_{z\uparrow1}G_N^{(r)}(z)$，两边都允许取 $+\infty$。

> [!proof]- 证明
> 在 $0<z<1$ 内逐项求导得到非负级数 $\sum_{k\ge r}k(k-1)\cdots(k-r+1)P(N=k)z^{k-r}$。令 $z\uparrow1$，由单调收敛得到结论。例如 $G_N^\prime(1-)=E[N]$，$G_N^{\prime\prime}(1-)=E[N(N-1)]$。

## 例：Bernoulli、二项和 Poisson 分布

Bernoulli 分布有 $G(z)=1-p+pz$，二项分布有 $G(z)=(1-p+pz)^n$，Poisson 分布有 $G(z)=e^{\lambda(z-1)}$；参数和质量函数见[常用概率分布（Common probability distributions）](Common-probability-distributions.md)。[分枝过程（Branching process）](Branching-process.md)从一个祖先出发。若每个个体的后代数具有生成函数 $G$，则其灭绝概率为 $G(s)=s$ 在 $[0,1]$ 内的最小解。事实上第 $m$ 代已灭绝的概率从 $q_0=0$ 起满足 $q_{m+1}=G(q_m)$。由归纳，$q_m$ 不超过任何不动点，且其极限由连续性仍为不动点。[^1]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.3，Theorem 4.3.12 及其证明，第 232–233 页（generating function，超临界情形）。稀疏化参见 §3.7.2 Thinning，Theorem 3.7.4，第 178 页。

[^2]: Imperial College London，[*Probability for Statistics*, Lecture 8](https://www.ma.ic.ac.uk/~bin06/PfS/2013/pfsl8.pdf#page=1)，2013 年 10 月 24 日（probability generating function、factorial moments、random sum）。
