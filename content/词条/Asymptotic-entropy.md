---
title: "随机游走的渐近熵（Asymptotic entropy of a random walk）"
aliases:
  - "随机游走的渐近熵"
  - "Asymptotic entropy of a random walk"
  - "渐近熵"
  - "Asymptotic entropy"
  - "有界调和函数"
  - "Bounded harmonic function"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



设 $X_1,X_2,\ldots$ 为离散群 $G$ 中独立同分布的随机变量，且 $H(X_1)<\infty$。乘积所在位置的熵除以步数有一个极限。[^1]

## 定义

记 $S_n=X_1\cdots X_n$，$a_n=H(S_n)$，$a_0=0$。独立乘积满足 $a_{m+n}\le a_m+a_n$，故
$$
h=\lim_{n\to\infty}a_n/n=\inf_{n\ge1}a_n/n .
$$
原书记为 $H(G,X)$，还利用熵的不等式说明 $a_n$ 为凹序列，从而比值单调不增。

## 有界调和函数

若步长分布的支集生成 $G$，原书给出以下等价关系。$h>0$ 当且仅当存在非常数有界函数 $f:G\to\mathbb R$，满足
$$
f(g)=\mathbb E f(X_1g)\quad(g\in G).
$$
这里固定为左乘。在非交换群中要留意乘法顺序。

## 例

若 $G$ 有限，由[Shannon 熵（Shannon entropy）](Shannon-entropy.md)的上界有 $a_n\le\log|G|$，故 $h=0$。在整数加法群上作步长为 $\pm1$ 的随机游走，经过 $n$ 步最多有 $n+1$ 个位置，所以 $h=0$。即使 $G$ 无限，每步平均新增的位置信息仍可趋于零。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.8，第 625–627 页，Proposition 4.8.3 及此前的独立乘积熵讨论。
