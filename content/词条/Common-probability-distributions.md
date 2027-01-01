---
title: "常用概率分布（Common probability distributions）"
aliases: ["常用概率分布", "Common probability distributions", "Bernoulli分布", "Bernoulli distribution", "Poisson分布", "Poisson distribution", "均匀分布", "Uniform distribution", "二项分布", "Binomial distribution", "几何分布", "Geometric distribution", "指数分布", "Exponential distribution", "Gamma分布", "Gamma distribution", "Beta分布", "Beta distribution", "正态分布", "Normal distribution", "Cauchy分布", "Cauchy distribution"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



对取值于可数集的随机变量，$p_X(x)=P(X=x)$ 称为概率质量函数（probability mass function）。它也是相对于该可数集上计数测度的密度。以下连续分布的密度则以 Lebesgue 测度为参考测度。见[随机变量的分布（Law of a random variable）](Law-of-a-random-variable.md)。[^1][^3][^4]

## 离散分布

### Bernoulli 分布（Bernoulli distribution）

参数 $p\in[0,1]$，质量函数为 $P(X=1)=p$、$P(X=0)=1-p$。均值为 $p$，方差为 $p(1-p)$。

### 二项分布（Binomial distribution）

参数为非负整数 $n$ 和 $p\in[0,1]$，
$$
P(X=k)=\binom nkp^k(1-p)^{n-k},\qquad k=0,\ldots,n.
$$
均值为 $np$，方差为 $np(1-p)$。

### Poisson 分布（Poisson distribution）

参数 $\lambda>0$，
$$
P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!},\qquad k=0,1,\ldots.
$$
均值和方差均为 $\lambda$。

### 几何分布（Geometric distribution）

参数 $p\in(0,1]$，质量函数为 $P(X=k)=(1-p)^{k-1}p$，$k=1,2,\ldots$。均值为 $1/p$，方差为 $(1-p)/p^2$。

这里 $\binom nk=n!/[k!(n-k)!]$，$n!=1\cdot2\cdots n$，$0!=1$。当 $p=0$ 或 $1$ 时，二项分布分别集中在 $0$ 或 $n$，当 $n=0$ 时集中在 $0$。允许 Poisson 参数 $\lambda=0$ 时，定义该分布集中在 $0$。几何分布在 $p=1$ 时集中在 $1$，$p=0$ 时上式在正整数上不能给出概率分布。[^3]

当 $p=1/2$ 时，Bernoulli 试验可由抛掷一枚公平硬币实现。$n$ 个相互独立、参数均为 $p$ 的 Bernoulli 变量之和服从二项分布。[^1][^2] 本文的几何变量 $X$ 是首次成功所需的试验次数。若改记首次成功之前的失败次数，则为 $X-1$，取值从 $0$ 开始，均值为 $(1-p)/p$。

## 例：独立 Bernoulli 试验中的成功次数与首次成功时间

以成功率 $p\in(0,1)$ 反复独立试验，记前 $n$ 次的成功数为 $S_n$，首次成功的试验序号为 $T$。则 $S_n$ 服从二项分布，$T$ 服从从 $1$ 开始计数的几何分布。事件 $\{T>n\}=\{S_n=0\}$ 立即给出 $P(T>n)=(1-p)^n$。

## 具有 Lebesgue 密度的分布

取以下各个密度在所列区间之外为零。各分布的期望和方差可与 Shao 的表 1.2 对照。[^3]

### 均匀分布（Uniform distribution）

参数 $a<b$，密度为 $f(x)=1/(b-a)$（$a<x<b$）。均值为 $(a+b)/2$，方差为 $(b-a)^2/12$。

### 指数分布（Exponential distribution）

速率参数 $\lambda>0$，密度为 $f(x)=\lambda e^{-\lambda x}$（$x>0$）。均值为 $1/\lambda$，方差为 $1/\lambda^2$。

### Gamma 分布（Gamma distribution）

形状参数 $\alpha>0$、速率参数 $\beta>0$。采用 Durrett 的参数化，将书中的 $\lambda$ 记为 $\beta$。Shao 表 1.2 用尺度参数 $\gamma$，两种记号由 $\gamma=1/\beta$ 对应。[^1][^3]
$$
f(x)=\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x},\qquad x>0.
$$
均值为 $\alpha/\beta$，方差为 $\alpha/\beta^2$。[^1][^3]

