---
title: "Lévy 噪声驱动的随机微分方程（Lévy-driven stochastic differential equation）"
aliases: ["Lévy驱动SDE", "Lévy-driven SDE", "Lévy 过程驱动的随机微分方程", "SDEs driven by Lévy processes"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



Applebaum §6.3 所说的 Lévy 过程驱动的随机微分方程（SDEs driven by Lévy processes）具有 $dX_t=H(X_{t-})\,dZ_t$ 的形式，其中 $Z$ 为 [Lévy 过程（Lévy process）](Levy-process.md)。把 $Z$ 作 [Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)，即可得到下列更一般方程的一个特例。[^1]

## Brownian 运动和 Poisson 随机测度驱动的方程

设 $B$ 为 $m$ 维 [Brownian 运动（Brownian motion）](Brownian-motion.md)，$N$ 为与之独立的 [Poisson 随机测度（Poisson random measure）](Poisson-random-measure.md)，其强度测度为 $ds\,\nu(dz)$，$\nu$ 是 $\mathbb R^q\setminus\{0\}$ 上的 [Lévy 测度（Lévy measure）](Levy-measure.md)。记 $\widetilde N(ds,dz)=N(ds,dz)-ds\,\nu(dz)$。取截断半径 $1$，考虑
$$
\begin{aligned}
X_t=X_0&+\int_0^tb(X_{s-})ds+\int_0^t\sigma(X_{s-})dB_s\\
&+\int_{(0,t]\times\{|z|<1\}}F(X_{s-},z)\widetilde N(ds,dz)
+\int_{(0,t]\times\{|z|\ge1\}}G(X_{s-},z)N(ds,dz).
\end{aligned}
$$
取使 $B,N$ 都适应的完备滤过。对每个 $t$，$t$ 以后的 Brownian 增量以及 $N$ 在 $(t,\infty)$ 上的限制合在一起独立于 $\mathcal F_t$。

这里 $b:\mathbb R^d\to\mathbb R^d$，$\sigma:\mathbb R^d\to\mathbb R^{d\times m}$，$F,G$ 为从 $\mathbb R^d\times(\mathbb R^q\setminus\{0\})$ 到 $\mathbb R^d$ 的 Borel 映射，$b,\sigma$ 也假设 Borel 可测；$X_0$ 为 $\mathcal F_0$-可测。解是使上述积分有定义且等式作为过程成立的适应 càdlàg 过程。取左极限 $X_{s-}$ 保证跳跃项的被积过程对时间和样本可预测。[^1]

若 $Z$ 的漂移为 $\lambda$、Brownian 项为 $\tau B$，则在 $dX=H(X_-)\,dZ$ 中有 $b(x)=H(x)\lambda$，$\sigma(x)=H(x)\tau$，$F(x,z)=G(x,z)=H(x)z$。这里 $H(x)$ 是 $d\times q$ 矩阵。

## 例：Poisson 过程驱动的线性方程

另以 $N_t$ 表示速率 $\lambda$ 的 [Poisson 过程（Poisson process）](Poisson-process.md)，$dX_t=aX_{t-}\,dN_t$，$X_0=x$。每个跳时有 $X_t=(1+a)X_{t-}$，两次跳跃之间保持不变，故 $X_t=x(1+a)^{N_t}$，约定 $N_t=0$ 时乘积为 $1$。取 $a=1$，每次跳跃把当前值加倍。该计算使用的是未补偿计数过程。

## Lipschitz 条件与增长条件

假设存在常数 $C$，对所有 $x,y$，
$$
|b(x)-b(y)|^2+\|\sigma(x)-\sigma(y)\|_{\mathrm{HS}}^2+\int_{|z|<1}|F(x,z)-F(y,z)|^2\nu(dz)\le C|x-y|^2,
$$
以及
$$
|b(x)|^2+\|\sigma(x)\|_{\mathrm{HS}}^2+\int_{|z|<1}|F(x,z)|^2\nu(dz)\le C(1+|x|^2).
$$
矩阵范数 $\|M\|_{\mathrm{HS}}^2=\sum_{i,j}|M_{ij}|^2$。若先去掉大跳项且 $E|X_0|^2<\infty$，则存在路径唯一的全局强解，并有 $E\sup_{s\le T}|X_s|^2<\infty$。书中 Corollary 6.2.4 给出固定时刻的二阶矩估计。这里的极大值估计由下列推导得到。对一般有限初值，可在 $\{|X_0|\le n\}$ 上将它与截断初值的解逐一认同。[^1]

> [!proof]- 主要估计与构造
> 令 $X^{(0)}_t=X_0$，将第 $n+1$ 次迭代右端的状态替换为 $X^{(n)}$。由确定性积分的 Cauchy–Schwarz 估计、Brownian 积分等距、[补偿 Poisson 积分等距（Compensated Poisson integral isometry）](Compensated-Poisson-integral.md)和 [Doob 最大不等式（Doob maximal inequality）](Doob-maximal-inequality.md)，对固定 $T$ 有
> $$
> u_{n+1}(t):=E\sup_{r\le t}|X_r^{(n+1)}-X_r^{(n)}|^2\le C_T\int_0^tu_n(s)ds.
> $$
> 线性增长给首个差的有限上界，迭代得到 $u_n(T)\le K_T(C_TT)^n/n!$。其平方根可求和，所以迭代在 $L^2$ 极大范数收敛；选取几乎必然一致收敛子列得到 càdlàg 版本。各积分按相应等距或确定性估计传到极限，故满足方程。对同噪声同初值的两解，先停在任一解的范数首次达到或超过 $M$ 时。跳前状态在停止前和停止时有界，可对停止后的差应用同一估计，得到 $u(t)\le C_T\int_0^tu(s)ds$，由 [Gronwall 不等式（Gronwall inequality）](Gronwall-inequality.md)得到停止后的两解不可区分。令 $M\to\infty$，利用 càdlàg 路径在紧区间有界即可去掉停止。

## 大跳的交错构造（interlacing）

由于 $\nu(\{|z|\ge1\})<\infty$，有限区间内的大跳只有有限次。在相邻大跳之间求解去掉大跳项的方程。到标记为 $z$ 的大跳时，令 $X_s=X_{s-}+G(X_{s-},z)$，再以 $X_s$ 为初值继续。Applebaum 在 Assumption 6.2.8 中另要求对每个大跳标记 $z$，$x\mapsto G(x,z)$ 连续，在此条件下 Theorem 6.2.9 给出唯一的适应 càdlàg 解。[^1]

**注**：若仅假设 $G$ 为有限值 Borel 映射，$G(X_{s-},z)$ 仍对可预测 $\sigma$ 代数与标记空间的 Borel $\sigma$ 代数之积可测。大跳时的更新是该时刻可测的有限随机变量。每一步都可对移位后的噪声使用小跳方程的存在唯一性，归纳即得相同结论。这里不推出完整方程的二阶矩有限，例如从零出发、仅有大跳且 $G(x,z)=z$ 时，一次跳跃的二阶矩就可能无穷。局部条件下的结论见 Theorem 6.2.11。[^1]

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§6.2，第 363–376 页，式 (6.12)–(6.17)，Theorem 6.2.3、Corollary 6.2.4、Assumption 6.2.8、Theorems 6.2.9、6.2.11（interlacing）。§6.3，第 377–378 页，SDEs driven by Lévy processes，式 (6.24)。
