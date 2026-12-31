---
title: "Delta 方法（Delta method）"
aliases: ["Delta 方法", "Delta method", "δ 方法", "德尔塔方法", "二阶 Delta 方法", "Second-order delta method"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



估计量经非线性变换后，局部斜率决定误差放大多少。斜率为零时，还要考察曲率。

## 一阶展开

设 $T_n$ 为 $d$ 维随机向量，$a_n>0$ 趋于无穷，$a_n(T_n-\theta)\Rightarrow Z$。若 $g:\mathbb R^d\to\mathbb R^k$ 在 $\theta$ 可微，则
$$
a_n\{g(T_n)-g(\theta)\}\Rightarrow Dg(\theta)Z .
$$
标量值情形见 Shao，多维结论逐分量展开后联合应用[连续映射定理（Continuous mapping theorem）](Continuous-mapping-theorem.md)。[^1]

> [!proof]- 证明
> 依分布收敛给出 $a_n(T_n-\theta)=O_P(1)$，从而 $T_n-\theta=o_P(1)$。可微性意味着余项除以 $\|T_n-\theta\|$ 依概率趋于零，分母为零时令商为零。乘回 $a_n\|T_n-\theta\|$ 后余项为 $o_P(1)$。对线性部分应用连续映射定理，再用[Slutsky 定理（Slutsky theorem）](Slutsky-theorem.md)。

## Bernoulli 样本的对数优势

设 $0<p<1$，$\hat p=\bar X$，$g(p)=\log(p/(1-p))$。由于 $g'(p)=1/[p(1-p)]$，
$$
\sqrt n\{g(\hat p)-g(p)\}\Rightarrow N\!\left(0,\frac1{p(1-p)}\right).
$$
把 $p$ 换成 $\hat p$，内点样本给出的近似标准误为 $1/\sqrt{n\hat p(1-\hat p)}$。当 $\hat p=0$ 或 $1$，对数优势没有有限值。为表述上面的极限定理，可以在该事件上另设一个有限值，因为事件概率为 $p^n+(1-p)^n\to0$。[^2]

## 当一阶项消失

若 $g(t)=t^2$ 且 $\sqrt n T_n\Rightarrow Z\sim N(0,1)$，则 $\sqrt n T_n^2\to0$ 依概率成立，而 $nT_n^2\Rightarrow Z^2\sim\chi^2_1$。取 $n$ 这个尺度保留了第一个非零项。[^1]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Theorem 1.12，式 (1.76)–(1.78)，第 60–61 页。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 37 页，例 29。
