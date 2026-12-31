---
title: "更新定理（Renewal theorem）"
aliases: ["更新定理", "Renewal theorem", "初等更新定理", "Elementary renewal theorem", "Blackwell更新定理", "关键更新定理", "Key renewal theorem", "直接Riemann可积"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



更新定理描述长时间内更新次数及更新测度的平均密度。下列计数 $N$ 与测度 $U$ 采用[更新过程（Renewal process）](Renewal-process.md)中的约定。[^1][^2]

## 大数律与初等更新定理

令等待时间严格正，$\mu=\mathbb E\xi_1\in(0,\infty]$，约定 $1/\infty=0$。则
$$
\frac{N(t)}t\longrightarrow\frac1\mu\quad\text{几乎必然},
\qquad \frac{\mathbb EN(t)}t\longrightarrow\frac1\mu.
$$

> [!proof]- 路径结论的证明
> 由 $S_{N(t)}\le t<S_{N(t)+1}$ 及 $N(t)\to\infty$，有
> $$
> \frac{S_{N(t)}}{N(t)}\le\frac t{N(t)}
> <\frac{S_{N(t)+1}}{N(t)+1}\frac{N(t)+1}{N(t)}.
> $$
> 若 $\mu<\infty$，强大数定律使两端趋于 $\mu$。若 $\mu=\infty$，对每个 $K$ 用截断变量 $\xi_k\wedge K$ 的强大数律，得到 $\liminf_nS_n/n\ge\mathbb E(\xi_1\wedge K)$；令 $K\uparrow\infty$ 得 $S_n/n\to\infty$，再由上述不等式得到计数速率为零。

期望收敛不能仅由几乎必然收敛推断，下面用跨越时刻与等待时间截断证明。

> [!proof]- 初等更新定理的证明
> 令 $\tau(t)=N(t)+1=\inf\{n\ge1:S_n>t\}$。它是关于 $\sigma(\xi_1,\ldots,\xi_n)$ 的停时，因为 $\{\tau(t)\le n\}=\{S_n>t\}$。先核对 $E\tau(t)<\infty$：选 $d>0$ 使 $p=P(\xi_1>d)>0$，再选整数 $m$ 使 $md>t$。任一组连续 $m$ 个等待时间都超过 $d$ 就已越过 $t$；独立分组因此给出
> $$P(\tau(t)>km)\le(1-p^m)^k,\qquad E\tau(t)\le m\sum_{k\ge0}(1-p^m)^k<\infty.$$
>
> 若 $\mu<\infty$，[Wald 恒等式（Wald identity）](Wald-identity.md)及 $S_{\tau(t)}>t$ 给出
> $$t\le ES_{\tau(t)}=\mu E\tau(t),\qquad \liminf_{t\to\infty}\frac{EN(t)}t\ge\frac1\mu.$$
> 为求上界，固定 $K>0$，令 $\xi_j^{(K)}=\xi_j\wedge K$，并以 $S_n^{(K)}$、$\tau_K(t)$ 表示相应部分和与首次跨越序号。由于等待时间缩短，$\tau_K(t)\ge\tau(t)$；同样的分组论证保证 $E\tau_K(t)<\infty$。记 $\mu_K=E(\xi_1\wedge K)>0$。每次增量至多 $K$，故
> $$\mu_K E\tau_K(t)=ES_{\tau_K(t)}^{(K)}\le t+K.$$
> 从而
> $$\limsup_{t\to\infty}\frac{EN(t)}t\le\limsup_{t\to\infty}\frac{E\tau_K(t)}t\le\frac1{\mu_K}.$$
> 单调收敛给出 $\mu_K\uparrow\mu$。若 $\mu<\infty$，与下界结合完成证明；若 $\mu=\infty$，仅用这个上界和非负性即得极限为零。这里的跨越序号与已完成更新次数相差 $1$。[^2]

## Blackwell 更新定理

若 $\mu<\infty$ 且等待时间分布非算术，即不存在 $h>0$ 使 $P(\xi_1\in h\mathbb Z)=1$，则对每个 $a>0$，
$$
U((t,t+a])\longrightarrow a/\mu.
$$
算术分布需使用相应格点版本；例如 $\xi_1\equiv1$ 时，长度小于 $1$ 的滑动区间所含更新点数振荡，不满足上述连续时间极限。非算术情形的完整证明采用耦合，见 Durrett Theorem 2.6.4。

## 格点为什么要单列

设每次等待时间恒为 $2$。虽然 $N(t)/t\to1/2$，区间 $(t,t+1]$ 中的更新数在偶整数 $t$ 时为零，在奇整数 $t$ 时为一。因此固定窗口的更新数没有沿全部实数 $t\to\infty$ 的极限。非格点条件在这里直接影响结论。

## 关键更新定理

若上述非算术及有限均值条件成立，$h:[0,\infty)\to[0,\infty)$ 直接 Riemann 可积（directly Riemann integrable），则
$$
\int_{[0,t]}h(t-s)\,U(ds)\longrightarrow\frac1\mu\int_0^\infty h(s)\,ds.
$$
这里直接 Riemann 可积指：令 $I_k^\delta=[k\delta,(k+1)\delta)$，上、下和
$$
S^\delta=\delta\sum_{k\ge0}\sup_{I_k^\delta}h,
\quad s^\delta=\delta\sum_{k\ge0}\inf_{I_k^\delta}h
$$
对充分小的 $\delta$ 有有限上和，且 $S^\delta-s^\delta\to0$。这比单纯 Lebesgue 可积强，控制了无穷远处分散尖峰。

> [!proof]- 证明思路
> 先对有限个区间的阶梯函数使用 Blackwell 定理逐项取极限。再用每个小区间的上、下确界构成夹逼；直接 Riemann 可积保证无穷尾项可以一致控制，最后令网格 $\delta\downarrow0$。无穷尾项所需的更新测度有界性及完整夹逼细节见 Durrett Theorem 2.6.12。

**注**：带符号 $h$ 可在正、负部都满足相应条件时分别处理。年龄、剩余寿命与更新奖励的极限都是这一理论的应用，条件应按具体奖励函数重新检查。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett, *Probability: Theory and Examples*, Version 5, January 11, 2019，Theorems 2.6.1、2.6.3–2.6.4、2.6.12；第 102 页。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，式 (4.2)、(4.4)–(4.5)。
