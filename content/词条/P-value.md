---
title: "p 值（p-value）"
aliases: ["p 值", "p-value", "显著性概率", "Significance probability", "观测显著性水平", "Observed significance level", "p value", "P值"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



同一份数据可能在 $10\%$ 的水平上拒绝原假设，却在 $1\%$ 的水平上不拒绝。给定一族检验，p 值（p-value）是对这份数据拒绝原假设的显著性水平的下确界。[^1]

## 定义

设 $0<\alpha<1$，$R_\alpha$ 是水平为 $\alpha$ 的非随机化[假设检验（Hypothesis test）](Hypothesis-test.md)的拒绝域，满足
$$
\alpha\le\alpha'\ \Longrightarrow\ R_\alpha\subseteq R_{\alpha'},\qquad
\sup_{P\in\mathcal P_0}P(X\in R_\alpha)\le\alpha.
$$
对观测值 $x$，定义[^1][^2]
$$
p(x)=\inf\bigl(\{\alpha\in(0,1):x\in R_\alpha\}\cup\{1\}\bigr).
$$
并入 $\{1\}$ 约定了当没有任何 $R_\alpha$ 包含 $x$ 时 $p(x)=1$。若 $p(x)<\alpha$ 则拒绝，若 $p(x)>\alpha$ 则不拒绝。等号处须看 $R_\alpha$ 是否包含 $x$。

在按检验统计量的尾概率计算 p 值时，文献中也用观测显著性水平（observed significance level）和显著性概率（significance probability）这两个名称。[^3][^4]

## 原假设下的概率不等式

对任意 $P\in\mathcal P_0$ 及 $0\le u\le1$，有 $P(p(X)\le u)\le u$。

> [!proof]- 证明
> 对 $0<u\le1$，$\{p(X)<u\}=\bigcup_{q\in\mathbb Q\cap(0,u)}\{X\in R_q\}$，所以 $p(X)$ 可测。当 $0\le u<1$ 时，对每个 $u<v<1$，事件 $\{p(X)\le u\}$ 都包含在 $\{X\in R_v\}$ 中，故其概率至多为 $v$。令 $v\downarrow u$ 即可。取 $u=1$ 时结论显然。

## 例：正态均值的单侧检验

设 $X_1,\ldots,X_n$ 独立同分布于 $N(\mu,\sigma^2)$，$\sigma>0$ 已知。检验 $H_0:\mu\le\mu_0$ 对 $H_1:\mu>\mu_0$。记 $\Phi$ 为标准正态分布函数，$z_q=\Phi^{-1}(q)$。取拒绝域 $R_\alpha=\{x:\sqrt n(\bar x-\mu_0)/\sigma>z_{1-\alpha}\}$，其在原假设下的最大概率在 $\mu=\mu_0$ 达到，等于 $\alpha$。由严格不等号可得[^1]
$$
p(x)=1-\Phi\!\left(\frac{\sqrt n(\bar x-\mu_0)}{\sigma}\right),
\qquad x\in R_\alpha\ \Longleftrightarrow\ p(x)<\alpha.
$$
这里 $p(x)$ 是下确界，按该规则在水平 $p(x)$ 本身并不拒绝。

## 例：二项分布的右尾概率

在[势函数（Power function）](Power-function.md)的五次试验中，设 $K\sim\operatorname{Bin}(5,p)$，检验 $H_0:p\le1/2$ 对 $H_1:p>1/2$。以 $p_{\rm obs}(k)=\sup_{p\le1/2}P_p(K\ge k)$ 记右尾概率，取拒绝域 $\{k:p_{\rm obs}(k)\le\alpha\}$。因为右尾概率随成功概率 $p$ 不减、随 $k$ 不增，拒绝域在原假设下的概率至多为 $\alpha$，且其 p 值正是 $p_{\rm obs}(k)$。当观察到 $K=4$ 时，
$$
p_{\rm obs}(4)=\sup_{p\le1/2}P_p(K\ge4)
=\frac{5+1}{32}=0.1875.
$$
当 $K=5$ 时，$p_{\rm obs}(5)=1/32$。在 $p=1/2$ 下，$P_{1/2}(p_{\rm obs}(K)\le0.05)=1/32<0.05$。因此上面的概率不等式可以严格成立。这里计算的是给定原假设下的尾概率上确界，不能把它解释成原假设成立的后验概率。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.4.2，第 126–128 页，Examples 2.28–2.29，特别是第 127 页的 p-value 定义。这里另列嵌套条件、空集情形和相应概率不等式的证明。

[^2]: 个人笔记，*数理统计补充·假设检验部分*，PDF 第 1 页第 3–4 项。检验的水平和大小按上文区分，临界处用下确界处理。

[^3]: University of California, Irvine，STATS 8，[Hypothesis Testing](https://ics.uci.edu/~babaks/BWR/Home_files/Lecture7_Hypothesis.pdf#page=9)，Observed significance level。

[^4]: Alpay Filiztekin，[Econ 301: Econometrics](https://myweb.sabanciuniv.edu/alpayf/files/2008/09/econ301_ch1.pdf#page=83)，Review of Statistics，Hypothesis Testing，significance probability。
