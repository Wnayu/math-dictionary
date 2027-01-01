---
title: "似然比检验（Likelihood ratio test）"
aliases: ["似然比检验", "Likelihood ratio test", "广义似然比检验", "Generalized likelihood ratio test", "LRT", "GLRT"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



似然比检验（likelihood ratio test，LRT）比较两个似然上确界，一个限于原假设，另一个取遍整个参数空间。按 Shao 的约定，前者除以后者，比值越小，观测数据对原假设越不利。[^1][^2]

## 定义

设 $\Theta_0$ 是参数空间 $\Theta$ 的非空真子集，检验 $H_0:\theta\in\Theta_0$ 对 $H_1:\theta\in\Theta\setminus\Theta_0$。记[似然函数（Likelihood function）](Likelihood-function.md)为 $L_x$。假定下式定义的统计量可测，并在分母有限且严格为正的样本点上取[^1]
$$
\Lambda(x)=\frac{\sup_{\theta\in\Theta_0}L_x(\theta)}
{\sup_{\theta\in\Theta}L_x(\theta)}\in[0,1].
$$
按 Definition 6.6，拒绝域是 $\{x:\Lambda(x)<c\}$，其中 $c\in[0,1]$。给定水平 $\alpha$，应使
$$
\sup_{\theta\in\Theta_0}P_\theta(\Lambda(X)<c)\le\alpha.
$$
若 $c>0$，则拒绝域也可写成 $\{-2\log\Lambda>-2\log c\}$，约定 $-\log0=+\infty$。这种利用两个上确界的检验也称广义似然比检验（generalized likelihood ratio test，GLRT）。[^2][^3][^4]

**注**：有些文献取上述比值的倒数，此时拒绝方向随之反转。另一个需要区分的问题是临界点上的取值。若 $P_\theta(\Lambda(X)=c)>0$，将 $<$ 改成 $\le$ 可能改变检验的大小。也可在临界点随机化，并重新核算原假设下的拒绝概率。[^1][^2]

## 与极大似然估计的关系

若原假设内和整个参数空间内的[极大似然估计量（Maximum likelihood estimator）](Maximum-likelihood-estimator.md)分别为 $\hat\theta_0,\hat\theta$，那么 $\Lambda(x)=L_x(\hat\theta_0)/L_x(\hat\theta)$。写成上确界时不要求最大点存在。[^1]

若依[因子分解定理（Factorization theorem）](Factorization-theorem.md)选定的密度满足 $L_x(\theta)=g_\theta(T(x))h(x)$，且 $0<h(x)<\infty$，则公共因子 $h(x)$ 在上下两个上确界中相消。于是 $\Lambda$ 只依赖于[充分统计量（Sufficient statistic）](Sufficient-statistic.md) $T$ 的值。[^1][^2]

## 例：平移指数分布

设 $X_i=\theta+Y_i$，$1\le i\le n$，$\theta\in\mathbb R$，$Y_i$ 独立服从速率为 $1$ 的指数分布。检验 $H_0:\theta\le\theta_0$ 对 $H_1:\theta>\theta_0$。令 $m=\min_i x_i$。以包含端点的密度版本计算，[^2]
$$
L_x(\theta)=e^{-\sum_i x_i+n\theta}\mathbf1_{\{\theta\le m\}} .
$$
全模型和受限模型的最大点分别为 $m$ 和 $\min(m,\theta_0)$，于是
$$
\Lambda(x)=e^{-n(m-\theta_0)_+}.
$$
这里 $u_+=\max(u,0)$。当 $m>\theta_0$ 时，$\Lambda$ 随 $m$ 严格递减。给定 $0<\alpha<1$，拒绝域可写成
$$
\Lambda(x)<\alpha
\quad\Longleftrightarrow\quad
m>\theta_0+\frac{\log(1/\alpha)}n.
$$
由独立性，$P_\theta(m>\theta+t)=e^{-nt}$ 对 $t\ge0$ 成立。因此当 $\theta\le\theta_0$ 时，
$$
P_\theta\!\left(m>\theta_0+\frac{\log(1/\alpha)}{n}\right)
=\alpha e^{n(\theta-\theta_0)}\le\alpha.
$$
在边界 $\theta=\theta_0$ 处取等号，所以检验大小恰为 $\alpha$。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§6.4.1，Likelihood ratio tests，第 428–429 页，式 (6.59)–(6.62) 和 Definition 6.6。

[^2]: 个人笔记，*数理统计补充·假设检验部分*，§6，PDF 第 24–25 页，广义似然比的两种写法、例 17 和 TH7。例 17 的拒绝方向按受限似然在分子的约定重新推导。

[^3]: University of California, Berkeley，STAT 135，[Likelihood Ratio Test and Neyman–Pearson Lemma](https://stat135.berkeley.edu/fall-2026/Modules/19-LikelihoodNPLemma.html)，Definition 2，The Generalized Likelihood Ratio Test，采用两倍对数似然差。

[^4]: L. L. Scharf、B. Friedlander，[Matched Subspace Detectors](https://mssc.mu.edu/~daniel/mscs6960/spring2010/ScharfFriedlanderTSP94.pdf#page=4)，*IEEE Transactions on Signal Processing* 42(8)，1994，§IV，式 (4.5) 处的 GLRT 缩写。
