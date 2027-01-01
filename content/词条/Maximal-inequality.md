---
title: "Hardy–Littlewood 极大不等式（Hardy–Littlewood maximal inequality）"
aliases:
  - "Hardy–Littlewood 极大不等式"
  - "Hardy–Littlewood maximal inequality"
  - "极大定理"
  - "The Maximal Theorem"
  - "弱型(1,1)"
  - "Weak type (1,1)"
  - "强型(1,1)"
  - "Strong type (1,1)"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Hardy–Littlewood 极大不等式（Hardy–Littlewood maximal inequality）给出满足 $Mf(x)>\alpha$ 的点集的测度上界。这里 $M$ 是[Hardy–Littlewood 极大函数（Hardy–Littlewood maximal function）](Hardy-Littlewood-maximal-function.md)对应的算子。Folland 将此结论称为极大定理（The Maximal Theorem）。[^1][^2]

## 定理

若 $f\in L^1(\mathbb R^d)$，以 $m$ 表示 $d$ 维[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$\|f\|_1=\int_{\mathbb R^d}|f|\,dm$ 为 $L^1$ 范数，$Mf(x)$ 为 $|f|$ 在以 $x$ 为中心的所有球上的平均值的上确界，则对每个 $\alpha>0$ 有[^1]
$$
m\{x:Mf(x)>\alpha\}
\leq\frac{3^d}{\alpha}\|f\|_{L^1}.
$$

称 $M$ 为弱型 $(1,1)$（weak type $(1,1)$），是说存在与 $f,\alpha$ 无关的常数 $C_d$，使
$$
[Mf]_1:=\sup_{\alpha>0}\alpha\,m\{x:Mf(x)>\alpha\}\le C_d\|f\|_1.
$$
对可测函数 $g$，条件 $[g]_1=\sup_{\alpha>0}\alpha\,m\{|g|>\alpha\}<\infty$ 定义弱 $L^1$ 空间（weak $L^1$）。这个条件不保证 $g\in L^1$。[^1][^3]

**注**：常数 $3^d$ 来自 Folland 的覆盖论证。按 Terence Tao 习题 1.6.19 的提示可以把它改进为 $2^d$，见下方第二个证明。[^2]

**注**：定义 $Mf$ 只需局部可积，但上述不等式要求 $f\in L^1(\mathbb R^d)$。例如 $f\equiv 1$ 的极大函数仍为 $1$，在 $0<\alpha<1$ 时左端无限。

> [!proof]- 证明：常数为 $3^d$
> 设 $E_\alpha=\{Mf>\alpha\}$。它是开集，若 $m(E_\alpha)=0$ 结论显然。对每个 $x\in E_\alpha$，选择以 $x$ 为中心的球 $B_x$，使 $\int_{B_x}|f|\,dm>\alpha m(B_x)$。这些球覆盖 $E_\alpha$。给定 $0<c<m(E_\alpha)$，对这些球的并应用[Vitali 型覆盖引理（Vitali-type covering lemma）](Vitali-covering-lemma.md)中的测度估计，得到两两不交的 $B_1,\ldots,B_k$，使
> $$
> c<3^d\sum_i m(B_i)
> <\frac{3^d}{\alpha}\sum_i\int_{B_i}|f|\,dm
> \leq\frac{3^d}{\alpha}\|f\|_1.
> $$
> 右端有限，故 $m(E_\alpha)$ 不可能为无穷大。令 $c\uparrow m(E_\alpha)$ 即得结论。

> [!proof]- 习题 1.6.19 的补充证明：常数为 $2^d$
> 固定 $0<\eta<1$ 和紧集 $K\subseteq E_\alpha$。对每个 $x\in K$ 如上选 $B_x=B(x,r_x)$。先用缩小后的球 $B(x,\eta r_x)$ 覆盖 $K$ 并选有限子覆盖，再在这有限多个球所对应的原球中按半径递减的次序选取两两不交的球。
>
> 若原球 $B(x,r)$ 在选取中因与 $B(y,R)$ 相交而被舍去，则 $r\le R$ 且 $|x-y|<r+R$，所以 $B(x,\eta r)\subset B(y,(2+\eta)R)$。若原球本身被选中，这一包含关系同样成立。因而
> $$
> m(K)\le(2+\eta)^d\sum_{B_i\text{ 被选中}}m(B_i)
> \le \frac{(2+\eta)^d}{\alpha}\|f\|_1.
> $$
> 先令 $\eta\downarrow0$，再对所有紧集 $K\subseteq E_\alpha$ 取上确界。由 Lebesgue 测度的内正则性得到所需估计。

## 例：区间指示函数的弱型估计

取 $f=\mathbf1_{[0,1]}$。由[Hardy–Littlewood 极大函数（Hardy–Littlewood maximal function）](Hardy-Littlewood-maximal-function.md)中的分段公式，$x>1$ 时 $Mf(x)=1/(2x)$，沿右侧半轴积分发散。在 $0<\alpha<1/2$ 时，右侧满足 $Mf>\alpha$ 的区间长度为 $1/(2\alpha)-1$。加上左侧和中间的长度，得到[^1]
$$
m\{Mf>\alpha\}=
\begin{cases}
1/\alpha-1,&0<\alpha<1/2,\\
1,&1/2\le\alpha<1,\\
0,&\alpha\ge1.
\end{cases}
$$
于是 $[Mf]_1=1$，但 $\|Mf\|_1=\infty$。

## 几乎处处有限性

由 $m\{Mf=\infty\}\le C_d\|f\|_1/\alpha$ 对所有 $\alpha>0$ 都成立，得 $Mf$ 几乎处处有限。对 $f-g$ 使用不等式，$m\{M(f-g)>\alpha\}\le C_d\|f-g\|_1/\alpha$，这个估计用于[Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md)的证明。

## 弱型与强型

若存在有限常数 $C$，使 $\|Mf\|_1\le C\|f\|_1$ 对所有 $f\in L^1$ 成立，则称 $M$ 是强型 $(1,1)$（strong type $(1,1)$）。上例已说明这一性质不成立。更一般地，若 $f\in L^1(\mathbb R^d)$ 且 $\|f\|_1>0$，则存在 $C,R>0$ 使[^1]
$$
Mf(x)\ge C|x|^{-d}\qquad(|x|>R).
$$
因此每个非零 $L^1$ 函数的极大函数都不属于 $L^1$。

> [!proof]- 习题 22 的证明
> 取 $R>0$ 使 $b=\int_{B(0,R)}|f|\,dm>0$。当 $|x|>R$ 时，$B(0,R)\subset B(x,2|x|)$，所以 $Mf(x)\ge b/(2^dm(B(0,1))|x|^d)$。在 $|x|>R$ 上，$|x|^{-d}$ 的积分发散。并且当 $\alpha$ 足够小时，$\{Mf>\alpha\}$ 包含 $R<|x|<(C/\alpha)^{1/d}$，其测度为 $m(B(0,1))(C/\alpha-R^d)$。

若 $1<p<\infty$，则 $M$ 是强型 $(p,p)$，即存在 $C_{p,d}<\infty$，使 $\|Mf\|_p\le C_{p,d}\|f\|_p$ 对所有 $f\in L^p(\mathbb R^d)$ 成立。[^1]

> [!proof]- 由弱型估计直接推导
> 对 $\alpha>0$ 令 $g_\alpha=f\mathbf1_{\{|f|>\alpha/2\}}$。由 $|g_\alpha|\le(2/\alpha)^{p-1}|f|^p$ 有 $g_\alpha\in L^1$，且 $M(f-g_\alpha)\le\alpha/2$。由次线性和弱型 $(1,1)$ 估计得
> $$
> m\{Mf>\alpha\}\le\frac{2C_d}{\alpha}
> \int_{\{|f|>\alpha/2\}}|f|\,dm.
> $$
> 使用[层蛋糕公式（Layer-cake formula）](Layer-cake-formula.md)和[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)，
> $$
> \begin{aligned}
> \|Mf\|_p^p
> &=p\int_0^\infty\alpha^{p-1}m\{Mf>\alpha\}\,d\alpha\\
> &\le 2pC_d\int_{\mathbb R^d}|f(x)|
> \int_0^{2|f(x)|}\alpha^{p-2}\,d\alpha\,dx\\
> &=\frac{2^p p C_d}{p-1}\|f\|_p^p.
> \end{aligned}
> $$
> 内积分在零点附近有限恰好用到了 $p>1$。

## 相关词条

[Hardy–Littlewood 极大函数（Hardy–Littlewood maximal function）](Hardy-Littlewood-maximal-function.md) · [Vitali 型覆盖引理（Vitali-type covering lemma）](Vitali-covering-lemma.md) · [Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.4，第 95–96、100 页，Lemma 3.15、Theorem 3.17、Exercise 22，§§6.4–6.5，第 198、202、206、208 页，Proposition 6.24、weak type 与 strong type 定义、Corollary 6.35、Exercise 43。

[^2]: Terence Tao，*An Introduction to Measure Theory*，[§1.6](https://terrytao.wordpress.com/wp-content/uploads/2012/12/gsm-126-tao5-measure-book.pdf#page=164)，Theorem 1.6.20、Lemma 1.6.22、Exercise 1.6.19。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.11.3，第 194 页，Exercise 1.11.17 后关于 strong type 和 weak type 的定义。
