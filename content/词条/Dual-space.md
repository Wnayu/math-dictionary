---
title: "对偶空间（Dual space）"
aliases:
  - "对偶空间"
  - "Dual space"
  - "代数对偶"
  - "Algebraic dual space"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给定一个赋范空间，把所有连续线性观测放在一起，可以得到另一个赋范空间。[^1]

## 定义

设 $X$ 是标量域 $\mathbb K=\mathbb R$ 或 $\mathbb C$ 上的[赋范空间（Normed space）](Normed-space.md)。其对偶空间为
$$
X^*=B(X\to\mathbb K),\qquad
\|\lambda\|_{X^*}=\sup_{\|x\|\le1}|\lambda(x)|.
$$
其中的元素是[有界线性泛函（Bounded linear functional）](Bounded-linear-functional.md)。去掉连续性要求得到代数对偶空间（algebraic dual space）。因为标量域完备，[算子范数（Operator norm）](Operator-norm.md)的完备性结论表明，无论 $X$ 是否完备，$X^*$ 都完备。

## 例

在 $\mathbb R^2$ 上取 $\|(x,y)\|_\infty=\max\{|x|,|y|\}$。任意线性泛函均形如 $\lambda(x,y)=ax+by$，且
$$
\|\lambda\|=|a|+|b|.
$$
上界由三角不等式给出。分别按 $a,b$ 的符号取 $x,y\in\{-1,1\}$ 便达到上界。

在复 Hilbert 空间中，[Hilbert 空间的 Riesz 表示定理（Riesz representation theorem for Hilbert spaces）](Riesz-Hilbert.md)给出 $v\mapsto\langle\,\cdot\,,v\rangle$。这里对偶中的每个泛函仍然是复线性的，而从表示向量到泛函的对应是共轭线性的。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.5，第 64–66 页，Definition 1.5.1 及 Remark 1.5.2。例用坐标表示线性泛函。
