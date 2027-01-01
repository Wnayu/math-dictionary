---
title: "熵不确定性原理（Entropy uncertainty principle）"
aliases:
  - "熵不确定性原理"
  - "Entropy uncertainty principle"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



用平方模作为概率密度时，可以用熵刻画原函数与 Fourier 变换的集中程度。[^1]

## 叙述

取 $f\in\mathcal S(\mathbb R^d)$，$\|f\|_2=1$。对密度 $\rho$ 写 $h(\rho)=-\int\rho\log\rho$，约定 $0\log0=0$。由[Plancherel 定理（Plancherel theorem）](Plancherel-theorem.md)，$|f|^2$ 与 $|\widehat f|^2$ 的积分都等于一。此时
$$
h(|f|^2)+h(|\widehat f|^2)\ge0.
$$

> [!proof]- 对插值不等式求导
> 令 $q=p/(p-1)$。由[Hausdorff–Young 不等式（Hausdorff–Young inequality）](Hausdorff-Young.md)，当 $1<p\le2$ 时，
> $$
> \Phi(p)=\log\|f\|_p-\log\|\widehat f\|_q\ge0,\qquad\Phi(2)=0.
> $$
> 因而左导数 $\Phi'(2)\le0$。由速降性可在积分号下求导。对归一化的 $g$，
> $$
> \left.\frac{d}{dp}\log\|g\|_p\right|_{p=2}
> =\frac14\int |g|^2\log|g|^2.
> $$
> 又 $q'(2)=-1$，代入得到结论。

**注**：$-\rho\log\rho=\rho\log(1/\rho)$。合订稿习题把对数写成倒数形式后仍在外面保留了负号。这里的符号由上述求导确定。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 229 页，Exercise 1.12.37。给出由常数为一的 Hausdorff–Young 不等式导出的非尖锐版本。
