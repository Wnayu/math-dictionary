---
title: "乘积测度（Product measure）"
aliases:
  - "乘积测度"
  - "Product measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



乘积测度（product measure）在可测矩形上的取值是两个因子测度相应取值的乘积。Folland 先在有限个不交矩形的并上定义前测度，再用扩张定理构造乘积测度。Bass 从截面积分出发。[^1][^3]

## 存在与唯一性

设 $(X,\mathcal A,\mu)$、$(Y,\mathcal B,\nu)$ 都是 σ-有限测度空间。以 $\mathcal A\otimes\mathcal B$ 表示 $X\times Y$ 上的[乘积 σ-代数（Product sigma-algebra）](Product-sigma-algebra.md)。则存在唯一测度 $\mu\otimes\nu:\mathcal A\otimes\mathcal B\to[0,\infty]$ 满足
$$
(\mu\otimes\nu)(A\times B)=\mu(A)\nu(B),
\qquad A\in\mathcal A,\ B\in\mathcal B,
$$
约定 $0\cdot\infty=0$。所得乘积测度也是[σ-有限测度（Sigma-finite measure）](Sigma-finite-measure.md)。同一结论可迭代到有限多个 $\sigma$-有限测度空间。[^2][^3]

## 例：边缘分布相同而联合分布不同

在 $\{0,1\}^2$ 上，设两个坐标的[边缘分布（marginal distributions）](Random-vector.md)都给 $0$ 和 $1$ 各 $1/2$ 的概率。乘积测度给每个点 $1/4$，而仅在 $(0,0)$ 和 $(1,1)$ 各放 $1/2$ 的概率测度也有同样的边缘分布。两种联合分布给对角线的概率分别是 $1/2$ 和 $1$。只有前一种满足两个坐标的[独立性（Independence）](Independence.md)。

## 乘积测度的构造与截面积分公式

对 $E\in\mathcal A\otimes\mathcal B$，定义[截面（sections）](Section-of-a-set.md) $E_x=\{y:(x,y)\in E\}$ 与 $E^y=\{x:(x,y)\in E\}$。则 $x\mapsto\nu(E_x)$ 与 $y\mapsto\mu(E^y)$ 分别可测，且[^1][^3]
$$
(\mu\otimes\nu)(E)=\int_X\nu(E_x)\,d\mu(x)=\int_Y\mu(E^y)\,d\nu(y).
$$
这个等式是[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)对指示函数的结论。由非负简单函数的线性和单调逼近，可从这里得到一般非负函数的情形。

> [!proof]- 先在矩形代数上定义前测度
> 令 $\mathcal R$ 为可测矩形的有限并组成的[集合代数（algebra of sets）](Set-algebra.md)。对有限个矩形，分别把各坐标中出现的集合及其补集取有限交，得到两个有限可测分割；其乘积给出共同的矩形分割。因此每个 $E\in\mathcal R$ 可写为有限个两两不交矩形的并。对此定义
> $$
> \lambda_0\Bigl(\bigsqcup_{j=1}^mA_j\times B_j\Bigr)
> =\sum_{j=1}^m\mu(A_j)\nu(B_j).
> $$
> 对两种表示取上述共同分割，利用各因子测度的有限可加性，两个和相等；因此定义与表示无关。这里必须先不交化，重叠矩形的乘积测度不能直接相加。约定 $0\cdot\infty=0$。
>
> 下面验证前测度的可数可加性。若 $E_k\in\mathcal R$ 两两不交且 $E=\bigsqcup_kE_k\in\mathcal R$，则逐点有 $1_E(x,y)=\sum_k1_{E_k}(x,y)$。对每个固定 $y$，各项作为 $x$ 的函数可测；由[单调收敛定理（monotone convergence theorem）](Monotone-convergence-theorem.md)，
> $$
> \int_X1_E(x,y)\,d\mu(x)
> =\sum_k\int_X1_{E_k}(x,y)\,d\mu(x).
> $$
> 若 $E=\bigsqcup_jA_j\times B_j$，左端等于 $\sum_j\mu(A_j)1_{B_j}(y)$，故它是非负扩展实值可测函数；每个 $E_k$ 的内积分同样可测。再对 $y$ 积分并使用单调收敛，得到
> $$
> \lambda_0(E)
> =\int_Y\int_X1_E(x,y)\,d\mu(x)\,d\nu(y)
> =\sum_k\int_Y\int_X1_{E_k}(x,y)\,d\mu(x)\,d\nu(y)
> =\sum_k\lambda_0(E_k).
> $$
> 这里两次只使用一元非负积分与单调收敛，没有预先假定 Fubini 或 Tonelli。由 [Carathéodory 扩张定理（Carathéodory extension theorem）](Caratheodory-extension-theorem.md)，$\lambda_0$ 扩张到 $\sigma(\mathcal R)=\mathcal A\otimes\mathcal B$。
>
> 取 $X=\bigcup_iX_i$、$Y=\bigcup_jY_j$，其中各项测度有限。矩形 $X_i\times Y_j\in\mathcal R$ 给出由有限测度集组成的可数覆盖，因此前测度及扩张均 σ-有限。扩张定理的唯一性部分于是适用；等价地，可在每个有限测度矩形内使用[测度唯一性定理（uniqueness theorem for measures）](Uniqueness-of-measures.md)，再将覆盖递增到全空间。[^2][^3]

