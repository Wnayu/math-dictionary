---
title: "次协调子（Subordinator）"
aliases: ["次协调子", "Subordinator", "递增Lévy过程", "Laplace指数", "Laplace exponent"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



次协调子是样本路径非降的一维 Lévy 过程，可用作随机时钟。这里采用不带杀死、从零出发的版本。

## 定义及等价定义

次协调子 $S$ 是几乎所有路径非降的实值[Lévy 过程（Lévy process）](Levy-process.md)。等价地，其 Laplace 变换具有
$$
Ee^{-qS_t}=e^{-t\Phi(q)},\qquad
\Phi(q)=dq+\int_{(0,\infty)}(1-e^{-qz})\nu(dz),\quad q\ge0,
$$
其中 $d\ge0$，$\nu$ 集中在正半轴，且 $\int_0^\infty(1\wedge z)\nu(dz)<\infty$。$\Phi$ 称 Laplace 指数；这里用负号，与[特征指数（Characteristic exponent）](Levy-Khintchine-formula.md)的约定不同。[^1]

## 带固定跳幅的时钟

取 $S_t=ct+aN_t$，其中 $c\ge0$、$a>0$，$N_t$ 为速率 $\lambda$ 的泊松过程。直接计算 $\mathbb E e^{-qS_t}=\exp\{-t[cq+\lambda(1-e^{-aq})]\}$，$q\ge0$。拉普拉斯指数中的线性部分对应匀速增长，余项来自大小为 $a$ 的跳跃。

## 漂移与单调性

它没有高斯部分，且 $S_t=dt+\int_{(0,t]\times(0,\infty)}zN(ds,dz)$，该跳跃和在紧区间绝对收敛。$d$ 是去掉小跳补偿后的漂移；在本库标准截断三元组中，$b=d+\int_0^1z\nu(dz)$。

> [!proof]- 从参数构造递增过程
> 因为 $d$ 与所有跳幅非负，有限截断过程逐路径非降。小跳总和的期望为 $T\int_0^1z\nu(dz)<\infty$，大跳次数有限，故截断和收敛为非降有限值过程。独立平稳增量由 Poisson 随机测度给出；Laplace 泛函直接得到上述 $\Phi$。从单调 Lévy 过程反推参数条件的必要性使用[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)，完整论证见来源。

## 例

速率 $\lambda$ 的 Poisson 过程有 $\Phi(q)=\lambda(1-e^{-q})$。对 $0<\alpha<1$，标准 $\alpha$-稳定次协调子由 $\Phi(q)=q^\alpha$ 指定，其 Lévy 测度为
$$
\nu(dz)=\frac{\alpha}{\Gamma(1-\alpha)}1_{\{z>0\}}z^{-1-\alpha}dz.
$$
其中 $\Gamma(a)=\int_0^\infty x^{a-1}e^{-x}dx$，$a>0$。该常数来自换元和分部积分：$\int_0^\infty(1-e^{-qz})z^{-1-\alpha}dz=q^\alpha\Gamma(1-\alpha)/\alpha$。

Gamma 次协调子可取 $\nu(dz)=c1_{\{z>0\}}e^{-\beta z}dz/z$，$c,\beta>0$，此时 $\Phi(q)=c\log(1+q/\beta)$。先对 $q$ 求导得到 $c/(\beta+q)$，再用 $\Phi(0)=0$ 积分即可核对。

## 随机时间变换

若 $L$ 与 $S$ 独立，过程 $Y_t=L_{S_t}$ 仍为 Lévy 过程。条件于时钟增量，可将 $L$ 的特征指数复合为
$$
\psi_Y(u)=d\psi_L(u)+\int_0^\infty(e^{s\psi_L(u)}-1)\nu_S(ds).
$$
独立性确保给定时间区间后还能使用 $L$ 的独立增量；任意依赖于 $L$ 的随机时钟不自动满足这一结论。此构造称 subordination（次协调），不是一般停时抽样的同义词。

> [!proof]- 独立随机时间变换的证明
> 取 $0=t_0<\cdots<t_m$，令 $\Delta S_j=S_{t_j}-S_{t_{j-1}}\ge0$。先条件于这些时钟时刻。由 $L$ 与整个 $S$ 独立，以及 $L$ 在不交确定时间区间上的独立平稳增量，
> $$
> E\!\left[\exp\!\left(i\sum_{j=1}^m u_j^T(Y_{t_j}-Y_{t_{j-1}})\right)\middle|S_{t_0},\ldots,S_{t_m}\right]
> =\prod_{j=1}^m e^{\Delta S_j\psi_L(u_j)}.
> $$
> 再由 $S$ 的独立平稳增量，取期望后得到
> $$
> \prod_{j=1}^m E e^{S_{t_j-t_{j-1}}\psi_L(u_j)}.
> $$
> 这证明 $Y$ 的增量相互独立，且每个增量的分布只依赖时间长度。$Y_0=0$ 则直接由定义成立。
>
> 随机连续性也需单独核实。对 $a,\delta>0$，由独立性，
> $$
> \begin{aligned}
> P(|Y_h|>a)
> &=\int_{[0,\infty)}P(|L_s|>a)\,P(S_h\in ds)\\
> &\le\sup_{0\le s<\delta}P(|L_s|>a)+P(S_h\ge\delta).
> \end{aligned}
> $$
> 先用 $L$ 在零点的随机连续性把第一项取小，再用 $S_h\to0$ 依概率把第二项取小，得到 $Y_h\to0$ 依概率；平稳增量给出所有时刻的随机连续性。$S$ 的非降右连续路径与 $L$ 的右连续路径保证复合路径右连续。对左极限，若 $S_s$ 在 $s\uparrow t$ 时最终恒定，则用该恒定值处的 $L$；否则 $S_s\uparrow S_{t-}$ 且从左侧趋近，用 $L$ 的左极限。因此 $Y$ 具有 càdlàg 路径。
>
> 最后，$Ee^{iu^TY_t}=Ee^{S_t\psi_L(u)}$。将 $S$ 的 Laplace 公式用于 $q=-\psi_L(u)$（$\operatorname{Re}q\ge0$），得到 $Ee^{iu^TY_t}=e^{-t\Phi(-\psi_L(u))}$。复参数公式可由右半平面内的解析延拓及边界上的支配收敛得到：对固定的 $\operatorname{Re}q\ge0$，小跳处 $|1-e^{-qz}|\le|q|z$，大跳处 $|1-e^{-qz}|\le2$，故 Lévy 积分收敛。于是
> $$
> -\Phi(-\psi_L(u))=d\psi_L(u)+\int_0^\infty(e^{s\psi_L(u)}-1)\nu_S(ds),
> $$
> 即所述特征指数。[^2]

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第2版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，式 (1.24)、(1.27)；Theorem 1.3.15、Examples 1.3.18、1.3.22、Proposition 1.3.27。

[^2]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，Theorem 1.2.25、Proposition 1.2.27。
