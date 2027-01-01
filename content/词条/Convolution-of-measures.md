---
title: "测度的卷积（Convolution of measures）"
aliases: ["convolution of measures", "测度卷积"]
tags: [measure-theory]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



测度的卷积（convolution of measures）是乘积测度在加法映射下的推前测度。Applebaum 第 1.2.1 节在 $\mathbb R^d$ 上对概率测度给出定义。以下公式同样适用于有限正测度。[^1][^2]

## 定义

设 $\mu,\nu$ 为 $\mathbb R^d$ 上的有限正 Borel 测度，令 $S:\mathbb R^d\times\mathbb R^d\to\mathbb R^d$，$S(x,y)=x+y$。对每个 Borel 集 $A$，定义
$$
\mu*\nu=S_*(\mu\otimes\nu),\qquad
(\mu*\nu)(A)=\iint1_A(x+y)\,\mu(dx)\nu(dy).
$$
这里 $S_*$ 表示取[推前测度（Pushforward measure）](Pushforward-measure.md)，$\mu\otimes\nu$ 为[乘积测度（Product measure）](Product-measure.md)。加法映射连续，所以 $\mathbf1_A\circ S$ 是非负 Borel 函数。由[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)，[^1][^2]
$$
(\mu*\nu)(A)=\int_{\mathbb R^d}\mu(A-y)\,\nu(dy)
=\int_{\mathbb R^d}\nu(A-x)\,\mu(dx),
$$
其中 $A-y=\{a-y:a\in A\}$。这一步只用到 $\mathbf1_A(x+y)=\mathbf1_{A-y}(x)=\mathbf1_{A-x}(y)$，不要求两测度具有密度。

**注**：Applebaum 第 2 版第 21 页式 (1.5) 的最后一个积分把外层测度印成了 $\mu_2$。若被积函数为 $\mu_2(A-x)$，外层应为 $\mu_1(dx)$，如笔记式 (1.2)。取 $\mu_1=\delta_0$、$\mu_2=\delta_1$ 和 $A=\{1\}$ 检验，两测度的卷积给出 $1$，重复使用 $\mu_2$ 则给出 $0$。

## 例：两个 Bernoulli 分布的卷积

取 $\mu=(1-p)\delta_0+p\delta_1$，其中 $0\le p\le1$。乘积空间中的 $(0,1)$ 和 $(1,0)$ 都给出和 $1$，所以
$$
\mu*\mu=(1-p)^2\delta_0+2p(1-p)\delta_1+p^2\delta_2.
$$
当 $p=1/2$ 时，三个系数依次为 $1/4,1/2,1/4$。

## 交换律、结合律与单位元

总质量为 $(\mu*\nu)(\mathbb R^d)=\mu(\mathbb R^d)\nu(\mathbb R^d)$。对任意有限正 Borel 测度 $\lambda$，有[^1][^2]
$$
\mu*\nu=\nu*\mu,\qquad
(\mu*\nu)*\lambda=\mu*(\nu*\lambda),\qquad
\mu*\delta_0=\mu.
$$

> [!proof]- 证明
> 取 $A=\mathbb R^d$ 得总质量公式。两种次序的积分相等给出交换律。结合律两边在 $A$ 上的值都等于 $\iiint \mathbf1_A(x+y+z)\,\mu(dx)\nu(dy)\lambda(dz)$。取 $\nu=\delta_0$ 有 $\int \mu(A-y)\,\delta_0(dy)=\mu(A)$。

按笔记命题 1.1.4，概率测度在卷积下构成具有单位元的交换半群（abelian semigroup with identity），即卷积对概率测度封闭并满足上述三条等式。[^1] 一般不存在卷积逆元。若 $a\ne0$、$\mu=(\delta_0+\delta_a)/2$，则任一概率测度 $\nu$ 都满足 $(\mu*\nu)(\{0\})=(\nu(\{0\})+\nu(\{-a\}))/2\le1/2$，故 $\mu*\nu\ne\delta_0$。

## 独立随机变量之和的分布与密度

设 $X,Y$ 为[相互独立（independent）](Independence.md)的 $\mathbb R^d$ 值随机向量，分布分别为 $\mu,\nu$。则 $(X,Y)$ 的联合分布是 $\mu\otimes\nu$，故 $X+Y$ 的分布为 $\mu*\nu$。一维时，若二者的分布函数分别为 $F,G$，取 $A=(-\infty,t]$ 即得 $P(X+Y\le t)=\int_{\mathbb R}F(t-y)\,dG(y)$，其中 $dG$ 表示对 $\nu$ 积分。[^3]

若 $\mu$ 关于 Lebesgue 测度有非负 Borel 密度 $f$，则不论 $\nu$ 是否有密度，$X+Y$ 都有密度 $h(z)=\int_{\mathbb R^d} f(z-y)\,\nu(dy)$。若 $\nu$ 也有非负 Borel 密度 $g$，这就给出函数的卷积（convolution of functions）[^1][^3]
$$
(f*g)(z)=\int_{\mathbb R^d}f(z-y)g(y)\,dy
$$
这个积分几乎处处有限，并且 $h=f*g$ 几乎处处。这里 $dy$ 表示对 $d$ 维 Lebesgue 测度积分。

> [!proof]- 密度公式
> 对每个 Borel 集 $A$，由平移不变性与 Tonelli 定理，
> $$
> \begin{aligned}
> P(X+Y\in A)
> &=\int_{\mathbb R^d}\left(\int_{A-y}f(x)\,dx\right)\nu(dy)\\
> &=\int_{\mathbb R^d}\left(\int_A f(z-y)\,dz\right)\nu(dy)
> =\int_A h(z)\,dz.
> \end{aligned}
> $$
> 取 $A=\mathbb R^d$，知 $\int h=1$，故 $h$ 几乎处处有限。

**注**：若 $P(X=1)=P(X=-1)=1/2$，令 $Y=-X$，则 $P(X+Y=0)=1$。而两个边缘分布的卷积在 $0$ 处只给出 $1/2$。仅从两个边缘分布通常无法确定和的分布。

## Dirac 测度与区间上的均匀分布

对[Dirac 测度（Dirac measure）](Dirac-measure.md)有 $\delta_a*\delta_b=\delta_{a+b}$。两个 $[0,1]$ 上均匀分布的卷积密度为
$$
\int_0^1\mathbf1_{[0,1]}(z-y)\,dy
=m\big([0,1]\cap[z-1,z]\big)
=\begin{cases}
z,&0\le z\le1,\\
2-z,&1<z\le2,\\
0,&\text{其余情形}.
\end{cases}
$$

**注**：对于无限测度，即使能定义加法映射下的推前测度，也未必保持[局部有限性（local finiteness）](Regularity-of-measures.md)。例如两份实轴 Lebesgue 测度的乘积在加法下的推前给 $[0,1]$ 赋值 $\int_{\mathbb R}m([-y,1-y])\,dy=\infty$。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，§1.1.1，第 1–3 页，式 (1.1)–(1.2)、Theorem 1.1.1、Propositions 1.1.3–1.1.4。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§1.2.1，第 21–23 页，Convolution of measures，式 (1.4)–(1.5)、Propositions 1.2.1–1.2.2。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§2.1.3，第 49–50 页，Theorems 2.1.15–2.1.16，一维分布函数与密度的卷积公式。
