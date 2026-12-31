---
title: "矩估计法（Method of moments）"
aliases: ["矩估计法", "Method of moments", "矩估计", "Moment estimator", "样本矩", "Sample moment"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若一组总体矩足以解出参数，就可以把矩替换为样本平均，再解同一组方程。

## 定义

设 $X_1,\ldots,X_n$ 独立同分布，$Y_i=(h_1(X_i),\ldots,h_k(X_i))^{\mathsf T}$ 各分量可积。设 $m(\theta)=E_\theta Y_1$。方程
$$
m(\hat\theta_n)=\bar Y_n=\frac1n\sum_{i=1}^n Y_i
$$
的可测解称为矩估计量。取 $h_j(x)=x^j$ 即通常的原点矩方法。若没有解或解不唯一，需要另行指定如何处理这部分样本。[^1]

## 为什么分母是 $n$

以总体均值 $\mu$ 和方差 $\sigma^2$ 为参数。联立 $EX=\mu$ 与 $EX^2=\mu^2+\sigma^2$ 得
$$
\hat\mu=\bar X,\qquad
\widehat{\sigma^2}=\frac1n\sum_i X_i^2-\bar X^2
=\frac1n\sum_i(X_i-\bar X)^2.
$$
它的期望是 $(n-1)\sigma^2/n$。若要求无偏，参见[U 统计量（U-statistic）](U-statistic.md)中对不同样本对取平均的构造。[^1]

## 渐近方差里的中心化

若 $E_\theta\|Y_1\|^2<\infty$，$m$ 在真值处有局部逆 $g$，$g$ 在 $m(\theta)$ 可微，且取局部解的概率趋于一，由多元[中心极限定理（Central limit theorem）](Central-limit-theorem.md)和[Delta 方法（Delta method）](Delta-method.md)，
$$
\sqrt n(\hat\theta_n-\theta)\Rightarrow N(0,J V J^{\mathsf T}),
\quad J=Dg(m(\theta)),\quad
V=E_\theta(Y_1Y_1^{\mathsf T})-m(\theta)m(\theta)^{\mathsf T}.
$$
对原点矩 $V_{ij}=\mu_{i+j}-\mu_i\mu_j$。只估计均值即可检验这一项。若 $X\equiv 3$，每次样本平均都等于 $3$，渐近方差为 $0$，原始二阶矩却是 $9$。[^1][^2]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。式 (3.51)，Example 3.24，第 207–208 页。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 38 页，TH11 的矩估计记号，协方差按 Shao 第 207 页中心化。
