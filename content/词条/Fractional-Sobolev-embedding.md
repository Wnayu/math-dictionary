---
title: "实数阶 Sobolev 嵌入（Sobolev embedding for real orders）"
aliases:
  - "实数阶 Sobolev 嵌入"
  - "Sobolev embedding for real orders"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在 $L^2$ 型的[实数阶 Sobolev 空间（Sobolev space of real order）](Fourier-Sobolev.md)中，$s$ 与 $d/2$ 的大小关系决定了可以从频率权重得到哪些可积性或连续性。[^1]

## 可积性

设 $0<s<d/2$。若 $2\le q\le 2d/(d-2s)$，则 $H^s(\mathbb R^d)$ 连续嵌入 $L^q(\mathbb R^d)$。上端点可由[Hardy–Littlewood–Sobolev 分数积分不等式（Hardy–Littlewood–Sobolev fractional integration inequality）](Hardy-Littlewood-Sobolev.md)施用于 Fourier 乘子 $|\xi|^{-s}$ 得到，其他指数由 $L^2$ 与上端点之间的插值得到。

## 连续性

若 $d/2<s<d/2+1$，可连续嵌入 $C^{0,s-d/2}$。若 $s=d/2+1$，可取任意 $0<\alpha<1$ 得到 $C^{0,\alpha}$。若 $s>d/2+1$，可取 $\alpha=1$。

> [!proof]- 用 Fourier 反演估计振幅
> 由 $s>d/2$ 和 Cauchy–Schwarz 不等式，$\widehat u\in L^1$。由 $|e^{it}-1|\le\min(2,|t|)$，对 $0<|h|\le1/2$ 有
> $$
> |u(x+h)-u(x)|^2
> \le C\|u\|_{H^s}^2
> \int_{\mathbb R^d}\frac{\min(1,|h|^2|\xi|^2)}{(1+|\xi|^2)^s}\,d\xi .
> $$
> 在半径 $1$ 和 $1/|h|$ 处分开径向积分。依上面三种情形，所得积分依次被常数倍的 $|h|^{2s-d}$、$|h|^2\log(2/|h|)$、$|h|^2$ 控制。较大的 $h$ 由一致有界性处理。

## 临界点的反例

合订稿 Exercise 1.14.31 包含 $s=d/2+1,\alpha=1$。在 $d=1$ 令
$$
u(x)=\sum_{k=2}^\infty\frac{2^{-k}}{k}\,\psi(2^kx),
$$
其中 $\psi$ 是实 Schwartz 函数，$\widehat\psi$ 支集在 $1<|\xi|<3/2$，且 $\psi(0)=0,\ \psi'(0)>0$。例如取一个非零、非负、偶的光滑频带截断，乘以 $-i\xi$ 后作反变换。

各项的频率支集不交，故 $H^{3/2}$ 范数的平方至多为常数乘 $\sum k^{-2}$。但在 $h=2^{-N}$ 处，$k\le N-C$ 的项对 $(u(h)-u(0))/h$ 的贡献至少为 $c/k$，这里 $C$ 是足够大的固定整数。其余各项的贡献之和的绝对值至多为常数乘 $1/N$，因为 $\psi$ 有界且系数按几何级数衰减。因此差商无界，$u$ 不满足 Lipschitz 条件。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 286–287 页，Exercises 1.14.31–1.14.32。临界 Lipschitz 指数须排除，反例为本条推导。
