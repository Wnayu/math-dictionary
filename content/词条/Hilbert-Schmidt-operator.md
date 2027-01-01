---
title: "Hilbert–Schmidt 算子（Hilbert–Schmidt operator）"
aliases:
  - "Hilbert–Schmidt 算子"
  - "Hilbert–Schmidt operator"
  - "Hilbert–Schmidt 范数"
  - "Hilbert–Schmidt norm"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在有限维空间，可以用矩阵所有元素的模平方之和度量算子的大小。在 Hilbert 空间中，要求这个和有限，就得到一类特殊的有界算子。[^1]

## 定义

设 $H,K$ 是可分 Hilbert 空间，$T:H\to K$ 有界线性。对 $H$ 的一组[标准正交基（Orthonormal basis）](Orthonormal-basis.md) $(e_j)$，若
$$
\|T\|_{\mathrm{HS}}^2=\sum_j\|Te_j\|_K^2<\infty,
$$
就称 $T$ 为 Hilbert–Schmidt 算子。

> [!proof]- 与基无关
> 取 $K$ 的一组标准正交基 $(u_k)$。由 Parseval 恒等式、非负级数换序和[Hilbert 空间的伴随算子（Hilbert space adjoint）](Hilbert-adjoint.md)的定义，
> $$
> \sum_j\|Te_j\|^2=\sum_{j,k}|\langle Te_j,u_k\rangle|^2
> =\sum_k\|T^*u_k\|^2 .
> $$
> 固定 $(u_k)$，右边与 $(e_j)$ 无关。

## 例

在 $\ell^2$ 上取 $Te_j=a_je_j$，其中 $(a_j)$ 有界。此时 $\|T\|_{\mathrm{HS}}^2=\sum_j|a_j|^2$。取 $a_j=j^{-1/2}$，截断到前 $n$ 个坐标所得有限秩算子在算子范数下趋于 $T$，故 $T$ 是[紧算子（Compact operator）](Compact-operator.md)，但上述级数发散。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 46、55–58 页，节首列举的 Hilbert 空间实例及正交展开。下面用 Parseval 恒等式说明该定义与基无关。
