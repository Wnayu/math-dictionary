---
title: "弱大数定律（Weak law of large numbers）"
aliases: ["弱大数定律", "Weak law of large numbers"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



弱大数定律（weak law of large numbers）描述样本平均的依概率收敛。对独立同分布且可积的随机变量，极限是共同的期望。[^1]

## 独立同分布的可积随机变量

设 $X_1,X_2,\ldots$ 独立同分布，$\mathbb E|X_1|<\infty$，$\mu=\mathbb EX_1$。则
$$
\overline X_n=\frac1n\sum_{k=1}^nX_k\xrightarrow{P}\mu.
$$
记号 $\xrightarrow P$ 表示[依概率收敛（Convergence in probability）](Convergence-of-random-variables.md)。不要求有限方差。

> [!proof]- 证明
> 固定 $K>0$，令 $Y_k=X_k1_{\{|X_k|\le K\}}$、$R_k=X_k-Y_k$。由独立同分布性和 Chebyshev 不等式，对任意 $\varepsilon>0$ 有
> $$
> P\left(\left|\frac1n\sum_{k=1}^n(Y_k-\mathbb EY_k)\right|>\varepsilon\right)
> \le\frac{\operatorname{Var}(Y_1)}{n\varepsilon^2}\to0.
> $$
> 另一方面，Markov 不等式给出
> $$
> P\left(\frac1n\sum_{k=1}^n|R_k|>\varepsilon\right)
> \le\frac{\mathbb E(|X_1|1_{\{|X_1|>K\}})}\varepsilon,
> $$
> 同时 $|\mu-\mathbb EY_1|\le r_K$，其中 $r_K=\mathbb E(|X_1|1_{\{|X_1|>K\}})\to0$。固定 $\varepsilon>0$，取 $K$ 使 $r_K\le\varepsilon$。由三角不等式，$\limsup_nP(|\overline X_n-\mu|>3\varepsilon)\le r_K/\varepsilon$。令 $K\to\infty$ 即得结论。

## 例：Bernoulli 试验的误差概率

若 $X_i$ 是相互独立的 Bernoulli 变量，成功概率均为 $p$，则 $\operatorname{Var}(\bar X_n)=p(1-p)/n\le1/(4n)$。因此 $P(|\bar X_n-p|\ge0.05)\le100/n$。当 $n=10000$ 时右端是 $0.01$，这是一个无需知道 $p$ 的上界。 若改用 [Hoeffding 不等式（Hoeffding inequality）](Hoeffding-inequality.md)，相同要求下 $n=1060$ 已经足够。这两个数都是充分条件。

## 部分和的方差与依概率收敛

若 $X_k$ 两两不相关、均平方可积，且 $n^{-2}\sum_{k\le n}\operatorname{Var}(X_k)\to0$，则
$$
\frac1n\sum_{k=1}^n(X_k-\mathbb EX_k)\xrightarrow P0.
$$
因为 $\operatorname{Var}(\sum_{k=1}^n X_k)=\sum_{k=1}^n\operatorname{Var}(X_k)$，对中心化的部分和应用[Chebyshev 不等式（Chebyshev inequality）](Markov-inequality.md)即可。此处无需同分布或相互独立。[^1]

## 与强大数定律的关系

上述独立同分布和可积性还保证[强大数定律（Strong law of large numbers）](Strong-law-of-large-numbers.md)，即样本平均几乎必然收敛到期望。弱大数定律也有使用截断期望的形式。对独立同分布序列，若 $xP(|X_1|>x)\to0$（$x\to\infty$），则[^1]
$$
\overline X_n-\mathbb E[X_1 1_{\{|X_1|\le n\}}]\xrightarrow{P}0.
$$
例如，令 $P(R>x)=e/(x\log x)$（$x\ge e$），取与 $R$ 独立且等概率取 $\pm1$ 的符号 $\varepsilon$。令 $X_k$ 独立且与 $\varepsilon R$ 同分布。由尾积分公式 $\mathbb E|X_k|=\infty$，而 $xP(|X_k|>x)\to0$ 且各截断期望为零，故 $\overline X_n\xrightarrow P0$。这是对 Durrett 习题 2.2.5 加独立符号得到的例子。[^1]

若 $X_k$ 独立且服从标准 Cauchy 分布，则平均的特征函数为 $(e^{-|t|/n})^n=e^{-|t|}$。所以平均仍服从标准 Cauchy 分布，不依概率收敛到任何常数。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，Theorem 2.2.6，第 59 页，Theorems 2.2.12、2.2.14 及 Example 2.2.15，第 63–65 页，Exercise 2.2.5，第 67 页。Cauchy 分布的特征函数见 Example 3.3.16，第 131 页。
