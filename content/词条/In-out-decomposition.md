---
title: "入射与出射分解（In/out decomposition）"
aliases:
  - "入射与出射分解"
  - "In/out decomposition"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在色散方程中，可以尝试将一个状态拆成两部分，使它们在相反时间方向的自由演化分别具有合适的控制。原书把这种办法与[双重 Duhamel 技巧（Double Duhamel trick）](Double-Duhamel.md)比较。[^1]

## 对偶形式

设 $X$ 是 Hilbert 空间，$Y_+,Y_-$ 是在共同测试空间上给出的两个范数，分别对应从过去和未来表示的代价。以 $X$ 的内积作为对偶配对。假设每个相关向量 $w$ 都可写成
$$
w=w_++w_-,\qquad
\|w_+\|_{Y_+^\ast}+\|w_-\|_{Y_-^\ast}\le C\|w\|_X.
$$
则对每个测试向量 $u$，
$$
\|u\|_X\le C(\|u\|_{Y_+}+\|u\|_{Y_-}).
$$

> [!proof]- 证明
> 取 $w=u$，对 $\langle u,w_+\rangle_X$ 与 $\langle u,w_-\rangle_X$ 分别用对应的对偶范数，得到
> $$
> \|u\|_X^2\le C\|u\|_X(\|u\|_{Y_+}+\|u\|_{Y_-}).
> $$
> 当 $u\ne0$ 时约去 $\|u\|_X$，零向量情形直接成立。

## 范围

这个推论把问题归结为寻找适合具体方程的分解。它本身没有保证任意方程都存在带有上述一致控制的入射和出射部分。关于时间方向的积分见[Duhamel 公式（Duhamel formula）](Duhamel-formula.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.12，第 656、658–660 页，式 (4.46)–(4.47) 后的对偶表述。以下只给出分解蕴含估计的方向。
