---
title: "假设检验（Hypothesis test）"
aliases: ["假设检验", "Hypothesis test", "原假设", "Null hypothesis", "备择假设", "Alternative hypothesis", "检验函数", "Test function", "拒绝域", "Rejection region", "第一类错误", "Type I error", "第二类错误", "Type II error", "随机化检验", "Randomized test"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一条检验规则要回答的是，在各种可能的样本结果下，分别以多大的概率拒绝原假设。

## 定义

把[统计模型（Statistical model）](Statistical-model.md)中的分布分成互不相交的两组 $H_0:P\in\mathcal P_0$ 和 $H_1:P\in\mathcal P_1$，分别称为原假设和备择假设。检验函数 $\varphi:\mathcal X\to[0,1]$ 可测。观测到 $x$ 后以概率 $\varphi(x)$ 拒绝 $H_0$。若只取 $0,1$，可写成 $\varphi=\mathbf1_R$，$R$ 称为拒绝域。[^1][^2]

## 两类错误

- 若 $P\in\mathcal P_0$，错误拒绝的概率为 $E_P\varphi(X)$，即第一类错误概率。
- 若 $P\in\mathcal P_1$，未拒绝的概率为 $1-E_P\varphi(X)$，即第二类错误概率。

始终拒绝可以使第二类错误概率等于零，但第一类错误概率变成一。通常先给定第一类错误概率的上限，再讨论在这个限制下能把[势函数（Power function）](Power-function.md)提高多少。

## 一次额外的随机化

令 $U\sim U(0,1)$，独立于样本。用事件 $\{U\le\varphi(X)\}$ 作出拒绝决定，则给定 $X$ 时拒绝的条件概率恰为 $\varphi(X)$。在离散问题中，这一步能补足相邻两个拒绝域之间的概率差，见[Neyman–Pearson 引理（Neyman–Pearson lemma）](Neyman-Pearson-lemma.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。第 125–128 页，§6.1，式 (6.1)–(6.2)，第 393–394 页。

[^2]: 个人笔记，*数理统计补充·假设检验部分*。PDF 第 1 页，检验函数与两类错误。
