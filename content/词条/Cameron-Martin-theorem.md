---
title: "Cameron–Martin 定理（Cameron–Martin theorem）"
aliases:
  - "Cameron–Martin 定理"
  - "Cameron–Martin theorem"
  - "Cameron–Martin space"
  - "Cameron–Martin 空间"
type: theorem
tags:
  - probability
  - stochastic-calculus
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Cameron–Martin 定理给出 Wiener 测度在确定性平移下的密度。Applebaum 把有限区间上的一维形式列为 Cameron–Martin–Maruyama 定理，Le Gall 称相应的公式为 Cameron–Martin formula。[^3][^1]

## Cameron–Martin 空间与平移公式

固定 $0<T<\infty$，$W$ 为从原点出发的连续路径空间 $C_0([0,T];\mathbb R^d)$ 上的 [Wiener 测度（Wiener measure）](Brownian-motion.md)，即标准 Brownian 运动的分布。定义 Cameron–Martin 空间（Cameron–Martin space）
$$
\mathcal H_T=\{h:h(0)=0,\ h\text{ 绝对连续},\ \dot h\in L^2([0,T];\mathbb R^d)\},
\qquad \|h\|_{\mathcal H_T}^2=\int_0^T|\dot h(s)|^2ds.
$$
由 $\langle h,g\rangle_{\mathcal H_T}=\int_0^T\dot h(s)\cdot\dot g(s)\,ds$ 得到上式的范数。映射 $h\mapsto\dot h$ 是到 $L^2([0,T];\mathbb R^d)$ 上的等距同构。对 $h\in\mathcal H_T$ 和路径空间上任一非负 Borel 可测泛函 $F$，有
$$
E[F(B+h)]=E\left[F(B)\exp\!\left(\int_0^T\dot h(s)\cdot dB_s-\frac12\|h\|_{\mathcal H_T}^2\right)\right].
$$
因此平移后的路径分布与 $W$ 等价。这里的积分是确定性 $L^2$ 被积函数的 [Itô 积分（Itô integral）](Stochastic-integral.md)。公式对应于 $B+h$ 的分布。多维形式可由对独立的坐标逐一使用一维公式并用 Tonelli 定理得到。[^3]

> [!proof]- 证明
> 令 $P$ 为原概率测度。取 $\theta_s=\dot h(s)$，其平方积分是有限确定数，故 [Novikov 条件（Novikov condition）](Novikov-condition.md)成立。以公式中的指数为密度定义 $Q$。由 [Girsanov 定理（Girsanov theorem）](Girsanov-theorem.md)，$B-h$ 在 $Q$ 下为标准 Brownian 运动。因此 $E_QF(B)=E_PF(B+h)$；把左边按密度写回 $P$ 就得到所述公式。密度严格为正，故两分布相互绝对连续。

## 例：幂函数

在 $[0,1]$ 上取 $h(t)=t^\alpha$，$\alpha>0$。导数的平方积分为 $\alpha^2\int_0^1t^{2\alpha-2}\,dt$，当且仅当 $\alpha>1/2$ 时有限。在临界点 $h(t)=\sqrt t$ 仍连续且绝对连续，但导数平方的积分按对数发散。

## 例：线性函数

取 $h(t)=vt$，密度简化为 $\exp(v\cdot B_T-|v|^2T/2)$。这说明在有限时间上，常漂移 Brownian 运动与无漂移 Brownian 运动具有等价的路径分布。

在 $[0,\infty)$ 上，若 $h(t)=\int_0^t g(s)\,ds$ 且 $g\in L^2([0,\infty);\mathbb R^d)$，平移公式中可取 $T=\infty$。一维结论见 Le Gall，Lyons 还给出高斯方法、换测度方法和不属于 Cameron–Martin 空间时的奇异性结论。[^1][^2] 例如 $v\ne0$ 时，几乎必然有 $B_n/n\to0$，而 $(B_n+vn)/n\to v$（对独立的单位时间增量用[强大数定律（Strong law of large numbers）](Strong-law-of-large-numbers.md)）。因此这两种无限时间的路径分布相互奇异。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 139–140 页，Proposition 5.24（Cameron–Martin formula，一维无限时间区间）。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 18–19 页，Proposition 5.24 及随后的讨论，第 80–81 页的附录。

[^3]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§5.2，第 296–297 页，Cameron–Martin space 及 Theorem 5.2.15（Cameron–Martin–Maruyama）。
