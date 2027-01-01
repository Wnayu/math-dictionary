---
title: "Feller 半群（Feller semigroup）"
aliases: ["Feller 半群", "Feller semigroup", "C0空间", "Functions vanishing at infinity", "强连续半群", "Strongly continuous semigroup"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 4
verified: false
---



Feller 半群（Feller semigroup）是保持函数空间 $C_0(E)$ 且在其上强连续的转移半群。下文采用 Le Gall 的状态空间假设。在 $E=\mathbb R^d$ 时，这与 Applebaum 对时间齐次 Markov 过程的 Feller 条件一致。[^4][^1][^2][^3]

## Feller 半群与无穷远处消失的连续函数

设 $E$ 是局部紧[Polish 空间（Polish space）](Polish-space.md)，即其拓扑可由某个完备可分度量给出且每点有紧邻域。记 $C_0(E)$ 为在无穷远处消失的连续实函数（continuous functions vanishing at infinity）组成的空间：对每个 $\varepsilon>0$，集合 $\{x:|f(x)|\ge\varepsilon\}$ 紧。它以 $\|f\|_\infty=\sup_x|f(x)|$ 为范数，是完备的[赋范空间（Normed space）](Normed-space.md)，即 Banach 空间。

[转移半群（Transition semigroup）](Chapman-Kolmogorov-equations.md) $(P_t)$ 称 Feller 半群，如果
$$
P_tC_0(E)\subseteq C_0(E),\qquad
\|P_tf-f\|_\infty\to0\quad(t\downarrow0, f\in C_0(E)).
$$
第二条称为在 $0$ 处的强连续性（strong continuity at zero）。它固定 $f$ 后取极限。由 $P_t$ 是概率核可知 $f\ge0$ 时 $P_tf\ge0$，且 $\|P_tf\|_\infty\le\|f\|_\infty$。转移半群为 Feller 半群的 Markov 过程称为 Feller 过程（Feller process）。[^1][^4]

## 例：平移半群

在 $\mathbb R$ 上取 $P_t(x,\cdot)=\delta_{x+t}$，则 $P_tf(x)=f(x+t)$。平移保持连续性和无穷远处消失的性质，且 $C_0(\mathbb R)$ 中的每个函数一致连续，故 $\sup_x|f(x+t)-f(x)|\to0$。然而对每个 $t>0$，取 $f_t$ 为紧支撑的分段线性连续函数，使 $\|f_t\|_\infty=1$、$f_t(0)=-1$、$f_t(t)=1$，得 $\|P_t-I\|=2$。因此强连续性不能推出算子范数连续性。

令 $C_b(\mathbb R)$ 为有界连续实函数空间。在此空间上取 $f(x)=\sin(x^2)$，$x_n=\sqrt{2n\pi+\pi/2}$，$h_n=\sqrt{2n\pi+3\pi/2}-x_n$。则 $h_n\downarrow0$，但 $|f(x_n+h_n)-f(x_n)|=2$，故同一平移半群在 $C_b$ 的上确界范数下不强连续。

## 从零时刻的强连续性推出各时刻的强连续性

对 $s,t\ge0$，由半群与收缩性，
$$
\|P_tf-P_sf\|_\infty
\le\|P_{|t-s|}f-f\|_\infty.
$$
故零时刻的强连续性推出整个时间轴上的强连续性，即对每个固定 $f$，$t\mapsto P_tf$ 关于 $\|\cdot\|_\infty$ 连续。[^4]

## 例：Brownian 运动的转移半群

在 $\mathbb R^d$ 上，标准 [Brownian 运动（Brownian motion）](Brownian-motion.md) 的转移半群在 $t>0$ 时为
$$
P_tf(x)=\int_{\mathbb R^d}f(x+y)(2\pi t)^{-d/2}e^{-|y|^2/(2t)}\,dy.
$$
若 $f\in C_0(\mathbb R^d)$，由[控制收敛定理（dominated convergence theorem）](Dominated-convergence-theorem.md)可知 $P_tf$ 连续且在无穷远处趋于零。再对任意 $\delta>0$，按 $|B_t|\le\delta$ 与 $|B_t|>\delta$ 分解期望，得到
$$
\begin{aligned}
\|P_tf-f\|_\infty
&\le\sup_{x,\,|y|\le\delta}|f(x+y)-f(x)|\\
&\quad+2\|f\|_\infty P(|B_t|>\delta).
\end{aligned}
$$
先令 $t\downarrow0$，再令 $\delta\downarrow0$，由 $f$ 的一致连续性得所需结论。[^3]

**注**：Applebaum 第 150 页 Note 1 讨论了改用 $C_b$ 的约定。上面的平移例子说明，仅知道 $P_t C_b\subseteq C_b$ 时，不能据此断言 $C_b$ 上的强连续性。[^4]

Feller 过程的正则版本及强 Markov 性见[强 Markov 性（Strong Markov property）](Strong-Markov-property.md)；关于 $t=0$ 处的导数与半群的 Laplace 变换，分别见[无穷小生成元（Infinitesimal generator）](Infinitesimal-generator.md)和[预解算子（Resolvent）](Resolvent.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 158 页，Definition 6.7 及其后的说明。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 88 页，Definition 6.7。

[^3]: 个人笔记，*Notes on GTM 274*，第 5 页，Definition 1.21、Example 1.24。

[^4]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 149–150 页，Feller process、Feller semigroup 与 Note 1。第 153–154 页，§3.2 及 Lemma 3.2.1。
