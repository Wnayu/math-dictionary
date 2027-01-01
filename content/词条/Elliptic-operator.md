---
title: "椭圆算子（Elliptic operator）"
aliases:
  - "椭圆算子"
  - "Elliptic operator"
  - "主符号"
  - "Principal symbol"
  - "椭圆正则性"
  - "Elliptic regularity"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对常系数标量微分算子，椭圆性要求最高阶部分在每个非零实频率上都不退化。[^1]

## 主符号

写 $L=\sum_{|\alpha|\le m}c_\alpha\partial^\alpha$，其中 $m\ge1$。略去公共因子 $(2\pi i)^m$ 后，主符号是齐次多项式
$$
\ell_m(\xi)=\sum_{|\alpha|=m}c_\alpha\xi^\alpha.
$$
若对所有 $\xi\ne0$ 都有 $\ell_m(\xi)\ne0$，称 $L$ 为椭圆算子。由单位球面的紧性，这等价于存在 $c>0$ 使 $|\ell_m(\xi)|\ge c|\xi|^m$。

## 例

Laplace 算子的主符号是 $|\xi|^2$。在二维，$\partial_1-i\partial_2$ 的主符号为 $\xi_1-i\xi_2$，其模为 $|\xi|$。相比之下，波算子的主符号 $\tau^2-|\xi|^2$ 在非零锥面上消失。

## 常系数估计

在高频处，完整 Fourier 乘子的模至少是常数倍 $|\xi|^m$，因为低阶项只按 $O(|\xi|^{m-1})$ 增长。于是对 $s\in\mathbb R$ 和 Schwartz 函数 $u$，
$$
\|u\|_{H^{s+m}}\le C(\|Lu\|_{H^s}+\|u\|_{H^s}).
$$
第二项用于控制有界频率区域。参见[平方可积型 Sobolev 空间（L²-based Sobolev space）](Fourier-Sobolev.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 289–290 页，Exercise 1.14.36。复系数算子的下界对主符号的模书写。
