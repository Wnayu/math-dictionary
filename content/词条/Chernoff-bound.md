---
title: "Chernoff 界（Chernoff bound）"
aliases:
  - "Chernoff 界"
  - "Chernoff bound"
  - "Chernoff 不等式"
  - "Chernoff inequality"
  - "指数型 Markov 不等式"
  - "Exponential Markov inequality"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



为估计随机变量超过阈值的概率，可以先控制其指数矩，再选取最有利的指数参数。[^1]

## 一般形式

设 $Z$ 是实随机变量。对每个 $\lambda>0$，由于指数函数递增，由[Markov 不等式（Markov inequality）](Markov-inequality.md)可得
$$
\mathbb P(Z\ge t)\le e^{-\lambda t}\mathbb E e^{\lambda Z}.
$$
对右端取下确界就得到 Chernoff 界。只有指数矩有限的参数才给出有限估计。

## 高斯型指数矩

若对于 $\lambda>0$ 有 $\mathbb E e^{\lambda Z}\le e^{\lambda^2v/2}$，其中 $v>0$，则最小化 $-\lambda t+\lambda^2v/2$，在 $t>0$ 时得到 $\lambda=t/v$，故
$$
\mathbb P(Z\ge t)\le e^{-t^2/(2v)}.
$$
[高斯集中不等式（Gaussian concentration inequality）](Gaussian-concentration.md)中可以取 $Z=f(X)-\mathbb Ef(X)$，并由旋转论证取 $v=\pi^2L^2/4$。

## 二项计数

若 $N$ 是 $m$ 个独立的成功概率为 $p$ 的 Bernoulli 变量之和，$\mu=mp>0$，则
$$
\mathbb E e^{\lambda N}=(1+p(e^\lambda-1))^m\le e^{\mu(e^\lambda-1)}.
$$
取 $\lambda=\log 2$，得到 $\mathbb P(N\ge2\mu)\le(e/4)^\mu$。这种估计控制随机抽样的实际规模。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.5，第 424–425、429–430 页，大偏差例子和 Proposition 3.5.7 证明中的指数矩方法。§3.6，第 435 页，随机抽样直线条数的控制。
