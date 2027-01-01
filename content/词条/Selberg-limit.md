---
title: "Selberg 极限定理（Selberg’s limit theorem）"
aliases:
  - "Selberg 极限定理"
  - "Selberg’s limit theorem"
  - "Selberg 中心极限定理"
  - "Selberg central limit theorem"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在越来越高的临界线区间上均匀选取一点，ζ 函数值的模取对数、再作适当归一化后，其分布趋于标准正态分布。[^1]

## 定理

令 $t_T$ 在 $[T,2T]$ 上均匀分布。则当 $T\to\infty$ 时，
$$
\frac{\log|\zeta(1/2+it_T)|}{\sqrt{\tfrac12\log\log T}}
\xrightarrow{\mathrm d} N(0,1).
$$
这里收敛指依分布收敛。每个有限区间内零点的高度构成零测集，故可以在这些点上任意补定义随机变量。

## 方差尺度

考虑短素数和 $\sum_{p\le y}p^{-1/2}\cos(t\log p)$。对固定的 $p$，长区间上的余弦平方平均趋于 $1/2$，不同固定素数的交叉项平均趋于零。这提示方差的主要来源是
$$
\frac12\sum_{p\le y}\frac1p\sim\frac12\log\log y.
$$
若 $y=T^\varepsilon$ 且 $\varepsilon>0$ 固定，$\log\log y=\log\log T+\log\varepsilon$，故得到定理中的尺度。

## 证明还需要什么

上述计算只说明归一化的来源。所有余弦项使用同一个 $t$，不能直接视为独立。原书通过[ζ 函数的显式公式（Explicit formula for the zeta function）](Explicit-formula.md)处理截断和零点误差，再展开固定阶矩，利用素因子分解的唯一性识别主项。一般的极限分布概念见[随机变量的收敛（Convergence of random variables）](Convergence-of-random-variables.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.8，第 453–460 页，Theorem 3.8.1 及 Informal overview of argument、The central limit theorem 两小节。
