---
title: "复合 Poisson 过程（Compound Poisson process）"
aliases: ["复合Poisson过程", "Compound Poisson process", "复合Poisson分布", "Compound Poisson distribution"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



复合 Poisson 过程在 Poisson 过程的每个到达时刻加上一个随机向量。给定计数后，这些向量仍相互独立且同分布。[^1]

## 定义

设 $N$ 是强度 $\lambda\ge0$ 的[Poisson 过程（Poisson process）](Poisson-process.md)，$(Z_j)_{j\ge1}$ 是与整个 $N$ 独立的独立同分布 $\mathbb R^d$ 值[随机向量（Random vector）](Random-vector.md)，公共分布为 $\rho$。定义
$$
X_t=\sum_{j=1}^{N_t}Z_j,
$$
空和约定为零。对固定的 $t$，$X_t$ 的分布称为复合 Poisson 分布（compound Poisson distribution）。若所有 $Z_j=1$，就得到原计数过程。[^1]

## 例：复合 Poisson 分布的方差

在一维情形，若 $J=Z_1$ 等概率取 $1$ 或 $3$，则 $\mathbb E J=2$、$\operatorname{Var}(J)=1$。与跳幅独立的泊松计数 $N_t$ 具有均值和方差 $\lambda t$。给定次数时总和的方差为 $N_t$，条件均值为 $2N_t$。由全方差公式，总和 $X_t$ 的方差为 $\lambda t+4\lambda t=5\lambda t$。

## 特征函数与 Lévy 测度

对 $u\in\mathbb R^d$，记分布 $\rho$ 的[特征函数（Characteristic function）](Characteristic-function.md)为 $\widehat\rho(u)=\int e^{iu^Tz}\rho(dz)$。条件于计数可得
$$
E e^{iu^TX_t}=\exp\{\lambda t(\widehat\rho(u)-1)\}.
$$

> [!proof]- 证明
> 先固定 $t$。由于整个计数过程与标记序列独立，对满足 $P(N_t=n)>0$ 的 $n$，给定 $N_t=n$ 后，前 $n$ 个标记仍独立且具有分布 $\rho$，所以
> $$
> E[e^{iu^TX_t}\mid N_t=n]
> =\prod_{j=1}^n E e^{iu^TZ_j}=\widehat\rho(u)^n.
> $$
> $n=0$ 时空乘积为 $1$。于是
> $$
> \begin{aligned}
> E e^{iu^TX_t}
> &=\sum_{n=0}^\infty P(N_t=n)\widehat\rho(u)^n\\
> &=e^{-\lambda t}\sum_{n=0}^\infty\frac{(\lambda t\widehat\rho(u))^n}{n!}
> =e^{\lambda t(\widehat\rho(u)-1)}.
> \end{aligned}
> $$
> 级数绝对收敛，因为 $|\widehat\rho(u)|\le1$。这也包含 $\lambda=0$ 或 $t=0$ 的退化情形。[^2]
>
> 为核实过程的独立增量，取 $0=t_0<\cdots<t_m$，记 $K_j=N_{t_j}-N_{t_{j-1}}$。给定所有计数 $K_1,\ldots,K_m$ 后，不同区间使用标记序列中互不相交的连续块，故
> $$
> E\!\left[\exp\!\left(i\sum_{j=1}^m u_j^T(X_{t_j}-X_{t_{j-1}})\right)\middle|K_1,\ldots,K_m\right]
> =\prod_{j=1}^m\widehat\rho(u_j)^{K_j}.
> $$
> 再利用 Poisson 计数的独立增量，对计数取期望，得到
> $$
> \prod_{j=1}^m\exp\!\left(\lambda(t_j-t_{j-1})(\widehat\rho(u_j)-1)\right).
> $$
> 联合特征函数分解为各增量的特征函数，证明独立性；每个因子只依赖区间长度，所以增量平稳。[^3]

对 $\mathbb R^d\setminus\{0\}$ 中的 Borel 集 $B$，过程的[Lévy 测度（Lévy measure）](Levy-measure.md)为 $\nu(B)=\lambda\rho(B)$。若 $\rho(\{0\})>0$，零标记不产生跳跃，实际的跳跃速率为 $\lambda(1-\rho(\{0\}))$。

按[Lévy–Khintchine 公式（Lévy–Khintchine formula）](Levy-Khintchine-formula.md)取截断函数 $h(z)=z\mathbf1_{\{|z|<1\}}$。由
$$
\int (e^{iu^\mathsf{T}z}-1)\,\nu(dz)
=iu^\mathsf{T}\int h(z)\,\nu(dz)+
\int (e^{iu^\mathsf{T}z}-1-iu^\mathsf{T}h(z))\,\nu(dz)
$$
可知相应三元组是 $(\int h\,d\nu,0,\nu)$。若取零截断函数，则漂移参数等于零。

## 期望、协方差与样本路径

若 $E|Z_1|<\infty$，则 $EX_t=\lambda t EZ_1$。若实向量 $Z_1$ 平方可积，则
$$
\operatorname{Cov}(X_t)=\lambda t\,E[Z_1Z_1^T].
$$
设 $m=EZ_1$。给定 $N_t$ 的条件协方差是 $N_t\operatorname{Cov}(Z_1)$，条件期望的协方差是 $\lambda t\,mm^\mathsf{T}$。两项先分别取期望再相加，得到上式。条件方差公式见[方差与协方差（Variance and covariance）](Covariance.md)。[^4]

几乎必然地，有限时间内只有有限次到达，故路径在紧区间上有界变差，即使跳幅分布没有一阶矩，仍可逐路径有限求和。这种路径有限性不推出 $E|X_t|<\infty$。

## 与一般 Lévy 过程的关系

Lévy 测度有限、高斯 部分为零的 Lévy 过程可写成确定性线性漂移加复合 Poisson 过程。无限跳跃强度不能用一个有限速率 Poisson 计数表示。在[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)中用[补偿 Poisson 积分（Compensated Poisson integral）](Compensated-Poisson-integral.md)处理小跳；若小跳一阶绝对可积，也可直接作绝对收敛的跳跃和，见[Lévy 过程的路径变差（Path variation of Lévy processes）](Levy-path-variation.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 27 页，Proposition 1.2.11。第 49–50 页，式 (1.22) 及 Proposition 1.3.11。

[^2]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，第 8 页，Example 1.1.16。

[^3]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 97 页，Example 4.22。上文用联合特征函数证明向量情形，不要求一阶矩存在。

[^4]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 177 页，Theorem 3.7.3（一维随机和的方差公式，多维公式由条件协方差给出）。
