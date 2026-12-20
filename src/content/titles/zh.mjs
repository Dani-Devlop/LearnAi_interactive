// v6 W-2: native lesson title + goal for locale zh.
// Authored by hand (no machine translation), filled in batches of 5-10 lessons per commit.
// Shape: { [lessonId]: { t: <native title>, g: <native goal> } }
export const TITLES = {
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
