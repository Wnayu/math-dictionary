---
title: "度量空间（Metric space）"
aliases:
  - "Hölder 连续"
  - "Hölder continuity"
  - "Baire 纲定理"
  - "Baire category theorem"
  - "度量空间"
  - "Metric space"
  - "度量"
  - "Cauchy序列"
  - "完备度量空间"
  - "可分空间"
  - "一致连续"
  - "Lipschitz连续"
  - "逐点收敛"
  - "一致收敛"
  - "直径"
  - "Metric"
  - "Cauchy sequence"
  - "Complete metric space"
  - "Separable space"
  - "Uniform continuity"
  - "Lipschitz continuity"
  - "Pointwise convergence"
  - "Uniform convergence"
  - "Diameter"
type: concept
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



度量为两点指定距离，从而给出收敛、连续、Cauchy 序列和完备性的精确定义。[Lp 空间（Lp space）](Lp-space.md)的完备性、[几乎一致收敛（Almost uniform convergence）](Almost-uniform-convergence.md)中的一致收敛，都使用这一层基础语言。[^3][^1]

## 定义

集合 $X$ 上的度量（metric）是函数 $d:X\times X\to[0,\infty)$，对任意 $x,y,z\in X$ 满足
$$
d(x,y)=0\iff x=y,\qquad d(x,y)=d(y,x),\qquad
d(x,z)\le d(x,y)+d(y,z).
$$
最后一个条件称三角不等式（triangle inequality）。$(X,d)$ 称为度量空间（metric space）。[^1][^3]

中心为 $x$、半径 $r>0$ 的开球（open ball）与闭球（closed ball）分别为
$$
B_d(x,r)=\{y:d(x,y)<r\},\qquad
\overline B_d(x,r)=\{y:d(x,y)\le r\}.
$$
开球组成一个[拓扑基（Topological base）](Topological-space.md)：$U$ 开当且仅当每个 $x\in U$ 都有 $r>0$ 使 $B_d(x,r)\subseteq U$。在欧氏空间中，$d(x,y)=|x-y|=(\sum_{j=1}^n|x_j-y_j|^2)^{1/2}$，常省去下标 $d$。

**注**：一般度量空间中，闭球不一定等于开球的闭包；例如只有两点、不同点间距离为 $1$ 的空间，半径为 $1$ 的开球是单点，闭球却是整个空间。

非空集合 $A$ 有界（bounded），指存在 $x_0\in X$ 和有限 $R$ 使 $d(x,x_0)\le R$ 对所有 $x\in A$ 成立；空集约定为有界集。非空集合的直径（diameter）为 $\operatorname{diam}A=\sup_{x,y\in A}d(x,y)$，允许为 $+\infty$；规定空集直径为 $0$。[^2]

## 例：诱导同一拓扑的两个度量

在 $(0,1)$ 上令 $h(x)=\log(x/(1-x))$，比较 $d(x,y)=|x-y|$ 与 $\rho(x,y)=|h(x)-h(y)|$。$h$ 及其逆函数 $h^{-1}(u)=e^u/(1+e^u)$ 均连续，故两个度量诱导相同的拓扑。序列 $1/n$（$n\ge2$）是无极限的 $d$-Cauchy 列。对 $\rho$，映射 $h$ 是到 $\mathbb R$ 的等距满射，所以 $((0,1),\rho)$ 完备。

## 收敛、Cauchy 序列与完备性

$x_n\to x$ 指对每个 $\varepsilon>0$，存在 $N$ 使所有 $n\ge N$ 满足 $d(x_n,x)<\varepsilon$。序列 $(x_n)$ 是 Cauchy 序列（Cauchy sequence），指
$$
\forall\varepsilon>0\ \exists N\ \forall m,n\ge N,
\qquad d(x_m,x_n)<\varepsilon.
$$
$X$ 完备（complete），指 $X$ 中每个 Cauchy 序列都收敛到 $X$ 中的一个点。例如 $\mathbb R$ 完备，$\mathbb Q$ 在通常距离下不完备：收敛到 $\sqrt2$ 的有理数列在 $\mathbb Q$ 中没有极限。

**注**：度量完备性与[测度完备性（Completeness of a measure）](Complete-measure.md)是不同概念；后者要求零测集的任意子集都可测。

