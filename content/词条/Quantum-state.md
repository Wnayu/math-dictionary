---
title: "量子态（Quantum state）"
aliases:
  - "量子态"
  - "Quantum state"
  - "纯态"
  - "Pure state"
  - "混合态"
  - "Mixed state"
  - "密度算子"
  - "Density operator"
  - "波函数"
  - "Wave function"
  - "谱测度"
  - "Spectral measure"
  - "狄拉克符号"
  - "Bra-ket notation"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在复 Hilbert 空间中，单位向量可表示一个纯态，相差整体相位的两个单位向量给出相同的测量概率。更一般的态可由正的迹类算子描述。[^1]

## 密度算子

密度算子 $\rho$ 满足 $\rho\ge0$ 和 $\operatorname{tr}\rho=1$。若 $\rho=|\psi\rangle\langle\psi|$ 是到单位向量 $\psi$ 所张成直线的正交投影，则为纯态。非秩一的密度算子描述混合态。这里采用物理学的 bra-ket 记号，$\langle\psi|\phi\rangle$ 对右边的向量线性。

## 测量分布

设 $A$ 为自伴算子，$E_A$ 为它的谱测度。测量结果落入 Borel 集 $B$ 的概率为
$$
\mathbb P_\rho(A\in B)=\operatorname{tr}(\rho E_A(B)).
$$
若 $A$ 有界，期望为 $\operatorname{tr}(\rho A)$。对于单粒子空间 $L^2(\mathbb R^d)$ 中的单位波函数 $\psi$，位置测量在 $B$ 中的概率是 $\int_B|\psi(x)|^2dx$。

## 两能级例子

若 $\rho=\operatorname{diag}(p,1-p)$，$A=\operatorname{diag}(1,-1)$，则结果为 $1$ 的概率是 $p$，期望为 $2p-1$。在 $0<p<1$ 时该态是混合态。整体纯态的一个子系统也可能处于混合态，见[偏迹（Partial trace）](Partial-trace.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.16，第 540–543 页，量子力学小节关于态与可观测量的讨论。
