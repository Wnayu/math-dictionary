---
title: "分布的卷积（Convolution of a distribution）"
aliases:
  - "分布的卷积"
  - "Convolution of a distribution"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把一个分布与光滑紧支集函数卷积，得到一个光滑函数。这个操作给出以光滑函数逼近[分布（Distribution in analysis）](Distribution-analysis.md)的办法。[^1]

## 定义

若 $T$ 为分布，$h$ 为紧支集可积函数，记 $\widetilde h(x)=\overline{h(-x)}$。令
$$
\langle\varphi,T*h\rangle=\langle\varphi*\widetilde h,T\rangle .
$$
右侧的卷积仍为试验函数。取 $T=T_g$，$g$ 局部可积，交换两个积分即可验证结果与通常的 $g*h$ 一致。

## 光滑化

若 $h$ 也是试验函数，$T*h$ 对应的光滑函数为
$$
u(x)=\overline{\langle y\mapsto\overline{h(x-y)},T\rangle}.
$$
在 $x$ 的紧邻域内，作为 $y$ 的函数，上式中参与配对的函数支集都在同一紧集内。差商在试验函数空间中收敛，故可以将对 $x$ 的求导移到 $h$ 上。特别地，$\delta_a*h=h(\,\cdot-a)$。

## 逼近

取由非负试验函数伸缩得到的[逼近恒等族（Approximation to the identity）](Approximation-identity.md) $\rho_n$，则 $T*\rho_n\to T$ 按分布收敛。因为对每个 $\varphi$，$\varphi*\widetilde\rho_n\to\varphi$ 在试验函数空间中成立，定义式右侧随即收敛。再用逐渐扩大的光滑截断函数相乘，还可使逼近函数具有紧支集。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 249–251 页，Lemmas 1.13.4–1.13.5 及其前面的定义。
