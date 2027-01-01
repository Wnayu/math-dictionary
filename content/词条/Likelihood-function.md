---
title: "似然函数（Likelihood function）"
aliases: ["似然函数", "Likelihood function", "对数似然", "Log-likelihood", "似然比", "Likelihood ratio"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



固定参数时，$f_\theta(x)$ 给出样本的概率密度。固定观测值 $x$，把同一个式子看作参数 $\theta$ 的函数，就得到似然函数（likelihood function）。[^1][^2]

## 定义

设[统计模型（Statistical model）](Statistical-model.md) $\{P_\theta:\theta\in\Theta\}$ 由同一个 $\sigma$-有限测度 $\nu$ 控制。选定各参数下的样本密度 $f_\theta=dP_\theta/d\nu$，对观测值 $x$，定义
$$
L_x:\Theta\longrightarrow[0,\infty],\qquad L_x(\theta)=f_\theta(x).
$$
对数似然函数（log-likelihood function）是 $\ell_x(\theta)=\log L_x(\theta)$，约定 $\log 0=-\infty$。若 $X_1,\ldots,X_n$ 独立，且选用各项密度 $f_{\theta,i}$ 的乘积作为联合密度，则在各项取值有限时[^1]
$$
L_x(\theta)=\prod_{i=1}^n f_{\theta,i}(x_i),\qquad
\ell_x(\theta)=\sum_{i=1}^n\log f_{\theta,i}(x_i).
$$

## 似然比

比较两个参数 $\theta_1,\theta_0$ 时，在 $0<L_x(\theta_0)<\infty$ 处，似然比（likelihood ratio）可写为 $L_x(\theta_1)/L_x(\theta_0)$。若 $P_{\theta_1}\ll P_{\theta_0}$，这个比值在 $P_{\theta_0}$ 下几乎处处等于[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md) $dP_{\theta_1}/dP_{\theta_0}$。[^3] 复合假设下两个上确界的比见[似然比检验（Likelihood ratio test）](Likelihood-ratio-test.md)。

## 例：Bernoulli 样本与成功次数

独立进行五次成功概率为 $p$ 的 Bernoulli 试验。指定结果 $10110$ 的似然与只记录成功次数 $K=3$ 的似然分别是
$$
L_1(p)=p^3(1-p)^2,\qquad L_2(p)=10p^3(1-p)^2.
$$
在 $0<p,q<1$ 上，$L_1(p)/L_1(q)=L_2(p)/L_2(q)$。常数 $10$ 改变了观测事件的概率，在两个参数值的似然比中则相消。这也是[因子分解定理（Factorization theorem）](Factorization-theorem.md)中可以提取与参数无关因子的原因。

对 $p$ 积分，$\int_0^1 L_1(p)\,dp=1/60$。似然本身没有给出参数上的概率分布。若要得到后验分布，还须指定先验并归一化，见[Bayes 估计量（Bayes estimator）](Bayes-estimator.md)。例如在 $(0,1)$ 上取均匀先验，后验密度为 $60p^3(1-p)^2$，即 $\operatorname{Beta}(4,3)$ 的密度。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§4.4，第 274–275 页，Definition 4.3(i)、式 (4.51) 前的 log-likelihood function 和 Example 4.29。§6.4.1，第 428 页，式 (6.60)–(6.61) 及 Definition 6.6。

[^2]: 个人笔记，*An Excursion through Maximum Likelihood Estimation*，2025 年 3 月，Definition 1.0.2，第 2 页，Example 1.1.1，第 4 页。

[^3]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，§6.1，Likelihood Ratios，第 85–86 页。
