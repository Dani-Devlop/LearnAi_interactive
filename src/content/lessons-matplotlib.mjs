export const LESSONS = [
 {
  "id": "mpl-01-what-is-matplotlib",
  "library": "matplotlib",
  "level": "beginner",
  "order": 1,
  "minutes": 10,
  "tags": [
   "plot",
   "chart"
  ],
  "points": 10,
  "animation": "line-chart",
  "title": {
   "fa": "معرفی Matplotlib",
   "en": "Getting to Know Matplotlib",
   "ar": "التعرف على Matplotlib"
  },
  "goal": {
   "fa": "در پایان این درس می‌دانی Matplotlib چیست و کتابخانه یعنی چه، و با چند خط کد اولین نمودار خودت را می‌کشی.",
   "en": "By the end of this lesson you know what Matplotlib is and what a library means, and you draw your first chart with a few lines of code.",
   "ar": "في نهاية هذا الدرس تعرف ما هو Matplotlib وما معنى المكتبة، وترسم أول رسم بياني لك ببضعة أسطر من الكود."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "تصور کن جدول نمره‌های کلاس جلوی توست ولی هیچ‌کس حوصله خواندن عددها را ندارد. اگر همین عددها را به نمودار تبدیل کنی، همه در یک نگاه می‌فهمند کدام درس سخت بوده و کدام آسان. Matplotlib معروف‌ترین کتابخانه رسم نمودار در پایتون است و از سال ۲۰۰۳ وجود دارد. «کتابخانه» یعنی بسته‌ای از کدهای آماده که دیگران نوشته‌اند تا تو مجبور نباشی چرخ را از نو اختراع کنی.",
     "en": "Imagine the class grade table is in front of you, but nobody has the patience to read the numbers. If you turn those same numbers into a chart, everyone understands at one glance which subject was hard and which was easy. Matplotlib is the most famous plotting library in Python and has existed since 2003. A library is a bundle of ready-made code written by others so you do not have to reinvent the wheel.",
     "ar": "تخيل أن جدول درجات الصف أمامك لكن لا أحد عنده صبر على قراءة الأرقام. إذا حوّلت الأرقام نفسها إلى رسم بياني فهم الجميع بنظرة واحدة أي مادة كانت صعبة وأيها سهلة. Matplotlib هي أشهر مكتبة رسم بياني في بايثون وموجودة منذ عام 2003. والمكتبة هي حزمة أكواد جاهزة كتبها آخرون حتى لا تعيد اختراع العجلة."
    }
   },
   {
    "t": "code",
    "code": "x = [1, 2, 3, 4]\ny = [n * n for n in x]\nprint(x)\nprint(y)",
    "out": "[1, 2, 3, 4]\n[1, 4, 9, 16]"
   },
   {
    "t": "p",
    "x": {
     "fa": "هر نمودار در Matplotlib از مواد خام ساده‌ای ساخته می‌شود: دو فهرست عددی هم‌طول، یکی برای محور افقی و یکی برای محور عمودی. برای رسم، بخشی به نام pyplot را وارد می‌کنیم و آن را به اختصار plt می‌نامیم؛ این اسم کوتاه یک قرارداد جهانی بین برنامه‌نویس‌هاست. تابع plt.plot نقاط را می‌گذارد و با خط به هم وصل می‌کند و plt.show() همان لحظه نمودار را برای تو نمایش می‌دهد.",
     "en": "Every chart in Matplotlib is built from simple raw material: two numeric lists of the same length, one for the horizontal axis and one for the vertical axis. For drawing we import a part named pyplot and call it plt for short; that short name is a worldwide convention among programmers. The plt.plot function places the points and connects them with a line, and plt.show() displays the chart to you right away.",
     "ar": "كل رسم بياني في Matplotlib يُبنى من مادة خام بسيطة: قائمتين رقميتين متساويتين في الطول، إحداهما للمحور الأفقي والأخرى للمحور العمودي. للرسم نستورد جزءا اسمه pyplot ونسميه plt اختصارا، وهذا الاسم المختصر عرف عالمي بين المبرمجين. الدالة plt.plot تضع النقاط وتربطها بخط، و plt.show() تعرض لك الرسم في الحال."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nx = [1, 2, 3, 4]\ny = [1, 4, 9, 16]\nplt.plot(x, y)\nplt.show()",
    "out": null
   },
   {
    "t": "note",
    "x": {
     "fa": "همیشه pyplot را با اسم مستعار plt وارد کن؛ تقریبا همه‌ی آموزش‌های دنیا همین کار را می‌کنند و کد تو برای دیگران هم آسان‌خوان می‌شود.",
     "en": "Always import pyplot under the short name plt; almost every tutorial in the world does this, and it keeps your code easy for others to read.",
     "ar": "استورد pyplot دائما بالاسم المختصر plt؛ فهذا ما تفعله كل شروحات العالم تقريبا ويجعل كودك سهل القراءة على الآخرين."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با plt.plot مربع‌های اعداد ۱ تا ۵ را رسم کن؛ یعنی x همان [1, 2, 3, 4, 5] باشد و y مربع هر عدد. در پایان طول فهرست x را با print چاپ کن.",
    "en": "Draw the squares of the numbers 1 to 5 with plt.plot; that means x is [1, 2, 3, 4, 5] and y is the square of each number. At the end print the length of x with print.",
    "ar": "ارسم مربعات الأعداد من 1 إلى 5 بواسطة plt.plot؛ أي يكون x هو [1, 2, 3, 4, 5] و y مربع كل عدد. وفي النهاية اطبع طول القائمة x بالأمر print."
   },
   "hint": {
    "fa": "فهرست y را با [n * n for n in x] بساز، بعد plt.plot(x, y) و plt.show() را بنویس و آخر کد print(len(x)) بگذار.",
    "en": "Build the y list with [n * n for n in x], then write plt.plot(x, y) and plt.show(), and finish with print(len(x)).",
    "ar": "ابنِ القائمة y بـ [n * n for n in x] ثم اكتب plt.plot(x, y) و plt.show() وأنهِ الكود بـ print(len(x))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# مربع‌های اعداد ۱ تا ۵ را رسم کن\nx = [1, 2, 3, 4, 5]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nx = [1, 2, 3, 4, 5]\ny = [n * n for n in x]\nplt.plot(x, y)\nplt.show()\nprint(len(x))",
   "expected": "5"
  },
  "quiz": [
   {
    "q": {
     "fa": "کار اصلی Matplotlib چیست؟",
     "en": "What is the main job of Matplotlib?",
     "ar": "ما هي الوظيفة الرئيسية لـ Matplotlib؟"
    },
    "options": [
     {
      "fa": "ساختن وب‌سایت",
      "en": "Building websites",
      "ar": "بناء المواقع"
     },
     {
      "fa": "تبدیل داده‌ها به نمودار",
      "en": "Turning data into charts",
      "ar": "تحويل البيانات إلى رسوم بيانية"
     },
     {
      "fa": "ویرایش عکس‌ها",
      "en": "Editing photos",
      "ar": "تعديل الصور"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "کدام خط pyplot را به شکل استاندارد وارد می‌کند؟",
     "en": "Which line imports pyplot the standard way?",
     "ar": "أي سطر يستورد pyplot بالطريقة القياسية؟"
    },
    "options": [
     {
      "fa": "import matplotlib.pyplot as plt",
      "en": "import matplotlib.pyplot as plt",
      "ar": "import matplotlib.pyplot as plt"
     },
     {
      "fa": "import plt from matplotlib",
      "en": "import plt from matplotlib",
      "ar": "import plt from matplotlib"
     },
     {
      "fa": "from plt import pyplot",
      "en": "from plt import pyplot",
      "ar": "from plt import pyplot"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی plt.plot([1, 2, 3], [2, 4, 6]) چه نموداری است؟",
     "en": "What kind of chart does plt.plot([1, 2, 3], [2, 4, 6]) give?",
     "ar": "أي نوع من الرسوم تعطيه plt.plot([1, 2, 3], [2, 4, 6])؟"
    },
    "options": [
     {
      "fa": "نمودار میله‌ای",
      "en": "A bar chart",
      "ar": "رسم بياني عمودي"
     },
     {
      "fa": "هیستوگرام",
      "en": "A histogram",
      "ar": "مدرج تكراري"
     },
     {
      "fa": "خطی که از سه نقطه می‌گذرد",
      "en": "A line passing through three points",
      "ar": "خط يمر بثلاث نقاط"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "plot(x, y)",
    "why": {
     "fa": "تابع plot داخل pyplot زندگی می‌کند؛ بعد از import باید بنویسی plt.plot(x, y) وگرنه پایتون خطای NameError می‌دهد.",
     "en": "The plot function lives inside pyplot; after importing you must write plt.plot(x, y), otherwise Python raises a NameError.",
     "ar": "الدالة plot تعيش داخل pyplot؛ بعد الاستيراد يجب أن تكتب plt.plot(x, y) وإلا أثار بايثون خطأ NameError."
    }
   },
   {
    "bad": "plt.plot([1, 2, 3], [1, 2])",
    "why": {
     "fa": "دو فهرست باید هم‌طول باشند؛ این‌جا سه نقطه با دو نقطه جفت شده و پایتون خطای ValueError می‌دهد.",
     "en": "The two lists must have equal length; here three points are paired with two, so Python raises a ValueError.",
     "ar": "يجب أن تتساوى القائمتان في الطول؛ هنا ثلاث نقاط تقترن بنقطتين فيثير بايثون خطأ ValueError."
    }
   }
  ]
 },
 {
  "id": "mpl-02-line-chart",
  "library": "matplotlib",
  "level": "beginner",
  "order": 2,
  "minutes": 10,
  "tags": [
   "line",
   "trend"
  ],
  "points": 10,
  "animation": "line-chart",
  "title": {
   "fa": "نمودار خطی ساده",
   "en": "The Simple Line Chart",
   "ar": "الرسم الخطي البسيط"
  },
  "goal": {
   "fa": "دمای یک هفته را به نمودار خطی تبدیل می‌کنی و نقش محور افقی و عمودی را عمیقا می‌فهمی.",
   "en": "You turn one week of temperatures into a line chart and deeply understand the roles of the horizontal and vertical axes.",
   "ar": "تحوّل درجات حرارة أسبوع إلى رسم خطي وتفهم بعمق دور المحور الأفقي والعمودي."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نمودار خطی بهترین ابزار برای نشان دادن روند در گذر زمان است؛ مثلا دمای هر روز هفته یا نمره‌های تو در چهار امتحان پشت سر هم. محور افقی معمولا زمان را نشان می‌دهد و محور عمودی مقدار را. وقتی خط بالا می‌رود یعنی رشد و وقتی پایین می‌آید یعنی افت؛ دقیقا مثل نمودار دما در اپلیکیشن هواشناسی.",
     "en": "The line chart is the best tool for showing a trend over time; for example the temperature of each day of a week, or your grades in four exams in a row. The horizontal axis usually shows time and the vertical axis shows the value. When the line goes up it means growth and when it comes down it means a drop; just like the temperature graph in a weather app.",
     "ar": "الرسم الخطي هو أفضل أداة لإظهار الاتجاه عبر الزمن؛ مثل درجة حرارة كل يوم من الأسبوع أو درجاتك في أربعة امتحانات متتالية. المحور الأفقي يعرض الزمن عادة والمحور العمودي يعرض القيمة. صعود الخط يعني نموا وهبوطه يعني انخفاضا، تماما مثل رسم الحرارة في تطبيق الطقس."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\ndays = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri']\ntemp = [12, 14, 13, 17, 19, 18, 16]\nplt.plot(days, temp)\nplt.show()",
    "out": null
   },
   {
    "t": "p",
    "x": {
     "fa": "دو فهرست days و temp مثل دو ستون یک جدول کنار هم می‌نشینند: نقطه‌ی اول یعنی شنبه ۱۲ درجه، نقطه‌ی دوم یعنی یکشنبه ۱۴ درجه و همین‌طور تا آخر. Matplotlib این نقطه‌ها را با پاره‌خط به هم می‌چسباند تا چشم تو روند را ببیند. تنها شرط مهم این است که طول دو فهرست برابر باشد؛ برای هر روز دقیقا یک دما.",
     "en": "The two lists days and temp sit side by side like two columns of a table: the first point means Saturday 12 degrees, the second point means Sunday 14 degrees, and so on. Matplotlib connects these points with short line segments so your eye can see the trend. The only important rule is that the two lists must have equal length; exactly one temperature for each day.",
     "ar": "تقف القائمتان days و temp جنبا إلى جنب مثل عمودين في جدول: النقطة الأولى تعني السبت 12 درجة والثانية الأحد 14 درجة وهكذا. يربط Matplotlib هذه النقاط بقطع خط قصيرة لترى عيناك الاتجاه. القاعدة المهمة الوحيدة أن تتساوى القائمتان في الطول، درجة واحدة بالضبط لكل يوم."
    }
   },
   {
    "t": "code",
    "code": "days = ['Sat', 'Sun', 'Mon']\ntemp = [12, 14, 13]\nfor d, t in zip(days, temp):\n    print(d, t)",
    "out": "Sat 12\nSun 14\nMon 13"
   },
   {
    "t": "p",
    "x": {
     "fa": "تابع zip دو فهرست را مثل زیپ یک کت به هم می‌گیرد و هر بار یک جفت می‌دهد: یک روز و یک دما. وقتی داده‌هایت را این‌طور جفت‌جفت ببینی، دقیقا می‌فهمی Matplotlib کدام نقاط را روی صفحه می‌کارد. این ترفند برای بررسی داده قبل از رسم هم بسیار کاربرد دارد.",
     "en": "The zip function holds two lists together like the zipper of a jacket and hands you one pair at a time: one day and one temperature. When you look at your data in such pairs, you understand exactly which points Matplotlib places on the screen. This trick is also very useful for checking data before drawing it.",
     "ar": "تأخذ دالة zip القائمتين معا مثل سحرة السترة وتعطيك زوجا في كل مرة: يوم ودرجة. عندما تنظر إلى بياناتك على شكل أزواج تفهم بالضبط أي النقاط يضعها Matplotlib على الشاشة. وهذه الحيلة مفيدة أيضا لفحص البيانات قبل رسمها."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "با marker='o' هر نقطه را روی خط به یک دایره کوچک تبدیل کن: plt.plot(days, temp, marker='o') تا جای دقیق هر داده دیده شود.",
     "en": "Add marker='o' like plt.plot(days, temp, marker='o') to turn every point on the line into a small circle, so the exact place of each value is visible.",
     "ar": "أضف marker='o' هكذا plt.plot(days, temp, marker='o') لتحويل كل نقطة إلى دائرة صغيرة بحيث يظهر مكان كل قيمة بالضبط."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "نمره‌های تو در چهار امتحان ریاضی این‌هاست: ۱۶، ۱۸، ۱۵ و ۱۹. آن‌ها را با نمودار خطی و دایره روی هر نقطه رسم کن و در پایان بیشترین نمره را چاپ کن.",
    "en": "Your grades in four math exams are 16, 18, 15 and 19. Draw them as a line chart with a circle on each point and print the highest grade at the end.",
    "ar": "درجاتك في أربعة امتحانات رياضيات هي 16 و18 و15 و19. ارسمها رسما خطيا مع دائرة على كل نقطة واطبع أعلى درجة في النهاية."
   },
   "hint": {
    "fa": "دو فهرست exams=[1, 2, 3, 4] و grades=[16, 18, 15, 19] بساز، با marker='o' رسم کن و در آخر print(max(grades)) بنویس.",
    "en": "Make two lists exams=[1, 2, 3, 4] and grades=[16, 18, 15, 19], draw with marker='o', and finish with print(max(grades)).",
    "ar": "أنشئ قائمتين exams=[1, 2, 3, 4] و grades=[16, 18, 15, 19] وارسم بـ marker='o' واختم بـ print(max(grades))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# نمره‌های چهار امتحان من\nexams = [1, 2, 3, 4]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nexams = [1, 2, 3, 4]\ngrades = [16, 18, 15, 19]\nplt.plot(exams, grades, marker='o')\nplt.show()\nprint(max(grades))",
   "expected": "19"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای دیدن روند دمای هفت روز هفته کدام نمودار مناسب‌تر است؟",
     "en": "Which chart suits the trend of seven daily temperatures?",
     "ar": "أي رسم أنسب لإظهار اتجاه حرارة سبعة أيام؟"
    },
    "options": [
     {
      "fa": "نمودار دایره‌ای",
      "en": "The pie chart",
      "ar": "الرسم الدائري"
     },
     {
      "fa": "هیستوگرام",
      "en": "The histogram",
      "ar": "المدرج التكراري"
     },
     {
      "fa": "نمودار خطی",
      "en": "The line chart",
      "ar": "الرسم الخطي"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اگر فهرست x سه عضو و فهرست y چهار عضو داشته باشد چه می‌شود؟",
     "en": "What happens if list x has 3 items and list y has 4?",
     "ar": "ماذا يحدث إذا كانت القائمة x فيها 3 عناصر و y فيها 4؟"
    },
    "options": [
     {
      "fa": "پایتون خطا می‌دهد",
      "en": "Python raises an error",
      "ar": "يثير بايثون خطأ"
     },
     {
      "fa": "نقطه‌ی اضافی رسم می‌شود",
      "en": "The extra point is drawn",
      "ar": "تُرسم النقطة الزائدة"
     },
     {
      "fa": "نمودار خودکار میله‌ای می‌شود",
      "en": "It automatically becomes a bar chart",
      "ar": "يصبح تلقائيا رسما عموديا"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام تابع نقاط را با خط به هم وصل می‌کند؟",
     "en": "Which function connects points with a line?",
     "ar": "أي دالة تربط النقاط بخط؟"
    },
    "options": [
     {
      "fa": "plt.scatter",
      "en": "plt.scatter",
      "ar": "plt.scatter"
     },
     {
      "fa": "plt.plot",
      "en": "plt.plot",
      "ar": "plt.plot"
     },
     {
      "fa": "plt.hist",
      "en": "plt.hist",
      "ar": "plt.hist"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "days = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri']\ntemp = [12, 14, 13, 17, 19, 18]\nplt.plot(days, temp)",
    "why": {
     "fa": "هفت روز در برابر شش دما گذاشته‌ای؛ طول دو فهرست باید برابر باشد وگرنه خطای ValueError می‌گیری.",
     "en": "You put seven days against six temperatures; the lists must have equal length or you get a ValueError.",
     "ar": "وضعت سبعة أيام مقابل ست درجات؛ يجب أن يتساوى الطول وإلا أخذت خطأ ValueError."
    }
   },
   {
    "bad": "plt.Plot(x, y)",
    "why": {
     "fa": "پایتون به بزرگی و کوچکی حروف حساس است؛ نام درست تابع plot است با حروف کوچک و Plot خطای AttributeError می‌دهد.",
     "en": "Python is case sensitive; the correct name is plot in small letters, and Plot raises an AttributeError.",
     "ar": "بايثون حساس لحالة الحروف؛ الاسم الصحيح plot بحروف صغيرة و Plot يثير خطأ AttributeError."
    }
   }
  ]
 },
 {
  "id": "mpl-03-labels-legend",
  "library": "matplotlib",
  "level": "beginner",
  "order": 3,
  "minutes": 12,
  "tags": [
   "labels",
   "legend"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "عنوان، برچسب محورها، legend و grid",
   "en": "Title, Labels, Legend and Grid",
   "ar": "العنوان وتسميات المحاور والمفتاح والشبكة"
  },
  "goal": {
   "fa": "نمودار خام را با عنوان، برچسب محورها، راهنما و شبکه به یک نمودار کامل و خوانا تبدیل می‌کنی.",
   "en": "You turn a bare chart into a complete readable one with a title, axis labels, a legend and a grid.",
   "ar": "تحوّل الرسم الخام إلى رسم كامل مقروء بعنوان وتسميات محاور ومفتاح وشبكة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نموداری که عنوان و برچسب ندارد مثل نامه‌ای است که روی پاکتش آدرس ننوشته‌ای؛ گیرنده نمی‌داند این خط و این عددها مال چه چیزی است. در Matplotlib چهار ابزار ساده داریم: plt.title برای عنوان بالای نمودار، plt.xlabel و plt.ylabel برای نام دو محور و plt.grid(True) برای کشیدن شبکه‌ی پس‌زمینه. کلمه legend هم یعنی راهنما؛ کادری که رنگ هر خط را با نامش توضیح می‌دهد.",
     "en": "A chart without a title and labels is like a letter whose envelope has no address; the reader does not know what this line and these numbers belong to. In Matplotlib we have four simple tools: plt.title for the heading above the chart, plt.xlabel and plt.ylabel for naming the two axes, and plt.grid(True) for drawing a background grid. The word legend means the guide box that explains the color of each line with its name.",
     "ar": "الرسم بدون عنوان وتسميات مثل رسالة ظرفها بلا عنوان؛ فلا يعرف القارئ لهذا الخط وهذه الأرقام أي شيء تعود. في Matplotlib لدينا أربع أدوات بسيطة: plt.title للعنوان أعلى الرسم، و plt.xlabel و plt.ylabel لتسمية المحورين، و plt.grid(True) لرسم شبكة في الخلفية. وكلمة legend تعني صندوق الدليل الذي يوضح لون كل خط باسمه."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\ndays = [1, 2, 3, 4, 5]\ntea = [3, 4, 2, 5, 4]\ncoffee = [2, 2, 3, 2, 3]\nplt.plot(days, tea, label='Tea')\nplt.plot(days, coffee, label='Coffee')\nplt.title('Drinks per Day')\nplt.xlabel('Day')\nplt.ylabel('Cups')\nplt.legend()\nplt.grid(True)\nplt.show()",
    "out": null
   },
   {
    "t": "p",
    "x": {
     "fa": "در plt.plot پارامتر label فقط یک اسم است؛ وقتی بعدا plt.legend() را صدا بزنی، Matplotlib همین اسم‌ها را کنار رنگ خط‌ها در یک کادر جمع می‌کند. plt.grid(True) هم خط‌های کمکی پس‌زمینه را روشن می‌کند تا تو مقدار هر نقطه را راحت بخوانی. ترتیب این دستورها اهمیتی ندارد، فقط باید همه قبل از plt.show() نوشته شوند.",
     "en": "In plt.plot the label parameter is just a name; when you later call plt.legend(), Matplotlib gathers these names next to the line colors inside one box. plt.grid(True) also turns on the background helper lines so reading the value of each point becomes easy. The order of these commands does not matter, they only have to come before plt.show().",
     "ar": "في plt.plot المعامل label مجرد اسم؛ عندما تستدعي plt.legend() لاحقا يجمع Matplotlib هذه الأسماء بجانب ألوان الخطوط في صندوق واحد. و plt.grid(True) يشغّل خطوط الخلفية المساعدة فيسهل قراءة قيمة كل نقطة. لا يهم ترتيب هذه الأوامر، فقط يجب أن تُكتب كلها قبل plt.show()."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر legend() را صدا بزنی ولی هیچ label= به plot نداده باشی، Matplotlib با یک هشدار کادر خالی نشان می‌دهد؛ پس یادت باشد label را داخل خود plot بنویسی.",
     "en": "If you call legend() without giving any label= to plot, Matplotlib shows an empty box with a warning; remember to write label inside the plot call itself.",
     "ar": "إذا استدعيت legend() دون إعطاء label= لأي plot فسيعرض Matplotlib صندوقا فارغا مع تحذير؛ تذكر أن تكتب label داخل استدعاء plot نفسه."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "نمودار دمای هفته را کامل کن: عنوان Week Temperature، برچسب‌های Day و Degrees، یک راهنما با نام Temp و شبکه‌ی پس‌زمینه. در پایان تعداد روزها را چاپ کن.",
    "en": "Complete the week temperature chart: the title Week Temperature, the labels Day and Degrees, a legend named Temp, and a background grid. Print the number of days at the end.",
    "ar": "أكمل رسم حرارة الأسبوع: العنوان Week Temperature والتسميتان Day و Degrees ودليل باسم Temp وشبكة خلفية. واطبع عدد الأيام في النهاية."
   },
   "hint": {
    "fa": "از plt.title و plt.xlabel و plt.ylabel استفاده کن، به plot هم label='Temp' بده، بعد plt.legend() و plt.grid(True) را صدا بزن.",
    "en": "Use plt.title, plt.xlabel and plt.ylabel, give the plot label='Temp', then call plt.legend() and plt.grid(True).",
    "ar": "استخدم plt.title و plt.xlabel و plt.ylabel وأعطِ الرسم label='Temp' ثم استدعِ plt.legend() و plt.grid(True)."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\ndays = [1, 2, 3, 4, 5, 6, 7]\ntemp = [12, 14, 13, 17, 19, 18, 16]\n# عنوان و برچسب محورها را اضافه کن\nplt.plot(days, temp, label='Temp')",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\ndays = [1, 2, 3, 4, 5, 6, 7]\ntemp = [12, 14, 13, 17, 19, 18, 16]\nplt.plot(days, temp, label='Temp')\nplt.title('Week Temperature')\nplt.xlabel('Day')\nplt.ylabel('Degrees')\nplt.legend()\nplt.grid(True)\nplt.show()\nprint(len(days))",
   "expected": "7"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام دستور کادر راهنما را روی نمودار نشان می‌دهد؟",
     "en": "Which command shows the legend box on the chart?",
     "ar": "أي أمر يعرض صندوق الدليل على الرسم؟"
    },
    "options": [
     {
      "fa": "plt.legend()",
      "en": "plt.legend()",
      "ar": "plt.legend()"
     },
     {
      "fa": "plt.grid(True)",
      "en": "plt.grid(True)",
      "ar": "plt.grid(True)"
     },
     {
      "fa": "plt.show()",
      "en": "plt.show()",
      "ar": "plt.show()"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "plt.ylabel('Cups') چه می‌کند؟",
     "en": "What does plt.ylabel('Cups') do?",
     "ar": "ماذا تفعل plt.ylabel('Cups')؟"
    },
    "options": [
     {
      "fa": "عنوان بالای نمودار را می‌گذارد",
      "en": "It sets the title above the chart",
      "ar": "تضع العنوان أعلى الرسم"
     },
     {
      "fa": "رنگ خط را عوض می‌کند",
      "en": "It changes the line color",
      "ar": "تغير لون الخط"
     },
     {
      "fa": "نام محور عمودی را می‌نویسد",
      "en": "It names the vertical axis",
      "ar": "تكتب اسم المحور العمودي"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "plt.grid(True) چه می‌کند؟",
     "en": "What does plt.grid(True) do?",
     "ar": "ماذا تفعل plt.grid(True)؟"
    },
    "options": [
     {
      "fa": "یک نمودار میله‌ای می‌کشد",
      "en": "It draws a bar chart",
      "ar": "ترسم رسما عموديا"
     },
     {
      "fa": "شبکه‌ی پس‌زمینه را روشن می‌کند",
      "en": "It turns on the background grid",
      "ar": "تشغّل شبكة الخلفية"
     },
     {
      "fa": "نمودار را در فایل ذخیره می‌کند",
      "en": "It saves the chart to a file",
      "ar": "تحفظ الرسم في ملف"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "plt.title = 'My Chart'",
    "why": {
     "fa": "اینجا تابع را صدا نزده‌ای بلکه آن را با یک رشته جایگزین کرده‌ای؛ نسخه‌ی درست با پرانتز است: plt.title('My Chart').",
     "en": "Here you did not call the function, you replaced it with a string; the correct version uses parentheses: plt.title('My Chart').",
     "ar": "هنا لم تستدعِ الدالة بل استبدلتها بنص؛ والنسخة الصحيحة تستخدم الأقواس: plt.title('My Chart')."
    }
   },
   {
    "bad": "plt.plot(days, temp)\nplt.legend()",
    "why": {
     "fa": "legend فقط اسم‌هایی را نشان می‌دهد که با label= به plot داده باشی؛ بدون label کادر خالی با هشدار می‌گیری.",
     "en": "The legend only shows names you gave to plot with label=; without a label you get an empty box and a warning.",
     "ar": "يظهر الدليل فقط الأسماء التي أعطيتها لـ plot بـ label=؛ وبدون label تحصل على صندوق فارغ وتحذير."
    }
   }
  ]
 },
 {
  "id": "mpl-04-bar-chart",
  "library": "matplotlib",
  "level": "beginner",
  "order": 4,
  "minutes": 10,
  "tags": [
   "bar",
   "compare"
  ],
  "points": 10,
  "animation": "bar-chart",
  "title": {
   "fa": "نمودار میله‌ای",
   "en": "The Bar Chart",
   "ar": "الرسم البياني العمودي"
  },
  "goal": {
   "fa": "برای مقایسه‌ی چیزهای جدا از هم مثل فروش ماه‌ها نمودار میله‌ای می‌کشی و می‌فهمی کجا میله بهتر از خط است.",
   "en": "You draw bar charts to compare separate things like monthly sales and understand where bars beat lines.",
   "ar": "ترسم رسما عموديا لمقارنة أشياء منفصلة مثل مبيعات الشهور وتفهم أين تتفوق الأعمدة على الخط."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی چند چیز جدا از هم را مقایسه می‌کنی، مثلا فروش سه ماه یا گل‌های بازیکن‌ها، نمودار میله‌ای بهترین انتخاب است. هر میله نماینده‌ی یک دسته است و ارتفاعش مقدار آن دسته؛ چشم ما ارتفاع‌ها را بسیار سریع مقایسه می‌کند. نمودار خطی برای روند زمانی خوب است اما میله‌ای برای مسابقه‌ی رقبا ساخته شده.",
     "en": "When you compare separate things, like the sales of three months or the goals of players, the bar chart is the best choice. Each bar stands for one category and its height is the value of that category; our eyes compare heights very fast. The line chart is good for trends over time, but the bar chart is built for a race between rivals.",
     "ar": "عندما تقارن أشياء منفصلة، مثل مبيعات ثلاثة شهور أو أهداف اللاعبين، فالرسم العمودي هو الخيار الأفضل. كل عمود يمثل فئة وارتفاعه قيمتها؛ وعينانا تقارن الارتفاعات بسرعة كبيرة. الرسم الخطي جيد للاتجاه الزمني لكن العمودي صُنع لتسابق المنافسين."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nmonths = ['Jan', 'Feb', 'Mar']\nsales = [120, 95, 140]\nplt.bar(months, sales, color='orange')\nplt.title('Monthly Sales')\nplt.show()",
    "out": null
   },
   {
    "t": "p",
    "x": {
     "fa": "در plt.bar ورودی اول نام دسته‌هاست و ورودی دوم ارتفاع هر میله؛ در این نمودار ماه اول ۱۲۰ فروش، ماه دوم ۹۵ و ماه سوم ۱۴۰ فروش دارد. با پارامتر color رنگ میله‌ها را انتخاب می‌کنی. هر جا عددی بزرگ‌تر باشد میله‌اش بلندتر است، پس تو برنده‌ی مقایسه را در یک نگاه می‌بینی.",
     "en": "In plt.bar the first input is the category names and the second input is the height of each bar; in this chart the first month has 120 sales, the second 95 and the third 140. The color parameter lets you choose the color of the bars. Wherever a number is bigger its bar is taller, so you see the winner of the comparison at one glance.",
     "ar": "في plt.bar المدخل الأول أسماء الفئات والمدخل الثاني ارتفاع كل عمود؛ في هذا الرسم الشهر الأول له 120 مبيعا والثاني 95 والثالث 140. وبمعامل color تختار لون الأعمدة. أينما كان العدد أكبر كان عموده أعلى، فترى فائز المقارنة بنظرة واحدة."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر اسم دسته‌ها طولانی است، نمودار افقی بهتر است: plt.barh(months, sales) میله‌ها را به پهلو می‌خواباند تا اسم‌ها خوانا بمانند.",
     "en": "When category names are long, a horizontal chart is better: plt.barh(months, sales) lays the bars on their side so the names stay readable.",
     "ar": "عندما تكون أسماء الفئات طويلة فالرسم الأفقي أفضل: plt.barh(months, sales) يمدد الأعمدة جانبا لتبقى الأسماء مقروءة."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "گل‌های چهار بازیکن این‌هاست: علی ۸، سارا ۱۱، مکس ۵ و آنا ۹. با نمودار میله‌ای رسم کن و در پایان مجموع گل‌ها را چاپ کن.",
    "en": "The goals of four players are Ali 8, Sara 11, Max 5 and Ana 9. Draw them as a bar chart and print the total number of goals at the end.",
    "ar": "أهداف أربعة لاعبين هي علي 8 وسارة 11 وماكس 5 وآنا 9. ارسمها رسما عموديا واطبع مجموع الأهداف في النهاية."
   },
   "hint": {
    "fa": "فهرست players=['Ali', 'Sara', 'Max', 'Ana'] و goals=[8, 11, 5, 9] بساز، plt.bar بزن و آخرش print(sum(goals)).",
    "en": "Make the lists players=['Ali', 'Sara', 'Max', 'Ana'] and goals=[8, 11, 5, 9], call plt.bar, and finish with print(sum(goals)).",
    "ar": "أنشئ القائمتين players=['Ali', 'Sara', 'Max', 'Ana'] و goals=[8, 11, 5, 9] واستدعِ plt.bar واختم بـ print(sum(goals))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# گل‌های چهار بازیکن\nplayers = ['Ali', 'Sara', 'Max', 'Ana']",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nplayers = ['Ali', 'Sara', 'Max', 'Ana']\ngoals = [8, 11, 5, 9]\nplt.bar(players, goals, color='green')\nplt.title('Goals per Player')\nplt.show()\nprint(sum(goals))",
   "expected": "33"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای مقایسه‌ی فروش چند ماه کدام تابع مناسب است؟",
     "en": "Which function fits comparing the sales of several months?",
     "ar": "أي دالة تناسب مقارنة مبيعات عدة شهور؟"
    },
    "options": [
     {
      "fa": "plt.plot",
      "en": "plt.plot",
      "ar": "plt.plot"
     },
     {
      "fa": "plt.bar",
      "en": "plt.bar",
      "ar": "plt.bar"
     },
     {
      "fa": "plt.hist",
      "en": "plt.hist",
      "ar": "plt.hist"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در plt.bar(months, sales) ارتفاع هر میله از کجا می‌آید؟",
     "en": "In plt.bar(months, sales) where does the height of each bar come from?",
     "ar": "في plt.bar(months, sales) من أين يأتي ارتفاع كل عمود؟"
    },
    "options": [
     {
      "fa": "از عددهای فهرست sales",
      "en": "From the numbers of the sales list",
      "ar": "من أرقام قائمة sales"
     },
     {
      "fa": "از نام ماه‌ها",
      "en": "From the month names",
      "ar": "من أسماء الشهور"
     },
     {
      "fa": "از رنگ میله‌ها",
      "en": "From the bar colors",
      "ar": "من ألوان الأعمدة"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام تابع میله‌ها را افقی می‌کشد؟",
     "en": "Which function draws the bars horizontally?",
     "ar": "أي دالة ترسم الأعمدة أفقيا؟"
    },
    "options": [
     {
      "fa": "plt.bar",
      "en": "plt.bar",
      "ar": "plt.bar"
     },
     {
      "fa": "plt.grid",
      "en": "plt.grid",
      "ar": "plt.grid"
     },
     {
      "fa": "plt.barh",
      "en": "plt.barh",
      "ar": "plt.barh"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "plt.bar(months)",
    "why": {
     "fa": "تابع bar به دو ورودی نیاز دارد: نام دسته‌ها و ارتفاع‌ها؛ با یک ورودی پایتون خطای TypeError می‌دهد چون height پیدا نمی‌شود.",
     "en": "The bar function needs two inputs: the category names and the heights; with one input Python raises a TypeError because height is missing.",
     "ar": "تحتاج دالة bar مدخلين: أسماء الفئات والارتفاعات؛ وبمدخل واحد يثير بايثون خطأ TypeError لأن height مفقود."
    }
   },
   {
    "bad": "plt.bar('months', sales)",
    "why": {
     "fa": "نام فهرست را نباید داخل گیومه بگذاری؛ 'months' فقط یک رشته است نه خود فهرست ماه‌ها.",
     "en": "Never put the list name inside quotes; 'months' is just a text string, not the list of months itself.",
     "ar": "لا تضع اسم القائمة داخل علامات تنصيص؛ فـ 'months' مجرد نص وليس قائمة الشهور نفسها."
    }
   }
  ]
 },
 {
  "id": "mpl-05-scatter",
  "library": "matplotlib",
  "level": "beginner",
  "order": 5,
  "minutes": 10,
  "tags": [
   "scatter",
   "points"
  ],
  "points": 10,
  "animation": "scatter-chart",
  "title": {
   "fa": "نمودار پراکنده",
   "en": "The Scatter Plot",
   "ar": "الرسم الانتشاري"
  },
  "goal": {
   "fa": "رابطه‌ی دو کمیت مثل ساعت مطالعه و نمره را با نمودار پراکنده پیدا می‌کنی.",
   "en": "You use a scatter plot to find the relationship between two quantities like study hours and grades.",
   "ar": "تستخدم الرسم الانتشاري لإيجاد العلاقة بين كميتين مثل ساعات الدراسة والدرجات."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نمودار پراکنده برای پیدا کردن رابطه بین دو کمیت ساخته شده؛ هر دانش‌آموز یک نقطه است: ساعت مطالعه‌اش روی محور افقی و نمره‌اش روی محور عمودی. اگر نقاط از پایین چپ به بالا راست بروند، یعنی هرچه تو بیشتر مطالعه کنی نمره‌ی بهتری می‌گیری. برخلاف نمودار خطی این‌جا نقاط به هم وصل نمی‌شوند، چون میان افراد ترتیبی وجود ندارد.",
     "en": "The scatter plot is made for finding the relationship between two quantities; each student is one point, with study hours on the horizontal axis and the grade on the vertical axis. If the points go from bottom left to top right, it means the more you study the better your grade. Unlike the line chart the points are not connected here, because people have no natural order.",
     "ar": "صُنع الرسم الانتشاري لإيجاد العلاقة بين كميتين؛ فكل طالب نقطة، ساعات دراسته على المحور الأفقي ودرجته على العمودي. إذا ذهبت النقاط من أسفل اليسار إلى أعلى اليمين فذلك يعني أنه كلما درست أكثر كانت درجتك أفضل. وعلى عكس الرسم الخطي لا توصل النقاط هنا، لأن بين الأشخاص ترتيبا طبيعيا ليس موجودا."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nhours = [1, 2, 3, 4, 5, 6]\nscore = [10, 12, 14, 15, 17, 19]\nplt.scatter(hours, score, color='purple')\nplt.title('Study Hours vs Score')\nplt.xlabel('Hours')\nplt.ylabel('Score')\nplt.show()",
    "out": null
   },
   {
    "t": "p",
    "x": {
     "fa": "هر نقطه در این نمودار یک نفر است؛ شش نفر یعنی شش نقطه. وقتی نقاط مثل یک پله‌ی مورب به سمت بالا چیده شده‌اند می‌گوییم دو کمیت رابطه‌ی مثبت دارند. اگر نقاط بی‌نظم و پخش باشند، یعنی این دو کمیت رابطه‌ی روشنی با هم ندارند.",
     "en": "Every point in this chart is one person; six people mean six points. When the points are stacked like a slanted staircase going up, we say the two quantities have a positive relationship. If the points are scattered without any pattern, the two quantities have no clear relationship.",
     "ar": "كل نقطة في هذا الرسم شخص واحد؛ فستة أشخاص تعني ست نقاط. عندما تتصف النقاط مثل درج مائل صاعد نقول إن الكميتين لهما علاقة إيجابية. وإذا كانت النقاط مبعثرة بلا نمط فالكميتان لا علاقة واضحة بينهما."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "با s اندازه‌ی نقاط را عوض کن: plt.scatter(x, y, s=100) نقاط را درشت‌تر می‌کند؛ عدد s یعنی مساحت هر نقطه.",
     "en": "Change the point size with s: plt.scatter(x, y, s=100) makes the dots bigger; the number s is the area of each point.",
     "ar": "غيّر حجم النقاط بـ s: هكذا plt.scatter(x, y, s=100) تجعل النقاط أكبر؛ والعدد s يعني مساحة كل نقطة."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "قد شش دوست تو از ۱۵۰ تا ۱۷۵ سانتی‌متر و وزنشان از ۴۵ تا ۶۶ کیلوگرم است. نمودار پراکنده‌شان را رسم کن و در پایان تعداد نقاط را چاپ کن.",
    "en": "The heights of your six friends go from 150 to 175 centimeters and their weights from 45 to 66 kilograms. Draw the scatter plot and print the number of points at the end.",
    "ar": "أطوال أصحابك الستة من 150 إلى 175 سنتيمترا وأوزانهم من 45 إلى 66 كيلوغراما. ارسم الرسم الانتشاري واطبع عدد النقاط في النهاية."
   },
   "hint": {
    "fa": "height=[150, 155, 160, 165, 170, 175] و weight=[45, 50, 52, 58, 60, 66] بساز، با plt.scatter رسم کن و آخرش print(len(height)).",
    "en": "Build height=[150, 155, 160, 165, 170, 175] and weight=[45, 50, 52, 58, 60, 66], draw with plt.scatter, and finish with print(len(height)).",
    "ar": "أنشئ height=[150, 155, 160, 165, 170, 175] و weight=[45, 50, 52, 58, 60, 66] وارسم بـ plt.scatter واختم بـ print(len(height))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# قد و وزن شش دوست من\nheight = [150, 155, 160, 165, 170, 175]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nheight = [150, 155, 160, 165, 170, 175]\nweight = [45, 50, 52, 58, 60, 66]\nplt.scatter(height, weight, color='red')\nplt.title('Height vs Weight')\nplt.xlabel('Height')\nplt.ylabel('Weight')\nplt.show()\nprint(len(height))",
   "expected": "6"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای دیدن رابطه‌ی ساعت مطالعه و نمره‌ی هر دانش‌آموز کدام نمودار درست است؟",
     "en": "Which chart is right for the relationship between study hours and each student grade?",
     "ar": "أي رسم مناسب لعلاقة ساعات الدراسة ودرجة كل طالب؟"
    },
    "options": [
     {
      "fa": "نمودار دایره‌ای",
      "en": "The pie chart",
      "ar": "الرسم الدائري"
     },
     {
      "fa": "هیستوگرام",
      "en": "The histogram",
      "ar": "المدرج التكراري"
     },
     {
      "fa": "نمودار پراکنده",
      "en": "The scatter plot",
      "ar": "الرسم الانتشاري"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "کدام تابع نقاط را با خط وصل می‌کند؟",
     "en": "Which function connects the points with a line?",
     "ar": "أي دالة توصل النقاط بخط؟"
    },
    "options": [
     {
      "fa": "plt.scatter",
      "en": "plt.scatter",
      "ar": "plt.scatter"
     },
     {
      "fa": "plt.plot",
      "en": "plt.plot",
      "ar": "plt.plot"
     },
     {
      "fa": "plt.pie",
      "en": "plt.pie",
      "ar": "plt.pie"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "plt.scatter(x, y) دقیقا چه می‌کشد؟",
     "en": "What does plt.scatter(x, y) exactly draw?",
     "ar": "ماذا يرسم plt.scatter(x, y) بالضبط؟"
    },
    "options": [
     {
      "fa": "برای هر جفت (x, y) یک نقطه‌ی جدا",
      "en": "One separate point for every pair (x, y)",
      "ar": "نقطة منفصلة لكل زوج (x, y)"
     },
     {
      "fa": "میله‌های کنار هم",
      "en": "Bars side by side",
      "ar": "أعمدة جنبا إلى جنب"
     },
     {
      "fa": "قطاع‌های یک دایره",
      "en": "Slices of a circle",
      "ar": "قطاعات دائرة"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "plt.scatter(hours)",
    "why": {
     "fa": "scatter به دو فهرست نیاز دارد؛ y پارامتر اجباری است و با یک ورودی خطای TypeError می‌گیری.",
     "en": "The scatter function needs two lists; y is a required parameter and with one input you get a TypeError.",
     "ar": "تحتاج دالة scatter قائمتين؛ فـ y معامل إلزامي وبمدخل واحد تأخذ خطأ TypeError."
    }
   },
   {
    "bad": "plt.scatter(x, y, color=green)",
    "why": {
     "fa": "نام رنگ یک رشته است و باید داخل گیومه باشد: color='green'؛ بدون گیومه پایتون green را متغیر می‌پندارد و NameError می‌دهد.",
     "en": "A color name is a string and needs quotes: color='green'; without quotes Python thinks green is a variable and raises a NameError.",
     "ar": "اسم اللون نص ويجب تنصيصه: color='green'؛ وبدون تنصيص يظن بايثون أن green متغير فيثير خطأ NameError."
    }
   }
  ]
 },
 {
  "id": "mpl-06-histogram",
  "library": "matplotlib",
  "level": "beginner",
  "order": 6,
  "minutes": 12,
  "tags": [
   "histogram",
   "distribution"
  ],
  "points": 10,
  "animation": "histogram-chart",
  "title": {
   "fa": "هیستوگرام",
   "en": "The Histogram",
   "ar": "المدرج التكراري"
  },
  "goal": {
   "fa": "فرق هیستوگرام با نمودار میله‌ای را می‌فهمی و توزیع نمره‌های یک کلاس را می‌کشی.",
   "en": "You understand how a histogram differs from a bar chart and draw the distribution of class grades.",
   "ar": "تفهم الفرق بين المدرج التكراري والرسم العمودي وترسم توزيع درجات صف."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "هیستوگرام می‌گوید عددهای تو در چه بازه‌هایی جمع شده‌اند؛ مثلا در یک کلاس چند نفر بین ۱۰ تا ۱۲ و چند نفر بین ۱۲ تا ۱۴ نمره گرفته‌اند. به هر بازه bin می‌گوییم، یعنی یک سبد که عددها داخلش می‌افتند و ارتفاع هر ستون تعداد عددهای همان سبد است. با این نمودار شکل توزیع را می‌بینی: نمره‌ها بیشتر وسط جمع شده‌اند یا دو دسته‌ی دور از هم‌اند؟",
     "en": "A histogram tells you in which ranges your numbers have gathered; for example how many students in a class scored between 10 and 12 and how many between 12 and 14. Each range is called a bin, a basket into which the numbers fall, and the height of each bar is the count of numbers in that basket. With this chart you see the shape of the distribution: are the scores gathered in the middle or split into two far groups?",
     "ar": "يقول لك المدرج التكراري في أي مداجم تكتل أرقامك؛ مثل كم طالبا في صف نال درجة بين 10 و12 وكم طالبا بين 12 و14. وكل مدى يسمى bin أي سلة تقع فيها الأرقام، وارتفاع كل عمود هو عدد الأرقام في تلك السلة. وبهذا الرسم ترى شكل التوزيع: هل الدرجات تكتلت في الوسط أم انقسمت إلى مجموعتين بعيدتين؟"
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nscores = [11, 12, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 20]\nplt.hist(scores, bins=5)\nplt.title('Score Distribution')\nplt.xlabel('Score')\nplt.ylabel('Students')\nplt.show()",
    "out": null
   },
   {
    "t": "p",
    "x": {
     "fa": "اینجا مهم‌ترین فرق هیستوگرام با نمودار میله‌ای خودش را نشان می‌دهد: در bar خودت ارتفاع‌ها را از قبل داری، اما در hist فقط فهرست خام عددها را می‌دهی و Matplotlib خودش می‌شمارد چند عدد در هر بازه افتاده. پارامتر bins تعداد سبدها را تعیین می‌کند؛ bins=5 یعنی کل نمره‌ها را به پنج بازه‌ی مساوی تقسیم کن.",
     "en": "Here the key difference between a histogram and a bar chart shows itself: in bar you already have the heights, but in hist you only give the raw list of numbers and Matplotlib counts by itself how many numbers fell in each range. The bins parameter sets the number of baskets; bins=5 means divide all the scores into five equal ranges.",
     "ar": "هنا يظهر أهم فرق بين المدرج التكراري والرسم العمودي: في bar أنت تملك الارتفاعات سلفا، لكن في hist تعطي القائمة الخام للأرقام فقط ويعقد Matplotlib بنفسه كم عددا وقع في كل مدى. ومعامل bins يحدد عدد السلال؛ و bins=5 يعني تقسيم كل الدرجات إلى خمسة مداجم متساوية."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر ستون‌ها خیلی کم یا خیلی زیادند، bins را عوض کن؛ عدد کم برای bins تصویری ساده می‌دهد و عدد زیاد جزئیات بیشتر.",
     "en": "If the bars look too coarse or too noisy, change bins; a small bins number gives a simple picture and a large one gives more detail.",
     "ar": "إذا بدت الأعمدة خشنة أو مشوشة فغيّر bins؛ فالعدد الصغير يعطي صورة مبسطة والعدد الكبير تفاصيل أكثر."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "سن‌های اعضای یک کلاش زبان این‌هاست: ۱۳، ۱۵، ۱۵، ۱۶، ۱۸، ۱۸، ۱۸، ۲۰، ۲۱ و ۲۲. هیستوگرامش را با bins=4 رسم کن و در پایان تعداد اعضا را چاپ کن.",
    "en": "The ages of a language class are 13, 15, 15, 16, 18, 18, 18, 20, 21 and 22. Draw their histogram with bins=4 and print the number of members at the end.",
    "ar": "أعمار أعضاء فصل لغة هي 13 و15 و15 و16 و18 و18 و18 و20 و21 و22. ارسم مدرجها التكراري بـ bins=4 واطبع عدد الأعضاء في النهاية."
   },
   "hint": {
    "fa": "plt.hist(ages, bins=4) را با عنوان و برچسب محورها بزن و در آخر print(len(ages)) بنویس.",
    "en": "Call plt.hist(ages, bins=4) with a title and axis labels, and finish with print(len(ages)).",
    "ar": "استدعِ plt.hist(ages, bins=4) مع عنوان وتسميات محاور واختم بـ print(len(ages))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# سن‌های اعضای کلاش زبان\nages = [13, 15, 15, 16, 18, 18, 18, 20, 21, 22]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nages = [13, 15, 15, 16, 18, 18, 18, 20, 21, 22]\nplt.hist(ages, bins=4)\nplt.title('Age Distribution')\nplt.xlabel('Age')\nplt.ylabel('People')\nplt.show()\nprint(len(ages))",
   "expected": "10"
  },
  "quiz": [
   {
    "q": {
     "fa": "هیستوگرام دقیقا چه چیزی را نشان می‌دهد؟",
     "en": "What does a histogram exactly show?",
     "ar": "ماذا يظهر المدرج التكراري بالضبط؟"
    },
    "options": [
     {
      "fa": "تعداد عددها در هر بازه",
      "en": "The count of numbers in each range",
      "ar": "عدد الأرقام في كل مدى"
     },
     {
      "fa": "نام دسته‌های خرید",
      "en": "The names of shopping categories",
      "ar": "أسماء فئات التسوق"
     },
     {
      "fa": "درصد سهم هر بخش از کل",
      "en": "The percentage share of each part",
      "ar": "نسبة كل جزء من الكل"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام تابع خودش عددها را در بازه‌ها می‌شمارد؟",
     "en": "Which function counts the numbers into ranges by itself?",
     "ar": "أي دالة تعقد الأرقام في المداجم بنفسها؟"
    },
    "options": [
     {
      "fa": "plt.bar",
      "en": "plt.bar",
      "ar": "plt.bar"
     },
     {
      "fa": "plt.hist",
      "en": "plt.hist",
      "ar": "plt.hist"
     },
     {
      "fa": "plt.scatter",
      "en": "plt.scatter",
      "ar": "plt.scatter"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در plt.hist(scores, bins=8) معنی bins=8 چیست؟",
     "en": "In plt.hist(scores, bins=8) what does bins=8 mean?",
     "ar": "في plt.hist(scores, bins=8) ماذا تعني bins=8؟"
    },
    "options": [
     {
      "fa": "هشت رنگ مختلف",
      "en": "Eight different colors",
      "ar": "ثمانية ألوان مختلفة"
     },
     {
      "fa": "هشت نقطه روی نمودار",
      "en": "Eight points on the chart",
      "ar": "ثماني نقاط على الرسم"
     },
     {
      "fa": "هشت بازه‌ی مساوی",
      "en": "Eight equal ranges",
      "ar": "ثمانية مداجم متساوية"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "plt.hist(['red', 'blue', 'green'])",
    "why": {
     "fa": "هیستوگرام فقط با عدد کار می‌کند؛ برای داده‌ی متنی اول باید بشماری و بعد با bar رسم کنی.",
     "en": "A histogram only works with numbers; for text data you must count first and then draw with bar.",
     "ar": "يعمل المدرج التكراري بالأرقام فقط؛ فمع البيانات النصية يجب العد أولا ثم الرسم بـ bar."
    }
   },
   {
    "bad": "plt.bar(scores, bins=5)",
    "why": {
     "fa": "پارامتر bins مال هیستوگرام است؛ تابع bar آن را نمی‌شناسد و خطای TypeError می‌گیری.",
     "en": "The bins parameter belongs to the histogram; the bar function does not know it and you get a TypeError.",
     "ar": "معامل bins يخص المدرج التكراري؛ فدالة bar لا تعرفه وتأخذ خطأ TypeError."
    }
   }
  ]
 },
 {
  "id": "mpl-07-pie-chart",
  "library": "matplotlib",
  "level": "beginner",
  "order": 7,
  "minutes": 10,
  "tags": [
   "pie",
   "percent"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "نمودار دایره‌ای",
   "en": "The Pie Chart",
   "ar": "الرسم الدائري"
  },
  "goal": {
   "fa": "سهم هر بخش از یک کل را با نمودار دایره‌ای نشان می‌دهی؛ مثل تقسیم ۲۴ ساعت شبانه‌روز.",
   "en": "You show the share of each part of a whole with a pie chart, like dividing the 24 hours of a day.",
   "ar": "تعرض حصة كل جزء من الكل برسم دائري، مثل تقسيم ساعات اليوم الأربع والعشرين."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نمودار دایره‌ای برای وقتی است که چند بخش با هم یک کل می‌سازند؛ مثل این‌که تو ۲۴ ساعت روزت را چطور تقسیم می‌کنی: خواب، درس، بازی و بقیه‌ی کارها. دایره مثل یک پیتزای کامل است و هر برش سهم خودش را نشان می‌دهد و مجموع برش‌ها همیشه تمام دایره است. مهم نیست جمع عددهای ورودی چند باشد؛ Matplotlib خودش نسبت هر بخش را حساب می‌کند.",
     "en": "The pie chart is for the moments when several parts together make one whole; like how you divide the 24 hours of your day among sleep, study, play and other things. The circle is like one complete pizza and each slice shows its own share, and the slices always add up to the full circle. It does not matter how large the sum of the inputs is; Matplotlib computes the share of each part by itself.",
     "ar": "الرسم الدائري للوقت الذي تكون فيه عدة أجزاء معا كلا واحدا؛ مثل كيف تقسم ساعات يومك الأربع والعشرين بين النوم والدراسة واللعب وبقية الأمور. الدائرة مثل بيتزا كاملة وكل قطعة تظهر حصتها، ومجموع القطع يظل الدائرة كاملة. ولا يهم كم مجموع الأرقام المدخلة؛ فـ Matplotlib يحسب نسبة كل جزء بنفسه."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nactivities = ['Sleep', 'Study', 'Play', 'Other']\nhours = [8, 6, 4, 6]\nplt.pie(hours, labels=activities, autopct='%d%%', startangle=90)\nplt.title('My Day in 24 Hours')\nplt.show()",
    "out": null
   },
   {
    "t": "p",
    "x": {
     "fa": "پارامتر labels اسم هر برش را کنارش می‌نویسد و autopct درصد هر برش را روی خودش چاپ می‌کند؛ این اسم کوتاه عبارت automatic percentage یعنی درصد خودکار است. startangle=90 هم می‌گوید برش اول از بالای دایره شروع شود تا نمودار همیشه با یک چینش آشنا کشیده شود. یک نکته‌ی مهم: ورودی اول باید فهرست عددها باشد نه اسم‌ها.",
     "en": "The labels parameter writes the name of each slice next to it and autopct prints the percentage of each slice on itself; this short name stands for automatic percentage. startangle=90 says the first slice should start from the top of the circle so the chart is always drawn with a familiar layout. One important note: the first input must be the list of numbers, not the names.",
     "ar": "يكتب معامل labels اسم كل قطعة بجانبها ويطبع autopct نسبة كل قطعة عليها؛ وهذا الاسم المختصر يعني النسبة التلقائية. و startangle=90 يقول إن القطعة الأولى تبدأ من أعلى الدائرة ليُرسم الرسم دائما بتوزيع مألوف. وملاحظة مهمة: المدخل الأول يجب أن يكون قائمة الأرقام لا الأسماء."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "وقتی دسته‌ها زیاد می‌شوند، مثلا بیش از شش برش، دایره‌ای شلوغ و ناخوانا می‌شود؛ آن موقع bar یا barh را انتخاب کن.",
     "en": "With many categories, say more than six slices, a pie gets crowded and unreadable; choose a bar or barh instead.",
     "ar": "مع كثرة الفئات، أي أكثر من ستة قطع، يصبح الدائري مزدحما غير مقروء؛ فاخر bar أو barh."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "در سبد میوه‌های خانه ۴ سیب، ۳ پرتقال و ۳ موز داری. نمودار دایره‌ای بساز و در پایان جمع میوه‌ها را چاپ کن.",
    "en": "In the fruit basket at home you have 4 apples, 3 oranges and 3 bananas. Draw a pie chart and print the total number of fruits at the end.",
    "ar": "في سلة فواكه البيت لديك 4 تفاحات و3 برتقالات و3 موزات. ارسم رسما دائريا واطبع مجموع الفواكه في النهاية."
   },
   "hint": {
    "fa": "fruits=['Apple', 'Orange', 'Banana'] و counts=[4, 3, 3] بساز؛ plt.pie(counts, labels=fruits) بزن و آخرش print(sum(counts)).",
    "en": "Build fruits=['Apple', 'Orange', 'Banana'] and counts=[4, 3, 3]; call plt.pie(counts, labels=fruits) and finish with print(sum(counts)).",
    "ar": "أنشئ fruits=['Apple', 'Orange', 'Banana'] و counts=[4, 3, 3] واستدعِ plt.pie(counts, labels=fruits) واختم بـ print(sum(counts))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# سبد میوه‌های خانه\nfruits = ['Apple', 'Orange', 'Banana']",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nfruits = ['Apple', 'Orange', 'Banana']\ncounts = [4, 3, 3]\nplt.pie(counts, labels=fruits, autopct='%d%%')\nplt.title('Fruit Basket')\nplt.show()\nprint(sum(counts))",
   "expected": "10"
  },
  "quiz": [
   {
    "q": {
     "fa": "نمودار دایره‌ای بهترین ابزار برای کدام کار است؟",
     "en": "The pie chart is the best tool for which job?",
     "ar": "الرسم الدائري أفضل أداة لأي عمل؟"
    },
    "options": [
     {
      "fa": "نشان دادن روند زمانی",
      "en": "Showing a trend over time",
      "ar": "إظهار الاتجاه عبر الزمن"
     },
     {
      "fa": "نشان دادن سهم هر بخش از کل",
      "en": "Showing the share of each part of a whole",
      "ar": "إظهار حصة كل جزء من الكل"
     },
     {
      "fa": "پیدا کردن رابطه‌ی دو کمیت",
      "en": "Finding the relationship of two quantities",
      "ar": "إيجاد العلاقة بين كميتين"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "کدام پارامتر درصد هر برش را روی خودش می‌نویسد؟",
     "en": "Which parameter writes the percentage of each slice on it?",
     "ar": "أي معامل يكتب نسبة كل قطعة عليها؟"
    },
    "options": [
     {
      "fa": "labels",
      "en": "labels",
      "ar": "labels"
     },
     {
      "fa": "autopct",
      "en": "autopct",
      "ar": "autopct"
     },
     {
      "fa": "color",
      "en": "color",
      "ar": "color"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "plt.pie([4, 3, 3]) چند برش می‌کشد؟",
     "en": "How many slices does plt.pie([4, 3, 3]) draw?",
     "ar": "كم قطعة يرسم plt.pie([4, 3, 3])؟"
    },
    "options": [
     {
      "fa": "سه برش",
      "en": "Three slices",
      "ar": "ثلاث قطع"
     },
     {
      "fa": "ده برش",
      "en": "Ten slices",
      "ar": "عشر قطع"
     },
     {
      "fa": "یک برش",
      "en": "One slice",
      "ar": "قطعة واحدة"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "plt.pie(activities, labels=hours)",
    "why": {
     "fa": "جای عددها و اسم‌ها را عوض کرده‌ای؛ ورودی اول باید عددها باشند و labels باید اسم‌ها را بگیرد، وگرنه نمودار بی‌معنا یا خطا می‌شود.",
     "en": "You swapped the numbers and the names; the first input must be the numbers and labels must take the names, otherwise the chart becomes meaningless or errors.",
     "ar": "عكست الأرقام والأسماء؛ فالمدخل الأول يجب أن يكون الأرقام و labels يجب أن تأخذ الأسماء وإلا صار الرسم بلا معنى أو أخطأ."
    }
   },
   {
    "bad": "plt.pie(hours, autopct=%d%%)",
    "why": {
     "fa": "قالب درصد باید یک رشته و داخل گیومه باشد: autopct='%d%%'؛ بدون گیومه پایتون همان اول خطا می‌دهد.",
     "en": "The percent template must be a string inside quotes: autopct='%d%%'; without quotes Python errors at once.",
     "ar": "يجب أن يكون قالب النسبة نصا داخل تنصيص: autopct='%d%%'؛ وبدون تنصيص يخطئ بايثون فورا."
    }
   }
  ]
 },
 {
  "id": "mpl-08-subplots",
  "library": "matplotlib",
  "level": "beginner",
  "order": 8,
  "minutes": 15,
  "tags": [
   "subplots",
   "layout"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "چند نمودار در یک شکل (subplots)",
   "en": "Multiple Charts with Subplots",
   "ar": "رسوم متعددة في شكل واحد مع subplots"
  },
  "goal": {
   "fa": "با subplots چند نمودار را در یک صفحه می‌چینی و با ax به هر خانه جداگانه دستور می‌دهی.",
   "en": "You arrange several charts in one page with subplots and command each cell separately through ax.",
   "ar": "ترتب عدة رسوم في صفحة واحدة مع subplots وتأمر كل خلية على حدة عبر ax."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "گاهی چند نمودار با هم یک داستان را کامل می‌کنند؛ مثل صفحات آلبوم عکس که هر صفحه چند عکس کنار هم دارد. در Matplotlib به کل صفحه figure می‌گوییم و به هر خانه‌ی آن axes یا به اختصار ax. دستور fig, ax = plt.subplots(1, 2) یک صفحه با دو خانه می‌سازد و ax را به شکل فهرستی از دو نمودار به تو می‌دهد.",
     "en": "Sometimes several charts together complete one story; like the pages of a photo album where each page holds several pictures side by side. In Matplotlib the whole page is called a figure and each cell of it is called an axes, or ax for short. The command fig, ax = plt.subplots(1, 2) builds a page with two cells and gives you ax as a list of two charts.",
     "ar": "أحيانا تكمل عدة رسوم معا قصة واحدة؛ مثل صفحات ألبوم الصور حيث تحمل كل صفحة عدة صور جنبا إلى جنب. في Matplotlib تسمى الصفحة الكاملة figure وتسمى كل خلية axes أو ax اختصارا. والأمر fig, ax = plt.subplots(1, 2) يبني صفحة بخليتين ويعطيك ax كقائمة من رسمين."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(1, 2)\nax[0].plot([1, 2, 3], [1, 4, 9])\nax[0].set_title('Line')\nax[1].bar(['A', 'B', 'C'], [3, 7, 5])\nax[1].set_title('Bar')\nplt.show()",
    "out": null
   },
   {
    "t": "p",
    "x": {
     "fa": "وقتی با ax کار می‌کنی دستورها کمی تغییر می‌کنند: به جای plt.title از ax[0].set_title استفاده می‌کنی، چون plt.title فقط روی نمودار فعلی اثر می‌گذارد. اگر شبکه‌ات دو در دو باشد ax مثل جدولی با سطر و ستون آدرس‌دهی می‌شود؛ ax[0, 0] بالا چپ است و ax[1, 1] پایین راست.",
     "en": "When you work with ax the commands change a little: instead of plt.title you use ax[0].set_title, because plt.title only affects the current chart. If your grid is two by two then ax is addressed like a table with rows and columns; ax[0, 0] is the top left and ax[1, 1] is the bottom right.",
     "ar": "عندما تعمل مع ax تتغير الأوامر قليلا: بدل plt.title تستخدم ax[0].set_title، لأن plt.title تؤثر على الرسم الحالي فقط. وإذا كانت شبكتك اثنين في اثنين فقد يُعنون ax مثل جدول بصفوف وأعمدة؛ فـ ax[0, 0] أعلى اليسار و ax[1, 1] أسفل اليمين."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "بعد از ساختن چند نمودار، plt.tight_layout() را صدا بزن تا عنوان‌ها و برچسب‌ها روی هم نیفتند.",
     "en": "After building several charts, call plt.tight_layout() so titles and labels do not overlap.",
     "ar": "بعد بناء عدة رسوم استدعِ plt.tight_layout() حتى لا تتداخل العناوين والتسميات."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "یک صفحه با شبکه‌ی دو در دو بساز و فقط در خانه‌ی بالا چپ یک نمودار خطی بکش. در پایان ax.shape را چاپ کن تا اندازه‌ی شبکه را ببینی.",
    "en": "Build a page with a two by two grid and draw a line chart only in the top left cell. At the end print ax.shape to see the size of the grid.",
    "ar": "ابنِ صفحة بشبكة اثنين في اثنين وارسم رسما خطيا في خلية أعلى اليسار فقط. وفي النهاية اطبع ax.shape لترى حجم الشبكة."
   },
   "hint": {
    "fa": "fig, ax = plt.subplots(2, 2) بساز، بعد ax[0, 0].plot([1, 2], [1, 2]) و plt.tight_layout() و در آخر print(ax.shape).",
    "en": "Build fig, ax = plt.subplots(2, 2), then ax[0, 0].plot([1, 2], [1, 2]) and plt.tight_layout(), and finish with print(ax.shape).",
    "ar": "أنشئ fig, ax = plt.subplots(2, 2) ثم ax[0, 0].plot([1, 2], [1, 2]) و plt.tight_layout() واختم بـ print(ax.shape)."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# شبکه دو در دو بساز\nfig, ax = plt.subplots(2, 2)",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(2, 2)\nax[0, 0].plot([1, 2], [1, 2])\nax[0, 0].set_title('Line')\nplt.tight_layout()\nplt.show()\nprint(ax.shape)",
   "expected": "(2, 2)"
  },
  "quiz": [
   {
    "q": {
     "fa": "plt.subplots(2, 3) چند نمودار می‌سازد؟",
     "en": "How many charts does plt.subplots(2, 3) build?",
     "ar": "كم رسما يبني plt.subplots(2, 3)؟"
    },
    "options": [
     {
      "fa": "دو نمودار",
      "en": "Two charts",
      "ar": "رسمان"
     },
     {
      "fa": "پنج نمودار",
      "en": "Five charts",
      "ar": "خمسة رسوم"
     },
     {
      "fa": "شش نمودار",
      "en": "Six charts",
      "ar": "ستة رسوم"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "برای گذاشتن عنوان روی نمودار بالا چپ در شبکه‌ی ۲×۲ کدام درست است؟",
     "en": "Which is correct for setting the title of the top left chart in a 2x2 grid?",
     "ar": "أيهما صحيح لوضع عنوان الرسم أعلى اليسار في شبكة 2×2؟"
    },
    "options": [
     {
      "fa": "ax[0, 0].set_title('Line')",
      "en": "ax[0, 0].set_title('Line')",
      "ar": "ax[0, 0].set_title('Line')"
     },
     {
      "fa": "plt.set_title('Line')",
      "en": "plt.set_title('Line')",
      "ar": "plt.set_title('Line')"
     },
     {
      "fa": "title('Line')",
      "en": "title('Line')",
      "ar": "title('Line')"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در fig, ax = plt.subplots(1, 2) مقدار ax چیست؟",
     "en": "In fig, ax = plt.subplots(1, 2) what is ax?",
     "ar": "في fig, ax = plt.subplots(1, 2) ما هو ax؟"
    },
    "options": [
     {
      "fa": "یک رشته‌ی متنی",
      "en": "A text string",
      "ar": "نص"
     },
     {
      "fa": "فهرستی از دو نمودار",
      "en": "A list of two charts",
      "ar": "قائمة من رسمين"
     },
     {
      "fa": "دو عدد",
      "en": "Two numbers",
      "ar": "عددان"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "fig, ax = plt.subplots(1, 2)\nplt.title('Line')",
    "why": {
     "fa": "plt.title روی نمودار فعلی می‌نشیند نه روی خانه‌ی دلخواه تو؛ برای هر خانه از ax[0].set_title و ax[1].set_title استفاده کن.",
     "en": "plt.title lands on the current chart, not on the cell you want; for each cell use ax[0].set_title and ax[1].set_title.",
     "ar": "تقع plt.title على الرسم الحالي لا على الخلية التي تريدها؛ فاستخدم ax[0].set_title و ax[1].set_title لكل خلية."
    }
   },
   {
    "bad": "fig, ax = plt.subplots()\nax[0].plot([1, 2], [1, 2])",
    "why": {
     "fa": "subplots() بدون عدد فقط یک نمودار می‌سازد و ax دیگر فهرست نیست؛ ax[0] خطای TypeError می‌دهد و باید مستقیم ax.plot بنویسی.",
     "en": "subplots() with no numbers builds only one chart and ax is no longer a list; ax[0] raises a TypeError and you must write ax.plot directly.",
     "ar": "تبني subplots() بلا أعداد رسما واحدا فقط ويصبح ax قائمة ليس بعد؛ فـ ax[0] يثير خطأ TypeError ويجب أن تكتب ax.plot مباشرة."
    }
   }
  ]
 },
 {
  "id": "mpl-09-styles-colormap",
  "library": "matplotlib",
  "level": "beginner",
  "order": 9,
  "minutes": 12,
  "tags": [
   "style",
   "color"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "استایل‌ها، رنگ‌ها و colormap",
   "en": "Styles, Colors and Colormaps",
   "ar": "الأنماط والألوان وخرائط الألوان"
  },
  "goal": {
   "fa": "ظاهر نمودارت را با استایل‌ها و رنگ‌ها حرفه‌ای می‌کنی و یاد می‌گیری colormap عددها را به رنگ ترجمه می‌کند.",
   "en": "You make your charts look professional with styles and colors and learn how a colormap translates numbers into colors.",
   "ar": "تجعل رسومك تبدو احترافية بالأنماط والألوان وتتعلم كيف تترجم خريطة الألوان الأرقام إلى ألوان."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "استایل مثل لباس پوشاندن به نمودار توست؛ با یک خط کد پس‌زمینه، رنگ خط‌ها و ضخامت‌ها همه با هم عوض می‌شوند. مثلا plt.style.use('ggplot') نمودار را شبیه نمودارهای معروف سایت‌های آماری می‌کند. اگر خواستی همه‌ی استایل‌های نصب‌شده را ببینی، print(plt.style.available) لیستشان را نشان می‌دهد.",
     "en": "A style is like dressing up your chart; with one line of code the background, line colors and thickness all change together. For example plt.style.use('ggplot') makes the chart look like the famous charts of statistics websites. If you want to see every installed style, print(plt.style.available) lists them for you.",
     "ar": "النمط مثل لباس أنيق لرسمك؛ فبسطر واحد من الكود تتغير الخلفية وألوان الخطوط والسماكات معا. مثلا plt.style.use('ggplot') تجعل الرسم يشبه رسوم مواقع الإحصاء المشهورة. وإذا أردت رؤية كل الأنماط المثبتة فـ print(plt.style.available) تعرضها لك في قائمة."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nplt.style.use('ggplot')\ndays = [1, 2, 3, 4, 5]\ntemp = [12, 14, 13, 17, 19]\nplt.plot(days, temp, color='teal', linewidth=3, linestyle='--')\nplt.title('Week Temp')\nplt.show()",
    "out": null
   },
   {
    "t": "p",
    "x": {
     "fa": "سه پارامتر این درس را یادت بماند: color رنگ خط را تعیین می‌کند و نام‌هایی مثل red یا teal می‌پذیرد؛ linewidth ضخامت خط است و linestyle شکل آن، مثلا '--' یعنی خط‌چین. colormap هم نقشه‌ای است که عددها را به رنگ‌ها ترجمه می‌کند: عدد کوچک یک سر طیف رنگ و عدد بزرگ سر دیگر؛ معروف‌ترین آن‌ها viridis است.",
     "en": "Keep three parameters of this lesson in mind: color sets the line color and accepts names like red or teal; linewidth is the thickness of the line and linestyle is its shape, for example '--' means a dashed line. A colormap is a map that translates numbers into colors: a small number is one end of the color range and a big number is the other end; the most famous one is viridis.",
     "ar": "احفظ ثلاثة معاملات من هذا الدرس: color يحدد لون الخط ويقبل أسماء مثل red أو teal؛ و linewidth سماكة الخط و linestyle شكله، مثل '--' أي خط متقطع. وخريطة الألوان colormap خريطة تترجم الأرقام إلى ألوان: العدد الصغير طرف من نطاق اللون والعدد الكبير الطرف الآخر؛ وأشهرها viridis."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nplt.style.use('default')\nx = [1, 2, 3, 4, 5]\ny = [2, 4, 1, 5, 3]\nsizes = [100, 200, 300, 400, 500]\nplt.scatter(x, y, s=sizes, c=sizes, cmap='viridis')\nplt.colorbar()\nplt.title('Size and Color Map')\nplt.show()",
    "out": null
   },
   {
    "t": "note",
    "x": {
     "fa": "برای برگشتن به ظاهر پیش‌فرض، plt.style.use('default') را صدا بزن؛ هر استایل روی همه‌ی نمودارهایی که بعدش می‌کشی هم اثر می‌گذارد.",
     "en": "To go back to the default look, call plt.style.use('default'); a style affects every chart you draw after it too.",
     "ar": "للعودة إلى الشكل الافتراضي استدعِ plt.style.use('default')؛ فالنمط يؤثر على كل رسم ترسمه بعده."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "نمودار دمای هفته را با استایل ggplot، خط قرمز ضخیم و خط‌چین رسم کن و در پایان طول فهرست temp را چاپ کن.",
    "en": "Draw the week temperature chart with the ggplot style, a thick red dashed line, and print the length of temp at the end.",
    "ar": "ارسم رسم حرارة الأسبوع بنمط ggplot وخط أحمر سميك متقطع واطبع طول temp في النهاية."
   },
   "hint": {
    "fa": "اول plt.style.use('ggplot') را صدا بزن، بعد plt.plot(days, temp, color='red', linewidth=3, linestyle='--') و در آخر print(len(temp)).",
    "en": "First call plt.style.use('ggplot'), then plt.plot(days, temp, color='red', linewidth=3, linestyle='--'), and finish with print(len(temp)).",
    "ar": "استدعِ أولا plt.style.use('ggplot') ثم plt.plot(days, temp, color='red', linewidth=3, linestyle='--') واختم بـ print(len(temp))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# استایل را روشن کن و خط قرمز خط‌چین بکش\ndays = [1, 2, 3, 4, 5, 6, 7]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\ndays = [1, 2, 3, 4, 5, 6, 7]\ntemp = [12, 14, 13, 17, 19, 18, 16]\nplt.style.use('ggplot')\nplt.plot(days, temp, color='red', linewidth=3, linestyle='--')\nplt.title('Week Temp')\nplt.show()\nprint(len(temp))",
   "expected": "7"
  },
  "quiz": [
   {
    "q": {
     "fa": "plt.style.use('ggplot') چه چیزی را عوض می‌کند؟",
     "en": "What does plt.style.use('ggplot') change?",
     "ar": "ماذا تغير plt.style.use('ggplot')؟"
    },
    "options": [
     {
      "fa": "ظاهر همه‌ی نمودارهای بعدی",
      "en": "The look of every chart drawn after it",
      "ar": "شكل كل رسم يُرسم بعدها"
     },
     {
      "fa": "عددهای داده",
      "en": "The numbers of the data",
      "ar": "أرقام البيانات"
     },
     {
      "fa": "نام فایل خروجی",
      "en": "The output file name",
      "ar": "اسم ملف الإخراج"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "colormap در واقع چیست؟",
     "en": "What is a colormap really?",
     "ar": "ما هي خريطة الألوان حقا؟"
    },
    "options": [
     {
      "fa": "جدول ضرب عددها",
      "en": "A multiplication table of numbers",
      "ar": "جدول ضرب الأرقام"
     },
     {
      "fa": "نوع فایل خروجی",
      "en": "A kind of output file",
      "ar": "نوع من ملفات الإخراج"
     },
     {
      "fa": "ترجمه‌ی عددها به رنگ‌ها",
      "en": "A translation of numbers into colors",
      "ar": "ترجمة الأرقام إلى ألوان"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "برای ضخیم‌تر کردن خط کدام پارامتر را عوض کنی؟",
     "en": "Which parameter do you change to make the line thicker?",
     "ar": "أي معامل تغير لجعل الخط أسمك؟"
    },
    "options": [
     {
      "fa": "linestyle='--'",
      "en": "linestyle='--'",
      "ar": "linestyle='--'"
     },
     {
      "fa": "color='blue'",
      "en": "color='blue'",
      "ar": "color='blue'"
     },
     {
      "fa": "linewidth=4",
      "en": "linewidth=4",
      "ar": "linewidth=4"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "plt.style.use('coolstyle')",
    "why": {
     "fa": "چنین استایلی نصب نیست؛ فقط نام‌های موجود در plt.style.available مجازند وگرنه خطا می‌گیری.",
     "en": "Such a style is not installed; only the names inside plt.style.available are allowed, otherwise you get an error.",
     "ar": "هذا النمط غير مثبت؛ فالمسموح فقط الأسماء الموجودة في plt.style.available وإلا أخذت خطأ."
    }
   },
   {
    "bad": "plt.color('red')",
    "why": {
     "fa": "تابعی به نام plt.color وجود ندارد؛ رنگ را با پارامتر color= داخل خود plot یا scatter بده.",
     "en": "There is no function named plt.color; give the color through the color= parameter inside plot or scatter itself.",
     "ar": "لا توجد دالة اسمها plt.color؛ فأعطِ اللون عبر معامل color= داخل plot أو scatter نفسها."
    }
   }
  ]
 },
 {
  "id": "mpl-10-project-dashboard",
  "library": "matplotlib",
  "level": "beginner",
  "order": 10,
  "minutes": 20,
  "tags": [
   "project",
   "dashboard"
  ],
  "points": 20,
  "animation": null,
  "title": {
   "fa": "پروژه: داشبورد تحلیلی ۲×۲ با subplots",
   "en": "Project: A 2x2 Dashboard with Subplots",
   "ar": "مشروع: لوحة تحليلية 2×2 مع subplots"
  },
  "goal": {
   "fa": "همه‌ی آموخته‌های این دوره را در یک پروژه واقعی جمع می‌کنی: داشبوردی با چهار نمودار در یک صفحه.",
   "en": "You gather everything from this course into one real project: a dashboard with four charts on a single page.",
   "ar": "تجمع كل ما تعلمته في هذا المسار في مشروع حقيقي واحد: لوحة بأربعة رسوم في صفحة واحدة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "داشبورد مثل صفحه‌ی ساعت ماشین است: چند نشانگر کوچک که با یک نگاه وضعیت کلی را می‌گویند. در این پروژه یک داشبورد دو در دو می‌سازیم که چهار داستان را هم‌زمان نشان می‌دهد: دمای هفته با نمودار خط، فروش ماه‌ها با میله، رابطه‌ی مطالعه و نمره با پراکنده و توزیع نمره‌ها با هیستوگرام. figsize=(10, 8) هم صفحه را برای تو بزرگ‌تر می‌کند تا چهار نمودار راحت جا شوند.",
     "en": "A dashboard is like the panel of a car: several small gauges that tell the whole situation at one glance. In this project we build a two by two dashboard that shows four stories at the same time: the week temperature with a line, the monthly sales with bars, the study and grade relationship with a scatter, and the grade distribution with a histogram. figsize=(10, 8) makes the page larger so the four charts fit comfortably.",
     "ar": "لوحة التحليل مثل لوحة عدادات السيارة: عدة عدادات صغيرة تقول الحالة الكاملة بنظرة واحدة. في هذا المشروع نبني لوحة اثنين في اثنين تعرض أربع قصص في الوقت نفسه: حرارة الأسبوع بخط، ومبيعات الشهور بأعمدة، وعلاقة الدراسة والدرجة بانتشار، وتوزيع الدرجات بمدرج تكراري. و figsize=(10, 8) تكبّر الصفحة ليتسع الرسوم الأربعة مرتاحا."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(2, 2, figsize=(10, 8))\n\nax[0, 0].plot([1, 2, 3, 4, 5, 6, 7], [12, 14, 13, 17, 19, 18, 16])\nax[0, 0].set_title('Week Temp')\n\nax[0, 1].bar(['Jan', 'Feb', 'Mar'], [120, 95, 140])\nax[0, 1].set_title('Sales')\n\nax[1, 0].scatter([1, 2, 3, 4, 5], [10, 12, 14, 15, 17])\nax[1, 0].set_title('Study vs Score')\n\nax[1, 1].hist([11, 12, 13, 14, 15, 15, 16, 17, 18, 20], bins=4)\nax[1, 1].set_title('Scores')\n\nplt.tight_layout()\nplt.show()",
    "out": null
   },
   {
    "t": "p",
    "x": {
     "fa": "آدرس هر خانه مثل صندلی سالن سینما است: اول شماره‌ی سطر و بعد شماره‌ی ستون و هر دو از صفر شروع می‌شوند؛ پس ax[1, 1] یعنی سطر دوم ستون دوم، همان پایین راست. plt.tight_layout() هم فاصله‌ها را خودکار تنظیم می‌کند تا عنوان‌ها روی هم نیفتند. اگر خواستی نتیجه را نگه داری، با plt.savefig('dashboard.png') تصویر نهایی در فایل ذخیره می‌شود.",
     "en": "The address of each cell is like a seat in a cinema: first the row number then the column number, and both start from zero; so ax[1, 1] means row two column two, the bottom right. plt.tight_layout() also adjusts the spacing automatically so titles do not overlap. If you want to keep the result, plt.savefig('dashboard.png') saves the final picture into a file.",
     "ar": "عنوان كل خلية مثل مقعد في صالة سينما: أولا رقم الصف ثم رقم العمود وكلها تبدأ من الصفر؛ فـ ax[1, 1] تعني الصف الثاني والعمود الثاني أي أسفل اليمين. و plt.tight_layout() يضبط المسافات تلقائيا حتى لا تتداخل العناوين. وإذا أردت الاحتفاظ بالنتيجة فـ plt.savefig('dashboard.png') تحفظ الصورة النهائية في ملف."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "به هر نمودار حتما set_title بده؛ داشبورد بدون عنوان مثل تلویزیون خاموش است، تصویر هست اما معنا نیست.",
     "en": "Give every small chart a set_title; a dashboard without titles is like a TV with no signal, the picture is there but the meaning is not.",
     "ar": "أعط كل رسم صغير set_title؛ فلوحة بلا عناوين كتلفزيون بلا إشارة، الصورة موجودة لكن المعنى مفقود."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "یک داشبورد کوچک با شبکه‌ی یک در دو بساز: در خانه‌ی اول خط نمره‌ها [16, 18, 15, 19] و در خانه‌ی دوم میله‌های فروش [120, 95, 140]. در پایان ax.shape را چاپ کن.",
    "en": "Build a small dashboard with a one by two grid: in the first cell a line of the grades [16, 18, 15, 19] and in the second cell bars of the sales [120, 95, 140]. At the end print ax.shape.",
    "ar": "ابنِ لوحة صغيرة بشبكة واحد في اثنين: في الخلية الأولى خط الدرجات [16, 18, 15, 19] وفي الثانية أعمدة المبيعات [120, 95, 140]. وفي النهاية اطبع ax.shape."
   },
   "hint": {
    "fa": "fig, ax = plt.subplots(1, 2, figsize=(10, 4)) بساز؛ ax[0].plot و ax[1].bar با set_title و در آخر print(ax.shape).",
    "en": "Build fig, ax = plt.subplots(1, 2, figsize=(10, 4)); use ax[0].plot and ax[1].bar with set_title, and finish with print(ax.shape).",
    "ar": "أنشئ fig, ax = plt.subplots(1, 2, figsize=(10, 4))؛ واستخدم ax[0].plot و ax[1].bar مع set_title واختم بـ print(ax.shape)."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# داشبورد یک در دو من\nfig, ax = plt.subplots(1, 2, figsize=(10, 4))",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(1, 2, figsize=(10, 4))\nax[0].plot([1, 2, 3, 4], [16, 18, 15, 19])\nax[0].set_title('Grades')\nax[1].bar(['Jan', 'Feb', 'Mar'], [120, 95, 140])\nax[1].set_title('Sales')\nplt.tight_layout()\nplt.show()\nprint(ax.shape)",
   "expected": "(2,)"
  },
  "quiz": [
   {
    "q": {
     "fa": "figsize=(10, 8) چه چیزی را تعیین می‌کند؟",
     "en": "What does figsize=(10, 8) determine?",
     "ar": "ماذا تحدد figsize=(10, 8)؟"
    },
    "options": [
     {
      "fa": "تعداد نمودارها",
      "en": "The number of charts",
      "ar": "عدد الرسوم"
     },
     {
      "fa": "اندازه‌ی صفحه بر حسب اینچ",
      "en": "The page size in inches",
      "ar": "حجم الصفحة بالبوصة"
     },
     {
      "fa": "رنگ پس‌زمینه",
      "en": "The background color",
      "ar": "لون الخلفية"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در شبکه‌ی ۲×۲ آدرس ax[1, 1] کدام خانه است؟",
     "en": "In a 2x2 grid which cell is the address ax[1, 1]?",
     "ar": "في شبكة 2×2 أي خلية هو العنوان ax[1, 1]؟"
    },
    "options": [
     {
      "fa": "پایین راست",
      "en": "The bottom right",
      "ar": "أسفل اليمين"
     },
     {
      "fa": "بالا چپ",
      "en": "The top left",
      "ar": "أعلى اليسار"
     },
     {
      "fa": "بالا راست",
      "en": "The top right",
      "ar": "أعلى اليمين"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "plt.tight_layout() چه می‌کند؟",
     "en": "What does plt.tight_layout() do?",
     "ar": "ماذا تفعل plt.tight_layout()؟"
    },
    "options": [
     {
      "fa": "برای هر نمودار شبکه می‌کشد",
      "en": "It draws a grid for each chart",
      "ar": "ترسم شبكة لكل رسم"
     },
     {
      "fa": "نمودار را در فایل ذخیره می‌کند",
      "en": "It saves the chart to a file",
      "ar": "تحفظ الرسم في ملف"
     },
     {
      "fa": "فاصله‌ها را منظم می‌کند تا عنوان‌ها روی هم نیفتند",
      "en": "It tidies the spacing so titles do not overlap",
      "ar": "تنظم المسافات حتى لا تتداخل العناوين"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "ax[2, 2].plot([1, 2], [1, 2])",
    "why": {
     "fa": "در شبکه‌ی دو در دو بزرگ‌ترین آدرس ax[1, 1] است؛ شماره‌ها از صفر شروع می‌شوند و ax[2, 2] خطای IndexError می‌دهد.",
     "en": "In a two by two grid the largest address is ax[1, 1]; numbering starts from zero and ax[2, 2] raises an IndexError.",
     "ar": "في شبكة اثنين في اثنين أكبر عنوان هو ax[1, 1]؛ فالترقيم يبدأ من الصفر و ax[2, 2] يثير خطأ IndexError."
    }
   },
   {
    "bad": "ax[0, 1].bar(['Jan'], [120])\nplt.title('Sales')",
    "why": {
     "fa": "plt.title روی نمودار فعلی می‌نشیند نه روی خانه‌ی دلخواه تو؛ برای هر خانه از ax[0, 1].set_title استفاده کن.",
     "en": "plt.title lands on the current chart, not on the cell you chose; for each cell use ax[0, 1].set_title.",
     "ar": "تقع plt.title على الرسم الحالي لا على الخلية التي اخترتها؛ فاستخدم ax[0, 1].set_title لكل خلية."
    }
   }
  ]
 },
 {
  "id": "mpl-11-3d-plots",
  "library": "matplotlib",
  "level": "advanced",
  "order": 1,
  "minutes": 15,
  "tags": [
   "3d",
   "scatter"
  ],
  "points": 15,
  "animation": null,
  "title": {
   "fa": "نمودار سه‌بعدی با mpl_toolkits.mplot3d",
   "en": "3D Plots with mpl_toolkits.mplot3d",
   "ar": "الرسوم ثلاثية الأبعاد مع mpl_toolkits.mplot3d"
  },
  "goal": {
   "fa": "با ماژول mpl_toolkits.mplot3d محور سوم را اضافه می‌کنی و نقاط را در فضای سه‌بعدی می‌کاری.",
   "en": "With the mpl_toolkits.mplot3d module you add the third axis and plant your points in 3D space.",
   "ar": "مع وحدة mpl_toolkits.mplot3d تضيف المحور الثالث وتزرع نقاطك في الفضاء ثلاثي الأبعاد."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "تا حالا تو روی صفحه‌ای با دو محور کار کردی؛ حالا محور سوم به نام z را اضافه می‌کنیم، مثل این‌که از نقشه‌ی شهری به نقشه‌ی خلبان‌ها برویم که ارتفاع هم دارد. برای این کار Matplotlib ماژولی به نام mpl_toolkits.mplot3d دارد که همراه خودش نصب است. هر نقطه حالا سه عدد می‌خواهد: x و y و z؛ مثل موقعیت یک پرنده در شهر: خیابان، خیابان عرضی و ارتفاع.",
     "en": "Until now you worked on a page with two axes; now we add a third axis named z, like moving from a city map to a pilot map which also has height. For this Matplotlib has a module named mpl_toolkits.mplot3d that comes installed with it. Each point now wants three numbers: x, y and z; like the position of a bird in the city: street, cross street and altitude.",
     "ar": "إلى الآن عملت على صفحة بمحورين؛ الآن نضيف محورا ثالثا اسمه z، مثل الانتقال من خريطة مدينة إلى خريطة الطيارين التي فيها ارتفاع أيضا. لهذا لدى Matplotlib وحدة اسمها mpl_toolkits.mplot3d تأتي مثبتة معه. وكل نقطة الآن تريد ثلاثة أرقام: x و y و z، مثل موقع طائر في المدينة: شارع وشارع عرضي وارتفاع."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfrom mpl_toolkits.mplot3d import Axes3D\n\nx = [1, 2, 3, 4, 5]\ny = [2, 4, 6, 8, 10]\nz = [1, 4, 9, 16, 25]\n\nfig = plt.figure()\nax = fig.add_subplot(projection='3d')\nax.scatter(x, y, z, c='crimson', s=60)\nax.set_xlabel('X')\nax.set_ylabel('Y')\nax.set_zlabel('Z')\nax.set_title('Points in Space')\nplt.show()",
    "out": null
   },
   {
    "t": "p",
    "x": {
     "fa": "دستور fig.add_subplot(projection='3d') یک نمودار سه‌بعدی داخل صفحه می‌سازد و از آن به بعد همان ax مثل قبل کار می‌کند، منتها با سه ورودی. import کردن Axes3D در نسخه‌های جدید اجباری نیست ولی در کدهای قدیمی زیاد دیده می‌شود و نوشتنش ضرری ندارد. در نمودار بالا ارتفاع هر نقطه مربع همان x است، پس نقاط روی یک مسیر رشد چیده می‌شوند.",
     "en": "The command fig.add_subplot(projection='3d') builds a 3D chart inside the page and from then on the same ax works like before, except it takes three inputs. Importing Axes3D is not required in new versions but you see it a lot in older code and writing it does no harm. In the chart above the height of each point is the square of its x, so the points line up on a growing path.",
     "ar": "يبنِ الأمر fig.add_subplot(projection='3d') رسما ثلاثي الأبعاد داخل الصفحة ويبقى ax يعمل مثل السابق لكن بثلاثة مدخلات. واستيراد Axes3D ليس إلزاميا في النسخ الحديثة لكنه يُرى كثيرا في الأكواد القديمة وكتابته لا ضرر له. وفي الرسم أعلاه ارتفاع كل نقطة مربع قيمة x الخاص بها، فتصف النقاط على مسار صاعد."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "زاویه‌ی دید را با ax.view_init(elev=20, azim=45) عوض کن؛ elev یعنی از بالا یا پایین نگاه کنی و azim چرخش دور نمودار.",
     "en": "Change the viewing angle with ax.view_init(elev=20, azim=45); elev means looking from above or below and azim is the rotation around the plot.",
     "ar": "غيّر زاوية النظر بـ ax.view_init(elev=20, azim=45)؛ فـ elev تعني النظر من فوق أو تحت وazim دوران حول الرسم."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "پنج نقطه‌ی سه‌بعدی با x=[1, 2, 3, 4, 5] و y=[5, 4, 3, 2, 1] و z=[1, 3, 5, 7, 9] رسم کن و در پایان آخرین مقدار z را چاپ کن.",
    "en": "Draw five 3D points with x=[1, 2, 3, 4, 5] and y=[5, 4, 3, 2, 1] and z=[1, 3, 5, 7, 9], and print the last value of z at the end.",
    "ar": "ارسم خمس نقاط ثلاثية الأبعاد بـ x=[1, 2, 3, 4, 5] و y=[5, 4, 3, 2, 1] و z=[1, 3, 5, 7, 9] واطبع آخر قيمة في z في النهاية."
   },
   "hint": {
    "fa": "اول fig = plt.figure() و بعد ax = fig.add_subplot(projection='3d')؛ بعد ax.scatter(x, y, z) و در آخر print(z[-1]).",
    "en": "First fig = plt.figure() and then ax = fig.add_subplot(projection='3d'); then ax.scatter(x, y, z) and finish with print(z[-1]).",
    "ar": "أولا fig = plt.figure() ثم ax = fig.add_subplot(projection='3d')؛ وبعدها ax.scatter(x, y, z) واختم بـ print(z[-1])."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# نقطه‌ها را در فضا بکار\nx = [1, 2, 3, 4, 5]\ny = [5, 4, 3, 2, 1]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nx = [1, 2, 3, 4, 5]\ny = [5, 4, 3, 2, 1]\nz = [1, 3, 5, 7, 9]\nfig = plt.figure()\nax = fig.add_subplot(projection='3d')\nax.scatter(x, y, z, c='navy', s=60)\nax.set_xlabel('X')\nax.set_ylabel('Y')\nax.set_zlabel('Z')\nplt.show()\nprint(z[-1])",
   "expected": "9"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای ساختن نمودار سه‌بعدی از کدام ماژول کمک می‌گیریم؟",
     "en": "Which module do we use to build a 3D chart?",
     "ar": "أي وحدة نستخدم لبناء رسم ثلاثي الأبعاد؟"
    },
    "options": [
     {
      "fa": "pandas",
      "en": "pandas",
      "ar": "pandas"
     },
     {
      "fa": "numpy.random",
      "en": "numpy.random",
      "ar": "numpy.random"
     },
     {
      "fa": "mpl_toolkits.mplot3d",
      "en": "mpl_toolkits.mplot3d",
      "ar": "mpl_toolkits.mplot3d"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "کدام خط یک نمودار سه‌بعدی می‌سازد؟",
     "en": "Which line builds a 3D chart?",
     "ar": "أي سطر يبني رسما ثلاثي الأبعاد؟"
    },
    "options": [
     {
      "fa": "plt.plot3d(x, y, z)",
      "en": "plt.plot3d(x, y, z)",
      "ar": "plt.plot3d(x, y, z)"
     },
     {
      "fa": "fig.add_subplot(projection='3d')",
      "en": "fig.add_subplot(projection='3d')",
      "ar": "fig.add_subplot(projection='3d')"
     },
     {
      "fa": "plt.figure(dimension=3)",
      "en": "plt.figure(dimension=3)",
      "ar": "plt.figure(dimension=3)"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "ax.set_zlabel('Z') چه می‌کند؟",
     "en": "What does ax.set_zlabel('Z') do?",
     "ar": "ماذا تفعل ax.set_zlabel('Z')؟"
    },
    "options": [
     {
      "fa": "نام محور z را می‌نویسد",
      "en": "It names the z axis",
      "ar": "تكتب اسم المحور z"
     },
     {
      "fa": "نمودار را می‌چرخاند",
      "en": "It rotates the chart",
      "ar": "تدوّر الرسم"
     },
     {
      "fa": "رنگ نقاط را عوض می‌کند",
      "en": "It changes the color of points",
      "ar": "تغير لون النقاط"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "plt.scatter(x, y, z)",
    "why": {
     "fa": "scatter معمولی دو بعدی است و عدد سوم را اندازه‌ی نقاط می‌فهمد؛ اول محور 3d بساز و بعد ax.scatter بزن.",
     "en": "A normal scatter is 2D and reads the third number as the size of the points; first build a 3d axes and then call ax.scatter.",
     "ar": "الانتشار العادي ثنائي الأبعاد ويقرأ العدد الثالث حجم النقاط؛ فابنِ أولا محاور 3d ثم استدعِ ax.scatter."
    }
   },
   {
    "bad": "fig.add_subplot(projection='three')",
    "why": {
     "fa": "نام دقیق projection باید رشته‌ی 3d باشد؛ هر اسم دیگری مثل three خطای ValueError می‌دهد.",
     "en": "The exact value of projection must be the string 3d; any other name like three raises a ValueError.",
     "ar": "يجب أن تكون قيمة projection النص 3d بالضبط؛ وأي اسم آخر مثل three يثير خطأ ValueError."
    }
   }
  ]
 },
 {
  "id": "mpl-12-animation",
  "library": "matplotlib",
  "level": "advanced",
  "order": 2,
  "minutes": 18,
  "tags": [
   "animation",
   "frames"
  ],
  "points": 15,
  "animation": null,
  "title": {
   "fa": "مفهوم انیمیشن با FuncAnimation",
   "en": "Animation with FuncAnimation",
   "ar": "الرسوم المتحركة مع FuncAnimation"
  },
  "goal": {
   "fa": "می‌فهمی انیمیشن چگونه ساخته می‌شود و با FuncAnimation یک انیمیشن واقعی می‌سازی و عدد فریم‌هایش را چاپ می‌کنی.",
   "en": "You understand how animation is built and with FuncAnimation you create a real one and print its frame count.",
   "ar": "تفهم كيف يُبنى الرسم المتحرك وتنشئ واحدا حقيقيا مع FuncAnimation وتطبع عدد إطاراته."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "انیمیشن یعنی فریب دادن چشم با پشت سر هم نشان دادن چند تصویر؛ مثل کتاب‌های کوچکی که ورقشان را با شست ورق می‌زنی و نقاشی شروع به راه رفتن می‌کند. هر تصویر یک frame یا فریم نام دارد. در Matplotlib ابزار FuncAnimation این کار را می‌کند: تو یک تابع update می‌نویسی و FuncAnimation در هر فریم یک بار آن را صدا می‌زند تا نمودار کمی‌کمی تغییر کند.",
     "en": "Animation means tricking the eye by showing several images one after another; like small books whose pages you flip with your thumb and the drawing starts to walk. Each image is called a frame. In Matplotlib the tool FuncAnimation does this job: you write an update function and FuncAnimation calls it once per frame so the chart changes little by little.",
     "ar": "الرسم المتحرك يعني خداع العين بعرض عدة صور وراء بعضها؛ مثل الكتب الصغيرة التي تقلب أوراقها بإبهامك فيبدأ الرسم بالمشي. وكل صورة تسمى إطارا أو frame. وفي Matplotlib تقوم الأداة FuncAnimation بهذا العمل: تكتب دالة update وتستدعيها FuncAnimation مرة في كل إطار فيتغير الرسم شيئا فشيئا."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfrom matplotlib.animation import FuncAnimation\n\nfig, ax = plt.subplots()\nline, = ax.plot([], [])\nax.set_xlim(0, 10)\nax.set_ylim(0, 100)\n\ndef update(frame):\n    xs = list(range(frame + 1))\n    ys = [n * n for n in xs]\n    line.set_data(xs, ys)\n    return line,\n\nframes = 8\nanim = FuncAnimation(fig, update, frames=frames, interval=200)\nprint('frames:', frames)\nprint(type(anim).__name__)",
    "out": "frames: 8\nFuncAnimation"
   },
   {
    "t": "p",
    "x": {
     "fa": "پارامتر frames تعداد تصویرها را تعیین می‌کند؛ این‌جا هشت فریم داریم و تابع update هشت بار با اعداد ۰ تا ۷ صدا زده می‌شود. interval یعنی فاصله‌ی هر دو فریم بر حسب هزارم ثانیه؛ پس این انیمیشن ۸ ضربدر ۲۰۰ یعنی حدود یک و نیم ثانیه طول می‌کشد. متغیر anim را هم حتما نگه دار؛ اگر بی‌نام بماند پایتون آن را زود پاک می‌کند و انیمیشن خالی می‌ماند.",
     "en": "The frames parameter sets the number of images; here we have eight frames and the update function is called eight times with the numbers 0 to 7. interval is the gap between two frames in thousandths of a second; so this animation takes 8 times 200, about one and a half seconds. Keep the anim variable too; if it stays nameless Python cleans it too early and the animation stays empty.",
     "ar": "يحدد معامل frames عدد الصور؛ هنا لدينا ثمانية إطارات وتستدعى دالة update ثماني مرات بالأرقام من 0 إلى 7. و interval هو الفاصل بين إطارين بالجزء من الألف من الثانية؛ فهذا الرسم المتحرك يأخذ 8 مضروبا في 200 أي نحو ثانية ونصف. واحتفظ أيضا بالمتغير anim؛ فإذا بقى بلا اسم نظفه بايثون مبكرا وبقي الرسم فارغا."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "اول یک نمودار ثابت بکش، بعد با تغییر داده در تابع update همان نمودار را زنده کن؛ انیمیشن خوب همیشه از یک نمودار خوب شروع می‌شود.",
     "en": "First draw a still chart, then bring it to life by changing the data inside the update function; a good animation always starts from a good chart.",
     "ar": "ارسم أولا رسما ثابتا ثم أحيه بتغيير البيانات داخل دالة update؛ فالرسم الجيد يبدأ دائما من رسم جيد."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "انیمیشن رشد خط را با ۱۲ فریم بساز؛ در هر فریم خط تا همان عدد frame پیش برود و مربع‌ها را بکشد. interval را ۱۵۰ بگذار و در پایان تعداد فریم‌ها و کل زمان بر حسب هزارم ثانیه را چاپ کن.",
    "en": "Build the growing line animation with 12 frames; in each frame the line moves up to that frame number and draws the squares. Set interval to 150 and at the end print the number of frames and the total time in thousandths of a second.",
    "ar": "ابنِ رسما متحركا لخط صاعد بـ 12 إطارا؛ في كل إطار يتقدم الخط إلى ذلك العدد ويرسم المربعات. اجعل interval يساوي 150 واطبع في النهاية عدد الإطارات والزمن الكلي بالجزء من الألف من الثانية."
   },
   "hint": {
    "fa": "frames = 12 و interval=150 بگذار؛ انیمیشن را در متغیر anim نگه دار و در آخر print(frames) و print(frames * 150) بنویس.",
    "en": "Set frames = 12 and interval=150; keep the animation in the anim variable and finish with print(frames) and print(frames * 150).",
    "ar": "اجعل frames = 12 و interval=150 واحتفظ بالرسم في المتغير anim واختم بـ print(frames) و print(frames * 150)."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfrom matplotlib.animation import FuncAnimation\n\n# انیمیشن را با دوازده فریم بساز\nfig, ax = plt.subplots()",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfrom matplotlib.animation import FuncAnimation\n\nfig, ax = plt.subplots()\nline, = ax.plot([], [])\nax.set_xlim(0, 12)\nax.set_ylim(0, 150)\n\ndef update(frame):\n    xs = list(range(frame + 1))\n    ys = [n * n for n in xs]\n    line.set_data(xs, ys)\n    return line,\n\nframes = 12\nanim = FuncAnimation(fig, update, frames=frames, interval=150)\nplt.show()\nprint(frames)\nprint(frames * 150)",
   "expected": "12\n1800"
  },
  "quiz": [
   {
    "q": {
     "fa": "FuncAnimation در واقع چه می‌کند؟",
     "en": "What does FuncAnimation really do?",
     "ar": "ماذا تفعل FuncAnimation حقا؟"
    },
    "options": [
     {
      "fa": "در هر فریم یک بار تابع update را صدا می‌زند",
      "en": "It calls the update function once per frame",
      "ar": "تستدعي دالة update مرة في كل إطار"
     },
     {
      "fa": "همه‌ی نمودارها را پاک می‌کند",
      "en": "It deletes all the charts",
      "ar": "تحذف كل الرسوم"
     },
     {
      "fa": "فقط یک نمودار ثابت می‌کشد",
      "en": "It only draws one still chart",
      "ar": "ترسم رسما ثابتا واحدا فقط"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در FuncAnimation معنی interval=150 چیست؟",
     "en": "In FuncAnimation what does interval=150 mean?",
     "ar": "في FuncAnimation ماذا تعني interval=150؟"
    },
    "options": [
     {
      "fa": "۱۵۰ فریم",
      "en": "150 frames",
      "ar": "150 إطارا"
     },
     {
      "fa": "۱۵۰ هزارم ثانیه فاصله بین فریم‌ها",
      "en": "150 thousandths of a second between frames",
      "ar": "150 جزءا من الألف بين الإطارات"
     },
     {
      "fa": "۱۵۰ نقطه روی خط",
      "en": "150 points on the line",
      "ar": "150 نقطة على الخط"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "تابع update در هر بار صدا زدن چه چیزی می‌گیرد؟",
     "en": "What does the update function receive on each call?",
     "ar": "ماذا تستلم دالة update في كل استدعاء؟"
    },
    "options": [
     {
      "fa": "یک رنگ تصادفی",
      "en": "A random color",
      "ar": "لونا عشوائيا"
     },
     {
      "fa": "نام شکل",
      "en": "The name of the figure",
      "ar": "اسم الشكل"
     },
     {
      "fa": "شماره‌ی فریم از صفر",
      "en": "The frame number starting from zero",
      "ar": "رقم الإطار بدءا من الصفر"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "FuncAnimation(fig, update, frames=10)",
    "why": {
     "fa": "انیمیشنی که در متغیری نگه داشته نشود، به محض ساخته شدن پاک می‌شود؛ آن را در متغیری مثل anim بریز.",
     "en": "An animation not kept in a variable is deleted right after it is built; put it in a variable like anim.",
     "ar": "الرسم المتحرك الذي لا يُحفظ في متغير يُحذف فور بنائه؛ فضعه في متغير مثل anim."
    }
   },
   {
    "bad": "ax.set_data(xs, ys)",
    "why": {
     "fa": "set_data مال خط است نه محور؛ خط را با line, = ax.plot([], []) جدا کن و بعد line.set_data را صدا بزن.",
     "en": "set_data belongs to the line, not the axes; separate the line with line, = ax.plot([], []) and then call line.set_data.",
     "ar": "set_data تخص الخط لا المحاور؛ فافصل الخط بـ line, = ax.plot([], []) ثم استدعِ line.set_data."
    }
   }
  ]
 }
]
