---
title: "Hilbert 空间的 Riesz 表示定理（Riesz representation theorem for Hilbert spaces）"
aliases:
  - "Hilbert 空间的 Riesz 表示定理"
  - "Riesz representation theorem for Hilbert spaces"
  - "Riesz 表示定理（Hilbert 空间）"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在 Hilbert 空间上，给定一个连续线性泛函，求一个向量使得与它取内积恰好等于该泛函。[^1]

## 定理

设 $H$ 为实或复[Hilbert 空间（Hilbert space）](Inner-product-space.md)，内积对第一变量线性。对每个[有界线性泛函（Bounded linear functional）](Bounded-linear-functional.md) $\lambda:H\to\mathbb K$，其中 $\mathbb K$ 为相应标量域，存在唯一的 $v\in H$ 使
$$
\lambda(x)=\langle x,v\rangle\quad(x\in H),\qquad \|\lambda\|=\|v\|.
$$
在复空间中，$v\mapsto\lambda_v$ 对标量是共轭线性的。

> [!proof]- 证明
> 零泛函取 $v=0$。否则取 $u$ 使 $\lambda(u)=1$。令 $M=\ker\lambda$，这是闭线性子空间。将 $u$ 减去其在 $M$ 上的[正交投影（Orthogonal projection）](Inner-product-space.md)，得到 $w\perp M$ 且 $\lambda(w)=1$。
>
> 对每个 $x$，$x-\lambda(x)w\in M$，故 $\langle x,w\rangle=\lambda(x)\|w\|^2$。取 $v=w/\|w\|^2$ 即可。若有两个表示向量，将它们之差代入两个表示式相减，得其范数为零。由 Cauchy–Schwarz 不等式有 $\|\lambda\|\le\|v\|$，在 $v\ne0$ 时取 $x=v/\|v\|$ 得到等号。

## 例

在 $L^2([0,1])$ 中，$\lambda(f)=\int_0^1 t f(t)\,dt$ 的表示向量是 $v(t)=t$，因此 $\|\lambda\|=(\int_0^1t^2\,dt)^{1/2}=1/\sqrt3$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 55–56 页，Theorem 1.4.13 及 Remark 1.4.15。下文由核的正交补导出表示向量。
