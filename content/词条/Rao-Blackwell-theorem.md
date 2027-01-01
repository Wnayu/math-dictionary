---
title: "Rao–Blackwell 定理（Rao–Blackwell theorem）"
aliases: ["Rao–Blackwell 定理", "Rao–Blackwell theorem", "Rao–Blackwellization", "Rao-Blackwellization"]
type: theorem
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Rao–Blackwell 定理（Rao–Blackwell theorem）说明，在凸损失下，将决策规则对充分统计量取条件期望，风险不会增加。由 $U$ 构造 $\mathbb E_\theta[U\mid S]$ 的这一步称为 Rao–Blackwellization。[^1][^3][^4]

## 定理

设 $S$ 是[充分统计量（Sufficient statistic）](Sufficient-statistic.md)，$U=U(X)$ 为取值于凸集 $\mathcal D\subseteq\mathbb R^k$ 的非随机化[决策规则（decision rule）](Statistical-risk.md)。假设每个参数下 $\mathbb E_\theta\|U\|<\infty$，损失函数 $L(\theta,a)$ 对 $a$ 为非负可测凸函数。取共同版本 $V(S)=\mathbb E_\theta[U\mid S]$，使 $V(S)\in\mathcal D$。则对每个 $\theta$，[^1]
$$
\mathbb E_\theta V=\mathbb E_\theta U,\qquad
\mathbb E_\theta L(\theta,V)\le\mathbb E_\theta L(\theta,U).
$$
在某个 $\theta$ 下，若原风险有限、损失对 $a$ 严格凸且 $P_\theta(U\ne V)>0$，则该参数处的不等式严格成立。

> [!proof]- 证明
> 令 $K(s,dx)$ 为给定 $S=s$ 后样本的共同条件分布。由充分性，可取 $V(s)=\int U(x)K(s,dx)$，在积分不存在或不属于行动空间的例外点取任意固定行动。对每个参数，这些例外点均构成 $S$ 的分布下的零集。迭代取期望得第一式。
>
> 对固定的 $\theta$，由 [条件 Jensen 不等式（conditional Jensen inequality）](Conditional-expectation-properties.md)，
> $$
> L(\theta,V(S))\le \mathbb E_\theta[L(\theta,U)\mid S].
> $$
> 两边再取期望即得第二式。若原风险无穷，不等式自动成立。严格凸且原风险有限时，等号要求几乎每个 $s$ 下 $U$ 的条件分布都集中于 $V(s)$，即 $U=V$ 几乎必然。

## 平方误差损失

若 $U$ 为平方可积的实值[点估计量（Point estimator）](Point-estimator.md)，则对任意实值目标 $g(\theta)$，[^2]
$$
E_\theta(U-g(\theta))^2=E_\theta(V-g(\theta))^2+E_\theta(U-V)^2.
$$
所以 $V$ 的[均方误差（Mean squared error）](Mean-squared-error.md)不增，且对指定的 $\theta$，等号成立当且仅当 $P_\theta(U=V)=1$。若 $U$ 无偏，$V$ 也无偏。

> [!proof]- 证明
> [条件期望（Conditional expectation）](Conditional-expectation.md)给出 $E_\theta(U-V\mid S)=0$。而 $V-g(\theta)$ 是 $\sigma(S)$-可测的平方可积量，故 $E_\theta[(U-V)(V-g(\theta))]=0$。展开 $U-g(\theta)=(U-V)+(V-g(\theta))$ 的平方即得等式。
>
> 正交分解本身对任意子 $\sigma$-代数都成立。充分性保证取条件期望后可以选取一个对所有参数通用的统计量。[^2]

## 例：Bernoulli 样本的成功比例

设 $X_1,\ldots,X_n$ 独立同分布于 Bernoulli 分布，成功概率为 $p\in(0,1)$，令 $U=X_1$，$S=\sum_i X_i$。由对称性，所有 $E(X_i\mid S)$ 相等，和为 $S$，故 $V=S/n$。方差从 $p(1-p)$ 降为 $p(1-p)/n$。当 $n\ge2$ 时，这里的不等式严格成立。由二项分布族的[完备性（completeness）](Complete-statistic.md)和[Lehmann–Scheffé 定理（Lehmann–Scheffé theorem）](Lehmann-Scheffe-theorem.md)可知样本比例在无偏估计量中方差最小。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.3.2，第 117–118 页，Theorem 2.5(ii)（Rao–Blackwell theorem）。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，PDF 第 15–16 页，Rao–Blackwell Theorem 和平方误差下的方差比较。

[^3]: Duke University，STA 732，*Statistical Inference*，Lecture 05，2023 年春，幻灯片第 11 页（Rao–Blackwellization）。

[^4]: Victor Panaretos，[Statistical Theory](https://courses.physics.ucsd.edu/2018/Fall/physics210b/REFERENCES/Panaretos_slides.pdf#page=51)，École polytechnique fédérale de Lausanne，PDF 第 51–52 页，Rao–Blackwell 定理及术语 Rao–Blackwellization。
