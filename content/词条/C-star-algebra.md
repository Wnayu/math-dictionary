---
title: "C* 代数（C*-algebra）"
aliases:
  - "C* 代数"
  - "C*-algebra"
  - "含幺代数"
  - "Unital algebra"
  - "对合"
  - "Involution"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



连续复函数的复共轭与 Hilbert 空间上算子的伴随，均把乘法与范数联系在一起。[^1]

## 定义

复[Banach 代数（Banach algebra）](Operator-norm.md)是一个复[Banach 空间（Banach space）](Normed-space.md) $A$，带有双线性结合乘法，并满足 $\|ab\|\le\|a\|\|b\|$。若存在乘法单位元 $1$，称为含幺代数。若 $ab=ba$ 恒成立，称为交换代数。

在 $A$ 上给定共轭线性映射 $a\mapsto a^\ast$，满足
$$
(a^\ast)^\ast=a,\qquad (ab)^\ast=b^\ast a^\ast.
$$
若还满足 $C^\ast$ 恒等式 $\|a^\ast a\|=\|a\|^2$，就称 $A$ 为 $C^\ast$ 代数。对 $a\ne0$，由 $\|a\|^2\le\|a^\ast\|\,\|a\|$ 得 $\|a\|\le\|a^\ast\|$，再对 $a^\ast$ 应用一次即得等距性。

## 例

在紧 Hausdorff 空间 $X$ 上，连续复函数代数 $C(X,\mathbb C)$ 取逐点乘法、复共轭和一致范数，则
$$
\|\overline f f\|_\infty=\sup_{x\in X}|f(x)|^2=\|f\|_\infty^2.
$$
有界算子代数 $B(H)$ 上取[Hilbert 空间的伴随算子（Hilbert space adjoint）](Hilbert-adjoint.md)作为对合，也满足该恒等式。若 $\dim H\ge2$，它不交换。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 172–173 页，Definition 1.10.23。对合采用标准的反乘法约定，例子中可直接核对。
