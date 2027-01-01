---
title: "可积函数（Integrable function）"
aliases:
  - "可积函数"
  - "Integrable function"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



若可测函数 $f$ 的绝对值的积分有限，则称 $f$ 可积（integrable）。Bass 和 Folland 采用这个名称，Tao 在定义 1.1.19 中用绝对可积（absolutely integrable）。[^1][^4][^3]

## 定义

测度空间 $(X,\mathcal A,\mu)$ 上的可测函数 $f:X\to\mathbb R$ 或 $\mathbb C$ 称为可积，如果
$$
\int_X|f|\,d\mu<\infty.
$$
实值函数可积当且仅当其[正部与负部（positive and negative parts）](Measurable-function.md) $f^+$、$f^-$ 都有有限积分。复值情形由 $|f|\le|\operatorname{Re}f|+|\operatorname{Im}f|\le2|f|$ 可知，可积等价于实部和虚部均可积。把几乎处处相等的函数归入同一[等价类（equivalence class）](Equivalence-relation.md)后，得到[可积函数空间（Lp space）](Lp-space.md) $L^1(\mu)$。[^1][^2]

## 例：原点附近的积分

在 $(0,1]$ 上取 $f(x)=x^{-1/2}$。它在原点附近无界，但 $\int_0^\delta f(x)\,dx=2\sqrt\delta$。若想使这段积分小于 $\varepsilon$，只需令 $\delta<\varepsilon^2/4$。换为 $1/x$ 时，任意包含原点右邻域的积分都发散。

## 幂函数在零点附近与无穷远处的可积性

Lebesgue 测度下，$x^{-\alpha}$ 在 $(0,1)$ 上可积当且仅当 $\alpha<1$；在 $(1,\infty)$ 上可积当且仅当 $\alpha>1$。

> [!proof]- 证明
> 对 $0<a<b<\infty$，当 $\alpha\ne1$ 时有 $\int_a^b x^{-\alpha}\,dx=(b^{1-\alpha}-a^{1-\alpha})/(1-\alpha)$，当 $\alpha=1$ 时积分为 $\log(b/a)$。分别令 $b=1$、$a\downarrow0$ 和 $a=1$、$b\uparrow\infty$，由非负函数的单调收敛得到两条结论。

## 有限测度空间上的本质有界函数

若 $\mu(X)<\infty$ 且 $f$ [本质有界（essentially bounded）](Lp-space.md)，即存在有限常数 $M$ 使 $|f|\le M$ 几乎处处，则 $f$ 可积。事实上，
$$
\int|f|\,d\mu\le\|f\|_\infty\mu(X).
$$
这里 $\|f\|_\infty$ 是[本质上确界范数（essential supremum norm）](Lp-space.md)，按非负本质上界的下确界定义。无穷测度空间上，这一推论不成立，例如常数 $1$ 在 $\mathbb R$ 上不可积。

## 积分的绝对连续性

对每个 $f\in L^1(\mu)$ 及 $\varepsilon>0$，存在 $\delta>0$，使得对所有可测集 $E$ 都有[^4][^5]
$$
\mu(E)<\delta\quad\Longrightarrow\quad\int_E|f|\,d\mu<\varepsilon.
$$
这一性质称为积分的绝对连续性（absolute continuity of the integral）。Tao 习题 1.1.11 在单个可积函数的情形下用 uniform integrability 表述这一性质。[^2][^3] 这里不要求 $\mu(X)<\infty$。

> [!proof]- 截断证明
> 当 $M\to\infty$ 时，$|f|1_{\{|f|>M\}}\to0$ 几乎处处，且其绝对值不超过可积函数 $|f|$。由[控制收敛定理（dominated convergence theorem）](Dominated-convergence-theorem.md)，可取 $M>0$ 使 $\int_{\{|f|>M\}}|f|<\varepsilon/2$。令 $\delta=\varepsilon/(2M)$。将 $E$ 分成高度不超过 $M$ 与超过 $M$ 的两部分，则 $\mu(E)<\delta$ 时
> $$
> \begin{aligned}
> \int_E|f|\,d\mu
> &=\int_{E\cap\{|f|\le M\}}|f|\,d\mu
> +\int_{E\cap\{|f|>M\}}|f|\,d\mu\\
> &\le M\mu(E)+\int_{\{|f|>M\}}|f|\,d\mu\\
> &<M\delta+\varepsilon/2=\varepsilon.
> \end{aligned}
> $$
> 选取的 $M,\delta$ 只依赖于 $f,\varepsilon$，与 $E$ 无关，也未使用全空间测度有限。

若 $\int|f|\,d\mu<\infty$，则 $f$ 几乎处处有限，且非零点集本身是 $\sigma$-有限集。事实上，$\{|f|>0\}=\bigcup_{n\ge1}\{|f|>1/n\}$，并且 $\mu(\{|f|>1/n\})\le n\int|f|\,d\mu$。若允许 $|f|$ 取无穷大，还可由 $\mu(\{|f|=\infty\})\le k^{-1}\int |f|\,d\mu$ 对所有 $k\ge1$ 成立，得出无穷值集为零集。[^2][^4]

## 相关词条

[Lebesgue积分（Lebesgue integral）](Lebesgue-integral.md) · [一致可积（Uniform integrability）](Uniform-integrability.md) · [Lp空间（Lp space）](Lp-space.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 54–55 页，Definition 6.2、Proposition 6.3(1)、Exercise 6.1。

[^2]: 个人笔记，*Notes on Real Analysis*，第 16–17 页，Theorem 1.30(3)、(6)，Exercise 1.33。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 9–12 页，Definition 1.1.19、Theorem 1.1.20、Exercise 1.1.11。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.3，第 53–54 页，integrable、Proposition 2.23(a)；§3.2，第 89 页，Corollary 3.6，应用于 $|f|$。

[^5]: James P. Kelliher，[Math 209B，Corollary 4.4](https://math.ucr.edu/~kelliher/Math209bWinter2024/Lecture%20Notes%20Math%20209b%20Winter%202024.pdf#page=46)，Absolute continuity of the integral。
