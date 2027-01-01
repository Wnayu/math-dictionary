---
title: "几乎一致收敛（Almost uniform convergence）"
aliases:
  - "几乎一致收敛"
  - "Almost uniform convergence"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



几乎一致收敛（almost uniform convergence）要求对任意 $\eta>0$，都能删去一个测度小于 $\eta$ 的集合，使余集上有[一致收敛（uniform convergence）](Metric-space.md)。[^2]

## 定义

在测度空间 $(X,\mathcal A,\mu)$ 上，对实值或复值可测函数 $f_n,f$，若对每个 $\eta>0$，存在可测集 $E$ 满足 $\mu(E)<\eta$，并使
$$
\sup_{x\in X\setminus E}|f_n(x)-f(x)|\longrightarrow0,
$$
则称 $f_n$ 几乎一致收敛于 $f$。若余集为空，一致收敛的条件自动满足。明确写出量词，就是对每个 $\eta>0$，可取一个测度小于 $\eta$ 的可测集 $E$，使得[^1][^2]
$$
\forall\varepsilon>0\quad\exists N\quad
\forall n\ge N\quad\forall x\in X\setminus E,\qquad
|f_n(x)-f(x)|<\varepsilon.
$$
$E$ 可以依赖 $\eta$，但与 $\varepsilon$ 无关。记 $E^c=X\setminus E$。

## 例：幂函数列

在配备 Lebesgue 测度的 $[0,1]$ 上取 $f_n(x)=x^n$。给定 $\eta>0$，选定 $0<\delta<\min(\eta,1)$ 并删去 $(1-\delta,1]$。在余集上有 $\sup_x x^n=(1-\delta)^n$。同一个 $\delta$ 适用于所有 $n$ 和所有精度要求，只有达到精度所需的起始项随精度改变。

## 几乎处处收敛与依测度收敛

在任意测度空间中，几乎一致收敛蕴含[几乎处处收敛（Almost everywhere convergence）](Almost-everywhere-convergence.md)，也蕴含[依测度收敛（Convergence in measure）](Convergence-in-measure.md)。[^2]

> [!proof]- 证明
> 对每个 $k$，取满足 $\mu(E_k)<1/k$ 且在 $E_k^c$ 上一致收敛的例外集。所有不收敛点都在 $\bigcap_k E_k$ 内，这个交集的测度为零。
>
> 另取 $\eta,\varepsilon>0$。由定义，对充分大的 $n$ 有 $\{|f_n-f|>\varepsilon\}\subseteq E$，所以该集合的测度小于 $\eta$。由 $\eta$ 的任意性即得依测度收敛。

在有限测度空间上，[Egorov 定理（Egorov’s theorem）](Egorov-theorem.md)给出第一个蕴含的逆命题。第二个蕴含的逆命题即使在概率空间上也不成立，见[打字机序列（typewriter sequence）](Convergence-in-measure.md)。

在上面的幂函数例子中，不能把“任意小测度的集合”改为“零集”。若 $m(E)=0$，则 $(1-\delta,1)\setminus E$ 对每个 $0<\delta<1$ 都非空，从而 $\sup_{x\in[0,1]\setminus E}x^n=1$ 对所有 $n$ 成立。

**注**：无穷测度空间上的反例及加上可积控制条件后的结论，见[Egorov 定理（Egorov’s theorem）](Egorov-theorem.md)。

## 相关词条

[几乎处处收敛（Almost everywhere convergence）](Almost-everywhere-convergence.md) · [依测度收敛（Convergence in measure）](Convergence-in-measure.md) · [有限测度（Finite measure）](Finite-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§10.1，第 86 页，Theorem 10.8。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.4，第 62–63 页，Theorem 2.33 后关于 almost uniform convergence 的定义与 Exercise 39。
