---
title: "谱半径公式（Spectral radius formula）"
aliases:
  - "谱半径公式"
  - "Spectral radius formula"
  - "谱半径"
  - "Spectral radius"
  - "Beurling–Gelfand 谱半径公式"
  - "Beurling–Gelfand spectral radius formula"
  - "正规元素"
  - "Normal element"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对含幺复 Banach 代数中的元素，幂的范数的指数增长率决定它的谱半径。[^1]

## 公式

设 $A$ 为非零含幺复 Banach 代数，$a\in A$。[Banach 代数中元素的谱（Spectrum of an element of a Banach algebra）](Spectrum-element.md) $\sigma(a)$ 非空且紧，定义
$$
r(a)=\max_{z\in\sigma(a)}|z|.
$$
则
$$
r(a)=\lim_{n\to\infty}\|a^n\|^{1/n}.
$$

> [!proof]- 证明思路
> 由 Neumann 级数知谱有界，且可逆元集开，故谱闭。若谱为空，预解式 $R(z)=(z1-a)^{-1}$ 在全平面全纯，在无穷远处趋零。对每个连续线性泛函 $\ell$，由 Liouville 定理知 $\ell(R(z))$ 恒为零。由[Hahn–Banach 定理（Hahn–Banach theorem）](Hahn-Banach-theorem.md)推出 $R(z)=0$，与可逆性矛盾。
>
> 当 $|z|^n>\|a^n\|$ 时 $z^n1-a^n$ 可逆，分解成可交换因子可知 $z1-a$ 可逆。于是 $r(a)\le\|a^n\|^{1/n}$。反向，对任意 $\rho>r(a)$，在大圆上展开预解式并把积分路径缩到半径 $\rho$，得
> $$
> a^n=\frac{1}{2\pi i}\int_{|z|=\rho} z^n R(z)\,dz .
> $$
> 因此 $\|a^n\|\le\rho^{n+1}\max_{|z|=\rho}\|R(z)\|$。取 $n$ 次方根后取上极限，再令 $\rho\downarrow r(a)$。

## 正规元与反例

若 $A$ 是[C* 代数（C*-algebra）](C-star-algebra.md)，$a^*a=aa^*$，则称 $a$ 正规。此时由 $C^*$ 恒等式有 $\|a^2\|^2=\|(a^*a)^2\|=\|a^*a\|^2=\|a\|^4$。对 $a^{2^k}$ 迭代即得 $r(a)=\|a\|$。

合订稿 Exercise 1.10.36 末句的等号不能推广到任意元素。在 $M_2(\mathbb C)$ 中取 $a=\begin{pmatrix}0&1\\0&0\end{pmatrix}$。它的算子范数为 $1$，但 $a^2=0$，故 $r(a)=0$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 173–174 页，Exercises 1.10.35–1.10.36。区分一般元素和正规元素。
