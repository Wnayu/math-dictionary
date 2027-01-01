---
title: "Heisenberg 不确定性原理（Heisenberg uncertainty principle）"
aliases:
  - "Heisenberg 不确定性原理"
  - "Heisenberg uncertainty principle"
  - "位置算子"
  - "Position operator"
  - "动量算子"
  - "Momentum operator"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若函数和它的 Fourier 变换均按平方模归一化，它们分别绕任意两个中心的均方根偏差之积有一个正下界。[^1]

## 不等式

设 $f\in\mathcal S(\mathbb R)$，$\|f\|_2=1$。对每个 $a,b\in\mathbb R$，
$$
\|(x-a)f\|_2\ \|(\xi-b)\widehat f\|_2
\ge\frac1{4\pi}.
$$
例如第一项的平方为 $\int (x-a)^2|f(x)|^2\,dx$。采用负指数的[Fourier 变换（Fourier transform）](Fourier-transform.md)时，位置算子可写为 $Xf=xf$，与乘频率相对应的动量算子取 $Df=f'/(2\pi i)$，二者在 $\mathcal S$ 上定义，且 $\widehat{Df}(\xi)=\xi\widehat f(\xi)$。

> [!proof]- 证明
> 由平移与调制，只需证明 $a=b=0$。分部积分和[Cauchy–Schwarz 不等式（Cauchy–Schwarz inequality）](Cauchy-Schwarz-inequality.md)给出
> $$
> \begin{aligned}
> 1&=-\int x(|f(x)|^2)'\,dx\\
> &=-2\operatorname{Re}\int xf'(x)\overline{f(x)}\,dx\\
> &\le2\|xf\|_2\|f'\|_2.
> \end{aligned}
> $$
> 由[Plancherel 定理（Plancherel theorem）](Plancherel-theorem.md)和微分公式，$\|f'\|_2=2\pi\|\xi\widehat f\|_2$，故得结论。对于中心在零的实高斯函数，导数与 $xf$ 成负比例，故可取等号。

**注**：合订稿第 228 页的两处权重少了平方。若只用一次幂，取偶的高斯函数并令两个中心为零，两积分都会等于零。第 227 页的算子定义也需与 Fourier 指数的符号配套。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 227–228 页，Exercise 1.12.36。下述公式按本节 Fourier 变换约定直接推导，二阶矩的平方不可省略。
