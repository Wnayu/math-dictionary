---
title: "Rao–Blackwell 定理（Rao–Blackwell theorem）"
aliases: ["Rao–Blackwell 定理", "Rao–Blackwell theorem", "Rao–Blackwellization", "条件化改进"]
type: theorem
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若一个无偏估计量只用了第一条观测，能否把其余数据也用上？给定充分统计量后再取平均，可以去掉与目标无关的随机波动。

## 定理

设 $S$ 为[充分统计量（Sufficient statistic）](Sufficient-statistic.md)，$U$ 是在每个 $P_\theta$ 下平方可积的实值估计量。取不依赖 $\theta$ 的同一个版本 $V(S)=E_\theta(U\mid S)$。则 $E_\theta V=E_\theta U$，且对任意目标 $g(\theta)$，
$$
E_\theta(U-g(\theta))^2=E_\theta(V-g(\theta))^2+E_\theta(U-V)^2.
$$
所以 $V$ 的[均方误差（Mean squared error）](Mean-squared-error.md)不增，等号在给定参数下成立当且仅当 $U=V$ 几乎必然。对可积实值估计和凸损失，适用[条件 Jensen 不等式（Conditional Jensen inequality）](Conditional-expectation-properties.md)时也有风险不增。[^1]

> [!proof]- 平方损失下的证明
> [条件期望（Conditional expectation）](Conditional-expectation.md)给出 $E_\theta(U-V\mid S)=0$。而 $V-g(\theta)$ 是 $\sigma(S)$-可测的平方可积量，故 $E_\theta[(U-V)(V-g(\theta))]=0$。展开 $U-g(\theta)=(U-V)+(V-g(\theta))$ 的平方即得等式。
>
> 正交分解本身对任意条件信息都成立。充分性保证条件化后可以选取一个对所有参数通用的统计量。[^2]

## 从一次试验到样本比例

若 $X_1,\ldots,X_n$ 独立服从伯努利分布，令 $U=X_1$，$S=\sum_i X_i$。由对称性，所有 $E(X_i\mid S)$ 相等，和为 $S$，故 $V=S/n$。方差从 $p(1-p)$ 降为 $p(1-p)/n$。若再知道 $S$ 完备，[Lehmann–Scheffé 定理（Lehmann–Scheffé theorem）](Lehmann-Scheffe-theorem.md)还给出它在无偏估计类中的最优性。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Theorem 2.5(ii)，第 117 页。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 13–16 页。
