---
title: "分枝过程（Branching process）"
aliases: ["分枝过程", "Branching process", "Galton–Watson过程", "Galton-Watson process", "后代分布", "Offspring distribution"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Galton–Watson 分枝过程（Galton–Watson branching process）以第 $n$ 代的个体数 $Z_n$ 为状态。每个个体产生的后代数相互独立且服从同一分布。[^1][^2]

## Galton–Watson 过程

令 $\xi_{n,j}$ 为独立同分布的非负整数值变量，称其共同分布为后代分布（offspring distribution），记 $p_k=P(\xi_{n,j}=k)$。从 $Z_0=1$ 出发递归定义
$$
Z_{n+1}=\sum_{j=1}^{Z_n}\xi_{n+1,j},
$$
空和规定为 $0$。它是状态空间 $\mathbb N_0$ 上的[Markov 链（Markov chain）](Markov-chain.md)，$0$ 是吸收态。后代均值 $m=\sum_kkp_k$ 可以为无穷。依 $m<1$、$m=1$、$m>1$，分别称为次临界（subcritical）、临界（critical）、超临界（supercritical）过程。[^2]

## 分枝过程的鞅

令 $\mathcal F_n=\sigma(\xi_{i,j}:1\le i\le n,\ j\ge1)$，其中 $\mathcal F_0$ 为平凡 $\sigma$-代数。若 $0<m<\infty$，则[^1]
$$
\mathbb E[Z_{n+1}\mid\mathcal F_n]=mZ_n,
\qquad W_n=Z_n/m^n
$$
为非负[鞅（Martingale）](Martingale.md)，所以 $W_n$ 几乎必然收敛。

> [!proof]- 证明
> 在事件 $\{Z_n=k\}$ 上，下一代是 $k$ 个独立于 $\mathcal F_n$、均值为 $m$ 的变量之和，故条件均值为 $km$。归纳得 $\mathbb EZ_n=m^n$，保证每个 $W_n$ 可积，再由[鞅收敛定理（Martingale convergence theorem）](Martingale-convergence-theorem.md)得到极限。

## 灭绝概率

记后代数的[概率生成函数（Probability generating function）](Probability-generating-function.md)为 $f(s)=\sum_{k\ge0}p_ks^k$，$0\le s\le1$。灭绝概率（extinction probability）$q=P(\exists n:Z_n=0)$ 是方程 $f(s)=s$ 在 $[0,1]$ 中的最小解。[^1][^2]

> [!proof]- 证明
> 记 $q_n=P(Z_n=0)$。在 $Z_1=k$ 的条件下，第 $n+1$ 代无人存活当且仅当这 $k$ 个个体分别产生的子代在 $n$ 代内全都灭绝。由独立性，其条件概率为 $q_n^k$，$k=0$ 时取 $1$。所以 $q_0=0$、$q_{n+1}=f(q_n)$。由于 $0$ 为吸收态，$q_n\uparrow q$，连续性给出 $f(q)=q$。若 $r\in[0,1]$ 也满足 $f(r)=r$，由 $q_0\le r$ 及 $f$ 单调不减归纳得 $q_n\le r$，故 $q\le r$。

若 $m\le1$ 且 $p_1\ne1$，则 $q=1$。若 $m>1$，则 $q<1$。若 $p_1=1$，则 $Z_n\equiv1$，永不灭绝。

> [!proof]- 证明
> $f$ 凸，$f(1)=1$，$f'(1-)=m$。若 $m<1$，则 $s<1$ 时 $f(s)\ge1-m(1-s)>s$。若 $m=1$ 且 $p_1\ne1$，必有某个 $k\ge2$ 使 $p_k>0$，严格凸性给出 $f(s)>s$。若 $m>1$，由左导数定义，存在 $s<1$ 使 $f(s)<s$，即使 $m=\infty$ 也成立。又 $f(0)\ge0$，故 $[0,s)$ 内有根。

**注**：对 $0<m<\infty$，有 $\mathbb EW_n=1$，而 $\mathbb EW_\infty$ 可能小于 $1$。例如次临界时几乎必然在有限代灭绝，故 $W_\infty=0$。对这一非负鞅，$\mathbb EW_\infty=1$ 等价于[一致可积（Uniform integrability）](Uniform-integrability.md)，见[鞅收敛定理（Martingale convergence theorem）](Martingale-convergence-theorem.md)。

对 $0\le s\le1$，$\mathbb E[s^{Z_{n+1}}\mid\mathcal F_n]=f(s)^{Z_n}$。因此 $Z_n$ 的生成函数为 $f$ 的 $n$ 次复合。取 $s=0$ 即得到灭绝概率的迭代公式。

## 例：后代数为 0 或 2 的分枝过程

设每个个体以概率 $1/4$ 没有后代，以概率 $3/4$ 有两个后代，起始只有一个个体。生成函数为 $f(s)=1/4+3s^2/4$，方程 $s=f(s)$ 在 $[0,1]$ 中有根 $1/3$ 和 $1$。逐代灭绝概率从 $0$ 开始迭代，始终不超过 $1/3$，最终趋于较小根 $1/3$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.3.4，第 230–232 页，式 (4.3.4)、Lemma 4.3.9、Theorems 4.3.10–4.3.12。

[^2]: Steven P. Lalley，[Branching Processes](https://galton.uchicago.edu/~lalley/Courses/312/Branching.pdf#page=5)，Definition 2、Propositions 3–4（subcritical、critical、supercritical 及固定点方程）。
