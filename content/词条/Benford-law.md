---
title: "Benford 定律（Benford’s law）"
aliases:
  - "Benford 定律"
  - "Benford’s law"
  - "首位数字定律"
  - "First-digit law"
  - "连续 Benford 定律"
  - "Continuous Benford’s law"
  - "尺度不变性"
  - "Scale invariance"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若正数资料的十进制首位有效数字服从 Benford 定律，则首位为 $1$ 的概率约为 $30.10\%$，首位为 $9$ 的概率约为 $4.58\%$。[^1]

## 离散与连续形式

对正随机变量 $X$，唯一写 $X=10^K S$，其中 $K\in\mathbb Z$ 且 $1\le S<10$。首位有效数字为 $D=\lfloor S\rfloor$。对 $d=1,\ldots,9$，Benford 定律给出
$$
\mathbb P(D=d)=\log_{10}(1+1/d).
$$
较强的连续版本要求对 $1\le a<b\le10$ 有 $\mathbb P(a\le S<b)=\log_{10}(b/a)$。

## 为什么改单位不改变连续版本

> [!proof]- 证明
> 令 $U=\{\log_{10}X\}$，即取小数部分。由于 $S=10^U$，连续版本等价于 $U$ 在 $[0,1)$ 上均匀分布。把 $X$ 换为 $cX$ 只会把 $U$ 在单位圆上平移 $\log_{10}c$，故其均匀分布不变。
>
> 若改乘独立正随机变量 $Y$，可以先给定 $Y$ 作相同计算，再取期望。因此这时也保持连续版本。

## 适用范围

这是特定数据中观察到的规律，不能从“数据为正数”推出。例如 $X$ 均匀分布于 $[1,10)$ 时，首位数字的概率都是 $1/9$。同节的[Zipf 定律（Zipf’s law）](Zipf-law.md)描述的是排列后的大小。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.7，第 438–439、443–446 页，首位数字的经验规律、式 (3.32) 和连续版本。
