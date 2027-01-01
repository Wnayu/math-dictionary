---
title: "极坐标积分与球面测度（Integration in polar coordinates and surface measure）"
aliases:
  - "极坐标积分与球面测度"
  - "Integration in polar coordinates and surface measure"
  - "球面测度"
  - "表面测度"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



极坐标积分（integration in polar coordinates）将 $\mathbb R^n$ 上的积分化为半径和方向的累次积分。方向上的测度是单位球面的表面测度（surface measure）。[^1]

## 球面上的表面测度

设 $n\ge2$，$S^{n-1}=\{\omega\in\mathbb R^n:|\omega|=1\}$ 是单位球面，$|\omega|$ 是欧氏长度。下文 $m_n$ 表示 $n$ 维 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$dx$ 表示对 $m_n$ 积分，$dr$ 表示对一维 Lebesgue 测度积分。对 Borel 集 $E\subseteq S^{n-1}$，令
$$
\sigma(E)=n\,m_n\{r\omega:0<r\le1,\ \omega\in E\}.
$$
所得 $\sigma$ 是球面上的有限 Borel 测度，称为表面测度。记 $\Phi(x)=(|x|,x/|x|)$，则 $\Phi$ 是从 $\mathbb R^n\setminus\{0\}$ 到 $(0,\infty)\times S^{n-1}$ 的连续双射，逆映射为 $(r,\omega)\mapsto r\omega$。将 $m_n$ 限制到非零点的 Borel 集上，它在 $\Phi$ 下的[推前测度（Pushforward measure）](Pushforward-measure.md)为
$$
r^{n-1}dr\otimes\sigma(d\omega).
$$
这里 $r^{n-1}dr$ 表示相对于半轴上的 Lebesgue 测度，以 $r^{n-1}$ 为密度的测度。符号 $\otimes$ 表示[乘积测度（Product measure）](Product-measure.md)。表面测度由此式唯一确定。[^1]

> [!proof]- 在矩形上验证等式
> 对 $a>0$ 记 $E_a=\{r\omega:0<r\le a,\ \omega\in E\}$，并令 $E_0=\varnothing$。该集合是 $(0,a]\times E$ 在 $\Phi$ 下的逆像，因而 Borel 可测。映射 $E\mapsto E_1$ 保持不交可数并，故 $\sigma$ 是测度。又 $E_1$ 包含在单位闭球内，故 $\sigma$ 有限。
>
> 由[线性换元公式（linear change of variables）](Change-of-variables.md)得 $m_n(E_a)=a^n m_n(E_1)$。所以 $0\le a<b<\infty$ 时，
> $$
> (\Phi_*m_n)((a,b]\times E)=m_n(E_b\setminus E_a)
> =\frac{b^n-a^n}n\sigma(E)=\sigma(E)\int_a^br^{n-1}\,dr.
> $$
> 这些矩形对有限交封闭，连同空集生成乘积 Borel $\sigma$-代数，并包含共同的有限测度覆盖 $(0,k]\times S^{n-1}$。据[测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md)，等式对所有 Borel 集成立。取 $a=0,b=1$ 就能恢复 $\sigma(E)$，故它唯一。

## 例：二维 Gauss 积分

记 $I=\int_{\mathbb R}e^{-x^2}\,dx$。因为 $\sigma(S^1)=2m_2(\{x:|x|\le1\})=2\pi$，由[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)和下述极坐标积分公式，[^1]
$$
I^2=\int_{\mathbb R^2} e^{-(x^2+y^2)}\,dx\,dy
=2\pi\int_0^\infty re^{-r^2}\,dr=\pi.
$$
最后令 $u=r^2$。因 $I>0$，有 $I=\sqrt\pi$。

## 极坐标积分公式

