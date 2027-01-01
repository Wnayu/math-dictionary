---
title: "Banach–Tarski 悖论（Banach–Tarski paradox）"
aliases:
  - "Banach–Tarski 悖论"
  - "Banach–Tarski paradox"
  - "Hausdorff 悖论"
  - "Hausdorff paradox"
  - "自由群"
  - "Free group"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



三维单位球可以分成有限个集合，将各片平移、旋转后重新拼成两个互不相交的同样大小的球。这里的分片没有可测性要求。[^1]

## 球面情形

在 $SO(3)$ 的旋转作用下，$S^2$ 是一个有限悖论集。换言之，可写成 $S^2=A\sqcup B$，且 $A,B$ 都与整个球面有限[等分解（Equidecomposability）](Equidecomposability.md)。

## 自由群的作用

两个生成元的自由群 $F_2$ 由字母 $a,b,a^{-1},b^{-1}$ 的约化字组成，运算为拼接后消去相邻逆元。它有有限[悖论分解（Paradoxical decomposition）](Paradoxical-decomposition.md)。若每个非单位元都没有不动点，就称为[自由作用（Free action）](Free-action.md)。

> [!proof]- 球面情形的证明思路
> 旋转群 $SO(3)$ 中有同构于 $F_2$ 的子群。每个非平凡旋转在球面上只固定两点，所以所有例外点的并 $E$ 至多可数。删去它们后作用自由，利用[选择公理（Axiom of choice）](Axiom-of-choice.md)在每条轨道上选代表，就能将 $F_2$ 的分解复制到各条轨道上。这一步给出 Hausdorff 悖论。
>
> 另取一个旋转 $r$ 使 $E,rE,r^2E,\ldots$ 两两不交。可令转轴避开 $E$，再排除可数个造成碰撞的转角。把这些集合的并旋转一次，其他部分不动，就把整个球面等分解到 $S^2\setminus E$。由此恢复完整球面的结论。

## 为什么不与体积可加性矛盾

若球体分解中所有分片都 Lebesgue 可测，刚体运动保持体积和有限可加性会推出原球体积等于其两倍。因此这种分解必含不可测的分片。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.2，第 318、328–331 页，本节开头的球体表述及 Lemma 2.2.22、Proposition 2.2.24、Corollaries 2.2.26–2.2.27。
