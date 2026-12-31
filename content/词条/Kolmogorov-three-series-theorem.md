---
title: "Kolmogorov 三级数定理（Kolmogorov three-series theorem）"
aliases: ["Kolmogorov 三级数定理", "Kolmogorov three-series theorem"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Kolmogorov 三级数定理（Kolmogorov’s three-series theorem）将独立随机变量级数的几乎必然收敛，归结为三个数项级数的收敛。三者的项分别是超过截断水平的概率、截断变量的期望及其方差。[^1][^2]

## 定理

设 $X_n$ 为相互独立的实随机变量。固定 $A>0$，令 $Y_n=X_n1_{\{|X_n|\le A\}}$。则 $\sum_nX_n$ 几乎必然收敛到有限实数，当且仅当
$$
\sum_nP(|X_n|>A)<\infty,\qquad
\sum_n\mathbb EY_n\ \text{收敛},\qquad
\sum_n\operatorname{Var}(Y_n)<\infty.
$$
只要对一个 $A>0$ 成立，就对每一个 $A>0$ 成立。第二个级数允许条件收敛，即不要求 $\sum_n|\mathbb EY_n|<\infty$。

> [!proof]- 充分性的证明
> 第三个条件及 [Kolmogorov 极大不等式（Kolmogorov maximal inequality）](Kolmogorov-maximal-inequality.md)的级数推论给出 $\sum_n(Y_n-\mathbb EY_n)$ 几乎必然收敛。加上第二个级数，得 $\sum_nY_n$ 收敛。第一个条件与 Borel–Cantelli 引理说明 $X_n=Y_n$ 最终成立，因此原级数也收敛。

> [!proof]- 必要性的证明
> 设 $\sum_nX_n$ 几乎必然收敛，则 $X_n\to0$ 几乎必然。若 $\sum_nP(|X_n|>A)=\infty$，独立版本的 [Borel–Cantelli 引理（Borel–Cantelli lemma）](Borel-Cantelli-lemma.md)会给出 $|X_n|>A$ 无限多次发生，矛盾。因此第一条件成立，且 $\sum_nY_n$ 也几乎必然收敛。
>
> 设 $c_n=\sum_{k=1}^n\operatorname{Var}(Y_k)\to\infty$。对 $c_n>0$ 的各行令 $Z_{nk}=(Y_k-\mathbb EY_k)/\sqrt{c_n}$，$1\le k\le n$。同一行内变量独立、均值为零且总方差为 $1$。由于 $|Z_{nk}|\le2A/\sqrt{c_n}$，对每个 $\varepsilon>0$，当 $n$ 充分大时 $\sum_{k=1}^n\mathbb E[Z_{nk}^2 1_{\{|Z_{nk}|>\varepsilon\}}]=0$。由 [Lindeberg–Feller 定理（Lindeberg–Feller theorem）](Lindeberg-Feller-theorem.md)，
> $$
> U_n=\frac{\sum_{k\le n}(Y_k-\mathbb EY_k)}{\sqrt{c_n}}\Rightarrow N(0,1).
> $$
> 另一方面，$V_n=\sum_{k\le n}Y_k/\sqrt{c_n}\to0$ 几乎必然。由 [Slutsky 定理（Slutsky theorem）](Slutsky-theorem.md)，确定数列 $U_n-V_n=-\sum_{k\le n}\mathbb EY_k/\sqrt{c_n}$ 也应依分布趋于 $N(0,1)$，不可能：确定数的特征函数模恒为 $1$，而标准正态特征函数在非零点的模小于 $1$。故第三条件成立。
>
> 再由 Durrett 的 Theorem 2.5.6，$\sum_n(Y_n-\mathbb EY_n)$ 几乎必然收敛。它与已知收敛的 $\sum_nY_n$ 作差，得到确定级数 $\sum_n\mathbb EY_n$ 收敛，即第二条件。此处沿用 Durrett 的 Example 3.4.12，以特征函数说明最后的矛盾。

## 例：几乎必然有限但期望无穷的随机级数

令独立变量 $X_n$ 以概率 $1/n^2$ 取 $n^2$，否则为零。截断水平取 $1$ 时，$n\ge2$ 的截断变量恒为零，大项概率之和有限，故 $\sum X_n$ 几乎必然收敛。但每个 $\mathbb EX_n=1$，由单调收敛定理 $\mathbb E\sum_nX_n=\sum_n\mathbb EX_n=+\infty$。

## 例：乘以独立随机符号的数项级数

令 $\varepsilon_n$ 独立且各以概率 $1/2$ 取 $\pm1$。对 $X_n=\varepsilon_n/n^\alpha$、$\alpha>0$，取 $A=1$，则 $Y_n=X_n$，且 $P(|X_n|>1)=\mathbb EY_n=0$。方差级数是 $\sum_n n^{-2\alpha}$。因此该随机级数几乎必然收敛当且仅当 $\alpha>1/2$；绝对收敛则当且仅当 $\alpha>1$。

**反例**　若各项共享同一个随机符号 $\varepsilon$，令 $X_n=\varepsilon/n$，则取 $A=1$ 时三个级数都收敛，但 $\sum_nX_n$ 几乎必然发散。因此不能删去独立性假设。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 85 页，Example 2.5.7、Theorem 2.5.8（Kolmogorov’s three-series theorem）。必要性的证明见第 150–151 页，Example 3.4.12。

[^2]: 施建华、陈晓平，[《两两 NQD 随机序列的几个改进的强相合性质》](https://xbzrb1.fzu.edu.cn/ch/reader/view_abstract.aspx?file_no=20140504&flag=1)，《福州大学学报（自然科学版）》42(5)，2014，670–677 页。仅据该文中英文关键词核对“三级数定理”的译名。
