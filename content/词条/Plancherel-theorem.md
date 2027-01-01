---
title: "Plancherel 定理（Plancherel theorem）"
aliases:
  - "Plancherel 定理"
  - "Plancherel theorem"
  - "Plancherel 恒等式"
  - "Plancherel identity"
  - "Fourier 反演公式"
  - "Fourier inversion formula"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在适当的测度归一化下，Fourier 变换保持平方可积函数的内积，因而也保持它们的距离。[^1]

## 欧氏空间

采用[Fourier 变换（Fourier transform）](Fourier-transform.md)中的 $2\pi$ 约定。定义在[Schwartz 空间（Schwartz space）](Schwartz-space.md)上的变换唯一延拓为酉算子 $\mathcal F:L^2(\mathbb R^d)\to L^2(\mathbb R^d)$。于是
$$
\begin{aligned}
\|\widehat f\|_2&=\|f\|_2,\\
\int f\overline g\,dx&=\int\widehat f\,\overline{\widehat g}\,d\xi.
\end{aligned}
$$
若 $f$ 只是平方可积，定义 $\widehat f$ 时应取 $L^2$ 极限，原来的积分未必绝对收敛。若 $f$ 是 Schwartz 函数，则有逐点反演公式
$$
f(x)=\int_{\mathbb R^d}\widehat f(\xi)e^{2\pi i\,\xi\cdot x}\,d\xi.
$$

## 紧交换群

在紧 Hausdorff 交换群 $G$ 上取概率 Haar 测度。所有特征标构成 $L^2(G)$ 的[标准正交基（Orthonormal basis）](Orthonormal-basis.md)，故 $\|f\|_2^2=\sum_{\xi\in\widehat G}|\widehat f(\xi)|^2$。

> [!proof]- 特征标为什么正交
> 若 $\chi$ 非平凡，取 $a$ 使 $\chi(a)\ne1$。由平移不变性，$I=\int\chi\,d\mu$ 满足 $I=\chi(a)I$，故 $I=0$。对两个不同的特征标 $\chi,\psi$，乘积 $\chi\overline\psi$ 非平凡，故二者正交。每个特征标的模恒为 $1$，由归一化知其范数为 $1$。完备性是定理中另外需要证明的部分。

## 一般局部紧交换群

固定 $G$ 上的非零 Haar 测度后，可在 $\widehat G$ 上选取相应的 Haar 测度，使 $L^1(G)\cap L^2(G)$ 上的变换延拓为 $L^2(G)$ 到 $L^2(\widehat G)$ 的酉算子。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 217–220、226–227、232–233 页，Theorems 1.12.4、1.12.10、1.12.15 和 Corollary 1.12.5。
