---
title: "Hilbert 空间的伴随算子（Hilbert space adjoint）"
aliases:
  - "Hilbert 空间的伴随算子"
  - "Hilbert space adjoint"
  - "伴随算子"
  - "Adjoint operator"
  - "酉变换"
  - "Unitary transformation"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若一个有界线性算子出现在内积的第一个位置，可以用它的伴随把作用转到第二个位置。[^1]

## 定义

令 $T:H\to K$ 为两个同标量域的 Hilbert 空间之间的[有界线性映射（Bounded linear map）](Normed-space.md)。伴随算子 $T^\dagger:K\to H$ 由下式唯一确定。
$$
\langle Tx,y\rangle_K=\langle x,T^\dagger y\rangle_H
\quad(x\in H,\ y\in K).
$$
这里内积对第一变量线性。若 $T^\dagger T=I_H$ 且 $TT^\dagger=I_K$，复空间中称 $T$ 为酉变换（unitary transformation），实空间中称为正交变换（orthogonal transformation）。

> [!proof]- 伴随算子的存在性和唯一性
> 固定 $y$，泛函 $x\mapsto\langle Tx,y\rangle_K$ 线性且范数不超过 $\|T\|\|y\|$。由[Hilbert 空间的 Riesz 表示定理（Riesz representation theorem for Hilbert spaces）](Riesz-Hilbert.md)，它有唯一的表示向量 $T^\dagger y$。内积对第二变量共轭线性，两边的共轭因子相同。由唯一性可知 $y\mapsto T^\dagger y$ 线性，且 $\|T^\dagger y\|\le\|T\|\|y\|$。
>
> 再对定义式取共轭可得 $(T^\dagger)^\dagger=T$，交换两者得到 $\|T^\dagger\|=\|T\|$。

## 例

在 $\mathbb C$ 上取 $Tz=iz$，则 $T^\dagger z=-iz$。若 $\ell$ 为复线性泛函，[转置（Transpose）](Transpose-linear-map.md)满足 $T^*\ell=\ell\circ T=i\ell$。前一个作用在 Hilbert 空间上，后一个作用在复对偶空间上。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 56–57 页，Exercises 1.4.15–1.4.17 及其间的注记。下文的复数乘法例子用来区分转置与伴随。
