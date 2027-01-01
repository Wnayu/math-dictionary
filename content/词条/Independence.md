---
title: 独立性（Independence）
aliases:
- independence
- 相互独立
- 独立性
- 两两独立
- Pairwise independence
- 独立同分布
- Independent and identically distributed
tags:
- measure-theory
- probability
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



对于两个事件 $A,B$，独立性（independence）指 $P(A\cap B)=P(A)P(B)$。若 $P(B)>0$，这个等式也可写成 $P(A\mid B)=P(A)$。当 $P(B)=0$ 时，仍用前一个等式定义独立性。[^2]

## 定义

设 $(\Omega,\mathcal F,P)$ 为[概率空间（probability space）](Probability-measure.md)。称子 $\sigma$-代数族 $(\mathcal G_i)_{i\in I}$ 相互独立（independent），如果对每个非空有限子集 $J\subseteq I$ 和任意选取的 $A_j\in\mathcal G_j$，$j\in J$，都有
$$
P\!\left(\bigcap_{j\in J}A_j\right)=\prod_{j\in J}P(A_j).
$$
只要求上式对所有含两个不同指标的 $J$ 成立，称为两两独立（pairwise independence）。[^2][^1]

- 事件族 $(A_i)_{i\in I}$ 的独立性指 $(\sigma(A_i))_{i\in I}$ 的独立性，其中 $\sigma(A_i)=\{\varnothing,A_i,A_i^c,\Omega\}$。
- 随机变量族 $(X_i)_{i\in I}$ 的独立性指各随机变量[生成的 $\sigma$-代数（generated sigma-algebras）](Generated-sigma-algebra.md) $\sigma(X_i)$ 相互独立。若各 $X_i$ 还具有相同的[分布（distribution）](Law-of-a-random-variable.md)，称其独立同分布（independent and identically distributed，i.i.d.）。
- 称随机变量 $X$ 与子 $\sigma$-代数 $\mathcal G$ 独立，如果 $\sigma(X)$ 与 $\mathcal G$ 独立。此时若 $\mathbb E|X|<\infty$，则[条件期望（conditional expectation）](Conditional-expectation.md)满足 $\mathbb E[X\mid\mathcal G]=\mathbb EX$ 几乎必然成立。[^1]

## 独立性、分布与期望

设 $n\ge 2$，$X_1,\ldots,X_n$ 是同一概率空间上的实随机变量。记 $\mu_j(B)=P(X_j\in B)$ 为 $X_j$ 的分布，$\mu(C)=P((X_1,\ldots,X_n)\in C)$ 为联合分布（joint distribution），其中 $B\in\mathcal B(\mathbb R)$，$C\in\mathcal B(\mathbb R^n)$。这里 $\mathcal B$ 表示 [Borel $\sigma$-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)。

下列三个条件等价。第二、第三个条件中的等式分别涉及分布和[期望（expectation）](Expectation.md)。[^2][^1]

1. $X_1,\ldots,X_n$ 相互独立。
2. 联合分布等于各边缘分布的[乘积测度（product measure）](Product-measure.md)，即 $\mu=\mu_1\otimes\cdots\otimes\mu_n$。
3. 对任意有界的 [Borel 可测函数（Borel measurable functions）](Borel-measurable-function.md) $f_j:\mathbb R\to\mathbb R$，$1\le j\le n$，都有
$$
\mathbb E\!\left[\prod_{j=1}^{n} f_j(X_j)\right]
=\prod_{j=1}^{n}\mathbb E[f_j(X_j)].
$$

> [!proof]- 证明
> 由独立性，对任意 Borel 集 $B_1,\ldots,B_n$，有
> $$
> \begin{aligned}
> &\mu(B_1\times\cdots\times B_n)\\
> &\quad=P\!\left(\bigcap_{j=1}^n\{X_j\in B_j\}\right)\\
> &\quad=\prod_{j=1}^n\mu_j(B_j).
> \end{aligned}
> $$
> 两个概率测度在所有这样的矩形上相等。矩形对有限交封闭且生成 $\mathcal B(\mathbb R^n)$，由[测度唯一性（uniqueness of measures）](Uniqueness-of-measures.md)即得第二个条件。这是 Durrett 的 Theorem 2.1.11。[^2]
>
> 若第二个条件成立，则有界性保证乘积函数可积。反复应用 [Fubini 定理（Fubini theorem）](Fubini-theorem.md)，得到
> $$
> \begin{aligned}
> &\int_{\mathbb R^n}\prod_{j=1}^n f_j(x_j)\,d\mu(x)\\
> &\quad=\prod_{j=1}^n\int_{\mathbb R}f_j(x_j)\,d\mu_j(x_j).
> \end{aligned}
> $$
> 这就是第三个条件。也可对 $f_j(X_j)$ 应用 Durrett 的 Theorems 2.1.10、2.1.13。[^2]
>
> 反过来，在第三个条件中取 $f_j=\mathbf 1_{B_j}$，即在 $B_j$ 上为 $1$、在其余点为 $0$ 的函数，便得到上面的矩形等式。令不参与交集的指标对应 $B_j=\mathbb R$，即得定义中的全部等式。

**注**：第三个条件要求等式对所有这样的函数成立。仅有 $\mathbb E[XY]=\mathbb E[X]\mathbb E[Y]$ 不能推出 $X,Y$ 独立，见 Durrett 的 Example 2.1.14。[^2]

## 两两独立与相互独立

相互独立蕴含两两独立。Durrett 的 Example 2.1.4 给出了逆命题不成立的例子。下面用取值为 $0,1$ 的随机变量说明这一点。[^2]

设 $X,Y$ 独立且均服从[参数为 $1/2$ 的 Bernoulli 分布（Bernoulli distribution）](Common-probability-distributions.md)。令 $W=(X+Y)\bmod 2$，即 $X+Y$ 除以 $2$ 的余数。对每个 $x\in\{0,1\}$ 都有 $P(W=1\mid X=x)=1/2=P(W=1)$，故 $W$ 与 $X$ 独立。同理 $W$ 与 $Y$ 独立。然而
$$
P(X=Y=W=0)=\tfrac14\ne\tfrac18=P(X=0)P(Y=0)P(W=0).
$$

再令 $B$ 与 $(X,Y)$ 独立，$P(B=1)=r$，$P(B=0)=1-r$，其中 $0\le r\le1/2$。置 $Z=(X+Y+B)\bmod2$。给定 $X$ 或 $Y$ 中的一个，$Z$ 取 $1$ 的条件概率仍为 $1/2$。给定二者则有
$$
P(Z=1\mid X=x,Y=y)=
\begin{cases}r,&x=y,\\1-r,&x\ne y.\end{cases}
$$
因此 $X,Y,Z$ 对每个这样的 $r$ 都两两独立，且恰在 $r=1/2$ 时相互独立。$r=0$ 即为上例。

## 相关词条

独立事件列中无穷多个事件发生的概率见 [Borel–Cantelli 引理（Borel–Cantelli lemma）](Borel-Cantelli-lemma.md)。独立随机变量序列的尾事件及其概率见[零一律（zero-one laws）](Zero-one-laws.md)。

[概率论](../概率论导航.md) · [分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，§A.2.6 “Independence and product measures”，第 192 页。
[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日。第 43–45 页，Theorems 2.1.1、2.1.3 与 Example 2.1.4。第 47–49 页，Theorem 2.1.10、§2.1.2 “Independence, Distribution, and Expectation” 中的 Theorems 2.1.11–2.1.13 和 Example 2.1.14。
