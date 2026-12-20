// v6 W-2: native lesson title + goal for locale zh.
// Authored by hand (no machine translation), filled in batches of 5-10 lessons per commit.
// Shape: { [lessonId]: { t: <native title>, g: <native goal> } }
export const TITLES = {
 "mpl-01-what-is-matplotlib": {
  "g": "学完本课，你将知道 Matplotlib 是什么、『库』意味着什么，并用几行代码画出你的第一张图。",
  "t": "初识 Matplotlib"
 },
 "mpl-02-line-chart": {
  "g": "你把一周的气温变成折线图，并深入理解横轴与纵轴各自的角色。",
  "t": "简单折线图"
 },
 "mpl-03-labels-legend": {
  "g": "你把一张光秃秃的图变成完整可读的图：标题、轴标签、图例和网格一个不少。",
  "t": "标题、轴标签、图例与网格"
 },
 "mpl-04-bar-chart": {
  "g": "你用柱状图比较各月份销量这类相互独立的数据，并理解柱子什么时候胜过折线。",
  "t": "柱状图"
 },
 "mpl-05-scatter": {
  "g": "你用散点图找出两个量之间的关系，比如学习时长和成绩。",
  "t": "散点图"
 },
 "mpl-06-histogram": {
  "g": "你理解直方图与柱状图的区别，并画出班级成绩的分布。",
  "t": "直方图"
 },
 "mpl-07-pie-chart": {
  "g": "你用饼图展示整体中每一部分的占比，比如把一天的 24 小时分开。",
  "t": "饼图"
 },
 "mpl-08-subplots": {
  "g": "你用 subplots 在同一页排布多张图，并通过 ax 分别指挥每一个格子。",
  "t": "用 subplots 画多张图"
 },
 "mpl-09-styles-colormap": {
  "g": "你用样式和颜色让图表显得专业，并了解色图如何把数字翻译成颜色。",
  "t": "样式、颜色与色图"
 },
 "mpl-10-project-dashboard": {
  "g": "你把本课程所学汇成一个真实项目：单页容纳四张图的仪表盘。",
  "t": "项目：用 subplots 做 2x2 仪表盘"
 },
 "mpl-11-3d-plots": {
  "g": "借助 mpl_toolkits.mplot3d 模块加上第三根轴，把你的点种进三维空间。",
  "t": "用 mpl_toolkits.mplot3d 画三维图"
 },
 "mpl-12-animation": {
  "g": "你理解动画的构成方式，用 FuncAnimation 做出一个真正的动画，并打印它的帧数。",
  "t": "用 FuncAnimation 做动画"
 },
 "mpl-13-box-violin": {
  "g": "学完本课，你将用 boxplot 看到四分位数和离群点、用 percentile 计算四分位数，并用 violinplot 展示分布的形状。",
  "t": "箱线图与小提琴图"
 },
 "mpl-14-errorbar": {
  "g": "学完本课，你将用 errorbar 画出不确定性、用 NumPy 计算上下界，并理解没有误差的图表有时是在说谎。",
  "t": "误差条：要诚实"
 },
 "mpl-15-imshow-contour": {
  "g": "学完本课，你将用 imshow 把二维数组当图像查看、用 contour 画等值线，并理解什么是像素。",
  "t": "图像与等高线"
 },
 "mpl-16-grid-spines": {
  "g": "学完本课，你将用 grid 加辅助线、关掉多余的边框，并用 set_xlim 设定坐标范围。",
  "t": "网格与边框"
 },
 "mpl-17-annotate": {
  "g": "学完本课，你将用 annotate 和箭头标记图表的关键点，并用 ax.text 放置普通文字。",
  "t": "标注与箭头"
 },
 "mpl-18-savefig": {
  "g": "学完本课，你将用 savefig 把图表存成 PNG 和 SVG、调整 dpi，并知道 bbox_inches='tight' 能裁掉多余空白。",
  "t": "把图表保存成文件"
 },
 "mpl-19-twinx": {
  "g": "学完本课，你将用 twinx 建出第二根 y 轴、在同一张图上比较两种不同的单位，并给每条线配上自己的颜色。",
  "t": "用 twinx 做双 y 轴"
 },
 "mpl-20-project-scientific-figure": {
  "g": "学完本项目，你将做出一张三面板的科研图：用 subplots 放折线、柱状与散点，用 suptitle 写总标题、调好间距并按目标 dpi 保存——可以直接发给教授或团队。",
  "t": "项目：多面板科研图"
 },
 "numpy-01-what-is-numpy": {
  "g": "理解 NumPy 是什么，以及为什么它的数组处理数字比 Python 列表快得多。",
  "t": "NumPy 是什么？"
 },
 "numpy-02-create-array": {
  "g": "学会把一个简单的 Python 列表变成 NumPy 数组，并查看它的类型。",
  "t": "用 np.array 创建数组"
 },
 "numpy-03-2d-arrays": {
  "g": "创建一个二维数组，并读取它的 shape 和 dtype。",
  "t": "二维数组与矩阵"
 },
 "numpy-04-indexing-slicing": {
  "g": "用索引访问单个元素，用切片取出数组中连续的一段。",
  "t": "索引与切片"
 },
 "numpy-05-math-operations": {
  "g": "对整个数组执行加法、乘法和乘方，并体会它与 Python 列表的区别。",
  "t": "按元素进行的数学运算"
 },
 "numpy-06-reshape": {
  "g": "用 reshape 把一维数组变成矩阵，并记住维度的黄金法则。",
  "t": "用 reshape 改变形状"
 },
 "numpy-07-special-arrays": {
  "g": "使用四个现成的数组工厂，无需手动输入列表就能构建数组。",
  "t": "特殊数组：zeros、ones、arange、linspace"
 },
 "numpy-08-copy-view": {
  "g": "理解为什么修改切片可能改变原数组，以及 copy 如何避免这一点。",
  "t": "副本与视图"
 },
 "numpy-09-broadcasting": {
  "g": "利用广播机制，在不同形状的数组之间执行运算。",
  "t": "广播：不同形状之间的运算"
 },
 "numpy-10-boolean-masks": {
  "g": "用 a > 5 这样的条件构建掩码，只筛选出你想要的元素。",
  "t": "用布尔掩码筛选"
 },
 "numpy-11-statistics": {
  "g": "对数组计算均值、最小值、最大值、标准差和 argmax。",
  "t": "NumPy 的统计函数"
 },
 "numpy-12-ufuncs": {
  "g": "理解 ufunc 是什么，以及 np.sqrt、np.floor 这类函数为什么胜过 Python 循环。",
  "t": "通用函数（ufuncs）"
 },
 "numpy-13-structured-arrays": {
  "g": "用自定义 dtype 构建一个数组，让每个元素都是带有多个字段的记录。",
  "t": "结构化数组"
 },
 "numpy-14-vectorization": {
  "g": "用整个数组的运算替换 for 循环，切实感受速度差距。",
  "t": "向量化与优化"
 },
 "numpy-15-project-monte-carlo": {
  "g": "通过向正方形内随机投掷数千支飞镖来估算圆周率。",
  "t": "项目：用蒙特卡洛法估算 π"
 },
 "numpy-16-dtype": {
  "g": "学完本课，你将理解每个数组都有统一的 dtype，学会创建时选择类型、用 astype 转换类型，并算出一个数组占多少字节。",
  "t": "dtype：数据类型与内存"
 },
 "numpy-17-where": {
  "g": "学完本课，你将掌握 np.where 的三种用法：从两个分支构建新数组、找出条件成立的索引，以及定位最大的元素。",
  "t": "np.where：条件选取"
 },
 "numpy-18-fancy-indexing": {
  "g": "学完本课，你可以用索引列表一次抓取多个元素、重新排列它们，并在二维数组中同时定位行和列。",
  "t": "花式索引"
 },
 "numpy-19-transpose": {
  "g": "学完本课，你可以用 .T 交换行与列、预测结果的形状，并把一维向量变成真正的列。",
  "t": "转置与列向量"
 },
 "numpy-20-concat-stack": {
  "g": "学完本课，你能沿任意轴用 concatenate 拼接数组、分清 vstack 与 hstack 的区别，并记住形状兼容规则。",
  "t": "数组的拼接与堆叠"
 },
 "numpy-21-axis": {
  "g": "学完本课，你能用一句话记住 axis=0 与 axis=1 的区别，并为任何问题选对方向（按列还是按行？）。",
  "t": "axis：计算的方向"
 },
 "numpy-22-compare-logic": {
  "g": "学完本课，你将把逐位置的比较变成布尔数组，用 all/any 汇总，并用 & 和 | 组合多个条件。",
  "t": "向量化比较与逻辑"
 },
 "numpy-23-sort-search": {
  "g": "学完本课，你将用 np.sort 和 np.argsort 排序（拿到索引顺序），并用 np.searchsorted 找到数字在有序数组中的插入位置。",
  "t": "排序与搜索"
 },
 "numpy-24-unique-sets": {
  "g": "学完本课，你将提取唯一元素及其出现次数，并用一维函数构建两组数字的并集、交集与差集。",
  "t": "unique 与集合运算"
 },
 "numpy-25-random": {
  "g": "学完本课，你将用 default_rng 掷骰子、抽取小数，并理解种子为何能让结果可复现——这是科学测试与仿真的关键。",
  "t": "带种子的随机数"
 },
 "numpy-26-save-load": {
  "g": "学完本课，你将用 np.save 把数组存进二进制 npy 文件、用 np.load 取回，并用 np.savetxt/np.loadtxt 与外部世界交换数据。",
  "t": "数组的保存与加载"
 },
 "numpy-27-linalg": {
  "g": "学完本课，你将用 np.linalg.solve 解二元一次方程组、用 norm 求向量长度，并理解矩阵方程 Ax=b 中的未知向量。",
  "t": "线性代数：解方程组"
 },
 "numpy-28-einsum": {
  "g": "学完本课，你将掌握三个常用 einsum 模式：矩阵乘法、矩阵乘向量与迹，并理解「重复的索引意味着求和」的逻辑。",
  "t": "einsum：紧凑的计算语言"
 },
 "numpy-29-project-grades": {
  "g": "学完本项目，你将完整处理两名学生的成绩单：每人的均值、每科的最高分、总平均分，以及用 axis 和 keepdims 完成的公平调分——几行代码，零循环。",
  "t": "项目：用 NumPy 做成绩单"
 },
 "pandas-01-what-is-pandas": {
  "g": "认识 Pandas 这门库，理解我们为什么用它处理表格数据。",
  "t": "Pandas 是什么？"
 },
 "pandas-02-series": {
  "g": "用列表构建一个 Series，并认清它的组成：索引、名称和 dtype。",
  "t": "Series：Pandas 中的数据列"
 },
 "pandas-03-dataframe": {
  "g": "用字典构建一个 DataFrame，并用 shape 和 len 查看它的大小。",
  "t": "DataFrame：完整的数据表"
 },
 "pandas-04-read-csv": {
  "g": "了解 CSV 格式，并用 read_csv 和 StringIO 把数据变成 DataFrame。",
  "t": "从 CSV 读取数据"
 },
 "pandas-05-select-columns": {
  "g": "把一列选成 Series，把多列选成一个更小的 DataFrame。",
  "t": "选择列"
 },
 "pandas-06-loc-iloc": {
  "g": "理解索引标签与位置编号的区别，并用 loc 和 iloc 取出任意行或单元格。",
  "t": "用 loc 和 iloc 选择行"
 },
 "pandas-07-filter-rows": {
  "g": "挑出满足条件的行，并用 & 组合两个条件。",
  "t": "按条件筛选行"
 },
 "pandas-08-sorting": {
  "g": "按一列以任意方向给表排序，并在之后重建索引。",
  "t": "用 sort_values 排序"
 },
 "pandas-09-groupby": {
  "g": "按一列给行分组，并为每一组计算总和或均值。",
  "t": "用 groupby 分组"
 },
 "pandas-10-aggregation": {
  "g": "理解聚合的含义，用现成函数和 agg 一次性拿到多个汇总。",
  "t": "聚合函数：sum、mean、count 与 agg"
 },
 "pandas-11-missing-data": {
  "g": "找出空单元格，并选择用 fillna 填充还是用 dropna 删除行。",
  "t": "缺失值：isna、fillna 与 dropna"
 },
 "pandas-12-project-sales": {
  "g": "把课程的每项技能应用到一张真实的销售表上，并做出三行代码的报表。",
  "t": "项目：分析销售数据"
 },
 "pandas-13-merge-join": {
  "g": "用 merge 沿共享列缝合两张表，用 concat 把多张表堆叠在一起。",
  "t": "用 merge 和 concat 组合表"
 },
 "pandas-14-pivot-table": {
  "g": "把长表数据变成紧凑的「行对列」汇总，并用 fill_value 处理空单元格。",
  "t": "用 pivot_table 做透视表"
 },
 "pandas-15-project-real-data": {
  "g": "构建一个确定的 20 行数据集，并用 groupby 和 pivot_table 从中提取真实的汇总。",
  "t": "项目：分析一份模拟数据集"
 },
 "pandas-16-excel": {
  "g": "学完本课，你可以把表格写入 xlsx 文件再读回来、指定工作表名称，并知道 Excel 何时是合适的交换格式。",
  "t": "读写 Excel"
 },
 "pandas-17-json-sql": {
  "g": "学完本课，你将往返于 JSON、用 sqlite3 建一个真正的数据库，并看到 SQL 查询结果直接落进 DataFrame。",
  "t": "JSON 与 SQL：另外两扇门"
 },
 "pandas-18-index-reset": {
  "g": "学完本课，你将把一列变成索引、用 loc 按标签取值，并用 reset_index 把一切还原成普通编号。",
  "t": "索引：set_index 与 reset_index"
 },
 "pandas-19-dupes-dtypes": {
  "g": "学完本课，你将找到并删除重复行、检查各列 dtype，并转换类型为分析做准备。",
  "t": "重复行与 dtype"
 },
 "pandas-20-strings": {
  "g": "学完本课，你将用 .str 访问器处理整列文本：大写、长度、切片、替换和搜索——一个循环都不写。",
  "t": "str：文本工具箱"
 },
 "pandas-21-apply-map": {
  "g": "学完本课，你将用 map 对列、用 apply 对行运行自己的函数，并用 assign 安全地构建新列。",
  "t": "apply 与 map：把你的函数用在使用者数据上"
 },
 "pandas-22-groupby-transform": {
  "g": "学完本课，你将分清 agg 与 transform，把每组的均值广播回该组的每一行，并计算「与组均值的偏差」。",
  "t": "groupby 与 transform"
 },
 "pandas-23-melt-crosstab": {
  "g": "学完本课，你将用 melt 把宽表变成长格式、用 crosstab 构建两列的频数表，并明白每种格式的用途。",
  "t": "melt 与 crosstab：长格式与宽格式"
 },
 "pandas-24-concat": {
  "g": "学完本课，你将把表上下粘合（axis=0）与左右并排（axis=1）、在对的时机使用 ignore_index，并处理列不齐的情况。",
  "t": "concat：粘合表"
 },
 "pandas-25-datetime": {
  "g": "学完本课，你将用 to_datetime 把日期文本变成 datetime64、通过 dt 提取月份与星期，并以天为单位计算两个日期的间隔。",
  "t": "pandas 中的日期与时间"
 },
 "pandas-26-timeseries": {
  "g": "学完本课，你将用 date_range 搭建日历、用 resample 把日数据聚合成周数据，并用 rolling 取移动平均。",
  "t": "时间序列：resample 与 rolling"
 },
 "pandas-27-window-rank": {
  "g": "学完本课，你将用 rank 排名、用 rolling 取窗口最大值，并用 pct_change 读百分比变化。",
  "t": "排名与窗口"
 },
 "pandas-28-pandas-plot": {
  "g": "学完本课，你将用 df.plot 一行代码画图、了解常见的图类型，并理解幕后发生了什么。",
  "t": "一行代码的 pandas 图表"
 },
 "pandas-29-options": {
  "g": "学完本课，你将调整几个显示设置：可见的行列数、小数位数和表格宽度——并知道它们只影响外观。",
  "t": "pandas 显示选项"
 },
 "pandas-30-multiindex": {
  "g": "学完本课，你将构建两级索引、用 loc 到达第一层、用 xs 到达第二层，并预测每层的结果。",
  "t": "MultiIndex：多级索引"
 },
 "pandas-31-chaining-pipe": {
  "g": "学完本课，你将用 assign/query/sort_values 写出可读的一行式、用 pipe 在链中插入自定义函数，并理解这种风格为何减少 bug。",
  "t": "链式调用与 pipe"
 },
 "pandas-32-performance": {
  "g": "学完本课，你将知道为什么对 DataFrame 写 for 循环很慢、何时使用 .values/.to_numpy，以及三条 pandas 速度法则。",
  "t": "性能：向量化，别循环"
 },
 "pandas-33-project-cleaning": {
  "g": "学完本项目，你将搭出完整的清洗流水线：删空行、删重复、转类型、重建索引——每一步都统计行数。",
  "t": "项目：清洗原始数据"
 },
 "pandas-34-project-weather": {
  "g": "学完本项目，你将做出完整的周天气报表：日期索引、平均气温、移动平均的最大值、炎热天数，以及用 argsort 找出的最热一天——pandas 技能大集合。",
  "t": "项目：天气预报报表"
 },
 "python-00-think": {
  "g": "学完本课，你将理解编程就是把大任务拆成一串有顺序的小步骤，并能编写和运行一个简单的四步算法。",
  "t": "像计算机一样思考"
 },
 "python-01-variables": {
  "g": "学完本课，你将能创建变量、用 type 命令查看它的类型，并用 f-string 打印一句友好的话。",
  "t": "变量与数据类型"
 },
 "python-02-operators": {
  "g": "学完本课，你将在 Python 中使用四种基本运算、整除与取余、乘方以及数字比较。",
  "t": "运算符"
 },
 "python-03-conditionals": {
  "g": "学完本课，你将用 if、elif 和 else 教会程序像你一样做决定。",
  "t": "条件语句"
 },
 "python-04-loops": {
  "g": "学完本课，你将用 for 和 range 把重复的工作集中在一处，并用 while 朝着目标持续执行。",
  "t": "循环：for 与 while"
 },
 "python-05-functions": {
  "g": "学完本课，你将用 def 编写自己的函数，为它传入输入，并用 return 拿回答案。",
  "t": "函数"
 },
 "python-06-lists": {
  "g": "学完本课，你将把多个值放进一个列表，按索引取值、添加元素、切片并求平均值。",
  "t": "列表"
 },
 "python-07-dictionaries": {
  "g": "学完本课，你将按键存取数据、添加新的键值对，并使用 get 避免报错。",
  "t": "字典"
 },
 "python-08-files": {
  "g": "学完本课，你将创建一个文本文件、写入内容，然后再把内容读回来。",
  "t": "文件操作"
 },
 "python-09-modules": {
  "g": "学完本课，你将用 import 打开 math 和 random 这两个现成的工具箱，并使用平方根、π 和随机骰子。",
  "t": "模块"
 },
 "python-10-project-calculator": {
  "g": "学完本课，你将综合所学，构建一个能执行四种基本运算的 calc 函数。",
  "t": "项目：简易计算器"
 },
 "python-11-while": {
  "g": "学完本课，你可以用 while 重复工作、设置停止条件，并在程序卡死之前识别出死循环。",
  "t": "while 循环：只要……就继续"
 },
 "python-12-for-range": {
  "g": "学完本课，你可以用 for 和 range 走过一串数字，做出乘法表，并用两行代码把 1 到 100 求和。",
  "t": "for 循环与 range"
 },
 "python-13-strings": {
  "g": "学完本课，你可以按索引取出字符串中的字母、测量长度、转成大写，并用 f-string 组出完整的句子。",
  "t": "字符串：处理文本"
 },
 "python-14-print-input": {
  "g": "学完本课，你可以用 print 美化输出、用 input 接收用户输入，并把文本转换成数字。",
  "t": "print 与 input：和程序对话"
 },
 "python-15-tuples-sets": {
  "g": "学完本课，你可以创建并解包元组、知道元组何时比列表更合适，并用 set 去除重复项。",
  "t": "元组与集合"
 },
 "python-16-project-game": {
  "g": "学完本课，你将做出一个完整的猜数字游戏，把条件、循环、列表、类型转换全部用在一起，并计算玩家的得分。",
  "t": "项目：猜数字游戏"
 }
}
