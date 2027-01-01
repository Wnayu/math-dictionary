---
title: "正线性泛函的 Riesz 表示定理（Riesz representation theorem for positive linear functionals）"
aliases:
  - "正线性泛函的 Riesz 表示定理"
  - "Riesz representation theorem for positive linear functionals"
  - "Riesz 表示定理的测度形式"
  - "正线性泛函"
  - "Positive linear functional"
  - "紧支集连续函数"
  - "Continuous function of compact support"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个正线性泛函在所有紧支集连续函数上的取值，足以确定一个测度。[^1]

## 定理

设 $X$ 为 $\sigma$-紧的局部紧 Hausdorff 空间，$C_c(X,\mathbb R)$ 为紧支集连续实函数组成的空间。若线性映射 $I:C_c(X,\mathbb R)\to\mathbb R$ 满足 $f\ge0\Rightarrow I(f)\ge0$，则存在唯一[Radon 测度（Radon measure）](Regularity-of-measures.md) $\mu$ 使
$$
I(f)=\int_X f\,d\mu\qquad(f\in C_c(X,\mathbb R)).
$$
当 $X$ 紧时，$\mu(X)=I(1)$。一般情形未要求 $\mu(X)$ 有限。

## 如何从泛函恢复测度

对任意开集 $U$，
$$
\mu(U)=\sup\{I(f):f\in C_c(X,\mathbb R),\ 0\le f\le\mathbf1_U\}.
$$

> [!proof]- 唯一性的证明
> 上确界不超过 $\mu(U)$。每个紧集 $K\subset U$ 都有紧支集连续函数 $f$ 在 $K$ 上为 $1$，并满足 $0\le f\le\mathbf1_U$。这是[Urysohn 引理（Urysohn’s lemma）](Urysohn-lemma.md)在局部紧 Hausdorff 空间中的紧集版本。故上确界至少为 $\mu(K)$。对所有这样的 $K$ 用内正则性即得等式。再对 Borel 集用外正则性，测度就完全确定。

## 例

$I(f)=2f(a)+3f(b)$ 对应测度 $2\delta_a+3\delta_b$。这里表示泛函的是测度。Hilbert 空间中用向量表示有界线性泛函的结论见[Hilbert 空间的 Riesz 表示定理（Riesz representation theorem for Hilbert spaces）](Riesz-Hilbert.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 156–158、161–163 页，Theorems 1.10.10–1.10.11。只陈述正泛函版本。
