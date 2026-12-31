---
title: "有限集序列上的渐近 Lebesgue 分解（Finitary Lebesgue decomposition）"
aliases:
  - "有限集序列上的渐近 Lebesgue 分解"
  - "Finitary Lebesgue decomposition"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



在单个有限集的均匀概率测度下，每个测度都有密度，经典 Lebesgue 分解的奇异部分为零。Terence Tao 的有限集版本针对一列越来越复杂的有限结构，用统一估计和渐近集中区分三种质量行为；这是序列层面的子列定理。[^2][^1]

## 定理

设 $X_n$ 为非空有限集，取幂集为 $\sigma$-代数，$m_n$ 为均匀概率测度，$\mu_n$ 为任意概率测度。这里 $m_n(E)=|E|/|X_n|$，$|E|$ 表示[有限集基数（Finite cardinality）](Counting-measure.md)；此处 $m_n$ 不是 $n$ 维 Lebesgue 测度。可以抽取子列并仍记为 $n$，在各空间上找到非负测度
$$
\mu_n=\mu_{n,\mathrm{ac}}+\mu_{n,\mathrm{sc}}+\mu_{n,\mathrm{pp}},
$$
下标 $\mathrm{ac},\mathrm{sc},\mathrm{pp}$ 分别借用绝对连续、奇异连续、纯点的名称，但在本词条中由下面的序列性质定义，不能按单个空间中的[离散连续分解（Discrete and continuous decomposition of measures）](Discrete-continuous-decomposition.md)直接解释。这三个分量满足以下性质。[^1]

1. 一致绝对连续：对每个 $\varepsilon>0$，存在与 $n$ 无关的 $\delta>0$，使 $m_n(E)\leq\delta$ 推出 $\mu_{n,\mathrm{ac}}(E)\leq\varepsilon$。
2. 渐近奇异连续：存在 $H_n\subseteq X_n$，使 $m_n(H_n)\to0$ 且 $\mu_{n,\mathrm{sc}}(X_n\setminus H_n)=0$，即 $\mu_{n,\mathrm{sc}}$ [集中于（Concentrated on）](Mutually-singular-measures.md) $m_n$-测度趋零的集合上，且 $\sup_{x\in X_n}\mu_{n,\mathrm{sc}}(\{x\})\to0$。
3. 一致纯点性：对每个 $\varepsilon>0$，存在与 $n$ 无关的整数 $N$ 和集合 $E_n\subseteq X_n$，使 $|E_n|\leq N$ 且 $\mu_{n,\mathrm{pp}}(X_n\setminus E_n)\leq\varepsilon$。

**注**：各分量一般是[次概率测度（Subprobability measure）](Probability-measure.md)，即非负测度且总质量不超过 $1$，不要求各自总质量为 $1$。定理不声称分量唯一。

