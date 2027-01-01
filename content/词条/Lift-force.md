---
title: "升力（Lift force）"
aliases:
  - "升力"
  - "Lift force"
  - "水翼"
  - "Hydrofoil"
  - "龙骨"
  - "Keel"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在原书的平面航行模型中，气动力沿相对气流方向的分量为阻力，垂直于相对气流的分量为升力。升力在水平方向也可以有分量。[^1]

## 速度空间中的方向

设船速为 $v$、真风速度为 $v_0$，则[视风（Apparent wind）](Apparent-wind.md)为 $v_0-v$。若仅受垂直于它的力 $L$，且 $v_0$ 不变，则
$$
\frac d{dt}|v-v_0|^2=\frac2m(v-v_0)\cdot L=0 .
$$
所以这一理想化过程在速度平面中沿以 $v_0$ 为圆心的圆运动。水静止时，若只考虑垂直于相对水流的力，则相应圆心是原点。

## 升力能否改变速率

$L\cdot(v-v_0)=0$ 推出 $L\cdot v=L\cdot v_0$。右端未必为零，故在水面参考系中升力可以做功。龙骨和水翼能改变水动力的方向。实际运动还受阻力、稳定性和可实现的受力方向限制，上述圆周关系只用于分开分析理想分量。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.3，第 398–403 页，Two-dimensional sailing 和 Three-dimensional sailing 中的理想化受力模型。
