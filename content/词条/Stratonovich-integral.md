---
title: "Stratonovich 积分（Stratonovich integral）"
aliases:
  - "Stratonovich 积分"
  - "Stratonovich integral"
  - "Fisk–Stratonovich integral"
  - "Itô correction"
type: concept
tags:
  - probability
  - stochastic-calculus
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Stratonovich 积分给 Itô 积分加上二次协变差的一半。对连续半鞅，它使变量替换公式具有通常的链式法则形式。Applebaum 在 Brownian 积分情形使用拼写 Stratonovitch，Kallenberg 对连续半鞅使用名称 Fisk–Stratonovich integral。[^1][^2]

## 定义

设 $H,X$ 为实值连续[半鞅（semimartingales）](Semimartingale.md)，定义
$$
\int_0^t H_s\circ dX_s:=\int_0^t H_s\,dX_s+\frac12[H,X]_t.
$$
右边分别是 [Itô 随机积分（Itô stochastic integral）](Stochastic-integral.md)和[二次协变差（quadratic covariation）](Quadratic-covariation.md)。此处 $H$ 连续，所以局部有界，Itô 积分存在。仅有可预测且平方可积的 $H$ 未必是半鞅，不能未经说明就使用此定义。[^2]

固定 $t>0$，令确定性分割 $0=t_0<\cdots<t_n=t$ 的网格宽度趋于零，则有[^1]
$$
\sum_i\frac{H_{t_i}+H_{t_{i+1}}}{2}(X_{t_{i+1}}-X_{t_i})
\xrightarrow{P}\int_0^tH_s\circ dX_s.
$$

> [!proof]- 证明
> 把每项拆成 $H_{t_i}\Delta X_i+\tfrac12\Delta H_i\Delta X_i$。第一和趋向 Itô 积分，第二和趋向 $[H,X]_t/2$，即得定义中的右端。

## 例：端点平均与平方增量和

设 $B$ 是标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)。对任意分割 $0=t_0<\cdots<t_n=T$，取相邻端点的算术平均作系数。恒有
$$
\sum_{j=0}^{n-1}\frac{B_{t_j}+B_{t_{j+1}}}{2}(B_{t_{j+1}}-B_{t_j})=\frac{B_T^2-B_0^2}{2}.
$$
每一项都是平方差的一半。换成左端点系数，恰好少了平方增量和的一半。

## 链式法则与漂移系数

对 $f\in C^3(\mathbb R)$，$f'(X)$ 是连续半鞅，且
$$
f(X_t)-f(X_0)=\int_0^t f'(X_s)\circ dX_s.
$$
对连续半鞅 $X$ 和 $C^3$ 函数 $f$，由 [Itô 公式（Itô formula）](Ito-formula.md)可知 $f'(X)$ 是连续半鞅，并由[二次协变差（Quadratic covariation）](Quadratic-covariation.md)的积分公式得 $[f'(X),X]_t=\int_0^t f''(X_s)\,d[X]_s$。代入定义即得上式。多维情形为 $f(X_t)-f(X_0)=\sum_{i=1}^d\int_0^t \partial_i f(X_s)\circ dX^i_s$。[^2]

例如 $X=B$ 且 $f(x)=x^2/2$ 时，$\int_0^t B_s\circ dB_s=B_t^2/2$，比对应的 Itô 积分多 $t/2$。

再设 $a$ 连续，$b\in C^2(\mathbb R)$，$X$ 是满足下式的连续半鞅
$$
dX_t=a(X_t)\,dt+b(X_t)\circ dB_t.
$$
则按 Itô 积分书写时，漂移系数是 $a+\tfrac12bb'$。反过来，从 Itô 形式换到 Stratonovich 形式须减去 $\tfrac12bb'$，Raginsky 称这一项为 Itô correction。[^3]

> [!proof]- 证明
> 由定义，$b(X)\circ dB=b(X)dB+\tfrac12d[b(X),B]$。后一个过程具有有限变差，故 $d[X,B]_t=b(X_t)\,dt$。再对 $b(X)$ 用 Itô 公式，得到 $d[b(X),B]_t=b'(X_t)b(X_t)\,dt$。代回第一式即得。

**注**：上述链式法则针对连续积分器。跳跃存在时，单加一半协变差一般不能恢复普通链式法则；应使用[含跳跃的 Itô 公式（Itô formula with jumps）](Jump-Ito-formula.md)或另行定义适合跳跃的积分。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§4.4.5，第 270–271 页，Theorems 4.4.26、4.4.27（Brownian 积分与端点平均）。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 288–289 页，式 (13)，Corollary 15.22（Fisk–Stratonovich integral 与连续半鞅链式法则）。

[^3]: Maxim Raginsky，[Stochastic Differential Equations: A Systems-Theoretic Approach](https://maxim.ece.illinois.edu/teaching/spring23/SDE_book.pdf#page=44)，2023 年 5 月 1 日讲义稿，式 (3.3.66)–(3.3.68)。这里取 $b\in C^2$，便于直接对 $b(X)$ 用 Itô 公式。
