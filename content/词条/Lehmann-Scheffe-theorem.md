---
title: "Lehmann–Scheffé 定理（Lehmann–Scheffé theorem）"
aliases: ["Lehmann–Scheffé 定理", "Lehmann–Scheffé theorem", "一致最小方差无偏估计量", "Uniformly minimum variance unbiased estimator", "UMVUE", "UMVU"]
type: theorem
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Lehmann–Scheffé 定理（Lehmann–Scheffé theorem）通过对充分统计量取条件期望来构造无偏估计量，再用完备性证明这个统计量的无偏函数几乎必然唯一。比较方差时，以下采用各参数处方差有限的版本。[^1]

## 定义

令 $g(\theta)$ 为实值目标。如果存在 $U$ 使 $\mathbb E_\theta|U|<\infty$ 且 $\mathbb E_\theta U=g(\theta)$ 对所有 $\theta$ 成立，则称 $g$ 可估（estimable）。若一个[无偏估计量（unbiased estimator）](Point-estimator.md)的方差在每个参数处都不大于其他无偏估计量的方差，则称它为一致最小方差无偏估计量（uniformly minimum variance unbiased estimator，UMVUE）。[^1]

## 定理

设 $S$ 同时是[完备统计量（Complete statistic）](Complete-statistic.md)和[充分统计量（Sufficient statistic）](Sufficient-statistic.md)。若 $g$ 可估，取任一无偏估计 $U$，令 $h(S)$ 为 $\mathbb E_\theta[U\mid S]$ 的不依赖 $\theta$ 的版本。则 $h(S)$ 是 $S$ 的函数中唯一的无偏估计量。这里的唯一性指对任意 $\theta$ 都几乎必然相等。[^1]

若还存在对每个参数都平方可积的无偏估计量，则 $h(S)$ 也是平方可积的，且对每个平方可积无偏估计量 $V$ 和每个 $\theta$ 都有
$$
\operatorname{Var}_\theta h(S)\le\operatorname{Var}_\theta V.
$$
因此 $h(S)$ 是唯一的 UMVUE。这里对 $V$ 的平方可积性要求可在逐点比较中放宽，当 $\operatorname{Var}_\theta V=+\infty$ 时，上述不等式自动成立。

> [!proof]- 证明
> 由充分性和迭代条件期望，$h(S)$ 是统计量且无偏。若另一个可积的函数 $\widetilde h(S)$ 也无偏，则对每个 $\theta$ 都有 $\mathbb E_\theta[h(S)-\widetilde h(S)]=0$，由完备性得两者几乎必然相等。
>
> 若存在平方可积的无偏估计量，可用它作为 $U$。由条件 Jensen 不等式，$h(S)$ 平方可积。对任意平方可积的无偏估计量 $V$ 再作同样的运算，$\mathbb E_\theta[V\mid S]$ 必与 $h(S)$ 几乎必然相等。由 [Rao–Blackwell 定理（Rao–Blackwell theorem）](Rao-Blackwell-theorem.md) 中的平方误差分解，
> $$
> \operatorname{Var}_\theta V=\operatorname{Var}_\theta h(S)+\mathbb E_\theta[(V-h(S))^2].
> $$
> 若 $V$ 也处处达到最小方差，则最后一项处处为零，故 $V=h(S)$ 几乎必然。

## 例：Poisson 分布的单点概率

设 $X_1,\ldots,X_n$ 独立同分布于 $\operatorname{Pois}(\lambda)$，$\lambda>0$，$n\ge2$。固定非负整数 $k$，要估计 $P_\lambda(X_1=k)$，先取 $U=\mathbf1_{\{X_1=k\}}$。联合概率质量函数中含 $\lambda$ 的因子为 $\exp\{(\log\lambda)\sum_i X_i-n\lambda\}$，自然参数 $\log\lambda$ 取遍实线。故 $S=\sum_i X_i$ 是满秩一参数[指数族（Exponential family）](Exponential-family.md)的完备充分统计量。[^2]

给定 $S=s$ 后，$X_1$ 服从 $\operatorname{Bin}(s,1/n)$。这是因为 $X_1$ 和 $S-X_1$ 独立，分别有均值 $\lambda$ 与 $(n-1)\lambda$ 的 Poisson 分布，将两个概率质量相乘再除以 $P(S=s)$ 即可。因此所求估计量在 $s<k$ 时取 $0$，在 $s\ge k$ 时取
$$
h(s)=\binom sk n^{-k}(1-1/n)^{s-k}.
$$
特别地，估计 $e^{-\lambda}$ 时得到 $(1-1/n)^S$。另一种做法是代入样本均值得 $e^{-\bar X}$，但后者有偏。因为 $S\sim\operatorname{Pois}(n\lambda)$，由[概率生成函数（Probability generating function）](Probability-generating-function.md)，
$$
\mathbb E_\lambda e^{-\bar X}=\exp\{n\lambda(e^{-1/n}-1)\}>e^{-\lambda}.
$$
严格不等式由 $e^{-1/n}>1-1/n$ 得到。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§3.1，第 161–162 页，estimable parameter、Definition 3.1 和 Theorem 3.1（Lehmann–Scheffé theorem）。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，PDF 第 15–16 页，Lehmann–Scheffé 定理，及第 17–18 页，例 11（Poisson 单点概率）。
