---
title: "Bayes 估计量（Bayes estimator）"
aliases: ["Bayes 估计量", "Bayes estimator", "贝叶斯估计", "贝叶斯估计量", "先验分布", "Prior distribution", "后验分布", "Posterior distribution", "后验均值", "Posterior mean", "共轭先验", "Conjugate prior", "后验中位数", "Posterior median", "Bayes 行动", "Bayes action"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在点估计问题中，使 Bayes 风险达到最小的决策规则称为 Bayes 估计量（Bayes estimator）。可先对每个观测值考察后验分布下的期望损失，从而求出该估计量。[^1]

## 定义

参数空间 $\Theta$ 上的概率测度 $\Pi$ 称为先验分布（prior distribution）。设给定 $\theta$ 的样本分布关于共同的 $\sigma$-有限测度 $\nu$ 有密度 $f_\theta(x)$，且 $(x,\theta)\mapsto f_\theta(x)$ 联合可测。固定 $x$ 后，$\theta\mapsto f_\theta(x)$ 是[似然函数（Likelihood function）](Likelihood-function.md)。记样本的边缘密度为 $m(x)=\int_\Theta f_t(x)\,\Pi(dt)$。当 $0<m(x)<\infty$ 时，参数给定 $X=x$ 的条件分布称为后验分布（posterior distribution），可取为[^1]
$$
\Pi(d\theta\mid x)=\frac{f_\theta(x)\Pi(d\theta)}{\int f_t(x)\,\Pi(dt)} .
$$
给定行动空间 $\mathcal A$ 和非负联合可测的损失函数 $L(\theta,a)$。在给定 $x$ 时使后验期望损失最小的行动叫作 Bayes 行动（Bayes action）。若对样本边缘分布几乎所有的 $x$ 都能作可测选择 $\delta_\Pi(x)$，则[^1]
$$
\delta_\Pi(x)\in\operatorname*{arg\,min}_{a\in\mathcal A}
\int L(\theta,a)\,\Pi(d\theta\mid x).
$$
这个规则最小化按先验平均的[风险函数（risk function）](Statistical-risk.md)。在估计问题中，它就是一个 Bayes 估计量。[^1]

> [!proof]- 证明
> 对任意可测的决策规则 $\delta$，由 [Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md) 和上面的后验公式，
> $$
> \begin{aligned}
> r(\Pi,\delta)
> &=\int_\Theta\int_{\mathcal X}L(\theta,\delta(x))f_\theta(x)\,\nu(dx)\,\Pi(d\theta)\\
> &=\int_{\mathcal X}\!\left[\int_\Theta L(\theta,\delta(x))\,\Pi(d\theta\mid x)\right]m(x)\,\nu(dx).
> \end{aligned}
> $$
> 其中 $0<m(x)<\infty$ 在边缘分布下几乎必然成立，因为 $\int m\,d\nu=1$。把每个 $x$ 处方括号内的量减到最小，便得到 $r(\Pi,\delta_\Pi)\le r(\Pi,\delta)$。

## 平方误差损失与绝对误差损失

设 $\theta$ 和行动 $a$ 都是实数，允许取任意 $a\in\mathbb R$。若后验二阶矩有限，记后验均值（posterior mean）为 $m_x=\mathbb E[\theta\mid X=x]$，则平方误差损失的后验期望为[^1][^3][^4]
$$
\mathbb E[(\theta-a)^2\mid X=x]=\operatorname{Var}(\theta\mid X=x)+(a-m_x)^2,
$$
故唯一的最小点是 $a=m_x$。若采用绝对误差损失（absolute error loss）$|\theta-a|$，且后验一阶绝对矩有限，则所有后验中位数（posterior medians）恰为全部最小点。[^3][^4]

> [!proof]- 证明
> 令 $H(a)=\int|\theta-a|\,\Pi(d\theta\mid x)$。差商的绝对值不超过 $1$。由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)，这个凸函数的左右导数分别为
> $$
> H'_-(a)=2\Pi(\theta<a\mid x)-1,\qquad
> H'_+(a)=2\Pi(\theta\le a\mid x)-1.
> $$
> 最小点条件 $H'_-(a)\le0\le H'_+(a)$ 等价于 $\Pi(\theta<a\mid x)\le1/2\le\Pi(\theta\le a\mid x)$，这正是中位数的定义。

## 例：Poisson 分布与 Gamma 先验

给定抽样模型，若从某个先验分布族出发，更新得到的后验分布仍属于同一族，就称该族给出共轭先验（conjugate prior）。[^1][^2]

给定 $\theta>0$，设 $X_1,\ldots,X_n$ 条件独立同分布于 $\operatorname{Pois}(\theta)$。取形状为 $a>0$、速率为 $b>0$ 的 [Gamma 分布（Gamma distribution）](Common-probability-distributions.md)为先验。Shao 的 Example 4.1 用尺度 $\gamma$，此处 $b=1/\gamma$。先验密度与似然相乘得到
$$
\pi(\theta\mid x)\propto
\theta^{a+\sum_{i=1}^n x_i-1}e^{-(b+n)\theta},\qquad \theta>0.
$$
因此后验分布是形状为 $a+\sum_i x_i$、速率为 $b+n$ 的 Gamma 分布。在平方误差损失下，估计 $\theta$ 的 Bayes 估计量为
$$
\frac{a+\sum_iX_i}{b+n}
=\frac{b}{b+n}\frac ab+\frac n{b+n}\bar X .
$$
这个式子把后验均值写成先验均值 $a/b$ 与样本均值 $\bar X$ 的加权平均。$n=1$ 时即为 Shao 的 Example 4.1 中 $j=1$ 的公式。[^1][^2]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§4.1.1，第 231–235 页，Theorem 4.1、Definition 4.1、式 (4.3)–(4.5)、Example 4.1 和 conjugate prior。§4.1.3 第 239 页给出 Bayes rule 与 Bayes estimator 的关系。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，PDF 第 39–42 页，第 11 节，后验分布、二项分布与 Beta 先验、Poisson 分布与 Gamma 先验。

[^3]: Duke University，STA 611，§7.4，Bayes Estimators，2018 年秋，平方与绝对误差损失下的 posterior mean 和 posterior median。

[^4]: Erik Sudderth，[Introduction to Machine Learning，Lecture 6](https://cs.brown.edu/courses/cs195-5/spring2012/lectures/2012-02-14_bayesModels.pdf#page=6)，Brown University，2012 年春，第 6 张幻灯片，Optimal Bayesian Estimators。
