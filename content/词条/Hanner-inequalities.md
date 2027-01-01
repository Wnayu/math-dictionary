---
title: "Hanner 不等式（Hanner inequalities）"
aliases:
  - "Hanner 不等式"
  - "Hanner inequalities"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在 $L^2$ 中，两向量之和与之差满足平行四边形恒等式。在 $L^p$ 中，Hanner 不等式刻画了相应的单向估计。[^1]

## 不等式

若 $f,g\in L^p$，$1\le p\le2$，则
$$
\begin{aligned}
\|f+g\|_p^p+\|f-g\|_p^p
&\ge (\|f\|_p+\|g\|_p)^p\\
&\quad+|\|f\|_p-\|g\|_p|^p .
\end{aligned}
$$
若 $2\le p<\infty$，则不等号反向。取 $p=2$ 时，两边都等于 $2\|f\|_2^2+2\|g\|_2^2$。

## 另一种形式

在上式中以 $f+g,f-g$ 替换 $f,g$，对 $1\le p\le2$ 得到
$$
\begin{aligned}
&(\|f+g\|_p+\|f-g\|_p)^p\\
&\quad+|\|f+g\|_p-\|f-g\|_p|^p\\
&\le2^p(\|f\|_p^p+\|g\|_p^p).
\end{aligned}
$$
当 $2\le p<\infty$ 时仍须反向。这两种形式可用于证明 $1<p<\infty$ 时 $L^p$ 的[一致凸性（Uniform convexity）](Uniform-convexity.md)。

## 例

取不交支集且范数均为 $1$ 的 $f,g$。第一式的左边为 $4$，右边为 $2^p$，恰好在 $p=2$ 处交换大小。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 51–52、54 页，Exercises 1.4.6 与 1.4.11。
