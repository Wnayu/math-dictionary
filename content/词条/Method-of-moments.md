---
title: "矩估计法（Method of moments）"
aliases: ["矩估计法", "Method of moments", "矩估计", "Moment estimator", "矩估计量", "样本矩", "Sample moment"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



矩估计法（method of moments）从总体矩与参数的关系出发，用样本矩代替总体矩，再解出参数。[^1]

## 定义

设 $X_1,\ldots,X_n$ 独立同分布于 $P_\theta$，$\theta\in\Theta\subset\mathbb R^k$，$E_\theta|X_1|^k<\infty$。对 $1\le j\le k$，第 $j$ 阶总体矩和第 $j$ 阶样本矩（sample moment）分别为[^1]
$$
\mu_j(\theta)=E_\theta X_1^j,\qquad
\hat\mu_j=\frac1n\sum_{i=1}^n X_i^j.
$$
方程组 $\mu_j(\hat\theta_n)=\hat\mu_j$ 的可测解称为矩估计量（moment estimator）。

同样的构造可用于变换后的数据。设 $Y_i=(h_1(X_i),\ldots,h_k(X_i))^{\mathsf T}$ 各分量可积，记 $m(\theta)=E_\theta Y_1$，则所解的方程为
$$
m(\hat\theta_n)=\bar Y_n=\frac1n\sum_{i=1}^n Y_i
$$
取 $h_j(x)=x^j$ 即得到前面的方程。若方程有多个解，需要说明如何取可测解。若对某些样本无解，则在这些样本上需另作约定。[^1]

## 例：均值与方差的矩估计量

以实值总体的均值 $\mu$ 和方差 $\sigma^2$ 为参数。联立 $EX=\mu$ 与 $EX^2=\mu^2+\sigma^2$ 得
$$
\hat\mu=\bar X,\qquad
\widehat{\sigma^2}=\frac1n\sum_i X_i^2-\bar X^2
=\frac1n\sum_i(X_i-\bar X)^2.
$$
第二个估计量的期望是 $\mu^2+\sigma^2-E\bar X^2=(n-1)\sigma^2/n$。若 $n\ge2$，改用 $\sum_i(X_i-\bar X)^2/(n-1)$ 就得到无偏估计量。也可对不同样本对取平均，见[U 统计量（U-statistic）](U-statistic.md)。[^1]

## 矩估计量的渐近分布

若 $E_\theta\|Y_1\|^2<\infty$，$m$ 在真值处有局部逆 $g$，$g$ 在 $m(\theta)$ 可微，且 $P_\theta(\hat\theta_n=g(\bar Y_n))\to1$，由多元[中心极限定理（Central limit theorem）](Central-limit-theorem.md)和[Delta 方法（Delta method）](Delta-method.md)，
$$
\sqrt n(\hat\theta_n-\theta)\Rightarrow N(0,J V J^{\mathsf T}),
\quad J=Dg(m(\theta)),\quad
V=E_\theta(Y_1Y_1^{\mathsf T})-m(\theta)m(\theta)^{\mathsf T}.
$$
这里 $J_{ij}=\partial_j g_i(m(\theta))$。取 $h_j(x)=x^j$ 且 $E_\theta|X_1|^{2k}<\infty$ 时，$V_{ij}=\mu_{i+j}-\mu_i\mu_j$，其中 $\mu_s=E_\theta X_1^s$。[^1][^2] 例如只估计均值，若 $X_i\equiv 3$，样本平均恒等于 $3$，方差为 $0$。若把协方差矩阵 $V$ 换成未中心化的二阶矩，就会误得 $9$。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§3.5.2，The method of moments，第 207–208 页，式 (3.51)、其后的协方差公式及 Example 3.24。一般 $h_j$ 的写法是将同一论证用于变换后的观测。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，§10，PDF 第 38 页，TH11。本条取未中心化的 $Y_i$，计算协方差时须从二阶矩矩阵中减去 $m(\theta)m(\theta)^{\mathsf T}$。
