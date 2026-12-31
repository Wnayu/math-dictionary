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



把参数限制在原假设内，最好的拟合会损失多少？若限制后仍能达到相同的似然，比值就是一。

## 定义

对参数空间 $\Theta$ 和原假设 $\Theta_0\subseteq\Theta$，在分母有限且为正的样本点上定义
$$
\Lambda(x)=\frac{\sup_{\theta\in\Theta_0}L_x(\theta)}
{\sup_{\theta\in\Theta}L_x(\theta)}\in[0,1].
$$
当 $\Lambda$ 足够小时拒绝 $H_0$，等价地，当 $-2\log\Lambda$ 足够大时拒绝。用上确界可以避免预设[极大似然估计量（Maximum likelihood estimator）](Maximum-likelihood-estimator.md)存在。离散分布要区分严格与非严格不等号，必要时在临界点随机化。[^1]

## 平移指数样本

设 $X_i=\theta+Y_i$，$Y_i$ 独立服从速率为 $1$ 的指数分布。检验 $H_0:\theta\le\theta_0$ 对 $H_1:\theta>\theta_0$。令 $m=\min_i x_i$。以包含端点的密度版本计算，[^2]
$$
L_x(\theta)=e^{-\sum_i x_i+n\theta}\mathbf1_{\{\theta\le m\}} .
$$
全模型和受限模型的最大点分别为 $m$ 和 $\min(m,\theta_0)$，于是
$$
\Lambda(x)=e^{-n(m-\theta_0)_+}.
$$
当 $m$ 大于 $\theta_0$ 越多，$\Lambda$ 越小。给定 $0<\alpha<1$，拒绝域可写成
$$
\Lambda(x)<\alpha
\quad\Longleftrightarrow\quad
m>\theta_0+\frac{\log(1/\alpha)}n.
$$
因为 $P_\theta(m>\theta+t)=e^{-nt}$ 对 $t\ge0$ 成立，原假设下的拒绝概率为 $\alpha e^{n(\theta-\theta_0)}$，在边界恰等于 $\alpha$。这一步直接校准了检验大小。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 6.6，第 428 页。

[^2]: 个人笔记，*数理统计补充·假设检验部分*。PDF 第 24–25 页，例 17 的平移指数模型，拒绝方向由比值重新推导。
