---
title: "极小充分统计量（Minimal sufficient statistic）"
aliases: ["极小充分统计量", "Minimal sufficient statistic", "极小充分性", "Minimal sufficiency"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



同一个样本空间上，参数范围的改变可以改变最简的充分统计量。样本最大值是否值得完整保留，取决于哪些端点原本就不可能。

## 定义

若 $T$ 是[充分统计量（Sufficient statistic）](Sufficient-statistic.md)，且对任意其他充分统计量 $S$ 都有一个可测函数 $a$，使 $T=a(S)$ 对每个参数值几乎必然成立，则称 $T$ 极小充分。这里比较的是统计量保留的信息，不是向量的维数。[^1]

## 端点已知大于 1

设 $X_1,\dots,X_n$ 独立同分布于 $U(0,\theta)$，已知 $\theta>1$。令 $M=\max_i X_i$。在所有坐标为正时，令 $T=\max(1,M)$，则
$$
L_x(\theta)=\theta^{-n}\mathbf1_{\{\theta>M\}}
=\theta^{-n}\mathbf1_{\{\theta>T\}},\qquad \theta>1 .
$$
若 $M$ 从 $0.3$ 变为 $0.9$，可行端点的集合相同。若它从 $1.2$ 变为 $1.8$，则区间 $(1.2,1.8]$ 内的端点被排除。这正是[似然函数（Likelihood function）](Likelihood-function.md)所区分的信息。[^2]

> [!proof]- 极小性的证明
> [因子分解定理（Factorization theorem）](Factorization-theorem.md)给出 $T$ 充分。对任意充分统计量 $S$，写 $f_q(x)=h(x)g_q(S(x))$，先只取有理数 $q>1$。去掉一个共同的 Lebesgue 零集后，这些等式同时成立。在正坐标区域，总能选到 $q>M$ 使 $f_q(x)>0$，故 $h(x)>0$。于是
> $$
> T(x)=\inf\{q\in\mathbb Q:q>1,\ g_q(S(x))>0\}.
> $$
> 右端是 $S$ 的可测函数，且在每个模型下几乎必然有限。全程都无需对两个可能同时为零的密度作除法。

若允许所有 $\theta>0$，同一证明改取 $q>0$ 将给出 $M$ 自身的极小充分性。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 2.5，Theorem 2.3。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 8–9 页，均匀分布端点的例子。
