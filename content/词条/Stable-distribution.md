---
title: "稳定分布（Stable distribution）"
aliases: ["稳定分布", "Stable distribution"]
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



稳定分布（stable distribution）具有以下性质。若独立随机变量具有相同的稳定分布，则它们的有限和与其中一个变量经正比例缩放和平移后的分布相同。[^1][^2]

## 定义

非退化实值随机变量 $X$ 的分布称为稳定分布，若对每个整数 $n\ge2$，其独立同分布副本满足
$$
X_1+\cdots+X_n\stackrel d=a_nX+b_n,
\qquad a_n>0,\quad b_n\in\mathbb R.
$$
若每个 $n$ 都能取 $b_n=0$，则称为严格稳定（strictly stable）。这里 $a_n=n^{1/\alpha}$，其中 $0<\alpha\le2$ 称为稳定指数（index of stability）。[^2] 事实上，稳定分布的特征函数满足 $|\varphi_X(t)|=\exp(-c|t|^\alpha)$，$c>0$。等式两边取特征函数的模，得 $a_n^\alpha=n$。

## 例：标准 Cauchy 分布

标准 Cauchy 变量的特征函数为 $e^{-|t|}$。取独立副本 $X_1,\ldots,X_n$，样本平均的特征函数是 $(e^{-|t|/n})^n=e^{-|t|}$，仍是原分布。缩放因子为 $n$，这里只用到了稳定性，均值并不存在。

## 对称稳定分布

以零为对称中心的严格稳定分布可由[特征函数（Characteristic function）](Characteristic-function.md)
$$
\varphi(t)=\exp(-c|t|^\alpha),\qquad c>0,\quad0<\alpha\le2,
$$
刻画。$\alpha=2$ 给出方差 $2c$ 的中心正态分布；$\alpha=1$ 给出尺度为 $c$ 的中心 Cauchy 分布。

> [!proof]- 对称形式的稳定性验证
> 独立求和把特征函数变成 $\varphi(t)^n=e^{-nc|t|^\alpha}$，而 $n^{1/\alpha}X$ 的特征函数为 $\varphi(n^{1/\alpha}t)=e^{-nc|t|^\alpha}$，由特征函数唯一性得到严格稳定性。这里以该函数确为特征函数为前提，这种形式的存在性及分类见 Applebaum 的 Theorem 1.2.21，亦见 Durrett 式 (3.8.11)。[^1][^2]

## 稳定分布的吸引域

设 $U_k$ 独立且具有共同分布 $F$。若存在 $a_n>0$ 和 $b_n\in\mathbb R$，使 $(\sum_{k=1}^n U_k-b_n)/a_n\Rightarrow Z$，其中 $Z$ 有非退化稳定分布，则称 $F$ 属于该稳定分布的吸引域（domain of attraction）。一般可取 $a_n=n^{1/\alpha}\ell(n)$，其中 $\ell$ 为缓变函数（slowly varying function），即在充分大的正实数上取正值且对每个 $s>0$ 都有 $\ell(sx)/\ell(x)\to1$（$x\to\infty$）。这里的 $a_n$ 是趋于稳定分布所用的归一化常数。[^1][^3]

当 $0<\alpha<2$ 时，Durrett 的 Theorem 3.8.2 给出以下充分条件。设 $P(|U_1|>x)=x^{-\alpha}L(x)$，$L$ 为缓变函数，且 $P(U_1>x)/P(|U_1|>x)\to p\in[0,1]$，于是 $P(U_1<-x)/P(|U_1|>x)\to1-p$。取
$$
a_n=\inf\{x>0:P(|U_1|>x)\le1/n\},\qquad
b_n=n\mathbb E[U_1 1_{\{|U_1|\le a_n\}}].
$$
则归一化和依分布收敛到非退化的稳定随机变量。特别地，$\alpha=1$ 时 $\mathbb EU_1$ 可能不存在，上式中的截断中心化仍有定义。[^1]

对给定的 $n$，令 $V_j=(X_j-b_n/n)/a_n$，则 $V_1,\ldots,V_n$ 独立同分布且其和与 $X$ 同分布。因此稳定分布是[无限可分分布（Infinitely divisible distribution）](Infinitely-divisible-distribution.md)的一类；相应过程见[Lévy 过程（Lévy process）](Levy-process.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§3.8 Stable Laws，第 185–192 页，Theorem 3.8.2、式 (3.8.11)、Example 3.8.7 和 Theorem 3.8.8。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 34–36 页，式 (1.14)、Theorem 1.2.21（strictly stable、index of stability）。

[^3]: Francesco Mainardi，[*Lévy Stable Distributions in the Theory of Probability*](https://appliedmath.brown.edu/sites/default/files/fractional/32%20LevyStableDistributions.pdf#page=4)，2007，§3，第 4 页，式 (3.1) 后关于 domain of attraction 和归一化的说明。
