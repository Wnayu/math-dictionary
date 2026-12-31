// Original Quartz fragment identifiers mapped to the current article sections (zero-based).
export const previousHeadings: Record<string, Record<string, number>> = {
  "词条/probability": {
    "从两次投掷到极限定理": 1,
    "极限与收敛": 2,
    "过程条件信息与动态结构": 3,
    "随机积分与方程": 4,
    "阅读入口": 5
  },
  "词条/probability-measure": {
    "先说明哪些事件可见": 1,
    "例": 2,
    "与随机变量的关系": 3
  },
  "词条/random-variable": {
    "从事件到数值": 1,
    "可测性的判据": 2,
    "随机变量所生成的信息": 3
  },
  "词条/random-vector": {
    "由三个投影恢复一个协方差": 1,
    "边缘分布与依赖关系": 3,
    "线性投影确定分布": 4
  },
  "词条/law-of-a-random-variable": {
    "同分布的两个变量可以处处不同": 1,
    "具体分布与对称性": 4
  },
  "词条/expectation": {
    "对称分布的均值是否存在": 1,
    "通过分布计算": 2,
    "矩与尾积分": 3,
    "线性界与极限": 4
  },
  "词条/covariance": {
    "不放回抽样的负相关": 1,
    "方差分解": 4
  },
  "词条/independence": {
    "分布与积分判据": 1,
    "从两两独立到相互独立": 2
  },
  "词条/standard-borel-space": {
    "用一个实数编码硬币序列": 1,
    "例与可测结构的选择": 2,
    "与正则条件分布的关系": 3
  },
  "词条/polish-space": {
    "为什么要区分可分性和完备性": 1,
    "例": 2,
    "概率论中的作用": 3
  },
  "词条/doob-dynkin-lemma": {
    "同一观测值能否给出两个答案": 1,
    "条件期望中的应用": 2
  },
  "词条/conditional-probability": {
    "抽样顺序改变了条件": 1,
    "全概率与-bayes-公式": 2,
    "例": 3,
    "零概率条件": 4
  },
  "词条/conditional-independence": {
    "共同原因造成的相关": 2,
    "等价积分判据": 1,
    "条件化可以破坏独立性": 2,
    "与-markov-性的关系": 3
  },
  "词条/conditional-expectation": {
    "八个等可能的结果": 2
  },
  "词条/conditional-expectation-properties": {
    "线性保序与已知因子的提出": 0,
    "塔式性质中的包含关系": 2,
    "条件-jensen-与收缩": 3,
    "条件收敛": 4
  },
  "词条/regular-conditional-distribution": {
    "在一个零概率点更换整个分布": 1,
    "存在性与版本": 2,
    "联合密度的例": 4
  },
  "词条/common-probability-distributions": {
    "从同一试验得到两种分布": 1,
    "具有密度的分布": 2
  },
  "词条/probability-generating-function": {
    "一次独立筛选": 1,
    "独立和与随机和": 2,
    "例": 4
  },
  "词条/moment-generating-function": {
    "只在单侧存在的例子": 1,
    "矩与唯一性": 2,
    "指数尾界": 3
  },
  "词条/cumulant": {
    "泊松分布的各阶累积量": 1,
    "低阶公式": 2,
    "独立求和与高斯分布": 3
  },
  "词条/characteristic-function": {
    "伯努利特征函数的轨迹": 1,
    "与矩及分布识别的关系": 3
  },
  "词条/characteristic-function-inversion": {
    "区间反演公式": 0,
    "原子落在区间端点时": 1,
    "可积特征函数与密度": 2
  },
  "词条/markov-inequality": {
    "什么时候上界可以达到": 1,
    "概率形式与应用": 2
  },
  "词条/symmetrization": {
    "差分怎样消除偏斜": 1,
    "中心化和的矩估计": 2
  },
  "词条/hoeffding-inequality": {
    "bernoulli-样本平均": 1,
    "从误差要求反推样本量": 2
  },
  "词条/convergence-of-random-variables": {
    "同一列事件两种结论": 1,
    "逆命题及常数极限": 3
  },
  "词条/borel-cantelli-lemma": {
    "可求和的情形": 0,
    "独立事件的反向结论": 1,
    "给一列极端观测设阈值": 2
  },
  "词条/zero-one-laws": {
    "哪些事件不受有限次改动影响": 1
  },
  "词条/probability-metrics": {
    "两个距离的直接比较": 2,
    "移动一个原子": 3
  },
  "词条/weak-convergence-of-measures": {
    "格点测度怎样逼近连续分布": 1,
    "与分布函数收敛的关系": 4
  },
  "词条/portmanteau-theorem": {
    "紧区间有限测度版本": 0,
    "边界质量解释了不等号": 1,
    "度量空间概率版本": 2,
    "弱收敛与集合质量收敛": 3
  },
  "词条/tightness": {
    "远处的质量必须一起算": 1,
    "矩判据": 2
  },
  "词条/prohorov-theorem": {
    "从一个紧族得到两个极限": 1,
    "识别全列极限": 2
  },
  "词条/skorohod-representation-theorem": {
    "实值版本": 0,
    "在一个均匀变量上实现收敛": 1,
    "与原概率空间的关系": 2
  },
  "词条/continuous-mapping-theorem": {
    "依分布版本": 0,
    "取整函数的断点": 1,
    "其他收敛方式": 2,
    "不连续点的影响": 3,
    "度量空间版本": 4
  },
  "词条/slutsky-theorem": {
    "用估计量替换标准差": 1,
    "常数极限为什么关键": 2
  },
  "词条/levy-continuity-theorem": {
    "从二项分布读出泊松极限": 1,
    "零点连续性不能省略": 2
  },
  "词条/weak-law-of-large-numbers": {
    "独立同分布可积版本": 0,
    "样本量怎样进入误差界": 1,
    "方差判据": 2
  },
  "词条/strong-law-of-large-numbers": {
    "独立同分布可积版本": 0,
    "把长期平均变成频率": 1,
    "两两独立版本": 2
  },
  "词条/kolmogorov-maximal-inequality": {
    "一次控制整段路径": 1
  },
  "词条/kronecker-lemma": {
    "加权和的极限如何消失": 1,
    "在强大数定律中的用途": 2
  },
  "词条/kolmogorov-three-series-theorem": {
    "偶尔出现的大项": 1,
    "随机调和级数": 2
  },
  "词条/central-limit-theorem": {
    "独立同分布有限方差版本": 0,
    "为什么直方图要除以格距": 1,
    "多维版本及其他版本": 2,
    "线性投影判据": 3
  },
  "词条/lindeberg-feller-theorem": {
    "定理": 0,
    "总方差相同的两种阵列": 1
  },
  "词条/berry-esseen-theorem": {
    "标准化三阶绝对矩的影响": 1,
    "与普通中心极限定理的区别": 2
  },
  "词条/local-limit-theorem": {
    "格点版本": 0,
    "用中心二项系数核对格距": 3
  },
  "词条/edgeworth-expansion": {
    "一阶分布函数展开": 0,
    "指数分布在均值处的修正": 1,
    "格点修正与高阶展开": 3
  },
  "词条/poisson-limit-theorem": {
    "一次也没有发生的概率": 1,
    "二项分布近似": 2
  },
  "词条/stable-distribution": {
    "为什么-cauchy-平均不集中": 1,
    "极限中的归一化": 3
  },
  "词条/large-deviations": {
    "定义": 0,
    "cramér-单侧尾部定理": 1,
    "bernoulli-均值的速率": 2,
    "所有投掷都成功": 3
  },
  "词条/donsker-theorem": {
    "路径下面积的极限": 1,
    "从嵌入到路径收敛": 2,
    "路径拓扑与泛函": 3
  },
  "词条/law-of-the-iterated-logarithm": {
    "独立同分布版本": 0,
    "固定阈值与反复越界": 1,
    "brownian-运动版本": 2
  },
  "词条/filtration": {
    "同一过程放进不同的滤过": 1,
    "通常条件": 2,
    "与可预测性的关系": 3
  },
  "词条/predictable-process": {
    "左端点所知道的信息": 1,
    "与适应性的关系": 2,
    "跳跃前值": 3
  },
  "词条/stopping-time": {
    "不能在当前确认的最后一次成功": 1,
    "停止过程与运算": 2,
    "首达与末次离开": 3
  },
  "词条/martingale": {
    "例": 1,
    "公平随机游动的平方需要补偿": 2,
    "凸变换与离散鞅变换": 3
  },
  "词条/local-martingale": {
    "如何选择局部化停时": 1,
    "从局部鞅得到真鞅": 2
  },
  "词条/optional-stopping-theorem": {
    "有界停时": 0,
    "从两条边界求先到概率": 2,
    "为什么有限停时仍不够": 3
  },
  "词条/doob-maximal-inequality": {
    "最大概率估计": 0,
    "用终点二阶矩控制全部时刻": 2
  },
  "词条/upcrossing-inequality": {
    "定义": 0,
    "怎样数完整的上穿": 1,
    "与极限存在的关系": 2
  },
  "词条/martingale-convergence-theorem": {
    "逐位观察均匀变量": 1,
    "一致可积与终端表示": 2,
    "lp-有界与反例": 3
  },
  "词条/reverse-martingale": {
    "从总和恢复样本平均": 1,
    "反向收敛定理": 2
  },
  "词条/doob-meyer-decomposition": {
    "陈述": 0,
    "离散时间的构造": 1,
    "绝对值过程的补偿": 2,
    "鞅平方的补偿": 3
  },
  "词条/martingale-representation-theorem": {
    "陈述": 0,
    "从终值直接读出被积过程": 1,
    "为什么必须指定滤过": 2
  },
  "词条/wald-identity": {
    "命题": 0,
    "等到首次成功需要多少次": 1,
    "条件不能只换成几乎必然有限": 2,
    "更新过程中的用法": 3
  },
  "词条/martingale-central-limit-theorem": {
    "鞅差阵列与单时刻定理": 0,
    "随机系数的平方和": 1,
    "函数型定理": 2,
    "单序列与平稳遍历鞅差": 3,
    "无条件方差不能替代条件方差": 4
  },
  "词条/stochastic-process": {
    "同样的一维分布不同的路径": 1,
    "路径正则性": 2,
    "修改与不可区分": 3
  },
  "词条/transition-kernel": {
    "带漂移和噪声的核": 1,
    "例": 3
  },
  "词条/markov-process": {
    "定义": 0,
    "从独立增量到-markov-性": 1,
    "确定时刻与随机时刻": 3
  },
  "词条/markov-chain": {
    "定义": 0,
    "两步内回到起点": 1,
    "沟通类与周期": 2,
    "例": 3
  },
  "词条/chapman-kolmogorov-equations": {
    "定义及等价定义": 0,
    "两段高斯噪声的合并": 1,
    "从-markov-性推出": 2,
    "非齐次与离散时间版本": 3
  },
  "词条/strong-markov-property": {
    "在首次命中时重新计时": 1,
    "离散链": 2
  },
  "词条/random-walk": {
    "起点相同偏移不同": 2,
    "返回与扩散尺度": 3
  },
  "词条/recurrence-and-transience": {
    "返回概率与总访问次数": 1,
    "访问次数判据": 2,
    "沟通类与平稳分布": 3
  },
  "词条/stationary-distribution": {
    "两状态间的流量平衡": 1,
    "周期访问构造": 2
  },
  "词条/markov-chain-convergence": {
    "收敛定理": 0,
    "偏离平稳值的递推": 2
  },
  "词条/kolmogorov-extension-theorem": {
    "定义": 0,
    "一组三维边缘为什么可能不存在": 1,
    "相容性与唯一性": 2,
    "路径正则性的另一步": 3
  },
  "词条/feller-semigroup": {
    "定义": 0,
    "平移半群": 1,
    "任意时刻的强连续性": 2,
    "brownian-转移": 3
  },
  "词条/infinitesimal-generator": {
    "定义": 0,
    "平移半群的导数": 1,
    "brownian-生成元及完整定义域": 2
  },
  "词条/resolvent": {
    "定义": 0,
    "指数时钟下的观察": 1,
    "与生成元的逆关系": 3,
    "一维-brownian-例子": 4
  }
}
