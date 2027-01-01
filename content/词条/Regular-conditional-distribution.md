---
title: "正则条件分布（Regular conditional distribution）"
aliases: ["正则条件分布", "Regular conditional distribution", "正则条件概率", "Regular conditional probability", "分解", "Disintegration"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



给定子 σ-代数 $\mathcal G$，对每个可测集 $A$ 分别选取 $P(X\in A\mid\mathcal G)$ 的版本，例外零测集可能依赖于 $A$。正则条件分布（regular conditional distribution）要求这些版本共同构成一个概率核（probability kernel）。[^1][^3]

## 定义

设 $X:(\Omega,\mathcal F,P)\to(S,\mathcal S)$ 为随机元素，$\mathcal G\subseteq\mathcal F$。其正则条件分布是映射 $K:\Omega\times\mathcal S\to[0,1]$，满足以下条件。每个 $\omega$ 对应概率测度 $K(\omega,\cdot)$；对每个 $A\in\mathcal S$，$K(\cdot,A)$ 是 $\mathcal G$-可测，且
$$
\int_G K(\omega,A)P(d\omega)=P(G\cap\{X\in A\}),\qquad G\in\mathcal G.
$$
换言之，对每个固定的 $A$，$K(\cdot,A)$ 是 $\mathbb E[1_{\{X\in A\}}\mid\mathcal G]$ 的一个版本。核在第一个变量上可测，在第二个变量上是概率测度，参见[转移核（Transition kernel）](Transition-kernel.md)。若 $(S,\mathcal S)=(\Omega,\mathcal F)$ 且 $X$ 为恒等映射，则称 $K$ 为正则条件概率（regular conditional probability）。Durrett 只要求对几乎每个 $\omega$ 得到概率测度。若共同的例外集属于 $\mathcal G$ 且概率为零，可在其上指定一个固定的概率测度。[^1]

## 例：条件分布的两个版本

令 $X$ 在 $[0,1]$ 上服从均匀分布，$Y=X^2$。给定 $X=x$ 时，$Y$ 的条件分布可以取为 $K(x,\cdot)=\delta_{x^2}$，其中 $\delta_t$ 是在 $t$ 处的单位点质量。若只在 $x=1/2$ 处改成 $\delta_0$，新核仍然可测，且由于 $P(X=1/2)=0$，积分等式保持不变。

## 存在性与几乎处处唯一性

若 $(S,\mathcal S)$ 是非空的[标准 Borel 空间（Standard Borel space）](Standard-Borel-space.md)，则正则条件分布存在。若 $K,K^\prime$ 是两个版本，取生成 $\mathcal S$ 且包含 $S$ 的可数 π-系。在此系中每个集合上，两者的取值几乎必然相等。将相应的例外集取并，仍得零测集。在其补集上，测度唯一性定理给出 $K(\omega,\cdot)=K^\prime(\omega,\cdot)$。[^1][^2]

> [!proof]- 实值情形的构造
> 对每个 $q\in\mathbb Q$ 取 $G_q=E[1_{\{X\le q\}}\mid\mathcal G]$ 的一个版本。由单调性及有界收敛，除去一个 $\mathcal G$ 中的零测集后，$G_q$ 关于 $q$ 非降，$G_n\to1$，$G_{-n}\to0$，且对每个有理数 $q$，$G_{q+1/n}\downarrow G_q$。这里仅用了可数多个条件。
>
> 对这个零测集以外的 $\omega$，令 $F_\omega(x)=\inf_{q>x,\,q\in\mathbb Q}G_q(\omega)$。所得函数非降、右连续、在 $-\infty,+\infty$ 的极限分别为 $0,1$，故为唯一概率测度 $K(\omega,\cdot)$ 的分布函数。在例外集上取 $\delta_0$。对每个 $x$ 取有理数 $q_n\downarrow x$ 且 $q_n>x$，由有界收敛得 $K(\cdot,(-\infty,x])$ 满足条件概率的积分等式。
>
> 使 $\omega\mapsto K(\omega,A)$ 可测且上述积分等式成立的 $A$ 构成 λ-系。由 [π–λ 定理（Pi-lambda theorem）](Pi-lambda-theorem.md) 推广到所有 Borel 集。一般情形下，用可测同构将 $S$ 映到 $\mathbb R$ 的 Borel 子集 $B$。所得条件分布几乎必然给 $B$ 概率 $1$，在例外集上改取 $B$ 内的单位点质量，再经逆映射得到所求概率核。

## 给定随机变量的条件分布

设 $X,Y$ 分别取值于标准 Borel 空间 $(S,\mathcal S)$ 和可测空间 $(T,\mathcal T)$。可选从 $T$ 到 $S$ 的概率核 $K(y,A)$，使 $K(Y,A)=P(X\in A\mid\sigma(Y))$ 几乎必然成立。对 $A\in\mathcal S$ 和 $B\in\mathcal T$，联合分布满足[^2]
$$
P(X\in A,Y\in B)=\int_B K(y,A)P_Y(dy).
$$
这称为关于 $Y$ 的分解（disintegration）。$K(y,\cdot)$ 只在 $P_Y$-几乎处处意义下唯一；写 $P(X\in A\mid Y=y)$ 隐含这一版本选择。[^2]

回到以 $\mathcal G$ 为条件的核 $K(\omega,A)$。若 $g$ 是非负可测函数，或 $g$ 可测且 $g(X)$ 可积，则$\mathbb E[g(X)\mid\mathcal G]=\int g(x)K(\cdot,dx)$。从指示函数开始，经简单函数和单调收敛即得；有符号可积情形再分正负部。

## 例：由联合密度求条件分布

若实向量 $(X,Y)$ 有联合密度 $f(x,y)$，$f_Y(y)=\int f(x,y)dx$，则在 $0<f_Y(y)<\infty$ 处可取 $K(y,A)=\int_A f(x,y)dx/f_Y(y)$。其余点可选择固定概率测度，因为这些点构成 $P_Y$-零测集。这个选择仍然只确定了条件分布的一个版本。[^1]

**注**：对任意可测空间，正则条件分布不保证存在；单个事件的条件期望总存在，不能据此直接断言可以对所有事件同时选出概率测度版本。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.1.3，第 214–215 页（regular conditional distribution、regular conditional probability），Theorems 4.1.16–4.1.18 及 Example 4.1.6 的续例。书中称这里的标准 Borel 空间为 nice spaces。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，Theorems 5.3（conditional distribution）、5.4（disintegration），第 84–85 页。

[^3]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，第 191 页（probability kernel、regular conditional distribution）。
