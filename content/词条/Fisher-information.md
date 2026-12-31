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



若参数在真值附近稍有改变，哪些观测的似然会剧烈变化？得分函数记录每个观测处对数似然的局部斜率，Fisher 信息对这个随机斜率的平方取平均。

## 定义

对开集 $\Theta\subset\mathbb R^d$ 上的密度族，设 $f_\theta$ 在共同支撑上为正且对参数可微。得分向量与信息矩阵分别为
$$
S_\theta(X)=\nabla_\theta\log f_\theta(X),\qquad
I_X(\theta)=E_\theta[S_\theta(X)S_\theta(X)^{\mathsf T}].
$$
假定各分量二阶可积。若可在 $\int f_\theta\,d\nu=1$ 中逐分量求导，则 $E_\theta S_\theta=0$。此时它也是得分向量的协方差矩阵。进一步假定密度二次可微，二阶导数可移入积分且相关期望存在，则
$$
I_X(\theta)=-E_\theta[\nabla_\theta^2\log f_\theta(X)].
$$
最后一个等号来自对 $\log f$ 求两次导数后利用 $\int\nabla^2 f_\theta\,d\nu=0$。[^1]

## 独立样本的信息为什么相加

由[似然函数（Likelihood function）](Likelihood-function.md)的乘积形式，独立样本的总得分是各项得分之和。独立且均值为零使交叉项期望消失，所以独立同分布样本有 $I_n=nI_1$。[^1]

对 $X\sim\operatorname{Bernoulli}(p)$，$0<p<1$，
$$
S_p(X)=\frac{X-p}{p(1-p)},\qquad I_1(p)=\frac1{p(1-p)}.
$$
若改用对数优势 $\eta=\log(p/(1-p))$，则 $dp/d\eta=p(1-p)$，故 $I_1(\eta)=I_1(p)(dp/d\eta)^2=p(1-p)$。比较信息量之前要固定参数的尺度。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。式 (3.3)、(3.5)、(3.7)，Proposition 3.1，第 169–170 页。
