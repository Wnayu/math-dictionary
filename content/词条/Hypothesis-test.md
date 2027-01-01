---
title: "假设检验（Hypothesis test）"
aliases: ["假设检验", "Hypothesis test", "原假设", "Null hypothesis", "备择假设", "Alternative hypothesis", "检验函数", "Test function", "拒绝域", "Rejection region", "第一类错误", "Type I error", "第二类错误", "Type II error", "随机化检验", "Randomized test", "非随机化检验", "Nonrandomized test", "临界域", "Critical region", "Critical function", "简单假设", "Simple hypothesis", "复合假设", "Composite hypothesis"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



假设检验（hypothesis test）给出一条由样本决定的规则。对每个可能的观测结果，规则指定拒绝原假设的概率。[^1]

## 定义

把[统计模型（Statistical model）](Statistical-model.md) $\mathcal P$ 分成两个不相交的非空子集 $\mathcal P_0,\mathcal P_1$，检验[^1]
$$
H_0:P\in\mathcal P_0\qquad\text{与}\qquad H_1:P\in\mathcal P_1.
$$
$H_0$ 称为原假设（null hypothesis），$H_1$ 称为备择假设（alternative hypothesis）。若一个假设只含一个分布，称为简单假设（simple hypothesis）。若含多个分布，称为复合假设（composite hypothesis）。[^1][^2]

设 $X$ 为样本。检验函数（test function 或 critical function）是取值于 $[0,1]$ 的[统计量（Statistic）](Statistic.md) $\varphi$。观测到 $x$ 后，以概率 $\varphi(x)$ 拒绝 $H_0$。[^2]

若对每个 $P\in\mathcal P$ 都有 $P(\varphi(X)\in\{0,1\})=1$，称为非随机化检验（nonrandomized test）。令 $R=\{x:\varphi(x)=1\}$，则 $\varphi(X)=\mathbf1_R(X)$ 几乎必然成立。集合 $R$ 称为拒绝域（rejection region）或临界域（critical region）。若在某个 $P$ 下有 $P(0<\varphi(X)<1)>0$，则称为随机化检验（randomized test）。[^1]

## 两类错误

- 第一类错误（type I error）是在 $H_0$ 成立时拒绝它。对 $P\in\mathcal P_0$，其概率为 $E_P\varphi(X)$。
- 第二类错误（type II error）是在 $H_1$ 成立时未拒绝 $H_0$。对 $P\in\mathcal P_1$，其概率为 $1-E_P\varphi(X)$。[^1][^2]

始终拒绝可以使第二类错误概率等于零，但第一类错误概率变成一。通常先给定第一类错误概率的上限，再讨论在这个限制下能把[势函数（Power function）](Power-function.md)提高多少。

## 随机化检验的实现

令 $U\sim U(0,1)$，独立于样本。取扩大的样本空间上的拒绝域
$$
R^*=\{(x,u):0<u<1,\ u\le\varphi(x)\}.
$$
由独立性，给定 $X$ 时，$P((X,U)\in R^*\mid X)=\varphi(X)$ 几乎必然成立。在离散模型中，可借此在临界值处按指定概率拒绝，见[Neyman–Pearson 引理（Neyman–Pearson lemma）](Neyman-Pearson-lemma.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），Example 2.20，式 (2.21)，第 114–115 页。§2.4.2，第 125–126 页式 (2.29)–(2.31) 及第 128 页的随机化检验。§6.1，第 393–394、397 页，简单假设与复合假设。

[^2]: 个人笔记，*数理统计补充·假设检验部分*，PDF 第 1 页第 1–3 项，检验函数、势函数、检验的大小与水平。第 4 页，简单假设和复合假设。
