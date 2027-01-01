---
title: "矩母函数（Moment-generating function）"
aliases: ["矩母函数", "Moment-generating function"]
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若矩母函数（moment generating function，m.g.f.）在原点的一个开邻域内有限，它就唯一确定随机变量的分布，且在原点的各阶导数给出相应的矩。[特征函数（Characteristic function）](Characteristic-function.md) 对所有实值随机变量都存在。[^1][^3]

## 定义

实值变量 $X$ 的矩母函数为 $M_X(t)=\mathbb Ee^{tX}$，$t\in\mathbb R$，允许值 $+\infty$。记其取有限值的集合为 $D_X=\{t:M_X(t)<\infty\}$。若 $0$ 位于 $D_X$ 内部，即存在 $\delta>0$ 使 $M_X(t)<\infty$ 对 $|t|<\delta$ 成立，通常称矩母函数在零附近存在。

当 $X\ge0$ 时，Laplace 变换（Laplace transform）为 $L_X(s)=\mathbb E e^{-sX}=M_X(-s)$，$s\ge0$。由于 $e^{-sX}\le1$，该变换总是有限。这不保证 $M_X(s)$ 在 $s>0$ 时有限。[^1]

矩母函数在原点附近有限等价于存在 $a>0$ 使 $\mathbb E e^{a|X|}<\infty$。这一点直接由 $e^{tX}\le e^{a|X|}\le e^{aX}+e^{-aX}$（$|t|\le a$）得到。[^2]
## 例：对数正态分布

令 $X=e^Z$ 服从对数正态分布（lognormal distribution），其中 $Z$ 是标准正态变量。对任意整数 $k\ge1$ 有 $\mathbb E X^k=e^{k^2/2}$。然而 $t>0$ 时，$\exp(te^z-z^2/2)$ 随 $z\to+\infty$ 趋向无穷，故 $\mathbb E e^{tX}=\infty$。所有矩存在仍不足以保证矩母函数在零点附近有限。

## 矩与分布的唯一性

在零附近存在时，$M_X^{(k)}(0)=\mathbb EX^k$。由于
$$
|x|^ke^{t x}\le C_{k,\eta}\{e^{(t+\eta)x}+e^{(t-\eta)x}\},
$$
若 $t$ 在 $D_X$ 内部，可取 $\eta>0$ 使 $t\pm2\eta\in D_X$。在 $|u-t|\le\eta$ 上，$|x|^k e^{ux}$ 由常数倍的 $e^{(t+2\eta)x}+e^{(t-2\eta)x}$ 控制。逐阶应用[积分号下求导（Differentiation under the integral sign）](Differentiation-under-integral.md)可得 $M_X^{(k)}(t)=\mathbb E[X^ke^{tX}]$。若 $M_X$ 与 $M_Y$ 在零的某个开邻域内均有限且相等，则 $X$ 与 $Y$ 同分布。[^3]

## 尾概率的指数上界

对 $t>0$ 且 $M_X(t)<\infty$，Markov 不等式给出
$$
P(X\ge x)\le e^{-tx}M_X(t).
$$
可以对允许的 $t$ 取下确界。若 $X,Y$ 独立且两者的矩母函数在 $t$ 处均有限，则 $M_{X+Y}(t)=M_X(t)M_Y(t)$；取对数后得到可加的[累积量生成函数（Cumulant generating function）](Cumulant.md)。对独立同分布随机变量之和的应用见[大偏差（Large deviations）](Large-deviations.md)。

**注**：Shao 还给出一个两侧都发散的例子。取 $\mathbb P(N=n)=2^{-n}$（$n\ge1$），令 $Z$ 为与 $N$ 独立的标准正态变量。$X=NZ$ 的每个正整数阶绝对矩都有限，但当 $t\ne0$ 时，$M_X(t)=\sum_{n\ge1}2^{-n}\exp(n^2t^2/2)=\infty$，因为通项不趋于零。[^3]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§2.7，第 105–106 页，式 (2.7.2)（moment-generating function、独立和的指数上界）。对数正态分布见 Exercise 1.2.6，第 14 页，Laplace transform 的记号见 Exercise 3.8.6，第 193 页。

[^2]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，§11.6.1，Lemma 11.6.1，第 218 页，§11.6.2，第 219 页。

[^3]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），Definition 1.5(i)、式 (1.53)–(1.54)、Example 1.19 和 Theorem 1.6(ii)，第 33–35 页。