> [!proof]- 从截面积分构造乘积测度
> 先设 $\mu(X),\nu(Y)<\infty$。取所有使两个截面测度函数可测且两个累次积分相等的可测集 $E$。可测矩形 $A\times B$ 满足这两个条件，因为 $\nu(E_x)=\mathbf1_A(x)\nu(B)$ 且 $\mu(E^y)=\mathbf1_B(y)\mu(A)$。这类集合包含全集，对补集封闭，因为可以从有限的总测度中减去各截面的测度。对可数个两两不交集合的并，由测度的可数可加性和[单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)，两个条件仍然成立。由[π–λ 定理（Pi-lambda theorem）](Pi-lambda-theorem.md)，所有乘积可测集都满足这两个条件。
>
> 一般地，取 $X_j\uparrow X$、$Y_j\uparrow Y$，每个集合测度有限。对 $E\cap(X_j\times Y_j)$ 在相应有限测度空间应用上面的结论，把截面测度函数在 $X_j$ 或 $Y_j$ 外延拓为零。令 $j\to\infty$，由单调收敛得所求可测性及积分等式。任取其中一个积分作为 $E$ 的函数，仍由单调收敛知其可数可加。它在矩形上有指定值，由唯一性可知它就是乘积测度。

## 计数测度、Dirac 测度与 Lebesgue 测度

自然数集上两个计数测度的乘积是 $\mathbb N^2$ 上的计数测度。两个[Dirac 测度（Dirac measure）](Dirac-measure.md)的乘积满足 $\delta_a\otimes\delta_b=\delta_{(a,b)}$。实轴上一维 Borel 集上的 Lebesgue 测度的 $n$ 重乘积给出 $\mathbb R^n$ 的 Borel 集上的 Lebesgue 测度。

即使两个因子都完备，乘积测度仍可能不完备，参见[乘积测度的完备化（completion of the product measure）](Completed-product-measure.md)。

## 缺少 σ-有限性时唯一性可能失效

Tao 习题 1.1.9 在所用版本中只要求因子个数有限。[^4] 笔记定理 1.27 加入了各因子 $\sigma$-有限这一充分条件。[^2] 下例说明不加条件时矩形上的取值可能无法唯一决定整个测度。

在 $[0,1]$ 的 Borel $\sigma$-代数上分别取计数测度 $\#$ 与 Lebesgue 测度 $m$。对每个 Borel 集 $E\subseteq[0,1]^2$ 定义
$$
\lambda(E)=\sum_{x\in[0,1]}m(E_x),\qquad
\lambda'(E)=\lambda(E)+m\{x:(x,x)\in E\}.
$$
任意非负项的和按所有有限部分和的上确界理解。两者在每个 Borel 矩形 $A\times B$ 上都取值 $\#(A)m(B)$。然而对角线 $\Delta=\{(x,x):0\le x\le1\}$ 满足 $\lambda(\Delta)=0$、$\lambda'(\Delta)=1$。

> [!proof]- 验证
> 所有截面均为 Borel 集。对两两不交的集合列 $(E_j)$，有 $m((\bigcup_j E_j)_x)=\sum_jm((E_j)_x)$。所有项非负，两个求和的次序可以交换，因为两者都等于在指标对 $(x,j)$ 的所有有限子集上求和所得的上确界。故 $\lambda$ 是测度。对角映射 $x\mapsto(x,x)$ 连续，第二项是 $m$ 在该映射下的[推前测度（pushforward measure）](Pushforward-measure.md)，故 $\lambda'$ 也是测度。
>
> 在矩形上，第二项为 $m(A\cap B)$。若 $A$ 有限或 $m(B)=0$，则这一项为零。若 $A$ 无限且 $m(B)>0$，则第一项已为无穷大。因对角线的每个截面都是单点，第一项为零，第二项为 $1$。

## 相关词条

[乘积σ-代数（Product sigma-algebra）](Product-sigma-algebra.md) · [测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md) · [乘积测度的完备化（completion of the product measure）](Completed-product-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 91–93 页，Proposition 11.2、式 (11.2)–(11.3)。

[^2]: 个人笔记，*Notes on Real Analysis*，§1.2，第 13 页，Theorem 1.27。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.5，第 64–65 页，乘积测度的构造，第 66–67 页，Theorem 2.36。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 9 页，Exercise 1.1.9。这里补充了唯一性的假设和反例。
