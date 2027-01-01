---
title: "单调收敛定理（Monotone convergence theorem）"
aliases:
  - "单调收敛定理"
  - "Monotone convergence theorem"
  - "Beppo Levi 定理"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



单调收敛定理（monotone convergence theorem，亦称 Beppo Levi 定理）允许将非负可测函数递增列的极限与积分交换。[^3][^4][^5] 每项积分与极限积分都允许为无穷大。

## 定理

在任意测度空间上，若 $f_n:X\to[0,\infty]$ 可测，且 $f_n\uparrow f$ 几乎处处，其中 $f$ 可测，则
$$
\int f\,d\mu=\lim_{n\to\infty}\int f_n\,d\mu.
$$
这里 $f_n\uparrow f$ 表示函数值单调增加到 $f$，记号约定见[可测函数（Measurable function）](Measurable-function.md)；“几乎处处”允许一个共同的可测零集作为例外。两边允许同时为 $+\infty$，无须有限测度或 σ-有限性。[^1][^2] Tao 先给出逐点递增的版本。Folland 推论 2.17 明确说明几乎处处递增也足够。[^3][^4]

> [!proof]- 由简单函数定义证明
> 在共同的可测例外零集上把 $f$ 和所有 $f_n$ 都改为零。此举不改变积分，且使 $f_n\uparrow f$ 在每一点成立。记 $L=\lim_n\int f_n\,d\mu$，由 $f_n\le f$ 得 $L\le\int f\,d\mu$。
>
> 取有限值非负简单函数 $s=\sum_{j=1}^m a_j\mathbf1_{A_j}\le f$，其中各 $a_j\ge0$，各 $A_j$ 两两不交。对 $0<c<1$，令 $E_n=\{f_n\ge cs\}$。若 $s(x)=0$ 则 $x\in E_n$ 对每个 $n$ 成立，若 $s(x)>0$ 则 $cs(x)<f(x)$，故最终 $x\in E_n$。由此 $E_n\uparrow X$。由[测度的从下连续性（continuity from below）](Continuity-of-measures.md)，
> $$
> L\ge c\lim_n\sum_{j=1}^m a_j\mu(A_j\cap E_n)=c\sum_{j=1}^m a_j\mu(A_j)=c\int s\,d\mu.
> $$
> 先令 $c\uparrow1$，再对所有 $s\le f$ 取上确界，得到 $L\ge\int f$。

## 例：极限函数的积分为无穷大

在 $(0,1]$ 上令 $f_n(x)=\min(n,1/x)$。在 $x=1/n$ 处分段，得到 $\int_0^1 f_n=1+\log n$。函数逐点递增到 $1/x$，各项积分有限，极限积分为无穷。单调收敛在扩展实数意义下仍然成立。

## 非负函数级数的逐项积分

对任意非负可测函数列 $g_n$，应用于部分和可得
$$
\int\sum_{n=1}^{\infty}g_n\,d\mu=\sum_{n=1}^{\infty}\int g_n\,d\mu.
$$
这是 Tao 定理 1.1.21 的非负级数部分（monotone convergence for series）。[^3] 当 $\mu$ 是 $\sigma$-有限测度时，也可在另一因子上取正整数集的计数测度，应用[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)。用部分和证明则对任意测度空间成立。

## 递增与递减序列的积分极限

在实轴的[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)下，$\mathbf1_{[-n,n]}\uparrow 1$，各项积分 $2n$ 趋于无穷大。若递减非负可测函数列 $f_n\downarrow f$，且某一项 $f_k$ 可积，则 $\int f_n\,d\mu\downarrow\int f\,d\mu$。

> [!proof]- 递减情形的证明
> 可在 $\{f_k=\infty\}$ 这个零集上把各项都改为零。对 $n\ge k$，有 $0\le f_k-f_n\uparrow f_k-f$。应用单调收敛定理，再从有限的 $\int f_k\,d\mu$ 中相减即可。

若无可积项，结论可能失败。例如 $\mathbf1_{[n,\infty)}\downarrow0$，但每一项的 Lebesgue 积分都是无穷大。

**注**：若递增函数可能取负值，可在存在可积下界时先减去该下界再应用定理。

## 相关词条

[简单函数逼近（approximation by simple functions）](Simple-function-approximation.md) · [Fatou引理（Fatou’s lemma）](Fatou-lemma.md) · [测度连续性（Continuity of measures）](Continuity-of-measures.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 57–58、60 页，Theorem 7.1、Proposition 7.6。

[^2]: 个人笔记，*Notes on Real Analysis*，第 16 页，Theorem 1.31(1)。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1.3，第 11 页，Theorem 1.1.21，Monotone convergence for sequences、Monotone convergence for series。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.2，第 50–51 页，Theorems 2.14–2.15、Corollary 2.17。

[^5]: Christopher Heil，[Lebesgue Measure and Integral，§B.7，Theorem B.53](https://heil.math.gatech.edu/6338/summer08/section2b.pdf#page=1)，Beppo Levi Theorem。
