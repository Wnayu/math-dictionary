---
title: "单调似然比（Monotone likelihood ratio）"
aliases: ["单调似然比", "Monotone likelihood ratio", "MLR", "Karlin–Rubin 定理", "Karlin–Rubin theorem"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



[Neyman–Pearson 引理（Neyman–Pearson lemma）](Neyman-Pearson-lemma.md)为一对给定的分布选出最强检验。若所有同方向的参数对都以同一方式给样本排序，就有机会用一个拒绝域同时处理一整类备择。

## 定义

设实参数族在共同支撑上具有正密度 $f_\theta$。若对任意 $\theta_2>\theta_1$，比值 $f_{\theta_2}(x)/f_{\theta_1}(x)$ 都可写成统计量 $T(x)$ 的非减函数，则称该族关于 $T$ 有单调似然比。这里给出共同支撑情形。[^1][^2]

## 单侧检验

检验 $H_0:\theta\le\theta_0$ 对 $H_1:\theta>\theta_0$。在上述条件下，取
$$
\varphi_*(x)=\mathbf1_{\{T(x)>c\}}+\gamma\mathbf1_{\{T(x)=c\}},
\qquad E_{\theta_0}\varphi_*=\alpha,\qquad 0<\alpha<1 .
$$
它是水平 $\alpha$ 的一致最强检验。[^1]

> [!proof]- 证明
> 对 $\theta_1<\theta_2$，在 $P_{\theta_1}$ 下记似然比为 $r(T)$。因 $E_{\theta_1}r(T)=1$，
> $$
> E_{\theta_2}\varphi_*-E_{\theta_1}\varphi_*
> =\operatorname{Cov}_{\theta_1}(r(T),\varphi_*(T))\ge0.
> $$
> 这里把阈值规则看作 $T$ 的函数。取独立同分布的副本 $T'$，协方差的两倍等于 $E[(r(T)-r(T'))(\varphi_*(T)-\varphi_*(T'))]$，被积函数非负。因此原假设下的最大误拒概率在 $\theta_0$ 达到。
>
> 对每个固定的 $\theta>\theta_0$，阈值规则按似然比从大到小取样本点，相同比值上如何分配剩余拒绝概率不影响势。由 Neyman–Pearson 引理，它在 $E_{\theta_0}\varphi\le\alpha$ 的检验中最强。原问题的水平限制蕴含此限制，故结论对每个备择同时成立。

## 二项族

若 $K\sim\operatorname{Bin}(n,p)$ 且 $0<p_1<p_2<1$，似然比为
$$
\left(\frac{1-p_2}{1-p_1}\right)^n
\left(\frac{p_2(1-p_1)}{p_1(1-p_2)}\right)^K.
$$
第二个括号大于一，故应从最大的成功次数开始选取拒绝域。具体数值见[势函数（Power function）](Power-function.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 6.2，Theorem 6.2(i)，式 (6.11)，第 397–399 页。

[^2]: 个人笔记，*数理统计补充·假设检验部分*。PDF 第 12–14 页，单调似然比与二项族。
