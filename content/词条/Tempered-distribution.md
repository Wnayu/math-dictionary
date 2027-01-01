---
title: "缓增分布（Tempered distribution）"
aliases:
  - "缓增分布"
  - "Tempered distribution"
  - "温和分布"
  - "缓增广义函数"
  - "Fourier transform of a tempered distribution"
  - "缓增分布的 Fourier 变换"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



[试验函数（Test function in analysis）](Test-function.md)的 Fourier 变换通常不再具有紧支集。为了对分布做 Fourier 变换，可以把试验函数空间扩大到在变换下保持不变的[Schwartz 空间（Schwartz space）](Schwartz-space.md)。这相应地缩小了允许的分布类。[^1]

## 定义

$\mathcal S(\mathbb R^d)$ 上的连续线性泛函称为缓增分布。其全体记为 $\mathcal S'(\mathbb R^d)$。等价地，存在常数 $C$ 与非负整数 $N,m$ 使
$$
|\langle\varphi,T\rangle|\le C\max_{|\alpha|\le m}
\sup_x(1+|x|)^N|\partial^\alpha\varphi(x)|.
$$
与一般[分布（Distribution in analysis）](Distribution-analysis.md)的局部估计相比，这是一条对整个空间成立的估计。

## 例与反例

若 $|g(x)|\le C(1+|x|)^k$，用权 $(1+|x|)^{-d-1}$ 即可控制 $\int\varphi\overline g$。所以多项式给出缓增分布，Dirac 分布和它的各阶导数也给出缓增分布。

在实线上，$e^x$ 不能给出缓增分布。取一个非零非负试验函数 $\psi$，则 $e^{-n}\psi(\cdot-n)\to0$ 于 $\mathcal S$，与 $e^x$ 配对的结果却是固定的正数。

## Fourier 变换

采用对第一变量线性的配对，置
$$
\langle\varphi,\widehat T\rangle
=\langle\mathcal F^{-1}\varphi,T\rangle.
$$
由[Fourier 变换（Fourier transform）](Fourier-transform.md)的反演公式和分部积分，
$$
\widehat{\delta_0}=1,\qquad \widehat{1}=\delta_0,\qquad
\widehat{\partial_jT}=2\pi i\xi_j\widehat T .
$$
最后一式中的乘法按函数乘分布的约定理解，即乘子移到第一变量时取共轭。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 257–260 页，Definition 1.13.8 和 Exercises 1.13.29–1.13.33。
