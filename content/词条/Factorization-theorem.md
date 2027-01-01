---
title: "因子分解定理（Factorization theorem）"
aliases: ["因子分解定理", "Factorization theorem", "Fisher–Neyman 因子分解定理", "Fisher–Neyman factorization theorem"]
type: theorem
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



因子分解定理（factorization theorem）用样本密度的分解刻画充分性。当 $P_\theta(T=t)=0$ 时，这种方法可以避免直接计算给定 $T=t$ 的条件分布。也称 Fisher–Neyman 因子分解定理（Fisher–Neyman factorization theorem）。[^1][^3]

## 定理

设 $\mathbb R^n$ 上的样本分布族 $\{P_\theta\}$ 由同一个 [σ-有限测度（Sigma-finite measure）](Sigma-finite-measure.md) $\nu$ 支配，取密度 $f_\theta=dP_\theta/d\nu$。实向量值 Borel [统计量（Statistic）](Statistic.md) $T$ 是[充分统计量（Sufficient statistic）](Sufficient-statistic.md)，当且仅当存在与参数无关的非负可测函数 $h$ 和非负可测函数 $g_\theta$，使每个 $\theta$ 都满足[^1]
$$
f_\theta(x)=g_\theta(T(x))h(x)\qquad \nu\text{-几乎处处}.
$$
这里 $h$ 的定义域为样本空间，$g_\theta$ 的定义域为统计量的取值空间。因子 $g_\theta(T(x))$ 包含所有对参数的依赖。若密度为正的区域随参数改变，也要保留相应的指示函数。

> [!proof]- 证明
> 先说明为何可取一个形如 $Q=\sum_{i\ge1}c_iP_{\theta_i}$ 的概率测度，使得每个 $P_\theta\ll Q$，其中 $c_i>0$、$\sum_i c_i=1$。这是 Shao 的 Lemma 2.1。[^1] 用与 $\nu$ 具有相同零集的概率测度 $R$ 代替它来比较集合的大小。这样的 $R$ 可由可数个有限正测度集上的归一化限制测度加权求和得到，这些集合覆盖除零集外的样本空间。
>
> 记 $D_\theta=\{f_\theta>0\}$。考虑所有有限个 $D_\theta$ 的并的 $R$ 测度的上确界。选一列这种有限并，使其测度趋于上确界。它们的总并 $D=\bigcup_{i\ge1}D_{\theta_i}$ 达到同一上确界，因为前 $m$ 个集合的并仍是有限并。对任意 $\theta$，把 $D_\theta$ 加入这一列的每个有限并可知 $R(D_\theta\setminus D)=0$。故所有 $P_\theta$ 均集中在 $D$ 上，而 $dQ/d\nu$ 在 $D$ 上几乎处处为正。于是 $P_\theta\ll Q$。
>
> 假设 $T$ 充分。记 $K$ 为给定 $T$ 时样本的共同条件分布。由于 $Q$ 是这族分布的混合，$K$ 也是 $Q$ 下的条件分布。由 $P_\theta\circ T^{-1}\ll Q\circ T^{-1}$，令
> $$
> g_\theta=\frac{d(P_\theta\circ T^{-1})}{d(Q\circ T^{-1})},\qquad h=\frac{dQ}{d\nu}.
> $$
> 对每个 Borel 集 $A$，有
> $$
> \begin{aligned}
> P_\theta(A)
> &=\int K(t,A)g_\theta(t)\,(Q\circ T^{-1})(dt)\\
> &=\int_A g_\theta(T(x))\,Q(dx)
> =\int_A g_\theta(T(x))h(x)\,\nu(dx).
> \end{aligned}
> $$
> 这里使用了[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md)和[正则条件分布（Regular conditional distribution）](Regular-conditional-distribution.md)的积分公式。这就证明了所需的分解。
>
> 反过来，若有这样的分解，令 $b(t)=\sum_i c_i g_{\theta_i}(t)$，则 $dQ/d\nu=h\,b(T)$。因此
> $$
> \frac{dP_\theta}{dQ}(x)=\frac{g_\theta(T(x))}{b(T(x))}
> \quad Q\text{-a.s.}
> $$
> 在分母为零或无穷的例外集上把商定义为零。取 $Q$ 下给定 $T$ 的正则条件分布 $K$。由于上述导数只依赖 $T$，对所有 $A,B$，
> $$
> \begin{aligned}
> P_\theta(X\in A,T\in B)
> &=\int_B K(t,A)\frac{g_\theta(t)}{b(t)}\,(Q\circ T^{-1})(dt)\\
> &=\int_B K(t,A)\,(P_\theta\circ T^{-1})(dt).
> \end{aligned}
> $$
> 这个 $K$ 可用于所有参数，故 $T$ 充分。

**注**：按 Shao 的 Lemma 2.1，$Q$ 是加权和。所据印本第 105 页的式 (2.12) 最后一个分母漏印了 $c_i$，应保留 $\sum_i c_i g_{\theta_i}(T)$。例如所有 $P_{\theta_i}$ 相同时，加权和仍是同一概率测度。[^1]

> [!proof]- 可数样本空间上的证明
> 下面按参数估计笔记中的方法直接证明可数样本空间的情形。[^2] 取计数测度。若有上述分解，且 $P_\theta(T=t)>0$，则
> $$
> P_\theta(X=x\mid T=t)=
> \frac{\mathbf1_{\{T(x)=t\}}h(x)}{\sum_{y:T(y)=t}h(y)}.
> $$
> 只要存在某个参数使 $P_\theta(T=t)>0$，上式分母就是有限正数，因为 $P_\theta(T=t)=g_\theta(t)\sum_{y:T(y)=t}h(y)$。对所有参数下概率都为零的取值 $t$，可固定同一概率分布作为条件分布。
>
> 反过来，若给定 $T$ 的条件概率核 $K$ 可以不依赖参数，则
> $P_\theta(X=x)=K(T(x),\{x\})P_\theta(T=T(x))$。取 $h(x)=K(T(x),\{x\})$ 与 $g_\theta(t)=P_\theta(T=t)$ 即可。

## 例：均匀分布的样本最大值

从 $U(0,\theta)$ 独立抽样，$\theta>0$，令 $x_{(1)}=\min_i x_i$，$x_{(n)}=\max_i x_i$。联合密度为
$$
\mathbf1_{\{x_{(1)}>0\}}\ \theta^{-n}\mathbf1_{\{x_{(n)}<\theta\}}.
$$
前一因子不含参数，后一因子只通过[样本最大值（sample maximum）](Order-statistic.md)依赖样本。因此 $X_{(n)}$ 充分。第二个指示函数限定了给定样本下似然为正的参数范围。[^2]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.2.2，Lemma 2.1、Theorem 2.2（The factorization theorem）和式 (2.11)–(2.14)，第 104–106 页。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，PDF 第 7–9 页，因子分解定理的离散证明和均匀分布的例子。

[^3]: Suhasini Subba Rao，[*Advanced Statistical Inference*](https://www.stat.rice.edu/~dobelman/courses/texts/qualify/STAT613.TAMU.pdf#page=27)，2017，Theorem 1.4.1（The Fisher–Neyman Factorization Theorem）。
