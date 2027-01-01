---
title: "统计量（Statistic）"
aliases: ["统计量", "Statistic", "抽样分布", "Sampling distribution", "样本均值", "Sample mean", "样本方差", "Sample variance"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



统计量（statistic）是样本的已知可测函数。给定观测值就能算出统计量的值，尽管它的分布可能取决于未知的总体。[^1]

## 定义

设样本 $X$ 的取值空间为 $(\mathcal X,\mathcal A)$，$T:(\mathcal X,\mathcal A)\to(\mathcal T,\mathcal B)$ 为已知的[可测映射（measurable map）](Measurable-function.md)。则 $T(X)$ 是统计量。取恒等映射就得到样本本身，取最大值或平均数则得到实值统计量。[^1]

给定[统计模型（Statistical model）](Statistical-model.md)，记 $P_\theta$ 为样本向量 $X$ 的分布。统计量的抽样分布（sampling distribution）是下列[推前测度（Pushforward measure）](Pushforward-measure.md)。[^2][^3]
$$
(P_\theta\circ T^{-1})(B)
=P_\theta\big(\{x:T(x)\in B\}\big),\qquad B\in\mathcal B.
$$

对于实向量值统计量 $T(X)$ 和 $U(X)$，若它们生成相同的 $\sigma$-代数，则由 [Doob–Dynkin 引理（Doob–Dynkin lemma）](Doob-Dynkin-lemma.md)，二者可表示为彼此的可测函数。知道其中一个的值就可以确定另一个。例如样本量 $n$ 固定时，样本和与样本均值有这个性质。[^1]

## 样本均值与样本方差

设 $X_1,\ldots,X_n$ 是独立同分布的实随机变量，$\mathbb EX_i=\mu$ 且 $\operatorname{Var}(X_i)=\sigma^2<\infty$。样本均值（sample mean）
$$
\bar X=\frac1n\sum_{i=1}^n X_i
$$
满足 $\mathbb E\bar X=\mu$ 和 $\operatorname{Var}(\bar X)=\sigma^2/n$。若 $n\ge2$，则样本方差（sample variance）[^1]
$$
S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2
$$
满足 $\mathbb E S^2=\sigma^2$。若均值已知，直接用 $\mu$ 代替 $\bar X$，则应将分母改为 $n$ 才有相同的期望。

> [!proof]- 证明
> 期望的线性性给出 $\mathbb E\bar X=\mu$，独立性给出 $\operatorname{Var}(\bar X)=n^{-2}\sum_{i=1}^n\operatorname{Var}(X_i)=\sigma^2/n$。由 $\sum_i(X_i-\bar X)=0$ 展开平方可得
> $$
> \sum_i(X_i-\bar X)^2=\sum_i(X_i-\mu)^2-n(\bar X-\mu)^2.
> $$
> 右端两项的期望分别为 $n\sigma^2$ 和 $\sigma^2$。两式相减再除以 $n-1$ 即得结论。

## 含有未知参数的量

$\bar X$ 是统计量。若总体均值 $\mu$ 未知，则 $\sqrt n(\bar X-\mu)/S$ 无法只由样本计算得出。在 $n\ge2$、$X_i$ 独立同分布于 $N(\mu,\sigma^2)$ 且 $\sigma>0$ 时，$P(S>0)=1$，上述量服从自由度为 $n-1$ 的 $t$ 分布，与 $\mu,\sigma^2$ 无关，因而可用作[枢轴量（Pivotal quantity）](Pivotal-quantity.md)。若将 $\mu$ 换成事先给定的数 $\mu_0$，得到的就是统计量。[^1]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.1.1，式 (2.1)–(2.2)，第 92 页，§2.2.1，第 100–102 页，statistic 的定义、Example 2.8，另见 Example 2.18（第 112 页）、第 412 页单样本 $t$ 检验和 Definition 7.1（第 471 页）。

[^2]: Duke University，STA 611，§8.1，Sampling distribution of a statistic，2012 年秋，第 2 张幻灯片（术语 sampling distribution）。

[^3]: Bodhisattva Sen，[GU4204: Statistical Inference](https://sites.stat.columbia.edu/bodhi/Talks/Lecture-Notes-Sp-2020.pdf#page=39)，Columbia University，2020，§6，第 39 页，The sampling distribution of a statistic。
