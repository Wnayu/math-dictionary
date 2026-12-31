---
title: "零集（Null set）"
aliases:
  - "零集"
  - "Null set"
  - "可忽略集"
  - "Negligible set"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Folland 和 Bass 对零集（null set）的约定在不完备测度空间上不同。关键是集合本身是否必须属于给定的 $\sigma$-代数。[^3][^2]

## 定义

固定测度空间 $(X,\mathcal A,\mu)$。这里采用 Folland 的约定，零集（null set）是满足 $N\in\mathcal A$ 且 $\mu(N)=0$ 的集合。[^1][^3] 若 $S\subseteq N$，则称 $S$ 为可忽略集（negligible set）。按 Fremlin 的定义，$S$ 本身不必可测。[^4]

**注**：Bass 与 Fremlin 都把上面的任一 $S$ 称为 null set。若 $\mu$ 为[完备测度（complete measure）](Complete-measure.md)，则 $S$ 也可测，两种约定一致。若 $S$ 不可测，原测度 $\mu$ 在 $S$ 上没有定义，完备化后才有 $\bar\mu(S)=0$。[^2][^4]

## 例：Lebesgue 测度加上一个 Dirac 测度

将 $[0,1]$ 上的长度测度 $\lambda$ 改为 $\mu=\lambda+\delta_{1/2}$。集合 $\mathbb Q\cap[0,1]$ 在 $\lambda$ 下为零集，在 $\mu$ 下却有质量一。删去 $1/2$ 后，剩余的有理数集对两个测度都为零集。使用“几乎处处”时应先辨明所依据的测度。

## 性质

零集的可测子集仍是零集，可数个零集的并仍是零集。记 $E\triangle F$ 为[对称差（symmetric difference）](Set-algebra.md)，即只属于两集合之一的点组成的集合；下文 $\sqcup$ 表示不交并。若 $E\triangle F$ 包含于可测零集且 $E,F$ 都可测，则 $\mu(E)=\mu(F)$，即使共同值为无穷也成立。

> [!proof]- 对称差为零集时两个集合的测度相等
> 写 $E=(E\cap F)\sqcup(E\setminus F)$。第二项为可测零集，所以 $\mu(E)=\mu(E\cap F)$；同理 $\mu(F)=\mu(E\cap F)$。这里未使用 $\infty-\infty$。

## 计数测度、Lebesgue 测度与 Dirac 测度的零集

Lebesgue 测度下 $\mathbb Q$、单点集和标准 Cantor 集都是零集。Cantor 集不可数；$\mathbb Q$ [稠密（dense）](Topological-space.md)。因此零测集既可以不可数，也可以稠密。[^2][^3]

计数测度下只有空集是零集。[Dirac 测度（Dirac measure）](Dirac-measure.md) $\delta_a$ 下所有不含 $a$ 的可测集都是零集。可忽略哪些点取决于测度。

不可数个零集的并未必零测。例如在 Lebesgue 测度下，$[0,1]=\bigcup_{x\in[0,1]}\{x\}$ 的测度为 $1$。若只取 $x$ 遍历一个[Vitali 集（Vitali set）](Vitali-set.md)，所得并甚至不可测。

## 相关词条

[几乎处处（Almost everywhere）](Almost-everywhere.md) · [完备测度（complete measure）](Complete-measure.md) · [Cantor 集（Cantor set）](Cantor-set.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 7、9 页，Definition 1.16、Exercise 1.22。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 19 页，Definition 3.7 后的 null set 约定。第 32 页，Examples 4.10–4.11。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.3，第 26 页，null set 与 complete。第 27 页，Exercise 12(a)（有限测度情形）。第 38 页，Proposition 1.22（Cantor 集）。

[^4]: D. H. Fremlin，*Measure Theory*，第 1 卷，[112D(a)–(b)，Negligible sets](https://www1.essex.ac.uk/maths/people/fremlin/chap11.pdf#page=11)。
