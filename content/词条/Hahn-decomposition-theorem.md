---
title: "Hahn 分解定理（Hahn decomposition theorem）"
aliases:
  - "Hahn 分解定理"
  - "Hahn decomposition theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Hahn 分解定理（Hahn decomposition theorem）说明，给定可测空间 $(X,\mathcal A)$ 上的[有符号测度（signed measure）](Signed-measure.md)，总可以将 $X$ 划分为一个正集和一个负集。该划分在有符号测度的零集意义下唯一。利用这个划分可以构造[Jordan 分解定理（Jordan decomposition theorem）](Jordan-decomposition-theorem.md)中的两个非负测度。[^1][^2][^4]

## 定理

若 $\nu$ 是 $(X,\mathcal A)$ 上的有符号测度，则存在互不相交的可测集 $P,N$，使
$$
X=P\sqcup N,
$$
其中 $\sqcup$ 表示不交并，$P$ 为 $\nu$ 的[正集（positive set）](Positive-and-negative-sets.md)，$N$ 为它的负集（negative set）。这样的划分称为 $\nu$ 的 Hahn 分解（Hahn decomposition）。若 $(P^\prime,N^\prime)$ 也是这样的划分，则
$$
P\triangle P'=N\triangle N'
$$
为 $\nu$-零集。这里 $\triangle$ 表示[对称差（symmetric difference）](Set-algebra.md)。对称差的每个可测子集的 $\nu$ 值均为零。[^1][^2]

**注**：本定理不要求 $\sigma$-有限性。把一个 $\nu$-零集中的可测部分从 $P$ 移到 $N$，或反向移动，都不影响 Hahn 分解的性质。

## 例：Hahn 分解的非唯一性

在 $[-1,1]$ 上取 $d\nu=x\,dx$，可选 $P=[0,1]$、$N=[-1,0)$。可将 $0$ 或 $(0,1]$ 内任一可数集从 $P$ 移到 $N$。但若把区间 $(a,b]\subset(0,1]$ 移入 $N$，其中 $0\le a<b$，则 $\nu((a,b])=(b^2-a^2)/2>0$，违反负集的定义。

## 具有密度的有符号测度的 Hahn 分解

设 $\nu(E)=\int_E f\,d\mu$，其中 $f$ 可测且 $\int f^+\,d\mu$、$\int f^-\,d\mu$ 至少一个有限。由[正集与负集（Positive and negative sets）](Positive-and-negative-sets.md)的定义，可取 $P=\{f\ge0\}$、$N=\{f<0\}$。集合 $\{f=0\}$ 的可测部分可以任意分配到两侧。

## 定理的证明

第一种证明只对正集取上确界。第二种证明对所有可测集取上确界，并假定它有限。[^2][^3][^4]

> [!proof]- 对正集的测度值取上确界
> 采用 Folland 定理 3.3、Tao 定理 1.2.2 和笔记定理 1.41 的方法。
>
> 必要时先用 $-\nu$ 代替 $\nu$，使 $\nu$ 不取 $+\infty$。对 $-\nu$ 得到划分后交换正负两部分即可。令
> $$
> a=\sup\{\nu(A):A\text{ 为正集}\}\in[0,\infty].
> $$
> 取满足 $\nu(P_n)\to a$ 的正集列 $(P_n)$，令 $P=\bigcup_nP_n$。由[正集（positive set）](Positive-and-negative-sets.md)对可数并的封闭性，$P$ 是正集，且 $\nu(P)\ge\nu(P_n)$。又 $\nu(P)$ 不能为 $+\infty$，故 $a<\infty$ 且 $\nu(P)=a$。这里的有限性来自这一个正集 $P$，没有预先假设全部可测集的测度有一致上界。
>
> 假设 $N=X\setminus P$ 不是负集，则有可测 $E_1\subseteq N$ 满足 $0<\nu(E_1)<\infty$。$E_1$ 的所有可测子集均有有限的 $\nu$ 值。否则某个子集的值是 $-\infty$，连同它在 $E_1$ 中的补集，便会使 $\nu(E_1)=-\infty$。
>
> 若 $E_j$ 不是正集，则删去其中一个 $\nu$ 值为负的可测子集可使测度值严格增大。令 $n_j$ 为满足下列条件的最小正整数 $n$，即存在可测 $B\subseteq E_j$ 使 $\nu(B)\ge\nu(E_j)+1/n$。选取达到 $1/n_j$ 这一增量的 $B$ 作为 $E_{j+1}$。若某步得到正集 $E_j$，则 $P\sqcup E_j$ 是正集且 $\nu(P\sqcup E_j)>a$，矛盾。
>
> 若过程不停，令 $E=\bigcap_jE_j$、$D_j=E_j\setminus E_{j+1}$。在不交划分 $E_1=E\sqcup\bigsqcup_jD_j$ 上，$\nu(E_1)$ 有限，故有符号测度的可数可加性保证 $\sum_j|\nu(D_j)|<\infty$。于是
> $$
> \nu(E_j)=\nu(E_1)-\sum_{i<j}\nu(D_i)\longrightarrow\nu(E),
> \qquad
> \sum_j\frac1{n_j}\le\sum_j|\nu(D_j)|<\infty.
> $$
> 特别地 $\nu(E)\ge\nu(E_1)>0$ 且 $n_j\to\infty$。若 $E$ 含负测度子集 $A$，则 $B=E\setminus A$ 满足 $\nu(B)>\nu(E)$。固定正整数 $k$ 使 $1/k<\nu(B)-\nu(E)$；由于 $\nu(E_j)\to\nu(E)$，充分大时 $B\subseteq E_j$ 且 $\nu(B)\ge\nu(E_j)+1/k$。这与 $n_j$ 的最小性及 $n_j\to\infty$ 矛盾。因此 $E$ 是正集，且 $\nu(P\sqcup E)>a$，仍是矛盾。故 $N$ 必为负集。
>
> 若 $(P',N')$ 是另一划分，则 $P\setminus P'=P\cap N'$ 的每个可测子集同时具有非负和非正测度，因而均为零；$P'\setminus P$ 同理。它们的不交并为 $P\triangle P'=N\triangle N'$，故该对称差为 $\nu$-零集。

