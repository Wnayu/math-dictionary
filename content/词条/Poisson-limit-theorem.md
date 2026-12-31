---
title: "Poisson 极限定理（Poisson limit theorem）"
aliases: ["Poisson 极限定理", "Poisson limit theorem"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Poisson 极限定理（Poisson limit theorem）给出一行独立 Bernoulli 随机变量之和的极限分布。条件是该行最大的成功概率趋于零，且成功概率之和趋于某个有限值。[^1]

## 定理

对每个 $n$，设 $X_{n1},\ldots,X_{nk_n}$ 是独立 Bernoulli 变量，$P(X_{nj}=1)=p_{nj}$。若
$$
\max_jp_{nj}\to0,\qquad \sum_jp_{nj}\to\lambda\in[0,\infty),
$$
则 $S_n=\sum_jX_{nj}\Rightarrow\operatorname{Poisson}(\lambda)$，其中 $\lambda=0$ 时为集中于零的退化分布。 Durrett 的 Theorem 3.6.1 陈述 $\lambda>0$ 的情形。若 $\lambda=0$，由 $P(S_n>0)\le\mathbb ES_n=\sum_jp_{nj}\to0$ 立即得到结论。

> [!proof]- 证明
> 令 $z=e^{it}-1$，则 $\mathbb Ee^{itS_n}=\prod_j(1+p_{nj}z)$。因最大 $p_{nj}$ 趋零，对充分大的 $n$ 同时有 $|p_{nj}z|\le1/2$。在 $1$ 附近取满足 $\log1=0$ 的对数并作 Taylor 展开，得
> $$
> \sum_j\log(1+p_{nj}z)=z\sum_jp_{nj}+O_t\!\left(\sum_jp_{nj}^2\right).
> $$
> 误差不超过常数乘 $(\max_jp_{nj})\sum_jp_{nj}\to0$，故特征函数趋于 $\exp\{\lambda(e^{it}-1)\}$，这是 Poisson 分布的特征函数。由 Lévy 连续性定理得结论。

## 零次成功的概率

独立试验的成功率记为 $p_{n,k}$。若 $\sum_k p_{n,k}\to\lambda<\infty$ 且 $\max_k p_{n,k}\to0$，则 $\sum_k p_{n,k}^2\le(\max_k p_{n,k})\sum_kp_{n,k}\to0$。因此 $\log\prod_k(1-p_{n,k})=-\sum_kp_{n,k}+o(1)$，没有成功的概率趋于 $e^{-\lambda}$。

## 二项分布的 Poisson 极限

若 $X_n\sim\operatorname{Binomial}(n,p_n)$，$np_n\to\lambda$，则上面的条件自动成立。当 $\lambda>0$ 时，极限概率为 $P(Z=k)=e^{-\lambda}\lambda^k/k!$，$k=0,1,\ldots$，相应分布定义见[常用概率分布（Common probability distributions）](Common-probability-distributions.md)。 虽然整数点是极限分布函数的跳跃点，仍可对区间 $(k-1/2,k+1/2)$ 应用 [Portmanteau 定理（Portmanteau theorem）](Portmanteau-theorem.md)，得到 $P(X_n=k)\to P(Z=k)$。

## 例：同一事件重复计数

设 $B_{n1},\ldots,B_{nn}$ 独立且服从参数为 $\lambda/(2n)$ 的 Bernoulli 分布，其中 $\lambda>0$ 且 $n$ 充分大。把每个变量重复两次，得到 $2n$ 项。最大成功概率仍趋于零，期望之和仍为 $\lambda$，但行和 $2\sum_jB_{nj}\Rightarrow 2Z$，其中 $Z\sim\operatorname{Poisson}(\lambda/2)$。极限只取偶数，故不是参数 $\lambda$ 的 Poisson 分布。它是每次跳跃大小均为 $2$ 的[复合 Poisson 过程（Compound Poisson process）](Compound-Poisson-process.md)在单位时间的分布。

若保留独立性而令 $m_n=\sum_jp_{nj}\to\infty$，则 $\operatorname{Var}(S_n)\le m_n$，故 $S_n/m_n\xrightarrow P1$，不再有有限参数的 Poisson 极限。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§3.6，Theorem 3.6.1，第 167–168 页，原书每行有 $n$ 项且 $\lambda>0$，这里改用 $k_n$ 项并补充零极限的情形。
