---
title: "留出 ε 的余地（Create an epsilon of room）"
aliases:
  - "留出 ε 的余地"
  - "Create an epsilon of room"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在原问题中引入一个正参数，先对扰动后的对象作估计，再让参数趋于零。这个办法有效的关键是说明误差为什么消失，以及哪些界可以与参数无关。[^1]

## 稠密子类上的收敛

设 $T_n:X\to Y$ 是赋范空间间的线性算子，$\sup_n\|T_n\|\le M$。若 $T_ng\to0$ 对稠密子集中的每个 $g$ 成立，则所有 $f\in X$ 都有 $T_nf\to0$。

> [!proof]- 证明
> 先固定 $\varepsilon>0$，选择 $\|f-g\|<\varepsilon$，则
> $$
> \limsup_n\|T_nf\|\le M\varepsilon+\limsup_n\|T_ng\|=M\varepsilon .
> $$
> 这一步中的 $g$ 可以依赖 $\varepsilon$，但固定后不再随 $n$ 改变。最后令 $\varepsilon\downarrow0$。

## 两种用途

在[Riemann–Lebesgue 引理（Riemann–Lebesgue lemma）](Riemann-Lebesgue-lemma.md)中，先用光滑函数逼近可积函数，再以 $L^1$ 误差一致控制所有频率。在[调和函数的最大值原理（Maximum principle for harmonic functions）](Maximum-principle.md)中，扰动的作用是把非严格的微分不等式变成严格不等式。两个论证都要在最后一步去掉扰动。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.7，第 363–369 页，本节开头的极限论证和 Examples 2.7.1、2.7.4。标题为原书方法名的翻译。
