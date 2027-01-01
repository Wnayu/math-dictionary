---
title: "局部鞅（Local martingale）"
aliases:
  - "局部鞅"
  - "Local martingale"
  - "连续局部鞅"
  - "Continuous local martingale"
  - "局部化"
  - "Localization"
  - "严格局部鞅"
  - "Strict local martingale"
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



局部鞅（local martingale）的定义对一列停时处的停止过程要求鞅性质。不同文献对初值和路径正则性的约定有所不同。[^1][^2][^3]

## 定义

考虑满足通常条件的[滤过（filtration）](Filtration.md)，设 $M$ 是右连续且有左极限的适应过程，$M_0=0$。若存在递增[停时（stopping times）](Stopping-time.md) $\tau_n\uparrow\infty$ 几乎必然，使每个停止过程 $M^{\tau_n}_t:=M_{t\wedge\tau_n}$ 是[鞅（martingale）](Martingale.md)，则称 $M$ 为局部鞅。$\tau_n$ 称为局部化序列（localizing sequence）。[^1][^3] 把 $\tau_n$ 换成 $\tau_n\wedge n$，各停止过程可取为一致可积鞅，因为它们是有界时段上的右连续鞅并在该时段后保持常值。[^2]

初值一般时，本文按 Kallenberg 及 Le Gall 的约定对 $M-M_0$ 提出上述要求，允许 $\mathcal F_0$-可测的 $M_0$ 不可积。Le Gall 在连续路径情形直接要求停止后的差为一致可积鞅，且停时逐点趋于无穷。通常条件下可在零集上重定义停时。Applebaum 直接要求停止后的 $M$ 为鞅，故该约定要求 $M_0$ 可积。[^1][^2][^3]

## 连续局部鞅的局部化序列

对从零出发的连续局部鞅 $M$，令 $\tau_n=\inf\{t:|M_t|\ge n\}$。连续路径在每个紧时间区间上有界，因而 $\tau_n\uparrow\infty$ 几乎必然，且 $|M_{t\wedge\tau_n}|\le n$。若 $(\sigma_k)$ 为原局部化序列，先将鞅 $M^{\sigma_k}$ 再停于 $\tau_n$，对所得条件期望等式令 $k\to\infty$，用有界收敛即得 $M^{\tau_n}$ 是真鞅。有跳跃时需另查越过阈值的幅度。

## 成为鞅的充分条件

连续局部鞅若在 $[0,T]$ 上被一个可积随机变量支配，例如存在同一 $Z$ 使 $|M_{t\wedge\tau_n}|\le Z\in L^1$ 对所有 $t\le T,n$ 成立，且 $M_0\in L^1$，则在 $[0,T]$ 上是真鞅。有界局部鞅是最常见特例。

> [!proof]- 证明
> 对 $s\le t\le T$，停止后的鞅等式为 $E[M_{t\wedge\tau_n}\mid\mathcal F_s]=M_{s\wedge\tau_n}$。支配收敛给出两端在 $L^1$ 中的收敛；条件期望是 $L^1$ 压缩，因此极限满足 $E[M_t\mid\mathcal F_s]=M_s$。

若 $M$ 为非负连续局部鞅且 $\mathbb E M_0<\infty$，则由 Fatou 引理 $\mathbb E M_t\le\liminf_n\mathbb E M_{t\wedge\tau_n}=\mathbb E M_0$，从而可积。再用条件 Fatou 引理得 $\mathbb E[M_t\mid\mathcal F_s]\le M_s$，所以 $M$ 为上鞅。[^2]

## 严格局部鞅

局部鞅而非真鞅的过程称为严格局部鞅（strict local martingale）。[^4] 例如三维 [Brownian 运动（Brownian motion）](Brownian-motion.md) $B$ 从 $x\ne0$ 出发时，$M_t=1/|B_t|$ 是非负连续局部鞅。函数 $y\mapsto1/|y|$ 在 $\mathbb R^3\setminus\{0\}$ 上调和，故停在避开原点的有界区域后可由 [Itô 公式（Itô formula）](Ito-formula.md)证明局部鞅性；Gaussian 密度积分则给出 $E[M_t]<1/|x|$，$t>0$，所以它不是真鞅。这是 Le Gall 习题 5.33 第 4、5、8 问的例子。下列积分给出严格不等式。[^2]

> [!proof]- 证明
> 记 $r=|x|$，$0<\varepsilon<r<R$。在半径为 $\varepsilon,R$ 的两球面间对 $1/|B_t|$ 用 Itô 公式，所得停止过程有界，因而为鞅。退出时间几乎必然有限，故先到内球面的概率为 $(1/r-1/R)/(1/\varepsilon-1/R)$。令 $\varepsilon\downarrow0$ 再让 $R$ 沿整数趋于无穷，得路径几乎必然不经过原点。因此取 $\varepsilon=1/n$、$R=n$（$n$ 足够大）即得局部化序列。
>
> 以 $x$ 的方向为极轴，把三维正态密度写成球坐标，先对角度积分。记 $\Phi$ 为标准正态分布函数，则 $t>0$ 时
> $$
> \begin{aligned}
> \mathbb E_x\frac1{|B_t|}
> &=\frac1{r\sqrt{2\pi t}}\int_0^\infty
> \left(e^{-(u-r)^2/(2t)}-e^{-(u+r)^2/(2t)}\right)\,du\\
> &=\frac{2\Phi(r/\sqrt t)-1}{r}<\frac1r .
> \end{aligned}
> $$
> 其期望随时间严格下降，故不是鞅。

**注**：即使 $\sup_{t\ge0}\mathbb E|M_t|^2<\infty$，也不能据此推出 $\{M_\tau:\tau\text{ 为有界停时}\}$ 一致可积，见同一习题第 8 问。进行[换测度（change of measure）](Girsanov-theorem.md)时，密度的局部鞅性尤其不能替代期望恒等于 $1$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§2.2，第 92–93 页，local martingale。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 61、76–77、148 页，Corollary 3.23、Definition 4.6、Proposition 4.7、Exercise 5.33。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 276 页，local martingale、localizing sequence。

[^4]: Philip Protter，[Strict Local Martingales with Jumps](https://arxiv.org/abs/1307.2436)，2014 年修订版，摘要中 strict local martingale 的定义。
