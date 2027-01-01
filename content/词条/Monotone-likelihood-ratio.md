---
title: "单调似然比（Monotone likelihood ratio）"
aliases: ["单调似然比", "Monotone likelihood ratio", "MLR", "Karlin–Rubin 定理", "Karlin–Rubin theorem"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



[Neyman–Pearson 引理（Neyman–Pearson lemma）](Neyman-Pearson-lemma.md)为给定的两个分布给出最强检验。若对每一对 $\theta_1<\theta_2$，似然比都随同一统计量不减，就可以用该统计量构造单侧假设的一致最强检验。[^1]

## 定义

设 $\{P_\theta:\theta\in\Theta\subset\mathbb R\}$ 相对于同一个 $\sigma$-有限测度 $\nu$ 有密度 $f_\theta$，取非负有限的版本。设 $T$ 是实值[统计量（Statistic）](Statistic.md)。若对任意 $\theta_1<\theta_2$，存在非减函数 $r_{21}:\mathbb R\to[0,\infty]$，使得[^1][^2]
$$
\frac{f_{\theta_2}(x)}{f_{\theta_1}(x)}
=r_{21}(T(x))\qquad
\text{当 }f_{\theta_1}(x)+f_{\theta_2}(x)>0,
$$
则称该族关于 $T$ 有单调似然比（monotone likelihood ratio，MLR）。约定正数除以零为 $+\infty$。两个密度均为零的点不参加比较。

## 单调函数的期望

若 $\psi$ 有界且非减，则 $E_\theta[\psi(T)]$ 随 $\theta$ 不减。[^1]

> [!proof]- 证明
> 固定 $\theta_1<\theta_2$，记 $f_i=f_{\theta_i}$，$A=\{f_2<f_1\}$，$B=\{f_2>f_1\}$。若 $f_1=f_2$ 几乎处处成立，结论显然。否则 $A,B$ 均有正测度。对 $x\in A$、$y\in B$，有 $r_{21}(T(x))<1<r_{21}(T(y))$，故 $T(x)<T(y)$。取 $a=\sup_{x\in A}\psi(T(x))$，在 $B$ 上就有 $\psi(T)\ge a$。于是
> $$
> E_{\theta_2}\psi(T)-E_{\theta_1}\psi(T)
> =\int(\psi(T)-a)(f_2-f_1)\,d\nu\ge0.
> $$

若两密度在共同支撑上均严格为正，还可以通过协方差证明上述结论。

> [!proof]- 证明
> 在 $P_{\theta_1}$ 下，$r=r_{21}$ 满足 $E_{\theta_1}r(T)=1$。令 $T'$ 为 $T$ 的独立同分布副本，则
> $$
> \begin{aligned}
> E_{\theta_2}\psi(T)-E_{\theta_1}\psi(T)
> &=\operatorname{Cov}_{\theta_1}(r(T),\psi(T))\\
> &=\tfrac12 E_{\theta_1}[(r(T)-r(T'))(\psi(T)-\psi(T'))]\ge0.
> \end{aligned}
> $$
> 最后一步用了 $r$ 与 $\psi$ 同为非减函数。

## 单侧检验与 Karlin–Rubin 定理

设上面的单调似然比条件成立，$\theta_0\in\Theta$。检验单侧假设 $H_0:\theta\le\theta_0$ 对 $H_1:\theta>\theta_0$。取 $c\in\mathbb R$ 和 $\gamma\in[0,1]$ 使得[^1][^3]
$$
\varphi_*(x)=\mathbf1_{\{T(x)>c\}}+\gamma\mathbf1_{\{T(x)=c\}},
\qquad E_{\theta_0}\varphi_*=\alpha,\qquad 0<\alpha<1 .
$$
则 $\varphi_*$ 是大小为 $\alpha$ 的[一致最强检验（uniformly most powerful test）](Power-function.md)。这个结论称为 Karlin–Rubin 定理（Karlin–Rubin theorem）。[^3]

> [!proof]- 证明
> 取 $c$ 为 $P_{\theta_0}$ 下 $T$ 的 $1-\alpha$ 分位数。此时 $P_{\theta_0}(T>c)\le\alpha\le P_{\theta_0}(T\ge c)$，在 $T=c$ 上随机化即可达到给定的 $\alpha$。因 $\varphi_*$ 是 $T$ 的非减函数，原假设下的拒绝概率在 $\theta_0$ 处达到最大值 $\alpha$。
>
> 固定 $\theta>\theta_0$。写 $f_\theta/f_{\theta_0}=r(T)$，取 $b=r(c)$。因 $P_{\theta_0}(T\ge c)\ge\alpha>0$ 且似然比在 $P_{\theta_0}$ 下几乎必然有限，故 $b<\infty$。在 $T>c$ 时有 $f_\theta\ge b f_{\theta_0}$，在 $T<c$ 时有 $f_\theta\le b f_{\theta_0}$，在 $T=c$ 时两者相等。因此对任一水平为 $\alpha$ 的检验 $\varphi$，
> $$
> (\varphi_*-\varphi)(f_\theta-b f_{\theta_0})\ge0,\qquad
> E_\theta(\varphi_*-\varphi)\ge b(\alpha-E_{\theta_0}\varphi)\ge0.
> $$
> 同一个 $\varphi_*$ 对所有 $\theta>\theta_0$ 成立，故为一致最强检验。

**注**：也可先取[充分统计量（Sufficient statistic）](Sufficient-statistic.md) $T$，再验证 $T$ 的分布族有单调似然比。因为任意检验取给定 $T$ 的条件期望后势函数不变，只比较基于 $T$ 的检验就足够了。个人笔记中的 Karlin–Rubin 定理采用这一表述，并在 $\alpha=P_{\theta_0}(T>c)$ 时取 $\gamma=0$。[^1][^2]

## 例：二项分布与均匀分布

若 $K\sim\operatorname{Bin}(n,p)$ 且 $0<p_1<p_2<1$，似然比为
$$
\left(\frac{1-p_2}{1-p_1}\right)^n
\left(\frac{p_2(1-p_1)}{p_1(1-p_2)}\right)^K.
$$
第二个括号大于一，似然比随 $K$ 严格递增。故拒绝域取成功次数较大的一端，必要时在临界值处随机化。具体数值见[势函数（Power function）](Power-function.md)。[^1]

再设 $X_i$ 独立同分布于 $U(0,\theta)$，$\theta>0$，在样本空间 $(0,\infty)^n$ 上记 $M=\max_i X_i$。密度为 $\theta^{-n}\mathbf1_{\{M<\theta\}}$。当 $0<\theta_1<\theta_2$ 时，似然比在 $M<\theta_1$ 时为 $(\theta_1/\theta_2)^n$，在 $\theta_1\le M<\theta_2$ 时为 $+\infty$。因此支撑随参数变化时仍可能有单调似然比。[^1][^2]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§6.1 第 394 页，充分统计量与势函数。Example 6.2，第 396 页。§6.1.2，Definition 6.2、Lemma 6.3、Examples 6.3–6.4、Theorem 6.2(i) 及式 (6.11)，第 397–400 页。共同支撑下的协方差证明为补充。

[^2]: 个人笔记，*数理统计补充·假设检验部分*，PDF 第 12–14 页，单调似然比、例 7–8 和 Karlin–Rubin Theorem。

[^3]: Caltech，CS/CNS/EE/IDS 165，[Neyman Pearson Detection](https://tensorlab.cms.caltech.edu/users/anima/teaching_2020/2020_lec4.pdf#page=18)，Karlin Rubin Theorem，包含临界点随机化的版本。
