---
title: "紧算子（Compact operator）"
aliases:
  - "紧算子"
  - "Compact operator"
  - "有限秩算子"
  - "Finite-rank operator"
  - "完全连续性"
  - "Complete continuity"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



紧算子把有界向量列送到具有收敛子列的向量列。它在无限维空间中保留了有限维线性映射的一部分性质。[^1]

## 定义

设 $T:X\to Y$ 是赋范空间之间的有界线性算子。若 $T$ 将闭单位球映成[相对紧集（Relatively compact set）](Totally-bounded.md)，就称它为紧算子。若像空间 $T(X)$ 维数有限，称为有限秩算子（finite-rank operator）。有限秩算子都是紧算子。

## Hilbert 空间中的逼近

若 $H$ 是 Hilbert 空间，则 $T:H\to H$ 紧当且仅当存在有限秩算子 $T_n$ 使 $\|T_n-T\|_{\mathrm{op}}\to0$。

> [!proof]- 证明
> 设 $T$ 紧。用有限个半径 $\varepsilon$ 的球覆盖单位球的像，令 $M$ 为球心张成的子空间。对投影 $P_M$，由正交投影的极小性得 $\|T-P_MT\|\le\varepsilon$，且 $P_MT$ 有限秩。
>
> 反之，取 $\|T_n-T\|<\varepsilon/2$。用有限个半径 $\varepsilon/2$ 的球覆盖 $T_n$ 作用在单位球上的像，半径增至 $\varepsilon$ 即可覆盖 $T$ 的相应像。故像全有界。其闭包在完备空间中完备且全有界，从而紧致。

## 例

在 $\ell^2$ 上令 $(Tx)_j=x_j/j$。若 $P_n$ 为前 $n$ 个坐标的截断，则 $\|T-P_nT\|=1/(n+1)$。因此 $T$ 紧，却有无限维的像。

## 完全连续性

称有界线性算子 $T:X\to Y$ 具有完全连续性，若 $x_n\rightharpoonup x$ 就推出 $\|Tx_n-Tx\|_Y\to0$。紧算子具有这一性质。

> [!proof]- 证明
> 弱收敛列有界，这可对 $X^*$ 上的取值泛函使用一致有界原理得到。紧性使 $(Tx_n)$ 的每个子列都有范数收敛的进一步子列。由于对任意 $\lambda\in Y^*$ 都有 $\lambda(Tx_n)\to\lambda(Tx)$，每个这样的范数极限必为 $Tx$。再用[Urysohn 子列原理（Urysohn’s subsequence principle）](Urysohn-subsequence.md)。

由[Schur 性质（Schur property）](Schur-property.md)，$\ell^1$ 上的恒等算子有完全连续性。但单位向量之间的距离都是 $2$，故该算子不紧。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.9，第 145–146 页，Exercise 1.9.30。有限秩逼近的论证限于 Hilbert 空间。
