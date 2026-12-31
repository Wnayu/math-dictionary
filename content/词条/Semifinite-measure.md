---
title: "半有限测度（Semifinite measure）"
aliases: ["semifinite measure", "semi-finite measure", "半有限测度", "半有限部分", "Semifinite part"]
tags: [measure-theory]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



半有限测度（semifinite measure）的每个无限测度集都含有测度严格为正且有限的可测子集。Folland 还用测度有限的子集定义了任意测度的半有限部分（semifinite part）。[^1]

## 定义

测度 $\mu$ 半有限，指每个 $\mu(E)=\infty$ 的可测集 $E$ 都包含可测子集 $F$，使 $0<\mu(F)<\infty$。等价地，对每个可测 $E$，
$$
\mu(E)=\sup\{\mu(F):F\subseteq E,\ F\text{ 可测},\ \mu(F)<\infty\}.
$$
若 $E$ 的测度有限，右侧可取 $F=E$。若 $\mu(E)=\infty$，上式表明可以在 $E$ 中找到测度任意大但有限的可测子集。[^1]

> [!proof]- 上确界公式
> 对无限测度集 $E$，若右侧上确界 $s$ 有限，取有限测度子集 $F_n\subseteq E$ 使 $\mu(F_n)\to s$。有限并 $G_n=\bigcup_{k\le n}F_k$ 的测度仍不超过 $s$。由[测度的连续性（Continuity of measures）](Continuity-of-measures.md)，$G=\bigcup_nG_n$ 满足 $\mu(G)=s$。于是 $\mu(E\setminus G)=\infty$，由半有限性可在其中取 $H$ 使 $0<\mu(H)<\infty$。此时 $s<\mu(G\cup H)<\infty$，矛盾。反之，若上确界公式成立，则在 $\mu(E)=\infty$ 时必存在正的有限测度子集。

> [!proof]- σ-有限性蕴含半有限性
> 将全空间写成递增有限测度集合 $X_n$ 的并。若 $\mu(E)=\infty$，则 $\mu(E\cap X_n)\uparrow\infty$，所以某一项为有限正数。

## 测度的半有限部分

对任一测度 $\mu$ 定义
$$
\mu_0(E)=\sup\{\mu(F):F\subseteq E,\ F\text{ 可测},\ \mu(F)<\infty\}.
$$
这就是 $\mu$ 的半有限部分。$\mu_0$ 是半有限测度，且 $\mu=\mu_0$ 当且仅当 $\mu$ 半有限。[^1]

> [!proof]- 可数可加性与半有限性
> 若 $E=\bigsqcup_n E_n$，将任一测度有限的可测子集 $F\subseteq E$ 分解成 $F\cap E_n$，得 $\mu(F)\le\sum_n\mu_0(E_n)$。取上确界，得 $\mu_0(E)\le\sum_n\mu_0(E_n)$。反之，从前 $m$ 个 $E_n$ 中各取一个测度有限的可测子集 $F_n$。由于有限并的测度有限，$\mu_0(E)\ge\sum_{n\le m}\mu(F_n)$。分别取上确界再令 $m\to\infty$ 即得反向不等式。$\mu_0(\varnothing)=0$ 显然。若 $\mu_0(E)=\infty$，可取 $F\subset E$ 使 $0<\mu(F)<\infty$，此时 $\mu_0(F)=\mu(F)$。

例如在两点集 $\{a,b\}$ 的幂集上令 $\mu(\{a\})=1$、$\mu(\{b\})=\infty$。每个有限测度的子集都不含 $b$，故 $\mu_0=\delta_a$，而 $\mu_0(\{b\})=0\ne\mu(\{b\})$。

## 半有限测度与 σ-有限测度

不可数集合 $X$ 的[幂集（power set）](Set-algebra.md) $2^X$ 上，[计数测度（Counting measure）](Counting-measure.md)是半有限的：无限集包含任意多有限个点。但它不是 $\sigma$-有限的，因为可数个有限集的并仍然至多可数。

相反，单点空间上设非空集的测度为 $\infty$，这是测度，却不半有限。不能仅凭可数可加性排除这种测度。

每个[有限测度（Finite measure）](Finite-measure.md)自动半有限，因为不存在需要检验的无限测度集。

**注**：在 $[0,1]$ 上取计数测度与 Lebesgue 测度，考察对角线的指示函数，还可用来说明，半有限性不足以保证两种迭代积分相同，见[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.3，第 25 页，semifinite measure。第 27 页，Exercises 13–15，Exercise 15(a) 定义 semifinite part。
