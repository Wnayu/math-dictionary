---
title: "全变差测度（Total variation measure）"
aliases:
  - "全变差测度"
  - "Total variation measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



全变差测度（total variation measure）$|\nu|$ 是满足 $|\nu(E)|\le|\nu|(E)$ 的最小非负测度，这里的不等式须对每个可测集 $E$ 成立。Bass 将数 $|\nu|(X)$ 称为全变差（total variation）。[^1][^2][^4]

## 定义及等价定义

设 $(X,\mathcal A)$ 是可测空间。若 $\nu$ 是[有符号测度（Signed measure）](Signed-measure.md)，其[Jordan 分解（Jordan decomposition）](Jordan-decomposition-theorem.md)为 $\nu^+-\nu^-$，则定义
$$
|\nu|=\nu^++\nu^-.
$$
若 $\nu$ 是[复测度（Complex measure）](Complex-measure.md)，可取有限正测度 $\mu$ 和 $f\in L^1(\mu;\mathbb C)$ 使 $d\nu=f\,d\mu$，并定义 $d|\nu|=|f|\,d\mu$。[^2] 对两类测度，以下分割公式都成立，因而此定义与表示的选取无关。
$$
|\nu|(E)=\sup\left\{\sum_{j=1}^{k}|\nu(E_j)|:
E=\bigsqcup_{j=1}^{k}E_j,\ E_j\in\mathcal A,\ k<\infty\right\}.
$$
这里 $\bigsqcup$ 表示不交并，$|\nu(E_j)|$ 是扩展实数的绝对值或复数的模。约定 $|\pm\infty|=\infty$。对有符号测度，上确界可以由两个集合组成的划分达到。对复测度，这一性质未必成立。[^1][^2][^4]

> [!proof]- 有符号情形的分割公式
> 设 $X=P\sqcup N$ 是 Hahn 分解。按笔记习题 1.44，对任意有限或可数可测划分 $E=\bigsqcup_jE_j$，有[^3]
> $$
> \sum_j|\nu(E_j)|\le\sum_j\bigl(\nu^+(E_j)+\nu^-(E_j)\bigr)=|\nu|(E).
> $$
> 反过来，取 $E=(E\cap P)\sqcup(E\cap N)$，允许其中一项为空，即得
> $$
> |\nu(E\cap P)|+|\nu(E\cap N)|=\nu^+(E)+\nu^-(E)=|\nu|(E).
> $$
> 所以有符号情形的上确界由这两个部分达到，允许等式两侧同为无穷。
>
> 因而无论取有限划分还是可数划分，最大值都等于 $|\nu|(E)$。若非负测度 $\lambda$ 满足 $|\nu(A)|\le\lambda(A)$ 对每个可测集 $A$ 成立，分别在 $E\cap P$ 和 $E\cap N$ 上应用它并相加，即得 $|\nu|(E)\le\lambda(E)$。

> [!proof]- 复测度的分割公式
> 第一个表示 $d\nu=f\,d\mu$ 可由 $\mu=|\operatorname{Re}\nu|+|\operatorname{Im}\nu|$ 及分别对实部、虚部使用[Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)得到。以下只用这个表示。[^2]
>
> 对每个可测划分由积分三角不等式得 $\sum_j|\nu(E_j)|\le\int_E|f|\,d\mu$，此式对可数划分同样成立。反过来，给定 $\varepsilon>0$，取复值简单函数 $s$，使 $\int|f-s|\,d\mu<\varepsilon$。按 $s$ 的不同取值将 $E$ 分成有限个可测集 $E_j$，则
> $$
> \begin{aligned}
> \sum_j|\nu(E_j)|
> &\ge\sum_j\left|\int_{E_j}s\,d\mu\right|-\int_E|f-s|\,d\mu\\
> &=\int_E|s|\,d\mu-\int_E|f-s|\,d\mu
> \ge\int_E|f|\,d\mu-2\varepsilon.
> \end{aligned}
> $$
> 令 $\varepsilon\downarrow0$，即得分割公式。它也证明了所得测度的极小性，因为任一逐集控制 $|\nu(E)|$ 的非负测度在 $E$ 上的值都不小于任一这样的分割和。

## 例：三个点上的复测度

在三点离散空间上设 $\nu=\delta_a+i\delta_b-\delta_c$，三点互异。只看整个集合 $E=\{a,b,c\}$，得到 $|\nu(E)|=1$。分别取三个单点时，绝对值之和为 $3$。任一分割的和都由三角不等式控制在 $3$ 以内，所以 $|\nu|(E)=3$。

## 例：复测度的上确界未必能取到

