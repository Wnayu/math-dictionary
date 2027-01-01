---
title: "可观测量（Observable）"
aliases:
  - "可观测量"
  - "Observable"
  - "可观测信息"
  - "Observable information"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



观测一个随机变量时，可以知道哪些事件发生了？在概率论中，这个问题由可观测量生成的 $\sigma$ 代数来表述。[^1]

## 定义

设 $f_\alpha:X\to(Y_\alpha,\mathcal Y_\alpha)$ 是一族映射。把它们视作可观测量时，观测提供的信息为
$$
\sigma(f_\alpha:\alpha\in I)
=\sigma\{f_\alpha^{-1}(B):\alpha\in I,\ B\in\mathcal Y_\alpha\}.
$$
这是使所有 $f_\alpha$ 都可测的最小 $\sigma$ 代数，见[生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)。若已有底空间的 $\sigma$ 代数，通常要求每个观测对它可测。

## 例

掷两次硬币，记正面为 $1$，反面为 $0$。若只知道两次结果之和，就能判断是否恰好出现一次正面，却不能判定第一次是否为正面。前一个事件是 $\{(0,1),(1,0)\}$，后一个事件把这两个具有相同观测值的结果分开了。

## 随时间增加的信息

对随机过程 $(X_t)$，把截至 $t$ 的观测合在一起，得到 $\mathcal F_t=\sigma(X_s:s\le t)$。因为可用的观测随时间增加，$(\mathcal F_t)$ 是[滤过（Filtration）](Filtration.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.1，第 4 页，Example 1.1.7、Remark 1.1.8。
