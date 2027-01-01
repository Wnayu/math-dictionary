---
title: "Schur 性质（Schur property）"
aliases:
  - "Schur 性质"
  - "Schur property"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在 $\ell^1$ 中，弱收敛的序列一定依范数收敛。这里的序列条件很重要。[^1]

## 定义与命题

称一个 Banach 空间具有 Schur 性质，若对每个序列，弱收敛都推出范数收敛。空间 $\ell^1(\mathbb N)$ 具有这一性质。弱收敛的定义见[赋范空间（Normed space）](Normed-space.md)。

> [!proof]- 证明
> 减去弱极限。若 $x_n\rightharpoonup0$ 而范数不趋于零，取 $\varepsilon>0$ 及一个子列使每项范数至少为 $4\varepsilon$。每个坐标都趋于零。
>
> 置 $m_0=0$。由坐标收敛，递归选出更迟的项 $y_k$，使前 $m_{k-1}$ 个坐标的绝对值之和小于 $\varepsilon/2$。再由 $y_k\in\ell^1$ 选 $m_k>m_{k-1}$，使第 $m_k$ 个坐标以后绝对值之和也小于 $\varepsilon/2$。
>
> 在块 $m_{k-1}<j\le m_k$ 上令 $a_jy_k(j)=|y_k(j)|$ 且 $|a_j|\le1$。这些块互不相交，因而定义了同一个有界线性泛函 $x\mapsto\sum_j a_jx(j)$。它在 $y_k$ 上取值的实部至少为 $4\varepsilon-2\varepsilon$，与弱收敛矛盾。

## 例

在 $\ell^2$ 中，每个 $y\in\ell^2$ 的坐标 $y_n\to0$，由[Hilbert 空间的 Riesz 表示定理（Riesz representation theorem for Hilbert spaces）](Riesz-Hilbert.md)可知 $e_n\rightharpoonup0$。然而 $\|e_n\|_2=1$，故 $\ell^2$ 不具有这一性质。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.7，第 107 页，Exercise 1.7.11。
