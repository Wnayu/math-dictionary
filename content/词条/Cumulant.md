---
title: "累积量（Cumulant）"
aliases: ["累积量", "Cumulant", "累积量生成函数", "Cumulant generating function"]
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



累积量（cumulant）可由矩母函数的对数在零点的各阶导数定义。独立随机变量之和的各阶累积量等于相应累积量之和。一阶、二阶累积量分别为期望和方差。[^1][^2]

## 定义

若实值随机变量 $X$ 的[矩母函数（Moment-generating function）](Moment-generating-function.md)在原点附近有限，则定义累积量生成函数（cumulant generating function）$K_X$ 和第 $r$ 阶累积量（$r=1,2,\ldots$）为[^1][^2]
$$
K_X(t)=\log\mathbb Ee^{tX},\qquad \kappa_r(X)=K_X^{(r)}(0).
$$
若只假定 $\mathbb E|X|^r<\infty$，则可用[特征函数（Characteristic function）](Characteristic-function.md) $\varphi_X$ 定义 $\kappa_j=i^{-j}(\log\varphi_X)^{(j)}(0)$，$1\le j\le r$。[^1] 因为 $\varphi_X(0)=1$ 且 $\varphi_X$ 连续，可在零的一个邻域内取满足 $\log\varphi_X(0)=0$ 的连续对数。在矩母函数于零附近有限时，两种定义由 Taylor 展开给出相同的值。

## 例：Poisson 分布的累积量

若 $X$ 服从参数 $\lambda$ 的Poisson 分布，则 $K_X(t)=\lambda(e^t-1)$，所以每个正整数阶的累积量都为 $\lambda$。对于 $X-\lambda$ 时，只需从 $K_X$ 减去 $\lambda t$。一阶累积量变为零，其余各阶保持不变。

## 前四阶累积量

记 $\mu=\mathbb EX$，则
$$
\kappa_1=\mu,\qquad \kappa_2=\mathbb E(X-\mu)^2,\qquad
\kappa_3=\mathbb E(X-\mu)^3,
$$
$$
\kappa_4=\mathbb E(X-\mu)^4-3\bigl(\mathbb E(X-\mu)^2\bigr)^2.
$$
每条公式均要求相应绝对矩有限，不能把不存在的高阶矩当作零。

> [!proof]- 证明
> 先假设矩母函数在零附近有限。令 $m_j=\mathbb E[(X-\mu)^j]$，则中心化变量 $X-\mu$ 的矩母函数满足 $M(t)=1+m_2t^2/2+m_3t^3/6+m_4t^4/24+o(t^4)$。用 $\log(1+u)=u-u^2/2+o(u^2)$ 得
> $$
> \log M(t)=\frac{m_2t^2}2+\frac{m_3t^3}6+\frac{(m_4-3m_2^2)t^4}{24}+o(t^4).
> $$
> 非中心化时 $K_X(t)=\mu t+K_{X-\mu}(t)$，由此得到所列公式。只有有限四阶矩时，改用特征函数的有限阶 Taylor 展开，即将 $t$ 换成 $it$ 后保留至四阶，余项为 $o(t^4)$。若只计算前 $j<4$ 阶，展开至 $j$ 阶即可。

## 可加性与正态分布

若 $X,Y$ 独立且矩母函数在零附近均有限，则 $K_{X+Y}=K_X+K_Y$，因而所有已定义阶数有 $\kappa_r(X+Y)=\kappa_r(X)+\kappa_r(Y)$。若只假设相应绝对矩有限，在零附近对 $\varphi_{X+Y}=\varphi_X\varphi_Y$ 取连续对数可得相同结论。同时 $\kappa_r(aX)=a^r\kappa_r(X)$；平移仅改变一阶累积量。

若 $X\sim N(\mu,\sigma^2)$，则 $K_X(t)=\mu t+\sigma^2t^2/2$，故三阶及以上累积量为零。[^2] 若 $X_1,\ldots,X_n$ 独立同分布，$\mathbb EX_1=0$，$\operatorname{Var}(X_1)=1$，$\mathbb E|X_1|^r<\infty$，则 $\kappa_r(n^{-1/2}\sum_{j=1}^n X_j)=n^{1-r/2}\kappa_r(X_1)$。特别地，三阶累积量是原来的 $n^{-1/2}$ 倍。关于分布函数近似的附加条件，见 [Edgeworth 展开（Edgeworth expansion）](Edgeworth-expansion.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，§11.4.3 Relationship between moments and cumulants，第 211 页（特征函数的对数），§11.6.2，第 219 页（矩母函数的对数）。

[^2]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§1.3，第 34 页，式 (1.55) 和正态分布的例子（cumulant generating function、cumulants）。
