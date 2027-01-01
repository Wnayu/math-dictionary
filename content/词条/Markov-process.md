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



对适应于滤过 $(\mathcal F_t)$ 的过程 $X$，Markov 性（Markov property）要求对 $0\le s\le u$ 和每个有界可测函数 $f$，有 $\mathbb E[f(X_u)\mid\mathcal F_s]=\mathbb E[f(X_u)\mid X_s]$ 几乎必然成立。Applebaum 先给出此定义，再单独定义时间齐次性。[^5]

## Markov 性与时间齐次性

若有[转移核（Transition kernel）](Transition-kernel.md) $P_{s,u}$ 使右侧为 $P_{s,u}f(X_s)$，且 $P_{s,u}=P_{0,u-s}$，则称这族转移概率是时间齐次的（time-homogeneous）。记 $P_t=P_{0,t}$。[^5]

以下按 Le Gall 的表述，给定可测空间 $(E,\mathcal E)$、[滤过（Filtration）](Filtration.md) $(\mathcal F_t)$ 及[转移半群（transition semigroup）](Chapman-Kolmogorov-equations.md) $(P_t)$。适应过程 $X$ 称为具有该半群的 Markov 过程（Markov process），若对所有有界可测函数 $f:E\to\mathbb R$ 和 $s,t\ge0$ 都有[^1][^2][^3]
$$
\mathbb E[f(X_{s+t})\mid\mathcal F_s]=P_tf(X_s)\quad\text{几乎必然}.
$$
取 $f=\mathbf1_A$ 即得 $P(X_{s+t}\in A\mid\mathcal F_s)=P_t(X_s,A)$。若未指定滤过，使用[自然滤过（Natural filtration）](Filtration.md)。若该式对 $\mathcal F_s$ 成立，再对 $\mathcal F_s^X$ 取条件期望，就得到自然滤过下的同一等式。

## 例：Brownian 运动的转移半群

对一维标准 [Brownian 运动（Brownian motion）](Brownian-motion.md) $B$，$B_{s+t}-B_s$ 独立于自然滤过 $\mathcal F_s$ 且服从 $N(0,t)$。因此只要 $t>0$，条件均值 $\mathbb E[f(B_{s+t})\mid\mathcal F_s]$ 就是把 $x=B_s$ 代入 $P_tf(x)=\int f(x+y)\,N(0,t)(dy)$。当 $t=0$ 时取 $P_0f=f$。

## 有限维分布

若 $X_0$ 的分布为 $\mu$，则对任意 $A_0,\ldots,A_n\in\mathcal E$ 和 $0=t_0<t_1<\cdots<t_n$，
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

若 $E$ 为配备 Borel $\sigma$-代数的 Polish 空间，给定上述转移半群和初始分布，则存在具有该半群与初始分布的 Markov 过程。[^1] 对一般标准 Borel 空间也可用可测同构将问题化为这一情形。[Kolmogorov 扩张定理（Kolmogorov extension theorem）](Kolmogorov-extension-theorem.md)给出过程的存在性。要得到路径连续或右连续有左极限的版本，还须检验路径正则性的条件。

## Markov 性与强 Markov 性

定义只断言确定 $s$ 时的条件关系。[强 Markov 性（Strong Markov property）](Strong-Markov-property.md)将 $s$ 替换为[停时（Stopping time）](Stopping-time.md)，是额外性质。具有右连续且有左极限路径的 [Feller 过程（Feller process）](Feller-semigroup.md)是重要例子。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§6.1，第 152–155 页，Definitions 6.1–6.2、Theorem 6.3、Corollary 6.4。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 84–85 页，Definition 6.2、Corollary 6.4。

[^3]: 个人笔记，*Notes on GTM 274*，第 1–2 页，Definition 1.5 及式 (1.1)–(1.4)。

[^4]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 57 页，Theorem 3.10（离散时间的迭代公式）。

[^5]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§3.1，第 143–145、149–150 页，式 (3.1)–(3.2)、(3.5)，Markov process、time-homogeneous。
