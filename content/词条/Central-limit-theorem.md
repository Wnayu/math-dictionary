---
title: "中心极限定理（Central limit theorem）"
aliases: ["中心极限定理", "Central limit theorem", "Cramér–Wold 定理", "Cramér–Wold device"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对独立同分布且方差有限并严格为正的实随机变量，中心极限定理（central limit theorem）给出中心化的部分和除以其标准差后的极限分布。[^1]

## 独立同分布情形的中心极限定理

设 $X_k$ 独立同分布，$\mu=\mathbb EX_1$，$0<\sigma^2=\operatorname{Var}(X_1)<\infty$。则
$$
\frac{\sum_{k=1}^nX_k-n\mu}{\sigma\sqrt n}\Rightarrow N(0,1).
$$
这里 $\Rightarrow$ 是[依分布收敛（Convergence in distribution）](Weak-convergence-of-measures.md)，$N(0,1)$ 为标准正态分布。

> [!proof]- 证明
> 令 $Y_k=(X_k-\mu)/\sigma$。记 $\varphi_Y$ 为 $Y_1$ 的特征函数。由二阶矩有限、$\mathbb EY_1=0$ 和 $\mathbb E Y_1^2=1$ 得到 $\varphi_Y(u)=1-u^2/2+o(u^2)$。由独立性，归一化和的特征函数为
> $$
> \left[\varphi_Y(t/\sqrt n)\right]^n
> =\left[1-\frac{t^2}{2n}+o(n^{-1})\right]^n\to e^{-t^2/2}.
> $$
> 极限是标准正态的特征函数并在零点连续，由 Lévy 连续性定理得到结论。

## 例：二项分布的标准化直方图

令 $S_n\sim\operatorname{Bin}(n,1/2)$，$Z_n=(2S_n-n)/\sqrt n$。相邻可达值之间的距离是 $h_n=2/\sqrt n$。在 $Z_n=z$ 处画宽为 $h_n$ 的柱时，柱高应为 $P(Z_n=z)/h_n$，这样每根柱的面积才等于对应概率，所有柱的总面积才与标准正态密度的积分一致。 这种画法本身只规定柱的面积。要从概率估计柱高与正态密度的差，还可用 [局部极限定理（Local limit theorem）](Local-limit-theorem.md)。

## 多维中心极限定理

若 $X_k\in\mathbb R^d$ 独立同分布，均值向量为 $\mu$、协方差矩阵为有限的 $\Sigma$，则 $n^{-1/2}\sum_{k\le n}(X_k-\mu)\Rightarrow N_d(0,\Sigma)$。$\Sigma$ 可以奇异，此时极限集中于一个真线性子空间。对固定 $t\in\mathbb R^d$，$\langle t,X_k-\mu\rangle$ 的方差为 $t^\mathsf{T}\Sigma t$。若它为正，则可用一维中心极限定理。若它为零，则每个这样的中心化投影几乎必然等于零。两种情形的联合特征函数极限均为 $\exp(-t^\mathsf{T}\Sigma t/2)$。[^1]

非同分布独立三角阵列见[Lindeberg–Feller 定理（Lindeberg–Feller theorem）](Lindeberg-Feller-theorem.md)；误差界见[Berry–Esseen 定理（Berry–Esseen theorem）](Berry-Esseen-theorem.md)；路径层面的极限见[Donsker 定理（Donsker theorem）](Donsker-theorem.md)。

## Cramér–Wold 定理

Cramér–Wold 定理（Cramér–Wold device）适用于任意 $\mathbb R^d$ 值[随机向量（Random vector）](Random-vector.md)序列：$Z_n\Rightarrow Z$ 当且仅当对每个 $u\in\mathbb R^d$，$\langle u,Z_n\rangle\Rightarrow\langle u,Z\rangle$。必要性来自连续映射；充分性是因为每个投影的特征函数在参数 $1$ 处收敛，给出 $\mathbb Ee^{i\langle u,Z_n\rangle}\to\mathbb Ee^{i\langle u,Z\rangle}$，再用多维 Lévy 连续性定理。仅检查各坐标不够。例如 $Z\sim N(0,1)$ 时，$(Z,Z)$ 与 $(Z,-Z)$ 的坐标分布分别相同，在 $(1,1)$ 方向的投影却分别为 $2Z$ 和 $0$。[^2]

**注**：大数定律使用 $n$ 尺度描述均值，中心极限定理使用 $\sqrt n$ 尺度描述中心化波动。无限方差不能直接代入这里的 $\sigma$；某些重尾分布对应[稳定分布（Stable distribution）](Stable-distribution.md)及不同归一化。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 144 页，Theorem 3.4.1，第 200 页，Theorems 3.10.5–3.10.7（Cramér–Wold device、The central limit theorem in $\mathbb R^d$）。

[^2]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），第 56 页，Theorem 1.9(iii)（Cramér–Wold device）。
