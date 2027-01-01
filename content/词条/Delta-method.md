---
title: "Delta 方法（Delta method）"
aliases: ["Delta 方法", "Delta method", "δ 方法", "德尔塔方法", "二阶 Delta 方法", "Second-order delta method"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Delta 方法（delta method）用 Taylor 展开从 $T_n$ 的极限分布求 $g(T_n)$ 在适当归一化下的极限分布。若一阶导数为零，可继续考察二阶项。[^1][^3]

## 一阶 Delta 方法

设 $T_n$ 为 $d$ 维随机向量，$\theta\in\mathbb R^d$，$a_n>0$ 趋于无穷，$a_n(T_n-\theta)\Rightarrow Z$。若 $g:\mathbb R^d\to\mathbb R^k$ 为 Borel 可测函数且在 $\theta$ 处可微，则[^1][^3]
$$
a_n\{g(T_n)-g(\theta)\}\Rightarrow Dg(\theta)Z .
$$
这里 $Dg(\theta)$ 是 $k\times d$ 矩阵，第 $(i,j)$ 项为 $\partial_j g_i(\theta)$。若 $Z\sim N_d(0,\Sigma)$，则极限为均值为零、协方差矩阵为 $Dg(\theta)\Sigma Dg(\theta)^{\mathsf T}$ 的正态向量，允许退化。

> [!proof]- 证明
> 记 $U_n=a_n(T_n-\theta)$。依分布收敛蕴含[依概率有界（bounded in probability）](Consistency-of-estimators.md)，故 $U_n=O_P(1)$ 且 $T_n-\theta\to0$ 依概率成立。写
> $$
> g(\theta+h)-g(\theta)=Dg(\theta)h+\|h\|r(h),
> $$
> 其中 $r(0)=0$ 且 $r(h)\to0$ 当 $h\to0$。由[连续映射定理（Continuous mapping theorem）](Continuous-mapping-theorem.md)，$r(T_n-\theta)$ 依概率趋于零。于是 $\|U_n\|r(T_n-\theta)$ 也依概率趋于零，记为 $o_P(1)$。对 $Dg(\theta)U_n$ 应用连续映射定理，再用[Slutsky 定理（Slutsky theorem）](Slutsky-theorem.md)即得。

## 例：Bernoulli 分布的自然参数

设 $X_1,\ldots,X_n$ 独立同分布于 $\operatorname{Bernoulli}(p)$，$0<p<1$。取 $\hat p=\bar X$，$g(p)=\log(p/(1-p))$ 为其[自然参数（natural parameter）](Exponential-family.md)。在 $\hat p=0$ 或 $1$ 时，令 $g(\hat p)=0$。该事件的概率是 $(1-p)^n+p^n\to0$，因此改取其他有限值不影响极限分布。[^2]

由[中心极限定理（Central limit theorem）](Central-limit-theorem.md)，$\sqrt n(\hat p-p)\Rightarrow N(0,p(1-p))$。又 $g'(p)=1/[p(1-p)]$，所以
$$
\sqrt n\{g(\hat p)-g(p)\}\Rightarrow N\!\left(0,\frac1{p(1-p)}\right).
$$
若 $0<\hat p<1$，用 $\hat p$ 代替上式中的 $p$，得到 $g(\hat p)$ 的近似标准误估计 $1/\sqrt{n\hat p(1-\hat p)}$。[^2]

## 二阶 Delta 方法

仍设 $a_n(T_n-\theta)\Rightarrow Z$。若实值可测函数 $g$ 在 $\theta$ 的邻域二阶连续可微，$\nabla g(\theta)=0$，记 $H=(\partial_i\partial_jg(\theta))_{i,j=1}^d$，则二阶 Delta 方法（second-order delta method）给出[^1][^4]
$$
a_n^2\{g(T_n)-g(\theta)\}\Rightarrow \tfrac12 Z^{\mathsf T}H Z.
$$

> [!proof]- 证明
> Taylor 展开中的线性项为零。记 $U_n=a_n(T_n-\theta)$，二次项乘 $a_n^2$ 后为 $U_n^{\mathsf T}H U_n/2$。余项乘 $a_n^2$ 后等于 $\|U_n\|^2 o_P(1)=o_P(1)$。再对二次型使用连续映射定理即可。

例如取 $g(t)=t^2$、$\theta=0$，若 $\sqrt n T_n\Rightarrow Z\sim N(0,1)$，则 $\sqrt n T_n^2\to0$ 依概率成立，而 $nT_n^2\Rightarrow Z^2\sim\chi^2_1$。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§1.5，第 60–61 页，Theorem 1.12(i)–(ii)、式 (1.76)–(1.78) 和 Corollary 1.1。式 (1.78) 取第一个非零导数的阶数 $m=2$ 即得二阶情形。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 37 页，例 29。

[^3]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，第 3 章 Delta Method，第 25–26 页，Theorem 3.1，向量值函数的版本。

[^4]: Stanford University，STATS 300B，2019，[Lecture 2](https://web.stanford.edu/class/stats300b/ScribeNotes/2019/lecture-02.pdf#page=4)，§3，Theorem 5（Second Order Delta Method）。
