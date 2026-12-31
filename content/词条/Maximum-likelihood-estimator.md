---
title: "极大似然估计量（Maximum likelihood estimator）"
aliases: ["极大似然估计量", "Maximum likelihood estimator", "极大似然估计", "最大似然估计", "MLE", "似然方程", "Likelihood equation"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



五次试验全都失败，哪一个 $p$ 最受数据支持？答案取决于是否容许 $p=0$。[^1][^2]

## 定义

给定[似然函数（Likelihood function）](Likelihood-function.md) $L_x$ 及允许取值的集合 $B$，若可测映射 $\hat\theta$ 满足
$$
\hat\theta(x)\in\operatorname*{arg\,max}_{t\in B}L_x(t)
$$
几乎处处成立，称其为相应的极大似然估计量。Shao 在定义中取 $B=\overline\Theta$，这需要给出边界上的似然值。若要求估计落在模型参数空间内，则取 $B=\Theta$。比较两个答案时须先说明约定。[^1]

## 最大值与上确界

在 $n$ 次独立 Bernoulli 试验中有 $k$ 次成功。在 $0<p<1$ 上，
$$
\ell'(p)=\frac{k}{p}-\frac{n-k}{1-p},\qquad
\ell''(p)=-\frac{k}{p^2}-\frac{n-k}{(1-p)^2}.
$$
当 $0<k<n$ 时，严格凹性给出唯一最大点 $k/n$。当 $k=0$ 时，$L(p)=(1-p)^n$ 严格递减，在开区间的上确界是 $1$，没有最大点。连续延拓到 $[0,1]$ 后，最大点是 $0$。$k=n$ 的情形对称。[^1][^2]

若真实 $p\in(0,1)$ 固定，样本比例落到边界上的概率为 $(1-p)^n+p^n$。它随 $n$ 趋于零，但每个有限样本下仍为正。[^2]

## 最大点也可能有一整段

设两个独立观测来自密度 $f_\theta(x)=e^{-|x-\theta|}/2$。最大化似然等价于最小化 $|x_1-\theta|+|x_2-\theta|$。由三角不等式，最小值是 $|x_1-x_2|$，两数之间的每一点都达到它。取中点给出一种可测选择。[^2]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 4.3(ii)，式 (4.51)，Example 4.29，第 274–275 页。

[^2]: 个人笔记，*An Excursion through Maximum Likelihood Estimation*，2025 年 3 月。Example 1.1.1，Remark 1.1.2，第 4–5 页，Figure 1.1，第 9 页。
