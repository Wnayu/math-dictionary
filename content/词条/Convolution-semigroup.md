---
title: "卷积半群（Convolution semigroup）"
aliases: ["卷积半群", "Convolution semigroup", "弱连续卷积半群", "Weakly continuous convolution semigroup"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



卷积半群（convolution semigroup）描述一族概率分布怎样随时间相加而作卷积。Lévy 过程的分布构成弱连续卷积半群。由这样的分布族也能构造具有平稳独立增量的过程。[^1]

## 定义

设 $(\mu_t)_{t\ge0}$ 是 $\mathbb R^d$ 上的一族 Borel 概率测度。若 $\mu_0=\delta_0$ 且对所有 $s,t\ge0$ 有 $\mu_{s+t}=\mu_s*\mu_t$，则称这族测度为卷积半群。这里 $\delta_0$ 是原点处的点质量，$*$ 表示[测度的卷积（Convolution of measures）](Convolution-of-measures.md)。

若还有 $\mu_t\Rightarrow\delta_0$（$t\downarrow0$），则称其为弱连续卷积半群（weakly continuous convolution semigroup）。这里 $\Rightarrow$ 表示[测度的弱收敛（Weak convergence of measures）](Weak-convergence-of-measures.md)，即对每个有界连续函数 $f$ 都有 $\int f\,d\mu_t\to f(0)$。[^1]

## 例：点质量与平移

对固定向量 $b\in\mathbb R^d$ 令 $\mu_t=\delta_{tb}$。由 $\delta_{sb}*\delta_{tb}=\delta_{(s+t)b}$ 得半群性质，且 $t\downarrow0$ 时 $\mu_t\Rightarrow\delta_0$。它在函数上的作用为 $P_tf(x)=f(x+tb)$。这里概率测度的卷积对应确定性的平移。

## 转移半群

对弱连续卷积半群，令 $P_tf(x)=\int f(x+y)\mu_t(dy)$。对于有界 Borel 可测函数 $f$，$P_{s+t}f=P_s(P_tf)$，$P_0f=f$；它保非负且 $P_t1=1$。

> [!proof]- 半群性质
> 利用[Fubini 定理（Fubini theorem）](Fubini-theorem.md)和卷积定义，$P_sP_tf(x)=\int\int f(x+y+z)\mu_t(dz)\mu_s(dy)=\int f(x+w)(\mu_s*\mu_t)(dw)=P_{s+t}f(x)$。

在 $C_0(\mathbb R^d)$（连续且在无穷远消失的函数空间）上，这形成[Feller 半群（Feller semigroup）](Feller-semigroup.md)。事实上，固定 $t$ 时，$x$ 趋于给定点或 $|x|\to\infty$ 时，均可对 $f(x+y)$ 用有界收敛定理，故 $P_tf\in C_0$。又由 $f$ 的一致连续性，对任意 $\delta>0$，
$$
\sup_x|P_tf(x)-f(x)|\le\sup_{|y|\le\delta,x}|f(x+y)-f(x)|+2\|f\|_\infty\mu_t(|y|>\delta),
$$
先令 $t\downarrow0$，此时 $\mu_t(\{|y|\ge\delta\})\to0$，再令 $\delta\downarrow0$，可得 $\|P_tf-f\|_\infty\to0$，即强连续性。这里 $\|f\|_\infty=\sup_x|f(x)|$。其生成元见[Lévy 过程的生成元（Generator of a Lévy process）](Levy-generator.md)。

## 与 Lévy 过程的对应

[Lévy 过程（Lévy process）](Levy-process.md)的固定时刻分布构成弱连续卷积半群。反过来，给定这样的半群和 $0=t_0<t_1<\cdots<t_n$，取独立随机向量 $Y_j\sim\mu_{t_j-t_{j-1}}$，令 $X_{t_0}=0$、$X_{t_k}=\sum_{j=1}^kY_j$。删掉一个中间时刻即合并两个相邻增量，卷积等式保证相容性。由[Kolmogorov 扩张定理（Kolmogorov extension theorem）](Kolmogorov-extension-theorem.md)构造过程，弱连续性给出随机连续性，再取右连续且有左极限的修改，即得相应的 Lévy 过程。[^1]

若仅有卷积等式，弱连续性仍需验证。例如取一个不连续的加性函数 $a:\mathbb R\to\mathbb R$，则 $\mu_t=\delta_{a(t)}$ 满足卷积等式，但在 $0$ 处不弱连续。这类函数可由把 $\{1,\sqrt2\}$ 扩充为 $\mathbb R$ 在 $\mathbb Q$ 上的一组基，指定 $a(1)=0$、$a(\sqrt2)=1$、其余基向量的像为零后作 $\mathbb Q$-线性延拓得到。取有理数 $q_n\uparrow\sqrt2$，则 $a(\sqrt2-q_n)=1$。

## 高斯分布与 Poisson 分布

若 $A$ 为实对称半正定矩阵、$b\in\mathbb R^d$，则 $\mu_t=N(tb,tA)$ 是带漂移 Brownian 运动的分布族。$\mu_t=\operatorname{Poisson}(\lambda t)$（$\lambda\ge0$）是 Poisson 过程的分布族。两个相互独立的 Lévy 过程相加，对应于逐时刻把这两个卷积半群的测度作卷积，特征指数相加。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§1.4，第 63–65 页，卷积半群及其弱连续性的定义，Exercise 1.4.2、Proposition 1.4.4、Theorem 1.4.5。另见第 87 页 Theorem 2.1.8（修改）、第 151 页 Theorem 3.1.9 及第 161 页式 (3.11)。
