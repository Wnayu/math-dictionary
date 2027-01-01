---
title: "函数几乎处处为零的判定（Criteria for a function to be zero a.e.）"
aliases:
  - "函数几乎处处为零的判定"
  - "Criteria for a function to be zero a.e."
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



设 $(X,\mathcal A,\mu)$ 是测度空间。对于非负可测函数，积分为零与函数几乎处处为零等价。对可能变号的可积函数，可要求它在每个可测集上的积分都为零。[^1][^3]

## 非负可测函数的积分为零

若 $f:X\to[0,\infty]$ 可测，则[^3]
$$
\int f\,d\mu=0\quad\Longleftrightarrow\quad f=0\quad\mu\text{-a.e.}
$$
这里 $\mu\text{-a.e.}$ 表示关于 $\mu$ [几乎处处（Almost everywhere）](Almost-everywhere.md)，未标测度的积分均关于 $\mu$。更一般地，任意实值或复值可测函数满足 $\int|f|=0$ 当且仅当 $f=0$ 几乎处处。[^1][^2]

> [!proof]- 证明
> 对 $E_n=\{f>1/n\}$，由 $f\ge n^{-1}\mathbf1_{E_n}$ 得 $\mu(E_n)/n\le\int f\,d\mu=0$，故各 $E_n$ 为零集。由 $\{f>0\}=\bigcup_{n\ge1}E_n$，得到结论。反之，若 $f=0$ 几乎处处，则每个满足 $0\le s\le f$ 的简单函数仅在零集上可能非零，故 $\int s\,d\mu=0$。取上确界即得 $\int f\,d\mu=0$。

## 例：逐个函数值的原像都为零集并不充分

也可以对所有整数 $k\ge1$ 考察 $\{f\ge2^{-k}\}$，它们的并仍为 $\{f>0\}$。但即使对每个 $t>0$ 都有 $\mu(\{f=t\})=0$，也不能据此推出 $\int f\,d\mu=0$。例如 $f(x)=x$ 在 $[0,1]$ 上的每个单点逆像都是 Lebesgue 零集，而 $\int_0^1x\,dx=1/2$。原因是前者只需取可数并，后者对所有 $t>0$ 取并时指标集不可数。

## 可积函数在每个可测集上的积分为零

若 $f\in L^1(\mu)$（即[可积（integrable）](Integrable-function.md)）且
$$
\int_E f\,d\mu=0\qquad(E\in\mathcal A),
$$
则 $f=0$ 几乎处处。特别地，若 $f,g\in L^1(\mu)$，则 $\int_E f\,d\mu=\int_Eg\,d\mu$ 对每个 $E\in\mathcal A$ 成立，当且仅当 $f=g$ 几乎处处。[^1][^3]

> [!proof]- 证明
> 若 $f$ 实值，取 $E=\{f>0\}$，得 $\int f^+\,d\mu=0$。取 $E=\{f<0\}$，得 $\int f^-\,d\mu=0$。用非负情形得 $f^+=f^-=0$ 几乎处处。若 $f$ 为复值，则分别对实部与虚部应用同一结论。对 $f-g$ 应用上述结论即可得到两个可积函数的比较，反向由几乎处处相等的可积函数具有相同积分得到。

例如，有限正测度的两个[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md)关于同一参考测度的积分均等于该正测度的总质量。它们在每个可测集上的积分也都等于该集的测度，故两者几乎处处相等。

## 在全集上积分与在区间上积分

设 $m$ 是实轴上的[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。只要求总积分为零时，正、负两部分的积分可以抵消。例如 $f=\mathbf1_{(0,1)}-\mathbf1_{(1,2)}$ 满足 $\int_{\mathbb R} f\,dm=0$，而 $\int_{(0,1)} f\,dm=1$。

若 $f\in L^1(m)$，固定 $a\in\mathbb R$，且 $\int_a^xf(t)\,dt=0$ 对所有 $x\in\mathbb R$ 成立，则 $f=0$ 几乎处处。这里 $x<a$ 时约定 $\int_a^x=-\int_x^a$。[^1]

> [!proof]- 利用测度唯一性的证明
> 先设 $f$ 为实值。任取 $c<d$，将从 $a$ 到 $d$ 与从 $a$ 到 $c$ 的积分相减，得到 $\int_{(c,d]}f\,dm=0$。故两个有限测度 $f^+m$ 与 $f^-m$ 在所有有界半开区间上相等。由[测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md)，二者在 Borel 集上相等。它们都在 Lebesgue 零集上取值零，而每个 Lebesgue 可测集都与一个 Borel 集相差零集，故在所有 Lebesgue 可测集上仍相等。应用上一节的结论。复值情形分别取实部与虚部即可。

## 相关词条

[几乎处处（Almost everywhere）](Almost-everywhere.md) · [可积函数（Integrable function）](Integrable-function.md) · [测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§8.1，Criteria for a function to be zero a.e.，第 71–72 页，Propositions 8.1–8.2、Corollary 8.3。

[^2]: 个人笔记，*Notes on Real Analysis*，第 16 页，Theorem 1.30(4)。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，第 51、54 页，Propositions 2.16、2.23(b)，分别是非负函数和两个可积函数的结论。
