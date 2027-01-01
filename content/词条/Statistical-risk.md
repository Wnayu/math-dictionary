---
title: "风险函数（Risk function）"
aliases: ["风险函数", "Risk function", "损失函数", "Loss function", "决策规则", "Decision rule", "容许性", "Admissibility", "行动空间", "Action space", "随机化决策规则", "Randomized decision rule", "Bayes 风险", "Bayes risk"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



固定总体分布后，决策规则产生的损失是样本的函数。对样本分布取期望就得到这条规则的风险（risk）。把总体分布或参数当作自变量，得到风险函数（risk function）。[^1]

## 定义

设样本 $X$ 的取值空间为 $(\mathcal X,\mathcal A)$，[统计模型（Statistical model）](Statistical-model.md)为 $\{P_\theta:\theta\in\Theta\}$。允许选择的行动构成可测空间 $(\mathcal D,\mathcal B)$，称为行动空间（action space）。非随机化决策规则（nonrandomized decision rule）是可测映射 $\delta:\mathcal X\to\mathcal D$。观测到 $x$ 后采取行动 $\delta(x)$。[^1]

损失函数（loss function）$L:\Theta\times\mathcal D\to[0,\infty)$ 在固定 $\theta$ 时对行动 $a$ 可测。它规定了在参数为 $\theta$ 时选择 $a$ 的代价。例如预测到达时间时，可用 $c_1(\theta-a)^++c_2(a-\theta)^+$ 分别计算提前和迟到的损失，其中 $c_1,c_2>0$、$u^+=\max(u,0)$。相应的风险为
$$
R(\theta,\delta)=E_\theta L(\theta,\delta(X)).
$$
这里 $\mathbb E_\theta$ 按 $\theta$ 下的样本分布取期望。若再给定[先验分布（prior distribution）](Bayes-estimator.md) $\Pi$，且 $R(\cdot,\delta)$ 可测，则 $r(\Pi,\delta)=\int_\Theta R(\theta,\delta)\,\Pi(d\theta)$ 称为该规则关于 $\Pi$ 的 Bayes 风险（Bayes risk）。[^1]

## 随机化决策规则

随机化决策规则（randomized decision rule）由从样本空间到行动空间的[概率核（probability kernel）](Transition-kernel.md) $K$ 给出。给定样本 $x$，按 $K(x,\cdot)$ 选取行动。其风险为[^1]
$$
R(\theta,K)=\int_{\mathcal X}\int_{\mathcal D} L(\theta,a)\,K(x,da)\,P_\theta(dx).
$$
令 $K(x,B)=\mathbf1_B(\delta(x))$，即得原来的非随机化规则。

## 风险函数与容许性

若 $X\sim N(\theta,1)$，用平方误差损失（squared error loss）$L(\theta,a)=(a-\theta)^2$ 估计 $\theta$，$\delta_1(X)=X$ 与 $\delta_2(X)=0$ 的风险分别为 $1$ 和 $\theta^2$。后者在 $|\theta|<1$ 时较小，前者在 $|\theta|>1$ 时较小。因此没有一条规则在所有参数处的风险都不大于另一条。

给定决策规则类 $\mathcal I$。若 $\delta\in\mathcal I$ 且不存在 $\delta'\in\mathcal I$ 同时满足
$$
R(\theta,\delta')\le R(\theta,\delta)\quad(\forall\theta\in\Theta),
\qquad R(\theta_0,\delta')<R(\theta_0,\delta)
\quad(\exists\theta_0\in\Theta),
$$
则称 $\delta$ 在 $\mathcal I$ 中可容许（admissible）。上述两条规则在只包含它们的集合中都可容许。若扩大规则类，则需重新判断。[^1]

在[点估计（point estimation）](Point-estimator.md)中，平方误差损失对应的风险是[均方误差（Mean squared error）](Mean-squared-error.md)。在[假设检验（Hypothesis test）](Hypothesis-test.md)中，若正确决策的损失为 $0$、错误决策的损失为 $1$，即用零一损失（0–1 loss），则风险为给定参数下的错误概率。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§§2.3.1–2.3.2，第 113–116 页，式 (2.17)–(2.22)、Examples 2.19–2.20、Definition 2.7。Bayes risk 的定义见第 120 页。
