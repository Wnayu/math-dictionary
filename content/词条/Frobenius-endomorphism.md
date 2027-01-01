---
title: "Frobenius 自同态（Frobenius endomorphism）"
aliases:
  - "Frobenius 自同态"
  - "Frobenius endomorphism"
  - "Fermat 小定理"
  - "Fermat’s little theorem"
  - "分圆多项式"
  - "Cyclotomic polynomial"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若 $R$ 是特征为素数 $p$ 的含幺交换环，则映射 $F:R\to R$，$F(x)=x^p$ 是环自同态。[^1]

## 加法与乘法

乘法保持性由交换律直接得到。对 $0<j<p$，二项式系数 $\binom pj$ 是 $p$ 的倍数，因而在 $R$ 中消失。因此
$$
(x+y)^p=x^p+y^p,\qquad F(1)=1.
$$
在素域 $\mathbb F_p$ 中，每个元素都是单位元的整数倍，所以 $F(a)=a$。这给出 $a^p\equiv a\pmod p$。相关背景见[AKS 素性检验（AKS primality test）](AKS-primality.md)。

## 有限域中的例子

若 $R$ 是域，则 $x^p=0$ 蕴含 $x=0$，故映射单射。在有限域中它也满射。若 $R$ 有非零幂零元，则不能作同样的推断。例如 $\mathbb F_p[t]/(t^2)$ 中 $t\ne0$，却有 $t^p=0$。

## 单位根的记号

第 $r$ 个分圆多项式 $\Phi_r$ 是以所有本原 $r$ 次复单位根为根的首一多项式，满足 $X^r-1=\prod_{d\mid r}\Phi_d(X)$。例如 $\Phi_3=X^2+X+1$。在有限域中讨论这个多项式时，将其整数系数映到该域。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.11，第 479–481 页，式 (3.50)–(3.51) 与所用的有限域记号。
