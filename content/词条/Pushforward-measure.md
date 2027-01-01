---
title: "推前测度（Pushforward measure）"
aliases:
  - "推前测度"
  - "Pushforward measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



测度 $\mu$ 在可测映射 $T:X\to Y$ 下的推前测度（push-forward measure）对每个可测集 $B\subseteq Y$ 赋值 $\mu(T^{-1}(B))$。[^2] 随机变量的[分布（law）](Law-of-a-random-variable.md)正是样本空间中的概率测度在该随机变量下的推前测度。[^3]

## 定义

设 $T:(X,\mathcal A)\to(Y,\mathcal B)$ 可测，$\mu$ 是 $X$ 上的测度。定义
$$
T_*\mu(B)=\mu(T^{-1}(B)),\qquad B\in\mathcal B.
$$
这里 $T^{-1}(B)=\{x\in X:T(x)\in B\}$ 是集合的[逆像（preimage）](Measurable-function.md)。逆像保持空集、可数并和不交性，所以 $T_*\mu$ 是 $(Y,\mathcal B)$ 上的测度。[^1][^2]

Tao 记作 $T_*\mu$。概率论中常写 $\mu\circ T^{-1}$，最优传输中还常写 $T_\#\mu$。这三种写法都不要求 $T$ 有逆映射。[^2][^3][^4]

## 例：平方映射下的离散分布

把实线上的测度 $\mu=\tfrac14\delta_{-2}+\tfrac12\delta_0+\tfrac14\delta_2$ 沿 $T(x)=x^2$ 推前。因为 $T^{-1}(\{4\})=\{-2,2\}$，两点的质量相加，得到 $T_*\mu=\tfrac12\delta_0+\tfrac12\delta_4$。定义只用原像，所以无需假设 $T$ 单射。

## 关于推前测度的积分

按 Tao 定理 1.1.20 中的换元公式（change of variables formula），若 $h:Y\to[0,\infty]$ 可测，则[^1][^2]
$$
\int_Y h\,d(T_*\mu)=\int_X h\circ T\,d\mu.
$$
其中 $(h\circ T)(x)=h(T(x))$。对实值或复值可测 $h$，用 [Lp 空间（Lp space）](Lp-space.md)的记号，$h\in L^1(T_*\mu)$ 当且仅当 $h\circ T\in L^1(\mu)$，此时同一等式成立。

**注**：对 $T$ 只要求可测。概率空间上令 $\mu=P$，就得到 Durrett 定理 1.6.9 的公式 $E[h(T)]=\int_Y h\,d(P\circ T^{-1})$。[^3]

> [!proof]- 证明
> 对 $h=\mathbf1_B$，有 $\mathbf1_B\circ T=\mathbf1_{T^{-1}(B)}$，故等式即定义。由线性性得非负简单函数情形，再用[单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)得非负情形。应用于 $|h|$ 可知两边同时绝对可积或同时不绝对可积。在可积情形分别对实部、虚部的正负部分应用公式即可。

## Dirac 测度与均匀分布

对[Dirac 测度（Dirac measure）](Dirac-measure.md)，$T_*\delta_a=\delta_{T(a)}$。[^2] 若 $U$ 在 $[0,1]$ 上服从均匀分布，则对 $0\le t\le1$，
$$
P(U^2\le t)=P(0\le U\le\sqrt t)=\sqrt t.
$$
所以 $U^2$ 的分布相对于 Lebesgue 测度的密度在 $0<t<1$ 上为 $1/(2\sqrt t)$，其余点可取零。

## 映射的复合与测度的有限性

若 $S:(Y,\mathcal B)\to(Z,\mathcal C)$ 也可测，则 $(S\circ T)_*\mu=S_*(T_*\mu)$，因为对 $C\in\mathcal C$ 有 $(S\circ T)^{-1}(C)=T^{-1}(S^{-1}(C))$。

推前保持总测度，即 $T_*\mu(Y)=\mu(X)$。因而有限测度的推前仍有限，概率测度的推前仍是概率测度。

但 $\sigma$-有限性未必保持。例如取 $T:\mathbb R\to\{a\}$ 为常映射。一维 Lebesgue 测度 $m$ 是 $\sigma$-有限的，而 $(T_*m)(\{a\})=\infty$，单点空间不能被可数个有限测度集覆盖。

若 $T$ 是欧氏开集之间的 $C^1$ 微分同胚，[积分换元公式（Change of variables formula）](Change-of-variables.md)还给出 $T_*m$ 关于目标区域上 Lebesgue 测度的密度 $|\det D(T^{-1})(y)|$。

## 相关词条

[可测函数（Measurable function）](Measurable-function.md) · [概率测度（Probability measure）](Probability-measure.md) · [Dirac测度（Dirac measure）](Dirac-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 7、16 页，Example 1.20 与 Theorem 1.30(8)。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1，第 7 页，Example 1.1.16 及第 10–11 页，Theorem 1.1.20 的 Change of variables formula。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 32 页，Theorem 1.6.9 和紧随其后的记号说明。

[^4]: Carnegie Mellon University，[Optimal Transport](https://www.cs.cmu.edu/~pradeepr/716/files_sp24/lect_notes/OptimalTransport.pdf#page=3)，§2.1，第 3 页，推前算子的记号。
