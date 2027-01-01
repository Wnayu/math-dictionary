---
title: "Itô 公式（Itô formula）"
aliases:
  - "Itô 公式"
  - "Itô formula"
  - "Itô lemma"
  - "伊藤公式"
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



Itô 公式（Itô’s formula，也称 Itô’s lemma）给出连续半鞅的复合函数分解，二阶导数与各分量的二次协变差配对。一般连续半鞅的版本见 Le Gall，带漂移的 Brownian 积分版本见 Applebaum。[^1][^3]

## 定理

设 $X=(X^1,\ldots,X^d)$ 的各分量为连续[半鞅（semimartingales）](Semimartingale.md)，实值函数 $f\in C^2(\mathbb R^d)$。则几乎必然，对所有 $t\ge0$ 同时有
$$
f(X_t)=f(X_0)+\sum_{i=1}^d\int_0^t\partial_i f(X_s)\,dX_s^i
+\frac12\sum_{i,j=1}^d\int_0^t\partial_{ij}f(X_s)\,d[X^i,X^j]_s.
$$
$[X^i,X^j]$ 是[二次协变差（quadratic covariation）](Quadratic-covariation.md)。局部化使导数在所需紧集上有界，故不要求 $f$ 或其导数全局有界。[^1]

若 $f=f(t,x)$ 属于 $C^{1,2}([0,\infty)\times\mathbb R^d)$，即时间一阶偏导及空间的一、二阶偏导均存在且连续，则左边改为 $f(t,X_t)$，初值改为 $f(0,X_0)$。右边各个空间导数在 $(s,X_s)$ 处取值，并另加 $\int_0^t\partial_s f(s,X_s)\,ds$。Le Gall 第 117 页以 Brownian 运动和 $C^2$ 函数为例，时间变量只需一阶导数的说明见 Lyons 第 72 页。[^1][^2]

> [!proof]- Taylor 展开与余项估计
> 固定有限时域；若 $X_0$ 只是几乎必然有限，先在 $\mathcal F_0$-可测事件 $\{|X_0|\le N\}$ 上论证，最后令 $N\uparrow\infty$。再停止使 $X$ 的取值、局部鞅二次变差和有限变差部分总变差有界。先取一维过程。在 $[0,t]$ 的确定性分割 $0=t_0<\cdots<t_n=t$ 上，记 $\Delta X_i=X_{t_{i+1}}-X_{t_i}$。Taylor 展开给出
> $$
> f(X_t)-f(X_0)=\sum_i f'(X_{t_i})\Delta X_i+\tfrac12\sum_i f''(X_{t_i})(\Delta X_i)^2+R_n.
> $$
> 在所取紧集上，$f''$ 一致连续。设其连续模为 $\omega(\delta)$，则
> $$
> |R_n|\le\tfrac12\omega\!\left(\max_i|\Delta X_i|\right)\sum_i(\Delta X_i)^2.
> $$
> 当网格宽度趋于零，连续性使最大增量趋于零，而平方增量和依概率收敛到 $[X]_t$，故 $R_n\to0$ 依概率。第一项由 Le Gall 的 Proposition 5.9 收敛到随机积分。[^1]
>
> 对第二项，取依次加细的二等分网格，以粗网格左端点的 $f''(X_s)$ 作为阶梯近似。固定粗网格时，各个粗区间上的平方增量和依概率收敛到该区间上的二次变差增量。对细网格的误差，界为阶梯近似的一致误差乘以平方增量和。前一因子随粗网格加细几乎必然趋零，后一因子依概率有界。由此得到极限 $\tfrac12\int_0^t f''(X_s)\,d[X]_s$。
>
> 多维时，混合增量积可极化为平方增量之差，用 $2|\Delta X^i\Delta X^j|\le|\Delta X^i|^2+|\Delta X^j|^2$ 作同样的误差估计。含时间变量时，先在固定空间位置 $X_{t_{i+1}}$ 上计算时间增量，再在时刻 $t_i$ 展开空间增量，时间项由普通积分的极限得到。最后先对有理 $t$ 取可数交，再用连续性推广至所有时刻，解除停止即得结论。

## 例：指数函数与漂移项

设 $B$ 为标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)。令 $X_t=\theta B_t-\theta^2t/2$，$\theta$ 为常数。对 $f(x)=e^x$ 有 $f'=f''=f$。又因 $[X]_t=\theta^2t$，二阶项 $e^{X_t}\theta^2dt/2$ 与一阶项中的漂移正好抵消，得到 $d(e^{X_t})=\theta e^{X_t}\,dB_t$。

## Brownian 运动的平方与指数鞅

若 $B_0=0$，取 $f(x)=x^2$，得到
$$
B_t^2=2\int_0^tB_s\,dB_s+t.
$$
对 $f(t,x)=\exp(\theta x-\theta^2t/2)$，时间偏导与二阶空间项相消，所以 $f(t,B_t)$ 是局部鞅。由 $B_t-B_s$ 独立于 $\mathcal F_s$ 且 $Ee^{\theta(B_t-B_s)}=e^{\theta^2(t-s)/2}$，可得 $E[f(t,B_t)\mid\mathcal F_s]=f(s,B_s)$，故这是[指数鞅（exponential martingale）](Stochastic-exponential.md)。

**注**：连续性是本版公式的假设；带跳跃过程必须补上跳跃余项，见[含跳跃的 Itô 公式（Itô formula with jumps）](Jump-Ito-formula.md)。$|x|$ 不是 $C^2$，对应的修正项由 [Tanaka 公式（Tanaka formula）](Tanaka-formula.md)与[局部时（Local time）](Local-time.md)描述。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 112–117 页，Proposition 5.9 及 Theorem 5.10（Itô’s formula），第 117 页的时间变量例子。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 68–72 页，Theorem 5.10，第 72 页关于有限变差分量的一阶可微性说明。

[^3]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§4.4，第 243 页（Itô’s lemma 的名称），第 246–249 页，Theorem 4.4.3（带漂移 Brownian 积分）。