> [!proof]- 正变差有限时用集合列的上极限构造
> 按 Tao 注 1.2.3 和笔记注 1.42，先假设 $M=\sup_{A\in\mathcal A}\nu(A)<\infty$。取 $E_n$ 使 $M-2^{-n}<\nu(E_n)\le M$。[^3][^4]
>
> 若 $A\subseteq E_n$ 可测，则 $\nu(A)=\nu(E_n)-\nu(E_n\setminus A)>-2^{-n}$。若 $B\subseteq E_n^c$ 可测，则 $\nu(B)\le M-\nu(E_n)<2^{-n}$。取
> $$
> U_N=\bigcup_{n=N}^{\infty}E_n,\qquad
> D_{n,N}=E_n\setminus\bigcup_{j=N}^{n-1}E_j\quad(n>N).
> $$
> 注意并集的下标为 $j$。初始集合 $E_N$ 应单独保留。因 $D_{n,N}\subseteq E_n\setminus E_{n-1}$，有
> $$
> -2^{-n}<\nu(D_{n,N})<2^{1-n}.
> $$
> 这些增量的绝对值之和有限。把 $U_N$ 写成 $E_N$ 与增量集合的不交并，得
> $$
> M-2^{1-N}<\nu(E_N)+\sum_{n>N}\nu(D_{n,N})=\nu(U_N)\le M.
> $$
> 取 $P=\bigcap_N U_N=\limsup_n E_n$。由 $\nu(U_1)$ 有限和[有符号测度的从上连续性（continuity from above for signed measures）](Signed-measure.md)，得 $\nu(P)=M$。对于可测 $A\subseteq P$，$\nu(A)=M-\nu(P\setminus A)\ge0$。对于可测 $B\subseteq X\setminus P$，$M+\nu(B)=\nu(P\cup B)\le M$，故 $\nu(B)\le0$。

**注**：第二种论证在选取 $E_n$ 之前已经用到 $M<\infty$。第一种论证完成后，若 $\nu$ 不取 $+\infty$，则对任意可测 $A$，$\nu(A)\le\nu(A\cap P)\le\nu(P)<\infty$，所以 $M=\nu(P)$ 确实有限。

## 相关词条

[正集与负集（Positive and negative sets）](Positive-and-negative-sets.md) · [Jordan分解（Jordan decomposition）](Jordan-decomposition-theorem.md) · [Radon–Nikodym定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 104–106 页，Proposition 12.4、Theorem 12.5。该书先假设不取负无穷。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.1，第 86–87 页，Theorem 3.3（The Hahn Decomposition Theorem）。

[^3]: 个人笔记，*Notes on Real Analysis*，§1.4，第 20–22 页，Theorem 1.41、Remark 1.42。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.2.1，第 17–18 页，Theorem 1.2.2 与 Remark 1.2.3。第二种证明中增量集合的并集下标按笔记修正。
