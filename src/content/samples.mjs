export const SAMPLES = [
  {
    id: 'sample-numpy-tour',
    name: { fa: 'تور سریع NumPy', en: 'Quick NumPy Tour', ar: 'جولة سريعة في NumPy' },
    desc: { fa: 'در چند خط کوتاه یک آرایه بساز، روی آن چند عمل ساده بزن و آمارهایی مثل میانگین و انحراف معیار را ببین؛ اولین قدم تو برای دوستی با numpy.', en: 'In a few short lines you create an array, apply simple operations and see stats like mean and standard deviation; your first step toward friendship with numpy.', ar: 'في بضعة أسطر قصيرة تنشئ مصفوفة وتطبق عليها عمليات بسيطة وترى إحصاءات مثل المتوسط والانحراف المعياري؛ خطوتك الأولى في التعرف على numpy.' },
    code: `import numpy as np

a = np.array([2, 4, 6, 8, 10])
b = a * 2
c = a + b
print("a:", a)
print("b:", b)
print("c:", c)
print("mean:", a.mean())
print("std:", round(float(a.std()), 2))
print("max:", a.max())
m = np.arange(6).reshape(2, 3)
print(m)
print("sum all:", m.sum())`
  },
  {
    id: 'sample-grade-stats',
    name: { fa: 'تحلیل نمرات کلاس', en: 'Class Grade Stats', ar: 'إحصاءات درجات الصف' },
    desc: { fa: 'نمره ده دانش‌آموز را با numpy بررسی کن: میانگین، پراکندگی، بهترین و کمترین نمره و اینکه چند نفر با نمره حداقل ده قبول شده‌اند.', en: 'Examine the grades of ten students with numpy: mean, spread, best and lowest grade and how many passed with a grade of at least ten.', ar: 'افحص درجات عشرة طلاب باستخدام numpy: المتوسط والتشتت وأعلى وأدنى درجة وكم طالبا نجح بدرجة عشرة أو أكثر.' },
    code: `import numpy as np

grades = np.array([18, 15, 12, 9, 16, 19, 7, 14, 11, 17])
print("grades:", grades)
print("mean:", round(float(grades.mean()), 2))
print("std:", round(float(grades.std()), 2))
print("best:", grades.max())
print("lowest:", grades.min())
passed = grades[grades >= 10]
print("passed:", len(passed))
print("pass ratio:", round(len(passed) / len(grades), 2))
print("above mean:", grades[grades > grades.mean()].size)`
  },
  {
    id: 'sample-sales-pandas',
    name: { fa: 'تحلیل فروش با pandas', en: 'Sales Analysis with pandas', ar: 'تحليل المبيعات مع pandas' },
    desc: { fa: 'یک جدول فروش کوچک را از متن csv بخوان، جمع فروش هر محصول را با groupby ببین و بهترین فروشنده و میانگین هر شهر را پیدا کن.', en: 'Read a small sales table from csv text, see the total sales of each product with groupby and find the best seller and the average per city.', ar: 'اقرأ جدول مبيعات صغيرا من نص csv وشاهد مجموع مبيعات كل منتج بـ groupby واكتشف الأكثر بيعا ومتوسط كل مدينة.' },
    code: `import pandas as pd
from io import StringIO

csv = StringIO("product,city,amount\\napple,tehran,120\\napple,shiraz,80\\norange,tehran,60\\norange,shiraz,95\\nbanana,tehran,70\\nbanana,shiraz,50")
df = pd.read_csv(csv)
print(df)
total = df.groupby("product")["amount"].sum()
print("total per product:")
print(total)
best = total.sort_values(ascending=False)
print("best seller:", best.index[0])
city_mean = df.groupby("city")["amount"].mean().round(2)
print(city_mean)`
  },
  {
    id: 'sample-groupby-pandas',
    name: { fa: 'گروه‌بندی و خلاصه‌سازی داده‌ها', en: 'Grouping and Summarizing Data', ar: 'تجميع البيانات وتلخيصها' },
    desc: { fa: 'نمره‌های سه دانش‌آموز در دو درس را با groupby خلاصه کن: میانگین هر دانش‌آموز، میانگین و بیشترین نمره هر درس و اسم نفر اول.', en: 'Summarize the grades of three students across two subjects with groupby: the average per student, the mean and max per subject and the name of the top student.', ar: 'لخص درجات ثلاثة طلاب في مادتين باستخدام groupby: متوسط كل طالب ومتوسط وأعلى درجة لكل مادة واسم الطالب الأول.' },
    code: `import pandas as pd
from io import StringIO

csv = StringIO("name,subject,score\\nali,math,18\\nali,science,15\\nsara,math,19\\nsara,science,17\\nomid,math,12\\nomid,science,14")
df = pd.read_csv(csv)
avg = df.groupby("name")["score"].mean().round(2)
print("average per student:")
print(avg)
summary = df.groupby("subject")["score"].agg(["mean", "max"])
print(summary)
print("top student:", avg.idxmax())
print("rows:", len(df))`
  },
  {
    id: 'sample-charts-mpl',
    name: { fa: 'دو نمودار در یک شکل', en: 'Two Charts in One Figure', ar: 'رسمتان بيانيان في شكل واحد' },
    desc: { fa: 'با matplotlib دو نمودار کنار هم بساز: نمودار خطی برای دمای پنج روز هفته و نمودار میله‌ای برای فروش هر روز، هر کدام با عنوان و برچسب محور.', en: 'Use matplotlib to draw two charts side by side: a line for the temperature of five days and bars for the sales of each day, each with a title and axis labels.', ar: 'استخدم matplotlib لرسم رسمان بيانيين متجاورين: خطي لدرجة حرارة خمسة أيام وأعمدة لمبيعات كل يوم، كل منهما بعنوان وتسميات محاور.' },
    code: `import matplotlib
matplotlib.use('AGG')
import matplotlib.pyplot as plt

days = [1, 2, 3, 4, 5]
temps = [22, 25, 27, 24, 21]
sales = [120, 150, 90, 200, 170]

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))
ax1.plot(days, temps, marker="o", color="tab:blue")
ax1.set_title("Daily temperature")
ax1.set_xlabel("Day")
ax1.set_ylabel("Celsius")
ax2.bar(days, sales, color="tab:orange")
ax2.set_title("Daily sales")
ax2.set_xlabel("Day")
ax2.set_ylabel("Amount")
fig.tight_layout()
print("charts ready")
plt.show()`
  },
  {
    id: 'sample-linreg',
    name: { fa: 'رگرسیون خطی ساده', en: 'Simple Linear Regression', ar: 'انحدار خطي بسيط' },
    desc: { fa: 'با np.polyfit یک خط روی نقاط ساعت مطالعه و نمره برازش کن؛ ضریب و عرض از مبدأ را چاپ کن و نقاط و خط برازش‌شده را در یک نمودار ببین.', en: 'Fit a straight line to study hours and score points with np.polyfit, print the slope and intercept and look at the points and the fitted line in one chart.', ar: 'بواسطة np.polyfit ملائم خطا مستقيما لنقاط ساعات الدراسة والدرجات، واطبع الميل والتقاطع وشاهد النقاط والخط في رسم واحد.' },
    code: `import numpy as np
import matplotlib
matplotlib.use('AGG')
import matplotlib.pyplot as plt

hours = np.array([1, 2, 3, 4, 5, 6, 7, 8])
scores = np.array([35, 42, 50, 56, 62, 68, 74, 80])
a, b = np.polyfit(hours, scores, 1)
print("slope:", round(float(a), 2))
print("intercept:", round(float(b), 2))
print("prediction for 5 hours:", round(float(a * 5 + b), 2))

fig, ax = plt.subplots(figsize=(6, 4))
ax.scatter(hours, scores, color="tab:blue", label="data")
ax.plot(hours, a * hours + b, color="tab:red", label="fit")
ax.set_title("Study hours vs score")
ax.set_xlabel("Hours")
ax.set_ylabel("Score")
ax.legend()
fig.tight_layout()
plt.show()`
  }
];
