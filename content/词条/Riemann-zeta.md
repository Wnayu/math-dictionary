---
title: "Riemann ζ 函数（Riemann zeta function）"
aliases:
  - "Riemann ζ 函数"
  - "Riemann zeta function"
  - "Riemann zeta 函数"
  - "Euler 乘积公式"
  - "Euler product formula"
  - "临界带"
  - "Critical strip"
  - "亚纯延拓"
  - "Meromorphic continuation"
  - "ζ 函数的函数方程"
  - "Functional equation of the zeta function"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Riemann ζ 函数把正整数上的求和与素数上的乘积联系起来。在讨论对数或零点时，首先要区分级数的绝对收敛域与函数的延拓域。[^1]

## 定义与乘积

当 $\operatorname{Re}s>1$ 时，
$$
\zeta(s)=\sum_{n=1}^\infty n^{-s}=\prod_{p\ {\rm prime}}(1-p^{-s})^{-1}.
$$

> [!proof]- 证明
> 先取有限多个素数，将每个因子展开为几何级数。由算术基本定理，所得和恰好遍历素因子都在这个有限集合中的正整数，且各出现一次。因 $\sum n^{-\operatorname{Re}s}<\infty$，可令素数集合逐渐扩大到全体素数。

## 延拓与零点

$\zeta$ 在复平面上有亚纯延拓，在 $s=1$ 有一阶极点。负偶整数是平凡零点。非平凡零点位于 $0<\operatorname{Re}s<1$ 的临界带中。临界线上零点的位置见[Riemann 猜想（Riemann hypothesis）](Riemann-hypothesis.md)。

## 函数方程

作为亚纯函数的恒等式，令 $\Lambda(s)=\pi^{-s/2}\Gamma(s/2)\zeta(s)$，则
$$
\Lambda(s)=\Lambda(1-s).
$$
这里 $\Gamma$ 为 Gamma 函数，在 $\operatorname{Re}w>0$ 时由 $\Gamma(w)=\int_0^\infty t^{w-1}e^{-t}\,dt$ 给出，再作亚纯延拓。这个函数方程解释了非平凡零点在 $s\mapsto1-s$ 下的对称性。在 Gamma 函数的极点处，不能把上式当作有限数值直接相乘。

## 对数导数

对绝对收敛域内的乘积取对数并求导，将素数幂收集在一起，可将 $-\zeta'/\zeta$ 展开为以[von Mangoldt 函数（Von Mangoldt function）](Von-Mangoldt.md)为系数的 Dirichlet 级数。这一步不能直接在临界线上逐项照搬。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.8，第 450–453 页，式 (3.37)–(3.42) 附近的级数、Euler 乘积和零点讨论。
