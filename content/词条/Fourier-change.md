---
title: "Fourier 变换的线性换元（Fourier transform under linear changes of variable）"
aliases:
  - "Fourier 变换的线性换元"
  - "Fourier transform under linear changes of variable"
  - "Fourier 变换的限制与投影"
  - "Restriction and projection"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对函数的自变量作线性换元时，频率变量按逆转置变换。沿部分变量积分时，相应频率被限制为零。[^1]

## 可逆线性换元

设 $f\in\mathcal S(\mathbb R^d)$，$L$ 是可逆实矩阵，$f_L(x)=f(Lx)$。取指数中带 $-2\pi i$ 的[Fourier 变换（Fourier transform）](Fourier-transform.md)，有
$$
\widehat{f_L}(\xi)=|\det L|^{-1}\widehat f((L^\mathsf T)^{-1}\xi).
$$

> [!proof]- 证明
> 在积分中令 $y=Lx$，则 $dx=|\det L|^{-1}dy$，且 $x\cdot\xi=y\cdot(L^\mathsf T)^{-1}\xi$。

## 限制与投影

写 $x=(u,v)\in\mathbb R^r\times\mathbb R^{d-r}$，$1\le r<d$。定义
$$
(Pf)(u)=\int_{\mathbb R^{d-r}}f(u,v)\,dv,\qquad
(Rf)(u)=f(u,0).
$$
则 $\widehat{Pf}(\eta)=\widehat f(\eta,0)$，而
$$
\widehat{Rf}(\eta)=\int_{\mathbb R^{d-r}}\widehat f(\eta,\zeta)\,d\zeta.
$$
第一式用 Fubini 定理即得。第二式对 $v$ 变量作 Fourier 反演并取 $v=0$。[Schwartz 空间（Schwartz space）](Schwartz-space.md)的快速衰减保证这些积分都绝对收敛。把投影方向旋转可得到[Radon 变换（Radon transform）](Radon-transform.md)的相应公式。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 229–230 页，Exercises 1.12.38–1.12.39。
