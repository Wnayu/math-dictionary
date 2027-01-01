---
title: "Grothendieck 的群定义（Grothendieck’s definition of a group）"
aliases:
  - "Grothendieck 的群定义"
  - "Grothendieck’s definition of a group"
  - "单纯塌缩"
  - "Simplicial collapse"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



普通的群定义从乘法、单位元和逆元开始。原书介绍另一种描述，由边上的数据和高维单形上的唯一延拓性质恢复这些运算。[^1]

## 塌缩公理

在本节的模型中，$\mathcal O(\Delta)$ 是复形 $\Delta$ 上的结构集合，带有拉回和[层（Sheaf）](Sheaf.md)的粘合性质，并且单点上只有一个结构。删去一个 $k$ 维单形和它的一个自由余维一面，得到塌缩 $\Delta'$。自由指该面不属于其他需要保留的高维单形。

要求限制 $\mathcal O(\Delta)\to\mathcal O(\Delta')$ 为满射，$k\ge2$ 时还要求它为单射。[平坦联络（Flat connection）](Flat-connection.md)满足这种延拓性质。

## 乘法和单位元

取 $G=\mathcal O([0,1])$。若三角形中边 $01,12$ 分别给出 $h,g$，粘合后由二维延拓的唯一性得到边 $02$ 上的值，定义它为 $gh$。把单点上的唯一结构沿边到点的常映射拉回得到单位元。指定三角形另外两条边时，同样的唯一填充给出除法及逆元。

## 结合律

在四面体中依次标记三条边 $01,12,23$ 为 $h,g,f$。经过三角形 $012$ 和 $023$ 计算边 $03$ 得 $f(gh)$，经三角形 $123$ 和 $013$ 则得 $(fg)h$。三维延拓使这两个结果必须相同。因此结合律对应同一个高维填充的相容性。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.14，第 508–518 页，从单纯复形上平坦联络的层重建群运算的论证。
