---
title: "Hausdorff 容量（Hausdorff content）"
aliases:
  - "Hausdorff 容量"
  - "Hausdorff content"
  - "Hausdorff 含量"
  - "无限制 Hausdorff 容量"
  - "Unlimited Hausdorff content"
  - "二进 Hausdorff 容量"
  - "Dyadic Hausdorff content"
  - "二进立方体"
  - "Dyadic cube"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



[覆盖数（Covering number）](Covering-number.md)要求所有球具有同一半径。Hausdorff 容量允许球的大小不同，给每个球赋予半径的一个幂作为代价。[^1]

## 定义

给定 $s\ge0$、$0<\delta\le\infty$，定义
$$
h_{s,\delta}(E)=
\inf\left\{\sum_j r_j^s:E\subseteq\bigcup_j B(x_j,r_j),\quad 0<r_j\le\delta\right\}.
$$
取下确界时用至多可数个开球。$\delta=\infty$ 时没有半径限制。令 $\delta\downarrow0$ 所得极限是[Hausdorff 测度（Hausdorff measure）](Hausdorff-measure.md)的外测度。

## 区间的计算

若 $a<b$ 且 $0<s\le1$，则 $h_{s,\infty}([a,b])=((b-a)/2)^s$。

> [!proof]- 证明
> 取中点为球心、半径略大于 $(b-a)/2$，得到上界。任意覆盖都满足 $b-a\le 2\sum_j r_j$，且 $(\sum_j r_j)^s\le\sum_j r_j^s$，从而下界也成立。

## 二进立方体

在 $[0,1)^n$ 内，也可以使用由各坐标区间 $[j2^{-k},(j+1)2^{-k})$ 组成的立方体，以边长的 $s$ 次幂作为代价。固定最低层数限制了最大边长。每个立方体恰分成 $2^n$ 个下一层立方体，这一结构可用于[Frostman 引理（Frostman's lemma）](Frostman-lemma.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.15，第 299–300、307 页，无限制及有限尺度的覆盖定义和 Lemma 1.15.7 证明中的二进制立方体。
