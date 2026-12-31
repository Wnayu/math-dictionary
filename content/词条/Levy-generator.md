---
title: "Lévy 过程的生成元（Generator of a Lévy process）"
aliases: ["Lévy生成元", "Generator of a Lévy process", "非局部生成元", "Nonlocal generator"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



[Lévy 过程（Lévy process）](Levy-process.md)的生成元给出 $t\downarrow0$ 时转移半群作用于函数的变化率。若过程有跳跃，生成元在 $x$ 处的值一般还依赖于 $f$ 在远离 $x$ 处的值。[^1]

## 生成元公式

设 $L$ 的[Lévy 三元组（Lévy triplet）](Levy-Khintchine-formula.md)为 $(b,A,\nu)$，截断函数为 $h(z)=z\mathbf1_{\{|z|<1\}}$。在 $C_0(\mathbb R^d)$ 上令 $P_tf(x)=E f(x+L_t)$。这个[Feller 半群（Feller semigroup）](Feller-semigroup.md)的[无穷小生成元（Infinitesimal generator）](Infinitesimal-generator.md) $\mathcal A$ 定义为
$$
\mathcal Af=\lim_{t\downarrow0}t^{-1}(P_tf-f),
$$
定义域由上述极限在一致范数下存在的 $f\in C_0(\mathbb R^d)$ 组成。每个 $f\in C_c^\infty(\mathbb R^d)$ 都属于此定义域，且
$$
\mathcal Af(x)=b^T\nabla f(x)+\frac12\sum_{i,j=1}^dA_{ij}\partial_i\partial_jf(x)
+\int_{z\ne0}\bigl[f(x+z)-f(x)-1_{\{|z|<1\}}z^T\nabla f(x)\bigr]\nu(dz).
$$
$C_c^\infty$ 表示无限次连续可微且支集紧的函数；$\nabla f$ 是梯度，$\partial_i\partial_jf$ 是二阶偏导。[^1]

## 例：固定跳幅的生成元

考虑 $L_t=2N_t$，其中 $N$ 是速率为 $\lambda>0$ 的[Poisson 过程（Poisson process）](Poisson-process.md)。小时间 $h$ 内，零跳和一跳的概率分别为 $1-\lambda h+o(h)$ 和 $\lambda h+o(h)$，至少两跳的概率为 $o(h)$。故对光滑紧支集函数有 $\mathcal Af(x)=\lambda[f(x+2)-f(x)]$。即使 $f$ 在 $x$ 的某个邻域恒为零，$f(x+2)\ne0$ 仍会使生成元在 $x$ 非零。

## 积分的绝对收敛性

在小跳区，Taylor 公式使括号内绝对值不超过 $\tfrac12\sup_y\|D^2f(y)\|_{\mathrm{op}}\,|z|^2$，这里 $\|\cdot\|_{\mathrm{op}}$ 是欧氏范数诱导的矩阵算子范数。大跳区由 $2\|f\|_\infty$ 控制。两项分别由 Lévy 测度的小跳二阶条件和大跳质量有限保证可积。缺少线性补偿时，$\int_{|z|<1}|z|\nu(dz)$ 可能无穷，原来的积分会失去意义。

> [!proof]- 由带跳 Itô 公式推导
> 记右端为 $Gf$。由上面的支配及 $f$ 和各阶导数在无穷远处趋于零，支配收敛给出 $Gf\in C_0$。对 $x+L_t$ 应用[带跳 Itô 公式（Itô formula with jumps）](Jump-Ito-formula.md)。Brownian 积分的被积过程有界，小跳补偿积分的被积函数之模不超过 $\|\nabla f\|_\infty |z|$，故二者在有限时间内均为均值零的平方可积鞅。大跳项的被积函数有界且大跳强度有限，减去其可预测补偿项后也是均值零的鞅。[^2]
>
> 取期望，利用每条右连续且有左极限的路径至多有可数个跳跃时刻，在 $ds$ 积分中可把 $L_{s-}$ 换为 $L_s$，得到
> $$
> P_tf-f=\int_0^t P_sGf\,ds,\qquad
> \|t^{-1}(P_tf-f)-Gf\|_\infty
> \le\sup_{0\le s\le t}\|P_sGf-Gf\|_\infty.
> $$
> 由强连续性，右端趋于零。故 $f\in D(\mathcal A)$ 且 $\mathcal Af=Gf$。

## Brownian 运动与复合 Poisson 过程

标准[Brownian 运动（Brownian motion）](Brownian-motion.md)的生成元为 $\tfrac12\Delta$，其中 $\Delta=\sum_i\partial_i^2$。速率 $\lambda$、跳幅分布 $\rho$ 的[复合 Poisson 过程（Compound Poisson process）](Compound-Poisson-process.md)则为 $\mathcal Af(x)=\lambda\int[f(x+z)-f(x)]\rho(dz)$；这里已把标准截断漂移与补偿合并。

## 生成元的 Fourier 表示

令 $\psi$ 满足 $Ee^{iu^TL_t}=e^{t\psi(u)}$。对 $f\in C_c^\infty(\mathbb R^d)$，取 $\widehat f(u)=(2\pi)^{-d/2}\int e^{-iu^Tx}f(x)\,dx$，则[^1]
$$
\mathcal Af(x)=(2\pi)^{-d/2}\int_{\mathbb R^d}e^{iu^Tx}\psi(u)\widehat f(u)\,du.
$$

> [!proof]- 由 Fourier 反演推导
> 直接计算 $P_t(e^{iu^T\cdot})(x)=e^{iu^Tx}e^{t\psi(u)}$。这里复指数函数有界可测，但不属于 $C_0$，不能据此直接把它当成生成元定义域中的元素。对 $f$ 用 Fourier 反演和 Fubini 定理，差商的积分因子是 $(e^{t\psi(u)}-1)/t$。因为 $\operatorname{Re}\psi\le0$，该因子的模至多为 $|\psi(u)|$。由 Lévy–Khintchine 公式和前述二阶估计，$|\psi(u)|\le C(1+|u|^2)$。$\widehat f$ 迅速衰减，故可用支配收敛。误差估计中 $|e^{iu^Tx}|=1$ 与 $x$ 无关，从而收敛关于 $x$ 一致。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge University Press，2009，§3.3，第 163–165 页，Theorem 3.3.3(1)–(3) 与式 (3.13)。原书在 Schwartz 函数类上陈述，这里取其中的光滑紧支集函数。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge University Press，2009，§4.4，第 251–252 页，Theorem 4.4.7（Itô’s theorem 2）。
