---
title: "Zipf 定律（Zipf’s law）"
aliases:
  - "Zipf 定律"
  - "Zipf’s law"
  - "秩与大小关系"
  - "Rank-size relation"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把样本值从大到小排列，Zipf 定律描述数值随名次增加而下降的幂律。它与尾概率的幂次表达是同一排序信息的两种写法。[^1]

## 定义

设 $X_{[1]}\ge\cdots\ge X_{[N]}>0$。在所研究的名次范围内，若
$$
X_{[k]}\approx C k^{-\alpha},\qquad C,\alpha>0,
$$
则称服从相应指数的 Zipf 型规律。$\alpha=1$ 是典型情形。在双对数坐标中，名次为横轴时斜率约为 $-\alpha$。

## 与尾概率的换算

无并列值时，样本中大于等于 $X_{[k]}$ 的比例正好为 $k/N$。若经验尾概率约为 $cx^{-1/\alpha}$，则
$$
k/N\approx cX_{[k]}^{-1/\alpha},\qquad X_{[k]}\approx(cN/k)^\alpha .
$$
出现并列时应使用左右秩界。例如三个最大的观察值相等，超过或等于其中第一个的比例也是 $3/N$。

## 例

若数值按 $1000/k$ 排列，名次从 $10$ 增至 $100$ 时，值从 $100$ 降至 $10$。对应的尾指数为 $1$。概率分布的精确形式见[Pareto 分布（Pareto distribution）](Pareto-distribution.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.7，第 438–440、448–450 页，本节开头的经验表述和 Compatibility between laws 小节。
