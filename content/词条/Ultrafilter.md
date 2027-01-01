---
title: "超滤子（Ultrafilter）"
aliases:
  - "超滤子"
  - "Ultrafilter"
  - "滤子"
  - "Filter"
  - "超滤子引理"
  - "Ultrafilter lemma"
  - "万能网"
  - "Universal net"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



滤子描述哪些集合被视为最终包含所考察的对象。超滤子还对每个子集及其补集作出唯一选择。[^1]

## 定义

集合 $X$ 上的滤子（filter）是非空族 $\mathcal F\subseteq 2^X$，满足 $\varnothing\notin\mathcal F$，对有限交封闭，并且 $A\in\mathcal F$ 且 $A\subseteq B\subseteq X$ 时 $B\in\mathcal F$。若每个 $A\subseteq X$ 与 $X\setminus A$ 恰有一个属于 $\mathcal F$，就称 $\mathcal F$ 为超滤子。

例如固定 $x\in X$，所有含 $x$ 的子集构成一个超滤子。自然数集上所有余有限集构成滤子，却不能在奇数集和偶数集之间作出上述选择。

## 超滤子引理

每个滤子都包含在某个超滤子中。

> [!proof]- 证明
> 将包含原滤子的所有滤子按包含排序。非空链上滤子的并仍为滤子，空链可取原滤子为上界。由[Zorn 引理（Zorn’s lemma）](Zorn-lemma.md)存在极大滤子 $\mathcal U$。
>
> 若 $A\notin\mathcal U$ 且每个 $B\in\mathcal U$ 都与 $A$ 相交，则所有包含某个 $A\cap B$ 的集合构成一个真扩大 $\mathcal U$ 的滤子，矛盾。所以某个 $B$ 与 $A$ 不交，故 $X\setminus A\in\mathcal U$。

## 万能网

称[网（Net）](Net.md) $(x_\alpha)$ 为万能网（universal net），若对每个 $A\subseteq X$，它最终落在 $A$ 中或最终落在 $X\setminus A$ 中。此时所有最终包含该网的集合构成超滤子。紧空间中的万能网必收敛。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.8，第 112–113、122 页，Exercises 1.8.4–1.8.7、Definition 1.8.17 和 Exercise 1.8.22。超滤子的二择一条件对所有子集取量词。
