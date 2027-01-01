---
title: "AKS 素性检验（AKS primality test）"
aliases:
  - "AKS 素性检验"
  - "AKS primality test"
  - "Agrawal–Kayal–Saxena 素性检验"
  - "Agrawal–Kayal–Saxena primality test"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



素性判定问给定整数 $n\ge2$ 是否为素数。Agrawal、Kayal 和 Saxena 的定理说明，这个判定问题可以在输入长度的确定性多项式时间内解决。[^1]

## 输入长度

若用二进制表示 $n$，其长度为 $\lfloor\log_2 n\rfloor+1$。所谓多项式时间对这一长度而言。因而这一结论常写作 $\mathrm{PRIMES}\in\mathrm P$。复杂性类的定义见[复杂性类 P 与 NP（Complexity classes P and NP）](P-and-NP.md)。

## 背景恒等式

在素特征 $p$ 的多项式环 $\mathbb F_p[X]$ 中，$(X+a)^p=X^p+a$ 对每个 $a\in\mathbb F_p$ 成立。这是[Frobenius 自同态（Frobenius endomorphism）](Frobenius-endomorphism.md)的一个表现。令 $X=0$ 得到 Fermat 小定理的相应等式。

## 多项式与函数

在有限域中，多项式系数相同强于给定域上所有点的取值相同。例如 $\mathbb F_p[X]$ 中的 $X^p-X$ 是非零多项式，却在 $\mathbb F_p$ 的每个点取零。因此要明确区分多项式环中的等式和代入后的数值等式。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.11，第 478–481 页，本节导言和 Theorem 3.11.1。这里说明判定问题的复杂性结论与多项式恒等式的区别。
