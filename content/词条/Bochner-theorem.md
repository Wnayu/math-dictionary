---
title: "Bochner 定理（Bochner’s theorem）"
aliases:
  - "Bochner 定理"
  - "Bochner’s theorem"
  - "正定函数"
  - "Positive-definite function"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



有限正测度的 Fourier 积分有哪些可以直接从函数本身检验的性质？正定性给出必要且充分的条件。[^1]

## 定理

设 $G$ 是局部紧交换群，$\varphi:G\to\mathbb C$ 连续。称 $\varphi$ 正定，如果对任何 $x_1,\ldots,x_m\in G$ 和 $c_1,\ldots,c_m\in\mathbb C$，
$$
\sum_{j,k=1}^m c_j\overline{c_k}\,\varphi(x_j-x_k)\ge0.
$$
这等价于存在 $\widehat G$ 上的有限正 Radon 测度 $\nu$ 使
$$
\varphi(x)=\int_{\widehat G}e^{2\pi i\,\xi\cdot x}\,d\nu(\xi).
$$
右侧采用正号，频率的含义见[Pontryagin 对偶群（Pontryagin dual）](Pontryagin-dual.md)。

> [!proof]- 必要性的证明
> 把积分表示代入有限和，交换有限和与积分，所得表达式等于
> $$
> \int_{\widehat G}\left|\sum_{j=1}^m c_je^{2\pi i\,\xi\cdot x_j}\right|^2d\nu(\xi)\ge0.
> $$
> 从正定性构造测度是定理的另一方向。

## 对概率论的意义

代入 $x=0$ 得 $\nu(\widehat G)=\varphi(0)$。因此在 $\mathbb R^d$ 上，连续正定函数再满足 $\varphi(0)=1$，经过频率尺度换算就给出概率测度的[特征函数（Characteristic function）](Characteristic-function.md)。例如 $\cos t$ 对应在 $-1,1$ 上各取一半质量的概率测度。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 232–233 页，Theorem 1.12.14。特征函数的归一化由取零频率得到。
