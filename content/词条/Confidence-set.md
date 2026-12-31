---
title: "置信集（Confidence set）"
aliases: ["置信集", "Confidence set", "置信区间", "Confidence interval", "置信水平", "Confidence level", "覆盖概率", "Coverage probability"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在数据产生之前，参数固定，区间的端点随样本变化。覆盖概率描述的是同一个构造方法在重复抽样时的表现。

## 定义

令 $\theta(P)$ 为目标参数，$C(X)$ 是参数空间中的随机子集，且每个固定 $t$ 的事件 $\{t\in C(X)\}$ 可测。若
$$
\inf_{P\in\mathcal P}P\{\theta(P)\in C(X)\}\ge1-\alpha ,
$$
称 $C$ 为置信水平 $1-\alpha$ 的置信集。左边的下确界是置信系数（confidence coefficient）。实参数的区间型置信集称为置信区间。[^1]

## 从检验反推区间

给定每个候选值 $t$，设检验 $H_0:\theta(P)=t$ 的非随机化拒绝域为 $R_t$，水平为 $\alpha$。把未被拒绝的候选值收集成
$$
C(x)=\{t:x\notin R_t\}.
$$
事件 $\{\theta(P)\notin C(X)\}$ 恰是 $\{X\in R_{\theta(P)}\}$，故其概率不超过 $\alpha$。反过来，对每个 $t$ 在 $t\notin C(x)$ 时拒绝，也得到相应水平的[假设检验（Hypothesis test）](Hypothesis-test.md)。[^1]

## 已知方差的正态均值

设 $X_i$ 独立服从 $N(\mu,\sigma^2)$，$\sigma>0$ 已知。用[枢轴量（Pivotal quantity）](Pivotal-quantity.md) $\sqrt n(\bar X-\mu)/\sigma$，令 $z$ 为标准正态的 $1-\alpha/2$ 分位数，未拒绝的不等式为 $|\bar X-t|\le z\sigma/\sqrt n$，所以
$$
C(X)=\left[\bar X-\frac{z\sigma}{\sqrt n},\ \bar X+\frac{z\sigma}{\sqrt n}\right].
$$
这里每个 $\mu$ 下覆盖率都恰为 $1-\alpha$。若样本量乘四，区间长度减半。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。式 (2.33)，Example 2.31，第 129 页，Theorem 7.2，第 477 页。
