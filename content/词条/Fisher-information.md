---
title: "Fisher 信息（Fisher information）"
aliases: ["Fisher 信息", "Fisher information", "费希尔信息", "得分函数", "Score function", "信息矩阵", "Fisher information matrix"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对一维参数，得分函数（score function）是对数似然关于参数的导数。Fisher 信息（Fisher information）是该导数平方的期望。它出现在无偏估计量的方差下界中，见[Cramér–Rao 不等式（Cramér–Rao inequality）](Cramer-Rao-inequality.md)。[^1][^2]

## 定义

设 $\Theta\subset\mathbb R^d$ 为开集，$X$ 在参数 $\theta$ 下相对于同一测度 $\nu$ 有密度 $f_\theta$。以下假定有固定可测集 $A$，各 $f_\theta$ 在 $A$ 上严格为正、有限且对 $\theta$ 可微，在 $A$ 外为零。梯度写成列向量。得分函数及 Fisher 信息矩阵（Fisher information matrix）定义为[^1]
$$
S_\theta(X)=\nabla_\theta\log f_\theta(X),\qquad
I_X(\theta)=E_\theta[S_\theta(X)S_\theta(X)^{\mathsf T}].
$$
假定得分函数的各分量二阶可积。若可在 $\int f_\theta\,d\nu=1$ 中逐分量求导，则 $E_\theta S_\theta=0$。此时 $I_X(\theta)$ 也是 $S_\theta(X)$ 的协方差矩阵。进一步假定密度对参数二次可微，对每个一阶偏导数的积分仍可在积分号下求导，且以下各项可积，则
$$
I_X(\theta)=-E_\theta[\nabla_\theta^2\log f_\theta(X)].
$$
最后一个等号来自对 $\log f$ 求两次导数后利用 $\int\nabla^2 f_\theta\,d\nu=0$。[^1]

## 独立样本的 Fisher 信息

若 $X_1,\ldots,X_n$ 独立，其[似然函数（Likelihood function）](Likelihood-function.md)为各项似然的乘积。联合样本的得分函数是各项得分函数 $S_{\theta,i}$ 之和。若每项得分的期望都为零，则 $i\ne j$ 时 $E_\theta[S_{\theta,i}S_{\theta,j}^{\mathsf T}]=0$，所以[^1]
$$
I_{(X_1,\ldots,X_n)}(\theta)=\sum_{i=1}^n I_{X_i}(\theta).
$$
若还同分布，记单次观测的信息为 $I_1$，则 $I_n=nI_1$。

## 重新参数化

若 $\theta=\psi(\eta)$ 是可微的参数变换，令 $J_{ij}=\partial\psi_i/\partial\eta_j$。由链式法则，关于 $\eta$ 的得分为 $J^{\mathsf T}S_{\psi(\eta)}(X)$，故关于 $\eta$ 的信息矩阵为 $J^{\mathsf T} I_X(\psi(\eta))J$。[^1]

对 $X\sim\operatorname{Bernoulli}(p)$，$0<p<1$，
$$
S_p(X)=\frac{X-p}{p(1-p)},\qquad I_1(p)=\frac1{p(1-p)}.
$$
若改用 Bernoulli 分布的自然参数 $\eta=\log(p/(1-p))$，则 $dp/d\eta=p(1-p)$，关于 $\eta$ 的信息变为 $p(1-p)$。此时得分函数是 $X-p$。

一般地，在[指数族（Exponential family）](Exponential-family.md)的自然参数空间内部，若 $f_\eta(x)=\exp\{\eta^{\mathsf T}T(x)-\zeta(\eta)\}h(x)$，则 $\nabla\zeta(\eta)=E_\eta T(X)$。对对数密度求导可得[^1][^3]
$$
S_\eta(X)=T(X)-E_\eta T(X),\qquad I_X(\eta)=\operatorname{Cov}_\eta(T(X)).
$$

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§3.1.3，第 169–171 页，式 (3.3)、(3.5)、Proposition 3.1、式 (3.7)、第 170 页末的重新参数化公式和 Proposition 3.2(ii)。score function 见第 292 页 Example 4.39 前。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，§8，PDF 第 18–21 页，得分函数与 Fisher 信息矩阵。

[^3]: 个人笔记，*An Excursion through Maximum Likelihood Estimation*，2025 年 3 月，Proposition 2.1.7(i)–(ii) 及证明，第 27–28 页。
