---
title: "统计模型（Statistical model）"
aliases: ["统计模型", "Statistical model", "参数空间", "Parameter space", "可识别性", "Identifiability", "参数模型", "Parametric model", "非参数模型", "Nonparametric model"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



同样观测到五次试验中三次成功，若已知试验独立且成功概率相同，数据只需估计一个概率。若五次试验的成功概率各不相同，同一个总数便不足以区分它们。

## 定义

统计模型由样本空间 $(\mathcal X,\mathcal A)$ 和其上的一族[概率测度（Probability measures）](Probability-measure.md) $\mathcal P$ 构成。观测 $X$ 的分布是这族中的某个成员。若 $\mathcal P=\{P_\theta:\theta\in\Theta\subset\mathbb R^d\}$，$d$ 固定且给定 $\theta$ 即确定分布，称为参数模型（parametric model），$\Theta$ 是参数空间（parameter space）。允许总体分布在一般分布类内变化，例如任意具有有限二阶矩的实分布，则是非参数模型（nonparametric model）的常见情形。[^1]

## 可识别性

可识别性（identifiability）要求 $P_\theta=P_{\theta'}$ 蕴含 $\theta=\theta'$。若 $X\sim N(\theta^2,1)$ 且 $\theta\in\mathbb R$，任何样本量都无法区分 $\theta$ 与 $-\theta$。可识别的是 $\theta^2$，把参数限制为 $\theta\ge0$ 才能恢复 $\theta$。

若两个参数值产生同一分布而目标 $g$ 在两点取值不同，则不存在对 $g$ 在两点都[相合的估计量（Consistent estimator）](Consistency-of-estimators.md)。取半径小于两个目标值距离一半的邻域，同一分布不可能给这两个不相交的邻域都分配趋于 $1$ 的概率。

## 从总体到样本

独立同分布抽样时，$X=(X_1,\ldots,X_n)$ 的分布是 $P_\theta^{\otimes n}$。有相关性时必须直接指定联合分布。给出每个坐标的边缘分布通常不足以写出样本的[似然函数（Likelihood function）](Likelihood-function.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。第 91–95 页，Definition 2.1。
