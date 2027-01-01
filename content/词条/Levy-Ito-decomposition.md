---
title: "Lévy–Itô 分解（Lévy–Itô decomposition）"
aliases: ["Lévy–Itô分解", "Levy-Ito decomposition"]
type: "theorem"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



Lévy–Itô 分解将一个[Lévy 过程（Lévy process）](Levy-process.md)表示成确定性漂移、中心高斯过程、补偿后的小跳积分和大跳之和。以 $1$ 区分大小跳时，需同时说明单位球面上的跳跃归入哪一部分。[^1]

## 定理

设 $L$ 是取右连续有左极限版本的 $\mathbb R^d$ 值 Lévy 过程，其[Lévy 三元组（Lévy triplet）](Levy-Khintchine-formula.md)为 $(b,A,\nu)$，截断采用 $z1_{\{|z|<1\}}$。可选择协方差为 $tA$ 的 Brownian 运动 $B_A$ 和与之独立、强度测度为 $ds\,\nu(dz)$ 的[Poisson 随机测度（Poisson random measure）](Poisson-random-measure.md) $N$，使
$$
L_t=bt+B_A(t)+\int_{(0,t]\times\{0<|z|<1\}}z\widetilde N(ds,dz)+\int_{(0,t]\times\{|z|\ge1\}}zN(ds,dz).
$$
在有限强度集合上 $\widetilde N(ds,dz)=N(ds,dz)-ds\,\nu(dz)$。前一积分按[补偿 Poisson 积分（Compensated Poisson integral）](Compensated-Poisson-integral.md)定义，后一积分在有限时间内是几乎必然有限项的跳跃和。$N$ 可取过程的实际跳跃计数测度。[^1]

## 补偿小跳积分的收敛性

令 $M_t^{(\varepsilon)}=\int_{(0,t]\times\{\varepsilon\le|z|<1\}}z\,\widetilde N(ds,dz)$，$0<\varepsilon<1$。存在右连续且有左极限的平方可积鞅 $M$，对每个 $0<T<\infty$，有
$$
\lim_{\varepsilon\downarrow0}E\!\left[\sup_{0\le t\le T}|M_t^{(\varepsilon)}-M_t|^2\right]=0.
$$
因此在紧时间区间上一致依概率收敛，也可选取一列 $\varepsilon_n\downarrow0$，使之几乎必然在每个紧时间区间上一致收敛。[^1]

> [!proof]- 小跳部分的构造
> 当 $0<\delta<\varepsilon<1$，补偿积分的等距及[Doob 极大不等式（Doob maximal inequality）](Doob-maximal-inequality.md)给出
> $$
> E\sup_{t\le T}|M_t^{(\delta)}-M_t^{(\varepsilon)}|^2\le4T\int_{\delta\le|z|<\varepsilon}|z|^2\nu(dz).
> $$
> 右端随 $\varepsilon\downarrow0$ 趋于零，因为 $\int_{0<|z|<1}|z|^2\,\nu(dz)<\infty$。选取 $\varepsilon_n\downarrow0$，使 $4n\int_{0<|z|<\varepsilon_n}|z|^2\,\nu(dz)\le 2^{-4n}$。由 Markov 不等式，相邻两项在 $[0,n]$ 上一致距离大于 $2^{-n}$ 的概率至多 $2^{-2n}$。由 Borel–Cantelli 引理，几乎必然在每个紧时间区间上一致收敛到一个右连续且有左极限的过程 $M$。
>
> 在上式中取 $\delta=\varepsilon_n$ 并用 Fatou 引理，得到 $E\sup_{t\le T}|M_t^{(\varepsilon)}-M_t|^2\le 4T\int_{0<|z|<\varepsilon}|z|^2\,\nu(dz)$。每个固定时刻的 $L^2$ 收敛和条件期望的连续性保证 $M$ 为平方可积鞅。
>
> 对给定三元组，大跳区域的强度有限，可直接作有限和。将高斯过程与 Poisson 随机测度取为独立，用不相交集合上计数的独立性和小跳极限，即得具有所需特征指数的过程。
>
> 对已经给定的 $L$，还要识别减去跳跃项后的连续部分。Applebaum 的 Theorem 2.4.11 给出连续部分与补偿小跳部分的独立性，Theorem 2.4.15 证明中心化后的连续部分是 Brownian 运动。这一步的证明见原书第 121–126 页。[^1]

## 例：离散 Lévy 测度的截断误差

取[Lévy 测度（Lévy measure）](Levy-measure.md)中的离散例子 $\nu=\sum_{j\ge1}2^j\delta_{2^{-j}}$。用相互独立、速率为 $2^j$ 的泊松过程 $N_j$ 表示各层，保留跳幅至少为 $2^{-m}$ 的部分，记为 $S^{(m)}$，则
$$
S_t^{(m)}=\sum_{j=1}^m2^{-j}\bigl(N_j(t)-2^jt\bigr).
$$
每层扣去的均值都是 $t$，补偿后该层方差为 $t\,2^{-j}$。舍去各层的方差之和为 $t\sum_{j>m}2^{-j}=t\,2^{-m}$，所以阈值每减半一次，均方误差也减半。具体地，$E|M_t-S_t^{(m)}|^2=t\,2^{-m}$。

## 漂移参数与期望

小跳补偿项均值为零，但大跳项可能没有一阶矩。因此 $b$ 总是三元组参数，却不总能写成 $EL_1$。若大跳一阶可积，则 $EL_t=t(b+\int_{|z|\ge1}z\nu(dz))$。

**注**：只要求 $\int_{|z|<1}|z|^2\nu(dz)<\infty$，并不保证无补偿小跳和绝对收敛。是否可以去掉小跳补偿，见[Lévy 过程的路径变差（Path variation of Lévy processes）](Levy-path-variation.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§2.4，第 121–127 页，Theorems 2.4.11、2.4.15、2.4.16，Corollaries 2.4.12–2.4.13、2.4.20 及式 (2.25)。极大值的二次矩估计由 Doob 不等式和补偿积分等距推出。另见第 132 页，Theorem 2.5.2。
