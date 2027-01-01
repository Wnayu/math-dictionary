---
title: "弱 Lp 空间（Weak Lp space）"
aliases:
  - "弱 Lp 空间"
  - "Weak Lp space"
  - "弱 Lp 拟范数"
  - "Weak Lp quasi-norm"
  - "函数的分布函数"
  - "Distribution function of a function"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



逐个水平集控制函数的大值部分，比要求它的 $p$ 次幂可积更弱。[^1]

## 定义

对测度空间上的可测函数 $f$ 和 $t>0$，取 $\lambda_f(t)=\mu\{x:|f(x)|\ge t\}$。这是本节所用的分布函数。对 $0<p<\infty$，定义
$$
\|f\|_{p,\infty}=\sup_{t>0}t\,\lambda_f(t)^{1/p}.
$$
此量有限的可测函数按几乎处处相等取等价类，构成弱 $L^p$ 空间 $L^{p,\infty}$。由[Markov 不等式（Markov inequality）](Markov-inequality.md)，$t^p\lambda_f(t)\le\|f\|_p^p$，所以 $L^p\subset L^{p,\infty}$。

## 临界幂函数

在 $\mathbb R^n$ 上取 $f(x)=|x|^{-n/p}$，在原点的值任意。设 $v_n$ 为单位球体积，则 $\lambda_f(t)=v_nt^{-p}$，故 $\|f\|_{p,\infty}=v_n^{1/p}$。但 $|f|^p$ 在原点附近和无穷远处均不可积。

> [!proof]- 局部与无穷远处的指数
> 对 $0<q<\infty$，用极坐标后，两部分的 $q$ 次积分分别与下列积分相差同一个正因子。
> $$
> \int_0^1 r^{n-1-nq/p}\,dr,\qquad
> \int_1^\infty r^{n-1-nq/p}\,dr.
> $$
> 前者有限当且仅当 $q<p$，后者有限当且仅当 $q>p$。在 $q=p$ 两者均对数发散。

**注**：合订稿第 186 页在两处都印作 $q>p$。单位球内的强 $L^q$ 条件应为 $q<p$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 184–187 页，第 184 页的分布函数定义、Example 1.11.6 和 Exercise 1.11.7。原稿第 186 页局部部分的指数方向见下方计算。
