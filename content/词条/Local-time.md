---
title: "局部时（Local time）"
aliases:
  - "局部时"
  - "Local time"
  - "Right local time"
  - "右局部时"
  - "Symmetric local time"
  - "对称局部时"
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



局部时（local time）将连续半鞅经过各个水平时累积的二次变差表示为空间上的密度。它可以用单侧邻域或对称邻域定义，两种取法在个别水平上可能给出不同的值。[^1][^3]

## 定义

设 $X$ 为实值连续[半鞅（semimartingale）](Semimartingale.md)。以下把 Le Gall 式 (9.5) 的局部时称为右局部时（right local time），即以 $[a,a+\varepsilon]$ 从右侧逼近水平 $a$ 的约定[^3]。对 $a\in\mathbb R$，定义
$$
L_t^a(X)=|X_t-a|-|X_0-a|-\int_0^t\operatorname{sgn}_{-}(X_s-a)\,dX_s,
$$
其中 $\operatorname{sgn}_{-}(x)=\mathbf1_{\{x>0\}}-\mathbf1_{\{x\le0\}}$，尤其 $\operatorname{sgn}_{-}(0)=-1$。[Tanaka 公式（Tanaka formula）](Tanaka-formula.md)保证 $t\mapsto L_t^a$ 连续、适应、非负递增且从零出发。将 $t\mapsto L_t^a$ 看成连续函数，以紧区间上一致收敛为拓扑，可取关于水平 $a$ 右连续有左极限的版本。[^1]

相应的空间密度性质为
$$
\int_0^t g(X_s)\,d[X]_s=\int_{\mathbb R}g(a)L_t^a(X)\,da
$$
对非负 Borel $g$ 成立，详见[占用密度公式（Occupation density formula）](Occupation-density-formula.md)。特别地，
$$
L_t^a(X)=\lim_{\varepsilon\downarrow0}\frac1\varepsilon\int_0^t\mathbf1_{[a,a+\varepsilon]}(X_s)\,d[X]_s
$$
在所选版本下几乎必然成立。[^1]

## 按时间积分与按二次变差积分

恒定过程 $X_s=a$ 在 $[0,t]$ 内始终停在 $a$，但 $[X]_t=0$。代入定义也得到 $L_t^a(X)=0$。对一般连续半鞅，上述占用密度公式左端的积分是关于 $d[X]_s$ 的。仅知道过程在某一水平上停留的时长，不能确定该水平的局部时。

对从零出发的标准 Brownian 运动 $B$，有 $[B]_t=t$，此时 $d[B]_s=ds$。Applebaum 对 $ds$ 积分定义的占用密度与 Brownian 局部时相符。[^2] 固定 $t>0$，由[Tonelli 定理（Tonelli’s theorem）](Tonelli-theorem.md)，
$$
\mathbb E\!\left[\int_0^t\mathbf1_{\{B_s=0\}}\,ds\right]
=\int_0^t\mathbb P(B_s=0)\,ds=0.
$$
因此 $B$ 在零点停留的时长几乎必然为零，却有 $\mathbb E L_t^0(B)=\sqrt{2t/\pi}>0$，见[Tanaka 公式（Tanaka formula）](Tanaka-formula.md)。相比之下，确定性过程 $X_s=s$ 在零点停留的时长也为零，而 $[X]_t=L_t^0(X)=0$。

## 右局部时与对称局部时

记 $L_t^{a-}=\lim_{b\uparrow a}L_t^b$。对称局部时（symmetric local time）为
$$
\widetilde L_t^a=\frac12(L_t^a+L_t^{a-})
=\lim_{\varepsilon\downarrow0}\frac1{2\varepsilon}
\int_0^t\mathbf1_{[a-\varepsilon,a+\varepsilon]}(X_s)\,d[X]_s .
$$
若 $X=X_0+M+V$ 是连续半鞅的分解，$V$ 为有限变差部分，则 Le Gall 式 (9.8) 给出
$$
L_t^a-L_t^{a-}=2\int_0^t\mathbf1_{\{X_s=a\}}\,dV_s.
$$
因此以对称局部时写 Tanaka 公式时，必须把对应的符号函数在 $0$ 的取值改为 $0$。[^1]

Brownian 运动的局部时可以选为 $(t,a)$ 联合连续，所以两种取法一致。对标准 [Brownian 运动（Brownian motion）](Brownian-motion.md) $B$，还有 $d[B]_s=ds$。[^1]

例如取 $X_t=|B_t|$。$X$ 从不取负值，故 $L_t^{0-}(X)=0$。由上面的右侧逼近公式和 $[X]_t=t$，可得
$$
L_t^0(|B|)=\lim_{\varepsilon\downarrow0}\frac1\varepsilon\int_0^t\mathbf1_{\{|B_s|\le\varepsilon\}}\,ds=2L_t^0(B).
$$
所以 $\widetilde L_t^0(|B|)=L_t^0(B)$，而 $L_t^0(|B|)=2\widetilde L_t^0(|B|)$。这也是 Le Gall 第 243 页关于绝对值过程的例子。

## 局部时的支集

对固定 $a$，随机 Stieltjes 测度 $d_tL_t^a$ 支持在 $\{t:X_t=a\}$：过程远离 $a$ 的开区间上，绝对值函数局部光滑，普通 Itô 公式与定义比较给出局部时不变。

对固定 $a$，由 Fubini 定理和 $P(B_s=a)=0$（$s>0$），$\int_0^t\mathbf1_{\{B_s=a\}}\,ds=0$ 几乎必然。然而 $E L_t^0(B)=\sqrt{2t/\pi}$，当 $t>0$ 时严格为正。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 237–239 页，Propositions 9.2–9.3、Theorem 9.4、式 (9.5)、(9.8)。第 243 页关于绝对值过程的注。第 245–249 页，Corollary 9.7、Proposition 9.9 及其后的注、Theorem 9.12。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§1.5.3，第 70–71 页（按 $ds$ 定义的 occupation density formula）。

[^3]: Jorge M. Ramirez、Enrique A. Thomann 与 Edward C. Waymire，[Advection–Dispersion Across Interfaces](https://arxiv.org/abs/1310.7643)，式 (3.22)–(3.23) 及两式之间对 right local time 的说明。