### Beta 分布（Beta distribution）

参数 $\alpha,\beta>0$，
$$
f(x)=\frac{x^{\alpha-1}(1-x)^{\beta-1}}{B(\alpha,\beta)},\qquad 0<x<1.
$$
均值为 $\alpha/(\alpha+\beta)$，方差为 $\alpha\beta/[(\alpha+\beta)^2(\alpha+\beta+1)]$。

### 正态分布（Normal distribution）

位置参数 $m\in\mathbb R$、标准差 $\sigma>0$，
$$
f(x)=\frac{1}{\sqrt{2\pi\sigma^2}}\exp\left(-\frac{(x-m)^2}{2\sigma^2}\right),\qquad x\in\mathbb R.
$$
均值为 $m$，方差为 $\sigma^2$，记为 $N(m,\sigma^2)$。

### Cauchy 分布（Cauchy distribution）

位置参数 $a\in\mathbb R$、尺度参数 $\gamma>0$，
$$
f(x)=\frac{\gamma}{\pi((x-a)^2+\gamma^2)},\qquad x\in\mathbb R.
$$
均值未定义，二阶矩为无穷。下面给出一阶不可积的计算。

当 $r,s>0$ 时，密度中的 Gamma 函数与 Beta 函数满足
$$
\begin{aligned}
\Gamma(r)&=\int_0^\infty t^{r-1}e^{-t}\,dt,\\
B(r,s)&=\int_0^1 t^{r-1}(1-t)^{s-1}\,dt\\
&=\frac{\Gamma(r)\Gamma(s)}{\Gamma(r+s)}.
\end{aligned}
$$

一般正态分布记为 $N(m,\sigma^2)$，标准形式是 $N(0,1)$，一般高斯向量和退化协方差见[高斯过程（Gaussian process）](Gaussian-process.md)。

区间端点是否包含不影响均匀分布；记实直线上的 Lebesgue 测度为 $m$，则 $P_X(B)=m(B\cap[a,b])/(b-a)$。有限集合上的均匀概率仍按集合大小归一化，见[概率测度（Probability measure）](Probability-measure.md)。

## 矩的计算与存在性

> [!proof]- Poisson 与 Gamma 的矩
> 对 Poisson 变量，$EX=\sum_{k\ge1}k e^{-\lambda}\lambda^k/k!=\lambda$，同理 $E[X(X-1)]=\lambda^2$，故 $EX^2=\lambda^2+\lambda$，方差为 $\lambda$。对 Gamma 变量，积分换元 $y=\beta x$ 给 $EX^r=\beta^{-r}\Gamma(\alpha+r)/\Gamma(\alpha)$，适用于 $r> -\alpha$；取 $r=1,2$ 并用 $\Gamma(a+1)=a\Gamma(a)$ 得上列均值和方差。

标准 Cauchy 密度为 $1/(\pi(1+x^2))$。其正半轴一阶积分 $\int_0^R x/\{\pi(1+x^2)\}dx=\log(1+R^2)/(2\pi)$ 趋于无穷，负部的积分也趋于无穷，所以对称性不能把[期望（Expectation）](Expectation.md)定义为零。

## 分布与过程

Poisson 分布描述一个计数变量，[Poisson 过程（Poisson process）](Poisson-process.md)还要指定不同时间之间的联合分布。正态边缘分布也不自动使一个过程成为高斯过程；高斯性要求所有有限线性组合都服从正态分布，允许退化为常数。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，Examples 1.2.3、1.6.10–1.6.14，第 12、33–35 页，Example 2.1.17 与 Theorem 2.1.18 的证明，第 51 页，Example 3.3.16，第 131 页。

[^2]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，§2.10.7，第 45 页（uniform、normal、Cauchy、exponential、binomial、Poisson）。

[^3]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§1.3，Tables 1.1–1.2，第 18、20 页。指数分布取 $a=0$、$\theta=1/\lambda$。几何分布在 Durrett 的 $0<p<1$ 上定义，并补入 $p=1$ 的退化情形。

[^4]: Penn State，[*STAT 414: Introduction to Probability Theory*，Lesson 7](https://online.stat.psu.edu/stat414/Lesson07)（probability mass function）。
