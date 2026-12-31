---
title: "统计风险（Statistical risk）"
aliases: ["统计风险", "Statistical risk", "损失函数", "Loss function", "决策规则", "Decision rule", "容许性", "Admissibility"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



同一估计在两种应用中的代价可以不同。预测等待时间时，提前十分钟与迟到十分钟的代价也可能不同。决策问题先指定代价，再比较规则。

## 定义

对[统计模型（Statistical model）](Statistical-model.md) $\{P_\theta\}$ 和可测行动空间 $\mathcal D$，决策规则（decision rule）$\delta$ 从样本空间可测地映到 $\mathcal D$。非负损失函数（loss function）$L(\theta,a)$ 给出在参数为 $\theta$ 时选择行动 $a$ 的代价。风险是对样本取平均得到的函数
$$
R(\theta,\delta)=E_\theta L(\theta,\delta(X)).
$$
这里固定的是 $\theta$；只有额外给定先验分布，才有对参数再求平均的贝叶斯风险。[^1]

## 两条风险曲线

若 $X\sim N(\theta,1)$，采用平方损失，$\delta_1(X)=X$ 与 $\delta_2(X)=0$ 的风险分别为 $1$ 和 $\theta^2$。后者在 $|\theta|<1$ 时较小，前者在 $|\theta|>1$ 时较小。不能用某一个参数点的胜负推出一致的优劣。

若不存在另一个规则在所有参数点的风险均不大于 $\delta$，且至少一个点严格更小，就称 $\delta$ 在所比较的规则类中可容许（admissible）。在点估计问题中，平方损失对应[均方误差（Mean squared error）](Mean-squared-error.md)。检验问题中的零一损失则给出相应的错误概率。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。式 (2.17)–(2.20)，Definition 2.7。
