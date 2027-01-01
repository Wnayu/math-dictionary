---
title: "Lorentz 空间（Lorentz space）"
aliases:
  - "Lorentz 空间"
  - "Lorentz space"
  - "非增重排"
  - "Non-increasing rearrangement"
  - "重排不变空间"
  - "Rearrangement-invariant space"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对每个整数 $k$ 记录函数超过 $2^k$ 的集合有多大，再对所有层的贡献取序列拟范数，就能同时描述强、弱可积性。[^1]

## 二进分层定义

令 $0<p<\infty$，$0<q\le\infty$，$\lambda_f(t)=\mu\{|f|\ge t\}$。定义
$$
\|f\|_{L^{p,q}}=
\left\|\left(2^k\lambda_f(2^k)^{1/p}\right)_{k\in\mathbb Z}\right\|_{\ell^q}.
$$
此量有限的可测函数按几乎处处相等识别，构成 $L^{p,q}$。$q=\infty$ 时取各项的上确界，所得拟范数与[弱 Lp 空间（Weak Lp space）](Weak-Lp.md)的拟范数等价。$q=p$ 时得到与 $L^p$ 等价的拟范数。

> [!proof]- 为什么第二个指数取 p 时得到原来的空间
> 按[层蛋糕公式（Layer-cake formula）](Layer-cake-formula.md)，$\int |f|^p\,d\mu=p\int_0^\infty t^{p-1}\lambda_f(t)\,dt$。在 $[2^k,2^{k+1}]$ 上用 $\lambda_f(2^{k+1})$ 与 $\lambda_f(2^k)$ 分别作下界与上界。求和后，所得两边均为 $\sum_k2^{kp}\lambda_f(2^k)$ 的常数倍。

## 非增重排

在 $(0,\infty)$ 上可取
$$
f^\ast(s)=\inf\{t\ge0:\mu(|f|>t)\le s\},\qquad \inf\varnothing=\infty.
$$
这是与 $|f|$ 有相同严格超水平集测度的非增函数。例如 $\mu(E)=a<\infty$ 时，$\mathbf1_E$ 的重排几乎处处等于 $\mathbf1_{(0,a)}$。对有限 $L^{p,q}$ 拟范数的函数，正水平以上的测度有限，因而从严格超水平集也能恢复 $\lambda_f(t)$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 186–188 页，Exercises 1.11.7–1.11.10。采用原书的二进分层拟范数，限制第一个指数有限。
