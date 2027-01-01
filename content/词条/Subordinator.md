---
title: "隶属子（Subordinator）"
aliases: ["隶属子", "Subordinator", "非降 Lévy 过程", "Laplace 指数", "Laplace exponent"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



隶属子（subordinator）是样本路径非降的一维 Lévy 过程。中文译名沿用冯水的定义 2.3。该文取漂移为零，以下按 Applebaum 的约定允许非负漂移，过程从零出发，且在所有有限时刻取有限值。[^3][^1]

## 定义及等价定义

隶属子 $S$ 是几乎所有路径非降的实值[Lévy 过程（Lévy process）](Levy-process.md)。在实值、路径右连续且有左极限的 Lévy 过程中，这等价于对每个 $t\ge0$ 有如下 Laplace 变换
$$
Ee^{-qS_t}=e^{-t\Phi(q)},\qquad
\Phi(q)=dq+\int_{(0,\infty)}(1-e^{-qz})\nu(dz),\quad q\ge0,
$$
其中 $d\ge0$，$\nu$ 集中在正半轴，且 $\int_0^\infty(1\wedge z)\nu(dz)<\infty$。函数 $\Phi:[0,\infty)\to[0,\infty)$ 称 Laplace 指数（Laplace exponent）；这里用负号，与[特征指数（Characteristic exponent）](Levy-Khintchine-formula.md)的约定不同。[^1]

## 例：固定跳幅与线性漂移

取 $S_t=ct+aN_t$，其中 $c\ge0$、$a>0$，$N_t$ 为速率 $\lambda>0$ 的[Poisson 过程（Poisson process）](Poisson-process.md)。直接计算 $\mathbb E e^{-qS_t}=\exp\{-t[cq+\lambda(1-e^{-aq})]\}$，$q\ge0$。拉普拉斯指数中的线性部分对应匀速增长，余项来自大小为 $a$ 的跳跃。

## 漂移与非降路径

高斯部分为零。若 $N$ 是跳跃的[Poisson 随机测度（Poisson random measure）](Poisson-random-measure.md)，则 $S_t=dt+\int_{(0,t]\times(0,\infty)}z\,N(ds,dz)$，跳跃和在紧区间上绝对收敛。$d$ 是不补偿小跳时的漂移系数。若以 $z\mathbf1_{\{|z|<1\}}$ 截断，三元组中的漂移是 $b=d+\int_{(0,1)}z\,\nu(dz)$，不包含 $z=1$ 的原子。

> [!proof]- 证明
> 给定 $d\ge0$ 和满足条件的 $\nu$，上式中大跳在有限时间内只有有限项，小跳总和的期望为 $t\int_{(0,1)}z\,\nu(dz)<\infty$，故路径非降且有限。增量由互不相交时间区间上的计数给出，因而独立且平稳。由 Poisson 随机测度的 Laplace 泛函得到上式。Laplace 变换唯一性及增量的独立平稳性确定有限维分布，故满足该公式的 Lévy 过程在所有非负有理时刻几乎必然非降，再由右连续性推广至所有时刻。
>
> 若 $S$ 非降，它有有限变差，故由[Lévy 过程的路径变差（Path variation of Lévy processes）](Levy-path-variation.md)，高斯部分为零且小跳一阶绝对可积。没有负跳跃，故 $\nu((-\infty,0))=0$。由[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)去掉小跳补偿后，路径是 $dt$ 与跳跃和之和。非降函数确定的 Lebesgue–Stieltjes 测度扣去所有原子后仍为正测度，其余部分正是 $d$ 乘以 Lebesgue 测度，故 $d\ge0$。

## Poisson 过程、稳定隶属子与 Gamma 隶属子

速率 $\lambda$ 的 Poisson 过程有 $\Phi(q)=\lambda(1-e^{-q})$。对 $0<\alpha<1$，标准 $\alpha$-稳定隶属子由 $\Phi(q)=q^\alpha$ 指定，其 Lévy 测度为
$$
\nu(dz)=\frac{\alpha}{\Gamma(1-\alpha)}1_{\{z>0\}}z^{-1-\alpha}dz.
$$
其中 $\Gamma(a)=\int_0^\infty x^{a-1}e^{-x}dx$，$a>0$。当 $q>0$ 时，先令 $u=qz$，再分部积分，得 $\int_0^\infty(1-e^{-qz})z^{-1-\alpha}dz=q^\alpha\Gamma(1-\alpha)/\alpha$。

无漂移的 Gamma 隶属子可取 $\nu(dz)=c1_{\{z>0\}}e^{-\beta z}dz/z$，$c,\beta>0$，此时 $\Phi(q)=c\log(1+q/\beta)$。先对 $q$ 求导得到 $c/(\beta+q)$，再用 $\Phi(0)=0$ 积分即可核对。

## 独立隶属子给出的随机时间变换

若 $L$ 是与 $S$ 独立的 Lévy 过程，过程 $Y_t=L_{S_t}$ 仍为 Lévy 过程。条件于时钟增量，可将 $L$ 的特征指数复合为
$$
\psi_Y(u)=d\psi_L(u)+\int_0^\infty(e^{s\psi_L(u)}-1)\nu_S(ds).
$$
这里 $\nu_S$ 是 $S$ 的 Lévy 测度，$\psi_L,\psi_Y$ 均按 $Ee^{iu^TL_t}=e^{t\psi_L(u)}$ 的正号约定。Applebaum 称 $Y$ 为 subordinated process。独立性使给定各时间区间后仍能利用 $L$ 的独立增量，任意依赖于 $L$ 的随机时间变换未必有此性质。[^1]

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

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§1.3，第 51–55 页，Theorem 1.3.15，式 (1.23)–(1.24)，Examples 1.3.17–1.3.18、1.3.22。第 56–58 页，Theorem 1.3.25、Proposition 1.3.27。

[^2]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，第 39–40 页，Theorems 1.2.28–1.2.29、Proposition 1.2.30。

[^3]: 冯水，[《Dirichlet 过程及相关随机测度的渐近行为》](https://files.sciengine.com/pdfs/1674-7216/BDD0D89EC0D24EFA9CF81788E591E5EE.pdf#page=3)，《中国科学：数学》，2020，50(1)，47–58，定义 2.3、例 2.4–2.5（隶属子、Gamma 隶属子、稳定隶属子）。
