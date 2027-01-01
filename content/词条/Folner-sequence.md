---
title: "Følner 序列（Følner sequence）"
aliases:
  - "Følner 序列"
  - "Følner sequence"
  - "Følner 条件"
  - "Følner condition"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个有限集合通常不能在群的所有平移下保持不变。Følner 序列要求对每个固定的平移量，改变的部分所占比例趋于零。[^1]

## 定义

设 $G$ 是至多可数离散群，$F_n$ 为非空有限子集。若对每个 $g\in G$，
$$
\frac{|gF_n\triangle F_n|}{|F_n|}\longrightarrow0,
$$
则称 $(F_n)$ 为左 Følner 序列。§2.2 的版本还写明 $\bigcup_n F_n=G$，§2.8 的等价条件中不要求这一点。

## 例

在 $\mathbb Z$ 中，取 $F_n=\{-n,\ldots,n\}$。给定整数 $a$，当 $2n+1\ge |a|$ 时，平移后的对称差含 $2|a|$ 个点，故比例为 $2|a|/(2n+1)$。

## 有限集合上的一致要求

等价地，对每个有限集 $S\subseteq G$、每个 $\varepsilon>0$，可以找到一个非空有限集 $F$ 使上述比例对 $g\in S$ 同时不超过 $\varepsilon$。从序列出发可对有限多个平移同时取充分大的下标。反之，取递增有限集穷尽 $G$，误差依次取 $1/n$。若还要覆盖 $G$，每次可以将所得 $F$ 右平移，使其含指定的第 $n$ 个群元素，比例不变。见[可和群（Amenable group）](Amenable-group.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.2，第 321–324 页，Definition 2.2.8 及其前面的整数例子。§2.8，第 373–375 页，Theorem 2.8.1 的第三、第四项。
