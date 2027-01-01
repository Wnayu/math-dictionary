---
title: "Hardy–Littlewood–Sobolev 分数积分不等式（Hardy–Littlewood–Sobolev fractional integration inequality）"
aliases:
  - "Hardy–Littlewood–Sobolev 分数积分不等式"
  - "Hardy–Littlewood–Sobolev fractional integration inequality"
  - "分数积分"
  - "Fractional integration"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



幂核 $|x|^{-\alpha}$ 在一个临界指数上只有弱可积性，仍能把某些 $L^p$ 函数映入更高指数的 $L^r$ 空间。[^1]

## 不等式

设 $0<\alpha<n$，$1<p,r<\infty$ 且
$$
\frac1p+\frac{\alpha}{n}=1+\frac1r.
$$
若 $f\in L^p(\mathbb R^n)$，则下列积分几乎处处绝对收敛，且满足
$$
\begin{aligned}
I_\alpha f(x)&=\int_{\mathbb R^n}\frac{f(y)}{|x-y|^\alpha}\,dy,\\
\|I_\alpha f\|_r&\le C_{p,\alpha,n}\|f\|_p.
\end{aligned}
$$

> [!proof]- 由弱型 Schur 判别法推出
> 令 $s=n/\alpha>1$。对任意 $x$，$\{y:|x-y|^{-\alpha}\ge t\}$ 是半径为 $t^{-1/\alpha}$ 的球，测度为 $v_nt^{-s}$。故核的两组截面均具有一致的弱 $L^s$ 界。
>
> 在[Schur 判别法（Schur’s test）](Schur-test.md)的弱型版本中取 $q_0=s$，$p_1=s/(s-1)$。由 $1/r=(1-\theta)/s$ 与 $1/p=1-\theta/s$ 消去 $\theta$，得到所给指数关系。题设保证 $0<\theta<1$。

## 例

当 $n=3$，$\alpha=2$，$p=2$ 时，$1/r=1/2+2/3-1=1/6$。因而这个积分算子把 $L^2(\mathbb R^3)$ 有界地映到 $L^6(\mathbb R^3)$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 204–205 页，Corollary 1.11.18。下文沿用本节把核写成距离的负 α 次幂的约定。
