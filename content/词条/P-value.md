---
title: "p 值（p-value）"
aliases: ["p 值", "p-value", "显著性概率", "Observed significance level", "p value", "P值"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



同一份数据在 $10\%$ 的水平上会触发拒绝，在 $1\%$ 的水平上可能不会。把拒绝域从小到大依次排列，样本第一次被纳入时的临界水平给出 p 值的含义。

## 定义

给定一族嵌套的非随机化拒绝域 $R_\alpha$，满足 $\alpha\le\alpha'$ 时 $R_\alpha\subseteq R_{\alpha'}$，且 $\sup_{P\in\mathcal P_0}P(X\in R_\alpha)\le\alpha$。定义
$$
p(x)=\inf\bigl(\{\alpha\in(0,1):x\in R_\alpha\}\cup\{1\}\bigr).
$$
使用下确界可以包括临界水平本身不拒绝的情况。[^1][^2]

## 为什么原假设下偏小的值不常见

对任意 $P\in\mathcal P_0$ 及 $0\le u\le1$，有 $P(p(X)\le u)\le u$。

> [!proof]- 证明
> 当 $u<1$ 时，对每个 $u<v<1$，事件 $\{p(X)\le u\}$ 都包含在 $\{X\in R_v\}$ 中。故其概率至多为 $v$。令 $v\downarrow u$ 即可。取 $u=1$ 时结论显然。

## 离散数据的跳跃

在[势函数（Power function）](Power-function.md)的五次试验中，取右尾，当观察到 $K=4$ 时，
$$
p_{\rm obs}=\sup_{p\le1/2}P_p(K\ge4)
=\frac{5+1}{32}=0.1875.
$$
当 $K=5$ 时变为 $1/32$。在 $p=1/2$ 下，这个非随机化 p 值小于等于 $0.05$ 的概率只有 $1/32$。等号未必成立。整个计算固定原假设下的分布，并未给原假设本身赋予后验概率。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。第 127 页，Example 2.29。

[^2]: 个人笔记，*数理统计补充·假设检验部分*。PDF 第 1 页，p 值与检验大小。
