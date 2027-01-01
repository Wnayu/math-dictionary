---
title: "圆周测度的自卷积（Self-convolution of circle measure）"
aliases:
  - "圆周测度的自卷积"
  - "Self-convolution of circle measure"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



单位圆周上的均匀概率测度 $\sigma$ 对平面 Lebesgue 测度奇异，但两个独立均匀圆周点之和却有平面密度。[^1]

## 密度

若 $X,Y$ 独立且均服从 $\sigma$，则 $X+Y$ 的分布为[测度的卷积（Convolution of measures）](Convolution-of-measures.md) $\sigma*\sigma$。其密度在 $0<|x|<2$ 时是
$$
f(x)=\frac1{\pi^2|x|\sqrt{4-|x|^2}},
$$
圆盘外为零，边界和原点的取值任意。

> [!proof]- 证明
> 由旋转对称性，只需求 $R=|X+Y|$ 的分布。两点的角度差模 $2\pi$ 在 $[0,2\pi)$ 上均匀，所以 $R$ 与 $2|\cos U|$ 同分布，其中 $U$ 在 $[0,\pi]$ 上均匀。
>
> 两个单调分支换元后得 $R$ 的密度为 $2/(\pi\sqrt{4-r^2})$，$0<r<2$。平面密度乘以 $2\pi r$ 才是径向密度，故再除以 $2\pi r$ 即得上式。

## 逼近方法

原书还用薄圆环上的均匀概率测度逼近 $\sigma$，将测度卷积化为两圆环相交面积的计算。这类逼近的极限可以用[模糊收敛（Vague convergence）](Vague-convergence.md)描述。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.7，第 370–373 页，Example 2.7.9 中的问题。下文用两点夹角直接推导归一化密度。
