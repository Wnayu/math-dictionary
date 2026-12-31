---
title: "Lindeberg–Feller 定理（Lindeberg–Feller theorem）"
aliases: ["Lindeberg–Feller 定理", "Lindeberg–Feller theorem", "Lindeberg条件", "Lindeberg condition", "Lyapunov条件", "Lyapunov condition"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Lindeberg 条件排除单个大跳跃对归一化总波动的显著贡献，从而允许独立但不同分布的三角阵列出现高斯极限。[^1]

## 定理

对每个 $n$，设 $X_{n1},\ldots,X_{nk_n}$ 相互独立、均值为零、方差有限，$s_n^2=\sum_{j\le k_n}\mathbb EX_{nj}^2>0$。若对每个 $\varepsilon>0$，
$$
L_n(\varepsilon)=\frac1{s_n^2}\sum_{j\le k_n}\mathbb E[X_{nj}^2 1_{\{|X_{nj}|>\varepsilon s_n\}}]\to0,
$$
则 $s_n^{-1}\sum_jX_{nj}\Rightarrow N(0,1)$。不同行之间不要求独立。

> [!proof]- 证明
> 写 $Y_{nj}=X_{nj}/s_n$，总方差为 $1$。先有
> $$
> \limsup_{n\to\infty}\max_j\mathbb EY_{nj}^2\le\varepsilon^2.
> $$
> 令 $\varepsilon\downarrow0$，即得最大单项方差趋零。对固定 $t$，用 $e^{iu}=1+iu-u^2/2+r(u)$，其中 $|r(u)|\le C|u|^2\min(|u|,1)$。按 $|Y_{nj}|\le\varepsilon$ 与补集分开，得到
> $$
> \sum_j|\mathbb Er(tY_{nj})|\le C_t\varepsilon+C_tL_n(\varepsilon).
> $$
> 先令 $n\to\infty$，再令 $\varepsilon\downarrow0$，可知左侧趋零。于是 $\sum_j(\varphi_{Y_{nj}}(t)-1)\to-t^2/2$，并且 $\max_j|\varphi_{Y_{nj}}(t)-1|\to0$。由 $|e^{iu}-1-iu|\le u^2/2$，这些差的绝对值之和有界，故其平方和趋零。使用零附近的 $\log(1+z)=z+O(|z|^2)$，独立性给出
> $$
> \log\prod_j\varphi_{Y_{nj}}(t)\to-t^2/2.
> $$
> 最后用 [Lévy 连续性定理（Lévy continuity theorem）](Levy-continuity-theorem.md)。

> [!proof]- 截断与逐项正态替换的证明
> 这个证明依次控制截断误差、正态替换误差及方差极限。[^2] 仍令 $U_{nj}=X_{nj}/s_n$，则 $\sum_jEU_{nj}^2=1$。固定 $a>0$，定义
> $$
> m_{nj}=E[U_{nj}1_{\{|U_{nj}|\le a\}}],\quad
> A_{nj}=U_{nj}1_{\{|U_{nj}|\le a\}}-m_{nj},\quad R_{nj}=U_{nj}-A_{nj}.
> $$
> 第一步：控制截断误差及总方差。 由 $EU_{nj}=0$，
> $$m_{nj}=-E[U_{nj}1_{\{|U_{nj}|>a\}}],\qquad \sum_jm_{nj}^2\le L_n(a).$$
> 每行的 $R_{nj}$ 独立且中心化，故
> $$
> E\left|\sum_jR_{nj}\right|\le\left(\sum_j\operatorname{Var}(R_{nj})\right)^{1/2}\le L_n(a)^{1/2}\longrightarrow0.
> $$
> 记 $v_n=\sum_jEA_{nj}^2$。直接计算得到
> $$v_n=1-L_n(a)-\sum_jm_{nj}^2\longrightarrow1.$$
>
> 第二步：逐项替换。 在扩大后的概率空间上，取相互独立且与原阵列独立的 $G_{nj}\sim N(0,EA_{nj}^2)$。固定光滑紧支撑实函数 $f$：这里光滑（smooth）指任意阶导数均存在且连续，紧支撑（compact support）指某个有界闭区间外函数恒为零；因而本证明所用的前三阶导数均有界。对每个 $j$ 令
> $$Z_{nj}=\sum_{i<j}A_{ni}+\sum_{i>j}G_{ni}.$$
> 它同时独立于 $A_{nj}$ 和 $G_{nj}$。Taylor 公式写为
> $$f(z+h)=f(z)+f'(z)h+\tfrac12f''(z)h^2+r(z,h),\qquad |r(z,h)|\le\tfrac16\|f^{(3)}\|_\infty|h|^3.$$
> 因两项均值为零、方差相同，前面三项在取期望后相消，所以
> $$
> |Ef(Z_{nj}+A_{nj})-Ef(Z_{nj}+G_{nj})|
> \le\tfrac16\|f^{(3)}\|_\infty(E|A_{nj}|^3+E|G_{nj}|^3).
> $$
> 这里直接估计余项的绝对值；Taylor 中间点依赖增量，不能把其导数与增量的乘积期望拆开。
>
> 由 $|x-y|^3\le4(|x|^3+|y|^3)$ 及 Jensen，
> $$E|A_{nj}|^3\le8E[|U_{nj}|^3 1_{\{|U_{nj}|\le a\}}]\le8aEU_{nj}^2.$$
> 若 $c_3=E|N(0,1)|^3$，则
> $$E|G_{nj}|^3=c_3(EA_{nj}^2)^{3/2}\le c_3E|A_{nj}|^3.$$
> 对逐项替换的差作伸缩求和，得到
> $$\left|Ef\left(\sum_jA_{nj}\right)-Ef\left(\sum_jG_{nj}\right)\right|\le C_f a,$$
> 其中 $C_f$ 只依赖 $\|f^{(3)}\|_\infty$，与 $n,a$ 无关。
>
> 第三步：恢复原变量并取极限。 $\sum_jG_{nj}$ 的分布是 $N(0,v_n)$。因 $v_n\to1$，可用同一个标准正态变量 $G$ 表示为 $\sqrt{v_n}G$，由有界控制收敛得到 $Ef(\sum_jG_{nj})\to Ef(G)$。又 $f$ 的导数有界，第一步给出
> $$\left|Ef\left(\sum_jU_{nj}\right)-Ef\left(\sum_jA_{nj}\right)\right|\le\|f'\|_\infty L_n(a)^{1/2}.$$
> 因此先令 $n\to\infty$，再令 $a\downarrow0$，可知 $Ef(\sum_jU_{nj})\to Ef(G)$。
>
> 最后 $E(\sum_jU_{nj})^2=1$，故这些分布由 Chebyshev 不等式一致紧。对任意有界连续函数，先截去大紧区间外的尾部，再在该紧区间上一致逼近为光滑紧支撑函数，就把已证的测试函数收敛推广到全部有界连续函数。这正是所需弱收敛。

## 总方差相同的两种阵列

令 $\varepsilon_k$ 为相互独立的公平随机符号。第 $n$ 行若取 $n$ 个 $\varepsilon_k/\sqrt n$，每项都最终小于任意固定正阈值。若只取第一项 $\varepsilon_1$，其余为零，总方差仍为一，但对 $0<\delta<1$，超出 $\delta$ 的二阶矩之和恒为一。后一阵列的行和始终为两点分布。

## Lyapunov 条件

若存在 $\delta>0$，使
$$
s_n^{-2-\delta}\sum_j\mathbb E|X_{nj}|^{2+\delta}\to0,
$$
则 $L_n(\varepsilon)\le\varepsilon^{-\delta}s_n^{-2-\delta}\sum_j\mathbb E|X_{nj}|^{2+\delta}\to0$。这是较强但常便于验证的 Lyapunov 条件（Lyapunov condition）。

**注**：总方差归一化是陈述的一部分。仅有各项趋于零或方差总和有限，并不足以替代 Lindeberg 条件。一个方差始终占全部方差的非高斯项就能破坏高斯极限。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett, *Probability: Theory and Examples*, Version 5, January 11, 2019，Theorem 3.4.10；Exercise 3.4.12。

[^2]: 个人练习笔记，*Exercises in Tao’s Notes on Probability Theory*，Problem 73(i)–(ii) 及其解答。
