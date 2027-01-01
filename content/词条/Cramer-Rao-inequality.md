---
title: "Cramér–Rao 不等式（Cramér–Rao inequality）"
aliases: ["Cramér–Rao 不等式", "Cramér–Rao inequality", "Cramér–Rao 下界", "克拉美–罗下界", "Cramér–Rao lower bound", "CRLB", "信息不等式", "Information inequality"]
type: theorem
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Cramér–Rao 不等式（Cramér–Rao inequality）在一定的可微性和可积性条件下，给出无偏估计量的方差下界。Shao 称该下界为 Cramér–Rao 下界（Cramér–Rao lower bound），称相应的不等式为信息不等式（information inequality）。下界的英文缩写为 CRLB。[^1][^2][^3]

## 一维形式

设参数属于开区间，样本 $X$ 相对于同一个测度 $\nu$ 的各个密度 $f_\theta$ 具有共同支撑，在支撑内为正，在其外为零。设 $f_\theta$ 对 $\theta$ 可微，统计量 $T=T(X)$ 在每个 $P_\theta$ 下平方可积，且 $g(\theta)=E_\theta T$ 可微。假设对 $h=1,T$ 均可交换求导与积分
$$
\frac d{d\theta}\int h f_\theta\,d\nu=\int h\,\partial_\theta f_\theta\,d\nu .
$$
记 $S_\theta=\partial_\theta\log f_\theta(X)$。若[Fisher 信息（Fisher information）](Fisher-information.md) $I(\theta)=E_\theta S_\theta^2$ 有限且严格为正，则[^1]
$$
\operatorname{Var}_\theta(T)\ge \frac{g'(\theta)^2}{I(\theta)} .
$$
在给定的 $\theta$ 处，等号成立当且仅当 $T-g(\theta)=g'(\theta)S_\theta/I(\theta)$ 在 $P_\theta$ 下几乎必然成立。

> [!proof]- 证明
> 两次应用交换条件得到 $E_\theta S_\theta=0$ 及
> $$
> g'(\theta)=E_\theta[(T-g(\theta))S_\theta].
> $$
> 对右端应用 Cauchy–Schwarz 不等式。等价地，展开 $E_\theta[(T-g(\theta)-a S_\theta)^2]$ 并取 $a=g'(\theta)/I(\theta)$，所得非负余项同时给出下界和等号条件。

## 多维参数与实值估计量

设 $\Theta\subset\mathbb R^d$ 为开集，统计量 $T$ 仍取实值。将以上微分条件逐坐标施加，设得分 $S_\theta=\nabla_\theta\log f_\theta(X)$ 的各分量平方可积，且信息矩阵 $I(\theta)=E_\theta[S_\theta S_\theta^{\mathsf T}]$ 正定。则[^1]
$$
\operatorname{Var}_\theta(T)\ge
\nabla g(\theta)^{\mathsf T}I(\theta)^{-1}\nabla g(\theta).
$$

> [!proof]- 证明
> 由交换条件，$E_\theta[(T-g(\theta))S_\theta]=\nabla g(\theta)$。取 $a=I(\theta)^{-1}\nabla g(\theta)$，展开平方即得
> $$
> E_\theta[(T-g(\theta)-a^{\mathsf T}S_\theta)^2]
> =\operatorname{Var}_\theta(T)-\nabla g(\theta)^{\mathsf T}I(\theta)^{-1}\nabla g(\theta).
> $$
> 因此等号成立当且仅当 $T-g(\theta)=a^{\mathsf T}S_\theta$ 在 $P_\theta$ 下几乎必然成立。

## 例：Bernoulli 分布与均匀分布

对 $n$ 个独立的 $\operatorname{Bernoulli}(p)$ 观测，$0<p<1$，有 $g(p)=p$，$S_p=n(\bar X-p)/[p(1-p)]$，$I_n(p)=n/[p(1-p)]$。样本均值 $\bar X$ 满足上面的等号条件，方差为 $p(1-p)/n$。[^3]

若 $\theta>0$，且 $X$ 在 $(0,\theta)$ 上均匀分布，则在观测落入区间内部时 $\partial_\theta\log f_\theta(X)=-1/\theta$。其期望为 $-1/\theta$，不等于零。此时 $h=1$ 的交换条件不成立
$$
\frac{d}{d\theta}\int_0^\theta\frac{dx}{\theta}=0,\qquad
\int_0^\theta\frac{\partial}{\partial\theta}\frac1\theta\,dx=-\frac1\theta .
$$
右侧积分缺少上端点随参数变化产生的 $1/\theta$。若仍把 $1/\theta^2$ 当作上述下界里的信息，会断言无偏估计量 $2X$ 的方差至少为 $\theta^2$，而实际方差是 $\theta^2/3$。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§3.1.3，Information inequality，第 169–170 页，Theorem 3.3 和式 (3.3)–(3.6)。一维等号的必要条件见第 172 页 Proposition 3.3(i)。上文在共同支撑下直接展开平方，得到逐点的充要条件。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 18–21 页，Cramér–Rao 下界与正则条件。

[^3]: University of Washington，ECON 583，[Maximum Likelihood Estimation](https://faculty.washington.edu/ezivot/econ583/mleslides.pdf#page=29)，Theorem 2（Cramer-Rao Inequality）及其后的 Example 7，见 CRLB 和 Bernoulli 模型。
