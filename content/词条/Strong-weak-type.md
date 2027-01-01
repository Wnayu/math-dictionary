---
title: "算子的强型与弱型（Strong and weak type of an operator）"
aliases:
  - "算子的强型与弱型"
  - "Strong and weak type of an operator"
  - "强型估计"
  - "Strong type"
  - "弱型估计"
  - "Weak type"
  - "限制弱型"
  - "Restricted weak type"
  - "限制强型"
  - "Restricted strong type"
  - "次线性算子"
  - "Sublinear operator"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对积分算子，直接估计输出的范数可能很难。弱型估计只要求逐层控制输出的大值集合。[^1]

## 定义

设 $T$ 把 $(X,\mu)$ 上有限测度支集的简单函数映为 $(Y,\nu)$ 上的可测函数。以下 $0<p,q<\infty$，常数 $C$ 与输入无关。

- 强 $(p,q)$ 型是指 $\|Tf\|_{L^q(Y)}\le C\|f\|_{L^p(X)}$。
- 弱 $(p,q)$ 型是指 $\|Tf\|_{L^{q,\infty}(Y)}\le C\|f\|_{L^p(X)}$，等价于对所有 $t>0$ 有
$$
\nu\{|Tf|\ge t\}\le(C\|f\|_p/t)^q.
$$
- 限制弱 $(p,q)$ 型是指当 $|f|\le\mathbf1_E$，$\mu(E)<\infty$ 时，有 $\|Tf\|_{q,\infty}\le C\mu(E)^{1/p}$。

- 限制强 $(p,q)$ 型是指在同样的 $|f|\le\mathbf1_E$ 条件下，有 $\|Tf\|_q\le C\mu(E)^{1/p}$。

由[弱 Lp 空间（Weak Lp space）](Weak-Lp.md)的包含关系，强型推出弱型，弱型又推出限制弱型。若输出指数为 $\infty$，弱 $L^\infty$ 约定为 $L^\infty$。

## 次线性

若 $T$ 取非负值，满足 $T(cf)=|c|Tf$ 和 $T(f+g)\le Tf+Tg$ 几乎处处成立，则称 $T$ 次线性。若 $A_j$ 是一列线性算子，则 $Tf=\sup_j |A_j f|$ 满足上述不等式。两个端点的弱型估计可在一定条件下给出中间的强型估计，见[Marcinkiewicz 插值定理（Marcinkiewicz interpolation theorem）](Marcinkiewicz-interpolation.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 188–190、193–194、198 页，§1.11.3 的端点估计、次线性算子及第 198 页的限制弱型定义。
