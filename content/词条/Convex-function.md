---
title: "凸函数（Convex function）"
aliases:
  - "凸函数"
  - "Convex function"
  - "凸集"
  - "凸组合"
  - "严格凸"
  - "仿射函数"
  - "支撑直线"
  - "次梯度"
  - "Convex set"
  - "Convex combination"
  - "Strict convexity"
  - "Affine function"
  - "Supporting line"
  - "Subgradient"
type: concept
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



凸性把两点的线性插值与函数值联系起来。[Jensen 不等式（Jensen inequality）](Jensen-inequality.md)将有限凸组合推广到积分；[Minkowski 不等式（Minkowski inequality）](Minkowski-inequality.md)中也使用幂函数的凸性。[^3][^1][^2]

## 定义

实[向量空间（Vector space）](Normed-space.md)中的集合 $C$ 为凸集（convex set），若任意 $x,y\in C$ 和 $t\in[0,1]$ 满足 $(1-t)x+ty\in C$。复向量空间讨论凸性时，把它看成实向量空间，权重仍取实数。

有限和 $\sum_{j=1}^n\alpha_jx_j$ 在 $\alpha_j\ge0$ 且 $\sum_{j=1}^n\alpha_j=1$ 时称凸组合（convex combination）。凸集包含其成员的所有有限凸组合。[^4] 对有限个点的结论可由两点的定义归纳得到。若 $\alpha_n<1$，把前 $n-1$ 个权重除以 $1-\alpha_n$，先取它们的凸组合，再与 $x_n$ 以权重 $1-\alpha_n,\alpha_n$ 组合即可。

设 $C$ 为凸集。函数 $\varphi:C\to\mathbb R$ 凸（convex），指
$$
\varphi((1-t)x+ty)\le(1-t)\varphi(x)+t\varphi(y)
\qquad(x,y\in C,\ 0\le t\le1).
$$
若对任意 $x\ne y$ 和 $0<t<1$ 上式都严格成立，则称严格凸（strictly convex）。凹（concave）与严格凹（strictly concave）分别指 $-\varphi$ 凸或严格凸。这里限于实值函数。若允许 $+\infty$，须另外规定定义域和扩展实数运算。[^4]

## 例：平方函数的严格凸性

取 $\varphi(t)=t^2$，连接 $(a,a^2)$ 与 $(b,b^2)$。在横坐标 $(1-t)a+tb$ 处，弦线上点的纵坐标与函数值之差为
$$
\begin{aligned}
&(1-t)a^2+tb^2-((1-t)a+tb)^2\\
&\qquad =t(1-t)(a-b)^2.
\end{aligned}
$$
当 $a\ne b$ 且 $0<t<1$ 时，这个差严格为正。若 $X$ 以概率 $1-t,t$ 分别取 $a,b$，右端恰为 $\operatorname{Var}(X)$。

## 仿射函数与支撑直线

仿射函数（affine function）是线性函数加一个常数，即 $\ell(x)=L(x)+b$，其中 $L$ 实线性；在实直线上就是 $\ell(x)=ax+b$。它对所有凸组合满足等式。

设 $I\subseteq\mathbb R$ 为区间，$\varphi:I\to\mathbb R$，$x_0\in I$。若存在 $a\in\mathbb R$，使
$$
\varphi(x)\ge\varphi(x_0)+a(x-x_0)\qquad(x\in I),
$$
则直线 $y=\varphi(x_0)+a(x-x_0)$ 称为 $\varphi$ 在 $x_0$ 的支撑直线（supporting line），$a$ 称为此处的一个次梯度（subgradient）。[^2][^5] 它不仅经过 $(x_0,\varphi(x_0))$，还须在整个定义区间上位于函数图像下方。一般仿射下界只要求 $ax+b\le\varphi(x)$，不要求在某个点取等号。

有限凸函数在区间内点具有支撑直线；可选择介于左右导数之间的斜率。这里左右导数分别是单侧差商极限
$$
\varphi'_-(x_0)=\lim_{h\downarrow0}\frac{\varphi(x_0)-\varphi(x_0-h)}{h},\qquad
\varphi'_+(x_0)=\lim_{h\downarrow0}\frac{\varphi(x_0+h)-\varphi(x_0)}{h}.
$$
有限凸函数在区间内点的这两个极限存在且有限，并满足 $\varphi'_-(x_0)\le\varphi'_+(x_0)$。若在该点[可微（Differentiable）](Change-of-variables.md)，两者相等，支撑直线的斜率唯一为 $\varphi'(x_0)$。[^3] 在端点处该结论可能失败。例如凸函数 $-\sqrt{x}$ 在 $[0,1]$ 的 $0$ 处没有有限斜率的支撑直线，因为斜率必须满足 $a\le-1/\sqrt{x}$ 对所有 $0<x\le1$ 成立。支撑直线如何用于积分不等式，见[Jensen 不等式（Jensen inequality）](Jensen-inequality.md)。

> [!proof]- 支撑直线在内点的存在性
> 取 $x<y<z$，将 $y$ 写成 $x,z$ 的凸组合。整理凸性不等式得
> $$
> \frac{\varphi(y)-\varphi(x)}{y-x}
> \le\frac{\varphi(z)-\varphi(x)}{z-x}
> \le\frac{\varphi(z)-\varphi(y)}{z-y}.
> $$
> 固定内点 $x_0$。左侧割线斜率在左端点向 $x_0$ 递增时单调不减，且以任意右侧割线斜率为上界。右侧割线斜率在右端点向 $x_0$ 递减时单调不增，且以任意左侧割线斜率为下界。因此左右导数有限，分别是所有左侧斜率的上确界和所有右侧斜率的下确界。介于两者之间的每个 $a$ 都满足支撑不等式。反过来，把支撑不等式分别除以正、负的 $x-x_0$ 即知斜率必须在此区间内。

例如 $\varphi(x)=|x|$ 在 $0$ 的左右导数为 $-1,1$，其次梯度全体为 $[-1,1]$。[^5]

## 幂函数与严格凸性

$x\mapsto |x|^p$ 在 $\mathbb R$ 上对 $p\ge1$ 凸，对 $p>1$ 严格凸。$p=1$ 时绝对值并不严格凸，例如任意两个不同的正数在凸性不等式中都取等号。

若 $\varphi$ 在开区间上二阶可微，凸性等价于 $\varphi''\ge0$。处处 $\varphi''>0$ 足以推出严格凸性。逆命题不成立，例如 $\varphi(x)=x^4$ 的导数严格递增，故函数严格凸，但 $\varphi''(0)=0$。[^4] 对闭区间，若仅在内部检验二阶导数，一个充分的附加条件是函数在两个端点连续。

[分析学](../测度论导航.md) · [赋范空间（Normed space）](Normed-space.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 37、41 页，式 (2.5)、(2.7) 和 Exercise 2.6。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 75 页，Exercise 8.8(1)、(4)。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.5，第 25 页，Theorem 1.5.1 的证明，实值凸函数的左右导数和支撑直线。

[^4]: Stephen Boyd 与 Lieven Vandenberghe，[*Convex Optimization*](https://www.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf)，Cambridge University Press，2004，§2.1、§§3.1.1–3.1.4（convex combination、strictly convex 和二阶导数的条件）。

[^5]: S. Boyd 与 L. Vandenberghe，[*Subgradients*](https://see.stanford.edu/materials/lsocoee364b/01-subgradients_notes.pdf#page=1)，EE364b 讲义，2008 年 4 月 13 日，§1，式 (1) 及绝对值函数的例子。
