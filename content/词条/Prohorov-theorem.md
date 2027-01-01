---
title: "Prohorov 定理（Prohorov theorem）"
aliases: ["Prohorov 定理", "Prohorov theorem"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Prohorov 定理（Prohorov’s theorem，也拼作 Prokhorov’s theorem）把概率测度的紧性与弱收敛子列的存在联系起来。先给出实直线上的证明，再说明完备可分度量空间上的结论。[^1][^2][^3]

## 实直线上的定理

实轴上的概率测度族 $\mathcal P$ [紧（Tight）](Tightness.md)，当且仅当从 $\mathcal P$ 中选出的任意序列都有弱收敛到一个概率测度的子列。极限测度可以不属于原族。

> [!proof]- 证明
> 先假设紧。[^2]对分布函数 $F_n$，在可数稠密的有理数集上逐点抽取对角子列，使每个 $r\in\mathbb Q$ 都有 $F_{n_k}(r)\to G(r)$。$G$ 在有理数上非降，定义
> $$
> F(x)=\inf_{r\in\mathbb Q,\,r>x}G(r).
> $$
> 则 $F$ 非降右连续；而 $\sup_{r\in\mathbb Q,r<x}G(r)=F(x-)$。对有理数 $r<x<s$，用 $F_{n_k}(r)\le F_{n_k}(x)\le F_{n_k}(s)$ 夹逼，在 $F(x-)=F(x)$ 的点得到 $F_{n_k}(x)\to F(x)$。这一步使用了 Helly 选择定理（Helly’s selection theorem）的对角线方法。[^2]
>
> 任取 $\varepsilon>0$，紧性给出 $R$ 使全部 $\mu_n([-R,R])\ge1-\varepsilon$，于是 $r<-R$ 时 $G(r)\le\varepsilon$，$r>R$ 时 $G(r)\ge1-\varepsilon$。令 $\varepsilon\downarrow0$ 即得 $F(-\infty)=0$、$F(+\infty)=1$。故 $F$ 是概率分布函数，由分布函数在连续点处的收敛得到子列弱收敛。
>
> 反之，若族不紧，则存在 $\varepsilon>0$ 和 $\mu_n\in\mathcal P$，使 $\mu_n([-n,n]^c)>\varepsilon$。任何弱收敛子列都应为紧序列；对该子列选择固定紧区间容纳质量大于 $1-\varepsilon$，会与 $n\to\infty$ 时的上述尾部下界矛盾。

## 例：两个不同的子列极限

令 $\mu_n$ 在 $[0,1]$ 上具有密度 $1+(-1)^n(2x-1)$。公共紧支集直接给出紧性。偶数子列的密度恒为 $2x$，奇数子列恒为 $2(1-x)$。在 $[0,1]$ 上取 $f(x)=x$，将其在两侧分别常值延拓为 $0,1$。这个有界连续函数的积分分别为 $2/3$ 和 $1/3$，因此不能从紧性单独推出整列收敛。

## 子列极限的唯一性与全列收敛

证明 $\mu_n\Rightarrow\mu$ 常分两步：先证明紧性，确保每个子列可继续抽取弱收敛子列；再证明任一可能极限都是同一个 $\mu$。若全列不收敛，就存在某个有界连续测试函数及一个子列，其积分始终离目标积分至少固定正数，和第二步矛盾。[^4]

## 完备可分度量空间上的结论

设 $S$ 为完备可分度量空间。$S$ 上的 Borel 概率测度列 $(\mu_n)$ 紧，当且仅当其每一个子列都含有弱收敛到某个 Borel 概率测度的子列。[^3] 前面的分布函数证明使用了实直线的次序结构。一般空间的证明见 Kallenberg 的 Theorem 14.3。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，[*275A, Notes 4: The central limit theorem*](https://terrytao.wordpress.com/2015/11/02/275a-notes-4-the-central-limit-theorem/)，2015，Theorem 11（Prokhorov’s theorem，实值序列的充分性）。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，Theorems 3.2.12–3.2.14，第 121–123 页（Helly’s selection theorem 和紧性）。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，Theorem 14.3（tightness and relative compactness, Prohorov），第 257 页。

[^4]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），第 56 页，Proposition 1.17(i)–(ii)。
