---
title: "偏迹（Partial trace）"
aliases:
  - "偏迹"
  - "Partial trace"
  - "部分迹"
  - "约化密度算子"
  - "Reduced density operator"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对经典联合分布积分掉其余变量可得到边缘分布。在量子系统中，相应操作是对其余因子取偏迹。[^1]

## 定义

设联合态 $\rho$ 作用于[Hilbert 空间的张量积（Hilbert space tensor product）](Hilbert-tensor-product.md) $\mathcal H_A\otimes\mathcal H_B$。偏迹 $\rho_A=\operatorname{Tr}_B\rho$ 是 $\mathcal H_A$ 上唯一满足下式的迹类算子，其中 $T$ 遍历 $\mathcal H_A$ 上的有界算子。
$$
\operatorname{tr}(T\rho_A)=\operatorname{tr}((T\otimes I_B)\rho).
$$
对 $\mathcal H_B$ 的一组标准正交基 $(e_j)$，矩阵元可写成
$$
\langle u|\rho_A|v\rangle=
\sum_j\langle u\otimes e_j|\rho|v\otimes e_j\rangle .
$$

## 纯态约化为混合态

取两份 $\mathbb C^2$，令 $\psi=(e_0\otimes e_0+e_1\otimes e_1)/\sqrt2$。对 $\rho=|\psi\rangle\langle\psi|$ 的第二因子取偏迹。两个交叉项因 $\langle e_0|e_1\rangle=0$ 消失，结果为 $\rho_A=I_2/2$。因此联合态是纯态，第一因子的[量子态（Quantum state）](Quantum-state.md)却是混合态。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.16，第 538、542–545 页，由联合态得到子系统状态的公式。
