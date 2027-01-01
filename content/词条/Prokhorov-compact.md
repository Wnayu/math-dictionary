---
title: "紧空间上的 Prokhorov 定理（Prokhorov’s theorem on a compact space）"
aliases:
  - "紧空间上的 Prokhorov 定理"
  - "Prokhorov’s theorem on a compact space"
  - "Prokhorov 定理"
  - "Prokhorov’s theorem"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在紧度量空间上，概率测度列总能抽出弱收敛子列。紧性保证抽取极限后总质量仍为一。[^1]

## 定理

设 $X$ 是紧度量空间，$(\mu_n)$ 是 $X$ 上的 Borel 概率测度列。存在子列 $(\mu_{n_k})$ 和 $X$ 上的概率测度 $\mu$，使
$$
\int_X f\,d\mu_{n_k}\longrightarrow\int_X f\,d\mu
\qquad(f\in C(X,\mathbb R)).
$$
紧空间上 $C_0(X)=C(X)$，因此这里的[模糊收敛（Vague convergence）](Vague-convergence.md)与概率测度的[测度的弱收敛（Weak convergence of measures）](Weak-convergence-of-measures.md)一致。

> [!proof]- 证明
> 由 $C(X,\mathbb R)$ 的可分性，取可数稠密集 $(f_j)$。对每个 $j$，积分序列被 $\|f_j\|_\infty$ 控制，逐次抽取子列再取对角线，使各 $f_j$ 的积分沿同一子列收敛。
>
> 任意 $f$ 可由 $f_j$ 一致逼近，积分误差至多为 $\|f-f_j\|_\infty$，所以 $f$ 的积分沿此子列也收敛。极限给出正线性泛函 $I$，且 $I(1)=1$。由[正线性泛函的 Riesz 表示定理（Riesz representation theorem for positive linear functionals）](Riesz-representation-measure.md)，它由一个概率测度表示。

## 非紧空间

$\mathbb R$ 上 $\delta_n$ 的任何子列都没有概率测度弱极限。若 $X$ 局部紧、$\sigma$ 紧且可度量，并且 $(\mu_n)$ 满足[紧性（Tightness）](Tightness.md)，则仍有子列弱收敛到 $X$ 上的概率测度。紧性条件是对每个 $\varepsilon>0$ 存在同一个紧集 $K\subset X$，使 $\sup_n\mu_n(X\setminus K)\le\varepsilon$。

> [!proof]- 证明思路
> 在非紧情形，把每个 $\mu_n$ 延拓为[一点紧化（One-point compactification）](Compactification.md)上的概率测度，给无穷远点质量零。该紧化可度量，因 $X$ 是可数个紧度量子集的并而可分，且无穷远点可由紧集穷竭构造可数邻域基。
>
> 取紧化上的弱收敛子列。对上述闭集 $K$，极限测度满足 $\mu(K)\ge\limsup_k\mu_{n_k}(K)\ge1-\varepsilon$，故无穷远点的质量为零。对 $X$ 上有界连续函数 $f$，取 $0\le\varphi\le1$ 紧支集连续且在 $K$ 上为一。$\varphi f$ 延拓为紧化上的连续函数，原积分与截断积分之差至多为 $\varepsilon\|f\|_\infty$，由此得到 $X$ 上的弱收敛。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 170–171 页，Proposition 1.10.20 和 Corollaries 1.10.21–1.10.22，非紧情形见 Exercise 1.10.29。
