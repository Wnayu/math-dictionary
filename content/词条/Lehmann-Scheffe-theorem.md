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



寻找最优无偏估计时，若已有一个完备充分统计量，就可以先找它的无偏函数，免去逐个比较竞争者的方差。

## 定理

设 $S$ 同时是[完备统计量（Complete statistic）](Complete-statistic.md)和[充分统计量（Sufficient statistic）](Sufficient-statistic.md)，目标 $g(\theta)$ 有一个对每个参数均平方可积的无偏估计 $U$。则 $E_\theta(U\mid S)$ 有一个不依赖参数的版本 $h(S)$，它在每个 $P_\theta$ 下几乎必然唯一，且对任一平方可积无偏估计 $V$ 都有
$$
\operatorname{Var}_\theta h(S)\le\operatorname{Var}_\theta V.
$$
这就是一致最小方差无偏估计量（uniformly minimum variance unbiased estimator，UMVUE）。[^1]

> [!proof]- 证明
> 由[Rao–Blackwell 定理（Rao–Blackwell theorem）](Rao-Blackwell-theorem.md)，$h(S)$ 无偏。将 $V$ 同样条件化得 $\widetilde h(S)$。对所有 $\theta$ 有 $E_\theta[h(S)-\widetilde h(S)]=0$，完备性使两者几乎必然相等。再由方差分解得到所需不等式。若 $V$ 也对每个参数达到最小方差，则分解中的 $E_\theta(V-\widetilde h(S))^2=0$，从而 $V=h(S)$ 几乎必然。

## 估计 Poisson 分布的单点概率

设 $X_i$ 独立服从 $\operatorname{Pois}(\lambda)$，$\lambda>0$，$n\ge2$。固定非负整数 $k$，要估计 $P_\lambda(X_1=k)$，先取 $U=\mathbf1_{\{X_1=k\}}$。总数 $S=\sum_i X_i$ 是满秩一参数[指数族（Exponential family）](Exponential-family.md)的完备充分统计量。[^2]

给定 $S=s$ 后，$X_1$ 服从 $\operatorname{Bin}(s,1/n)$。这是因为 $X_1$ 和 $S-X_1$ 独立，分别有均值 $\lambda$ 与 $(n-1)\lambda$ 的 Poisson 分布，将两个概率质量相乘再除以 $P(S=s)$ 即可。因此所求估计量在 $s<k$ 时取 $0$，在 $s\ge k$ 时取
$$
h(s)=\binom sk n^{-k}(1-1/n)^{s-k}.
$$
特别地，估计 $e^{-\lambda}$ 时用 $(1-1/n)^S$，它不等于把样本均值代入指数得到的 $e^{-\bar X}$。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 3.1，Theorem 3.1，第 161–162 页。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 16–18 页，Poisson 单点概率的条件化。
