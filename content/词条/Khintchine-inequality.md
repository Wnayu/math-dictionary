---
title: "Khintchine 不等式（Khintchine’s inequality）"
aliases:
  - "Khintchine 不等式"
  - "Khintchine’s inequality"
  - "Khinchin 不等式"
  - "Khinchin inequality"
  - "Rademacher 变量"
  - "Rademacher variable"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给定一组实系数，若每一项的符号独立且等概率地取正负，则和的绝对值的期望与系数的欧氏范数相当。[^1]

## 一阶矩估计

设 $\varepsilon_j$ 为独立的 Rademacher 变量，即 $\mathbb P(\varepsilon_j=1)=\mathbb P(\varepsilon_j=-1)=1/2$。对 $a_j\in\mathbb R$，记 $S=\sum_{j=1}^n a_j\varepsilon_j$。有
$$
\frac1{\sqrt3}\left(\sum_j a_j^2\right)^{1/2}
\le\mathbb E|S|\le\left(\sum_j a_j^2\right)^{1/2}.
$$
这里的下界常数不主张最优性。

> [!proof]- 证明
> 独立性与中心化给出 $\mathbb E S^2=\sum_j a_j^2$，再由[Cauchy–Schwarz 不等式（Cauchy–Schwarz inequality）](Cauchy-Schwarz-inequality.md)得上界。展开四次幂，只有每个指标出现偶数次的项有贡献，因此
> $$
> \mathbb E S^4=\sum_j a_j^4+6\sum_{i<j}a_i^2a_j^2
> \le3(\mathbb E S^2)^2.
> $$
> 由 Hölder 不等式，$\mathbb E S^2\le(\mathbb E|S|)^{2/3}(\mathbb E S^4)^{1/3}$。代入并整理即得下界，所有系数为零时直接成立。

## 积分形式

将 $a_j$ 换成实可积函数 $f_j(x)$，先固定 $x$，再对 $x$ 积分，可得
$$
\left\|\left(\sum_j|f_j|^2\right)^{1/2}\right\|_1
\le\sqrt3\,\mathbb E\left\|\sum_j\varepsilon_jf_j\right\|_1.
$$
因此，只要所有符号选择给出的 $L^1$ 范数有共同上界，就能控制左边的平方函数。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.7，第 107–108 页，第 108 页的随机符号求和估计。以下证明所用的一阶矩版本。
