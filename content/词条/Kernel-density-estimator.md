---
title: "核密度估计（Kernel density estimator）"
aliases: ["核密度估计", "Kernel density estimator", "核密度估计量", "核估计", "Kernel density estimation", "KDE", "带宽", "Bandwidth"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把经验分布的每个点质量摊开成一座面积为 $1/n$ 的小峰。所有峰相加，得到一条积分为一的密度曲线。

## 定义

设 $X_1,\ldots,X_n$ 独立同分布，实值总体有密度 $f$。取非负可测核函数 $K$，满足 $\int_\mathbb R K=1$。给定带宽 $h>0$，
$$
\hat f_h(x)=\frac1{nh}\sum_{i=1}^n K\!\left(\frac{x-X_i}{h}\right).
$$
换元可见每项的积分为 $1/n$。若 $K(u)=\mathbf1_{\{|u|\le1\}}/2$，估计量就是窗口 $[x-h,x+h]$ 内的观测比例除以窗口宽度 $2h$。[^1][^2]

## 带宽怎样改变曲线

对 $1,2,2,4,7$ 使用标准正态核。两个位于 $2$ 的观测各贡献一个峰，合起来的面积为 $2/5$。减小带宽使单峰变窄变高，增大带宽使邻近峰逐渐合并。无论选哪一个带宽，曲线下的总面积都相同。

## 为什么要求 $h\to0$ 且 $nh\to\infty$

假设 $K\in L^2$，$f$ 有界且在 $x$ 连续。记 $m_h=E\hat f_h(x)$。换元和独立性分别给出
$$
m_h=\int K(u) f(x-hu)\,du,\qquad
\operatorname{Var}(\hat f_h(x))
=\frac1{nh}\int K(u)^2 f(x-hu)\,du-\frac{m_h^2}{n}.
$$
第二式中的减项来自 $\operatorname{Var}(Y)=E(Y^2)-(EY)^2$。当 $h\to0$ 时，由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)，
$$
m_h\to f(x),\qquad nh\operatorname{Var}(\hat f_h(x))\to f(x)\int K^2.
$$
再要求 $nh\to\infty$，偏差和方差就同时趋于零，给出逐点均方相合性。前一个条件控制平滑偏差，后一个条件控制局部计数波动。[^1][^2]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。式 (5.29)–(5.30)，第 330–331 页。

[^2]: 个人笔记，*Estimation in Nonparametric Models*。第 1–3 页，窗口估计和核估计的方差计算。
