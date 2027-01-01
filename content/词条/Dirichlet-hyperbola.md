---
title: "Dirichlet 双曲线法（Dirichlet hyperbola method）"
aliases:
  - "Dirichlet 双曲线法"
  - "Dirichlet hyperbola method"
  - "Euler 常数"
  - "Euler’s constant"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对[Dirichlet 卷积（Dirichlet convolution）](Dirichlet-convolution.md)的部分和，可以先数双曲线 $ab=x$ 下方的整点，再利用两个坐标的对称性减少取整误差。[^1]

## 约数函数的求和

记 $\tau(n)=\sum_{d\mid n}1$，令 $y=\lfloor\sqrt x\rfloor$。由于 $ab\le x$ 的正整数对至少有一个坐标不超过 $y$，
$$
\sum_{n\le x}\tau(n)=
2\sum_{a\le y}\left\lfloor\frac xa\right\rfloor-y^2.
$$
末项减去两个坐标均不超过 $y$ 时被重复计算的格点。

## 主项与误差

> [!proof]- 推导
> 去掉每个取整符号引入的总误差为 $O(y)$。由调和和公式
> $$
> \sum_{a\le y}a^{-1}=\log y+\gamma+O(1/y),
> $$
> 其中 $\gamma=\lim_{m\to\infty}(\sum_{a\le m}1/a-\log m)$ 为 Euler 常数。代入 $y^2=x+O(\sqrt x)$ 和 $\log y=\tfrac12\log x+O(1/\sqrt x)$，得到
> $$
> \sum_{n\le x}\tau(n)=x\log x+(2\gamma-1)x+O(\sqrt x).
> $$

若从 $a=1$ 一直求到 $x$ 再去掉取整符号，直接得到的误差是 $O(x)$，不足以分辨上式中 $x$ 的系数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.12，第 488–490 页，式 (3.59)–(3.62) 的约数求和。
