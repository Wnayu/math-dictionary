---
title: "补偿 Poisson 积分（Compensated Poisson integral）"
aliases: ["补偿Poisson积分", "Compensated Poisson integral", "补偿Poisson随机测度", "Compensated Poisson random measure"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



补偿 Poisson 积分（compensated Poisson integral）将每个有限强度集合的计数减去其补偿项，再据此构造随机积分。对可预测且平方可积的被积函数，所得过程是均值为零的平方可积鞅。[^1]

## 定义

设 $(E,\mathcal E,\nu)$ 是 $\sigma$-有限测度空间。相对于满足通常条件的[滤过（Filtration）](Filtration.md) $(\mathcal F_t)$，令 $N$ 是 $(0,\infty)\times E$ 上强度测度为 $ds\,\nu(dz)$ 的 [Poisson 随机测度（Poisson random measure）](Poisson-random-measure.md)。假定计数过程适应，且 $N$ 在 $(s,\infty)\times E$ 上的限制独立于 $\mathcal F_s$。对 $B\in\mathcal E$、$\nu(B)<\infty$，补偿 Poisson 随机测度（compensated Poisson random measure）在矩形上的值是
$$
\widetilde N((a,b]\times B)=N((a,b]\times B)-(b-a)\nu(B),\qquad 0\le a<b.
$$

固定 $T>0$。令 $\mathcal P$ 为[可预测 σ-代数（predictable σ-algebra）](Predictable-process.md)，设 $H(\omega,s,z)$ 实值、$\mathcal P\otimes\mathcal E$ 可测，且
$$
E\int_0^T\int_E |H(s,z)|^2\nu(dz)ds<\infty.
$$
先对 $\xi\mathbf1_{(a,b]}(s)\mathbf1_B(z)$ 定义积分，其中 $\xi$ 为有界 $\mathcal F_a$ 可测随机变量，$\nu(B)<\infty$。积分在 $t\le a$ 时为零，在 $t>a$ 时为 $\xi\widetilde N((a,b\wedge t]\times B)$。由线性和下述等距公式延拓到满足上式的 $H$，记为 $M_t=\int_{(0,t]\times E}H(s,z)\,\widetilde N(ds,dz)$。[^1]

## 例：有限强度集合上的补偿计数

令 $A$ 满足 $0<\nu(A)<\infty$，$H(s,z)=c\mathbf1_A(z)$。则积分等于 $c[N((0,t]\times A)-t\nu(A)]$，均值为零，方差为 $c^2t\nu(A)$。计算只需用到泊松变量的均值与方差相等，也能直接核对等距公式。

## Itô 等距与两种二次变差

$M$ 是起点为零的平方可积 càdlàg [鞅（Martingale）](Martingale.md)，且
$$
EM_T=0,\qquad E|M_T|^2=E\int_0^T\int_E|H|^2\nu(dz)ds.
$$

> [!proof]- 简单函数等距与延拓
> 将时间和标记分成不交小块。每块的补偿计数对块开始时的信息条件均值为零，条件二阶矩为块的强度。不同时间块的交叉项经条件期望为零，同一时间段中不交标记块的交叉项由不交集上计数的独立性为零。因此平方展开后只剩 $E\int_0^T\int_E|H(s,z)|^2\,\nu(dz)\,ds$。简单函数在此 $L^2$ 空间稠密，所以等距保证积分唯一延拓。[Doob 最大不等式（Doob maximal inequality）](Doob-maximal-inequality.md)进一步给出 $E\sup_{t\le T}|M_t^{(n)}-M_t^{(m)}|^2\le4E\int_0^T\int_E|H_n-H_m|^2\,\nu(dz)\,ds$，从而可取子列几乎必然在 $[0,T]$ 上一致收敛，得到右连续且有左极限的版本；条件期望在 $L^2$ 中连续，鞅性质保留。

实值积分的[可预测二次变差（Predictable quadratic variation）](Predictable-quadratic-variation.md)为 $\langle M\rangle_t=\int_0^t\int H^2\nu(dz)ds$；[二次变差（Quadratic variation）](Quadratic-variation.md)则为 $[M]_t=\int_0^t\int H^2N(ds,dz)$。前者关于时间连续，后者累加实际跳跃的平方。对初等过程，前者由各块的条件二阶矩得到，后者由跳幅平方和得到。用等距和极化可将两式推广到一般平方可积被积过程。[^1][^2]

## 局部化与有限强度截断

若只假设 $A_T=\int_0^T\int_E H(s,z)^2\nu(dz)\,ds<\infty$ 对每个有限 $T$ 几乎必然成立，取 $\tau_n=n\wedge\inf\{t:A_t\ge n\}$。因 $A$ 连续，$EA_{\tau_n}\le n$，于是停止后可按上面构造，得到[局部鞅（Local martingale）](Local-martingale.md)。对有限强度截断及可积函数，积分等于 $\int H\,dN-\int H\,ds\,\nu(dz)$。无限强度时这两项可以同时发散，补偿积分要从有限强度集合上的积分取极限。[^1]

## 例：Poisson 过程在跳跃前后的取值

设 $N_t$ 为单位速率的 [Poisson 过程（Poisson process）](Poisson-process.md)。定义逐跳求和的路径积分 $J_t=\sum_{0<s\le t}N_s\Delta N_s-\int_0^tN_s\,ds$。则[^1]
$$
J_t-\int_0^t N_{s-}\,d(N_s-s)=\sum_{0<s\le t}(\Delta N_s)^2=N_t.
$$
因为每次跳跃大小为 $1$，而跳跃时刻组成的集合的 Lebesgue 测度为零。左极限 $N_{s-}$ 是可预测被积过程，因而第二项的期望为零。第一项 $J_t$ 按跳后值求和，期望为 $t$。这说明直接用适应性代替可预测性会破坏补偿积分的均值公式。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 105、109 页，compensated Poisson random measure 与 compensated Poisson integral。第 224、228 页，Theorems 4.2.3、4.2.12。第 230–232 页，§4.3.2，式 (4.4)、Exercise 4.3.3、Theorem 4.3.4。第 257 页，式 (4.15)–(4.16)。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 434、438 页，Proposition 23.1 与 Theorem 23.6(vii)（可预测补偿）。
