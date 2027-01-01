---
title: "可数饱和性（Countable saturation）"
aliases:
  - "可数饱和性"
  - "Countable saturation"
  - "弱可数饱和性"
  - "Weak countable saturation"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



设在某一结构中列出可数多个要求，每次只检查有限多条时都能找到满足者。可数饱和性在相应条件下保证同一个结构里有一个元素同时满足全部要求。[^1]

## 本节使用的形式

对含结构参数、具有同一有限组自由变元的公式列 $\varphi_1(x),\varphi_2(x),\ldots$，若每个有限子族在 $M$ 中都有解，就要求存在 $a\in M$ 使 $M\models\varphi_j(a)$ 对每个标准 $j$ 成立。原书将这里所需的可数公式列条件称为弱可数饱和性，并与涉及更广公式族的饱和条件区分。

## 与逻辑紧致性的差别

[逻辑紧致性定理（Compactness theorem for first-order logic）](Logical-compactness.md)可以产生另一个模型。这里要求在指定的 $M$ 内找到解。例如标准自然数中，条件 $x>j$ 的每个有限子族都可满足，但整列不可能同时成立。

## 超幂中的构造

对来自同一个标准结构的固定条件，若 $x_n$ 满足前 $n$ 条，则在非主[超积（Ultraproduct）](Ultraproduct.md)中 $[x_n]$ 满足每条标准条件，因为每条条件在余有限多个坐标上成立。若参数本身也是超积元素，则要对参数的代表序列同时作逐坐标选择，不能只在原结构里固定一组参数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.10，第 631–632 页，本节开头使用的可数公式族版本及其超幂解释。§4.11，第 652–654 页，可数鸽巢原理证明后的说明。
