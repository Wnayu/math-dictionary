---
title: "Sobolev 迹定理（Sobolev trace theorem）"
aliases:
  - "Sobolev 迹定理"
  - "Sobolev trace theorem"
  - "迹算子"
  - "Trace operator"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一般的 $L^2$ 函数只确定到几乎处处相等，因此它在一个零测超平面上的值不能由其等价类确定。较高的 Sobolev 正则性可以给出连续的限制算子。[^1]

## 超平面的迹

设 $d\ge2$、$s>1/2$。对试验函数定义 $\operatorname{Tr}f(x')=f(x',0)$。该算子唯一连续延拓为
$$
\operatorname{Tr}:H^s(\mathbb R^d)\longrightarrow H^{s-1/2}(\mathbb R^{d-1}).
$$
这里的空间见[平方可积型 Sobolev 空间（L²-based Sobolev space）](Fourier-Sobolev.md)。

> [!proof]- 证明
> 对试验函数，由最后一个变量的 Fourier 反演，
> $$
> \widehat{\operatorname{Tr}f}(\xi')=\int_{\mathbb R}\widehat f(\xi',t)\,dt.
> $$
> 用 Cauchy–Schwarz 不等式，右端的绝对值平方不超过
> $$
> \left(\int_{\mathbb R}(\langle\xi'\rangle^2+t^2)^{-s}\,dt\right)
> \left(\int_{\mathbb R}(\langle\xi'\rangle^2+t^2)^s|\widehat f(\xi',t)|^2\,dt\right).
> $$
> 第一项换元后为 $C_s\langle\xi'\rangle^{1-2s}$，其中 $C_s=\int_{\mathbb R}(1+u^2)^{-s}du$ 恰在 $s>1/2$ 时有限。乘以 $\langle\xi'\rangle^{2s-1}$ 并对 $\xi'$ 积分即得估计，再由稠密性延拓。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 288 页，Exercise 1.14.34 的超平面情形。目标空间的维数取超平面的维数。
