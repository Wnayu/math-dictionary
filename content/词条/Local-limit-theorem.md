---
title: "局部极限定理（Local limit theorem）"
aliases: ["局部极限定理", "Local limit theorem"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



局部极限定理（local limit theorem）在格点情形给出单个格点概率的近似，在非格点情形可以给出固定长度区间的概率近似。[^1]

## 格点分布的局部极限定理

设 $X_k$ 独立同分布，$\mathbb EX_1=\mu$，$\sigma^2=\operatorname{Var}(X_1)\in(0,\infty)$，且服从格点分布（lattice distribution），即分布集中在 $a+h\mathbb Z$ 上，$h>0$ 为最大格距（span），即不存在更大的 $h'$ 及某个 $a'$ 使分布仍支撑于 $a'+h'\mathbb Z$。令 $S_n=\sum_{k\le n}X_k$，$\phi(x)=(2\pi)^{-1/2}e^{-x^2/2}$。则
$$
\sup_{x\in na+h\mathbb Z}\left|
\frac{\sigma\sqrt n}{h}P(S_n=x)
-\phi\left(\frac{x-n\mu}{\sigma\sqrt n}\right)\right|\to0.
$$
特别地，若格点 $x_n\in na+h\mathbb Z$ 满足 $x_n-n\mu=o(\sqrt n)$，则 $P(S_n=x_n)\sim h/(\sigma\sqrt{2\pi n})$。远离中心时应保留公式中的正态密度因子，一致的绝对误差界并不保证尾部的相对误差趋于零。

> [!proof]- 证明
> 令 $W_j=(X_j-a)/h$，$m=(\mu-a)/h$，$s=\sigma/h$，$\psi(t)=\mathbb E e^{it(W_1-m)}$。$W_j$ 取整数值且最大格距为 $1$。对 $x=na+hk$，$k\in\mathbb Z$，由整数次复指数在 $[-\pi,\pi]$ 上的正交性，
> $$
> P(S_n=x)=\frac1{2\pi}\int_{-\pi}^\pi e^{-it(k-nm)}\psi(t)^n\,dt.
> $$
> 令 $z=(k-nm)/(s\sqrt n)$。用 $u=s\sqrt n\,t$ 换元，再减去 $\phi(z)$ 的 Fourier 积分，便有
> $$
> \left|s\sqrt n P(S_n=x)-\phi(z)\right|
> \le\frac{1}{2\pi}\int_{\mathbb R}
> \left|1_{\{|u|\le \pi s\sqrt n\}}\psi\!\left(\frac u{s\sqrt n}\right)^n-e^{-u^2/2}\right|du .
> $$
> 由 $\psi(t)=1-s^2t^2/2+o(t^2)$，存在 $0<\delta<\pi$ 使 $|t|\le\delta$ 时 $|\psi(t)|\le e^{-s^2t^2/4}$。因此限制到 $|u|\le\delta s\sqrt n$ 的第一项逐点趋于 $e^{-u^2/2}$，并由 $e^{-u^2/4}$ 控制。又由最大格距为 $1$ 及 Durrett 的 Theorem 3.5.2，$\sup_{\delta\le|t|\le\pi}|\psi(t)|=q<1$。其余部分中第一项的积分不超过 $2\pi s\sqrt n\,q^n\to0$。合用控制收敛与三角不等式，右端趋于零，且与 $k$ 无关。

## 格距与周期性

若 $P(X_1=\pm1)=1/2$，最大格距为 $2$，且 $S_n$ 只能取与 $n$ 同奇偶的整数。对与 $n$ 奇偶性相同的格点，若把 $h=2$ 误写为 $1$，概率近似的主项将缩小一半。

## 非格点分布的区间概率

若改设 $X_j$ 的共同分布为非格点分布（nonlattice distribution），其余独立同分布和矩条件不变。对固定的 $u<v$，若 $(x_n-n\mu)/\sqrt n\to z$，则[^1]
$$
\sqrt n\,P(x_n+u<S_n<x_n+v)\longrightarrow
\frac{v-u}{\sigma}\phi(z/\sigma).
$$
该结论无需假设存在密度。例如，在 $0,1,\sqrt2$ 各赋予 $1/3$ 概率所得的离散分布是非格点分布，因为 $1$ 和 $\sqrt2$ 不可能同时是同一个正数的整数倍。

## 例：简单对称随机游动回到原点的概率

对称随机游动只在偶数时刻可能回到零。由 Stirling 公式，$P(S_{2m}=0)=4^{-m}\binom{2m}{m}\sim1/\sqrt{\pi m}$。代入局部公式，恰好得到 $2\phi(0)/\sqrt{2m}=1/\sqrt{\pi m}$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§3.5 Local Limit Theorems，Example 3.5.1、Theorems 3.5.2–3.5.4，第 161–164 页（lattice、span、nonlattice）。书中的中心化表述用于 $X_j-\mu$ 即得上式。
