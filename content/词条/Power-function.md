---
title: "势函数（Power function）"
aliases: ["势函数", "Power function", "功效函数", "检验功效", "检验水平", "Level of a test", "检验大小", "Size of a test", "一致最强检验", "Uniformly most powerful test", "UMP"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



同一个拒绝域在原假设下给出误拒的概率，在备择假设下给出正确检出的概率。把它们随参数的变化画在同一条曲线上，便得到势函数。

## 定义

设 $\varphi$ 是一个[假设检验（Hypothesis test）](Hypothesis-test.md)的检验函数。势函数及检验大小分别为
$$
\beta_\varphi(\theta)=E_\theta\varphi(X),\qquad
\operatorname{size}(\varphi)=\sup_{\theta\in\Theta_0}\beta_\varphi(\theta).
$$
大小不超过 $\alpha$ 就是水平为 $\alpha$ 的检验。若它在每个 $\theta\in\Theta_1$ 的势都不小于任何其他水平为 $\alpha$ 的检验，则称为一致最强检验。[^1]

## 五次试验的三个拒绝规则

令 $K\sim\operatorname{Bin}(5,p)$，检验 $H_0:p\le1/2$ 对 $H_1:p>1/2$。先比较两条规则。[^2]

- 仅在 $K=5$ 时拒绝，势为 $\beta_1(p)=p^5$。
- 在 $K\ge3$ 时拒绝，势为 $\beta_2(p)=p^5+5p^4(1-p)+10p^3(1-p)^2$。

用同一组独立均匀变量构造 $K(p)=\sum_{i=1}^5\mathbf1_{\{U_i\le p\}}$，可见两条曲线随 $p$ 不减。因此大小分别为 $\beta_1(1/2)=1/32$ 和 $\beta_2(1/2)=1/2$。第二条在备择下检出率较高，却没有守住同一个 $5\%$ 的上限。

若 $K=5$ 必拒绝，$K=4$ 以概率 $\gamma$ 拒绝，其余情形不拒绝，则
$$
\beta_3(p)=p^5+5\gamma p^4(1-p),\qquad
\frac{1+5\gamma}{32}=0.05.
$$
解得 $\gamma=0.12$。第三条曲线在 $p=1/2$ 处恰好达到 $0.05$。阈值规则的最优性见[单调似然比（Monotone likelihood ratio）](Monotone-likelihood-ratio.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。式 (6.1)–(6.2)，Definition 6.1，第 393–394 页，Example 2.30。

[^2]: 个人笔记，*数理统计补充·假设检验部分*。PDF 第 3–4 页，例 2 的两个拒绝域。
