---
title: "相对性原理与因果性（Principle of relativity and causality）"
aliases:
  - "相对性原理与因果性"
  - "Principle of relativity and causality"
  - "祖父悖论"
  - "Grandfather paradox"
  - "快子"
  - "Tachyon"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



本节用一个物理思想实验讨论自指矛盾。假想的快子指超光速粒子，还需额外假设能由它传送可控的局域信息，才可以讨论由消息产生的因果回路。[^1]

## 两个事件的时间次序

设某惯性系中信号沿 $x$ 轴传播，发射和接收事件满足 $\Delta t>0$、$\Delta x=u\Delta t$。另一个沿同向以速度 $0<v<c$ 运动的惯性系测得
$$
\Delta t'=\frac{\Delta t-v\Delta x/c^2}{\sqrt{1-v^2/c^2}}.
$$
若假设 $u>c$，选择 $c^2/u<v<c$ 就有 $\Delta t'<0$。若 $0\le u\le c$，则不会出现这种反转。

## 还缺哪一步

一次坐标变换只说明两个类空分离事件的时间次序依赖参考系。要得到祖父悖论式的矛盾，还需在另一惯性系中安排可控的返回信号，使消息回到最初发送之前，并让它阻止最初的发送。移动图案的速度不能直接当作可控信息的传播速度。

低速航行模型中使用的相对速度另见[视风（Apparent wind）](Apparent-wind.md)，那里采用的是伽利略变换。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.15，第 533–535 页，Physics 小节关于信号和因果回路的思想实验。单次变换公式为推导补充。
