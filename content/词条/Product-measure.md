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



乘积测度把矩形的面积公式推广到一般测度空间：一个坐标方向的测度与另一个坐标方向的测度相乘。它提供多重积分以及[概率独立性（independence）](Independence.md)的自然空间。[^3]

## 存在与唯一性

设 $(X,\mathcal A,\mu)$、$(Y,\mathcal B,\nu)$ 都是 σ-有限测度空间。以 $\mathcal A\otimes\mathcal B$ 表示 $X\times Y$ 上的[乘积 σ-代数（Product sigma-algebra）](Product-sigma-algebra.md)。则存在唯一测度 $\mu\otimes\nu:\mathcal A\otimes\mathcal B\to[0,\infty]$ 满足
$$
(\mu\otimes\nu)(A\times B)=\mu(A)\nu(B),
\qquad A\in\mathcal A,\ B\in\mathcal B,
$$
其中 $0\cdot\infty=0$。所得乘积测度仍是 σ-有限的。[^1][^2]

## 同样的边缘分布

在 $\{0,1\}^2$ 上，令两坐标的边缘分布都是公平硬币分布。乘积测度给四个点各 $1/4$。只在 $(0,0)$ 与 $(1,1)$ 各放 $1/2$ 也有相同的边缘分布。两个测度给对角线的概率分别为 $1/2$ 与 $1$，可见矩形上的乘法条件规定了坐标间的关系。

## 构造

对 $E\in\mathcal A\otimes\mathcal B$，定义[截面（section of a set）](Section-of-a-set.md) $E_x=\{y\in Y:(x,y)\in E\}$。可证明 $x\mapsto\nu(E_x)$ 可测，并令
$$
(\mu\otimes\nu)(E)=\int_X\nu(E_x)\,d\mu(x).
$$
用[简单函数逼近（simple function approximation）](Simple-function-approximation.md)和[单调收敛（monotone convergence）](Monotone-convergence-theorem.md)，进一步得到[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)。另一条构造路线是在有限个两两不交矩形的并上定义[前测度（premeasure）](Premeasure.md)，再用 [Carathéodory 扩张（Carathéodory extension）](Caratheodory-extension-theorem.md)。

> [!proof]- 矩形代数上的构造、σ-有限性与唯一性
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
> 取 $X=\bigcup_iX_i$、$Y=\bigcup_jY_j$，其中各项测度有限。矩形 $X_i\times Y_j\in\mathcal R$ 给出可数有限测度覆盖，因此前测度及扩张均 σ-有限。扩张定理的唯一性部分于是适用；等价地，可在每个有限测度矩形内使用[测度唯一性定理（uniqueness theorem for measures）](Uniqueness-of-measures.md)，再将覆盖递增到全空间。[^2]

## 例

自然数上两个计数测度的乘积是 $\mathbb N^2$ 上的计数测度；两个 [Dirac 测度（Dirac measures）](Dirac-measure.md)的乘积满足 $\delta_a\otimes\delta_b=\delta_{(a,b)}$，右边为点 $(a,b)$ 处的单位点质量。一维 Borel Lebesgue 测度的有限乘积为高维 Borel Lebesgue 测度。

**注**：即使两个因子都完备，未经完备化的乘积也可能不完备。矩形公式与完备化是两个不同步骤。没有 σ-有限性时，不能直接引用本条的唯一性或交换积分结论。

## 相关词条

[乘积σ-代数（Product sigma-algebra）](Product-sigma-algebra.md) · [测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md) · [完备化乘积测度（Completed product measure）](Completed-product-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，式 (11.2)–(11.3)（Proposition 11.2）；第93页。

[^2]: 个人笔记，*Notes on Real Analysis*，Theorem 1.27。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Pure and Applied Mathematics，Wiley，1999。§2.5，Theorem 2.36，第 66–67 页。
