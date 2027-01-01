---
title: "单位分解（Partition of unity）"
aliases:
  - "单位分解"
  - "Partition of unity"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



单位分解把在不同开集上构造的函数，用连续的非负权重合并起来。[^1]

## 定义

设 $(U_i)_{i\in I}$ 是 $X$ 的开覆盖。称一族连续函数 $\varphi_i:X\to[0,1]$ 为从属于此覆盖的局部有限单位分解，如果每点都有邻域只与有限个 $\operatorname{supp}\varphi_i$ 相交，并且
$$
\operatorname{supp}\varphi_i\subset U_i,\qquad
\sum_i\varphi_i(x)=1\quad(x\in X).
$$
这里 $\operatorname{supp}\varphi_i$ 是 $\{\varphi_i\ne0\}$ 的闭包。

## 构造

设 $X$ 正规，闭集 $K_1,\ldots,K_m$ 覆盖 $X$，$K_i\subset U_i$，其中各 $U_i$ 开。此时存在从属于 $(U_i)$ 的单位分解。

> [!proof]- 证明
> 先取开集 $V_i$ 使 $K_i\subset V_i\subset\overline V_i\subset U_i$。由[Urysohn 引理（Urysohn’s lemma）](Urysohn-lemma.md)可取 $g_i:X\to[0,1]$ 在 $K_i$ 上为 $1$，在 $X\setminus V_i$ 上为 $0$，且连续。令
> $$
> \varphi_i=\frac{g_i}{\sum_{j=1}^m g_j}.
> $$
> 分母处处至少为 $1$。支集包含在 $\overline V_i$ 中，且各函数之和恒为 $1$。

## 例

在 $\mathbb R$ 上取 $\varphi_k(x)=\max(1-|x-k|,0)$，$k\in\mathbb Z$。在 $[k,k+1]$ 上只有 $\varphi_k,\varphi_{k+1}$ 可能非零，且二者之和为 $1$。各支集 $[k-1,k+1]$ 包含在开区间 $(k-2,k+2)$ 内。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 155–156、160 页，Lemma 1.10.9 的有限覆盖情形及表示定理中的应用。归一化的论证也适用于局部有限族。
