---
title: "拓扑空间（Topological space）"
aliases:
  - "拓扑空间"
  - "Topological space"
  - "拓扑"
  - "开集"
  - "闭集"
  - "邻域"
  - "拓扑基"
  - "第二可数"
  - "Hausdorff空间"
  - "紧致"
  - "局部紧致"
  - "稠密"
  - "无处稠密"
  - "完美集"
  - "连通"
  - "全不连通"
  - "Topology"
  - "Open set"
  - "Closed set"
  - "Neighborhood"
  - "Topological base"
  - "Subbase"
  - "Second countable"
  - "Compactness"
  - "Local compactness"
  - "Dense set"
  - "Nowhere dense"
  - "Perfect set"
  - "Connected"
  - "Totally disconnected"
  - "离散拓扑"
  - "Discrete topology"
type: concept
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 4
verified: false
---



拓扑指定哪些集合是开集。[Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)由这些开集生成；[测度的正则性（Regularity of measures）](Regularity-of-measures.md)则用开集和紧集逼近可测集。[^4][^1]

## 定义

集合 $X$ 上的拓扑（topology）是一个子集族 $\mathcal T\subseteq 2^X$，满足以下条件。$\varnothing,X\in\mathcal T$；任意多个成员的并仍在 $\mathcal T$ 中；有限多个成员的交仍在 $\mathcal T$ 中。二元组 $(X,\mathcal T)$ 称为拓扑空间（topological space），$\mathcal T$ 的成员称为开集（open set）。集合 $F$ 称为闭集（closed set），若 $X\setminus F$ 是开集。这里 $2^X$ 是[幂集（Power set）](Set-algebra.md)。[^2][^4]

集合 $N\subseteq X$ 是点 $x$ 的邻域（neighborhood），若存在开集 $U$ 使 $x\in U\subseteq N$；邻域本身不必开。若 $N$ 同时是开集，则称开邻域（open neighborhood）。这里采用 Folland 的邻域约定。个人笔记中的 neighbourhood 专指开邻域。[^5][^2]

离散拓扑（discrete topology）是 $\mathcal T=2^X$，即每个子集都是开集；等价地，每个单点集都是开集。带离散拓扑的空间称离散空间（discrete space）。[^4][^5]

对 $A\subseteq X$，内部（interior）、闭包（closure）和边界（boundary）分别定义为
$$
A^\circ=\bigcup\{U\in\mathcal T:U\subseteq A\},\qquad
\overline A=\bigcap\{F\supseteq A:F\text{ 为闭集}\},\qquad
\partial A=\overline A\setminus A^\circ.
$$
等价地，$x\in\overline A$ 当且仅当 $x$ 的每个开邻域都与 $A$ 相交。内部、闭包和边界均相对于指定的环境空间 $X$ 而言。[^4][^5]

## 例：两个单点集的闭包

令 $X=\{a,b\}$，开集只有 $\varnothing,\{a\},X$。因为 $b$ 的每个开邻域都包含 $a$，故 $\overline{\{a\}}=X$，但 $\overline{\{b\}}=\{b\}$。这个拓扑不来自任何度量。若存在这样的度量，半径 $d(a,b)/2$ 的开球就能把两个点分开。

## 拓扑基与第二可数性

拓扑基（base）是开集族 $\mathcal U\subseteq\mathcal T$，使每个开集都是 $\mathcal U$ 中一些成员的并。等价地，对每个开集 $O$ 和 $x\in O$，存在 $U\in\mathcal U$ 使 $x\in U\subseteq O$。若存在可数拓扑基，则称 $X$ 第二可数（second countable）。例如 $\mathbb R^n$ 中有理中心、有理正半径的[开球（Open ball）](Metric-space.md)组成可数基。[^4][^5]

拓扑子基（sub-base）是开集族 $\mathcal S$，其所有有限交组成一个拓扑基；空交规定为 $X$。给定任意子集族，包含它的最小拓扑称为它生成的拓扑，由这些有限交的任意并组成。拓扑生成允许任意并，与[生成 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)的可数集合运算须加以区别。[^4][^5]

## 子空间、积空间与连续性

$A\subseteq X$ 的子空间拓扑（relative topology 或 subspace topology）为 $\{A\cap U:U\in\mathcal T\}$。例如 $[0,1/2)$ 在 $[0,1]$ 的子空间拓扑中是开集，虽然它不是 $\mathbb R$ 中的开集。[^2][^5]

