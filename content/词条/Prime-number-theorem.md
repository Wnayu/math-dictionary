---
title: "素数定理（Prime number theorem）"
aliases:
  - "素数定理"
  - "Prime number theorem"
  - "算术级数中的素数定理"
  - "Prime number theorem in arithmetic progressions"
  - "Euler 函数"
  - "Euler totient function"
  - "Dirichlet 算术级数定理"
  - "Dirichlet’s theorem on arithmetic progressions"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



用 $\pi(x)$ 表示不超过 $x$ 的素数个数。素数定理给出 $\pi(x)\sim x/\log x$，其中对数为自然对数。[^1]

## 加权形式

用[von Mangoldt 函数（Von Mangoldt function）](Von-Mangoldt.md)计数时，等价表述是
$$
\sum_{n\le x}\Lambda(n)\sim x.
$$
其中 $p^k\le x$、$k\ge2$ 的贡献至多为 $O(\sqrt x\log x)$，因为每个 $p\le\sqrt x$ 的全部幂贡献至多 $\log x$。去掉这些项后，可通过分部求和在素数计数和加权计数间转换。

## 算术级数

固定正整数 $q$ 且 $\gcd(a,q)=1$，则
$$
\pi(x;q,a)=\#\{p\le x:p\text{ 为素数},\ p\equiv a\pmod q\}
\sim\frac{x}{\varphi(q)\log x}.
$$
这里 $\varphi(q)$ 为 $1,\ldots,q$ 中与 $q$ 互素的整数个数。右端趋于无穷，因而蕴含每个这样的算术级数中有无穷多个素数，即 Dirichlet 定理。

## 参数范围

模 $4$ 的两个互素剩余类 $1$ 和 $3$ 各占渐近的一半。若 $q$ 随 $x$ 变化，固定模数的渐近式没有保证误差对 $q$ 一致。研究这一问题会用到[Dirichlet 特征（Dirichlet character）](Dirichlet-character.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.12，第 483–487 页，式 (3.54)–(3.55) 及固定模数的算术级数形式。
