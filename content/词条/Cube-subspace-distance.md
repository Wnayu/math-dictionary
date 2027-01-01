---
title: "随机符号向量到子空间的距离（Distance of a random sign vector to a subspace）"
aliases:
  - "随机符号向量到子空间的距离"
  - "Distance of a random sign vector to a subspace"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



取独立的随机符号 $X_i$，分别以概率 $1/2$ 取 $\pm1$。若 $V$ 是 $\mathbb R^n$ 中一个固定的 $d$ 维线性子空间，则 $X=(X_1,\ldots,X_n)$ 到 $V$ 的典型距离由余维数决定。[^1]

## 二阶矩

令 $P$ 是投影到 $V^\perp$ 的正交投影矩阵，$D=\operatorname{dist}(X,V)$。由于 $P^2=P=P^{\mathsf T}$，
$$
D^2=X^{\mathsf T}PX,\qquad
\mathbb E D^2=\sum_{i,j}P_{ij}\mathbb E(X_iX_j)=\operatorname{tr}P=n-d .
$$
平方的期望不能直接替换为期望的平方。

## 偏差估计

存在绝对常数 $C,c>0$，对 $t>0$，
$$
\mathbb P(|D-\sqrt{n-d}|\ge t)\le Ce^{-ct^2}.
$$
> [!proof]- 从中位数转到平方均值
> 距离函数 $x\mapsto\|Px\|_2$ 是凸的且为 $1$-Lipschitz。由[Talagrand 集中不等式（Talagrand’s concentration inequality）](Talagrand-concentration.md)得到围绕中位数 $m$ 的双侧尾界。积分得 $\mathbb E(D-m)^2\le C_1$。在 $L^2$ 中用反三角不等式，
> $$
> |\sqrt{n-d}-m|\le\|D-m\|_2\le\sqrt{C_1}.
> $$
> 当 $t\ge2\sqrt{C_1}$ 时可将偏差阈值换成中位数处的 $t/2$。对较小的 $t$ 增大前置常数即可。

## 坐标子空间

若 $V$ 由前 $d$ 个坐标轴张成，则 $D^2=\sum_{j>d}X_j^2=n-d$ 恒成立。一般旋转后的子空间未必有这一恒等式。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.5，第 423–425 页，式 (3.23) 附近的二阶矩计算和 Proposition 3.5.1。
