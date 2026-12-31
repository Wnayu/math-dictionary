---
title: "限制测度（Restricted measure）"
aliases:
  - "限制测度"
  - "Restricted measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



限制测度（restriction of a measure）可以定义在原空间上，也可以定义在可测子集上。两种写法给同一个可测子集赋予相同的值，区别在于测度的定义域。[^1][^3]

## 定义

设 $(X,\mathcal A,\mu)$ 是测度空间，$A\in\mathcal A$。在原空间上定义
$$
(\mu|_A)(E)=\mu(E\cap A),\qquad E\in\mathcal A.
$$
这里 $\mu|_A$ 的定义域仍为 $\mathcal A$。由 $(\bigsqcup_n E_n)\cap A=\bigsqcup_n(E_n\cap A)$ 可知它是测度。Folland 的记号为 $\mu_A$。[^3][^2]

若以 $A$ 为底空间，采用[迹 σ-代数（trace sigma-algebra）](Measurable-space.md) $\mathcal A|_A=\{E\cap A:E\in\mathcal A\}$，可令 $\nu(B)=\mu(B)$，$B\in\mathcal A|_A$。此式有意义，因为 $A$ 可测。两种写法的关系是 $(\mu|_A)(E)=\nu(E\cap A)$。[^1]

## 限制测度与条件概率

若 $P$ 为概率测度且 $P(A)>0$，则 $P(E\mid A)=(P|_A)(E)/P(A)$。例如对 $[0,1]$ 上的均匀概率，$A=[0,1/4]$ 时 $(P|_A)(X)=1/4$。对 $E=[0,1/8]$，$(P|_A)(E)=1/8$，而[条件概率与 Bayes 公式（Conditional probability and Bayes formula）](Conditional-probability.md) $P(E\mid A)=1/2$。

## 对限制测度的积分

若 $f$ 为非负可测函数，或为在 $A$ 上绝对可积的实值或复值可测函数，则[^2]
$$
\int_X f\,d(\mu|_A)=\int_X f\mathbf1_A\,d\mu=\int_A f\,d\mu.
$$
其中 $\mathbf1_A$ 是 $A$ 的[指示函数（indicator function）](Measurable-function.md)。在原空间的解释下，也可写 $\mu|_A=\mathbf1_A\mu$，这是[具有密度的测度（measure with density）](Weighted-measure.md)的特例。若 $\mu(A)<\infty$，限制测度有限；若 $0<\mu(A)<\infty$，再除以 $\mu(A)$ 可得到集中在 $A$ 中的概率测度。这里“集中在 $A$”指该新测度对 $X\setminus A$ 赋值为零，见[测度的集中与支撑（concentration and support of a measure）](Support-of-a-measure.md)；除以总质量的操作称为[归一化（normalization）](Probability-measure.md)。

> [!proof]- 证明
> 对 $f=\mathbf1_B$，三项都等于 $\mu(A\cap B)$。由有限线性组合得到非负简单函数情形。取非负简单函数列逐点递增到 $f$，用[单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)即得非负可测函数情形。再分解实部、虚部及其正负部即可处理可积情形。

## 例

把实直线的 Lebesgue 测度限制到 $[0,1]$，就是区间上的[均匀概率（uniform probability）](Law-of-a-random-variable.md)。把 [Dirac 测度（Dirac measure）](Dirac-measure.md) $\delta_a$ 限制到 $A$，若 $a\in A$ 则得到 $\delta_a$ 本身；若 $a\notin A$ 得到零测度。

## 限制到可测集与限制到子 σ-代数

**注**：可测结构的迹 $\mathcal A|_S$ 对任意子集 $S$ 都能定义，但当 $S$ 不可测时，$\mu(E\cap S)$ 未必有意义。另一个常见操作是把测度限制到更小的 $\sigma$-代数 $\mathcal G\subseteq\mathcal A$，定义 $\mu|_{\mathcal G}:\mathcal G\to[0,\infty]$ 为 $(\mu|_{\mathcal G})(E)=\mu(E)$。这时底层点集仍是 $X$，只缩小可测事件范围，与区域限制 $\mu|_A$ 的交集公式不同。任何子 $\sigma$-代数都允许这种限制，但原测度的 $\sigma$-有限性未必保留，因为原来的有限可测覆盖可能不属于 $\mathcal G$。 例如把 $\mathbb N$ 上的计数测度限制到 $\{\varnothing,\mathbb N\}$，此时唯一测度有限的可测集是空集。

## 相关词条

[可测空间（Measurable space）](Measurable-space.md) · [有限测度（Finite measure）](Finite-measure.md) · [概率测度（Probability measure）](Probability-measure.md) · [Lebesgue 积分（Lebesgue integral）](Lebesgue-integral.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 5、18 页，Example 1.12，§1.4，式 (1.3)–(1.4) 与 Exercise 1.36（restriction）。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 21、97 页，Exercises 3.6、11.2。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.3，第 27 页，Exercise 10，原空间上的测度。
