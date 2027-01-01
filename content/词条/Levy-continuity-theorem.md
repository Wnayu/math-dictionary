---
title: "Lévy 连续性定理（Lévy continuity theorem）"
aliases: ["Lévy 连续性定理", "Lévy continuity theorem"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Lévy 连续性定理（Lévy continuity theorem）说明，特征函数的逐点极限若在原点连续，就是某个概率测度的特征函数，并且原概率测度列弱收敛到该测度。[^1][^2]

## 定理

设 $\varphi_n$ 是实轴上概率测度 $\mu_n$ 的[特征函数（Characteristic function）](Characteristic-function.md)。

1. 若 $\mu_n\Rightarrow\mu$，则对每个 $t\in\mathbb R$，$\varphi_n(t)\to\varphi_\mu(t)$。
2. 若对每个 $t$，$\varphi_n(t)\to\varphi(t)$，且 $\varphi$ 在 $0$ 连续，则存在唯一概率测度 $\mu$，其特征函数为 $\varphi$，并且 $\mu_n\Rightarrow\mu$。

> [!proof]- 证明
> 第一点分别对有界连续的 $\cos(tx)$、$\sin(tx)$ 使用弱收敛定义。对第二点，取 $u>0$。对 $1-\cos(tx)$ 在 $[-u,u]$ 上积分，再用 Fubini 定理交换积分次序，得到
> $$
> \frac1{2u}\int_{-u}^{u}(1-\Re\varphi_n(t))\,dt
> =\int\left(1-\frac{\sin(ux)}{ux}\right)\mu_n(dx).
> $$
> 在 $x=0$ 处取 $\sin(ux)/(ux)=1$。当 $|x|>2/u$ 时括号至少为 $1/2$，故
> $$
> \mu_n(|x|>2/u)\le\frac1u\int_{-u}^{u}(1-\Re\varphi_n(t))\,dt.
> $$
> 固定 $u$ 先用控制收敛令 $n\to\infty$，再令 $u\downarrow0$；$\varphi(0)=1$ 及其在零点连续使右侧趋零。有限个首项可另扩大区间，因此 $\{\mu_n\}$ 紧。
>
> 由实直线的 [Prohorov 定理（Prohorov theorem）](Prohorov-theorem.md)可抽取弱收敛子列；第一点说明任一子列极限均有特征函数 $\varphi$。[特征函数反演（Characteristic function inversion）](Characteristic-function-inversion.md)保证唯一性，故每个子列都有进一步弱收敛到同一个概率测度的子列。这就推出全列弱收敛。

## 例：二项分布的 Poisson 极限

固定 $\lambda>0$，对 $n\ge\lambda$ 取 $X_n\sim\operatorname{Bin}(n,\lambda/n)$。则
$$
\varphi_n(t)=\left(1+\frac{\lambda(e^{it}-1)}{n}\right)^n\longrightarrow e^{\lambda(e^{it}-1)}.
$$
右端在零点连续，且是参数 $\lambda$ 的Poisson 分布的特征函数。这给出了[Poisson 极限定理（Poisson limit theorem）](Poisson-limit-theorem.md)中各次试验成功概率相同的情形。

## 反例：逐点极限在零点不连续

若 $\mu_n=N(0,n)$，则 $\varphi_n(t)=e^{-nt^2/2}\to1_{\{0\}}(t)$。极限在零点不连续，且对任意固定 $R>0$，$\mu_n([-R,R])=P(|Z|\le R/\sqrt n)\to0$，其中 $Z\sim N(0,1)$。故该族不紧，不存在概率测度的弱极限。

用特征函数证明[中心极限定理（Central limit theorem）](Central-limit-theorem.md)与[Poisson 极限定理（Poisson limit theorem）](Poisson-limit-theorem.md)时，均可用本定理从特征函数的逐点收敛推出依分布收敛。若给定 $\mathbb R^d$ 上的概率测度 $\mu$，则 $\mu_n\Rightarrow\mu$ 等价于对每个 $t\in\mathbb R^d$ 都有 $\varphi_n(t)\to\varphi_\mu(t)$。[^1][^2][^3]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 132–133 页，Theorem 3.3.17（Continuity theorem），第 200 页，Theorem 3.10.5。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 63 页，Theorem 4.3（uniqueness and continuity, Lévy）。

[^3]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），第 56 页，Theorem 1.9(ii)（Lévy–Cramér continuity theorem）。
