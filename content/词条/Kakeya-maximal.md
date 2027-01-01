---
title: "Kakeya 极大函数猜想（Kakeya maximal function conjecture）"
aliases:
  - "Kakeya 极大函数猜想"
  - "Kakeya maximal function conjecture"
  - "Kakeya 管"
  - "Kakeya tube"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Kakeya 极大函数问题考察方向彼此分离的细长管能够在多大程度上重叠。原书既用重叠次数的范数表述，也用管内部分集合的并集大小表述。[^1]

## 重叠次数

设 $0<\delta<1$，在 $\mathbb R^n$ 中取长 $1$、横向尺度为 $\delta$ 的管 $T_1,\ldots,T_N$，方向两两相隔至少 $\delta$。对 $1<d\le n$，原书考察对每个 $\varepsilon>0$ 是否存在 $C_\varepsilon$ 使
$$
\left\|\sum_i\mathbf1_{T_i}\right\|_{d/(d-1)}
\le C_\varepsilon\delta^{1-n/d-\varepsilon}.
$$
左端的函数在每一点给出包含该点的管数。

## 并集下界

若 $N$ 与 $\delta^{1-n}$ 同阶，且每个 $E_i\subseteq T_i$ 满足 $|E_i|\ge\lambda|T_i|$，$0<\lambda<1$，则前面的估计蕴含
$$
\left|\bigcup_iE_i\right|\ge c_\varepsilon\lambda^d\delta^{n-d+\varepsilon}.
$$
> [!proof]- 推导
> 取 $E=\bigcup_iE_i$。在 $E$ 上积分重叠次数至少为 $\sum_i|E_i|\ge c\lambda$。由[Hölder 不等式（Hölder inequality）](Holder-inequality.md)，这又不超过 $|E|^{1/d}\|\sum_i\mathbf1_{T_i}\|_{d/(d-1)}$。将原估计中的误差指数取成 $\varepsilon/d$，整理即得。

## 本节证明的范围

Proposition 4.4.7 给出 $d\le(n+1)/2$ 的估计。这里保留书中的参数化表述，未将该范围当作一般 $d=n$ 的结论。局部化步骤见[两端条件（Two ends condition）](Two-ends.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.4，第 585–592 页，Conjectures 4.4.1–4.4.3 和 Proposition 4.4.7。以下区分原书的猜想表述及其所证范围。
