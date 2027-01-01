---
title: "Lorentz 空间的 Hölder 不等式（Hölder’s inequality for Lorentz spaces）"
aliases:
  - "Lorentz 空间的 Hölder 不等式"
  - "Hölder’s inequality for Lorentz spaces"
  - "Lorentz 空间乘积不等式"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在 Lorentz 空间中，逐点相乘时两个可积性指标和两个次级指标分别按倒数相加。[^1]

## 不等式

设 $0<p_1,p_2<\infty$，$0<r_1,r_2\le\infty$，令
$$
\frac1p=\frac1{p_1}+\frac1{p_2},\qquad
\frac1r=\frac1{r_1}+\frac1{r_2}.
$$
在同一个测度空间上，若 $f\in L^{p_1,r_1}$，$g\in L^{p_2,r_2}$，则
$$
\|fg\|_{L^{p,r}}\le C\|f\|_{L^{p_1,r_1}}\|g\|_{L^{p_2,r_2}}.
$$
常数仅依赖指标，约定 $1/\infty=0$。

> [!proof]- 由递减重排推导
> 定义 $f^*(t)=\inf\{a\ge0:\mu(|f|>a)\le t\}$，$t>0$。对应的重排拟范数为 $\|t^{1/p}f^*(t)\|_{L^r(dt/t)}$，与[Lorentz 空间（Lorentz space）](Lorentz-space.md)的二进分层拟范数等价。这可由对 $f^*$ 的层集积分、再将层高分为 $[2^k,2^{k+1})$ 得到。$r=\infty$ 时取上确界。
>
> 由于 $\{|fg|>ab\}\subseteq\{|f|>a\}\cup\{|g|>b\}$，有 $(fg)^*(2t)\le f^*(t)g^*(t)$。乘以 $(2t)^{1/p}$ 后，对两个因子的 $r$ 次幂使用指标为 $r_1/r,r_2/r$ 的[Hölder 不等式（Hölder inequality）](Holder-inequality.md)。若 $r=\infty$，则两个次级指标都是无穷，直接取上确界。

## 例

设 $1<p<\infty$，$p'=p/(p-1)$。取 $r_1=\infty,r_2=1$，得到 $L^{p,\infty}$ 与 $L^{p',1}$ 中函数的乘积属于 $L^1$。若把第二个空间换成 $L^{p',\infty}$，则在 $(0,1)$ 上取 $x^{-1/p},x^{-1/p'}$，乘积为不可积的 $1/x$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 198–200 页，Exercise 1.11.23。以下取两个第一指标均有限的情形。
