---
title: "快速 Fourier 变换（Fast Fourier transform）"
aliases:
  - "快速 Fourier 变换"
  - "Fast Fourier transform"
  - "FFT"
  - "离散 Fourier 变换"
  - "Discrete Fourier transform"
  - "循环矩阵"
  - "Circulant matrix"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



快速 Fourier 变换是一类计算离散 Fourier 变换的算法。把偶数与奇数位置分开，可以重复利用较短序列的变换结果。[^1]

## 定义

在 $\mathbb Z/N\mathbb Z$ 上取概率 Haar 测度。对数据 $f_0,\ldots,f_{N-1}$，[Fourier 变换（Fourier transform）](Fourier-transform.md)写成
$$
\widehat f(k)=\frac1N\sum_{n=0}^{N-1} f_n e^{-2\pi i kn/N}.
$$

## 偶奇分解

设 $N=2M$，令 $E(k),O(k)$ 分别为 $(f_{2j})$ 和 $(f_{2j+1})$ 的归一化 $M$ 点变换。对 $0\le k<M$，令 $w=e^{-2\pi ik/N}$，则
$$
\begin{aligned}
\widehat f(k)&=\tfrac12(E(k)+wO(k)),\\
\widehat f(k+M)&=\tfrac12(E(k)-wO(k)).
\end{aligned}
$$
只需把原和分成两部分即可验证。因保留了 $1/N$ 的归一化，每层合并都有因子 $1/2$。当 $N$ 是二的幂时，递推式 $T(N)=2T(N/2)+O(N)$ 给出 $O(N\log N)$ 次运算。

## 循环矩阵

若矩阵 $A$ 满足 $A_{jk}=c_{(j-k)\bmod N}$，就称为循环矩阵。计算 $Af$ 相当于离散循环卷积。按本页的归一化，$\widehat{Af}(k)=N\widehat c(k)\widehat f(k)$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 236–238 页，§1.12.5。以下采用归一化的离散 Fourier 变换，下标统一写作 n。
