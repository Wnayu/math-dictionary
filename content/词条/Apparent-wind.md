---
title: "视风（Apparent wind）"
aliases:
  - "视风"
  - "Apparent wind"
  - "相对风"
  - "Apparent wind velocity"
  - "阻力"
  - "Drag force"
  - "伽利略相对性原理"
  - "Galilean principle of relativity"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在水面静止参考系中，设空气速度为 $v_0$，船速为 $v$。船上观察到的空气速度为 $w=v_0-v$，称为视风速度。[^1]

## 参考系变换

将参考系改为相对水面以速度 $u$ 平移的参考系，两个速度各减去 $u$，其差仍为 $w$。因此帆受到的气动力要根据空气相对帆的运动来计算。

## 一维阻力模型

若风速为常数 $v_0>0$，先忽略水阻力，设质量为 $m$，线性阻力系数为 $k>0$，则
$$
m\dot v=k(v_0-v),\qquad
v(t)=v_0+(v(0)-v_0)e^{-kt/m}.
$$
从静止开始时 $0\le v(t)<v_0$。这是纯顺风、只保留线性阻力的例子。二维运动还可利用垂直于视风的[升力（Lift force）](Lift-force.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.3，第 395–399 页，One-dimensional sailing 和 Two-dimensional sailing 中的相对速度。
