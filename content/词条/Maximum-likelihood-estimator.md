---
title: "极大似然估计量（Maximum likelihood estimator）"
aliases: ["极大似然估计量", "Maximum likelihood estimator", "极大似然估计", "最大似然估计", "MLE", "Maximum likelihood estimate", "极大似然估计值", "似然方程", "Likelihood equation"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



极大似然估计（maximum likelihood estimation）选取使观测样本的似然达到最大值的参数。是否允许参数取边界值会影响最大值的存在性。[^1][^2]

## 定义

设样本在给定参数下相对于 $\sigma$-有限测度 $\nu$ 有密度，观测 $x$ 的[似然函数（Likelihood function）](Likelihood-function.md)为 $L_x$。在指定的取值集合 $B$ 上，任一满足下式的 $\hat\theta(x)$ 称为极大似然估计值（maximum likelihood estimate）。[^1]
$$
\hat\theta(x)\in\operatorname*{arg\,max}_{t\in B}L_x(t)
$$
这里 $\operatorname{arg\,max}$ 表示使目标函数取到最大值的点的集合，可能为空或有多个元素。若 $\hat\theta$ 可取成关于样本的 Borel 可测函数，且上述关系对 $\nu$-几乎所有 $x$ 都成立，则称 $\hat\theta(X)$ 为极大似然估计量（maximum likelihood estimator，MLE）。

Shao 的 Definition 4.3(ii) 取 $B=\overline\Theta$，即参数空间的闭包。使用这个约定时要说明边界上的似然取值。若只允许原参数空间内的解，就取 $B=\Theta$。[^1][^2]

## 似然方程

若最大点是内点且似然在该点为正、有限并可微，则有似然方程（likelihood equation）[^1]
$$
\nabla_\theta L_x(\theta)=0,\qquad\text{或等价地}\qquad
\nabla_\theta\log L_x(\theta)=0.
$$
第二个方程也称对数似然方程（log-likelihood equation）。方程的解可能是极小点。还要考虑边界和不可微点，并比较函数值。

## 最大值与上确界

设 $n\ge 1$，观察到一个含 $k$ 次成功的独立 Bernoulli 试验序列。各次成功概率均为 $p$，则似然为 $L(p)=p^k(1-p)^{n-k}$。在 $0<p<1$ 上，对数似然的前两阶导数为
$$
\ell'(p)=\frac{k}{p}-\frac{n-k}{1-p},\qquad
\ell''(p)=-\frac{k}{p^2}-\frac{n-k}{(1-p)^2}.
$$
当 $0<k<n$ 时，严格凹性给出唯一最大点 $k/n$。当 $k=0$ 时，$L(p)=(1-p)^n$ 严格递减，在开区间的上确界是 $1$，没有最大点。连续延拓到 $[0,1]$ 后，最大点是 $0$，最大值是 $1$。$k=n$ 时，似然为 $p^n$，在开区间内同样没有最大点，延拓到闭区间后最大点为 $1$。[^1][^2]

若真实 $p\in(0,1)$ 固定，样本比例落到边界上的概率为 $(1-p)^n+p^n$。它随 $n$ 趋于零，但每个有限样本下仍为正。[^2]

## 例：极大似然估计值不唯一

设两个独立观测来自密度 $f_\theta(x)=e^{-|x-\theta|}/2$。最大化似然等价于最小化 $|x_1-\theta|+|x_2-\theta|$。由三角不等式，最小值是 $|x_1-x_2|$，两数之间的每一点都达到它。取中点 $(x_1+x_2)/2$ 给出一种可测选择。[^2]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§4.4，第 274–275 页，Definition 4.3(ii)、式 (4.50)–(4.51)、Example 4.29，区分 estimate 与 estimator。

[^2]: 个人笔记，*An Excursion through Maximum Likelihood Estimation*，2025 年 3 月，第 2–5、8–9 页，Definition 1.0.3、Example 1.1.1、Remark 1.1.2、Example 1.1.7 及 Figure 1.1。
