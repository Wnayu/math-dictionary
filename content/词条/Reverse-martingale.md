---
title: "反向鞅（Reverse martingale）"
aliases: ["反向鞅", "Reverse martingale", "倒向鞅", "Backward martingale", "反向鞅收敛定理"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



反向鞅（reverse martingale）相对于一列递减的 $\sigma$-代数定义。Durrett 称为 backwards martingale，用非正整数 $-n$ 标记时刻。下文记 $Y_n=X_{-n}$，使 $n$ 从 $0$ 增至无穷。[^1][^2]

## 定义

设 $n=0,1,\ldots$，$\mathcal G_{n+1}\subseteq\mathcal G_n$，$Y_n$ 对 $\mathcal G_n$ 可测且可积。如果
$$
\mathbb E[Y_n\mid\mathcal G_{n+1}]=Y_{n+1},
$$
则称 $Y_n$ 为反向鞅（亦译倒向鞅）。特别地，对 $Z\in L^1$，$Y_n=\mathbb E[Z\mid\mathcal G_n]$ 是反向鞅。反过来，对任意反向鞅反复使用条件期望的塔式性质，得 $Y_n=\mathbb E[Y_0\mid\mathcal G_n]$。

## 例：独立同分布随机变量的样本均值

设 $X_i$ 独立同分布且 $\mathbb E|X_1|<\infty$。对 $n\ge1$ 令 $S_n=\sum_{j=1}^n X_j$，$\mathcal G_n=\sigma(S_n,X_{n+1},X_{n+2},\ldots)$。由 $S_{n+1}=S_n+X_{n+1}$ 知 $\mathcal G_{n+1}\subseteq\mathcal G_n$。对任意 $A\in\mathcal G_n$，交换前 $n$ 个坐标不改变事件的指示函数和联合分布，故 $\mathbb E[X_j\mathbf1_A]=\mathbb E[X_1\mathbf1_A]$（$j\le n$）。对 $j$ 求和得 $\mathbb E[X_1\mid\mathcal G_n]=S_n/n$，所以 $(S_n/n)_{n\ge1}$ 为反向鞅。[^1]

## 反向鞅收敛定理

记 $\mathcal G_\infty=\bigcap_n\mathcal G_n$，则
$$
Y_n\longrightarrow\mathbb E[Y_0\mid\mathcal G_\infty]
\quad\text{几乎必然且在 }L^1\text{ 中}.
$$

> [!proof]- 证明
> 对每个 $N$，把有限序列倒过来写为 $Y_N,Y_{N-1},\ldots,Y_0$，其滤过随此顺序递增，所以是普通鞅。[上穿不等式（Upcrossing inequality）](Upcrossing-inequality.md)以末端 $\mathbb E(Y_0-a)^+$ 给出与 $N$ 无关的上穿期望上界。增加 $N$ 等于在这一序列前面添加时刻，上穿总次数不会减少；故由单调收敛，几乎必然对每对有理数 $a<b$，这些次数随 $N$ 有界。若 $\liminf Y_n< a<b<\limsup Y_n$，正向序列有任意多次从 $b$ 以上到 $a$ 以下的下穿，反序排列即有任意多次上穿，矛盾。于是扩充实数极限存在。
>
> 由于 $Y_n=\mathbb E[Y_0\mid\mathcal G_n]$，条件 Jensen 给出 $|Y_n|\le E[|Y_0|\mid\mathcal G_n]$。置 $A_{n,K}=\{|Y_n|>K\}\in\mathcal G_n$，在该事件上将 $|Y_0|$ 按 $K/2$ 截断，得到
> $$
> E[|Y_n|1_{A_{n,K}}]\le E[|Y_0|1_{A_{n,K}}]
> \le\frac K2P(A_{n,K})+E[|Y_0|1_{\{|Y_0|>K/2\}}].
> $$
> 又 $KP(A_{n,K})\le E[|Y_n|1_{A_{n,K}}]$，移项得到
> $$\sup_nE[|Y_n|1_{\{|Y_n|>K\}}]\le2E[|Y_0|1_{\{|Y_0|>K/2\}}]\longrightarrow0.$$
> 因此该族[一致可积（Uniform integrability）](Uniform-integrability.md)，极限有限可积，并由[Vitali 收敛定理（Vitali convergence theorem）](Vitali-convergence-theorem.md)得到 $L^1$ 收敛。[^1] 用 $\limsup_nY_n$ 选择一个 $\mathcal G_\infty$-可测版本（在非有限处置零）。对任意 $A\in\mathcal G_\infty$，有 $\mathbb E[Y_n\mathbf1_A]=\mathbb E[Y_0\mathbf1_A]$，令 $n\to\infty$ 便由条件期望的定义得到所述等式。

应用　在样本均值的例子中，$\mathcal G_\infty$ 中的事件在任意有限个坐标的置换下不变。Hewitt–Savage 零一律给出 $\mathbb E[X_1\mid\mathcal G_\infty]=\mathbb E X_1$ 几乎必然，故 $S_n/n\to\mathbb E X_1$ 几乎必然且在 $L^1$ 中成立。[^1]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.7，第 249–251 页，Theorems 4.7.1–4.7.3、Example 4.7.4（backwards martingale）。一致可积与收敛见第 244–245 页，Theorems 4.6.1、4.6.3。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 205 页，Theorem 11.9 的证明，式 (4) 前使用 reverse martingale。