$X$ 可分（separable），指存在可数的[稠密子集（Dense subset）](Topological-space.md)。在度量空间中，这等价于存在可数拓扑基：可数稠密集的有理半径球给出一个基。[^2]反过来，从可数基的每个非空成员取一点即得到可数稠密集。在一般拓扑空间中，可分性不蕴含第二可数性。例如以所有 $(a,b]$ 为基的实直线有稠密子集 $\mathbb Q$。任何拓扑基都必须为每个 $x$ 提供一个满足 $x\in U_x\subseteq(x-1,x]$ 的成员。由于 $x=\max U_x$，不同的 $x$ 对应不同成员，故基不可数。[^2]

## Baire 纲定理

设 $(X,d)$ 是完备度量空间，$U_1,U_2,\ldots$ 是 $X$ 中的开集，且每个 $U_n$ 在 $X$ 中[稠密（dense）](Topological-space.md)。则 $\bigcap_{n=1}^\infty U_n$ 也在 $X$ 中稠密。这是 Baire 纲定理（Baire category theorem）的一个等价表述。[^3]

等价地，若 $\bigcup_n E_n$ 包含非空开球 $B$，则存在 $n$ 和非空开球 $B'\subseteq B$，使 $B'\subseteq\overline{E_n}$。

> [!proof]- 证明
> 任取非空开集 $O$。令 $B_0=O$。由 $U_n$ 稠密且开，可递归地在 $B_{n-1}\cap U_n$ 中取一点 $x_n$，再取半径 $0<r_n<2^{-n}$，使
> $$
> B_n=B_d(x_n,r_n),\qquad \overline B_d(x_n,r_n)\subseteq B_{n-1}\cap U_n.
> $$
> 构造半径时，先取包含在该开集中的开球，再把半径缩小一半，便可容纳对应的闭球。
>
> 对 $m>n$ 有 $d(x_m,x_n)<r_n$，所以 $(x_n)$ 是 Cauchy 序列。完备性给出极限 $x\in X$。每个闭球都包含序列的一段尾部，故 $x$ 属于所有这些闭球。于是 $x\in O\cap\bigcap_n U_n$。
>
> 若 $\bigcup_n E_n$ 覆盖开球 $B$ 而每个 $\overline{E_n}$ 都不包含 $B$ 内的非空开球，则 $X\setminus\overline{E_n\cap B}$ 均为稠密开集。事实上，若非空开集 $V$ 包含在 $\overline{E_n\cap B}$ 中，则 $V$ 必与 $E_n\cap B$ 相交，故 $V\cap B$ 包含一个非空开球且包含于 $\overline{E_n}$，矛盾。由第一种表述，这些稠密开集的交与 $B$ 相交，与覆盖假设矛盾。
>
> 反过来，若稠密开集 $U_n$ 的交不稠密，则某非空开球由闭集 $E_n=X\setminus U_n$ 覆盖。每个 $E_n$ 都不含非空开球，与第二种表述矛盾。

**注**：完备性在这里不能直接删去。将通常距离下的有理数集写成 $\mathbb Q=\{q_1,q_2,\ldots\}$。每个 $\mathbb Q\setminus\{q_n\}$ 都是稠密开集，因为任意非空开区间内都有无穷多个有理数，但这些集合的交为空。

## 连续、一致连续与 Lipschitz 连续

设 $f:(X,d_X)\to(Y,d_Y)$。$f$ 在 $x\in X$ 连续，指
$$
\forall\varepsilon>0\ \exists\delta>0\ \forall y\in X,
\quad d_X(x,y)<\delta\Longrightarrow d_Y(f(x),f(y))<\varepsilon.
$$
$f$ 连续指它在每一点连续，$\delta$ 可以依赖于该点。$f$ 一致连续（uniformly continuous），指
$$
\forall\varepsilon>0\ \exists\delta>0\ \forall x,y\in X,
\quad d_X(x,y)<\delta\Longrightarrow d_Y(f(x),f(y))<\varepsilon;
$$
此时同一个 $\delta$ 适用于全体 $x,y$。[^2]

$f$ 是 Lipschitz 连续的（Lipschitz continuous），指存在有限常数 $L\ge0$，使
$$
d_Y(f(x),f(y))\le Ld_X(x,y)\qquad(x,y\in X).
$$
这样的 $L$ 称为一个 Lipschitz 常数。Lipschitz 连续推出一致连续。紧区间上与[绝对连续函数（Absolutely continuous function）](Absolute-continuity-of-functions.md)的关系及逆命题的反例，见该专门词条。[^3]

