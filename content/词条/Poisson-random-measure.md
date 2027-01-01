---
title: "Poisson 随机测度（Poisson random measure）"
aliases: ["Poisson随机测度", "Poisson random measure", "强度测度", "Intensity measure", "Poisson点过程", "Poisson point process"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



Poisson 随机测度（Poisson random measure）给出每个可测集合中的随机点数。Applebaum 在有限强度的集合上给出独立计数的定义，并讨论可列可加的扩张。这里采用可列可加的版本。[^1][^2]

## 定义

设 $(E,\mathcal E)$ 为可测空间，$m$ 为其上的[σ-有限测度（Sigma-finite measure）](Sigma-finite-measure.md)。设 $N$ 是随机计数测度，即 $N(\omega,\cdot)$ 是可数个单位点质量之和（允许重数），且对每个 $A\in\mathcal E$，$N(A)$ 为取值于 $\{0,1,\ldots,\infty\}$ 的随机变量。称 $N$ 为以 $m$ 为强度测度（intensity measure）的 Poisson 随机测度，若

1. 对每个满足 $m(A)<\infty$ 的 $A\in\mathcal E$，有 $N(A)\sim\operatorname{Poisson}(m(A))$。
2. 对每组两两不交的有限强度可测集 $A_1,\ldots,A_k$，$N(A_1),\ldots,N(A_k)$ 相互独立。

由有限强度集合递增逼近，$EN(A)=m(A)$ 对所有 $A\in\mathcal E$ 成立。若 $m(A)=\infty$，则 $N(A)=\infty$ 几乎必然，因为对 $A_n\uparrow A$、$m(A_n)<\infty$ 和固定整数 $k$，$P(N(A)\le k)\le P(N(A_n)\le k)\to0$。

在点过程的表述中，具有上述独立计数性质的随机点配置称为 Poisson 点过程（Poisson point process）。若某个可测单点的强度为正，则该点的计数有正概率大于 $1$，故未必是简单点过程（simple point process，即几乎必然没有重合点）。[^2]

> [!proof]- 构造
> 将 $E$ 分成可数个不交的有限强度可测集 $E_j$。若 $m(E_j)=0$ 则不放点，否则取 $K_j\sim\operatorname{Poisson}(m(E_j))$，并独立于 $K_j$ 按分布 $m(\cdot\cap E_j)/m(E_j)$ 独立取 $K_j$ 个点。各块独立。对两两不交的 $A_1,\dots,A_k$，给定 $K_j$ 后按落入各集合或其余部分作多项分类。对 $K_j$ 求平均，块内计数的联合概率生成函数为
> $$
> \exp\left(\sum_{i=1}^k m(E_j\cap A_i)(z_i-1)\right),\qquad 0\le z_i\le1.
> $$
> 对各块相乘并取极限，得到参数 $m(A_i)$ 的 Poisson 生成函数之积，故有限强度集合上的计数具有所需的联合分布。[^2]

## 两个集合上计数的协方差

取两个有限强度的集合 $A,B$。将其分成 $A\setminus B$、$B\setminus A$ 和 $A\cap B$ 后，三个计数相互独立。前两个计数不产生交叉协方差，两个原计数共同包含第三项，所以
$$
\begin{aligned}
\operatorname{Cov}(N(A),N(B))
&=\operatorname{Var}N(A\cap B)\\
&=m(A\cap B).
\end{aligned}
$$

## Campbell 公式与 Laplace 泛函

对非负可测 $f$，$\int f\,dN$ 是随机测度积分，等于各点上函数值按重数相加。下列两个等式分别是 Campbell 公式（Campbell’s formula）和 Poisson 随机测度的 Laplace 泛函（Laplace functional）公式。前一式对任意具有强度测度 $m$ 的点过程也成立。[^2]
$$
E\int_E f\,dN=\int_E f\,dm,\qquad
E\exp\left(-\int_E f\,dN\right)=\exp\left(-\int_E(1-e^{-f})\,dm\right).
$$
右侧允许 $+\infty$ 的积分，约定 $e^{-\infty}=0$。

> [!proof]- 证明
> 对有限强度的不交集合 $A_j$ 与 $f=\sum_j c_j1_{A_j}$，第一个等式来自 $EN(A_j)=m(A_j)$。第二个等式用独立性及 Poisson 分布的恒等式 $Ee^{-cN(A)}=\exp(m(A)(e^{-c}-1))$。一般非负 $f$ 可通过有限强度集合上的非负简单函数递增逼近；第一式用单调收敛，第二式左侧用有界收敛，右侧用单调收敛。

## Lévy 过程的跳跃随机测度

在 $E=(0,\infty)\times(\mathbb R^d\setminus\{0\})$ 上取 $m(ds,dz)=ds\nu(dz)$。则 $N((0,t]\times B)$ 记录时刻 不超过 $t$、跳幅在 $B$ 内的事件数；当 $\nu(B)<\infty$ 时，它是速率 $\nu(B)$ 的[Poisson 过程（Poisson process）](Poisson-process.md)。对具有 Lévy 测度 $\nu$ 的[Lévy 过程（Lévy process）](Levy-process.md) $X$，其跳跃随机测度为
$$
N((0,t]\times B)=\sum_{0<s\le t}1_B(\Delta X_s),\qquad\Delta X_s=X_s-X_{s-}.
$$
这里使用[随机过程的左极限（Left limits of a stochastic process）](Stochastic-process.md)。过程构造和高斯部分的独立性见[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)。

对有限强度集合，$\widetilde N(A)=N(A)-m(A)$ 称为补偿后的计数。当 $m(A)=\infty$ 时，两项几乎必然都是无穷，不能直接相减。对平方可积函数的定义见[补偿 Poisson 积分（Compensated Poisson integral）](Compensated-Poisson-integral.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§2.3，第 101–106 页，Theorems 2.3.5–2.3.6，时间与跳幅构成的随机测度见第 105 页，式 (2.5) 及 Theorem 2.3.7(1)–(2) 见第 106 页。

[^2]: Günter Last 与 Mathew Penrose，[Lectures on the Poisson Process](https://stoch.math.kit.edu/img/Last/lastpenrose2017.pdf)，§§2.1–2.2，Proposition 2.7（Campbell’s formula），第 3 章，Theorems 3.6（存在性）、3.9（Laplace 泛函）。这里仅取 $\sigma$-有限强度的情形。
