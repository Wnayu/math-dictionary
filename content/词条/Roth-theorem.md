---
title: "Roth 定理（Roth’s theorem）"
aliases:
  - "Roth 定理"
  - "Roth’s theorem"
  - "三项等差数列"
  - "Three-term arithmetic progression"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对每个固定 $\delta>0$，充分长的整数区间中，密度至少为 $\delta$ 的集合一定含有非平凡三项等差数列。[^1]

## 定理

若 $N$ 足够大，$A\subseteq\{1,\ldots,N\}$ 且 $|A|\ge\delta N$，则存在整数 $a$ 和 $r>0$ 使 $a,a+r,a+2r$ 全属于 $A$。

> [!proof]- 从角点定理推出
> 对整数 $t$ 置 $B_t=\{(x,y)\in[N]^2:x+2y+t\in A\}$。每个 $(x,y)$ 恰有 $|A|$ 个合适的 $t$，所以 $\sum_t|B_t|=N^2|A|$。可能的平移量在 $1-3N$ 与 $N-3$ 之间，少于 $4N$ 个，故某个 $B_t$ 的密度至少为 $\delta/4$。
>
> 用[角点定理（Corners theorem）](Corners-theorem.md)得到步长 $r\ne0$ 的角点。其三点在映射 $(x,y)\mapsto x+2y+t$ 下的像分别为 $a,a+r,a+2r$，均属于 $A$。若 $r<0$ 则倒序排列。

## 关于非平凡性

取 $r=0$ 可在任何非空集合中得到三个相同的数。定理要求三项互异。证明中步长非零来自角点定理的这一条件。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.1，第 551–553 页，Theorem 4.1.3。下文用平移平均处理映射后的密度。
