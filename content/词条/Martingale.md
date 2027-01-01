---
title: "鞅（Martingale）"
aliases: ["鞅", "Martingale", "上鞅", "Supermartingale", "下鞅", "Submartingale", "鞅差", "Martingale difference", "离散鞅变换"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



鞅（martingale）是可积的适应过程，其未来值在给定当前 $\sigma$-代数下的条件期望等于当前值。[^1][^2]

## 定义

实值过程 $M=(M_t)$ 是相对于[滤过（Filtration）](Filtration.md) $(\mathcal F_t)$ 的鞅，如果每个 $M_t$ 都关于 $\mathcal F_t$ 可测且 $\mathbb E|M_t|<\infty$，并且
$$
\mathbb E[M_t\mid\mathcal F_s]=M_s\quad\text{几乎必然},\qquad s\le t.
$$
这里使用[条件期望（Conditional expectation）](Conditional-expectation.md)。把等号改成 $\ge$ 得下鞅（submartingale），改成 $\le$ 得上鞅（supermartingale）。离散时间只需核验相邻两时刻：条件期望的塔式性质推出任意 $m\ge n$ 的对应关系。离散时间鞅的增量 $D_n=M_n-M_{n-1}$ 称鞅差（martingale difference），满足 $\mathbb E[D_n\mid\mathcal F_{n-1}]=0$。[^1]

## 独立同分布随机变量的部分和

令 $S_0=0$，$\mathcal F_0=\{\varnothing,\Omega\}$。设 $\xi_k$ 独立同分布，$S_n=\sum_{k=1}^n\xi_k$，$\mathcal F_n=\sigma(\xi_1,\ldots,\xi_n)$。

- 若 $\mathbb E|\xi_1|<\infty$、$\mu=\mathbb E\xi_1$，则 $S_n-n\mu$ 是鞅。
- 若 $\mathbb E\xi_1=0$、$\mathbb E\xi_1^2=\sigma^2<\infty$，则 $S_n^2-n\sigma^2$ 是鞅。
- 若 $m(\theta)=\mathbb E e^{\theta\xi_1}<\infty$，则 $e^{\theta S_n}/m(\theta)^n$ 是非负鞅。

> [!proof]- 证明
> 第一项由 $\mathbb E[\xi_{n+1}\mid\mathcal F_n]=\mu$ 得到。第二项展开
> $$
> \mathbb E[S_{n+1}^2\mid\mathcal F_n]
> =S_n^2+2S_n\mathbb E[\xi_{n+1}\mid\mathcal F_n]+\mathbb E[\xi_{n+1}^2\mid\mathcal F_n]
> =S_n^2+\sigma^2.
> $$
> 第三项将 $e^{\theta S_n}$ 提出条件期望，再用独立性求出剩下的因子 $m(\theta)$。各项在所列假设下均可积。

## 例：简单对称随机游动

设 $S_0=0$，各增量 $\xi_{n+1}$ 相互独立且以相同概率取 $\pm1$，取自然滤过。展开平方可得 $\mathbb E[S_{n+1}^2\mid\mathcal F_n]=S_n^2+1$。故 $S_n^2-n$ 是鞅。减去的 $n$ 正是每一步条件均值增加量的累积。

## 凸函数与鞅变换

若 $M$ 是鞅，$\varphi:\mathbb R\to\mathbb R$ 为凸函数且各 $\varphi(M_t)$ 可积，则条件 Jensen 不等式给出 $\mathbb E[\varphi(M_t)\mid\mathcal F_s]\ge\varphi(M_s)$，故 $\varphi(M)$ 是下鞅。若 $M$ 为下鞅而 $\varphi$ 还单调不减，结论仍成立。取 $\varphi(x)=|x|^p$、$p\ge1$ 时须检验各 $\mathbb E|M_t|^p<\infty$。[^1]

离散时间中，对[可预测（predictable）](Predictable-process.md)序列 $H$，即各 $H_k$ 关于 $\mathcal F_{k-1}$ 可测，定义鞅变换（martingale transform）[^1][^3]
$$
(H\cdot M)_n=\sum_{k=1}^nH_k(M_k-M_{k-1})
$$
若每个 $H_k(M_k-M_{k-1})$ 可积，则 $H\cdot M$ 为鞅。若 $M$ 为上鞅或下鞅且 $H_k\ge0$，在同一可积条件下，$H\cdot M$ 分别为上鞅或下鞅。

> [!proof]- 证明
> Durrett 的有界系数情形直接由 $\mathbb E[H_k(M_k-M_{k-1})\mid\mathcal F_{k-1}]=H_k\mathbb E[M_k-M_{k-1}\mid\mathcal F_{k-1}]$ 得出。一般情形取 $H_k\mathbf1_{\{|H_k|\le m\}}$，乘积在 $L^1$ 中收敛到原增量，条件期望也在 $L^1$ 中收敛。故零条件均值或相应的符号在极限下保持。

反例　若 $X_n$ 为独立同分布、均值为零的非退化可积随机变量，取其自然滤过，则 $\mathbb E X_n=0$ 对每个 $n$ 成立，而 $\mathbb E[X_{n+1}\mid\mathcal F_n]=0$。由于 $P(X_n\ne0)>0$，鞅等式不成立。

收敛、最大值和停止性质分别见[鞅收敛定理（Martingale convergence theorem）](Martingale-convergence-theorem.md)、[Doob 最大不等式（Doob maximal inequality）](Doob-maximal-inequality.md)与[可选停止定理（Optional stopping theorem）](Optional-stopping-theorem.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.2，第 217–220 页，Examples 4.2.1–4.2.3、Theorems 4.2.5–4.2.8。鞅差的条件见 §8.2，第 397 页的 martingale difference array。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 23–25 页，Definition 2.1、Examples 2.6–2.7、Theorem 2.9。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 105 页，Corollary 6.14（martingale transforms，一次停时之后乘有界系数）。
