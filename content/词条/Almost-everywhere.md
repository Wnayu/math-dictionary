---
title: "几乎处处（Almost everywhere）"
aliases:
  - "几乎处处"
  - "Almost everywhere"
  - "几乎必然"
  - "Almost surely"
  - "版本"
  - "Version"
  - "修改"
  - "Modification"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



几乎处处（almost everywhere，a.e.）允许一个性质在零测例外集上失败。在概率空间中，同一概念称为几乎必然（almost surely，a.s.）。[^3]

## 定义

在测度空间 $(X,\mathcal A,\mu)$ 上，性质 $P(x)$ 对 $\mu$ 几乎处处成立，是指存在可测集 $N$，$\mu(N)=0$，且 $x\notin N$ 时 $P(x)$ 成立。这样定义无需预先假定“失败点集合”本身可测。[^1][^2]

若 $f=g$ 几乎处处，记作 $f=g\ \mu\text{-a.e.}$。对于可测实值函数，这等价于 $\mu(\{f\ne g\})=0$，其中 $\{f\ne g\}=\{x\in X:f(x)\ne g(x)\}$；这种由函数条件指定集合的简写见[可测函数（Measurable function）](Measurable-function.md)。零集的补集称为余零集（co-null set）或全测度集（set of full measure）。[^3]

对于仅由几乎处处相等确定的对象，满足所需可测性与定义等式的一个代表称为它的版本（version）。例如，[条件期望（Conditional expectation）](Conditional-expectation.md)的版本须对给定的子 $\sigma$-代数可测，并在其中每个事件上满足积分等式。[^4] 对一个在完备化上可测的实函数，若 $g$ 为[Borel 可测函数（Borel measurable function）](Borel-measurable-function.md)且与之几乎处处相等，则 $g$ 是它的 Borel 可测版本。这样的 $g$ 的构造见[完备测度与完备化（Complete measure and completion）](Complete-measure.md)。

## 随机过程的修改与不可区分性

对同一概率空间上的两个实值[随机过程（stochastic processes）](Stochastic-process.md)，若每个固定 $t$ 都有 $P(X_t=Y_t)=1$，则称 $Y$ 为 $X$ 的修改（modification）。若存在同一个概率为一的事件，在该事件上所有 $t$ 都有 $X_t=Y_t$，则称两过程不可区分（indistinguishable）。当指标集只有一个元素时，修改的定义就是两个随机变量几乎必然相等。[^5]

若两个过程在 $[0,1]$ 上的路径都几乎必然连续，则它们互为修改就能推出不可区分。取所有有理时刻相等的事件与两条路径均连续的满概率事件的交，得到一个满概率事件。在此事件上，由有理数的稠密性和路径连续性得到所有时刻的等式。[^5]

## 例外集的可数并

**注**：若每个 $P_n$ 都几乎处处成立，则它们在共同余零集上同时成立，因为可数个例外零集的并仍是零集。但不可数族不能这样处理。

例如在配备 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)的 $[0,1]$ 上令 $P_t(x)$ 为“$x\ne t$”。对每个固定 $t$，$P_t$ 几乎处处成立；却不存在任何 $x$ 能使全部 $P_t(x)$ 同时成立。因而“对每个参数，几乎处处”与“几乎处处，对每个参数”不能直接互换。

## 几乎处处相等的函数的积分

若 $f,g$ 都可测且几乎处处相等，则当两者非负时，它们的非负积分相同；当两者可积时，它们的实或复积分也相同。这是[Lp 空间（Lp space）](Lp-space.md)以几乎处处[等价类（Equivalence class）](Equivalence-relation.md)为元素的原因。[^1]

在[完备测度空间（complete measure space）](Complete-measure.md)中，可测函数在可测零集上的任意修改仍可测。在不完备空间中，若选取可测零集的不可测子集 $S$，则即使 $\mathbf1_S=0$ 几乎处处，$\mathbf1_S$ 也不对原来的 $\sigma$-代数可测。

**注**：若 $\mu(X)=\infty$，只写 $\mu(E)=\mu(X)$ 不能表示 $E$ 为全测度集。例如 $E=[0,\infty)$ 与 $\mathbb R$ 的 Lebesgue 测度同为无穷，但补集并非零集；正确条件是 $\mu(X\setminus E)=0$。

## 相关词条

[零集（Null set）](Null-set.md) · [完备测度（complete measure）](Complete-measure.md) · [Lebesgue 积分（Lebesgue integral）](Lebesgue-integral.md) · [Lp 空间（Lp space）](Lp-space.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 7、9、16 页，Definition 1.16、Exercise 1.22、Theorem 1.30(5)。积分相同的结论要求修改后的函数仍可测，或采用完备化。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 45 页，Definition 5.9，结合第 19 页 null set 的约定。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 6 页，Definition 1.1.12（almost every、almost surely、co-null set、full measure）。

[^4]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.1，第 206 页，version of a conditional expectation。

[^5]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§2.2，第 23–24 页，Definition 2.7 后对 modification、indistinguishability 与连续路径的讨论。
