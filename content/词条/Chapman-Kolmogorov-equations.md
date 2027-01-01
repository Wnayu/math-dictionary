---
title: "Chapman–Kolmogorov 方程（Chapman–Kolmogorov equations）"
aliases: ["Chapman–Kolmogorov 方程", "Chapman–Kolmogorov equations", "Chapman-Kolmogorov方程", "转移半群", "Transition semigroup"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Chapman–Kolmogorov 方程（Chapman–Kolmogorov equations）把两个相邻时间段的转移核复合为全时段的转移核。Durrett 的 Theorem 5.2.4 给出可数状态链的求和形式，一般积分形式见 Le Gall 和 Applebaum。[^1][^2][^3]

## 转移半群与 Chapman–Kolmogorov 方程

转移半群（transition semigroup） $(P_t)_{t\ge0}$ 是同一可测空间 $(E,\mathcal E)$ 上的[概率核（Probability kernel）](Transition-kernel.md)族，满足 $P_0(x,\cdot)=\delta_x$、$(t,x)\mapsto P_t(x,A)$ 对每个可测 $A$ 关于 $\mathcal B([0,\infty))\otimes\mathcal E$ 可测，且对所有 $s,t\ge0$、$x\in E$、$A\in\mathcal E$ 有
$$
P_{s+t}(x,A)=\int P_t(y,A)P_s(x,dy).
$$
相应算子写作 $P_tf(x)=\int f(y)P_t(x,dy)$，方程等价于 $P_{s+t}f=P_s(P_tf)$，对所有有界可测 $f$ 成立。一方面，取 $f=\mathbf1_A$ 即得核的等式。另一方面，由简单函数逼近和有界收敛可将核的等式推广到所有有界可测函数。[^2] 在同一时间齐次半群内 $P_sP_t=P_tP_s$，但任意两个转移核不必交换。

## 例：正态转移核的复合

设 $P_t(x,\cdot)=N(x,t)$，$t>0$，并取 $P_0(x,\cdot)=\delta_x$。先作时间为 $s$ 的一步，再作时间为 $t$ 的一步，相当于在 $x$ 上加两个独立中心高斯增量，方差分别为 $s,t$。它们的和有方差 $s+t$，所以复合核就是 $P_{s+t}$。

## 时间齐次 Markov 族的转移概率

设对每个 $x\in E$ 给定一个概率律 $P_x$，使坐标过程 $X$ 满足 $P_x(X_0=x)=1$。令 $P_t(x,A)=P_x(X_t\in A)$，假设这些映射是联合可测的转移核。再假设在每个 $P_x$ 下都有同一个条件概率公式 $P_x(X_{s+t}\in A\mid\mathcal F_s)=P_t(X_s,A)$ 几乎必然成立。这就足以推出 Chapman–Kolmogorov 方程，推导中无须预设半群关系。[Markov 过程（Markov process）](Markov-process.md)中给定半群的定义则已包含该关系。

> [!proof]- 证明
> 应用塔性质及 Markov 性，
> $$
> P_x(X_{s+t}\in A)
> =\mathbb E_x\bigl[P_x(X_{s+t}\in A\mid\mathcal F_s)\bigr]
> =\mathbb E_x[P_t(X_s,A)]
> =\int P_t(y,A)P_s(x,dy).
> $$
> 从指标函数推广到有界可测函数便得算子形式。

## 非齐次转移概率与离散时间链

时间非齐次时，$P_{s,t}$ 同时依赖起点时刻 $s$ 和终点时刻 $t$。方程为 $P_{r,t}(x,A)=\int_E P_{s,t}(y,A)\,P_{r,s}(x,dy)$，$r\le s\le t$。[^3] 对可数状态空间上的时间齐次 [Markov 链（Markov chain）](Markov-chain.md)，方程为[^1]
$$
p^{m+n}(x,z)=\sum_y p^m(x,y)p^n(y,z).
$$
**注**：若只给定某一个初始分布下的过程，条件分布的版本可能只在该时刻状态分布的几乎处处意义下确定。要断言方程对每个 $x$ 成立，须有一致选定的转移族或把半群关系纳入定义。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 276 页，Theorem 5.2.4（Chapman–Kolmogorov equation）。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 152 页，Definition 6.1（transition semigroup）及其后的算子等式。

[^3]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 146、149 页，Theorem 3.1.5 和式 (3.4)–(3.5)。
