---
title: "McDiarmid 不等式（McDiarmid’s inequality）"
aliases:
  - "McDiarmid 不等式"
  - "McDiarmid’s inequality"
  - "有界差分不等式"
  - "Bounded differences inequality"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若相互独立的输入中只改动一项，函数值的变化至多为已知常数，就可以估计函数值偏离其均值的概率。[^1]

## 不等式

设 $X_1,\ldots,X_n$ 独立，$Z=f(X_1,\ldots,X_n)$，$f$ 为有界实值可测函数。若只改变第 $k$ 个坐标时，函数值之差的绝对值不超过 $c_k$，且 $v=\sum_kc_k^2>0$，则
$$
\mathbb P(|Z-\mathbb EZ|\ge t)\le2\exp(-2t^2/v),\qquad t>0.
$$

> [!proof]- 证明思路
> 逐个揭示输入，令 $M_k=\mathbb E(Z\mid X_1,\ldots,X_k)$，$M_0=\mathbb EZ$。固定前 $k-1$ 个输入后，对其余未来变量取平均不会放大第 $k$ 个坐标的振幅，故 $M_k-M_{k-1}$ 的条件分布位于长度至多 $c_k$ 的区间内，条件均值为零。
>
> 用[Hoeffding 不等式（Hoeffding inequality）](Hoeffding-inequality.md)中的指数矩估计。具体地，对中心化且取值区间长度不超过 $c_k$ 的变量 $D$，令 $h(\lambda)=\log\mathbb E e^{\lambda D}$。则 $h(0)=h'(0)=0$，$h''(\lambda)$ 为按 $e^{\lambda D}$ 重新加权后的方差，不超过 $c_k^2/4$，因为变量到区间中点的距离至多为 $c_k/2$。积分两次，得到条件指数矩至多为 $\exp(\lambda^2 c_k^2/8)$。与[Azuma 不等式（Azuma’s inequality）](Azuma-inequality.md)的证明一样逐步迭代，并取 $\lambda=4t/v$，再把两个单侧界相加。

## 离散立方体上的尺度

在 $\{-1,1\}^n$ 上取独立等概率坐标。对欧氏距离为 $1$-Lipschitz 的函数可取 $c_k=2$，所以这个估计给出 $\sqrt n$ 尺度。若函数还凸，[Talagrand 集中不等式（Talagrand’s concentration inequality）](Talagrand-concentration.md)给出与维数无关的中位数偏差估计。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.5，第 424–425 页，第 424 页节首与 Talagrand 不等式的比较。以下给出独立输入的有界差分形式。
