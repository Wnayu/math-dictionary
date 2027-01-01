---
title: "Donsker 定理（Donsker theorem）"
aliases: ["Donsker 定理", "Donsker theorem", "函数型中心极限定理", "Functional central limit theorem", "不变性原理", "Invariance principle"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Donsker 定理（Donsker’s theorem）给出标准化部分和过程的弱收敛，极限为标准 Brownian 运动。这一结论也称函数型中心极限定理（functional central limit theorem），属于不变性原理（invariance principles）。[^1][^2]

## 定理

设 $X_k$ 独立同分布，$\mathbb EX_1=0$，$\mathbb EX_1^2=\sigma^2\in(0,\infty)$，$S_0=0$、$S_k=\sum_{j=1}^kX_j$。定义线性插值过程
$$
W_n(t)=\frac{S_{\lfloor nt\rfloor}+(nt-\lfloor nt\rfloor)X_{\lfloor nt\rfloor+1}}{\sigma\sqrt n},\qquad0\le t\le1,
$$
其中 $\lfloor x\rfloor$ 是不超过 $x$ 的最大整数；在 $t=1$ 处令 $W_n(1)=S_n/(\sigma\sqrt n)$。则 $W_n\Rightarrow B$，收敛在连续函数空间 $C([0,1])$ 上，使用一致距离 $d(f,g)=\sup_{0\le t\le1}|f(t)-g(t)|$ 及其 Borel $\sigma$-代数。该连续路径空间是[Polish 空间（Polish space）](Polish-space.md)；$B$ 是标准[Brownian 运动（Brownian motion）](Brownian-motion.md)。

## 例：线性插值过程的积分

泛函 $H(f)=\int_0^1 f(t)\,dt$ 满足 $|H(f)-H(g)|\le\|f-g\|_\infty$。因此 $\int_0^1W_n(t)\,dt\Rightarrow\int_0^1B_t\,dt$。后者是均值为零的正态随机变量。事实上，逼近该积分的 Riemann 和为中心正态变量，由路径连续性几乎必然收敛，方差由协方差函数的 Riemann 和趋于 $\int_0^1\int_0^1\min(s,t)\,ds\,dt=1/3$。故极限服从 $N(0,1/3)$。

## Skorohod 嵌入与 Donsker 定理的证明

以下论证采用 Durrett Theorems 8.1.1–8.1.2 的 Skorohod 嵌入：在适当扩充的概率空间上，可取 Brownian 运动和停时 $0=T_0\le T_1\le\cdots$，使整组 $(B(T_k)-B(T_{k-1}))_k$ 与 $(X_k/\sigma)_k$ 同分布，且时间增量 $T_k-T_{k-1}$ 独立同分布、均值为 $1$。因此可用这些 Brownian 增量代替标准化的原变量 $X_k/\sigma$，保持整个标准化部分和过程的分布。关于依分布收敛序列的另一表示，见[弱收敛的 Skorohod 表示定理（Skorohod representation theorem）](Skorohod-representation-theorem.md)。

> [!proof]- 基于 Skorohod 嵌入的证明
> 时间增量的强大数定律给出 $T_k/k\to1$ 几乎必然，进而
> $$
> \Delta_n=\max_{0\le k\le n}|T_k-k|/n\to0\quad\text{几乎必然}.
> $$
> 后一结论由有限首段除以 $n$ 趋零、后段满足 $|T_k-k|\le\varepsilon k$ 得出。
>
> 令 $B_n(t)=B(nt)/\sqrt n$；由 Brownian 缩放，$B_n$ 与标准 Brownian 运动同分布。以下用 $W_n$ 表示同分布的嵌入后插值过程。它在节点等于 $B_n(T_k/n)$。在 $\Delta_n\le\delta$、$\delta<1/2$ 时，对 $t\in[k/n,(k+1)/n]$，两端节点的时间与 $t$ 的距离均不超过 $\delta+1/n$，且都位于 $[0,2]$。故
> $$
> \sup_{t\le1}|W_n(t)-B_n(t)|
> \le\omega(B_n,\delta+1/n;[0,2]),
> $$
> 其中 $\omega(f,h;[0,2])=\sup\{|f(s)-f(t)|:s,t\in[0,2],|s-t|\le h\}$ 为连续模。对固定 $\varepsilon>0$，当 $1/n\le\delta$ 时，$P(\|W_n-B_n\|_\infty>\varepsilon)$ 的上界是 $P(\Delta_n>\delta)$ 加上 $P(\omega(B,2\delta;[0,2])>\varepsilon)$。先令 $n\to\infty$，再令 $\delta\downarrow0$，Brownian 路径一致连续使后者趋零。于是两过程的一致距离依概率趋零；因 $B_n$ 的分布恒定，得到 $W_n\Rightarrow B$。

## 例：部分和的最大值

映射 $f\mapsto\max_{t\le1}f(t)$ 在一致距离下连续，因此
$$
\frac{\max_{0\le k\le n}S_k}{\sigma\sqrt n}\Rightarrow\max_{0\le t\le1}B_t.
$$
此处用到线性函数在闭区间上的最大值在端点取得。单有有限维分布收敛一般不足以推出最大值的收敛，反例见[测度的弱收敛（Weak convergence of measures）](Weak-convergence-of-measures.md)。若取未插值的阶梯过程，则样本路径一般只右连续并有左极限。Kallenberg 的 Theorem 12.9 在该类路径上讨论泛函的收敛。[^2]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§8.1，第 389–395 页，Theorems 8.1.1–8.1.2、8.1.4–8.1.5 和 Example 8.1.6（Donsker’s theorem、maxima）。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 12 章 Skorohod Embedding and Invariance Principles，第 220、225 页，Theorem 12.9（functional central limit theorem, Donsker），这里另按 Durrett 使用线性插值。
