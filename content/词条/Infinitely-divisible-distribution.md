---
title: "无限可分分布（Infinitely divisible distribution）"
aliases: ["无限可分分布", "Infinitely divisible distribution", "无穷可分分布"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



分布的无限可分性（infinite divisibility）要求对于每个正整数 $n$，这个分布都能表示为 $n$ 个独立同分布随机向量之和的分布。各项的分布可以依赖于 $n$。[^1]

## 定义

$\mathbb R^d$ 上概率测度 $\mu$ 称为无限可分分布，若对每个整数 $n\ge1$ 存在概率测度 $\mu_n$，使 $\mu=\mu_n^{*n}$，称 $\mu_n$ 为 $\mu$ 的卷积 $n$ 次根（convolution $n$th root）。这里 $*$ 为[测度卷积（Convolution of measures）](Convolution-of-measures.md)。等价地，对每个 $n$ 可找到独立同分布向量 $X_{n,1},\ldots,X_{n,n}$，使其和的分布为 $\mu$。不要求不同 $n$ 的整张数组定义在原来的概率空间上。[^1]

## 反例：非退化 Bernoulli 分布

若实随机变量 $Y$ 的分布非退化，则其[测度的支撑（Support of a measure）](Support-of-a-measure.md)至少含有两点 $a<b$。对 $Y$ 的两个独立副本 $Y_1,Y_2$，和的分布的支撑至少包含 $2a,a+b,2b$。例如，$Y_1$ 落在 $a$ 的 $\varepsilon/2$ 邻域内且 $Y_2$ 落在 $b$ 的 $\varepsilon/2$ 邻域内的概率为正，故和落在 $a+b$ 的 $\varepsilon$ 邻域内的概率也为正。若 $Y$ 退化，则和的支撑只有一点。参数 $0<p<1$ 的 Bernoulli 分布恰有两个支撑点，因而没有卷积平方根。

## 无限可分分布的例子

高斯分布 $N(m,A)$ 的卷积 $n$ 次根可取 $N(m/n,A/n)$，允许 $A$ 半正定。Poisson 分布的参数按 $1/n$ 缩放；[复合 Poisson 分布（Compound Poisson distribution）](Compound-Poisson-process.md)也只需把到达强度除以 $n$。常数 $a$ 的点质量由 $n$ 个常数 $a/n$ 相加得到。[^2]

## 特征函数的零点

无限可分分布的[特征函数（Characteristic function）](Characteristic-function.md)具有[Lévy–Khintchine 公式（Lévy–Khintchine formula）](Levy-Khintchine-formula.md)给出的指数形式，因而在整个 $\mathbb R^d$ 上没有零点。公平 Bernoulli 变量的特征函数 $(1+e^{iu})/2$ 在 $u=\pi$ 处为零，所以不是无限可分分布。

反之，特征函数无零点并不能推出无限可分。上例中若 $p\ne1/2$，则 $|(1-p)+pe^{iu}|\ge|1-2p|>0$ 对所有 $u\in\mathbb R$ 成立，但该分布仍没有卷积平方根。

## 与 Lévy 过程的关系

若 $L$ 是[Lévy 过程（Lévy process）](Levy-process.md)，则固定 $t$ 时
$$
L_t=\sum_{k=1}^n(L_{kt/n}-L_{(k-1)t/n})
$$
给出独立同分布分解，所以 $L_t$ 的分布无限可分。反过来，每个无限可分分布都能作为某个 Lévy 过程在时刻 $1$ 的分布。Applebaum 的证明由特征指数构造[卷积半群（Convolution semigroup）](Convolution-semigroup.md)，再由相容的有限维分布构造过程。[^1] 另一种构造可用[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)直接实现给定的漂移、高斯部分和跳跃部分。

独立无限可分变量相加仍无限可分：取各自的 $n$ 次卷积根，再将这两个根卷积，所得的 $n$ 次卷积就是原来两分布的卷积。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§1.2，第 25–27 页，Proposition 1.2.6、Examples 1.2.8–1.2.10。§1.4，第 64–66 页，Theorem 1.4.5 和 Corollary 1.4.6。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§3.9，第 194–195 页，Examples 3.9.2–3.9.5 与 Theorem 3.9.6（一维）。
