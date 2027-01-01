---
title: "双重 Duhamel 技巧（Double Duhamel trick）"
aliases:
  - "双重 Duhamel 技巧"
  - "Double Duhamel trick"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若一个解同时有来自过去和未来的两种积分表示，在计算其 Hilbert 空间范数平方时，可以分别选用这两个表示。[^1]

## 积分恒等式

设 $S(t)$ 为 Hilbert 空间 $X$ 上的强连续酉群，$F_\pm$ 在对应区间上 Bochner 可积。令
$$
u=\int_{t_0}^t S(t-s)F_+(s)\,ds,\qquad
v=\int_t^{t_1}S(t-r)F_-(r)\,dr .
$$
则
$$
\langle u,v\rangle_X=
\int_{t_0}^t\int_t^{t_1}
\langle S(r-s)F_+(s),F_-(r)\rangle_X\,dr\,ds .
$$
这来自 $S(r-t)S(t-s)=S(r-s)$，并对内积两个位置同时作用酉算子 $S(r-t)$。换序可由两项源函数范数乘积的可积性保证。

## 为什么使用相反的时间方向

因为 $s\le t\le r$，时间差为 $r-s=(t-s)+(r-t)$。若自由演化有随时间差衰减的估计，远离 $t$ 的贡献就可以利用这一衰减。靠近 $r=s=t$ 时还需另行估计。

设 $u=v$，则左边就是 $\|u\|_X^2$。若[Duhamel 公式（Duhamel formula）](Duhamel-formula.md)只有弱极限表示，应用恒等式前要先截断并说明取极限的顺序。另一种估计方式见[入射与出射分解（In/out decomposition）](In-out-decomposition.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.12，第 657–660 页，式 (4.44)–(4.47)。下式由酉群性质逐项化简，保留两个不同积分变量。
