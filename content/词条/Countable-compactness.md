---
title: "可数紧性（Countable compactness）"
aliases:
  - "可数紧性"
  - "Countable compactness"
  - "可数紧空间"
  - "Countably compact space"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



将紧致性定义中的开覆盖限制为至多可数的开覆盖，得到可数紧性。[^1]

## 定义

[拓扑空间（Topological space）](Topological-space.md) $X$ 称为可数紧的，若每个可数开覆盖都有有限子覆盖。等价地，每个具有有限交性质的可数闭集族的交集非空。有限交性质是指任取有限多个成员，交集都非空。

> [!proof]- 等价性
> 对闭集族逐个取补，所有闭集的交集为空等价于这些开集覆盖全空间。对应地，某有限个闭集交集为空等价于有有限子覆盖。

## 与饱和性的关系

对结构中固定个数的自由变元，考虑由含参数的可定义集生成的拓扑。可定义集对于有限交、有限并及补集封闭，因而是开闭集。若这一定义域可数紧，则每个有限可满足的可数公式族给出的可定义集合都有公共点。对照[可数饱和性（Countable saturation）](Countable-saturation.md)。

## 例

$\mathbb R$ 不是可数紧的，开覆盖 $\{(-n,n):n\ge1\}$ 没有有限子覆盖。紧空间总是可数紧的。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.10，第 631 页，第 631 页关于弱可数饱和性的拓扑描述。§1.8，第 110–112、116 页，紧致性与有限交性质的等价。
