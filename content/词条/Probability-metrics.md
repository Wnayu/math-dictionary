---
title: "概率度量（Probability metrics）"
aliases: ["概率度量", "Probability metrics", "Ky Fan度量", "Ky Fan metric", "Lévy度量", "Lévy metric"]
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一枚公平硬币的结果记为 $X\in\{0,1\}$。取 $Y=1-X$，两者分布完全相同，每次观测却都有 $|X-Y|=1$。要衡量两者的距离，须先选定比较对象。[^1]

## Ky Fan 度量

对同一概率空间上的实值[随机变量（Random variable）](Random-variable.md)，定义
$$
d_{\mathrm{KF}}(X,Y)
=\inf\{\varepsilon>0:P(|X-Y|>\varepsilon)\le\varepsilon\}.
$$
同一个 $\varepsilon$ 同时限制偏差大小和例外集的概率。这个函数在原变量上是伪度量（pseudometric）。把几乎必然相等的变量识别后得到度量，其收敛恰为[依概率收敛（Convergence in probability）](Convergence-of-random-variables.md)。[^1]

> [!proof]- 证明
> 固定任意 $\eta>0$。若 $d_{\mathrm{KF}}(X,Y)<\eta$，就有一个小于 $\eta$ 的可行阈值，因而 $P(|X-Y|>\eta)<\eta$。令 $\eta\downarrow0$ 可见零距离等价于几乎必然相等。对称性直接来自绝对值。取分别严格大于 $d_{\mathrm{KF}}(X,Y)$ 和 $d_{\mathrm{KF}}(Y,Z)$ 的 $a,b$，则
> $$
> P(|X-Z|>a+b)\le P(|X-Y|>a)+P(|Y-Z|>b)\le a+b .
> $$
> 从上方逼近两个距离即得三角不等式。
>
> 若距离趋零，则对任意 $0<\eta<\delta$，充分大时 $P(|X_n-X|>\delta)\le P(|X_n-X|>\eta)<\eta$，再令 $\eta$ 趋零。反过来，依概率收敛保证每个固定的正阈值最终都可行。

同样可以使用 $d(X,Y)=E[1\wedge|X-Y|]$。截断的三角不等式保证它在上述商空间上是度量。对 $0<t\le1$，
$$
tP(|X-Y|>t)\le d(X,Y)\le t+P(|X-Y|>t).
$$
所以它也刻画依概率收敛。Durrett 习题中的另一写法用 $s/(1+s)$ 代替 $1\wedge s$。当 $s\ge0$，前者介于后者的一半与后者之间。[^1]

## Lévy 度量

对实直线上的分布函数 $F,G$，定义
$$
d_{\mathrm L}(F,G)=\inf\{\varepsilon>0:\quad
F(x-\varepsilon)-\varepsilon\le G(x)\le F(x+\varepsilon)+\varepsilon
\ \text{对所有 }x\in\mathbb R\}.
$$
这是分布函数的度量。若 $X,Y$ 的分布函数分别为 $F,G$，则任一共同实现都给出
$$
d_{\mathrm L}(F,G)\le d_{\mathrm{KF}}(X,Y).
$$
因此开头的硬币例子给出严格不等式 $0<1$。[^1]

> [!proof]- 证明
> 交换两函数的角色并把自变量平移相应的阈值，得到对称性。将相邻两对函数的不等式依次代入，两个水平偏移和两个竖直偏移分别相加，可知任意两个可行阈值的和对首尾两函数可行，从而有三角不等式。若距离为零，在 $F$ 的每个连续点让阈值趋零即得 $F=G$，再由右连续性推广到全直线。相同函数的距离显然为零。
>
> 若 $\varepsilon$ 对 Ky Fan 距离可行，在事件 $\{|X-Y|\le\varepsilon\}$ 上有
> $$
> X\le x-\varepsilon\ \Longrightarrow\ Y\le x\ \Longrightarrow\ X\le x+\varepsilon.
> $$
> 余下的事件概率至多为 $\varepsilon$，故 $\varepsilon$ 对 Lévy 距离也可行。取下确界得到结论。

## 两个距离的直接比较

设 $X$ 为公平硬币，$Y=1-X$。二者分布相同，故分布间的 Lévy 距离为零。但 $|X-Y|=1$ 恒成立，对每个 $0<\varepsilon<1$ 都有 $P(|X-Y|>\varepsilon)=1>\varepsilon$。给定这种耦合时，Ky Fan 距离为 $1$。

## 移动一个原子

设 $F_n,F$ 分别为 $\delta_{1/n}$ 和 $\delta_0$ 的分布函数，则 $d_{\mathrm L}(F_n,F)=1/n$。用两个常量在同一空间实现可得上界，而在 $x=0$ 处，小于 $1/n$ 的阈值都使 $1\le F_n(\varepsilon)+\varepsilon$ 失败。相比之下，$\sup_x|F_n(x)-F(x)|$ 恒为一。

一般地，$d_{\mathrm L}(F_n,F)\to0$ 等价于[测度的弱收敛（Weak convergence of measures）](Weak-convergence-of-measures.md) $F_n\Rightarrow F$。若 $F$ 连续，弱收敛还蕴含分布函数一致收敛。[^1]

> [!proof]- 收敛判据的证明
> 距离趋零时，在 $F$ 的每个连续点用定义的上下界夹逼，即得 $F_n(x)\to F(x)$。反向利用实直线上的[Skorohod 表示定理（Skorohod representation theorem）](Skorohod-representation-theorem.md)，在同一空间构造分布为 $F_n,F$ 的 $Y_n,Y$，使 $Y_n\to Y$ 几乎必然。于是 $d_{\mathrm L}(F_n,F)\le d_{\mathrm{KF}}(Y_n,Y)\to0$。
>
> 若 $F$ 连续，则它在实直线上一致连续，这是由于两端有有限极限，而任意紧区间上连续函数一致连续。对可行阈值 $a$，定义给出 $\sup_x|F_n(x)-F(x)|\le a+\sup_{|x-y|\le a}|F(x)-F(y)|$，令阈值随 $n$ 趋零即可。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日。习题 2.3.6、3.2.6–3.2.9，第 74、124 页。证明由定义及实直线上的表示定理推导。
