---
title: "U 统计量（U-statistic）"
aliases: ["U 统计量", "U-statistic", "U-statistics", "对称核", "Symmetric kernel", "一阶投影", "First-order projection"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若目标是两个独立观测之间某种差异的平均值，固定取前两条会浪费其余数据。把同一种计算在所有不同的样本对上平均，便得到二阶 U 统计量。

## 定义

设 $X_1,\dots,X_n$ 独立同分布，$1\le m\le n$，$h$ 为 $m$ 元对称可测函数且 $E|h(X_1,\dots,X_m)|<\infty$。以 $h$ 为核（kernel）的 U 统计量是
$$
U_n=\binom nm^{-1}\sum_{1\le i_1<\cdots<i_m\le n} h(X_{i_1},\dots,X_{i_m}).
$$
和式不重复使用同一个下标。每项期望都是 $\theta=Eh(X_1,\ldots,X_m)$，故 $U_n$ 对 $\theta$ 无偏。[^1]

## 样本方差的另一种写法

当实样本有二阶矩，取 $h(x,y)=(x-y)^2/2$。由恒等式 $\sum_{i<j}(X_i-X_j)^2=n\sum_i(X_i-\bar X)^2$，有
$$
U_n=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2=S^2.
$$
这里 $Eh(X_1,X_2)=\operatorname{Var}(X_1)$，也就直接解释了 $S^2$ 的无偏性。另一种推导见[统计量（Statistic）](Statistic.md)。

## 一阶投影

固定 $m$ 且 $E h^2<\infty$。令 $h_1(x)=Eh(x,X_2,\ldots,X_m)-\theta$。固定下标 $i$ 在 $\binom{n-1}{m-1}$ 项中出现，故 $E(U_n\mid X_i)-\theta=(m/n)h_1(X_i)$。一阶投影为
$$
\theta+\frac mn\sum_{i=1}^n h_1(X_i).
$$
若 $\zeta_1=\operatorname{Var}(h_1(X_1))>0$，则 $\sqrt n(U_n-\theta)$ 依分布收敛到 $N(0,m^2\zeta_1)$。若 $h_1=0$ 几乎必然，该正态近似没有非退化的一阶项。例如 $h(x,y)=xy$ 且 $EX=0$ 时，$h_1$ 恒为零。[^1]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 3.2，式 (3.11)、(3.15)、(3.20)，Theorem 3.5(i)。