> [!proof]- 两次对角抽取与统一误差估计
> 第一步：抽取密度尾部的极限。 令
> $$
> f_n(x)=|X_n|\mu_n(\{x\}),\qquad d\mu_n=f_n\,dm_n,\qquad\int f_n\,dm_n=1.
> $$
> 这是有限空间上的 [Radon–Nikodym 密度（Radon–Nikodym density）](Radon-Nikodym-derivative.md)；积分记号的含义见[加权测度（weighted measure）](Weighted-measure.md)。对正整数 $k$，置 $\alpha_n(k)=\mu_n\{f_n\ge k\}\in[0,1]$。依次抽取嵌套收敛子列，再作[对角抽取（diagonal extraction）](Subsequence-principle.md)，可使每个固定 $k$ 都有 $\alpha_n(k)\to c_k$。因为尾集随 $k$ 缩小，$c_k\downarrow c\in[0,1]$。
> 选择严格递增的整数 $N_r$，使 $n\ge N_r$ 时 $|\alpha_n(r)-c_r|<1/r$。对 $N_r\le n<N_{r+1}$ 置 $k_n=r$，有限个早期指标任取正整数。则 $k_n\to\infty$ 且
> $$
> |\alpha_n(k_n)-c|\le1/k_n+|c_{k_n}-c|\longrightarrow0.
> $$
>
> 第二步：构造一致绝对连续部分。 定义
> $$
> \mu_{n,\mathrm{ac}}=\mu_n|_{\{f_n<k_n\}},\qquad H_n=\{f_n\ge k_n\},\qquad\mu_{n,\mathrm s}=\mu_n|_{H_n},
> $$
> 其中 $\mu_n|_A(E)=\mu_n(E\cap A)$ 是[限制测度（restricted measure）](Restricted-measure.md)。给定 $\varepsilon>0$，先取 $k$ 使 $c_k\le c+\varepsilon/10$。对充分大的 $n$，同时有
> $$
> k_n\ge k,\qquad \alpha_n(k)\le c+\varepsilon/5,\qquad\alpha_n(k_n)\ge c-\varepsilon/5.
> $$
> 由于两个尾集嵌套，
> $$
> \mu_{n,\mathrm{ac}}\{f_n\ge k\}
> =\alpha_n(k)-\alpha_n(k_n)\le2\varepsilon/5.
> $$
> 于是对任意 $E\subseteq X_n$，
> $$
> \begin{aligned}
> \mu_{n,\mathrm{ac}}(E)
> &\le\int_{E\cap\{f_n<k\}}f_n\,dm_n
> +\mu_{n,\mathrm{ac}}\{f_n\ge k\}\\
> &\le k m_n(E)+2\varepsilon/5.
> \end{aligned}
> $$
> 取 $0<\delta<\varepsilon/(5k)$，即可对所有充分大的 $n$ 得到所需界。再将 $\delta$ 缩小到小于有限个早期空间中每个正点质量 $1/|X_n|$，则这些指标下 $m_n(E)\le\delta$ 强迫 $E=\varnothing$。这样同一个 $\delta$ 适用于全部 $n$。
> 此外，由 $f_n\ge k_n$ 在 $H_n$ 上成立，
> $$
> m_n(H_n)\le\frac1{k_n}\int f_n\,dm_n=\frac1{k_n}\longrightarrow0.
> $$
>
> 第三步：按点质量再次抽取。 令 $p_n(x)=\mu_n(\{x\})$、$\beta_n(j)=\mu_n\{p_n\ge1/j\}$。第二次对角抽取后，可使所有 $\beta_n(j)\to d_j$；此时 $d_j\uparrow d\in[0,1]$。第二次抽取保留第一步已经得到的收敛和统一估计。按第一步相同的分段选择方法取 $j_n\to\infty$，使 $\beta_n(j_n)\to d$。定义
> $$
> \mu_{n,\mathrm{sc}}=\mu_{n,\mathrm s}|_{\{p_n<1/j_n\}},\qquad
> \mu_{n,\mathrm{pp}}=\mu_{n,\mathrm s}|_{\{p_n\ge1/j_n\}}.
> $$
> 三部分相加为 $\mu_n$。$\mu_{n,\mathrm{sc}}$ 集中在 $H_n$ 上，且每个点的质量至多 $1/j_n\to0$，故满足渐近奇异连续性。
>
> 第四步：验证纯点部分的统一点数界。 给定 $\varepsilon>0$，取 $j$ 使 $d-d_j<\varepsilon/3$，置 $A_n=\{p_n\ge1/j\}$。由 $\sum_xp_n(x)=1$，有 $|A_n|\le j$。当 $n$ 充分大时，$j_n\ge j$，且
> $$
> \begin{aligned}
> \mu_{n,\mathrm{pp}}(X_n\setminus A_n)
> &\le\mu_n\{1/j_n\le p_n<1/j\}\\
> &=\beta_n(j_n)-\beta_n(j)\\
> &\le|\beta_n(j_n)-d|+(d-d_j)+|d_j-\beta_n(j)|<\varepsilon.
> \end{aligned}
> $$
> 这里最后两项收敛误差各取小于 $\varepsilon/3$。对这些指标取 $E_n=A_n$，对有限个早期指标取 $E_n=X_n$，并令 $N$ 为 $j$ 与这些有限基数 $|X_n|$ 的最大值。于是全部指标都满足 $|E_n|\le N$ 及所需质量界。

## 例

取 $X_n=\{1,\ldots,n^2\}$。[均匀分布（Uniform distribution）](Common-probability-distributions.md)可以全放入 $\mathrm{ac}$；在前 $n$ 个点上的均匀分布可以全放入 $\mathrm{sc}$，因为支持的 $m_n$-测度为 $1/n$、最大点质量为 $1/n$；固定点的 Dirac 分布可以全放入 $\mathrm{pp}$。

**注**：“渐近奇异”不是说每个有限 $n$ 都与 $m_n$ 奇异。对一般无限、非离散空间或有符号测度的推广，在所据笔记中仍作为练习保留，本词条不把它当作已经证明的结论。[^1]

## 三个分量同时出现

仍取 $X_n=\{1,\ldots,n^2\}$。把一半质量均分给全体点，三分之一质量均分给前 $n$ 个点，其余六分之一放在最后一点。中间一项的单点质量至多 $1/(3n)$，所占空间比例是 $1/n$，却始终携带 $1/3$ 的总质量。仅观察最大单点质量会漏掉这种集中。

## 相关词条

[Lebesgue分解（Lebesgue decomposition）](Lebesgue-decomposition-theorem.md) · [一致可积性（Uniform integrability）](Uniform-integrability.md) · [离散连续分解（Discrete and continuous decomposition of measures）](Discrete-continuous-decomposition.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，式 (1.10)–(1.13)（Theorem 1.54）；Exercise 1.55。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订草稿。§1.2，Theorem 1.2.9，第 23–25 页。
