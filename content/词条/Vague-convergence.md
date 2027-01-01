---
title: "模糊收敛（Vague convergence）"
aliases:
  - "模糊收敛"
  - "Vague convergence"
  - "模糊拓扑"
  - "Vague topology"
  - "在无穷远处消失"
  - "Vanishing at infinity"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一列概率测度可以在每一个固定紧集上逐渐失去全部质量。选择检验函数时，能否检测到总质量就很重要。[^1]

## 定义

令 $X$ 是 $\sigma$-紧的局部紧 Hausdorff 空间。$C_0(X)$ 由在无穷远处消失的连续实函数组成，即对每个 $\varepsilon>0$，$\{x:|f(x)|\ge\varepsilon\}$ 紧。对有限符号 Radon 测度，按本节的约定，$\mu_n$ 模糊收敛于 $\mu$ 是指
$$
\int f\,d\mu_n\longrightarrow\int f\,d\mu
\quad\text{对每个 }f\in C_0(X).
$$
这就是 $C_0(X)$ 的对偶上的弱星收敛。若 $\sup_n\|\mu_n\|_{\rm TV}<\infty$，由紧支集连续函数在 $C_0(X)$ 中一致稠密，只检验紧支集连续函数也足够。

## 例

在 $\mathbb R$ 上令 $\mu_n=\delta_n$。对 $f\in C_0(\mathbb R)$，$\int f\,d\mu_n=f(n)\to0$，故模糊极限是零测度。但常函数 $1$ 的积分始终为 $1$，所以在有界连续函数下不可能弱收敛到零测度。参见[测度的弱收敛（Weak convergence of measures）](Weak-convergence-of-measures.md)与[紧性（Tightness）](Tightness.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 165–167 页，第 166 页关于 $M(X)$ 的弱星拓扑。这里严格沿用原书以 $C_0$ 为检验空间的约定。
