---
title: "分布的支集（Support of a distribution）"
aliases:
  - "分布的支集"
  - "Support of a distribution"
  - "分布的支撑"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



[分布（Distribution in analysis）](Distribution-analysis.md)的支集记录它在哪些位置不能局部消失。分布的支集可能只有一个点，例如取点值和取该点导数都只能探测到该点附近的信息。[^1]

## 定义

称 $T$ 在开集 $U$ 上为零，如果每个支集包含于 $U$ 的试验函数 $\varphi$ 都满足 $\langle\varphi,T\rangle=0$。定义
$$
\operatorname{supp}T=\mathbb R^d\setminus
\bigcup\{U:U\text{ 开，且 } T \text{ 在 }U\text{ 上为零}\}.
$$
这个闭集也是所有能支撑 $T$ 的闭集的交。这里说 $T$ 支撑在 $K$ 上，是指凡在 $K$ 的某开邻域上恒为零的 $\varphi$ 都被 $T$ 映到零。

## 从局部到整体

若试验函数的支集与 $\operatorname{supp}T$ 不交，用有限个使 $T$ 为零的开集覆盖该紧支集，再取相应的光滑[单位分解（Partition of unity）](Partition-of-unity.md)，就能将试验函数写成有限个各自被映到零的试验函数之和。

## 例

在实线上，$\operatorname{supp}\delta'_0=\{0\}$。任一避开 $0$ 的开集上的试验函数在原点导数为零。反过来，在 $0$ 的任一开邻域内可取 $\varphi(x)=x\chi(x)$，其中 $\chi$ 支集在邻域内并在原点附近等于 $1$，则 $\langle\varphi,\delta'_0\rangle=-1$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 249、251–252 页，分布支集的定义和相关习题。
