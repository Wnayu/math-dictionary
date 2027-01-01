---
title: Lévy 测度（Lévy measure）
aliases:
- Lévy measure
- Levy measure
- 列维测度
tags:
- measure-theory
- probability
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Lévy 测度给出 Lévy 过程在单位时间内各类跳跃的平均次数。它可以是有限测度，也可以在原点的每个邻域中具有无穷质量，但在每个远离原点的集合上有限。[^2][^1]

## 定义

$\mathbb R^d\setminus\{0\}$ 上的非负 [Borel 测度（Borel measure）](Borel-measure.md) $\nu$ 称为 Lévy 测度，若
$$
\int_{\mathbb R^d\setminus\{0\}}(1\wedge|x|^2)\,\nu(dx)<\infty.
$$

记 $a\wedge b=\min\{a,b\}$，$|x|=(\sum_{j=1}^d x_j^2)^{1/2}$。$\nu(dx)$ 与 $d\nu(x)$ 均表示对 $\nu$ 作[Lebesgue 积分（Lebesgue integral）](Lebesgue-integral.md)。

也可将测度扩张到整个 $\mathbb R^d$ 并规定 $\nu(\{0\})=0$。由 $|x|^2/(1+|x|^2)\le 1\wedge |x|^2\le 2|x|^2/(1+|x|^2)$，定义中的权函数可等价地换为 $|x|^2/(1+|x|^2)$。[^2]

## 例：离散的 Lévy 测度

令 $\delta_x$ 表示 $x$ 处的[Dirac 测度（Dirac measure）](Dirac-measure.md)，取 $\nu=\sum_{j\ge1}2^j\delta_{2^{-j}}$。其总质量无穷，而 $\int(1\wedge z^2)\,\nu(dz)=\sum_{j\ge1}2^{-j}=1$。另一方面，$\int_{(0,1)}z\,\nu(dz)=\sum_{j\ge1}1=\infty$。这个例子在[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)中可以逐层补偿。

## 跳跃的强度

有限总质量情形可以直接说明“强度”（intensity）的含义。取 $N$ 服从参数 $c>0$ 的[Poisson 分布（Poisson distribution）](Common-probability-distributions.md)，取[独立同分布（independent and identically distributed）](Independence.md)的向量 $Z_1,Z_2,\ldots$，公共分布为 $Q$，并假设整个序列与 $N$ 独立。把 $N$ 解释为单位时间内的到达次数、$Z_i$ 为第 $i$ 次到达所带来的增量。对 Borel 集 $B\subseteq\mathbb R^d\setminus\{0\}$，非零增量落入 $B$ 的次数是
$$
K_B=\sum_{i=1}^{N}1_B(Z_i),\qquad
\mathbb E K_B=\mathbb E[N]Q(B)=cQ(B).
$$
因此 $\nu(B)=cQ(B)$ 表示每单位时间内这类跳跃次数的期望；$B$ 描述的是增量的大小和方向。若将测度扩到原点，则设 $\nu(\{0\})=0$，因为零增量不产生实际跳跃，即使 $Q(\{0\})>0$ 也如此。这里 $1_B$ 是[指示函数（indicator function）](Measurable-function.md)，$\mathbb E$ 是[期望（expectation）](Expectation.md)。一般地，对于[Lévy 过程（Lévy process）](Levy-process.md) $X$ 和 $\nu(B)<\infty$ 的 Borel 集 $B$，由[Poisson 随机测度（Poisson random measure）](Poisson-random-measure.md)的计数性质，$E\sum_{0<s\le t}\mathbf1_B(\Delta X_s)=t\nu(B)$。[^1]

本条以 $1$ 为截断阈值，称 $0<|x|<1$ 区域的增量为小跳（small jumps），称 $|x|\ge1$ 区域的增量为大跳（large jumps）。因此“小跳二阶可积”准确指 $\int_{0<|x|<1}|x|^2\,d\nu<\infty$，“大跳质量有限”指 $\nu\{|x|\ge1\}<\infty$；两者合起来等价于定义中的积分有限。

## 局部有限性与 σ-有限性

若上述积分为 $M$，则对每个 $\varepsilon>0$，
$$
\nu(\{|x|\ge\varepsilon\})\le\frac{M}{1\wedge\varepsilon^2}<\infty.
$$
集合 $\{|x|\ge1/n\}$ 递增覆盖去心空间，故 $\nu$ 是[σ-有限测度（Sigma-finite measure）](Sigma-finite-measure.md)。它在去心空间上还[局部有限（locally finite）](Regularity-of-measures.md)：每个 $x\ne0$ 都可取 $r<|x|/2$，此时邻域 $B(x,r)$ 远离原点，故有有限测度。

**注**：其质量可以在原点附近无限集中；若延伸为 $\mathbb R^d$ 上零点无质量的测度，也不意味着原点的每个邻域质量有限。

## 有限测度与对称 Lévy 测度

每个去心空间上的有限测度都是 Lévy 测度。以下给出一维对称测度（symmetric measure）的例子。取 $\nu(dx)=c|x|^{-1-\alpha}\,dx$。这里 $dx$ 是 Lebesgue 测度，等式给出了[具有密度的测度（measure with density）](Weighted-measure.md)，$c>0$、$0<\alpha<2$：小跳部分积分为 $2c\int_0^1x^{1-\alpha}dx<\infty$，大跳质量为 $2c\int_1^\infty x^{-1-\alpha}dx<\infty$，但总质量无穷。这里“对称”指对每个去心空间中的 Borel 集 $B$，$\nu(-B)=\nu(B)$，其中 $-B=\{-x:x\in B\}$，即测度在反射 $x\mapsto-x$ 下不变。

## 小跳的一阶与二阶可积性

对 $\nu(dx)=1_{(0,1)}x^{-2}dx$（$1_{(0,1)}$ 为[指示函数（indicator function）](Measurable-function.md)），$\int x^2\,d\nu=1$，而 $\int x\,d\nu=\infty$。因此二次加权可积不推出小跳的一阶绝对可积。[^1]

Lévy 测度的总质量无须等于 $1$。它在过程构造和特征指数中的作用分别见[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)和[Lévy–Khintchine 公式（Lévy–Khintchine formula）](Levy-Khintchine-formula.md)。

[分析学](../测度论导航.md) · [概率论](../概率论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，式 (1.7)–(1.8)，Lemma 1.1.18；第 10 页。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§1.2.4，第 29 页，式 (1.10)–(1.11) 及 Exercise 1.2.13。跳跃计数见 §2.3，第 101–105 页，Theorems 2.3.5–2.3.6 及随后的例子。
