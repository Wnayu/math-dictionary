---
title: "紧空间到 Hausdorff 空间的连续双射（Continuous bijection from a compact space to a Hausdorff space）"
aliases:
  - "紧空间到 Hausdorff 空间的连续双射"
  - "Continuous bijection from a compact space to a Hausdorff space"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个连续双射的逆映射未必连续。定义域紧致、值域满足 Hausdorff 分离性时，闭集的像仍然闭，从而逆映射连续。[^1]

## 定理

设 $X$ 为[紧空间（Compact space）](Topological-space.md)，$Y$ 为 Hausdorff 空间，即任意两个不同点有互不相交的开邻域。若 $f:X\to Y$ 为连续双射，则 $f$ 是[同胚（Homeomorphism）](Homeomorphism.md)。

> [!proof]- 证明
> 设 $F\subseteq X$ 闭，则 $F$ 紧。把 $f(F)$ 的开覆盖拉回便得到 $F$ 的开覆盖，由有限子覆盖可知 $f(F)$ 紧。
>
> 取 $y\notin f(F)$。对每个 $z\in f(F)$，取分别含 $z,y$ 的不交开集 $U_z,V_z$。选有限多个 $U_z$ 覆盖 $f(F)$，对应的 $V_z$ 的交就是 $y$ 的一个不交于 $f(F)$ 的开邻域。因此 $f(F)$ 闭。它也是逆映射下 $F$ 的原像，故逆映射连续。

## 两个拓扑的比较

若同一集合上的拓扑满足 $\tau\subseteq\tau'$，且 $\tau$ 为 Hausdorff 拓扑，$\tau'$ 紧致，则从 $(X,\tau')$ 到 $(X,\tau)$ 的恒等映射满足定理条件，因而 $\tau=\tau'$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.8，第 110–112 页，Lemma 1.8.1 和 Corollary 1.8.2。证明使用紧集的连续像。