## Hölder 连续

给定 $0<\alpha\le1$。映射 $f:(X,d_X)\to(Y,d_Y)$ 称为 $\alpha$ 阶 Hölder 连续的（Hölder continuous of order $\alpha$），若存在有限常数 $C\ge0$，对所有 $x,y\in X$ 都有
$$
d_Y(f(x),f(y))\le C\,d_X(x,y)^\alpha.
$$
$\alpha=1$ 就是 Lipschitz 连续。对实值或复值函数，Terence Tao 定义的 $C^{0,\alpha}(\mathbb R^d)$ 还要求函数有界。例如，$f(x)=x$ 在 $\mathbb R$ 上是 Lipschitz 连续的，但不属于这个约定下的 $C^{0,1}(\mathbb R)$。[^3]

在 $[0,1]$ 上取 $f(x)=x^\alpha$，其中 $0<\alpha<1$。若 $0\le x<y$，令 $t=x/(y-x)$。函数 $t\mapsto(1+t)^\alpha-t^\alpha$ 在 $t>0$ 上的导数为负，在 $0$ 处连续且取值为 $1$。故
$$
0\le y^\alpha-x^\alpha
=(y-x)^\alpha\big((1+t)^\alpha-t^\alpha\big)\le(y-x)^\alpha.
$$
因此 $f$ 是 $\alpha$ 阶 Hölder 连续的。若 $\beta>\alpha$，则 $|f(y)-f(0)|/y^\beta=y^{\alpha-\beta}\to\infty$，故同一估计不能把指数提高到 $\beta$。

对随机过程，固定样本点后可把这个定义用于时间变量，常数允许依赖样本点，见[Kolmogorov 连续性定理（Kolmogorov continuity theorem）](Kolmogorov-continuity-theorem.md)。

## 函数列的逐点收敛与一致收敛

设 $f_n,f:E\to(Y,d)$。逐点收敛（pointwise convergence）指每个 $x\in E$ 都有 $d(f_n(x),f(x))\to0$，即
$$
\forall x\in E\ \forall\varepsilon>0\ \exists N=N(x,\varepsilon)
\ \forall n\ge N,\quad d(f_n(x),f(x))<\varepsilon.
$$
一致收敛（uniform convergence）指
$$
\forall\varepsilon>0\ \exists N=N(\varepsilon)
\ \forall n\ge N\ \forall x\in E,\quad d(f_n(x),f(x))<\varepsilon.
$$
等价地，$\sup_{x\in E}d(f_n(x),f(x))\to0$；对空集规定此处上确界为 $0$。一致收敛中的 $N$ 不依赖 $x$。例如 $f_n(x)=x^n$ 在 $[0,1)$ 上逐点收敛于 $0$，但误差上确界始终为 $1$，所以不一致收敛。[^3]

[几乎处处收敛（Almost everywhere convergence）](Almost-everywhere-convergence.md)允许在一个零测集上没有逐点收敛；[几乎一致收敛（Almost uniform convergence）](Almost-uniform-convergence.md)则允许先去掉任意小测度的例外集，再在其补集上一致收敛。两者所允许的例外与量词次序不同。

[分析学](../测度论导航.md) · [拓扑空间（Topological space）](Topological-space.md) · [赋范空间（Normed space）](Normed-space.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§1.2，第 3 页，metric space、triangle inequality 与 open ball。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§0.6，第 13–15 页，uniformly continuous、Proposition 0.23、diameter。§4.1，第 116、118 页，Proposition 4.5 和 Exercises 5–6。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 76–78 页，Definitions 1.6.1、1.6.6、1.6.7。第 124 页，Example 1.8.22（Lipschitz continuous）。第 131 页，Examples 1.9.3–1.9.4（pointwise convergence、uniform convergence），这里把标量的绝对值距离换成值域的度量。§1.7，第 92 页，Theorem 1.7.3（Baire category theorem）与 Exercise 1.7.1（稠密开集的形式）。本条给出两种表述的等价性证明，并补充有理数集的反例。§1.14，第 272 页，Hölder continuity 与 $C^{0,\alpha}(\mathbb R^d)$。度量空间的表述只把两边的距离换成相应的度量，幂函数的例子由上式直接计算。
