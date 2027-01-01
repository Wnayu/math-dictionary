---
title: "测度的能量积分（Energy integral of a measure）"
aliases:
  - "测度的能量积分"
  - "Energy integral of a measure"
  - "能量积分"
  - "Energy integral"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对小球质量的估计可以转化成核 $|x-y|^{-s}$ 对两个测度变量的可积性。这给出判定 Hausdorff 维数的另一种办法。[^1]

## 定义与结论

对支撑在紧集 $E\subset\mathbb R^n$ 上的概率测度 $\mu$，令
$$
I_s(\mu)=\int_{\mathbb R^n}\int_{\mathbb R^n}|x-y|^{-s}\,d\mu(y)\,d\mu(x),\qquad 0<s<n.
$$
若 $0<d\le n$，则 $\dim_HE\ge d$ 当且仅当对每个 $0<s<d$，都有这样的测度使 $I_s(\mu)<\infty$。测度可随 $s$ 改变。

> [!proof]- 证明
> 若 $\dim_HE\ge d$，取 $s<t<d$，由[Frostman 引理（Frostman's lemma）](Frostman-lemma.md)可取 $\mu(B(x,r))\le Cr^t$。在 $2^{-k-1}\le |x-y|<2^{-k}$ 上，内积分至多为 $C2^{(k+1)s-kt}$（小尺度时）。求和收敛，且增长上界排除了原子。
>
> 反过来，若 $I_s(\mu)<\infty$，则 $U(x)=\int |x-y|^{-s}d\mu(y)$ 几乎处处有限。取 $M$ 使 $A=\{x\in E:U(x)\le M\}$ 有正质量。凡 $B(z,r)$ 与 $A$ 相交，取交点 $x$，则 $\mu(B(z,r))\le (2r)^sU(x)$。把 $\mu$ 限制到 $A$ 并归一化后即得球质量上界，故 $\dim_HE\ge s$。令 $s\uparrow d$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.15，第 309 页，Exercise 1.15.20。积分取在环境空间，概率测度须支撑于所考察的紧集。
