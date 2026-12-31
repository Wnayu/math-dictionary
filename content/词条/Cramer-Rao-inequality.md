---
title: "Cramér–Rao 不等式（Cramér–Rao inequality）"
aliases: ["Cramér–Rao 不等式", "Cramér–Rao inequality", "Cramér–Rao 下界", "克拉美–罗下界", "Cramér–Rao lower bound", "CRLB"]
type: theorem
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若无偏估计量的方差过小，它就很难随参数改变而保持正确的均值。把均值对参数的导数写成协方差，可以定量表达这个限制。

## 一维形式

设参数属于开区间，所有密度 $f_\theta$ 具有共同支撑，在支撑内为正，在其外为零。设 $f_\theta$ 对 $\theta$ 可微，$T$ 平方可积且 $E_\theta T=g(\theta)$。假设对 $h=1,T$ 均可交换求导与积分
$$
\frac d{d\theta}\int h f_\theta\,d\nu=\int h\,\partial_\theta f_\theta\,d\nu .
$$
若[Fisher 信息（Fisher information）](Fisher-information.md) $0<I(\theta)<\infty$，则
$$
\operatorname{Var}_\theta(T)\ge \frac{g'(\theta)^2}{I(\theta)} .
$$
等号成立当且仅当 $T-g(\theta)=g'(\theta)S_\theta/I(\theta)$ 几乎必然。[^1][^2]

> [!proof]- 证明
> 两次应用交换条件得到 $E_\theta S_\theta=0$ 及
> $$
> g'(\theta)=E_\theta[(T-g(\theta))S_\theta].
> $$
> 对右端应用 Cauchy–Schwarz 不等式。等价地，展开 $E_\theta[(T-g(\theta)-a S_\theta)^2]$ 并取 $a=g'(\theta)/I(\theta)$，所得非负余项同时给出下界和等号条件。

## 共同支撑与移动端点

独立 Bernoulli 样本的均值对 $p$ 无偏，方差正好为 $p(1-p)/n=1/I_n(p)$。

若 $X$ 在 $(0,\theta)$ 上均匀分布，则在观测落入区间内部时 $\partial_\theta\log f_\theta(X)=-1/\theta$。它的期望竟然非零。原因是
$$
\frac{d}{d\theta}\int_0^\theta\frac{dx}{\theta}=0,\qquad
\int_0^\theta\frac{\partial}{\partial\theta}\frac1\theta\,dx=-\frac1\theta .
$$
只对被积函数求导漏掉了移动端点。贸然把 $1/\theta^2$ 当作上述下界里的信息，会断言无偏估计量 $2X$ 的方差至少为 $\theta^2$，而实际方差是 $\theta^2/3$。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Theorem 3.3，式 (3.3)–(3.5)，Proposition 3.3，第 169–172 页。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 18–21 页，Cramér–Rao 下界与正则条件。
