---
title: "Jensen 不等式（Jensen inequality）"
aliases: ["Jensen inequality", "詹森不等式"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Jensen 不等式（Jensen’s inequality）将[凸函数（Convex function）](Convex-function.md)在随机变量期望处的值与该函数值的期望相比较。[^2]

## 定理

设 $(\Omega,\mathcal F,P)$ 为[概率空间（probability space）](Probability-measure.md)，$X$ 为实值可积随机变量，$\varphi:\mathbb R\to\mathbb R$ 为有限值凸函数，且 $\varphi(X)$ 可积。则
$$
\varphi(\mathbb EX)\le\mathbb E\varphi(X).
$$

这里 $\mathbb EX=\int_\Omega X\,dP$ 为[期望（expectation）](Expectation.md)，$\mathbb E\varphi(X)$ 同理。

**注**：Durrett 的 Theorem 1.5.1 假设 $X$ 和 $\varphi(X)$ 都可积。由同一个证明还可允许右边为 $+\infty$，因为下述直线给出 $\varphi(X)$ 的可积下界，所以它的负部可积。

> [!proof]- 证明
> 记 $m=\mathbb EX$。取 $\varphi'_-(m)\le a\le\varphi'_+(m)$。由凸性，过 $(m,\varphi(m))$、斜率为 $a$ 的直线是[支撑直线（supporting line）](Convex-function.md)，即
> $$
> \varphi(t)\ge\varphi(m)+a(t-m)\qquad(t\in\mathbb R).
> $$
> 代入 $t=X$ 并取期望。右端的线性项 $a(X-m)$ 的期望为零，即得结论。
>
> 若 $\varphi$ 严格凸，则上式仅在 $t=m$ 时取等号。否则在两个取等点之间，函数既不低于这条直线，又因严格凸性而低于它。故期望相等时，非负随机变量 $\varphi(X)-\varphi(m)-a(X-m)$ 的期望为零，从而 $X=m$ 几乎必然成立。

## 例：两点分布的方差

令 $P(X=2)=p$，$P(X=-1)=1-p$。对凸函数 $\varphi(x)=x^2$，弦上对应的高度为 $\mathbb EX^2=1+3p$，而曲线高度为 $(\mathbb EX)^2=(3p-1)^2$。差等于 $9p(1-p)=\operatorname{Var}(X)$，在 $p=1/2$ 时达到最大值 $9/4$。参见 [方差（variance）](Covariance.md)。

## 测度归一化与积分不等式

取 $\varphi(t)=|t|^p$（$p\ge1$），得到 $|\mathbb EX|^p\le\mathbb E|X|^p$。取[严格凸函数（strictly convex function）](Convex-function.md)时，在相关期望有限的条件下，等号成立当且仅当 $X$ 几乎必然为常数。

设 $E$ 可测，$0<\mu(E)<\infty$，$f$ 和 $\varphi(f)$ 在 $E$ 上可积。对归一化概率 $\mu(\cdot\cap E)/\mu(E)$ 使用结论；该记号表示映射 $A\mapsto\mu(A\cap E)/\mu(E)$，即[限制测度（Restricted measure）](Restricted-measure.md)除以其总质量：
$$
\varphi\!\left(\frac1{\mu(E)}\int_E f\,d\mu\right)
\le\frac1{\mu(E)}\int_E\varphi(f)\,d\mu.
$$

**注**：一般测度若不作归一化，结论可能失效。取 $\mu(E)=2$、$f=1$、$\varphi(t)=t^2$，此时 $(\int_E f\,d\mu)^2=4>2=\int_E f^2\,d\mu$。关于凸性在三角不等式证明中的应用，见 [Minkowski 不等式（Minkowski inequality）](Minkowski-inequality.md)。

## 条件 Jensen 不等式

若 $\mathcal G\subseteq\mathcal F$ 是子 $\sigma$-代数，仍假设 $X$ 和 $\varphi(X)$ 可积，则[^2]
$$
\varphi\big(\mathbb E[X\mid\mathcal G]\big)
\le\mathbb E[\varphi(X)\mid\mathcal G]\quad\text{a.s.}
$$
证明见 [条件期望的性质（Properties of conditional expectation）](Conditional-expectation-properties.md)。例如，若 $(M_t)$ 是实值[鞅（martingale）](Martingale.md)，且每个 $\varphi(M_t)$ 可积，则 $s<t$ 时
$$
\mathbb E[\varphi(M_t)\mid\mathcal F_s]\ge
\varphi(\mathbb E[M_t\mid\mathcal F_s])=\varphi(M_s)
\quad\text{a.s.}
$$
因此 $(\varphi(M_t))$ 是[下鞅（submartingale）](Martingale.md)。[^1]

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，§2.1，Proposition 2.1.5，第 55 页，条件 Jensen 不等式在鞅中的应用。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.5，第 25 页，Theorem 1.5.1（Jensen’s inequality），§4.1.2，第 211 页，Theorem 4.1.10、式 (4.1.4)，§4.2，第 219 页，Theorem 4.2.6。