若 $f$ 在 $\mathbb R^n$ 上 Borel 可测，且非负或绝对可积，则由上面的推前测度及[推前测度的积分公式（change of variables formula）](Pushforward-measure.md)有[^1]
$$
\int_{\mathbb R^n}f(x)\,dx
=\int_0^\infty\int_{S^{n-1}}
f(r\omega)r^{n-1}\,d\sigma(\omega)\,dr.
$$

**注**：若 $f$ 只假定 Lebesgue 可测，可先取与其几乎处处相等的 Borel 可测函数，再对两因子测度和乘积测度作相应的完备化。内积分按几乎处处定义，见[乘积测度的完备化（completion of the product measure）](Completed-product-measure.md)。

若 $f$ 是径向函数（radial function），即存在一元函数 $h$ 使 $f(x)=h(|x|)$、函数值只依赖到原点的欧氏距离，则公式简化为[^1][^2]
$$
\int_{\mathbb R^n}h(|x|)\,dx
=\sigma(S^{n-1})\int_0^\infty h(r)r^{n-1}\,dr.
$$

球面上的均匀概率测度（uniform probability measure on the sphere）是归一化的表面测度，[^3]
$$
\bar\sigma(E)=\frac{\sigma(E)}{\sigma(S^{n-1})}.
$$
若 $Q^{\mathsf T}Q=I$，则 $Q$ 是[正交变换（orthogonal transformation）](Change-of-variables.md)，满足 $(QE)_1=Q(E_1)$。由 $|\det Q|=1$ 得 $\sigma(QE)=\sigma(E)$，因而 $\bar\sigma$ 也不变。换用 $d\bar\sigma$ 时，角向积分须乘以 $\sigma(S^{n-1})$。

## 单位球面的面积与幂函数的可积性

单位球面的面积由 Folland 命题 2.54 给出。[^1]
$$
\sigma(S^{n-1})=\frac{2\pi^{n/2}}{\Gamma(n/2)},
\qquad \Gamma(s)=\int_0^\infty t^{s-1}e^{-t}dt\quad(s>0).
$$
这里 $\Gamma$ 是 Gamma 函数（gamma function）。特别地，$\sigma(S^1)=2\pi$，$\sigma(S^2)=4\pi$。

> [!proof]- 由 Gauss 积分计算面积
> 由 Tonelli 定理，$\int_{\mathbb R^n}e^{-|x|^2}\,dx=I^n=\pi^{n/2}$。另一方面，极坐标积分并令 $u=r^2$ 给出
> $$
> \pi^{n/2}=\sigma(S^{n-1})\int_0^\infty e^{-r^2}r^{n-1}\,dr
> =\tfrac12\sigma(S^{n-1})\Gamma(n/2).
> $$
> 整理得到上述面积公式。

对于 $\alpha\in\mathbb R$，径向幂函数满足
$$
\int_{|x|<1}|x|^{-\alpha}dx<\infty\iff\alpha<n,
\qquad
\int_{|x|>1}|x|^{-\alpha}dx<\infty\iff\alpha>n.
$$
上述两个积分分别化为常数 $\sigma(S^{n-1})$ 乘以 $\int_0^1r^{n-1-\alpha}\,dr$ 和 $\int_1^\infty r^{n-1-\alpha}\,dr$。$\alpha=n$ 时两者均按对数发散。[^1]

## 相关词条

[换元公式（Change of variables formula）](Change-of-variables.md) · [推前测度（Pushforward measure）](Pushforward-measure.md) · [Tonelli定理（Tonelli theorem）](Tonelli-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.7，第 77–80 页，Theorem 2.49、式 (2.50)、Corollaries 2.51–2.52、Propositions 2.53–2.54。Gamma 函数的定义见 §2.3 第 58 页。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 194 页，radial function。

[^3]: S. Goldstein、J. L. Lebowitz、R. Tumulka、N. Zanghì，[Any Orthonormal Basis in High Dimension is Uniformly Distributed over the Sphere](https://arxiv.org/pdf/1406.2576#page=1)，§1，第 1 页，uniform probability measure。
