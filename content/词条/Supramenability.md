---
title: "超可和性（Supramenability）"
aliases:
  - "超可和性"
  - "Supramenability"
  - "超可和群"
  - "Supramenable group"
  - "次指数增长"
  - "Subexponential growth"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



让 $G$ 以左乘作用于自身。若 $G$ 的任何非空子集都不具有有限的[悖论分解（Paradoxical decomposition）](Paradoxical-decomposition.md)，称 $G$ 超可和。[^1]

## 增长的限制

称 $G$ 具有次指数增长，若对每个非空有限集 $S\subset G$，
$$
\lim_{n\to\infty}|S^n|^{1/n}=1.
$$
这里 $S^n$ 是由 $S$ 中 $n$ 个元素相乘得到的集合。次指数增长排除了任何非空子集的有限悖论分解。

> [!proof]- 证明
> 若某非空 $E$ 有这样的分解，便有两个从 $E$ 到自身的分片左平移单射，且像不相交。令 $S$ 收集两者用到的所有平移量。固定一点 $x\in E$，对它依次施加 $n$ 次这两种映射中的任一种，共得 $2^n$ 个不同的点，因为最后一次选择可由像所在的部分恢复，再用单射性逐步回推。
>
> 所有这些点都在 $S^nx$ 中，故 $|S^n|\ge2^n$，与次指数增长矛盾。

## 与可和性的区别

含两个自由半群生成元的群不超可和。平面保向刚体运动群包含这样的自由半群，但其可数子群作为交换群的扩张仍可和。关于自由半群的判别见[乒乓引理（Ping-pong lemma）](Ping-pong-lemma.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.2，第 324–327 页，关于超可和性的定义、Lemma 2.2.14 及平面运动群的例子。
