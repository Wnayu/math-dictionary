---
title: "带跳 Itô 公式（Itô formula with jumps）"
aliases: ["带跳Itô公式", "Ito formula with jumps", "跳跃修正项", "Jump correction"]
type: "theorem"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



带跳 Itô 公式（Itô formula with jumps）对连续部分保留二次变差项，并在每个跳跃时刻补上函数实际增量与一阶近似之差。以下写出 Applebaum 的 Lévy 型随机积分版本。[^1]

## Lévy 型随机积分的 Itô 公式

在满足通常条件的滤过概率空间上，设 $X_0$ 为 $\mathcal F_0$ 可测实随机变量，令
$$
X_t=X_0+\int_0^ta_sds+\int_0^t\sigma_s dB_s+\int_{(0,t]\times\{|z|<1\}}H(s,z)\widetilde N(ds,dz)+\int_{(0,t]\times\{|z|\ge1\}}K(s,z)N(ds,dz).
$$
这里 $B$ 为相对于该滤过的一维标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)。$N$ 是与 $B$ 独立、强度测度为 $ds\,\nu(dz)$ 的 [Poisson 随机测度（Poisson random measure）](Poisson-random-measure.md)，其中 $\nu$ 为 [Lévy 测度（Lévy measure）](Levy-measure.md)。计数过程适应，且未来的计数与过去的 $\sigma$-代数独立。$\widetilde N$ 为其补偿随机测度。记号 $|z|<1$ 限于 $z\ne0$。令 $a,\sigma$ 可预测，$H,K$ 为有限值、关于可预测 $\sigma$-代数与标记空间 Borel $\sigma$-代数之积可测的函数。对每个 $T<\infty$，假定几乎必然有
$$
\begin{aligned}
&\int_0^T\left(|a_s|+\sigma_s^2+\int_{0<|z|<1}|H(s,z)|^2\,\nu(dz)\right)ds<\infty,\\
&\sup_{0\le s\le T}\sup_{0<|z|<1}|H(s,z)|<\infty.
\end{aligned}
$$
第二行是 Applebaum 的条件 (4.14)。大跳区域强度有限，所以相应积分逐路径为有限和。[^1]

若 $f\in C^2(\mathbb R)$，则几乎必然对所有 $t\ge0$ 有
$$
\begin{aligned}
f(X_t)-f(X_0)={}&\int_0^t f'(X_{s-})\,dX_s+\frac12\int_0^t f''(X_{s-})\sigma_s^2ds\\
&+\sum_{0<s\le t}\bigl[f(X_s)-f(X_{s-})-f'(X_{s-})\Delta X_s\bigr].
\end{aligned}
$$
记 $X_{s-}=\lim_{r\uparrow s}X_r$、$\Delta X_s=X_s-X_{s-}$。$\int f'(X_-)\,dX$ 按上述四项分别积分，其中小跳部分按[补偿 Poisson 积分（Compensated Poisson integral）](Compensated-Poisson-integral.md)定义。上式正是一般半鞅公式对 $[X]^c_t=\int_0^t\sigma_s^2\,ds$ 的应用。若二阶项再使用完整的 $[X]$，就会重复计算跳跃的贡献。[^2]

> [!proof]- 从一般半鞅公式推导
> 由局部可积条件，漂移与大跳之和在每个紧区间上有有限变差，Brownian 积分与补偿小跳积分是局部鞅，所以 $X$ 为[半鞅（Semimartingale）](Semimartingale.md)。Brownian 积分的二次变差为 $\int_0^t\sigma_s^2\,ds$。补偿小跳积分的二次变差是其跳跃的平方和，有限变差项只在跳跃时贡献平方项或交叉项。因此连续部分恰为 $[X]^c_t=\int_0^t\sigma_s^2\,ds$。对 $X$ 应用 Kallenberg 的 Theorem 23.7 即得上式。[^2]
>
> 具体地，每个跳时一阶积分已经计入 $f'(X_{s-})\Delta X_s$。扣去它之后的差，绝对值至多为 $\tfrac12\sup_{|y|\le R_t}|f''(y)|\,|\Delta X_s|^2$，其中 $R_t=\sup_{u\le t}|X_u|<\infty$。由 $\sum_{0<s\le t}|\Delta X_s|^2\le[X]_t<\infty$，修正项绝对收敛。
>
> 另一种证明先把小跳截断至 $\varepsilon\le|z|<1$，相邻跳时之间用 [Itô 公式（Itô formula）](Ito-formula.md)，在每个跳时加上实际的函数增量，再令 $\varepsilon\downarrow0$。小跳余项用 $|H|^2$ 的积分控制，补偿积分用局部化后的等距控制。截断极限见 Applebaum 的 Theorems 4.4.7、4.4.10。[^1]

## 例：指数函数的跳跃修正项

若一次跳跃把 $x$ 变为 $x+z$，对 $f(x)=e^x$，在一阶项外还需加 $e^x(e^z-1-z)$。当跳幅为 $1$ 时，余项为 $(e-2)e^x$。保留这一项才能使跳跃时的总增量恰等于 $e^{x+1}-e^x$。

## 小跳积分与补偿项

简记 $H=H(s,z)$。把小跳修正项中的 $N$ 写成 $\widetilde N+ds\,\nu(dz)$ 并与一阶积分合并，小跳部分为
$$
\begin{aligned}
&\int_0^t\int_{|z|<1}[f(X_{s-}+H)-f(X_{s-})]\widetilde N(ds,dz)\\
&+\int_0^t\int_{|z|<1}[f(X_{s-}+H)-f(X_{s-})-f'(X_{s-})H]\nu(dz)ds.
\end{aligned}
$$
第二行是由补偿产生的漂移项，是 [Lévy 生成元（Generator of a Lévy process）](Levy-generator.md)中的非局部积分来源。

## 例：Poisson 过程的平方

这里改用 $N$ 表示一维 [Poisson 过程（Poisson process）](Poisson-process.md)，取 $X=N$、$f(x)=x^2$，每次跳幅为 $1$，连续二次变差为零。因此
$$
N_t^2=2\int_0^tN_{s-}\,dN_s+N_t.
$$
最后的 $N_t$ 是跳幅平方和。若套用没有跳修正的链式法则，就会漏掉这一整项。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§4.4.2，第 251–256 页，式 (4.13)、条件 (4.14)、Theorem 4.4.7（补偿积分形式）、Corollary 4.4.9 及 Theorem 4.4.10（跳跃和形式）。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 438–440 页，Theorem 23.6 及 Theorem 23.7（一般半鞅的变量替换公式）。
