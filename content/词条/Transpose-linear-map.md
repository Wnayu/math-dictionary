---
title: "线性算子的转置（Transpose）"
aliases:
  - "线性算子的转置"
  - "Transpose"
  - "转置算子"
  - "Transpose operator"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



将目标空间上的泛函与算子复合，得到定义域上的泛函。这解释了取转置时映射方向的改变。[^1]

## 定义

对有界线性算子 $T:X\to Y$，其转置为[对偶空间（Dual space）](Dual-space.md)之间的映射
$$
T^*:Y^*\to X^*,\qquad (T^*\lambda)(x)=\lambda(Tx).
$$
若 $S:Y\to Z$ 也有界且线性，则 $(ST)^*=T^*S^*$。转置作用于连续线性泛函。在 Hilbert 空间上通过表示向量辨认对偶时，还须考虑[Hilbert 空间的伴随算子（Hilbert space adjoint）](Hilbert-adjoint.md)中的共轭线性约定。

## 转置保持算子范数

由定义立刻有 $\|T^*\|\le\|T\|$，实际上两者相等。

> [!proof]- 证明
> 任取 $\|x\|\le1$。若 $Tx\ne0$，在它张成的一维子空间上令 $\lambda_0(aTx)=a\|Tx\|$。它的范数为 $1$。用[Hahn–Banach 定理（Hahn–Banach theorem）](Hahn-Banach-theorem.md)延拓到 $Y$，得范数为 $1$ 的 $\lambda$。于是
> $$
> \|Tx\|=|(T^*\lambda)(x)|\le\|T^*\|.
> $$
> 当 $Tx=0$ 时同一不等式自动成立。对单位球取上确界得到所需的反向不等式。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.5，第 66–67、72 页，Definition 1.5.3 及 Theorem 1.5.13。范数等式的证明用 Hahn–Banach 定理。
