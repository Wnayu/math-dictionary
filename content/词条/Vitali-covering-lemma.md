---
title: "Vitali 型覆盖引理（Vitali-type covering lemma）"
aliases:
  - "Vitali 型覆盖引理"
  - "Vitali-type covering lemma"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Terence Tao 在引理 1.6.22 中称下述有限开球族的结论为 Vitali 型覆盖引理（Vitali-type covering lemma）。Folland 在引理 3.15 的证明中使用同一选取方法，得到任意开球族的测度估计，并用它证明[Hardy–Littlewood 极大不等式（Hardy–Littlewood maximal inequality）](Maximal-inequality.md)。[^1][^2]

## 有限个开球的情形

给定 $\mathbb R^d$ 中有限族开球 $A_1,\ldots,A_N$，可选出两两不交的 $B_1,\ldots,B_k$，每个都来自原球族，使
$$
\bigcup_{j=1}^NA_j\subseteq\bigcup_{i=1}^k3B_i.
$$
设 $B(c,r)=\{x\in\mathbb R^d:|x-c|<r\}$，其中 $r>0$。对 $B=B(c_B,r_B)$ 及 $t>0$，记 $tB=B(c_B,tr_B)$。特别地，$3B$ 与 $B$ 同心，半径为 $3r_B$。[^2]

> [!proof]- 证明
> 先取最大半径的球作为 $B_1$，移除所有与它相交的球；在剩余球中继续取最大者，直到没有球剩余。所选球两两不交。每个未选球 $A$ 都与某个所选球 $B$ 相交，且半径满足 $r_A\leq r_B$。对 $x\in A$，用球心间距离小于 $r_A+r_B$ 得
> $$
> |x-c_B|<r_A+(r_A+r_B)\leq3r_B,
> $$
> 故 $A\subseteq3B$。

## 三倍半径与两倍半径

若 $B(x,r)$ 与 $B(y,R)$ 相交且 $r\le R$，则 $|x-y|<r+R\le2R$。所以原球族的每个球心都被 $\bigcup_i 2B_i$ 覆盖。若要覆盖整个 $B(x,r)$，则对其中的 $z$ 需再估计 $|z-x|<r$，得到 $|z-y|<2r+R\le3R$。[^2]

这个因子 $3$ 在有限族的包含关系中不能统一减小。实轴上取开区间 $(-1,1)$ 与 $(1-\eta,3-\eta)$，其中 $0<\eta<1$。两区间相交，故只能选一个。无论选哪一个，要使同心放大后的区间覆盖另一个，放大因子都须至少为 $3-\eta$。让 $\eta\downarrow0$ 即得结论。这并不决定极大不等式中的最优常数。

## 任意开球族的测度估计

设 $\mathcal C$ 是任意一族开球，$U=\bigcup_{B\in\mathcal C}B$。若 $0<c<m(U)$，则存在两两不交的 $B_1,\ldots,B_k\in\mathcal C$ 使
$$
\sum_{i=1}^km(B_i)>3^{-d}c.
$$
这里 $m$ 是 $d$ 维[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，允许 $m(U)=\infty$。[^1]

> [!proof]- 从有限版本推导
> 由 Lebesgue 测度的[内正则性（inner regularity）](Regularity-of-measures.md)，取紧集 $K\subseteq U$ 且 $m(K)>c$。由[紧性（compactness）](Topological-space.md)，有有限多个原族中的球覆盖 $K$。对该有限族应用上述引理，利用 $m(tB)=t^d m(B)$，得到
> $$
> c<m(K)\leq\sum_i m(3B_i)=3^d\sum_i m(B_i).
> $$

在[Hardy–Littlewood 极大不等式（Hardy–Littlewood maximal inequality）](Maximal-inequality.md)的证明中，所选球两两不交，故 $\sum_i\int_{B_i}|f|\,dm\le \int_{\mathbb R^d}|f|\,dm$。

## 细覆盖

对一族正半径的闭球 $\mathcal V$，若对每个 $x\in E$ 和每个 $\varepsilon>0$，都存在 $B\in\mathcal V$ 使 $x\in B$ 且 $\operatorname{diam} B<\varepsilon$，则称它为 $E$ 的细覆盖（fine cover）。这里 $\operatorname{diam} B=\sup_{x,y\in B}|x-y|$。上面两个关于开球的结论都不需要这一条件。[^3]

作为比较，设开集 $U$ 有限测度，$\delta>0$。可以在 $U$ 中选出至多可数个两两不交、直径不超过 $\delta$ 的闭球 $B_j$，使 $m(U\setminus\bigcup_jB_j)=0$。这里覆盖到零集为止时无须放大所选闭球。[^3]

> [!proof]- 由讲义推论 3 得出的证明
> 若 $U=\varnothing$，结论显然。否则，所有包含于 $U$ 且直径不超过 $\delta$ 的正半径闭球构成细覆盖。讲义推论 3 给出至多可数个不交闭球 $B_j$，对每个有限初段有
> $$
> U\setminus\bigcup_{j=1}^n B_j\subseteq\bigcup_{j>n}5B_j.
> $$
> 若选出的球只有有限个，去掉全部后右侧为空。若有无穷多个，则因 $\sum_jm(B_j)\le m(U)<\infty$，右侧的测度至多为 $5^d\sum_{j>n}m(B_j)\to0$。

## 相关词条

[Hardy–Littlewood 极大不等式（Hardy–Littlewood maximal inequality）](Maximal-inequality.md) · [测度的正则性（Regularity of measures）](Regularity-of-measures.md) · [Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.4，第 95–96 页，Lemma 3.15 及其在 Theorem 3.17 证明中的应用。

[^2]: Terence Tao，*An Introduction to Measure Theory*，[§1.6，第 148–151 页](https://terrytao.wordpress.com/wp-content/uploads/2012/12/gsm-126-tao5-measure-book.pdf#page=164)，Lemma 1.6.22（Vitali-type covering lemma）、式 (1.27)、Exercise 1.6.19。

[^3]: Institute for Advanced Study，Women and Mathematics 讲义，[§1，Lebesgue point, Vitali covering](https://www.ias.edu/sites/default/files/math/wam/ZZWAM-Monday.pdf#page=1)，fine cover 的定义、Corollary 3 及 Remark 4 后的习题。
