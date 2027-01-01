---
title: "较粗的 σ-代数（Coarser sigma-algebra）"
aliases:
  - "较粗的 σ-代数"
  - "Coarser sigma-algebra"
  - "较细的 σ-代数"
  - "Finer sigma-algebra"
type: concept
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在同一个样本空间上，一次观测只能分辨部分事件。比较两次观测能分辨哪些事件，可以直接比较相应的[σ-代数（Sigma-algebra）](Sigma-algebra.md)。[^1]

## 定义

设 $\mathcal A,\mathcal B$ 是集合 $X$ 上的两个 $\sigma$-代数。若 $\mathcal A\subseteq\mathcal B$，称 $\mathcal A$ 比 $\mathcal B$ 粗（coarser），也称 $\mathcal B$ 比 $\mathcal A$ 细（finer）。这一约定允许相等。等价地，恒等映射
$$
\operatorname{id}_X\colon(X,\mathcal B)\longrightarrow(X,\mathcal A)
$$
是[可测映射（Measurable map）](Measurable-function.md)，因为每个 $A\in\mathcal A$ 的原像就是 $A$。

给定映射 $f:X\to Y$ 和 $Y$ 上的 $\sigma$-代数 $\mathcal Y$，使 $f$ 可测的最粗 $\sigma$-代数是拉回（pullback）$f^{-1}\mathcal Y=\{f^{-1}(E):E\in\mathcal Y\}$。多项观测对应这些拉回的[上确界（Join of sigma-algebras）](Generated-sigma-algebra.md)。

## 例

取 $X=\{1,2,3,4\}$。只记录奇偶性得到 $\mathcal A=\{\varnothing,X,\{1,3\},\{2,4\}\}$。只记录数是否大于 $2$ 得到 $\mathcal B=\{\varnothing,X,\{1,2\},\{3,4\}\}$。二者互不包含。两项观测合在一起能分辨每个单点，所以 $\mathcal A\vee\mathcal B=2^X$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.1，第 3–4 页，Example 1.1.4 及 Example 1.1.7 后对可观测量的讨论。下文的四点空间用于说明包含关系。
