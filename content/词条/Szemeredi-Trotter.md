---
title: "Szemerédi–Trotter 定理（Szemerédi–Trotter theorem）"
aliases:
  - "Szemerédi–Trotter 定理"
  - "Szemerédi–Trotter theorem"
  - "点线关联"
  - "Point-line incidence"
  - "关联数"
  - "Incidence count"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



设 $P$ 为实平面上 $m$ 个不同的点，$L$ 为 $n$ 条不同的直线。一个关联是满足 $p\in\ell$ 的二元组 $(p,\ell)\in P\times L$。[^1]

## 定理

记 $I(P,L)$ 为所有关联组成的集合，则存在绝对常数 $C$ 使
$$
|I(P,L)|\le C(m^{2/3}n^{2/3}+m+n).
$$
若 $m=n$，主项量级为 $n^{4/3}$。证明的一种办法是用[平面胞腔分解（Cell decomposition in the plane）](Cell-decomposition.md)做局部计数。

## 仅用两点决定一条直线能得到什么

> [!proof]- 初等上界
> 设 $a_\ell=|P\cap\ell|$，则 $\sum_\ell a_\ell(a_\ell-1)\le m(m-1)$，因为有序的两个不同点至多决定一条直线。Cauchy–Schwarz 不等式给出
> $$
> |I|^2\le n\sum_\ell a_\ell^2\le n(m^2+|I|).
> $$
> 解二次不等式得 $|I|\le m\sqrt n+n$。对两条不同直线至多交于一点作同样计数得 $|I|\le n\sqrt m+m$。

## 格点例子

取整点 $1\le x\le N$、$1\le y\le2N^2$，再取直线 $y=ax+b$，其中 $1\le a\le N$、$1\le b\le N^2$ 均为整数。点数为 $2N^3$，线数为 $N^3$，每条线恰好经过其中 $N$ 个点。因此有 $N^4$ 个关联，达到了主项的量级。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.6，第 430–435 页，式 (3.28)–(3.30) 和说明最优量级的格点例子。
