---
title: "Borel–Cantelli 引理（Borel–Cantelli lemma）"
aliases: ["Borel-Cantelli lemma", "波莱尔坎泰利引理"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Borel–Cantelli 引理把集合或事件的测度之和，与“无穷多次发生”的[上极限集合（limit superior of sets）](Set-limits.md)联系起来。第一部分是纯测度论事实，不需要独立性。[^1][^2]

## 第一 Borel–Cantelli 引理

在任意测度空间中，若 $\sum_n\mu(E_n)<\infty$，则 $\mu(\limsup_nE_n)=0$。这里 $\limsup_nE_n=\bigcap_{N\ge1}\bigcup_{n\ge N}E_n$ 是属于无穷多个 $E_n$ 的点组成的集合，记号与上下极限的区别见[集合极限（Limits of sets）](Set-limits.md)。

> [!proof]- 证明
> 对每个 $N$，由包含关系和测度的可数次可加性，
> $$
> \mu(\limsup E_n)\le\mu\!\left(\bigcup_{n\ge N}E_n\right)
> \le\sum_{n\ge N}\mu(E_n)\longrightarrow0.
> $$

## 第二 Borel–Cantelli 引理

在[概率空间（Probability space）](Probability-measure.md) $(\Omega,\mathcal F,P)$ 中，若事件 $(E_n)$ 相互[独立（independent）](Independence.md)且 $\sum_nP(E_n)=\infty$，则 $P(\limsup E_n)=1$。[^2] 以下 $E_n^c=\Omega\setminus E_n$ 为事件的补集，见[集合代数（Set algebra）](Set-algebra.md)。

> [!proof]- 证明
> 对 $m\ge N$，独立性给出
> $$
> P\!\left(\bigcap_{n=N}^mE_n^c\right)=\prod_{n=N}^m(1-P(E_n))
> \le\exp\!\left(-\sum_{n=N}^mP(E_n)\right)\to0.
> $$
> 用概率从上连续性，再对 $N$ 取可数并，知“最终不再发生”的概率为零。

事实上，第二个结论只要求两两独立。Durrett 的 Theorem 2.3.9 给出更强的结论。若 $s_n=\sum_{j=1}^nP(E_j)\to\infty$，在两两独立的条件下有 $\sum_{j=1}^n1_{E_j}/s_n\to1$ 几乎必然成立。上面的乘积证明则用了相互独立。[^2]

**注**：没有独立性时，测度之和发散不推出无穷多次发生：在配备 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)的 $(0,1)$ 上令 $E_n=(0,1/n)$，各测度之和发散而上极限为空。第一部分常用于证明[依测度收敛的子列原则（Subsequence principle）](Subsequence-principle.md)。

## 例：独立指数随机变量的上极限

令 $X_n$ 相互独立且服从速率为一的指数分布。给定 $a>0$，对 $n\ge2$ 有$P(X_n>a\log n)=n^{-a}$。若 $a>1$，几乎必然只有有限次越界。若 $0<a\le1$，则几乎必然有无穷多次越界。对 $a=1$ 和所有 $a=1+1/k$（$k=1,2,\ldots$）取相应概率为 $1$ 的事件的交，得 $\limsup_{n\to\infty} X_n/\log n=1$ 几乎必然成立。

[分析学](../测度论导航.md) · [概率论](../概率论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，Exercise 4.6(3)–(4)，第 39 页，原题在 $[0,1]$ 上使用 Lebesgue 测度。上面的证明适用于一般测度空间。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§2.3 Borel-Cantelli Lemmas，第 67–71 页，Theorem 2.3.1、Example 2.3.6、Theorems 2.3.7 及 2.3.9。
