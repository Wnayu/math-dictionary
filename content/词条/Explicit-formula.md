---
title: "ζ 函数的显式公式（Explicit formula for the zeta function）"
aliases:
  - "ζ 函数的显式公式"
  - "Explicit formula for the zeta function"
  - "显式公式"
  - "Explicit formula"
  - "第一矩方法"
  - "First moment method"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在分析数论中，显式公式把素数幂上的加权和与 ζ 函数零点的贡献联系起来。Terence Tao 在这里使用平滑平均说明这种联系如何用于极限定理。[^1]

## 两侧信息

在 $\operatorname{Re}s>1$ 有 $-\zeta'(s)/\zeta(s)=\sum_n\Lambda(n)n^{-s}$。另一方面，若 $\rho$ 是 $m$ 重零点，局部写成 $\zeta(s)=(s-\rho)^mh(s)$，其中 $h$ 全纯且 $h(\rho)\ne0$，则
$$
-\frac{\zeta'(s)}{\zeta(s)}=-\frac m{s-\rho}-\frac{h'(s)}{h(s)}.
$$
在一阶极点 $1$ 附近对应的主部是 $1/(s-1)$。把局部主部简单地对全体零点相加并不能代替完整的收敛公式。

## 平滑为何产生频率截断

若 $\psi$ 是 Schwartz 函数，$A>0$，那么
$$
\int_\mathbb R p^{-s-iy/A}\psi(y)\,dy
=p^{-s}\widehat\psi\left(\frac{\log p}{2\pi A}\right).
$$
此式采用本词典的[Fourier 变换（Fourier transform）](Fourier-transform.md)约定。因 $\widehat\psi$ 速降，$\log p$ 远大于 $A$ 的项被压低。这只说明单项的平滑效应，在临界线上仍要控制零点附近的对数奇性。

## 零点附近的平均

若 $t$ 在 $[T,2T]$ 均匀分布，对固定高度 $\gamma$，距离不超过 $1/\log T$ 的概率至多为 $2/(T\log T)$。即使加入 $|\log(|t-\gamma|\log T)|$ 权重，每项的期望仍为相同量级的上界，因为 $\int_0^1|\log u|du=1$。对相应零点求和并用[Markov 不等式（Markov inequality）](Markov-inequality.md)，便可控制这类非负误差取大值的概率。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.8，第 451、454–458 页，式 (3.42)–(3.47) 附近的证明概述。下文区分收敛恒等式、局部展开与平滑截断。
