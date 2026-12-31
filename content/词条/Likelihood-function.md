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



同一式子 $p^3(1-p)^2$，固定 $p$ 时给出某个指定的五次试验结果的概率。把数据固定为这五个数，改变 $p$，得到的就是一条似然曲线。

## 定义

设[统计模型（Statistical model）](Statistical-model.md) $\{P_\theta:\theta\in\Theta\}$ 由同一 $\sigma$ 有限测度 $\nu$ 控制。指定一组联合密度版本 $f_\theta=dP_\theta/d\nu$，对观测值 $x$，定义
$$
L_x:\Theta\longrightarrow[0,\infty],\qquad L_x(\theta)=f_\theta(x).
$$
对数似然（log-likelihood）为 $\ell_x(\theta)=\log L_x(\theta)$，约定 $\log 0=-\infty$。对独立观测，联合密度分解成乘积，对数似然相应地化成和。[^1]

## 只观察成功次数

独立进行五次成功概率为 $p$ 的 Bernoulli 试验。指定结果 $10110$ 的似然与只记录成功次数 $K=3$ 的似然分别是
$$
L_1(p)=p^3(1-p)^2,\qquad L_2(p)=10p^3(1-p)^2.
$$
在 $0<p,q<1$ 上，$L_1(p)/L_1(q)=L_2(p)/L_2(q)$。常数 $10$ 改变了观测事件的概率，却不改变两个参数值之间的相对支持程度。这也是[因子分解定理（Factorization theorem）](Factorization-theorem.md)中可以提取与参数无关因子的原因。

对 $p$ 积分，$\int_0^1 L_1(p)\,dp=1/60$。似然本身没有给出参数上的概率分布。若要得到后验分布，还须指定先验并归一化，见[Bayes 估计量（Bayes estimator）](Bayes-estimator.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 4.3(i)，第 274 页，Example 4.29。
