---
title: "Doob–Dynkin 引理（Doob–Dynkin lemma）"
aliases: ["Doob-Dynkin lemma", "因子分解引理"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Doob–Dynkin 引理给出 $\sigma(X)$-可测函数的表示。实值函数 $Y$ 关于 $\sigma(X)$ 可测，等价于 $Y$ 可以写成 $X$ 与一个 Borel 函数的复合。[^1][^2][^3]

## 定理

设 $X:\Omega\to\mathbb R^d$，$Y:\Omega\to\mathbb R$。则 $Y$ 对 $\sigma(X)$ 可测，当且仅当存在 Borel 函数 $g:\mathbb R^d\to\mathbb R$ 使 $Y=g\circ X$。

这里 $\sigma(X)=\{X^{-1}(B):B\in\mathcal B(\mathbb R^d)\}$ 是 $X$ 的[生成 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)，$\mathcal B(\mathbb R^d)$ 为 [Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)；$X^{-1}(B)$ 是原像，$(g\circ X)(\omega)=g(X(\omega))$ 为复合，记号见[可测函数（Measurable function）](Measurable-function.md)。

这里的等式对每个 $\omega\in\Omega$ 成立，$\sigma(X)$ 未经完备化。

> [!proof]- 指示函数、简单函数与逐点极限
> 若 $Y=g\circ X$ 且 $g$ Borel 可测，结论由[可测映射的复合（composition of measurable maps）](Measurable-function.md)直接得到。
>
> 反向，原像保持补集与可数并，所以 $\{X^{-1}(B):B\in\mathcal B(\mathbb R^d)\}$ 本身是 σ-代数，正好等于 $\sigma(X)$。若 $Y=1_A$、$A\in\sigma(X)$，可选 Borel 集 $B$ 使 $A=X^{-1}(B)$，于是 $Y=1_B\circ X$。这里 $1_A$ 是[指示函数（indicator function）](Measurable-function.md)。若 $Y=\sum_{j=1}^m a_j1_{A_j}$ 是简单函数，对每个 $A_j$ 选这样的 $B_j$，令 $g=\sum_ja_j1_{B_j}$，便有 $Y=g\circ X$；不要求各 $B_j$ 在 $X(\Omega)$ 外仍构成分割。
>
> 若 $Y\ge0$ 且有限，取非负简单函数 $Y_n\uparrow Y$，并按上一步写成 $Y_n=g_n\circ X$，其中每个 $g_n\ge0$ 为 Borel 函数。虽然 $g_n$ 在整个 $\mathbb R^d$ 上未必单调，但它在 $X(\Omega)$ 上逐点收敛于有限值。令
> $$
> D=\{z\in\mathbb R^d:(g_n(z))\text{ 收敛于有限实数}\}.
> $$
> 由实数的完备性，数列收敛于有限实数当且仅当它是 Cauchy 列。因此
> $$
> D=\bigcap_{r=1}^{\infty}\bigcup_{N=1}^{\infty}
> \bigcap_{m,n\ge N}\{|g_m-g_n|<1/r\},
> $$
> 故 $D$ 是 Borel 集。在 $D$ 上定义 $g(z)=\lim_ng_n(z)$，在 $D^c$ 上定义 $g(z)=0$。于是 $g$ 是有限值 Borel 函数，而 $X(\Omega)\subseteq D$，故 $g(X(\omega))=Y(\omega)$ 对所有 $\omega$ 成立。
> 一般实值 $Y$ 分解为 $Y^+-Y^-$，分别应用非负情形并取两个 Borel 函数之差。向量值版本对各个坐标进行同样的构造。

## 例：平方函数

令 $X(\omega)=\omega^2$，$\omega\in\mathbb R$。对于 $Y(\omega)=|\omega|$ 可取 $g(x)=\sqrt{\max(x,0)}$。若 $Y(\omega)=\omega$，则 $X(-1)=X(1)$ 而 $Y(-1)\ne Y(1)$。这就排除了所有可能的 $g$，无需逐个检查可测性。

## 条件期望的表示

在概率空间上，若 $Y$ 可积，$\mathbb E[Y\mid X]$ 是[条件期望（Conditional expectation）](Conditional-expectation.md) $\mathbb E[Y\mid\sigma(X)]$ 的简写。取一个 $\sigma(X)$-可测[版本（Version）](Almost-everywhere.md)后，可表示为 $g(X)$。

若只知道 $Y$ 对 $\sigma(X)$ 关于 $P$ 的完备化可测，可先取一个与 $Y$ [几乎必然相等（equal almost surely）](Almost-everywhere.md)的 $\sigma(X)$-可测函数 $Y_0$，再用引理写成 $Y_0=g(X)$。因此 $Y=g(X)$ 几乎必然成立。

若 $X$ 仅取两个值 $a,b$，则任意 $\sigma(X)$-可测实函数在原像 $\{X=a\}$ 和 $\{X=b\}$ 上分别为常数。对可积的 $Y$，若 $P(X=a)>0$，则 $\mathbb E[Y\mid X]$ 在 $\{X=a\}$ 上可取常数 $\mathbb E[Y\mathbf1_{\{X=a\}}]/P(X=a)$，在 $\{X=b\}$ 上同理。若某一事件概率为零，则可以在该事件上任选一个有限常数。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

[概率论](../概率论导航.md)

## 参考文献

[^1]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，§A.2.3，Lemma A.2.3 (Doob–Dynkin)，第 187–188 页。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日。§1.3，Exercises 1.3.8–1.3.9，第 18 页，实值情形。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，Lemma 1.13（functional representation, Doob），第 7 页。该版本允许 $Y$ 的取值空间为 Borel 空间。
