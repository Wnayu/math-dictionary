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
  },
  "词条/branching-process": {
    "定义": 0,
    "归一化鞅": 1,
    "生成函数有两个不动点时": 3
  },
  "词条/renewal-process": {
    "定义": 0,
    "从一条时间线读出三个量": 2
  },
  "词条/renewal-theorem": {
    "blackwell-更新定理": 1,
    "格点为什么要单列": 2,
    "关键更新定理": 3
  },
  "词条/stationary-process": {
    "定义": 0,
    "二阶平稳不推出严格平稳": 1,
    "移位表示与遍历性": 2,
    "平稳但不遍历的例子": 3
  },
  "词条/mixing-processes": {
    "定义": 0,
    "一个共享变量如何产生依赖": 1,
    "协方差估计": 3,
    "有限依赖范围": 4
  },
  "词条/ergodic-theorem": {
    "定义": 0,
    "两条交替路径": 1,
    "最大遍历估计与证明": 2,
    "访问频率与限制": 3
  },
  "词条/subadditive-ergodic-theorem": {
    "定义": 0,
    "相乘的量如何成为次可加量": 1,
    "分块方法": 2,
    "例": 3
  },
  "词条/stationary-central-limit-theorem": {
    "条件期望可和的版本": 0,
    "相邻重叠如何改变极限方差": 1,
    "鞅与余边界分解": 2,
    "混合系数的充分条件": 3,
    "有限依赖与退化方差": 4,
    "平稳与遍历不足以保证中心极限定理": 5
  },
  "词条/gaussian-process": {
    "定义": 0,
    "单个时刻正态还不够": 1,
    "不相关与独立": 2,
    "高斯空间与白噪声": 3
  },
  "词条/brownian-motion": {
    "嵌套网格上的一致性": 1,
    "存在与缩放": 2,
    "基本性质的归属": 3
  },
  "词条/kolmogorov-continuity-theorem": {
    "定义": 0,
    "四阶矩能给出多少正则性": 1,
    "brownian-阶数": 2
  },
  "词条/reflection-principle": {
    "定义": 0,
    "曾经到达与终点越界": 1,
    "首达分布": 2
  },
  "词条/brownian-hitting-times": {
    "单个水平": 0,
    "中位数有限而均值无穷": 1,
    "离开有限区间": 3
  },
  "词条/brownian-bridge": {
    "中点处的方差": 1,
    "条件路径与一般端点": 2,
    "与独立增量的区别": 3
  },
  "词条/levy-characterization": {
    "陈述": 0,
    "改变积分方向后仍是布朗运动": 1,
    "一维形式与限制": 2
  },
  "词条/dambis-dubins-schwarz-theorem": {
    "陈述": 0,
    "变化速度的时钟": 1,
    "有限终端二次变差": 2,
    "例": 3
  },
  "词条/cameron-martin-theorem": {
    "陈述": 0,
    "有限能量的临界幂次": 1,
    "线性平移与适用条件": 2
  },
  "词条/brownian-recurrence": {
    "陈述": 0,
    "二维和三维的区别": 2
  },
  "词条/poisson-process": {
    "等待时间构造": 1,
    "同一组等待时间改变速率": 2,
    "补偿与二阶性质": 3,
    "稀疏化与叠加": 4
  },
  "词条/compound-poisson-process": {
    "随机次数带来的方差": 1,
    "矩与路径": 3
  },
  "词条/poisson-random-measure": {
    "两个计数的重叠区域": 1,
    "时间与标记": 3
  },
  "词条/infinitely-divisible-distribution": {
    "为什么伯努利分布不行": 1,
    "例": 2,
    "特征函数判别": 3
  },
  "词条/levy-measure": {
    "在一串离散跳幅上检查定义": 1,
    "跳跃强度的含义": 2,
    "局部有限与-σ-有限": 3,
    "例": 4
  },
  "词条/levy-khintchine-formula": {
    "命题": 0,
    "同一个跳幅对应的漂移": 1,
    "公式为何收敛": 2,
    "截断改变与漂移": 3
  },
  "词条/levy-process": {
    "三个来源的波动": 1,
    "特征指数与分布半群": 2,
    "例与分类": 3,
    "滤过条件": 4
  },
  "词条/convolution-semigroup": {
    "把漂移写成点质量": 1,
    "对应的转移半群": 2,
    "例": 4
  },
  "词条/levy-ito-decomposition": {
    "命题": 0,
    "小跳极限的准确含义": 1,
    "逐层补偿后怎样估计截断误差": 2,
    "漂移不等于均值": 3
  },
  "词条/levy-path-variation": {
    "有限变差判据": 1,
    "无穷次小跳的两种结果": 2,
    "无限活动但有限变差的例": 3
  },
  "词条/subordinator": {
    "带固定跳幅的时钟": 1,
    "漂移与单调性": 2,
    "例": 3,
    "随机时间变换": 4
  },
  "词条/levy-generator": {
    "生成元怎样感知远处的值": 1,
    "积分为何有意义": 2,
    "例": 3,
    "特征指数与生成元": 4
  },
  "词条/quadratic-variation": {
    "一次计算看出极限和误差": 2,
    "与有限变差的区别": 3
  },
  "词条/quadratic-covariation": {
    "系数可以使协变差先增后减": 1,
    "例": 2,
    "与随机积分的关系": 3
  },
  "词条/predictable-quadratic-variation": {
    "下一步的条件方差": 1,
    "连续情形与跳跃情形": 2
  },
  "词条/semimartingale": {
    "同一路径的漂移与噪声": 1,
    "连续分解的唯一性": 2,
    "典型过程与封闭性": 3
  },
  "词条/stochastic-integral": {
    "由已知路径选择系数": 1,
    "左端点与右端点": 3,
    "停止与结合律": 4
  },
  "词条/ito-isometry": {
    "陈述": 0,
    "从时间权重得到方差": 1,
    "交叉等距与条件": 2,
    "例": 3
  },
  "词条/compensated-poisson-integral": {
    "在一个标记集合上直接补偿": 1,
    "等距与鞅性质": 2,
    "局部积分与有限截断": 3,
    "为什么必须取跳前值": 4
  },
  "词条/ito-formula": {
    "陈述": 0,
    "从指数函数读出漂移": 1,
    "brownian-运动的例子": 2
  },
  "词条/jump-ito-formula": {
    "lévy-型过程的公式": 0,
    "指数函数在一次跳跃上的余项": 1,
    "补偿项的展开": 2,
    "poisson-平方的例": 3
  },
  "词条/stochastic-integration-by-parts": {
    "陈述": 0,
    "与普通分部积分的关系": 1,
    "带跳跃的版本": 2,
    "同一时刻的两个跳跃": 3
  },
  "词条/stratonovich-integral": {
    "一条有限网格上的恒等式": 1,
    "链式法则与漂移换算": 2
  },
  "词条/stochastic-exponential": {
    "为何要减去一半的二次变差": 1,
    "真鞅条件": 2
  },
  "词条/novikov-condition": {
    "陈述": 0,
    "例": 1,
    "条件不满足时仍可能是真鞅": 2
  },
  "词条/girsanov-theorem": {
    "陈述": 0,
    "用正态密度核对符号": 1,
    "漂移的符号与适用时间": 2
  },
  "词条/burkholder-davis-gundy-inequalities": {
    "陈述": 0,
    "布朗运动最大值的尺度": 1,
    "随机积分估计": 4
  },
  "词条/local-time": {
    "停留时间与二次变差": 1,
    "增长的位置": 3,
    "通常时间与二次变差": 1
  },
  "词条/tanaka-formula": {
    "陈述": 0,
    "布朗局部时的均值": 2
  },
  "词条/occupation-density-formula": {
    "陈述": 0,
    "用总量检验归一化": 1,
    "单点与邻域": 2
  },
  "词条/gronwall-inequality": {
    "等号给出的增长率": 1,
    "sde-唯一性中的用法": 2,
    "picard-迭代中的阶乘界": 3
  },
  "词条/stochastic-differential-equation": {
    "用条件矩读出两个系数": 1,
    "解的不同含义": 3,
    "例": 4
  },
  "词条/strong-and-weak-solutions": {
    "同一个解能否由指定噪声造出": 1,
    "弱唯一而路径不唯一的例子": 2
  },
  "词条/existence-and-uniqueness-of-sdes": {
    "陈述": 0,
    "非-lipschitz-系数引起的等待": 1,
    "局部-lipschitz-与爆炸": 2
  },
  "词条/yamada-watanabe-theorem": {
    "一个可以逐项检查的模型": 1,
    "证明的组织": 2,
    "两个假设各自的作用": 3
  },
  "词条/levy-driven-sde": {
    "定义": 0,
    "跳跃前值决定每次放大的倍数": 1,
    "全局-lipschitz-的存在唯一性": 2,
    "大跳的交错构造": 3
  },
  "词条/ornstein-uhlenbeck-process": {
    "记忆衰减需要多久": 1,
    "分布与平稳初值": 2
  },
  "词条/geometric-brownian-motion": {
    "均值与中位数": 1,
    "矩与独立比值": 2
  },
  "词条/feynman-kac-formula": {
    "陈述": 0,
    "一个可以代回方程的解": 2
  },
  "词条/dirichlet-problem": {
    "定义": 0,
    "区间上的退出概率": 1,
    "边界正则性与存在性": 2
  },
  "词条/equivalence-relation": {
    "相差一个零集": 1,
    "代表元与定义良好": 2,
    "选择代表元与选择公理": 3
  },
  "词条/topological-space": {
    "闭包与可区分性": 1,
    "稠密性完美性与连通性": 5
  },
  "词条/metric-space": {
    "相同的开集与不同的完备性": 1
  },
  "词条/normed-space": {
    "从半范数到范数": 1,
    "向量的弱收敛": 6
  },
  "词条/inner-product-space": {
    "最好的常数近似": 1
  },
  "词条/convex-function": {
    "一个可计算的凸性差值": 1
  },
  "词条/measure": {
    "同一个区间的三种质量": 1,
    "例": 2
  },
  "词条/measurable-space": {
    "只观察奇偶性": 1,
    "可测结构的比较": 2,
    "可测映射与子空间": 3
  },
  "词条/set-algebra": {
    "为什么只需检查不交并": 1,
    "例": 3
  },
  "词条/sigma-algebra": {
    "有限空间为什么出现二的幂": 1,
    "基本性质": 3
  },
  "词条/generated-sigma-algebra": {
    "一个事件只需可数多个生成元": 1,
    "基本性质": 2,
    "由函数生成": 3
  },
  "词条/borel-sigma-algebra": {
    "一个只用半直线的构造": 1,
    "与-lebesgue-可测性的区别": 3
  },
  "词条/pi-lambda-theorem": {
    "为何半直线就够了": 2,
    "应用": 3
  },
  "词条/monotone-class-theorem": {
    "递增并与递减交的不同要求": 1
  },
  "词条/set-limits": {
    "有限性出现在哪一边": 1,
    "与函数及测度的关系": 3
  },
  "词条/finite-measure": {
    "总质量与尾部": 1,
    "有限性带来的性质": 3
  },
  "词条/sigma-finite-measure": {
    "在原点附近切开": 1,
    "应用": 3
  },
  "词条/semifinite-measure": {
    "抽出有限质量能看到的部分": 1,
    "与有限性和-σ-有限性的关系": 2
  },
  "词条/complete-measure": {
    "三个点上的完备化": 1,
    "完备化定理": 2,
    "例": 3,
    "零集上的函数修改": 4
  },
  "词条/null-set": {
    "零集随测度改变": 1,
    "零测性与集合大小": 3
  },
  "词条/almost-everywhere": {
    "在可数个时刻同时成立": 1,
    "量词顺序与共同零集": 2,
    "函数修改与积分": 3
  },
  "词条/continuity-of-measures": {
    "用一次跳跃区分左右极限": 1
  },
  "词条/restricted-measure": {
    "限制与条件化": 1,
    "积分关系": 2,
    "区域限制与定义域限制": 4
  },
  "词条/atoms": {
    "无法分割的一整块质量": 1,
    "点质量与连续部分": 3
  },
  "词条/support-of-a-measure": {
    "支撑中没有点质量的位置": 1,
    "例": 2
  },
  "词条/outer-measure": {
    "覆盖构造": 1,
    "三点集合的最便宜覆盖": 2
  },
  "词条/caratheodory-measurability": {
    "怎样用一个集合否定可测性": 1,
    "与扩张定理的关系": 2
  },
  "词条/premeasure": {
    "分割时端点放在哪边": 1,
    "例": 2,
    "与有限可加性的关系": 3
  },
  "词条/caratheodory-extension-theorem": {
    "两个延拓为何能不同": 1
  },
  "词条/uniqueness-of-measures": {
    "有限测度版本": 0,
    "σ-有限版本": 1,
    "有限覆盖必须来自哪里": 2
  },
  "词条/borel-measure": {
    "拓扑决定能否区分点": 1,
    "例": 2
  },
  "词条/lebesgue-measure": {
    "高维形式": 1,
    "基本性质": 2,
    "平移与伸缩": 3
  },
  "词条/lebesgue-stieltjes-measure": {
    "端点与原子": 1,
    "一个跳跃和一段斜率": 2,
    "例": 3,
    "逆向表示": 4
  },
  "词条/regularity-of-measures": {
    "用开集包住稠密零集": 1,
    "局部有限性": 2,
    "实直线上的定理": 3,
    "与-borel-代表的关系": 4
  },
  "词条/dirac-measure": {
    "点值依赖代表元": 2,
    "点质量与可测结构": 3
  },
  "词条/counting-measure": {
    "积分": 2,
    "不可数下标与可求和性": 3,
    "有限性与完备性": 4
  },
  "词条/weighted-measure": {
    "哪些零集会改变": 1
  },
  "词条/cantor-set": {
    "何时总长不足百分之一": 1,
    "拓扑与基数": 2,
    "胖-cantor-集": 4
  },
  "词条/cantor-function": {
    "平坦区间两端的数值": 1,
    "奇异连续测度": 2
  },
  "词条/vitali-set": {
    "把平移放回单位区间": 2
  },
  "词条/steinhaus-theorem": {
    "用交叠长度读出差集": 1,
    "集合测度与差集的内点": 2
  },
  "词条/measurable-function": {
    "粗略观测下的可测函数": 1,
    "基本可测函数": 2
  },
  "词条/borel-measurable-function": {
    "处处不连续仍能可测": 1,
    "与-lebesgue-可测性的关系": 2,
    "borel-版本borel-version": 3
  },
  "词条/simple-function": {
    "重叠集合如何改写为分割": 1,
    "与阶梯函数的关系": 2,
    "积分": 3
  },
  "词条/simple-function-approximation": {
    "为什么既要取整又要截断": 1,
    "可积逼近": 2
  },
  "词条/lebesgue-integral": {
    "按高度切分一个平方函数": 1,
    "例": 3
  },
  "词条/integrable-function": {
    "小区间上的大函数": 1,
    "例": 2,
    "有限测度与本质有界函数的可积性": 3
  },
  "词条/integral-zero-criterion": {
    "非负函数的判别": 0,
    "只检查可数个阈值": 1,
    "对所有集合积分": 2,
    "单个积分与逐集积分的区别": 3
  },
  "词条/monotone-convergence-theorem": {
    "积分也可以趋于无穷": 1,
    "非负级数": 2
  },
  "词条/fatou-lemma": {
    "严格不等式也能来自振荡": 1,
    "积分界与-lp-收敛": 2
  },
  "词条/dominated-convergence-theorem": {
    "一个可以先算出误差的例子": 1,
    "有界收敛与级数": 2,
    "共同可积控制与积分有界性": 3
  },
  "词条/lusin-theorem": {
    "定理": 0,
    "保留大部分点上的跳跃函数": 1,
    "限制连续性与逐点连续性的区别": 2
  },
  "词条/riemann-lebesgue-comparison": {
    "定义": 0,
    "lebesgue-判别准则lebesgue-criterion": 1,
    "稠密的不连续点也可以允许": 2
  },
  "词条/layer-cake-formula": {
    "水平切片": 1,
    "例": 2,
    "概率形式": 3
  },
  "词条/differentiation-under-integral": {
    "缺少控制时导数会漏掉什么": 1,
    "连续性版本": 2
  },
  "词条/almost-everywhere-convergence": {
    "怎样选同一个例外集": 1,
    "与其他收敛的关系": 2
  },
  "词条/convergence-in-measure": {
    "高度与宽度": 1,
    "与逐点收敛的关系": 3
  },
  "词条/convergence-in-l1": {
    "为何要先取绝对值": 1,
    "直接后果": 2,
    "scheffé-型判据scheffé-type-criterion": 3
  },
  "词条/almost-uniform-convergence": {
    "先固定删去的集合": 1,
    "与其他收敛的关系": 2
  },
  "词条/subsequence-principle": {
    "抽取定理": 0,
    "如何定量选取下标": 1,
    "有限测度空间上的等价刻画": 2,
    "对角子列的抽取": 3
  },
  "词条/egorov-theorem": {
    "依测度收敛为何不够": 1,
    "与一致收敛的关系": 2,
    "几乎处处收敛与几乎一致收敛": 3
  },
  "词条/uniform-integrability": {
    "等价判据": 1,
    "没有共同控制函数的情形": 2,
    "与控制函数和-lp-有界性的关系": 3,
    "函数值尾部与空间尾部": 4
  },
  "词条/vitali-convergence-theorem": {
    "定理": 0,
    "怎样使用概率空间的版本": 1,
    "lp-有界性与-l1-收敛": 2,
    "尾部积分控制与-l1-收敛": 3
  },
  "词条/scheffe-lemma": {
    "定理": 0,
    "重叠面积": 1,
    "实值与复值函数的版本": 2,
    "概率密度": 3,
    "积分收敛与-l1-收敛": 4
  },
  "词条/setwise-convergence": {
    "定义": 0,
    "无界函数可检测远处的质量": 2,
    "与弱收敛的关系": 3
  },
  "词条/product-sigma-algebra": {
    "对角线的可测性": 1,
    "映射的判别": 2
  },
  "词条/section-of-a-set": {
    "从截面回到事件": 1,
    "可测性定理": 2,
    "例": 3,
    "截面可测性与联合可测性": 4
  },
  "词条/product-measure": {
    "同样的边缘分布": 1,
    "构造": 2,
    "例": 3
  },
  "词条/completed-product-measure": {
    "乘积可测性与完备化": 1,
    "选取乘积可测的代表元": 2,
    "fubinitonelli-的完成版本": 3
  },
  "词条/tonelli-theorem": {
    "先求和还是先积分": 1,
    "应用": 2,
    "迭代积分与-σ-有限性": 3
  },
  "词条/fubini-theorem": {
    "同一区域中的两个积分": 1,
    "绝对可积性与积分换序": 2
  },
  "词条/pushforward-measure": {
    "多点映到同一点": 1,
    "积分变换公式": 2,
    "例": 3,
    "复合与有限性": 4
  },
  "词条/change-of-variables": {
    "微分同胚版本": 0,
    "行列式的符号": 2,
    "线性映射与平移": 3,
    "与推前测度的联系": 5
  },
  "词条/polar-coordinates": {
    "球面测度的构造": 0,
    "二维高斯积分": 1,
    "常数与可积性判别": 3
  },
  "词条/convolution-of-measures": {
    "质量相乘后按和合并": 1,
    "基本性质": 2,
    "例": 4
  },
  "词条/signed-measure": {
    "相消与可加性": 1,
    "由密度和测度差构造": 2,
    "有限性与积分": 4
  },
  "词条/positive-and-negative-sets": {
    "检查所有可测子集": 1,
    "密度与正集": 2,
    "零集与测度值为零的区别": 3,
    "封闭性质": 4
  },
  "词条/hahn-decomposition-theorem": {
    "划分何处可以改变": 1,
    "例": 2
  },
  "词条/jordan-decomposition-theorem": {
    "如何去掉共同的质量": 1,
    "正负变差的表示与极小性": 2
  },
  "词条/total-variation-measure": {
    "细分为什么能找回质量": 1,
    "密度与积分": 3
  },
  "词条/absolute-continuity-of-measures": {
    "不用有界密度也能给出误差界": 1,
    "有限测度的定量刻画": 2,
    "等价测度与互相奇异": 4
  },
  "词条/mutually-singular-measures": {
    "找出分离两测度的集合": 1,
    "例": 2,
    "互相奇异与拓扑支撑": 3
  },
  "词条/radon-nikodym-derivative": {
    "改换参考测度": 1,
    "换测度积分与链式法则": 2,
    "例": 3
  },
  "词条/radon-nikodym-theorem": {
    "为什么密度只在几乎处处意义下唯一": 1,
    "绝对连续性与密度表示": 2
  },
  "词条/lebesgue-decomposition-theorem": {
    "同一测度随参照而变": 1
  },
  "词条/discrete-continuous-decomposition": {
    "离散与连续": 0,
    "如何从分布函数读出离散部分": 1,
    "三部分分解": 2
  },
  "词条/complex-measure": {
    "不同相位怎样相加": 2,
    "密度和结构": 5
  },
  "词条/polar-decomposition-of-measures": {
    "从密度中分出相位": 1,
    "相位函数的表示": 2
  },
  "词条/finitary-lebesgue-decomposition": {
    "三个分量同时出现": 2
  },
  "词条/vitali-covering-lemma": {
    "有限球族版本": 0,
    "放大因子从何而来": 1,
    "任意球族的体积选择版本": 2
  },
  "词条/hardy-littlewood-maximal-function": {
    "远处的平均仍有贡献": 1,
    "可测性与基本性质": 2,
    "中心与非中心版本": 3
  },
  "词条/maximal-inequality": {
    "弱型界为何容许不可积的尾部": 1,
    "推论": 2,
    "弱型估计与强型有界性": 3
  },
  "词条/lebesgue-point": {
    "平均值正确仍可能失败": 1,
    "与密度点的联系": 2,
    "与代表函数选择的关系": 4
  },
  "词条/lebesgue-differentiation-theorem": {
    "球平均版本": 0,
    "在跳跃点会得到什么": 1,
    "规则收缩集合版本": 2
  },
  "词条/differentiation-of-measures": {
    "相对于-lebesgue-测度的导数": 0,
    "绝对连续部分与原子": 2,
    "测度微分与绝对连续部分": 3
  },
  "词条/monotone-function-differentiation": {
    "一次跳跃留下的差额": 1,
    "与-stieltjes-测度的联系": 2
  },
  "词条/bounded-variation": {
    "净增量与总变差": 1,
    "jordan-型分解与基本性质": 2,
    "与测度的对应": 3,
    "与连续性的关系": 6
  },
  "词条/absolute-continuity-of-functions": {
    "有限区间族怎样一起控制": 1,
    "积分表示": 2
  },
  "词条/fundamental-theorem-of-lebesgue-calculus": {
    "原函数可以有折点": 1,
    "绝对连续性与导数的积分表示": 2
  },
  "词条/integration-by-parts": {
    "至少一个连续函数的版本": 0,
    "一个连续因子和一次跳跃": 1,
    "跳跃与端点": 2
  },
  "词条/lp-space": {
    "同一列函数在不同指数下的大小": 1,
    "例": 2,
    "与其他概念的联系": 7
  },
  "词条/essential-supremum": {
    "未必有点达到上界": 2,
    "本质范数与收敛": 4
  },
  "词条/conjugate-exponent": {
    "为什么倒数之和为一": 1
  },
  "词条/holder-inequality": {
    "一对达到等号的函数": 2,
    "小集合上的积分估计": 3
  },
  "词条/cauchy-schwarz-inequality": {
    "模长相等时仍可能相消": 2,
    "应用": 3
  },
  "词条/minkowski-inequality": {
    "平行方向与正交方向": 1,
    "范数与拟范数": 2
  },
  "词条/lp-completeness": {
    "从-cauchy-列到可求和的误差": 1,
    "范数收敛与逐点极限": 2,
    "拟范数情形": 3
  },
  "词条/lp-density": {
    "在实线上先截断再作阶梯逼近": 1,
    "连续逼近与可分性": 2
  },
  "词条/lp-inclusions": {
    "有限测度的因子可以达到": 1,
    "一般无限测度空间的包含关系": 3
  },
  "词条/bounded-linear-functional": {
    "局部平均的代价": 2,
    "积分与点值": 3
  },
  "词条/lp-duality": {
    "从泛函找回密度": 1,
    "例": 2
  },
  "词条/jensen-inequality": {
    "弦与抛物线之间的差": 1
  },
  "词条/statistical-model": {
    "从总体到样本": 2
  },
  "词条/exponential-family": {
    "伯努利模型": 1,
    "充分性与完备性": 2
  },
  "词条/sufficient-statistic": {
    "给定成功总数": 1,
    "充分性与压缩": 2
  },
  "词条/factorization-theorem": {
    "参数决定支撑集": 1
  },
  "词条/minimal-sufficient-statistic": {
    "端点已知大于-1": 1
  },
  "词条/complete-statistic": {
    "二项分布的多项式论证": 1
  },
  "词条/statistical-risk": {
    "两条风险曲线": 2
  },
  "词条/point-estimator": {
    "同一数据不同目标": 1,
    "怎样比较估计量": 2
  },
  "词条/mean-squared-error": {
    "收缩估计的代价": 1,
    "均方相合": 2
  },
  "词条/rao-blackwell-theorem": {
    "从一次试验到样本比例": 2
  },
  "词条/lehmann-scheffe-theorem": {
    "估计-poisson-分布的单点概率": 2
  },
  "词条/u-statistic": {
    "样本方差的另一种写法": 1,
    "一阶投影": 2
  },
  "词条/bayes-estimator": {
    "两种损失": 1,
    "poisson-均值的收缩": 2
  },
  "词条/likelihood-function": {
    "只观察成功次数": 2
  },
  "词条/maximum-likelihood-estimator": {
    "最大点也可能有一整段": 3
  },
  "词条/fisher-information": {
    "独立样本的信息为什么相加": 1
  },
  "词条/cramer-rao-inequality": {
    "共同支撑与移动端点": 2
  },
  "词条/em-algorithm": {
    "迭代": 0,
    "为什么观测似然不会下降": 1,
    "两个分量的混合比例": 2
  },
  "词条/method-of-moments": {
    "为什么分母是-n": 1,
    "渐近方差里的中心化": 2
  },
  "词条/consistency-of-estimators": {
    "有偏但相合": 1,
    "无偏但不相合": 2
  },
  "词条/delta-method": {
    "一阶展开": 0,
    "bernoulli-样本的对数优势": 1,
    "当一阶项消失": 2
  },
  "词条/hypothesis-test": {
    "一次额外的随机化": 2
  },
  "词条/power-function": {
    "五次试验的三个拒绝规则": 2
  },
  "词条/p-value": {
    "为什么原假设下偏小的值不常见": 1,
    "离散数据的跳跃": 3
  },
  "词条/neyman-pearson-lemma": {
    "正态平移": 1
  },
  "词条/monotone-likelihood-ratio": {
    "单侧检验": 2,
    "二项族": 3
  },
  "词条/likelihood-ratio-test": {
    "平移指数样本": 2
  },
  "词条/confidence-set": {
    "从检验反推区间": 1,
    "已知方差的正态均值": 2
  },
  "词条/pivotal-quantity": {
    "均匀分布的上端点": 2
  },
  "词条/empirical-distribution": {
    "重复观测与分位数": 1,
    "与其他分布收敛的关系": 5
  },
  "词条/order-statistic": {
    "从计数推出分布": 1
  },
  "词条/sample-quantile": {
    "左端点约定": 0,
    "分位点附近的计数": 2
  },
  "词条/kernel-density-estimator": {
    "带宽怎样改变曲线": 1,
    "为什么要求-hto0-且-nhtoinfty": 2
  },
  "词条/bootstrap": {
    "均值的方差可以直接算": 1,
    "样本最大值会出什么问题": 2
  },
  "词条/empirical-likelihood": {
    "重复观测只分配一次质量": 1,
    "给均值加上约束": 2
  }
}
