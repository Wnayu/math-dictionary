---
title: "经验分布（Empirical distribution）"
aliases: ["经验分布", "Empirical distribution", "经验分布函数", "Empirical distribution function", "经验测度", "Empirical measure", "经验过程", "Empirical process", "Glivenko–Cantelli 定理", "Glivenko–Cantelli theorem", "Kolmogorov–Smirnov 统计量", "Kolmogorov–Smirnov statistic"]
type: concept
tags: [statistics, probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



经验分布（empirical distribution）给每个样本下标相同的权重。相同观测值的权重相加。经验分布函数几乎必然一致收敛到总体分布函数，即使总体分布有原子，这一结论仍然成立。[^1][^2][^3]

## 定义

设实值随机变量 $X_1,X_2,\ldots$ 独立同分布，公共分布为 $\mu$，分布函数为 $F(x)=P(X_1\le x)$。经验测度（empirical measure）及经验分布函数（empirical distribution function）定义为[^1][^4]
$$
\widehat\mu_n=\frac1n\sum_{k=1}^n\delta_{X_k},\qquad
\widehat F_n(x)=\widehat\mu_n((-\infty,x])
=\frac1n\sum_{k=1}^n\mathbf1_{\{X_k\le x\}}.
$$
$\delta_a$ 是质量集中在 $a$ 的[Dirac 测度（Dirac measure）](Dirac-measure.md)。$\widehat\mu_n$ 是随样本变化的概率测度，$\widehat F_n$ 是右连续阶梯函数。在 $a$ 处的跳跃大小为 $\#\{i:X_i=a\}/n$。分布函数与分布的关系见[随机变量的分布（Law of a random variable）](Law-of-a-random-variable.md)。

对任一固定 $x$，计数 $n\widehat F_n(x)$ 服从 $\operatorname{Bin}(n,F(x))$，所以[^1][^2]
$$
E\widehat F_n(x)=F(x),\qquad
\operatorname{Var}(\widehat F_n(x))=\frac{F(x)[1-F(x)]}{n}.
$$

## 例：重复观测与样本分位数

取样本 $1,2,2,4,7$。在 $x=2$ 处，$\widehat F_n(2-)=1/5$，而 $\widehat F_n(2)=3/5$，跳跃大小为 $2/5$。从左边找第一个满足 $\widehat F_n(x)\ge1/2$ 的位置，便得到[样本分位数（Sample quantile）](Sample-quantile.md)中的中位数 $2$。[^1][^2]

把这些点质量作平滑得到[核密度估计量（Kernel density estimator）](Kernel-density-estimator.md)，从它们有放回地抽取新样本则是[自助法（Bootstrap）](Bootstrap.md)的基本构造。

## Glivenko–Cantelli 定理

Glivenko–Cantelli 定理（Glivenko–Cantelli theorem）断言，对上述独立同分布的实值样本，不论 $F$ 是否有跳跃点，均有[^1][^3][^4]
$$
\sup_{x\in\mathbb R}|\widehat F_n(x)-F(x)|\longrightarrow0
\quad\text{几乎必然}.
$$
由于两函数均右连续，对所有实数的上确界等于对有理数的上确界，故它是可测随机变量。该结论在同一个满概率事件上控制全部阈值。下述证明按 Durrett 的方法，同时考察每个分点的函数值和左极限。[^2][^3]

> [!proof]- 证明
> 对每个固定 $x$，[强大数定律（Strong law of large numbers）](Strong-law-of-large-numbers.md)分别应用于 $1_{\{X_k\le x\}}$ 和 $1_{\{X_k<x\}}$，给出
> $$
> \widehat F_n(x)\to F(x),\qquad
> \widehat F_n(x-)\to F(x-)
> \quad\text{几乎必然},
> $$
> 其中 $F(x-)=P(X_1<x)$ 是左极限，经验函数的左极限相应只计数严格小于 $x$ 的观测。
>
> 对整数 $m\ge2$，取分位数 $q_{j,m}=\inf\{x:F(x)\ge j/m\}$，$1\le j<m$，另设 $q_{0,m}=-\infty$、$q_{m,m}=+\infty$。若某个跳跃跨越多个分位水平，就会出现重复的分点。对每个 $m$ 的所有有限分点，同时要求函数值和左极限收敛，再对可数个 $m$ 取交，得到一个满概率事件。
>
> 在此事件上固定 $m$。记 $e_{n,m}$ 为全部有限分点处 $|\widehat F_n(q)-F(q)|$ 与 $|\widehat F_n(q-)-F(q-)|$ 的最大值，则 $e_{n,m}\to0$。端点 $-\infty,+\infty$ 的函数值约定为 $0,1$，相应误差为零。
>
> 若 $x$ 是分点，其误差不超过 $e_{n,m}$。若不是，可选相邻且不同的分点使 $q_{j-1,m}<x<q_{j,m}$。分位定义给出
> $$
> F(q_{j,m}-)-F(q_{j-1,m})\le\frac1m.
> $$
> 利用两函数的单调性与左右端点估计，
> $$
> \begin{aligned}
> \widehat F_n(x)-F(x)
> &\le\widehat F_n(q_{j,m}-)-F(q_{j-1,m})\le e_{n,m}+1/m,\\
> F(x)-\widehat F_n(x)
> &\le F(q_{j,m}-)-\widehat F_n(q_{j-1,m})\le e_{n,m}+1/m.
> \end{aligned}
> $$
> 故全实轴上确界不超过 $e_{n,m}+1/m$。先令 $n\to\infty$，再令 $m\to\infty$，即得一致几乎必然收敛。这里使用上端点的左极限，因而不需要把该点处的跳跃算入区间内的增量。

## 经验过程与 Brownian 桥

以半直线 $(-\infty,x]$ 为指标的经验过程（empirical process）定义为[^4]
$$
\alpha_n(x)=\sqrt n\,[\widehat F_n(x)-F(x)],\qquad x\in\mathbb R.
$$
对任意有限阈值 $x_1,\ldots,x_r$，向量中心极限定理给出 $(\alpha_n(x_1),\ldots,\alpha_n(x_r))$ 收敛到中心高斯向量，其协方差为
$$
F(\min(x_i,x_j))-F(x_i)F(x_j).
$$
这是[Brownian 桥（Brownian bridge）](Brownian-bridge.md) $\beta$ 经 $x\mapsto F(x)$ 换时后的有限维协方差。因此
$$
(\alpha_n(x_1),\ldots,\alpha_n(x_r))\Rightarrow
(\beta_{F(x_1)},\ldots,\beta_{F(x_r)}).
$$
这里是有限维分布的收敛。对有界独立同分布的指示函数向量使用[多维中心极限定理（multivariate central limit theorem）](Central-limit-theorem.md)即可。协方差来自恒等式 $\mathbf1_{\{X\le x_i\}}\mathbf1_{\{X\le x_j\}}=\mathbf1_{\{X\le\min(x_i,x_j)\}}$。[^1][^3][^4]

## Kolmogorov–Smirnov 统计量

按 van der Vaart 的约定，Kolmogorov–Smirnov 统计量（Kolmogorov–Smirnov statistic）取 $D_n=\sqrt n\,\sup_x|\widehat F_n(x)-F(x)|$。若 $F$ 连续，Durrett 的 Theorem 8.4.3 给出[^3][^4]
$$
\sqrt n\,\sup_x|\widehat F_n(x)-F(x)|
\Rightarrow\sup_{0\le t\le1}|\beta_t|.
$$
这是实值统计量的依分布收敛。Durrett 先在 $F$ 连续的条件下化为均匀样本，再把均匀样本的次序统计量表示为独立指数随机变量部分和的比值。对中心化的部分和应用[Donsker 定理（Donsker theorem）](Donsker-theorem.md)在 $C([0,1])$ 一致拓扑中的线性插值版本，最后使用连续泛函 $f\mapsto\sup_t|f(t)-tf(1)|$。原经验函数有跳跃，不能直接把 $\alpha_n$ 作为 $C([0,1])$ 中的随机元素而宣称路径弱收敛。

**注**：连续性假设用于上述与 $F$ 无关的极限分布，未用于 Glivenko–Cantelli 定理。概率积分变换（probability integral transformation）$F(X_1)$ 在 $(0,1)$ 上均匀分布当且仅当 $F$ 连续。[^4] 例如 $X_1$ 几乎必然为常数时，$F(X_1)=1$ 且 $D_n=0$ 几乎必然成立。

## 经验测度的弱收敛

Glivenko–Cantelli 定理说明，对几乎每条样本序列有 $\widehat\mu_n\Rightarrow\mu$，即[概率测度的弱收敛（Weak convergence of probability measures）](Weak-convergence-of-measures.md)。它并不保证对所有 Borel 集的质量误差一致趋零。若 $\mu$ 无原子，有限观测集 $A_n=\{X_1,\ldots,X_n\}$ 满足 $\widehat\mu_n(A_n)=1$、$\mu(A_n)=0$，所以每个 $n$ 都有 $\sup_{A\in\mathcal B(\mathbb R)}|\widehat\mu_n(A)-\mu(A)|=1$。

[统计学](../统计学导航.md) · [概率论](../概率论导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.4.1，Example 2.26，式 (2.28)，第 123–124 页。§5.1.1，式 (5.1)–(5.3)、Theorem 5.1(i)，第 320–322 页，给出基于 DKW 不等式的证明。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，PDF 第 1 页第 1–2 项。左极限按严格不等号计算。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，Example 2.4.8、Theorem 2.4.9，第 79–80 页。Theorem 3.10.7，第 200–201 页。§8.4，特别是 Theorem 8.4.3，第 410–413 页。

[^4]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，第 4 页 empirical measure 与 empirical process。§19.1，第 265–266 页，Theorem 19.1 和式 (19.2)。§19.3，第 277 页，Corollary 19.21。第 305 页，probability integral transformation。
