---
title: "Fatou 引理（Fatou’s lemma）"
aliases:
  - "Fatou 引理"
  - "Fatou’s lemma"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Fatou 引理（Fatou’s lemma）把非负可测函数列的逐点下极限的积分，与各项积分的下极限相比较。它不要求函数列逐点收敛。[^1][^2][^3][^4]

## 定理

在任意测度空间 $(X,\mathcal A,\mu)$ 上，$\liminf_n f_n$ 表示逐点下极限，即 $x\mapsto\sup_N\inf_{n\ge N}f_n(x)$，见[可测函数（Measurable function）](Measurable-function.md)。若 $f_n\ge0$ 可测，则
$$
\int\liminf_{n\to\infty}f_n\,d\mu
\le\liminf_{n\to\infty}\int f_n\,d\mu.
$$
若 $f_n\to f$ 几乎处处且 $f$ 可测，则 $\int f\,d\mu\le\liminf_n\int f_n\,d\mu$。[^4] 有可积下界时也可得到类似结论。

对于可以取负值的 $f_n$，若存在共同的可积下界 $h$，即对每个 $n$ 都有 $f_n\ge h$ 几乎处处，将非负情形用于 $f_n-h$ 再加回有限数 $\int h\,d\mu$，就得到同一不等式。这里先在各例外零集的并上将 $f_n-h$ 都改为零。

> [!proof]- 利用单调收敛定理的证明
> 以下函数的上下确界按点计算，$g_n\uparrow g$ 表示逐点单调递增至 $g$，见[单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)；省略 $d\mu$ 的积分仍关于 $\mu$。令 $g_n=\inf_{k\ge n}f_k$。则 $g_n\uparrow\liminf_n f_n$，且 $g_n\le f_k$ 对每个 $k\ge n$ 成立。由单调收敛定理，
> $$
> \int\liminf_n f_n=\lim_n\int g_n
> \le\lim_n\inf_{k\ge n}\int f_k
> =\liminf_n\int f_n.
> $$

## 例：指示函数交替出现时的严格不等式

在 $[0,1]$ 上取 Lebesgue 测度，令 $f_{2k}=\mathbf1_{[0,1/2)}$，$f_{2k-1}=\mathbf1_{[1/2,1]}$，$k\ge1$。在每一点，函数值在 $0$ 与 $1$ 之间交替，故 $\int\liminf_n f_n\,d\mu=0$。每个积分却都为 $1/2$。尽管所有函数都被可积常函数 $1$ 控制，序列仍不逐点收敛。

## 极限函数的 p 次方可积性

在配备 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)的 $(0,1)$ 上取 $f_n=n1_{(0,1/n)}$，其中 $1_A$ 是[指示函数（Indicator function）](Measurable-function.md)。则 $f_n\to0$ 逐点，但 $\int f_n=1$，所以不等式可严格。

若可测函数 $f_n,f$ 满足 $f_n\to f$ 几乎处处，且 $\sup_n\int|f_n|^p\le C$（$0<p<\infty$，$C<\infty$），则
$$
\int|f|^p\le C.
$$

将引理用于 $|f_n|^p$ 即得上式。它不能单独推出 $\int|f_n-f|^p\,d\mu\to0$。例如在 $(0,1)$ 上令 $u_n=n^{1/p}\mathbf1_{(0,1/n)}$，则 $u_n\to0$ 逐点成立，但 $\int|u_n|^p\,d\mu=1$。

**注**：若没有非负性或共同的可积下界，令 $f_n=-n\mathbf1_{(0,1/n)}$，则 $\int\liminf_n f_n\,d\mu=0$，但 $\liminf_n\int f_n\,d\mu=-1$。若另有几乎处处收敛及共同的可积绝对值上界，则可得[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)。

## 相关词条

[单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md) · [控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md) · [Lp空间（Lp space）](Lp-space.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 62 页，Theorem 7.8，非负版本的证明。

[^2]: 个人笔记，*Notes on Real Analysis*，第 16 页，Theorem 1.31(2)。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 11–12 页，Theorem 1.1.21（Fatou’s lemma）。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.2，第 52 页，Lemma 2.18 和 Corollary 2.19。
