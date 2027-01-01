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



更新定理（renewal theorem）研究更新计数及更新测度在时间趋于无穷时的极限。按[更新过程（Renewal process）](Renewal-process.md)的约定，$S_0=0$，$N(t)=\max\{n:S_n\le t\}$，$U(A)=\sum_{n\ge0}P(S_n\in A)$，所以 $U([0,t])=1+\mathbb E N(t)$。[^1][^2]

## 大数律与初等更新定理

令等待时间 $\xi_i$ 独立同分布且严格正，$\mu=\mathbb E\xi_1\in(0,\infty]$，约定 $1/\infty=0$。则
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

第二个极限称为初等更新定理（elementary renewal theorem）。[^2] 由 $U([0,t])=1+\mathbb E N(t)$，它等价于 Durrett 的 Theorem 2.6.3。证明期望收敛还需控制 $N(t)$，下面用首次越过时刻与等待时间的截断给出证明。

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

## Blackwell 更新定理与非算术分布

若 $\mu<\infty$ 且等待时间分布非算术（nonarithmetic），即不存在 $h>0$ 使 $P(\xi_1\in h\mathbb Z)=1$，则对每个 $a>0$，
$$
U((t,t+a])\longrightarrow a/\mu.
$$
Durrett 的 Blackwell 更新定理（Blackwell’s renewal theorem）对闭区间 $[t,t+a]$ 表述。[^1] 对每个 $b>0$，
$$
\begin{aligned}
0\le\limsup_{t\to\infty}U(\{t\})
&\le\lim_{t\to\infty}U([t,t+b])\\
&=b/\mu.
\end{aligned}
$$
令 $b\downarrow0$，即知半开区间的极限相同。这里给出有限均值情形，原书采用耦合证明。

## 反例：等待时间恒等于 2

设每次等待时间恒为 $2$。虽然 $N(t)/t\to1/2$，区间 $(t,t+1]$ 中的更新数在偶整数 $t$ 时为零，在奇整数 $t$ 时为一。因此 $U((t,t+1])$ 没有极限。若等待时间恒为 $1$，对 $0<a<1$ 也可由 $U((t,t+a])=\lfloor t+a\rfloor-\lfloor t\rfloor$ 看到同样的现象。

## 关键更新定理与直接 Riemann 可积性

Durrett 称下式为 the renewal theorem，Whitt 使用 key renewal theorem（关键更新定理）这一名称。[^1][^3] 若满足上述非算术及有限均值条件，且 Borel 函数 $h:[0,\infty)\to[0,\infty)$ 直接 Riemann 可积（directly Riemann integrable），则
$$
\int_{[0,t]}h(t-s)\,U(ds)\longrightarrow\frac1\mu\int_0^\infty h(s)\,ds.
$$
直接 Riemann 可积的含义如下。令 $I_k^\delta=[k\delta,(k+1)\delta)$，取上、下和
$$
S^\delta=\delta\sum_{k\ge0}\sup_{I_k^\delta}h,
\quad s^\delta=\delta\sum_{k\ge0}\inf_{I_k^\delta}h
$$
要求两者在 $\delta\downarrow0$ 时趋于同一有限值。由积分的上下界，该值必为 $\int_0^\infty h(s)\,ds$。例如 $h=\mathbf1_{\mathbb N}$ 的 Lebesgue 积分为零，但对每个 $\delta>0$ 都有无穷多个小区间包含整数，故上和无穷。

> [!proof]- 从 Blackwell 更新定理推出关键更新定理
> 先说明对任意 $\delta>0$ 和实数 $v$，将 $U$ 在负半轴延拓为零后，有 $U((v,v+\delta])\le U([0,\delta])<\infty$。若 $v<0$，由区间包含关系即得。若 $v\ge0$，在首次越过 $v$ 的更新时刻之后，更新间隔仍为独立同分布序列且独立于此前各项。这可按首次越过序号逐项条件化得到。从该次更新起计入它本身，剩余区间长度至多为 $\delta$，故期望更新数至多为 $U([0,\delta])$。有限性已在初等更新定理的分组估计中证明。
>
> 对 $h_\delta(s)=\sum_{k\ge0}a_k\mathbf1_{I_k^\delta}(s)$，其中 $a_k\ge0$ 且 $\sum_k a_k<\infty$，有
> $$
> \int_{[0,t]} h_\delta(t-s)\,U(ds)
> =\sum_{k\ge0}a_k\,U((t-(k+1)\delta,t-k\delta]).
> $$
> 对每个固定 $k$，更新测度因子趋于 $\delta/\mu$。由上述统一上界，支配收敛定理给出右端趋于 $\delta\sum_k a_k/\mu$。分别令 $a_k$ 等于 $h$ 在 $I_k^\delta$ 上的下确界、上确界，则原积分的下极限至少为 $s^\delta/\mu$，上极限至多为 $S^\delta/\mu$。令 $\delta\downarrow0$ 即得结论。[^1]

应用　对带符号的函数可在正、负部都直接 Riemann 可积时分别应用该定理。举例而言，在非算术、有限均值条件下，剩余寿命 $R(t)=S_{N(t)+1}-t$ 对 $x\ge0$ 满足 $P(R(t)>x)=\int_{[0,t]}P(\xi_1>t-s+x)\,U(ds)$。被积函数对应于 $h(u)=P(\xi_1>u+x)$，它非负、递减且可积，因而直接 Riemann 可积。故 $P(R(t)>x)\to\mu^{-1}\int_x^\infty P(\xi_1>v)\,dv$。[^1][^3]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§2.6，第 92–97、101–104 页，Theorems 2.6.1、2.6.3–2.6.4、2.6.12。直接 Riemann 可积的定义与证明见第 102 页，剩余寿命见第 103–104 页。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 90–92 页，式 (4.2)、(4.4)–(4.5) 及 Theorem 4.8（Elementary Renewal Theorem）。

[^3]: Ward Whitt，[The Excess, the Age and the Lifetime](https://www.columbia.edu/~ww2040/6711F13/lect1015.pdf#page=3)，IEOR 6711，2013，式 (5)–(6)（key renewal theorem）。
