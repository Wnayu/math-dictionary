---
title: "因子分解定理（Factorization theorem）"
aliases: ["因子分解定理", "Factorization theorem", "Neyman–Fisher 因子分解定理", "Fisher–Neyman factorization theorem"]
type: theorem
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



直接求连续样本在给定某个统计量后的分布，常会遇到条件事件概率为零的问题。密度的分解给出了另一种判断充分性的方法。

## 定理

设 $\mathbb R^n$ 上的样本分布族 $\{P_\theta\}$ 由同一个 $\sigma$ 有限测度 $\nu$ 支配，取密度 $f_\theta=dP_\theta/d\nu$。实向量值 Borel 统计量 $T$ 是[充分统计量（Sufficient statistic）](Sufficient-statistic.md)，当且仅当存在与参数无关的非负可测函数 $h$ 和非负可测函数 $g_\theta$，使每个 $\theta$ 都满足
$$
f_\theta(x)=g_\theta(T(x))h(x)\qquad \nu\text{-几乎处处}.
$$
支撑集随参数变化时，密度里的指示函数也要参加分解。[^1]

> [!proof]- 可数样本空间上的证明
> 取计数测度。若有上述分解，对 $P_\theta(T=t)>0$ 的纤维，
> $$
> P_\theta(X=x\mid T=t)=
> \frac{\mathbf1_{\{T(x)=t\}}h(x)}{\sum_{y:T(y)=t}h(y)}.
> $$
> 有某个参数赋予正质量的纤维，其分母有限且为正。其余纤维可任取同一概率分布。
>
> 反过来，若给定 $T$ 的条件概率核 $K$ 可以不依赖参数，则
> $P_\theta(X=x)=K(T(x),\{x\})P_\theta(T=T(x))$。依次取这两个因子为 $h(x)$ 与 $g_\theta(T(x))$ 即可。[^2]

## 参数决定支撑集

从 $U(0,\theta)$ 独立抽样，$\theta>0$，令 $x_{(1)}=\min_i x_i$，$x_{(n)}=\max_i x_i$。联合密度为
$$
\mathbf1_{\{x_{(1)}>0\}}\ \theta^{-n}\mathbf1_{\{x_{(n)}<\theta\}}.
$$
前一因子不含参数，后一因子只借助最大值使用样本。因此 $X_{(n)}$ 充分。若漏掉第二个指示函数，就会错误地以为数据完全没有作用。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Theorem 2.2，式 (2.11)。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 7–8 页。
