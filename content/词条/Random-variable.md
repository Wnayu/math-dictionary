---
title: "随机变量（Random variable）"
aliases: ["随机变量", "Random variable", "随机元素", "Random element"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



实值随机变量（random variable）是概率空间上的实值可测函数。可测性保证每个 Borel 集 $B$ 对应一个事件 $\{X\in B\}$，从而可以定义 $X$ 的[分布（distribution）](Law-of-a-random-variable.md)。[^1]

## 定义

设 $(\Omega,\mathcal F,P)$ 是[概率空间（Probability space）](Probability-measure.md)。实值随机变量是可测映射 $X:(\Omega,\mathcal F)\to(\mathbb R,\mathcal B(\mathbb R))$，即对每个 Borel 集 $B$，事件 $\{X\in B\}=\{\omega:X(\omega)\in B\}$ 属于 $\mathcal F$。取值在任意可测空间 $(S,\mathcal S)$ 的可测映射称随机元素（random element）；取值在 $\mathbb R^d$ 的情形见[随机向量（Random vector）](Random-vector.md)。[^1]

若允许 $X$ 取值 $\pm\infty$，则称 $X$ 为扩展实值随机变量。此时对 $[-\infty,\infty]$ 采用其 Borel 结构。[^2]$X^{-1}(B)$ 表示集合逆像，不要求 $X$ 可逆，详见[可测函数（Measurable function）](Measurable-function.md)。

## 例：指示函数的可测性

令 $\Omega=\{1,\ldots,6\}$，$A=\{4,5,6\}$，$\mathcal F=\{\varnothing,A,A^c,\Omega\}$。指示函数 $X=\mathbf1_A$ 是随机变量，因为 $X^{-1}(B)$ 只取决于 $0,1$ 中哪些数属于 $B$，因而必在 $\mathcal F$ 中。函数 $Y(\omega)=\omega$ 却不关于 $\mathcal F$ 可测，因为 $\{Y=2\}=\{2\}\notin\mathcal F$。

## 有理端点的半直线

实值函数 $X$ 是随机变量，当且仅当 $\{X\le q\}\in\mathcal F$ 对每个 $q\in\mathbb Q$ 成立。这是 Durrett 的 Theorem 1.3.1 应用于生成族 $\{(-\infty,q]:q\in\mathbb Q\}$ 的结论。[^1]

> [!proof]- 证明
> 必要性来自 $(-\infty,q)$ 和 $(-\infty,q]$ 都是 Borel 集。反过来，使 $X^{-1}(B)\in\mathcal F$ 成立的 $B\subseteq\mathbb R$ 构成一个 $\sigma$-代数。对任意 $a\in\mathbb R$，取有理数列 $q_n\downarrow a$，则 $(-\infty,a]=\bigcap_n(-\infty,q_n]$。故该 $\sigma$-代数包含一切左半直线，从而包含 $\mathcal B(\mathbb R)$。

若 $X$ 取值于 $(S,\mathcal S)$，且 $g:(S,\mathcal S)\to(T,\mathcal T)$ 可测，则 $g(X)$ 是随机元素。随机变量的可数上确界、下确界及存在的逐点极限也可测；上、下确界可以取无穷值。证明见[可测函数（Measurable function）](Measurable-function.md)。

## 随机变量生成的 σ-代数

$\sigma(X)=\{X^{-1}(B):B\in\mathcal S\}$ 是使 $X$ 可测的最小的 $\sigma$-代数，见[生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)。[^1]两个点若给出相同的 $X$ 值，就不能被 $\sigma(X)$ 中的事件区分。在实值情形，$\sigma(X)$-可测的实随机变量可以写成 $g(X)$，其中 $g$ 为 Borel 函数。详见[Doob–Dynkin 引理（Doob–Dynkin lemma）](Doob-Dynkin-lemma.md)。

## 例

对事件 $A\in\mathcal F$，指示函数 $1_A$ 是随机变量，且 $\sigma(1_A)=\{\varnothing,A,A^c,\Omega\}$。若 $\Omega$ 有限且 $\mathcal F=2^\Omega$，任意实函数都可测；若 $\mathcal F=\{\varnothing,\Omega\}$，可测实函数只能是常数。这两个例子说明可测性取决于给定的 $\sigma$-代数。

**注**：随机变量“几乎必然相等”允许在零概率集上不同；它与“同分布”不可互换。前者的版本约定见[几乎处处（Almost everywhere）](Almost-everywhere.md)，后者见[随机变量的分布（Law of a random variable）](Law-of-a-random-variable.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.2 第 10 页，§1.3 Random Variables，第 15–16 页，Theorem 1.3.1、式 (1.3.1)、Examples 1.3.2–1.3.3、Theorem 1.3.4。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 1 章，第 5 页，扩展实直线（extended real line）上的可测函数。
