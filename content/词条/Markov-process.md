---
title: "Markov 过程（Markov process）"
aliases: ["Markov 过程", "Markov process"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 5
verified: false
---



Markov 过程把 Markov 链推广到一般状态空间与连续时间；其核心是关于整个过去信息的条件分布公式。[^5][^1][^2][^3]

## 定义

给定可测空间 $(E,\mathcal E)$、滤过 $(\mathcal F_t)$ 及[转移半群（Transition semigroup）](Chapman-Kolmogorov-equations.md) $(P_t)$。适应过程 $X_t$ 称为具有该半群的时间齐次 Markov 过程，如果对所有有界可测 $f$、$s,t\ge0$，
$$
\mathbb E[f(X_{s+t})\mid\mathcal F_s]=P_tf(X_s)\quad\text{几乎必然}.
$$
取 $f=1_A$ 即为条件概率版本。若未指定滤过，使用[自然滤过（Natural filtration）](Filtration.md)。这里的“只依赖当前”由公式严格表达，不能只凭直观解释判定。

## 从独立增量到 Markov 性

对标准布朗运动 $B$，$B_{s+t}-B_s$ 独立于自然滤过 $\mathcal F_s$ 且服从 $N(0,t)$。因此只要 $t>0$，条件均值 $\mathbb E[f(B_{s+t})\mid\mathcal F_s]$ 就是把 $x=B_s$ 代入 $P_tf(x)=\int f(x+y)\,N(0,t)(dy)$。过去路径对这次预测的影响都通过当前位置进入。

## 有限维分布

若 $X_0$ 的分布为 $\mu$，则对 $0=t_0<t_1<\cdots<t_n$，
$$
\begin{aligned}
&P(X_{t_0}\in A_0,\ldots,X_{t_n}\in A_n)\\
&=\int_{A_0}\mu(dx_0)\int_{A_1}P_{t_1}(x_0,dx_1)\cdots
\int_{A_n}P_{t_n-t_{n-1}}(x_{n-1},dx_n).
\end{aligned}
$$

> [!proof]- 证明
> 先对任意有界可测函数 $f_0,\ldots,f_n$ 计算 $E\prod_{j=0}^n f_j(X_{t_j})$。记 $\delta_j=t_j-t_{j-1}$。由于前 $n$ 个因子的乘积为 $\mathcal F_{t_{n-1}}$-可测，条件期望的提出性质和 Markov 性给出
> $$
> \begin{aligned}
> E\prod_{j=0}^n f_j(X_{t_j})
> &=E\left[\prod_{j=0}^{n-1}f_j(X_{t_j})\,
> E[f_n(X_{t_n})\mid\mathcal F_{t_{n-1}}]\right]\\
> &=E\left[\prod_{j=0}^{n-2}f_j(X_{t_j})\,
> \bigl(f_{n-1}P_{\delta_n}f_n\bigr)(X_{t_{n-1}})\right].
> \end{aligned}
> $$
> 核积分保持有界可测性，所以 $f_{n-1}P_{\delta_n}f_n$ 可以作为新的最后一个函数继续使用 Markov 性。向前递推，得到
> $$
> E\prod_{j=0}^n f_j(X_{t_j})
> =\int\mu(dx_0)\,f_0(x_0)
> P_{\delta_1}\!\left(f_1P_{\delta_2}\!\left(f_2\cdots P_{\delta_n}f_n\right)\right)(x_0).
> $$
> 将每个 $P_{\delta_j}$ 按[转移核（Transition kernel）](Transition-kernel.md)展开成积分，再取 $f_j=1_{A_j}$，就得到正文的有限维分布公式。各步只涉及有界函数在概率测度下的积分，故条件期望和迭代积分均有定义。这也说明离散链的逐次条件化论证适用于采样序列 $(X_{t_j})$，只须在第 $j$ 步使用相应的核 $P_{\delta_j}$。[^4]

在标准 Borel 状态空间上，这些一致的有限维分布可由[Kolmogorov 扩张定理（Kolmogorov extension theorem）](Kolmogorov-extension-theorem.md)实现。扩张本身不保证连续或 càdlàg 路径；[Feller 半群（Feller semigroup）](Feller-semigroup.md)与路径正则化需要另外的结构。

## 确定时刻与随机时刻

定义只断言确定 $s$ 时的条件关系。[强 Markov 性（Strong Markov property）](Strong-Markov-property.md)将 $s$ 替换为停时，是额外性质。Brownian 运动和适当正则的 Feller 过程具有它，不能对任意 Markov 过程不加条件地使用。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，Definition 6.2、Corollary 6.4；第153页。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025年8月10日，Definition 6.2、Corollary 6.4。

[^3]: 个人笔记，*Notes on GTM 274*，式 (1.1)–(1.4)；Definition 1.5。

[^4]: 个人笔记，*Lecture Notes on Stochastic Processes*，Theorem 3.10。

[^5]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009。§3.1.1，第 143–150 页，式 (3.1)–(3.2) 与齐次转移半群。