给定拓扑空间族 $(X_i,\mathcal T_i)_{i\in I}$，积拓扑（product topology）是 $\prod_{i\in I}X_i$ 上使所有坐标投影 $\pi_i((x_j)_{j\in I})=x_i$ 连续的最小拓扑。它以 $\pi_i^{-1}(U)$（$U\in\mathcal T_i$）为子基，以有限多个这样的集合的交为基。与可测结构的联系见[乘积 σ-代数（Product sigma-algebra）](Product-sigma-algebra.md)。[^1][^4]

映射 $f:X\to Y$ 连续（continuous），指每个 $Y$ 中的开集 $V$ 的原像 $f^{-1}(V)$ 都在 $X$ 中开；原像的定义见[可测函数（Measurable function）](Measurable-function.md)。在度量空间中等价的 $\varepsilon$–$\delta$ 定义，以及一致连续和 Lipschitz 连续的定义，见[度量空间（Metric space）](Metric-space.md)。[^4]

## Hausdorff 性、紧致性与局部紧致性

$X$ 是 Hausdorff 空间（Hausdorff space），指任意不同的 $x,y\in X$ 有互不相交的开邻域。所有[度量空间（Metric space）](Metric-space.md)都满足此性质。[^4][^3]

开覆盖（open cover）是开集族 $\{U_i\}_{i\in I}$，满足 $K\subseteq\bigcup_{i\in I}U_i$。集合 $K\subseteq X$ 紧致（compact），指每个开覆盖都含有限子覆盖，即存在有限多个指标 $i_1,\ldots,i_m$ 使 $K\subseteq\bigcup_{j=1}^mU_{i_j}$。本文“紧集”与“紧致集”同义。$\mathbb R^n$ 中紧集恰为闭且[有界（Bounded）](Metric-space.md)的集合；一般度量空间中仅闭且有界不足以保证紧致。[^3][^2][^5]

局部紧致（locally compact）指每个点都有一个紧邻域，即对每个 $x$ 存在开集 $U$ 和紧集 $K$ 使 $x\in U\subseteq K$。在 Hausdorff 空间中，这也等价于每点有闭包紧致的开邻域。事实上紧集在 Hausdorff 空间中闭，故 $\overline U\subseteq K$ 是紧集的闭子集，从而紧致。[^2][^5] 局部紧致描述拓扑；[局部有限测度（Locally finite measure）](Regularity-of-measures.md)则要求每个点存在有限测度的邻域。

## 稠密集、完美集与连通性

$D\subseteq X$ 稠密（dense），指 $\overline D=X$，等价地，$X$ 的每个非空开集都与 $D$ 相交。$A$ 无处稠密（nowhere dense），指 $(\overline A)^\circ=\varnothing$。例如 $\mathbb Q$ 在 $\mathbb R$ 中稠密，它的闭包的内部是整个 $\mathbb R$。[^4][^5]

$x\in A$ 是 $A$ 的孤立点（isolated point），若存在环境空间的开集 $U$ 使 $U\cap A=\{x\}$。称闭且没有孤立点的集合为完美集（perfect set）。[^6] [Cantor 集（Cantor set）](Cantor-set.md)是完美且无处稠密的集合；这些性质本身没有指定集合的测度。[^5]

$X$ 连通（connected），指不能写成两个互不相交的非空开集的并。子集的连通性采用子空间拓扑。$X$ 全不连通（totally disconnected），指每个连通子集至多含一个点。例如标准 Cantor 集全不连通，但没有孤立点；全不连通不等于离散。[^5]

## 相关词条

[度量空间（Metric space）](Metric-space.md) · [Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md) · [测度的正则性（Regularity of measures）](Regularity-of-measures.md) · [测度的支撑（Support of a measure）](Support-of-a-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，§1.1，第 3–4 页，Example 1.10、Exercise 1.11。

[^2]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，附录 A，§A.1.1，第 184 页，Relative topology and compactness。

[^3]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§1.2，第 3–5 页，Remark 1.3、Proposition 1.4。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订草稿，第 77、82–84、87 页，Definitions 1.6.6、1.6.10、1.6.15、1.6.26。第 113–118 页，Definitions 1.8.4（Base）、1.8.8（Sub-base）、1.8.11（Product spaces）。

[^5]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§4.1，第 113–118 页，neighborhood、boundary、nowhere dense、second countable 和 Exercise 10（连通性）。§§4.4–4.5，第 128–132 页，compact、locally compact。第 38 页，Proposition 1.22（Cantor 集）。

[^6]: Gabor Toth，*Elements of Real Analysis: History and Foundations*，[Cantor 集的讨论，脚注 14](https://math.camden.rutgers.edu/files/Real_Analysis.pdf#page=19)（perfect set）。
