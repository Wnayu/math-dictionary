---
title: "核密度估计量（Kernel density estimator）"
aliases: ["核密度估计", "Kernel density estimator", "核密度估计量", "核估计", "Kernel density estimation", "KDE", "带宽", "Bandwidth"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



核密度估计（kernel density estimation，KDE）可用一个非负且积分为一的核函数平滑[经验分布（Empirical distribution）](Empirical-distribution.md)。每个样本下标对应一项，积分均为 $1/n$，相加得到一个概率密度。[^1][^3][^4]

## 定义

设 $X_1,\ldots,X_n$ 是独立同分布的实值观测，总体具有 Lebesgue 密度 $f$。取非负可测函数 $K:\mathbb R\to[0,\infty)$，满足 $\int_\mathbb R K(u)\,du=1$，称 $K$ 为核函数（kernel）。给定带宽（bandwidth）$h>0$，核密度估计量（kernel density estimator）为[^1][^2]
$$
\hat f_h(x)=\frac1{nh}\sum_{i=1}^n K\!\left(\frac{x-X_i}{h}\right).
$$
变量代换 $u=(x-X_i)/h$ 表明每项的积分为 $1/n$。若取均匀核（uniform kernel）$K(u)=\mathbf1_{\{|u|\le1\}}/2$，则
$$
\hat f_h(x)=\frac{\#\{i:x-h\le X_i\le x+h\}}{2nh}.
$$
这是区间内观测比例除以区间长度 $2h$。若直接用经验分布函数作差，$[F_n(x+h)-F_n(x-h)]/(2h)$ 计入的是 $(x-h,x+h]$，在左端点有观测时两式不同。[^1][^2]

## 例：高斯核与带宽

对样本 $1,2,2,4,7$ 取高斯核（Gaussian kernel）$K(u)=(2\pi)^{-1/2}e^{-u^2/2}$。两个值为 $2$ 的观测合计贡献 $2K((x-2)/h)/(5h)$，其积分为 $2/5$。减小带宽使单个正态密度变窄变高，增大带宽时相邻的峰可能合并。[^2]

## 偏差、方差与均方相合性

令 $h=h_n>0$ 为确定的数列。假设 $K\in L^2(\mathbb R)$，$f$ 有界且在 $x$ 处连续。记 $m_h=E\hat f_h(x)$，由变量代换与独立性可得[^1]
$$
m_h=\int K(u) f(x-hu)\,du,\qquad
\operatorname{Var}(\hat f_h(x))
=\frac1{nh}\int K(u)^2 f(x-hu)\,du-\frac{m_h^2}{n}.
$$
第二式中的减项来自 $\operatorname{Var}(Y)=E(Y^2)-(EY)^2$。当 $h\to0$ 时，两式中被积函数的绝对值分别不超过 $\|f\|_\infty K$、$\|f\|_\infty K^2$，且 $h m_h^2\to0$。由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)，
$$
m_h\to f(x),\qquad nh\operatorname{Var}(\hat f_h(x))\to f(x)\int K^2.
$$
若还有 $nh\to\infty$，则偏差 $m_h-f(x)$ 和方差都趋于零，由[均方误差（Mean squared error）](Mean-squared-error.md)的分解得到逐点均方相合性，亦即
$$
E[(\hat f_h(x)-f(x))^2]=\operatorname{Var}(\hat f_h(x))+(m_h-f(x))^2\longrightarrow0.
$$
因而 $\hat f_h(x)$ 也依概率收敛到 $f(x)$。[^1][^2]

**注**：上述论证只需核函数平方可积，无须由此推出核函数有界。例如取 $K(0)=0$，当 $0<|u|\le1$ 时取 $K(u)=3|u|^{-1/4}/8$，其余取零。则 $\int K=1$ 且 $\int K^2=9/16$，但 $K$ 在原点的任意邻域内都没有本质上界。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§5.1.3，Density estimation，第 330–331 页，式 (5.26)、(5.29) 及 (5.30) 之前的偏差和方差计算。这里 $K,h$ 分别对应书中的 $w,\lambda_n$。

[^2]: 个人笔记，*Estimation in Nonparametric Models*，§1，第 1–3 页，式 (1.1)–(1.4)、Theorem 1.1 和 Corollary 1.2。笔记以 $(X_i-x)/h$ 为自变量，在对称核下与上式相同。末尾无界核为补充反例。

[^3]: University of Wisconsin–Madison，CS 861，2024 年秋，Lecture 15: Density Estimation, Prediction Problems，第 1 页，§1 中的 kernel density estimation（KDE）。

[^4]: Yen-Chi Chen，[Density Estimation and Regression](https://faculty.washington.edu/yenchic/short_course/17AS_DE_Reg.pdf#page=30)，TIARA Summer School on Astrostatistics，2017，幻灯片第 13 页（PDF 第 30 页），KDE、kernel function、bandwidth。
