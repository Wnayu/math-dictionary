---
title: "Pareto 分布（Pareto distribution）"
aliases:
  - "Pareto 分布"
  - "Pareto distribution"
  - "Pareto 尾"
  - "Pareto tail"
  - "帕累托分布"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



原书用幂律描述较大观察值出现的比例。若要求从某个正下界起这一尾公式精确成立，就得到通常的 Pareto 分布。[^1]

## 定义

设 $x_m>0$、$\beta>0$。对 $x\ge x_m$，
$$
\mathbb P(X\ge x)=(x_m/x)^\beta,\qquad
f(x)=\beta x_m^\beta x^{-\beta-1}.
$$
在 $x<x_m$ 时尾概率为 $1$，密度为零。按原书[Zipf 定律（Zipf’s law）](Zipf-law.md)中的秩指数 $\alpha$ 记号，这里的 $\beta=1/\alpha$。

## 尺度与条件分布

若 $u\ge x_m$，则对 $t\ge1$，
$$
\mathbb P(X/u\ge t\mid X\ge u)=
\frac{(x_m/(tu))^\beta}{(x_m/u)^\beta}=t^{-\beta}.
$$
阈值改变后，相对于阈值的超出倍数具有相同的分布。

## 矩的存在

对 $p>0$，将 $x^p$ 乘以密度后积分，得
$$
\mathbb EX^p=
\begin{cases}
\beta x_m^p/(\beta-p),&p<\beta,\\
+\infty,&p\ge\beta.
\end{cases}
$$
因此 $\beta=1$ 时，尽管 $X$ 几乎处处有限，均值仍发散。经验数据在有限范围内呈幂律并不自动推出理论均值发散。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.7，第 438–440、443–445、449–450 页，原书幂律尾部和式 (3.34)。下文把该尾式在给定下界以上归一化。
