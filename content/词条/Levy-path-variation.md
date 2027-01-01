---
title: "Lévy 过程的路径变差（Path variation of Lévy processes）"
aliases: ["Lévy过程的路径变差", "Path variation of Lévy processes", "有限活动", "Finite activity", "无限活动", "Infinite activity"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



给定 Lévy 三元组 $(b,A,\nu)$，总跳跃次数取决于 $\nu$ 的总质量。要判断路径是否具有有限变差，还须考察高斯矩阵 $A$ 及小跳的一阶绝对矩。对固定 $t>0$ 和正整数 $n$，$E|L_t|^n<\infty$ 则等价于 $\int_{|z|\ge1}|z|^n\nu(dz)<\infty$。[^1]

## 跳跃活动

对[Lévy 过程（Lévy process）](Levy-process.md)，若 $\nu(\mathbb R^d\setminus\{0\})<\infty$，称跳跃为有限活动（finite activity）；此时每个有限时间区间内跳跃数几乎必然有限。若该总质量为无穷，则称为无限活动（infinite activity），此时几乎必然在任意正长度时间区间内有无穷多次跳跃。[^1]

事实上，在 $(a,b]$ 上，跳幅满足 $|z|\ge1/n$ 的计数服从参数为 $(b-a)\nu(\{|z|\ge1/n\})$ 的 Poisson 分布。若 $\nu$ 的总质量无限，则对每个固定的 $K$，该计数不超过 $K$ 的概率趋于零。再对所有有理端点的区间取可数交，结论对全部正长度区间同时成立。

## 有限变差的充要条件

三元组为 $(b,A,\nu)$ 的 Lévy 过程几乎必然在每个紧时间区间上具有有限总变差，当且仅当
$$
A=0,\qquad\int_{0<|z|<1}|z|\nu(dz)<\infty.
$$
取截断函数 $z\mathbf1_{\{|z|<1\}}$，用 $N$ 表示跳跃随机测度。此时可写成
$$
L_t=\gamma t+\int_{(0,t]\times\{z\ne0\}}zN(ds,dz),\qquad
\gamma=b-\int_{0<|z|<1}z\nu(dz).
$$
这里的总变差是所有有限分割 $0=t_0<\cdots<t_m=T$ 的 $\sum_{j=1}^m|L_{t_j}-L_{t_{j-1}}|$ 的上确界，标量定义见[有界变差函数（Functions of bounded variation）](Bounded-variation.md)。

> [!proof]- 证明
> 记 $J_T=\sum_{0<s\le T}|\Delta L_s|\mathbf1_{\{0<|\Delta L_s|<1\}}$。若条件成立，由[Poisson 随机测度（Poisson random measure）](Poisson-random-measure.md)的 Campbell 公式，$EJ_T=T\int_{0<|z|<1}|z|\,\nu(dz)<\infty$，故小跳绝对和几乎必然有限。由[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)将补偿并入漂移，得到以上表示。大跳只有有限项，漂移的变差是 $|\gamma|T$，所以路径具有有限变差。
>
> 反过来，取 $T>0$。若路径总变差有限，则跳跃绝对值之和至多为总变差。对任意有限组跳跃时刻，将各时刻及紧邻其左侧的点纳入分割并取左极限即可得到这一界。因此 $J_T<\infty$ 几乎必然。利用 Poisson 随机测度的 Laplace 泛函，
> $$
> 0<Ee^{-J_T}=\exp\left\{-T\int_{0<|z|<1}(1-e^{-|z|})\,\nu(dz)\right\}.
> $$
> 对 $0\le r\le1$ 有 $1-e^{-r}\ge(1-e^{-1})r$，故小跳的一阶绝对矩有限。现在扣除绝对收敛的跳跃和与漂移，余下的高斯过程也必须具有有限变差。若 $A\ne0$，则存在 $u$ 使 $u^TAu>0$，投影到 $u$ 上所得过程是非零倍的标准[Brownian 运动（Brownian motion）](Brownian-motion.md)，其路径在 $[0,T]$ 上几乎必然具有无穷变差，矛盾。[^1]

## 例：离散 Lévy 测度

取 $\nu_\beta=\sum_{j\ge1}2^{\beta j}\delta_{2^{-j}}$，其中 $0<\beta<2$，并令高斯部分为零。二阶和 $\sum_j2^{(\beta-2)j}$ 有限，总跳跃强度无穷。决定有限变差的是一阶和 $\sum_j2^{(\beta-1)j}$，它恰在 $\beta<1$ 时有限。两侧都有无穷多次小跳。

## 例：无限活动与有限变差

取零高斯部分和 $\gamma=0$，令 $c>0$、$0<\alpha<1$，$\nu(dz)=c1_{\{z>0\}}z^{-1-\alpha}dz$。它在零点附近总质量无穷，但 $\int_0^1z\nu(dz)=c/(1-\alpha)<\infty$。对应的[隶属子（Subordinator）](Subordinator.md)有无穷多次小跳而路径单调、有限变差。

若 $1\le\alpha<2$，小跳二阶积分仍有限而一阶积分发散，对应纯跳过程不能按有限变差小跳和处理。另一方面，有非零 高斯 部分的连续 Lévy 过程虽没有任何跳跃，路径仍非有限变差。

反之，若[复合 Poisson 过程（Compound Poisson process）](Compound-Poisson-process.md)的跳幅 $Z$ 满足 $E|Z|=\infty$ 且速率为正，给定 $N_t=1$ 即得 $E|L_t|=\infty$（$t>0$），但紧区间内只有有限次跳跃，故路径仍有有限变差。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 129–130 页，Theorem 2.4.25（有限变差），第 132 页，Theorem 2.5.2（整数阶矩），第 53 页，Example 1.3.18，第 347 页（finite activity、infinite activity）。必要性部分另用 Laplace 泛函推导。
