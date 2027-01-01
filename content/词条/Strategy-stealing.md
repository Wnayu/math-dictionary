---
title: "策略窃取论证（Strategy-stealing argument）"
aliases:
  - "策略窃取论证"
  - "Strategy-stealing argument"
  - "策略偷取论证"
  - "无害着法"
  - "Harmless move"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在某些对称的占位博弈中，多占一个格子不会损害自己的胜利条件。这使先手可以模拟假设存在的后手必胜策略。[^1]

## 适用条件

两人轮流在有限棋盘上选择尚未占据的格子。双方的获胜图形族相同，某方占据一个获胜图形的全部格子便获胜。自己的格子增加不会破坏已经具备的获胜图形。

## 论证

> [!proof]- 后手不可能有必胜策略
> 假设后手有必胜策略。先手先随意占一格，随后把对方视作模拟对局的先手，自己按假设中的后手策略应对，暂时忽略多占的那一格。
>
> 若模拟策略要求占据已被自己额外占据的格子，就把它记为本步的模拟落子，再另取一个空格作为新的额外落子。这样自己实际拥有的格子始终包含模拟中拥有的格子，对方的落子在模拟局中也始终合法。因此模拟中的胜利只会提前或同时发生。若棋盘先填满，模拟策略所需的最后一个额外格已经在己方手中。
>
> 这给出了先手的必胜办法，与后手也有必胜策略矛盾。

## 结论的限度

能推出的是后手没有必胜策略。如果允许和局，仅凭这一点不能推出先手必胜。若多走一步可能损害局势，论证的关键包含关系就不再可用。这个反证结构与[对角论证（Diagonal argument in set theory）](Diagonal-argument.md)中利用假设对象构造矛盾的办法相关。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.15，第 531–533 页，Proposition 3.15.30 的对称占位博弈。
