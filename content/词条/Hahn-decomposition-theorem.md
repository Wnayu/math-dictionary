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



Hahn 分解把[有符号测度（Signed measure）](Signed-measure.md)的正负性转化为空间的[可测划分（measurable partition）](Set-algebra.md)。它是 [Jordan 分解（Jordan decomposition）](Jordan-decomposition-theorem.md)和 [Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)的基本工具。[^1]

## 定理

若 $\nu$ 是 $(X,\mathcal A)$ 上的有符号测度，则存在互不相交的可测集 $P,N$，使
$$
X=P\sqcup N,
$$
其中 $\sqcup$ 表示不交并，$P$ 为 $\nu$ 的[正集（positive set）](Positive-and-negative-sets.md)，$N$ 为其负集。若 $(P',N')$ 也是这样的划分，则
$$
P\triangle P'=N\triangle N'
$$
中的 $\triangle$ 为[对称差（symmetric difference）](Set-algebra.md)，该对称差是 $\nu$-零集，即其每个可测子集的 $\nu$ 测度均为零。[^1][^2]

**注**：定理不要求 $\sigma$-有限性。集合划分一般不唯一，但只允许在全变差为零的区域上变化。

## 划分何处可以改变

令 $d\nu=x\,dx$ 定义在 $[-1,1]$ 上。把 $0$ 分给正集或负集都可以，甚至可以把正半轴上一个可数集转入负集，因为该可数集的每个可测子集都有 $\nu$ 值零。若转入一段正长度的正半轴区间，则这个区间本身就违反负集的要求。

## 例

若实值可测函数 $f$ 的正、负部至少一个有有限积分，则它定义有符号测度 $\nu=f\mu$，即 $\nu(E)=\int_E f\,d\mu$；这一记号见[密度定义的测度（Measure defined by a density）](Weighted-measure.md)。可取 $P=\{f\geq0\}$、$N=\{f<0\}$。集合 $\{f=0\}$ 的可测部分可自由分配到两侧。在 $[-1,1]$ 上取 $f(x)=x$，便可取 $P=[0,1]$、$N=[-1,0)$。

> [!proof]- 证明：正集的极值构造
> 采用个人笔记的正集极值构造，并展开其中的递减集合步骤。[^3]
>
> 第一步：取得最大的正集质量。 必要时用 $-\nu$ 代替 $\nu$，使 $\nu$ 不取 $+\infty$；最后交换正负两块即可。令
> $$
> a=\sup\{\nu(A):A\text{ 为正集}\}\in[0,\infty].
> $$
> 取趋于此上确界的正集列 $P_n$，令 $P=\bigcup_nP_n$。由[正集的可数并封闭性（closure of positive sets under countable unions）](Positive-and-negative-sets.md)，$P$ 是正集，且 $\nu(P)\ge\nu(P_n)$。又 $\nu(P)$ 不能为 $+\infty$，故 $a<\infty$ 且 $\nu(P)=a$。这里的有限性来自这一个正集 $P$，没有预先假设全部可测集的测度有一致上界。
>
> 第二步：从正测度集合中提取正集。 假设 $N=X\setminus P$ 不是负集，则有可测 $E_1\subseteq N$ 满足 $0<\nu(E_1)<\infty$。$E_1$ 的每个可测子集都具有有限实数测度：它不能取 $+\infty$；若取 $-\infty$，其补在 $E_1$ 中也不可能用一个非 $+\infty$ 的值使总和为有限数。
>
> 若 $E_j$ 不是正集，删去它的一个负测度子集便能严格增加测度。因此存在正整数 $n$ 和 $E_{j+1}\subseteq E_j$ 使 $\nu(E_{j+1})\ge\nu(E_j)+1/n$；取允许这种选择的最小正整数为 $n_j$。如果某步得到正集 $E_j$，则 $P\sqcup E_j$ 是质量大于 $a$ 的正集，矛盾。
>
> 若过程不停，令 $E=\bigcap_jE_j$、$D_j=E_j\setminus E_{j+1}$。在不交划分 $E_1=E\sqcup\bigsqcup_jD_j$ 上，$\nu(E_1)$ 有限，故有符号测度的可数可加性保证 $\sum_j|\nu(D_j)|<\infty$。于是
> $$
> \nu(E_j)=\nu(E_1)-\sum_{i<j}\nu(D_i)\longrightarrow\nu(E),
> \qquad
> \sum_j\frac1{n_j}\le\sum_j|\nu(D_j)|<\infty.
> $$
> 特别地 $\nu(E)\ge\nu(E_1)>0$ 且 $n_j\to\infty$。若 $E$ 含负测度子集 $A$，则 $B=E\setminus A$ 满足 $\nu(B)>\nu(E)$。固定正整数 $k$ 使 $1/k<\nu(B)-\nu(E)$；由于 $\nu(E_j)\to\nu(E)$，充分大时 $B\subseteq E_j$ 且 $\nu(B)\ge\nu(E_j)+1/k$。这与 $n_j$ 的最小性及 $n_j\to\infty$ 矛盾。因此 $E$ 是正集，再次使 $P\sqcup E$ 的质量超过 $a$。故 $N$ 必为负集。
>
> 第三步：零集意义下的唯一性。 若 $(P',N')$ 是另一划分，则 $P\setminus P'=P\cap N'$ 的每个可测子集同时具有非负和非正测度，因而均为零；$P'\setminus P$ 同理。它们的不交并为 $P\triangle P'=N\triangle N'$，故该对称差为 $\nu$-零集。

**注**：提取同号集合是存在性证明的实质步骤；不能仅凭 $\nu(A)<0$ 就把 $A$ 当作负集，也不能仅凭 $\nu(A)>0$ 就把 $A$ 当作正集。

## 相关词条

[正集与负集（Positive and negative sets）](Positive-and-negative-sets.md) · [Jordan分解（Jordan decomposition）](Jordan-decomposition-theorem.md) · [Radon–Nikodym定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，Proposition 12.4；Theorem 12.5。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，2nd ed.，Wiley，1999，Theorem 3.3。

[^3]: 个人笔记，*Notes on Real Analysis*，Theorem 1.41 及其证明。
