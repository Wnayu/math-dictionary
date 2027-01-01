---
title: "赋范空间的完备化（Completion of a normed space）"
aliases:
  - "赋范空间的完备化"
  - "Completion of a normed space"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



要给一个赋范空间中的每个 Cauchy 列补上极限，可以把原空间等距嵌入一个完备空间，并要求其像稠密。[^1]

## 定义

设 $X$ 为[赋范空间（Normed space）](Normed-space.md)。它的完备化是一对 $(\widehat X,j)$，其中 $\widehat X$ 是 Banach 空间，$j:X\to\widehat X$ 是线性等距嵌入，且 $\overline{j(X)}=\widehat X$。

若 $(Y,k)$ 也是完备化，则存在唯一的满射线性等距映射 $U:\widehat X\to Y$ 使 $Uj=k$。

> [!proof]- 唯一性的证明
> 对 $z\in\widehat X$，取 $j(x_n)\to z$，定义 $Uz=\lim_n k(x_n)$。由于两个嵌入均保持距离，右侧是 Cauchy 列的极限，且不依赖逼近列。传递到极限得到线性与等距性。像完备而闭，又包含稠密子集 $k(X)$，因此为整个 $Y$。连续性与 $j(X)$ 的稠密性保证唯一性。

## 例

令 $c_c(\mathbb N)$ 为只有有限项非零的序列，赋予 $\|x\|_\infty=\sup_n|x_n|$。其完备化是趋于零的序列组成的 $c_0(\mathbb N)$。若 $x\in c_0$，保留前 $N$ 项的截断误差为 $\sup_{n>N}|x_n|\to0$。反过来，若 $x$ 能被有限支撑序列一致逼近，则对每个 $\varepsilon>0$，有充分大的 $N$ 使 $n>N$ 时 $|x_n|<\varepsilon$。因此 $c_0$ 是完备空间 $\ell^\infty$ 中 $c_c$ 的闭包。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.5，第 65–66 页，关于完备化及有限支撑序列的习题。下文展开截断逼近。