在 $[0,2\pi)$ 上令 $\nu(A)=\int_Ae^{it}\,dt$。则 $|\nu|([0,2\pi))=2\pi$，但任何有限或可数可测划分都满足 $\sum_j|\nu(E_j)|<2\pi$。

> [!proof]- 证明
> 若 $m(A)>0$，令 $z=\nu(A)$。若 $z=0$，则 $|z|<m(A)$。否则取实数 $\theta$ 使 $z=|z|e^{i\theta}$，便有
> $$
> |z|=\int_A\cos(t-\theta)\,dt<m(A),
> $$
> 因为 $\cos(t-\theta)=1$ 在所给半开区间至多对应一个点。每个可数划分至少有一块的 Lebesgue 测度为正，故总和严格小于 $2\pi$。
>
> 若把区间等分为 $k$ 份，则每个积分的模为 $2\sin(\pi/k)$，分割和 $2k\sin(\pi/k)$ 趋于 $2\pi$。

## 全变差的密度与积分不等式

对非负测度 $\mu$ 和 $f\in L^1(\mu;\mathbb C)$，若 $\nu(E)=\int_Ef\,d\mu$，则上面的证明给出
$$
d|\nu|=|f|\,d\mu.
$$
这里 $|f|$ 是函数逐点的模，$L^1(\mu;\mathbb C)$ 是复值可积函数空间；$L^1(|\nu|)$ 则以全变差为参考测度，具体约定见 [Lp 空间（Lp space）](Lp-space.md)。对任意 $g\in L^1(|\nu|)$，
$$
|\nu(E)|\leq|\nu|(E),\qquad
\left|\int g\,d\nu\right|\leq\int|g|\,d|\nu|.
$$
此外，若 $\nu,\lambda$ 都是复测度，或它们是都不取 $+\infty$ 或都不取 $-\infty$ 的有符号测度，则逐集有 $|\nu+\lambda|\le|\nu|+|\lambda|$。[^2]

> [!proof]- 证明
> 由 $d\nu=f\,d\mu$，$\left|\int g\,d\nu\right|=\left|\int gf\,d\mu\right|\le\int|g||f|\,d\mu=\int|g|\,d|\nu|$。对有符号测度可取 $\mu=|\nu|$、$f=\mathbf1_P-\mathbf1_N$ 进行同一计算，其中 $(P,N)$ 是 Hahn 分解。
>
> 对任意可测 $E$，$|(\nu+\lambda)(E)|\le|\nu(E)|+|\lambda(E)|\le(|\nu|+|\lambda|)(E)$。由全变差的极小性即得不等式。

## 全变差与测度值的绝对值

若 $\nu=\delta_a-\delta_b$ 是两个 [Dirac 测度（Dirac measures）](Dirac-measure.md)之差且 $a\ne b$，则 $|\nu|=\delta_a+\delta_b$，从而 $\nu(X)=0$，但 $|\nu|(X)=2$。因此 $E\mapsto|\nu(E)|$ 一般不是测度；全变差的竖线不能解释为对每个集合的测度简单取绝对值。

**注**：有符号测度的 $\nu$-零集由 $|\nu|(E)=0$ 刻画。复测度的全变差有限。允许取一种无穷值的有符号测度的全变差可以无限。

## 概率测度的全变差距离

对同一个可测空间上的概率测度 $P,Q$，记 $\nu=P-Q$。由于 $\nu(X)=0$，$\nu^+(X)=\nu^-(X)$。由正负变差的上确界公式得到[^5]
$$
\sup_{A\in\mathcal A}|P(A)-Q(A)|
=\tfrac12|P-Q|(X).
$$
Durrett 以左端为两个概率测度的全变差距离（total variation distance）。若 $P,Q$ 关于同一测度 $\mu$ 有密度 $p,q$，则左端为 $\frac12\int|p-q|\,d\mu$。

## 相关词条

[Jordan 分解（Jordan decomposition）](Jordan-decomposition-theorem.md) · [复测度的极分解（polar decomposition of a complex measure）](Polar-decomposition-of-measures.md) · [复测度（Complex measure）](Complex-measure.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 108–109 页，式 (12.1)、Exercises 12.1–12.3、12.5、12.7。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.1，第 87–88 页，Exercises 3、5、7(b)，§3.3，第 93–95 页，Theorem 3.12、Propositions 3.13–3.14、Exercise 21。

[^3]: 个人笔记，*Notes on Real Analysis*，§1.4，第 23 页，Exercise 1.44。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.2.1，第 19 页，Exercises 1.2.5–1.2.6。

[^5]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 117、168 页，概率测度的事件上确界约定。
