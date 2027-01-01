---
title: "Jordan 分解定理（Jordan decomposition theorem）"
aliases:
  - "Jordan 分解定理"
  - "Jordan decomposition theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Jordan 分解定理（Jordan decomposition theorem）断言，每个[有符号测度（Signed measure）](Signed-measure.md)都能唯一地表示为两个[互相奇异的非负测度（mutually singular positive measures）](Mutually-singular-measures.md)之差。虽然[Hahn 分解（Hahn decomposition）](Hahn-decomposition-theorem.md)中的集合可以改变，这两个测度却不随之改变。[^1][^2]

## 定理

每个有符号测度 $\nu$ 有唯一表示
$$
\nu=\nu^+-\nu^-,\qquad \nu^+\perp\nu^-,
$$
其中 $\nu^+,\nu^-$ 为非负测度，分别称为正变差与负变差（positive and negative variations），也称为正部与负部（positive and negative parts）。两者中至少一个有限。符号 $\nu^+\perp\nu^-$ 指存在互补的可测集 $P,N$，使 $\nu^+(N)=\nu^-(P)=0$。[^2][^4]

对任意 Hahn 分解 $X=P\sqcup N$，取 $P$ 为正集、$N$ 为负集。对每个可测 $E$ 都有
$$
\nu^+(E)=\nu(E\cap P),\qquad
\nu^-(E)=-\nu(E\cap N).
$$
因此不同的 Hahn 划分给出相同的 $\nu^+,\nu^-$。

> [!proof]- 证明
> 依照 Folland 定理 3.4 与笔记习题 1.43，从 Hahn 分解构造这两个测度。[^2][^3]
>
> 上述定义给出非负可数可加的集合函数，且分别[集中（concentrated）](Mutually-singular-measures.md)在 $P,N$ 上，因而互相奇异，差等于 $\nu$。若另有两个非负测度满足 $\nu=\alpha-\beta$ 且 $\alpha\perp\beta$，选可测划分 $X=P'\sqcup N'$ 使 $\beta(P')=\alpha(N')=0$。则 $(P',N')$ 也是 Hahn 划分。其与 $(P,N)$ 的差异为 $\nu$-零集，故
> $$
> \alpha(E)=\nu(E\cap P')=\nu(E\cap P)=\nu^+(E),
> $$
> 对 $\beta$ 同理。如果 $\nu^+(X)$ 和 $\nu^-(X)$ 都无限，则 $\nu$ 在 Hahn 两块上同时取正、负无穷，违反有符号测度定义。

## 例：两个有限离散测度之差

在两点离散空间 $\{a,b\}$ 上取 $\nu=(3\delta_a+2\delta_b)-(\delta_a+5\delta_b)$。在两边各减去共同的 $\delta_a+2\delta_b$ 后，得到 $\nu=2\delta_a-3\delta_b$，这两项分别集中在不同的点上。故 $\nu^+=2\delta_a$、$\nu^-=3\delta_b$。

## 正变差与负变差的公式及极小性

若 $\nu(E)=\int_E f\,d\mu$，且 $f$ 的正负部至少一个有有限积分，则 $P=\{f\ge0\}$、$N=\{f<0\}$ 给出 Hahn 分解。代入上述公式即得 $\nu^+=f^+\mu$、$\nu^-=f^-\mu$ 和 $|\nu|=|f|\mu$。这里 $f^+$、$f^-$ 是函数的[正部与负部（positive and negative parts）](Measurable-function.md)，而 $|\nu|$ 是[全变差测度（Total variation measure）](Total-variation-measure.md)。在上面的例子中 $|\nu|=2\delta_a+3\delta_b$。[^2]

**注**：若去掉互相奇异的要求，任意有限非负测度 $\lambda$ 都给出表示 $\nu=(\nu^++\lambda)-(\nu^-+\lambda)$。在 $\lambda\ne0$ 时，这两个非负测度不能互相奇异，否则 $\lambda$ 会在两个互补集上都为零。

对每个可测集 $E$，Folland 习题 7(a) 给出[^2]
$$
\nu^+(E)=\sup_{\substack{F\subseteq E\\F\in\mathcal A}}\nu(F),\qquad
\nu^-(E)=\sup_{\substack{F\subseteq E\\F\in\mathcal A}}(-\nu(F)).
$$
因此对任意表示 $\nu=\alpha-\beta$，只要 $\alpha,\beta$ 为非负测度且至少一个有限，均有 $\nu^+(E)\le\alpha(E)$、$\nu^-(E)\le\beta(E)$。[^1][^2]

> [!proof]- 证明
> 对可测 $F\subseteq E$，有 $\nu(F)=\nu(F\cap P)+\nu(F\cap N)\le\nu(F\cap P)\le\nu(E\cap P)$。当 $F=E\cap P$ 时等号成立。对 $-\nu$ 同理可证第二式。若 $\nu=\alpha-\beta$，则 $\nu(F)\le\alpha(F)\le\alpha(E)$ 且 $-\nu(F)\le\beta(F)\le\beta(E)$。分别取上确界即可。

## 相关词条

[Hahn分解（Hahn decomposition）](Hahn-decomposition-theorem.md) · [全变差测度（Total variation measure）](Total-variation-measure.md) · [互相奇异（mutually singular）](Mutually-singular-measures.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 107–108 页，Theorem 12.8 与 Exercise 12.4。习题 12.4 取两个有限非负测度。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.1，第 87–88 页，Theorem 3.4（The Jordan Decomposition Theorem）、Exercises 4、6、7(a)。

[^3]: 个人笔记，*Notes on Real Analysis*，§1.4，第 22 页，Exercise 1.43。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.2.1，第 19 页，Exercise 1.2.5（Jordan decomposition theorem）。
