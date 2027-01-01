---
title: "逼近恒等族（Approximation to the identity）"
aliases:
  - "逼近恒等族"
  - "Approximation to the identity"
  - "近似恒等"
  - "Approximate identity"
  - "逼近恒等算子"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一族卷积核可以通过平均使函数变得光滑。若平均所用的质量越来越集中于原点，这个平均过程在适当的意义下趋于恒等算子。[^1]

## 集中条件

在 $\mathbb R^d$ 上设 $\rho_n\ge0$，$\int\rho_n=1$，且对每个 $r>0$，
$$
\lim_{n\to\infty}\int_{|x|>r}\rho_n(x)\,dx=0.
$$
例子是 $\rho_n(x)=n^d\rho(nx)$，其中 $\rho$ 是积分为 $1$ 的非负[试验函数（Test function in analysis）](Test-function.md)。若 $\rho$ 支集在单位球中，则 $\rho_n$ 的支集在半径 $1/n$ 的球中。

## 对连续函数的作用

设 $f$ 有界且一致连续，则 $f*\rho_n\to f$ 一致成立。

> [!proof]- 证明
> 设 $\omega_f(r)=\sup_{|h|\le r,x}|f(x+h)-f(x)|$。按 $|y|\le r$ 与 $|y|>r$ 拆分卷积，得到
> $$
> \|f*\rho_n-f\|_\infty
> \le \omega_f(r)+2\|f\|_\infty\int_{|y|>r}\rho_n(y)\,dy.
> $$
> 先令 $n\to\infty$，再令 $r\downarrow0$。

## 一致小与质量集中

原文还使用了远离原点时密度一致趋零这一条件。单独使用它以及非负性和单位质量并不足够。在实线上取连续非负函数 $\rho$，支集在 $[1,2]$ 中且积分为 $1$。令 $\eta_n(x)=n^{-1}\rho(x/n)$，则 $\|\eta_n\|_\infty\to0$，但全部质量位于 $[n,2n]$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 244–245、251 页，试验函数逼近与 Lemma 1.13.5。下文采用质量集中条件，给出文中伸缩构造满足它的理由。
