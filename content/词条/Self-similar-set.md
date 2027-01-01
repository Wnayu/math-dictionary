---
title: "自相似集（Self-similar set）"
aliases:
  - "自相似集"
  - "Self-similar set"
  - "自相似分形"
  - "Self-similar fractal"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把集合按同一比例缩小后平移若干次，若恰能拼回原集合，就得到一种自相似结构。[^1]

## 等比例情形

设 $E\subset\mathbb R^n$ 非空紧致，$0<r<1$，$k\ge2$，对某些向量 $a_1,\ldots,a_k$ 有
$$
E=\bigcup_{j=1}^k(rE+a_j).
$$
若各部分两两不交，则
$$
\dim_M E=\frac{\log k}{\log(1/r)} .
$$

> [!proof]- 证明
> 设第一层各部分之间的最小距离为 $\delta>0$，原集合直径为 $D$。第 $m$ 层有 $k^m$ 个直径为 $Dr^m$ 的部分。两个不同部分在第 $j\le m$ 层首次分开时，相距至少 $\delta r^{j-1}\ge\delta r^{m-1}$。
>
> 所以半径 $Dr^m$ 的球至多需要 $k^m$ 个就能覆盖 $E$，而半径为 $\delta r^{m-1}/3$ 的球至少需要 $k^m$ 个。由[覆盖数（Covering number）](Covering-number.md)关于半径的单调性，几何尺度之间也得到相同的上下维数，代入[Minkowski 维数（Minkowski dimension）](Minkowski-dimension.md)定义即得。

## 例

四进制小数只允许用数字 $0,3$ 所得的紧集 $C$ 满足 $C=(C/4)\cup(C/4+3/4)$。两部分不交，因此维数为 $\log 2/\log4=1/2$。若允许重叠，同样的上界仍在，但下界的分离论证不再适用。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.15，第 294 页，Exercises 1.15.1–1.15.2。取原题等比例且各部分互不相交的情形。
