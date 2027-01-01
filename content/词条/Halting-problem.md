---
title: "停机问题（Halting problem）"
aliases:
  - "停机问题"
  - "Halting problem"
  - "Turing 停机定理"
  - "Turing halting theorem"
  - "不可判定性"
  - "Undecidability"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



停机问题要求对给定程序判定它是否会在有限步内停止，并且要求判定过程本身对每个输入都停止。[^1]

## 定理

不存在一个总能在有限时间内正确判断任意无输入程序是否停机的算法。带输入的形式同样不可判定。

> [!proof]- 证明
> 若能判定无输入程序，就可以把给定程序 $P$ 和固定输入 $x$ 写进一个新的无输入程序中，从而得到判定 $P(x)$ 是否停机的算法 $H(P,x)$。
>
> 构造程序 $D(P)$，若 $H(P,P)$ 回答停机就永远循环，否则立刻停机。把 $D$ 自身的编码作为输入，$D(D)$ 停机当且仅当它不停机，矛盾。

## 有限步模拟

给定步数上界 $N$，判断程序是否在 $N$ 步以内停机只需有限模拟。困难在于不存在一个对所有程序都有效且能由程序本身算出的统一截止办法。另见[忙海狸函数（Busy Beaver function）](Busy-beaver.md)和[对角论证（Diagonal argument in set theory）](Diagonal-argument.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.15，第 528–530 页，Theorem 3.15.22 的无输入程序版本。
