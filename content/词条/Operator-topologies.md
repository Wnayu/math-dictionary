---
title: "强算子拓扑与弱算子拓扑（Strong and weak operator topologies）"
aliases:
  - "强算子拓扑与弱算子拓扑"
  - "Strong and weak operator topologies"
  - "强算子拓扑"
  - "Strong operator topology"
  - "弱算子拓扑"
  - "Weak operator topology"
  - "算子范数拓扑"
  - "Operator norm topology"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对算子 $T_n:X\to Y$，可以统一控制单位球上的误差，也可以固定一个输入以后才取极限，或者再固定一个泛函只考察标量极限。[^1]

## 定义

设 $X,Y$ 为赋范空间。在有界线性算子空间 $B(X\to Y)$ 中取算子网 $(T_\alpha)$ 和 $T\in B(X\to Y)$。

- 算子范数拓扑（operator norm topology）下收敛是指 $\|T_\alpha-T\|_{\mathrm{op}}\to0$。
- 强算子拓扑（strong operator topology）由半范数 $S\mapsto\|Sx\|$，$x\in X$，生成。收敛即对每个 $x$ 有 $\|T_\alpha x-Tx\|\to0$。
- 弱算子拓扑（weak operator topology）由半范数 $S\mapsto|\lambda(Sx)|$，$x\in X,\lambda\in Y^*$，生成。收敛即每个 $\lambda(T_\alpha x)$ 都趋于 $\lambda(Tx)$。

由 $|\lambda(Sx)|\le\|\lambda\|\|Sx\|\le\|\lambda\|\|S\|_{\mathrm{op}}\|x\|$，以上三种收敛逐项向下推出。关于稠密集上的极限，见[算子列的逐点范数收敛（Pointwise norm convergence of operators）](Operator-norm-convergence.md)。

## 例

在 $\ell^2(\mathbb N)$ 上令 $P_n$ 保留前 $n$ 个坐标。每个 $x$ 的平方和尾项趋于零，故 $P_n$ 强算子收敛于 $I$。而 $(I-P_n)e_{n+1}=e_{n+1}$，故 $\|I-P_n\|=1$。

令 $S(x_1,x_2,\ldots)=(0,x_1,x_2,\ldots)$。对每个 $x,y\in\ell^2$，
$$
|\langle S^nx,y\rangle|\le\|x\|\,\|(I-P_n)y\|\to0.
$$
由[Hilbert 空间的 Riesz 表示定理（Riesz representation theorem for Hilbert spaces）](Riesz-Hilbert.md)，$S^n$ 弱算子收敛于零。但 $\|S^nx\|=\|x\|$，故不强算子收敛于零。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.9，第 142–146 页，Definition 1.9.18 和 Proposition 1.9.20。下述截断与平移给出两种严格区别。
