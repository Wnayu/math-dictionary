---
title: "张量幂技巧（Tensor power trick）"
aliases:
  - "张量幂技巧"
  - "Tensor power trick"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若一个估计对所有有限次乘积空间都成立，且常数与乘积的次数无关，利用乘积上的范数分解，有时可以把常数改进到 $1$。[^1]

## 以 Hölder 不等式为例

固定 $1<p<\infty$，$1/p+1/q=1$。先假定在每个 $\sigma$ 有限测度空间上已知
$$
\int |fg|\le C\|f\|_p\|g\|_q
$$
且 $C$ 只依赖 $p$。例如将两个非零范数都归一化到 $1$，由 $|fg|\le |f|^p+|g|^q$ 即得 $C=2$。

> [!proof]- 去掉常数
> 在 $X^n$ 上取 $F(x_1,\ldots,x_n)=\prod_{j=1}^n f(x_j)$，对 $g$ 同样构造 $G$。由非负函数的乘积积分公式，上述估计变为
> $$
> \left(\int |fg|\right)^n\le C\|f\|_p^n\|g\|_q^n .
> $$
> 两边取 $n$ 次方根，再令 $n\to\infty$，就得到常数为 $1$ 的[Hölder 不等式（Hölder inequality）](Holder-inequality.md)。若有一个范数为零，直接由相应函数几乎处处为零得到结论。

## 适用条件

如果在第 $n$ 次乘积上只能得到 $C^n$，取根后仍有 $C$。上面的论证实际只需要正的常数 $C_n$ 满足 $C_n^{1/n}\to1$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.3，第 40 页，Hölder 不等式之后的第一条评注。下面给出消去常数的一种具体推导。
