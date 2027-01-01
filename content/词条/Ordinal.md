---
title: "序数（Ordinal）"
aliases:
  - "序数"
  - "Ordinal"
  - "后继序数"
  - "Successor ordinal"
  - "良序集的表示"
  - "Representation of the well-ordered sets"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



两个良序集可以由完全不同的元素组成，却有相同的次序结构。序数给每种这样的结构选出一个确定的代表。[^1]

## 定义

序数是满足下列条件的[良序集（Well-ordered set）](Well-ordered-set.md) $\alpha$。
$$
x=\{y\in\alpha:y<x\}\qquad(x\in\alpha).
$$
因此严格次序与属于关系一致。$0=\varnothing$，后继序数（successor ordinal）定义为 $\alpha+1=\alpha\cup\{\alpha\}$。例如 $1=\{0\}$，$2=\{0,1\}$。

## 良序集的表示

Tao 称一个指派 $\rho$ 为良序集的表示（representation），若 $\rho(X)$ 与 $X$ 序同构，并且当 $X$ 同构于 $Y$ 的某个初段时，$\rho(X)$ 是 $\rho(Y)$ 的子集，次序由后者诱导。

每个良序集恰与一个序数序同构。把它记作 $\operatorname{ord}(X)$ 就得到一种表示。任意两个序数按包含关系可比较。不过，所有序数不能组成一个集合。

> [!proof]- 为什么不能取所有序数的集合
> 假设有集合 $S$ 包含所有序数并且其每个元素都是序数。令 $\beta=\bigcup S$。由序数的并仍为序数可知 $\beta+1$ 也是序数，故 $\beta+1\in S$。于是 $\beta\in\beta+1\subseteq\bigcup S=\beta$，与序数上的严格次序非自反矛盾。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.4，第 343–349 页，Definitions 2.4.16、2.4.19 和 Theorems 2.4.21、2.4.24。
