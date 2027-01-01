---
title: "完备统计量（Complete statistic）"
aliases: ["完备统计量", "Complete statistic", "完备性", "Completeness", "有界完备性", "Bounded completeness"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



完备性（completeness）可以用来证明估计量的唯一性。若同一个完备统计量的两个可积函数在分布族的每个成员下期望相同，取它们的差即知两函数在每个成员下几乎必然相等。[^1]

## 定义

给定分布族 $\{P_\theta:\theta\in\Theta\}$ 和[统计量（Statistic）](Statistic.md) $T$。若每个使 $g(T)$ 在所有 $P_\theta$ 下可积的实值 Borel 函数 $g$ 都满足
$$
\bigl(\forall\theta,\ E_\theta g(T)=0\bigr)
\quad\Longrightarrow\quad
\bigl(\forall\theta,\ P_\theta\{g(T)=0\}=1\bigr),
$$
则称 $T$ 是完备统计量（complete statistic）。若只要求该蕴含对有界 $g$ 成立，就称 $T$ 有界完备（boundedly complete）。完备性蕴含有界完备性。[^1]

## 例：二项分布

若 $T\sim\mathrm{Bin}(n,p)$ 且 $p$ 取遍 $(0,1)$，则 $T$ 完备。的确，$E_pg(T)=0$ 除以 $(1-p)^n$ 后变为
$$
\sum_{k=0}^n g(k)\binom nk u^k=0,\qquad u=\frac p{1-p}>0.
$$
多项式在整个正半轴为零，故每个系数都为零。因为 $\binom nk>0$，得到 $g(k)=0$，$k=0,\ldots,n$。这里 $n$ 为固定正整数。

## 满秩指数族

在[指数族（Exponential family）](Exponential-family.md)的典范形式 $f_\eta(x)=h(x)e^{\eta^{\mathsf T}T(x)-A(\eta)}$ 下，设 $T$ 取值于 $\mathbb R^k$，自然参数空间 $\Xi$ 包含 $\mathbb R^k$ 中的非空开集。则 $T$ 完备且充分。自然参数空间本身可以包含边界点。[^1][^2]

> [!proof]- 证明
> 充分性由[因子分解定理（Factorization theorem）](Factorization-theorem.md)给出。证明完备性时，取 $\Xi$ 的一个内点 $\eta_0$，以 $Q$ 表示在 $\eta_0$ 下 $T$ 的分布。设 $\mathbb E_\eta g(T)=0$ 对每个 $\eta\in\Xi$ 成立。对充分小的 $u\in\mathbb R^k$，$\eta_0+u\in\Xi$，比较两密度得
> $$
> \int g(t)e^{u^{\mathsf T}t}\,Q(dt)
> =e^{A(\eta_0+u)-A(\eta_0)}\mathbb E_{\eta_0+u}g(T)=0.
> $$
> 且将 $g$ 换成 $|g|$ 后所对应的积分有限。取 $u=0$，得 $\int g^+\,dQ=\int g^-\,dQ=:c$，其中 $g^+=\max(g,0)$、$g^-=\max(-g,0)$。
>
> 若 $c=0$，则 $g=0$ 在 $Q$ 下几乎处处成立。若 $c>0$，则以 $g^+/c$ 和 $g^-/c$ 为相对于 $Q$ 的密度的两个概率测度，其[矩母函数（Moment-generating function）](Moment-generating-function.md)在原点邻域内相同。由矩母函数的唯一性，两测度相同，从而 $g^+=g^-$ 在 $Q$ 下几乎处处成立。于是 $g(T)=0$ 在 $\eta_0$ 下几乎必然成立。由于所有密度有相同的零集，各 $P_\eta$ 互相绝对连续，结论对每个 $\eta$ 成立。

## 充分性不保证完备性

令 $X_1,\ldots,X_n$ 独立同分布于成功概率为 $p\in(0,1)$ 的 Bernoulli 分布，其中 $n\ge2$。整个样本是[充分统计量（Sufficient statistic）](Sufficient-statistic.md)。但 $\mathbb E_p(X_1-X_2)=0$，而 $P_p(X_1\ne X_2)=2p(1-p)>0$。所以整个样本连有界完备性都不具备。成功次数 $\sum_i X_i$ 则既充分又完备。关于无偏估计量的唯一性，见 [Lehmann–Scheffé 定理（Lehmann–Scheffé theorem）](Lehmann-Scheffe-theorem.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.2.3，Definition 2.6、Proposition 2.1 和 Example 2.15，第 110–111 页。矩母函数的唯一性见 Theorem 1.6(ii)，第 35 页。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，PDF 第 9–10 页，例 2，正负部分分别归一化并比较矩母函数。
