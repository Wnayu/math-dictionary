---
title: "Arzelà–Ascoli 定理（Arzelà–Ascoli theorem）"
aliases:
  - "Arzelà–Ascoli 定理"
  - "Arzelà–Ascoli theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



要从函数列中选出一致收敛的子列，可以把问题分成逐点的相对紧性以及对自变量变化的共同控制。[^1]

## 定理

设 $X$ 为紧度量空间，$Y$ 为度量空间。在连续函数空间 $C(X,Y)$ 上取一致距离 $d_\infty(f,g)=\sup_{x\in X}d_Y(f(x),g(x))$。函数族 $\mathcal F\subseteq C(X,Y)$ 的闭包紧致，当且仅当它逐点相对紧且[等度连续（Equicontinuous）](Equicontinuity.md)。此处还可将等度连续换成一致等度连续。

## 有限维值域

若 $Y=\mathbb R^m$，逐点相对紧等价于逐点有界。因此逐点有界且等度连续的函数列必有一致收敛到连续函数的子列。

> [!proof]- 证明思路
> 取 $X$ 的可数稠密子集。在每个稠密点处依次选出收敛子列，再取对角子列。由等度连续性和紧致性，可取有限多个稠密点，使所有函数在每个点的相应邻域内振幅小于 $\varepsilon/3$，且这些邻域覆盖 $X$。
>
> 对角子列在这有限多点上同时满足 Cauchy 条件。用三角不等式把任一点的差估计为两项局部振幅和一项稠密点处的差，即得一致 Cauchy 性。由 $\mathbb R^m$ 完备得到一致极限。

## 例

若 $f_n(0)=0$ 且在 $[0,1]$ 上对每个 $n$ 有 $|f_n(x)-f_n(y)|\le2|x-y|$，则 $|f_n(x)|\le2$，并且所有函数共用同一连续性估计，故存在一致收敛的子列。

## 在紧子集上一致收敛

设 $X$ 为局部紧、$\sigma$ 紧的 Hausdorff 空间。若连续实函数列 $(f_n)$ 等度连续且逐点有界，则存在子列在每个紧子集上一致收敛到同一个连续函数。

> [!proof]- 证明思路
> 用相对紧开集覆盖 $X$，再利用 $\sigma$ 紧性选出可数子覆盖 $(U_j)$。令 $K_m=\bigcup_{j\le m}\overline{U_j}$。每个紧集都包含在某个 $K_m$ 中。
>
> 在每个 $K_m$ 上，对任意 $\varepsilon>0$，选有限个邻域覆盖它，使函数族的每个成员在每个邻域内的振幅都小于 $\varepsilon$。每个邻域取一点，函数在这些点上的取值向量组成有界集。将这些向量按有限个半径 $\varepsilon$ 的球分组，每组挑一个函数，便得到一致范数下半径 $4\varepsilon$ 的有限覆盖。于是限制到 $K_m$ 的函数族全有界。
>
> 由 $C(K_m,\mathbb R)$ 完备，在每个 $K_m$ 上逐次取一致收敛子列，再取对角子列。各极限在交叠处相等，且 $U_j$ 覆盖 $X$，故拼成连续函数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.8，第 125–127 页，Theorem 1.8.23、Corollary 1.8.25 及 Exercise 1.8.30。第一段证明针对紧度量空间和有限维值域。
