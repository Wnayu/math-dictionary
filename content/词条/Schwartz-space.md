---
title: "Schwartz 空间（Schwartz space）"
aliases:
  - "Schwartz 空间"
  - "Schwartz space"
  - "Schwartz 函数"
  - "Schwartz function"
  - "速降函数"
  - "Rapidly decreasing function"
  - "Schwartz class"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对一个函数反复求导或乘上多项式后，仍希望它在无穷远处迅速衰减。Schwartz 空间将这些要求同时写入定义。[^1]

## 定义

称可测函数 $g:\mathbb R^d\to\mathbb C$ 速降，如果对每个非负整数 $N$，函数 $|x|^N g(x)$ 有界。若光滑函数 $f$ 的每个偏导数，包括零阶导数，都速降，就称 $f$ 为 Schwartz 函数。

所有这样的 $f$ 构成 $\mathcal S(\mathbb R^d)$。其拓扑可用下列半范数给出，其中 $\alpha=(\alpha_1,\ldots,\alpha_d)$ 为非负整数多重指标。
$$
p_{N,\alpha}(f)=
\sup_x (1+|x|)^N|\partial^\alpha f(x)|.
$$
在 $\mathcal S$ 中收敛，要求差的每一个上述半范数都趋于零。

## 例

紧支集光滑函数都在 $\mathcal S$ 中。高斯函数 $e^{-\pi |x|^2}$ 也属于 $\mathcal S$，因为每个偏导数都是多项式与此函数之积。函数 $(1+|x|^2)^{-1}$ 虽然光滑，却不速降。

## Fourier 变换

[Fourier 变换（Fourier transform）](Fourier-transform.md)把 $\mathcal S$ 映到自身。在本词典的约定下，
$$
\widehat{\partial_j f}(\xi)=2\pi i\,\xi_j\widehat f(\xi),\qquad
\partial_{\xi_j}\widehat f=-2\pi i\,\widehat{x_j f}.
$$
第一个等式由分部积分得到，第二个等式由积分号下求导得到。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 223–226 页，Definition 1.12.8 和 Exercises 1.12.25–1.12.32。
