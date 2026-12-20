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
   "en": "Getting to Know Matplotlib"
  },
  "goal": {
   "fa": "در پایان این درس می‌دانی Matplotlib چیست و کتابخانه یعنی چه، و با چند خط کد اولین نمودار خودت را می‌کشی.",
   "en": "By the end of this lesson you know what Matplotlib is and what a library means, and you draw your first chart with a few lines of code."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "تصور کن جدول نمره‌های کلاس جلوی توست ولی هیچ‌کس حوصله خواندن عددها را ندارد. اگر همین عددها را به نمودار تبدیل کنی، همه در یک نگاه می‌فهمند کدام درس سخت بوده و کدام آسان. Matplotlib معروف‌ترین کتابخانه رسم نمودار در پایتون است و از سال ۲۰۰۳ وجود دارد. «کتابخانه» یعنی بسته‌ای از کدهای آماده که دیگران نوشته‌اند تا تو مجبور نباشی چرخ را از نو اختراع کنی.",
     "en": "Imagine the class grade table is in front of you, but nobody has the patience to read the numbers. If you turn those same numbers into a chart, everyone understands at one glance which subject was hard and which was easy. Matplotlib is the most famous plotting library in Python and has existed since 2003. A library is a bundle of ready-made code written by others so you do not have to reinvent the wheel."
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
     "en": "Every chart in Matplotlib is built from simple raw material: two numeric lists of the same length, one for the horizontal axis and one for the vertical axis. For drawing we import a part named pyplot and call it plt for short; that short name is a worldwide convention among programmers. The plt.plot function places the points and connects them with a line, and plt.show() displays the chart to you right away."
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
     "en": "Always import pyplot under the short name plt; almost every tutorial in the world does this, and it keeps your code easy for others to read."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با plt.plot مربع‌های اعداد ۱ تا ۵ را رسم کن؛ یعنی x همان [1, 2, 3, 4, 5] باشد و y مربع هر عدد. در پایان طول فهرست x را با print چاپ کن.",
    "en": "Draw the squares of the numbers 1 to 5 with plt.plot; that means x is [1, 2, 3, 4, 5] and y is the square of each number. At the end print the length of x with print."
   },
   "hint": {
    "fa": "فهرست y را با [n * n for n in x] بساز، بعد plt.plot(x, y) و plt.show() را بنویس و آخر کد print(len(x)) بگذار.",
    "en": "Build the y list with [n * n for n in x], then write plt.plot(x, y) and plt.show(), and finish with print(len(x))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# مربع‌های اعداد ۱ تا ۵ را رسم کن\nx = [1, 2, 3, 4, 5]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nx = [1, 2, 3, 4, 5]\ny = [n * n for n in x]\nplt.plot(x, y)\nplt.show()\nprint(len(x))",
   "expected": "5"
  },
  "quiz": [
   {
    "q": {
     "fa": "کار اصلی Matplotlib چیست؟",
     "en": "What is the main job of Matplotlib?"
    },
    "options": [
     {
      "fa": "ساختن وب‌سایت",
      "en": "Building websites"
     },
     {
      "fa": "تبدیل داده‌ها به نمودار",
      "en": "Turning data into charts"
     },
     {
      "fa": "ویرایش عکس‌ها",
      "en": "Editing photos"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "کدام خط pyplot را به شکل استاندارد وارد می‌کند؟",
     "en": "Which line imports pyplot the standard way?"
    },
    "options": [
     {
      "fa": "import matplotlib.pyplot as plt",
      "en": "import matplotlib.pyplot as plt"
     },
     {
      "fa": "import plt from matplotlib",
      "en": "import plt from matplotlib"
     },
     {
      "fa": "from plt import pyplot",
      "en": "from plt import pyplot"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی plt.plot([1, 2, 3], [2, 4, 6]) چه نموداری است؟",
     "en": "What kind of chart does plt.plot([1, 2, 3], [2, 4, 6]) give?"
    },
    "options": [
     {
      "fa": "نمودار میله‌ای",
      "en": "A bar chart"
     },
     {
      "fa": "هیستوگرام",
      "en": "A histogram"
     },
     {
      "fa": "خطی که از سه نقطه می‌گذرد",
      "en": "A line passing through three points"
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
     "en": "The plot function lives inside pyplot; after importing you must write plt.plot(x, y), otherwise Python raises a NameError."
    }
   },
   {
    "bad": "plt.plot([1, 2, 3], [1, 2])",
    "why": {
     "fa": "دو فهرست باید هم‌طول باشند؛ این‌جا سه نقطه با دو نقطه جفت شده و پایتون خطای ValueError می‌دهد.",
     "en": "The two lists must have equal length; here three points are paired with two, so Python raises a ValueError."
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
   "en": "The Simple Line Chart"
  },
  "goal": {
   "fa": "دمای یک هفته را به نمودار خطی تبدیل می‌کنی و نقش محور افقی و عمودی را عمیقا می‌فهمی.",
   "en": "You turn one week of temperatures into a line chart and deeply understand the roles of the horizontal and vertical axes."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نمودار خطی بهترین ابزار برای نشان دادن روند در گذر زمان است؛ مثلا دمای هر روز هفته یا نمره‌های تو در چهار امتحان پشت سر هم. محور افقی معمولا زمان را نشان می‌دهد و محور عمودی مقدار را. وقتی خط بالا می‌رود یعنی رشد و وقتی پایین می‌آید یعنی افت؛ دقیقا مثل نمودار دما در اپلیکیشن هواشناسی.",
     "en": "The line chart is the best tool for showing a trend over time; for example the temperature of each day of a week, or your grades in four exams in a row. The horizontal axis usually shows time and the vertical axis shows the value. When the line goes up it means growth and when it comes down it means a drop; just like the temperature graph in a weather app."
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
     "en": "The two lists days and temp sit side by side like two columns of a table: the first point means Saturday 12 degrees, the second point means Sunday 14 degrees, and so on. Matplotlib connects these points with short line segments so your eye can see the trend. The only important rule is that the two lists must have equal length; exactly one temperature for each day."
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
     "en": "The zip function holds two lists together like the zipper of a jacket and hands you one pair at a time: one day and one temperature. When you look at your data in such pairs, you understand exactly which points Matplotlib places on the screen. This trick is also very useful for checking data before drawing it."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "با marker='o' هر نقطه را روی خط به یک دایره کوچک تبدیل کن: plt.plot(days, temp, marker='o') تا جای دقیق هر داده دیده شود.",
     "en": "Add marker='o' like plt.plot(days, temp, marker='o') to turn every point on the line into a small circle, so the exact place of each value is visible."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "نمره‌های تو در چهار امتحان ریاضی این‌هاست: ۱۶، ۱۸، ۱۵ و ۱۹. آن‌ها را با نمودار خطی و دایره روی هر نقطه رسم کن و در پایان بیشترین نمره را چاپ کن.",
    "en": "Your grades in four math exams are 16, 18, 15 and 19. Draw them as a line chart with a circle on each point and print the highest grade at the end."
   },
   "hint": {
    "fa": "دو فهرست exams=[1, 2, 3, 4] و grades=[16, 18, 15, 19] بساز، با marker='o' رسم کن و در آخر print(max(grades)) بنویس.",
    "en": "Make two lists exams=[1, 2, 3, 4] and grades=[16, 18, 15, 19], draw with marker='o', and finish with print(max(grades))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# نمره‌های چهار امتحان من\nexams = [1, 2, 3, 4]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nexams = [1, 2, 3, 4]\ngrades = [16, 18, 15, 19]\nplt.plot(exams, grades, marker='o')\nplt.show()\nprint(max(grades))",
   "expected": "19"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای دیدن روند دمای هفت روز هفته کدام نمودار مناسب‌تر است؟",
     "en": "Which chart suits the trend of seven daily temperatures?"
    },
    "options": [
     {
      "fa": "نمودار دایره‌ای",
      "en": "The pie chart"
     },
     {
      "fa": "هیستوگرام",
      "en": "The histogram"
     },
     {
      "fa": "نمودار خطی",
      "en": "The line chart"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اگر فهرست x سه عضو و فهرست y چهار عضو داشته باشد چه می‌شود؟",
     "en": "What happens if list x has 3 items and list y has 4?"
    },
    "options": [
     {
      "fa": "پایتون خطا می‌دهد",
      "en": "Python raises an error"
     },
     {
      "fa": "نقطه‌ی اضافی رسم می‌شود",
      "en": "The extra point is drawn"
     },
     {
      "fa": "نمودار خودکار میله‌ای می‌شود",
      "en": "It automatically becomes a bar chart"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام تابع نقاط را با خط به هم وصل می‌کند؟",
     "en": "Which function connects points with a line?"
    },
    "options": [
     {
      "fa": "plt.scatter",
      "en": "plt.scatter"
     },
     {
      "fa": "plt.plot",
      "en": "plt.plot"
     },
     {
      "fa": "plt.hist",
      "en": "plt.hist"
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
     "en": "You put seven days against six temperatures; the lists must have equal length or you get a ValueError."
    }
   },
   {
    "bad": "plt.Plot(x, y)",
    "why": {
     "fa": "پایتون به بزرگی و کوچکی حروف حساس است؛ نام درست تابع plot است با حروف کوچک و Plot خطای AttributeError می‌دهد.",
     "en": "Python is case sensitive; the correct name is plot in small letters, and Plot raises an AttributeError."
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
   "en": "Title, Labels, Legend and Grid"
  },
  "goal": {
   "fa": "نمودار خام را با عنوان، برچسب محورها، راهنما و شبکه به یک نمودار کامل و خوانا تبدیل می‌کنی.",
   "en": "You turn a bare chart into a complete readable one with a title, axis labels, a legend and a grid."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نموداری که عنوان و برچسب ندارد مثل نامه‌ای است که روی پاکتش آدرس ننوشته‌ای؛ گیرنده نمی‌داند این خط و این عددها مال چه چیزی است. در Matplotlib چهار ابزار ساده داریم: plt.title برای عنوان بالای نمودار، plt.xlabel و plt.ylabel برای نام دو محور و plt.grid(True) برای کشیدن شبکه‌ی پس‌زمینه. کلمه legend هم یعنی راهنما؛ کادری که رنگ هر خط را با نامش توضیح می‌دهد.",
     "en": "A chart without a title and labels is like a letter whose envelope has no address; the reader does not know what this line and these numbers belong to. In Matplotlib we have four simple tools: plt.title for the heading above the chart, plt.xlabel and plt.ylabel for naming the two axes, and plt.grid(True) for drawing a background grid. The word legend means the guide box that explains the color of each line with its name."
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
     "en": "In plt.plot the label parameter is just a name; when you later call plt.legend(), Matplotlib gathers these names next to the line colors inside one box. plt.grid(True) also turns on the background helper lines so reading the value of each point becomes easy. The order of these commands does not matter, they only have to come before plt.show()."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر legend() را صدا بزنی ولی هیچ label= به plot نداده باشی، Matplotlib با یک هشدار کادر خالی نشان می‌دهد؛ پس یادت باشد label را داخل خود plot بنویسی.",
     "en": "If you call legend() without giving any label= to plot, Matplotlib shows an empty box with a warning; remember to write label inside the plot call itself."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "نمودار دمای هفته را کامل کن: عنوان Week Temperature، برچسب‌های Day و Degrees، یک راهنما با نام Temp و شبکه‌ی پس‌زمینه. در پایان تعداد روزها را چاپ کن.",
    "en": "Complete the week temperature chart: the title Week Temperature, the labels Day and Degrees, a legend named Temp, and a background grid. Print the number of days at the end."
   },
   "hint": {
    "fa": "از plt.title و plt.xlabel و plt.ylabel استفاده کن، به plot هم label='Temp' بده، بعد plt.legend() و plt.grid(True) را صدا بزن.",
    "en": "Use plt.title, plt.xlabel and plt.ylabel, give the plot label='Temp', then call plt.legend() and plt.grid(True)."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\ndays = [1, 2, 3, 4, 5, 6, 7]\ntemp = [12, 14, 13, 17, 19, 18, 16]\n# عنوان و برچسب محورها را اضافه کن\nplt.plot(days, temp, label='Temp')",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\ndays = [1, 2, 3, 4, 5, 6, 7]\ntemp = [12, 14, 13, 17, 19, 18, 16]\nplt.plot(days, temp, label='Temp')\nplt.title('Week Temperature')\nplt.xlabel('Day')\nplt.ylabel('Degrees')\nplt.legend()\nplt.grid(True)\nplt.show()\nprint(len(days))",
   "expected": "7"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام دستور کادر راهنما را روی نمودار نشان می‌دهد؟",
     "en": "Which command shows the legend box on the chart?"
    },
    "options": [
     {
      "fa": "plt.legend()",
      "en": "plt.legend()"
     },
     {
      "fa": "plt.grid(True)",
      "en": "plt.grid(True)"
     },
     {
      "fa": "plt.show()",
      "en": "plt.show()"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "plt.ylabel('Cups') چه می‌کند؟",
     "en": "What does plt.ylabel('Cups') do?"
    },
    "options": [
     {
      "fa": "عنوان بالای نمودار را می‌گذارد",
      "en": "It sets the title above the chart"
     },
     {
      "fa": "رنگ خط را عوض می‌کند",
      "en": "It changes the line color"
     },
     {
      "fa": "نام محور عمودی را می‌نویسد",
      "en": "It names the vertical axis"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "plt.grid(True) چه می‌کند؟",
     "en": "What does plt.grid(True) do?"
    },
    "options": [
     {
      "fa": "یک نمودار میله‌ای می‌کشد",
      "en": "It draws a bar chart"
     },
     {
      "fa": "شبکه‌ی پس‌زمینه را روشن می‌کند",
      "en": "It turns on the background grid"
     },
     {
      "fa": "نمودار را در فایل ذخیره می‌کند",
      "en": "It saves the chart to a file"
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
     "en": "Here you did not call the function, you replaced it with a string; the correct version uses parentheses: plt.title('My Chart')."
    }
   },
   {
    "bad": "plt.plot(days, temp)\nplt.legend()",
    "why": {
     "fa": "legend فقط اسم‌هایی را نشان می‌دهد که با label= به plot داده باشی؛ بدون label کادر خالی با هشدار می‌گیری.",
     "en": "The legend only shows names you gave to plot with label=; without a label you get an empty box and a warning."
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
   "en": "The Bar Chart"
  },
  "goal": {
   "fa": "برای مقایسه‌ی چیزهای جدا از هم مثل فروش ماه‌ها نمودار میله‌ای می‌کشی و می‌فهمی کجا میله بهتر از خط است.",
   "en": "You draw bar charts to compare separate things like monthly sales and understand where bars beat lines."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی چند چیز جدا از هم را مقایسه می‌کنی، مثلا فروش سه ماه یا گل‌های بازیکن‌ها، نمودار میله‌ای بهترین انتخاب است. هر میله نماینده‌ی یک دسته است و ارتفاعش مقدار آن دسته؛ چشم ما ارتفاع‌ها را بسیار سریع مقایسه می‌کند. نمودار خطی برای روند زمانی خوب است اما میله‌ای برای مسابقه‌ی رقبا ساخته شده.",
     "en": "When you compare separate things, like the sales of three months or the goals of players, the bar chart is the best choice. Each bar stands for one category and its height is the value of that category; our eyes compare heights very fast. The line chart is good for trends over time, but the bar chart is built for a race between rivals."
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
     "en": "In plt.bar the first input is the category names and the second input is the height of each bar; in this chart the first month has 120 sales, the second 95 and the third 140. The color parameter lets you choose the color of the bars. Wherever a number is bigger its bar is taller, so you see the winner of the comparison at one glance."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر اسم دسته‌ها طولانی است، نمودار افقی بهتر است: plt.barh(months, sales) میله‌ها را به پهلو می‌خواباند تا اسم‌ها خوانا بمانند.",
     "en": "When category names are long, a horizontal chart is better: plt.barh(months, sales) lays the bars on their side so the names stay readable."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "گل‌های چهار بازیکن این‌هاست: علی ۸، سارا ۱۱، مکس ۵ و آنا ۹. با نمودار میله‌ای رسم کن و در پایان مجموع گل‌ها را چاپ کن.",
    "en": "The goals of four players are Ali 8, Sara 11, Max 5 and Ana 9. Draw them as a bar chart and print the total number of goals at the end."
   },
   "hint": {
    "fa": "فهرست players=['Ali', 'Sara', 'Max', 'Ana'] و goals=[8, 11, 5, 9] بساز، plt.bar بزن و آخرش print(sum(goals)).",
    "en": "Make the lists players=['Ali', 'Sara', 'Max', 'Ana'] and goals=[8, 11, 5, 9], call plt.bar, and finish with print(sum(goals))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# گل‌های چهار بازیکن\nplayers = ['Ali', 'Sara', 'Max', 'Ana']",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nplayers = ['Ali', 'Sara', 'Max', 'Ana']\ngoals = [8, 11, 5, 9]\nplt.bar(players, goals, color='green')\nplt.title('Goals per Player')\nplt.show()\nprint(sum(goals))",
   "expected": "33"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای مقایسه‌ی فروش چند ماه کدام تابع مناسب است؟",
     "en": "Which function fits comparing the sales of several months?"
    },
    "options": [
     {
      "fa": "plt.plot",
      "en": "plt.plot"
     },
     {
      "fa": "plt.bar",
      "en": "plt.bar"
     },
     {
      "fa": "plt.hist",
      "en": "plt.hist"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در plt.bar(months, sales) ارتفاع هر میله از کجا می‌آید؟",
     "en": "In plt.bar(months, sales) where does the height of each bar come from?"
    },
    "options": [
     {
      "fa": "از عددهای فهرست sales",
      "en": "From the numbers of the sales list"
     },
     {
      "fa": "از نام ماه‌ها",
      "en": "From the month names"
     },
     {
      "fa": "از رنگ میله‌ها",
      "en": "From the bar colors"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام تابع میله‌ها را افقی می‌کشد؟",
     "en": "Which function draws the bars horizontally?"
    },
    "options": [
     {
      "fa": "plt.bar",
      "en": "plt.bar"
     },
     {
      "fa": "plt.grid",
      "en": "plt.grid"
     },
     {
      "fa": "plt.barh",
      "en": "plt.barh"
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
     "en": "The bar function needs two inputs: the category names and the heights; with one input Python raises a TypeError because height is missing."
    }
   },
   {
    "bad": "plt.bar('months', sales)",
    "why": {
     "fa": "نام فهرست را نباید داخل گیومه بگذاری؛ 'months' فقط یک رشته است نه خود فهرست ماه‌ها.",
     "en": "Never put the list name inside quotes; 'months' is just a text string, not the list of months itself."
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
   "en": "The Scatter Plot"
  },
  "goal": {
   "fa": "رابطه‌ی دو کمیت مثل ساعت مطالعه و نمره را با نمودار پراکنده پیدا می‌کنی.",
   "en": "You use a scatter plot to find the relationship between two quantities like study hours and grades."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نمودار پراکنده برای پیدا کردن رابطه بین دو کمیت ساخته شده؛ هر دانش‌آموز یک نقطه است: ساعت مطالعه‌اش روی محور افقی و نمره‌اش روی محور عمودی. اگر نقاط از پایین چپ به بالا راست بروند، یعنی هرچه تو بیشتر مطالعه کنی نمره‌ی بهتری می‌گیری. برخلاف نمودار خطی این‌جا نقاط به هم وصل نمی‌شوند، چون میان افراد ترتیبی وجود ندارد.",
     "en": "The scatter plot is made for finding the relationship between two quantities; each student is one point, with study hours on the horizontal axis and the grade on the vertical axis. If the points go from bottom left to top right, it means the more you study the better your grade. Unlike the line chart the points are not connected here, because people have no natural order."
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
     "en": "Every point in this chart is one person; six people mean six points. When the points are stacked like a slanted staircase going up, we say the two quantities have a positive relationship. If the points are scattered without any pattern, the two quantities have no clear relationship."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "با s اندازه‌ی نقاط را عوض کن: plt.scatter(x, y, s=100) نقاط را درشت‌تر می‌کند؛ عدد s یعنی مساحت هر نقطه.",
     "en": "Change the point size with s: plt.scatter(x, y, s=100) makes the dots bigger; the number s is the area of each point."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "قد شش دوست تو از ۱۵۰ تا ۱۷۵ سانتی‌متر و وزنشان از ۴۵ تا ۶۶ کیلوگرم است. نمودار پراکنده‌شان را رسم کن و در پایان تعداد نقاط را چاپ کن.",
    "en": "The heights of your six friends go from 150 to 175 centimeters and their weights from 45 to 66 kilograms. Draw the scatter plot and print the number of points at the end."
   },
   "hint": {
    "fa": "height=[150, 155, 160, 165, 170, 175] و weight=[45, 50, 52, 58, 60, 66] بساز، با plt.scatter رسم کن و آخرش print(len(height)).",
    "en": "Build height=[150, 155, 160, 165, 170, 175] and weight=[45, 50, 52, 58, 60, 66], draw with plt.scatter, and finish with print(len(height))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# قد و وزن شش دوست من\nheight = [150, 155, 160, 165, 170, 175]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nheight = [150, 155, 160, 165, 170, 175]\nweight = [45, 50, 52, 58, 60, 66]\nplt.scatter(height, weight, color='red')\nplt.title('Height vs Weight')\nplt.xlabel('Height')\nplt.ylabel('Weight')\nplt.show()\nprint(len(height))",
   "expected": "6"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای دیدن رابطه‌ی ساعت مطالعه و نمره‌ی هر دانش‌آموز کدام نمودار درست است؟",
     "en": "Which chart is right for the relationship between study hours and each student grade?"
    },
    "options": [
     {
      "fa": "نمودار دایره‌ای",
      "en": "The pie chart"
     },
     {
      "fa": "هیستوگرام",
      "en": "The histogram"
     },
     {
      "fa": "نمودار پراکنده",
      "en": "The scatter plot"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "کدام تابع نقاط را با خط وصل می‌کند؟",
     "en": "Which function connects the points with a line?"
    },
    "options": [
     {
      "fa": "plt.scatter",
      "en": "plt.scatter"
     },
     {
      "fa": "plt.plot",
      "en": "plt.plot"
     },
     {
      "fa": "plt.pie",
      "en": "plt.pie"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "plt.scatter(x, y) دقیقا چه می‌کشد؟",
     "en": "What does plt.scatter(x, y) exactly draw?"
    },
    "options": [
     {
      "fa": "برای هر جفت (x, y) یک نقطه‌ی جدا",
      "en": "One separate point for every pair (x, y)"
     },
     {
      "fa": "میله‌های کنار هم",
      "en": "Bars side by side"
     },
     {
      "fa": "قطاع‌های یک دایره",
      "en": "Slices of a circle"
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
     "en": "The scatter function needs two lists; y is a required parameter and with one input you get a TypeError."
    }
   },
   {
    "bad": "plt.scatter(x, y, color=green)",
    "why": {
     "fa": "نام رنگ یک رشته است و باید داخل گیومه باشد: color='green'؛ بدون گیومه پایتون green را متغیر می‌پندارد و NameError می‌دهد.",
     "en": "A color name is a string and needs quotes: color='green'; without quotes Python thinks green is a variable and raises a NameError."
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
   "en": "The Histogram"
  },
  "goal": {
   "fa": "فرق هیستوگرام با نمودار میله‌ای را می‌فهمی و توزیع نمره‌های یک کلاس را می‌کشی.",
   "en": "You understand how a histogram differs from a bar chart and draw the distribution of class grades."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "هیستوگرام می‌گوید عددهای تو در چه بازه‌هایی جمع شده‌اند؛ مثلا در یک کلاس چند نفر بین ۱۰ تا ۱۲ و چند نفر بین ۱۲ تا ۱۴ نمره گرفته‌اند. به هر بازه bin می‌گوییم، یعنی یک سبد که عددها داخلش می‌افتند و ارتفاع هر ستون تعداد عددهای همان سبد است. با این نمودار شکل توزیع را می‌بینی: نمره‌ها بیشتر وسط جمع شده‌اند یا دو دسته‌ی دور از هم‌اند؟",
     "en": "A histogram tells you in which ranges your numbers have gathered; for example how many students in a class scored between 10 and 12 and how many between 12 and 14. Each range is called a bin, a basket into which the numbers fall, and the height of each bar is the count of numbers in that basket. With this chart you see the shape of the distribution: are the scores gathered in the middle or split into two far groups?"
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
     "en": "Here the key difference between a histogram and a bar chart shows itself: in bar you already have the heights, but in hist you only give the raw list of numbers and Matplotlib counts by itself how many numbers fell in each range. The bins parameter sets the number of baskets; bins=5 means divide all the scores into five equal ranges."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر ستون‌ها خیلی کم یا خیلی زیادند، bins را عوض کن؛ عدد کم برای bins تصویری ساده می‌دهد و عدد زیاد جزئیات بیشتر.",
     "en": "If the bars look too coarse or too noisy, change bins; a small bins number gives a simple picture and a large one gives more detail."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "سن‌های اعضای یک کلاش زبان این‌هاست: ۱۳، ۱۵، ۱۵، ۱۶، ۱۸، ۱۸، ۱۸، ۲۰، ۲۱ و ۲۲. هیستوگرامش را با bins=4 رسم کن و در پایان تعداد اعضا را چاپ کن.",
    "en": "The ages of a language class are 13, 15, 15, 16, 18, 18, 18, 20, 21 and 22. Draw their histogram with bins=4 and print the number of members at the end."
   },
   "hint": {
    "fa": "plt.hist(ages, bins=4) را با عنوان و برچسب محورها بزن و در آخر print(len(ages)) بنویس.",
    "en": "Call plt.hist(ages, bins=4) with a title and axis labels, and finish with print(len(ages))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# سن‌های اعضای کلاش زبان\nages = [13, 15, 15, 16, 18, 18, 18, 20, 21, 22]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nages = [13, 15, 15, 16, 18, 18, 18, 20, 21, 22]\nplt.hist(ages, bins=4)\nplt.title('Age Distribution')\nplt.xlabel('Age')\nplt.ylabel('People')\nplt.show()\nprint(len(ages))",
   "expected": "10"
  },
  "quiz": [
   {
    "q": {
     "fa": "هیستوگرام دقیقا چه چیزی را نشان می‌دهد؟",
     "en": "What does a histogram exactly show?"
    },
    "options": [
     {
      "fa": "تعداد عددها در هر بازه",
      "en": "The count of numbers in each range"
     },
     {
      "fa": "نام دسته‌های خرید",
      "en": "The names of shopping categories"
     },
     {
      "fa": "درصد سهم هر بخش از کل",
      "en": "The percentage share of each part"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام تابع خودش عددها را در بازه‌ها می‌شمارد؟",
     "en": "Which function counts the numbers into ranges by itself?"
    },
    "options": [
     {
      "fa": "plt.bar",
      "en": "plt.bar"
     },
     {
      "fa": "plt.hist",
      "en": "plt.hist"
     },
     {
      "fa": "plt.scatter",
      "en": "plt.scatter"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در plt.hist(scores, bins=8) معنی bins=8 چیست؟",
     "en": "In plt.hist(scores, bins=8) what does bins=8 mean?"
    },
    "options": [
     {
      "fa": "هشت رنگ مختلف",
      "en": "Eight different colors"
     },
     {
      "fa": "هشت نقطه روی نمودار",
      "en": "Eight points on the chart"
     },
     {
      "fa": "هشت بازه‌ی مساوی",
      "en": "Eight equal ranges"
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
     "en": "A histogram only works with numbers; for text data you must count first and then draw with bar."
    }
   },
   {
    "bad": "plt.bar(scores, bins=5)",
    "why": {
     "fa": "پارامتر bins مال هیستوگرام است؛ تابع bar آن را نمی‌شناسد و خطای TypeError می‌گیری.",
     "en": "The bins parameter belongs to the histogram; the bar function does not know it and you get a TypeError."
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
   "en": "The Pie Chart"
  },
  "goal": {
   "fa": "سهم هر بخش از یک کل را با نمودار دایره‌ای نشان می‌دهی؛ مثل تقسیم ۲۴ ساعت شبانه‌روز.",
   "en": "You show the share of each part of a whole with a pie chart, like dividing the 24 hours of a day."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نمودار دایره‌ای برای وقتی است که چند بخش با هم یک کل می‌سازند؛ مثل این‌که تو ۲۴ ساعت روزت را چطور تقسیم می‌کنی: خواب، درس، بازی و بقیه‌ی کارها. دایره مثل یک پیتزای کامل است و هر برش سهم خودش را نشان می‌دهد و مجموع برش‌ها همیشه تمام دایره است. مهم نیست جمع عددهای ورودی چند باشد؛ Matplotlib خودش نسبت هر بخش را حساب می‌کند.",
     "en": "The pie chart is for the moments when several parts together make one whole; like how you divide the 24 hours of your day among sleep, study, play and other things. The circle is like one complete pizza and each slice shows its own share, and the slices always add up to the full circle. It does not matter how large the sum of the inputs is; Matplotlib computes the share of each part by itself."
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
     "en": "The labels parameter writes the name of each slice next to it and autopct prints the percentage of each slice on itself; this short name stands for automatic percentage. startangle=90 says the first slice should start from the top of the circle so the chart is always drawn with a familiar layout. One important note: the first input must be the list of numbers, not the names."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "وقتی دسته‌ها زیاد می‌شوند، مثلا بیش از شش برش، دایره‌ای شلوغ و ناخوانا می‌شود؛ آن موقع bar یا barh را انتخاب کن.",
     "en": "With many categories, say more than six slices, a pie gets crowded and unreadable; choose a bar or barh instead."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "در سبد میوه‌های خانه ۴ سیب، ۳ پرتقال و ۳ موز داری. نمودار دایره‌ای بساز و در پایان جمع میوه‌ها را چاپ کن.",
    "en": "In the fruit basket at home you have 4 apples, 3 oranges and 3 bananas. Draw a pie chart and print the total number of fruits at the end."
   },
   "hint": {
    "fa": "fruits=['Apple', 'Orange', 'Banana'] و counts=[4, 3, 3] بساز؛ plt.pie(counts, labels=fruits) بزن و آخرش print(sum(counts)).",
    "en": "Build fruits=['Apple', 'Orange', 'Banana'] and counts=[4, 3, 3]; call plt.pie(counts, labels=fruits) and finish with print(sum(counts))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# سبد میوه‌های خانه\nfruits = ['Apple', 'Orange', 'Banana']",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nfruits = ['Apple', 'Orange', 'Banana']\ncounts = [4, 3, 3]\nplt.pie(counts, labels=fruits, autopct='%d%%')\nplt.title('Fruit Basket')\nplt.show()\nprint(sum(counts))",
   "expected": "10"
  },
  "quiz": [
   {
    "q": {
     "fa": "نمودار دایره‌ای بهترین ابزار برای کدام کار است؟",
     "en": "The pie chart is the best tool for which job?"
    },
    "options": [
     {
      "fa": "نشان دادن روند زمانی",
      "en": "Showing a trend over time"
     },
     {
      "fa": "نشان دادن سهم هر بخش از کل",
      "en": "Showing the share of each part of a whole"
     },
     {
      "fa": "پیدا کردن رابطه‌ی دو کمیت",
      "en": "Finding the relationship of two quantities"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "کدام پارامتر درصد هر برش را روی خودش می‌نویسد؟",
     "en": "Which parameter writes the percentage of each slice on it?"
    },
    "options": [
     {
      "fa": "labels",
      "en": "labels"
     },
     {
      "fa": "autopct",
      "en": "autopct"
     },
     {
      "fa": "color",
      "en": "color"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "plt.pie([4, 3, 3]) چند برش می‌کشد؟",
     "en": "How many slices does plt.pie([4, 3, 3]) draw?"
    },
    "options": [
     {
      "fa": "سه برش",
      "en": "Three slices"
     },
     {
      "fa": "ده برش",
      "en": "Ten slices"
     },
     {
      "fa": "یک برش",
      "en": "One slice"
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
     "en": "You swapped the numbers and the names; the first input must be the numbers and labels must take the names, otherwise the chart becomes meaningless or errors."
    }
   },
   {
    "bad": "plt.pie(hours, autopct=%d%%)",
    "why": {
     "fa": "قالب درصد باید یک رشته و داخل گیومه باشد: autopct='%d%%'؛ بدون گیومه پایتون همان اول خطا می‌دهد.",
     "en": "The percent template must be a string inside quotes: autopct='%d%%'; without quotes Python errors at once."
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
   "en": "Multiple Charts with Subplots"
  },
  "goal": {
   "fa": "با subplots چند نمودار را در یک صفحه می‌چینی و با ax به هر خانه جداگانه دستور می‌دهی.",
   "en": "You arrange several charts in one page with subplots and command each cell separately through ax."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "گاهی چند نمودار با هم یک داستان را کامل می‌کنند؛ مثل صفحات آلبوم عکس که هر صفحه چند عکس کنار هم دارد. در Matplotlib به کل صفحه figure می‌گوییم و به هر خانه‌ی آن axes یا به اختصار ax. دستور fig, ax = plt.subplots(1, 2) یک صفحه با دو خانه می‌سازد و ax را به شکل فهرستی از دو نمودار به تو می‌دهد.",
     "en": "Sometimes several charts together complete one story; like the pages of a photo album where each page holds several pictures side by side. In Matplotlib the whole page is called a figure and each cell of it is called an axes, or ax for short. The command fig, ax = plt.subplots(1, 2) builds a page with two cells and gives you ax as a list of two charts."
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
     "en": "When you work with ax the commands change a little: instead of plt.title you use ax[0].set_title, because plt.title only affects the current chart. If your grid is two by two then ax is addressed like a table with rows and columns; ax[0, 0] is the top left and ax[1, 1] is the bottom right."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "بعد از ساختن چند نمودار، plt.tight_layout() را صدا بزن تا عنوان‌ها و برچسب‌ها روی هم نیفتند.",
     "en": "After building several charts, call plt.tight_layout() so titles and labels do not overlap."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "یک صفحه با شبکه‌ی دو در دو بساز و فقط در خانه‌ی بالا چپ یک نمودار خطی بکش. در پایان ax.shape را چاپ کن تا اندازه‌ی شبکه را ببینی.",
    "en": "Build a page with a two by two grid and draw a line chart only in the top left cell. At the end print ax.shape to see the size of the grid."
   },
   "hint": {
    "fa": "fig, ax = plt.subplots(2, 2) بساز، بعد ax[0, 0].plot([1, 2], [1, 2]) و plt.tight_layout() و در آخر print(ax.shape).",
    "en": "Build fig, ax = plt.subplots(2, 2), then ax[0, 0].plot([1, 2], [1, 2]) and plt.tight_layout(), and finish with print(ax.shape)."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# شبکه دو در دو بساز\nfig, ax = plt.subplots(2, 2)",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(2, 2)\nax[0, 0].plot([1, 2], [1, 2])\nax[0, 0].set_title('Line')\nplt.tight_layout()\nplt.show()\nprint(ax.shape)",
   "expected": "(2, 2)"
  },
  "quiz": [
   {
    "q": {
     "fa": "plt.subplots(2, 3) چند نمودار می‌سازد؟",
     "en": "How many charts does plt.subplots(2, 3) build?"
    },
    "options": [
     {
      "fa": "دو نمودار",
      "en": "Two charts"
     },
     {
      "fa": "پنج نمودار",
      "en": "Five charts"
     },
     {
      "fa": "شش نمودار",
      "en": "Six charts"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "برای گذاشتن عنوان روی نمودار بالا چپ در شبکه‌ی ۲×۲ کدام درست است؟",
     "en": "Which is correct for setting the title of the top left chart in a 2x2 grid?"
    },
    "options": [
     {
      "fa": "ax[0, 0].set_title('Line')",
      "en": "ax[0, 0].set_title('Line')"
     },
     {
      "fa": "plt.set_title('Line')",
      "en": "plt.set_title('Line')"
     },
     {
      "fa": "title('Line')",
      "en": "title('Line')"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در fig, ax = plt.subplots(1, 2) مقدار ax چیست؟",
     "en": "In fig, ax = plt.subplots(1, 2) what is ax?"
    },
    "options": [
     {
      "fa": "یک رشته‌ی متنی",
      "en": "A text string"
     },
     {
      "fa": "فهرستی از دو نمودار",
      "en": "A list of two charts"
     },
     {
      "fa": "دو عدد",
      "en": "Two numbers"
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
     "en": "plt.title lands on the current chart, not on the cell you want; for each cell use ax[0].set_title and ax[1].set_title."
    }
   },
   {
    "bad": "fig, ax = plt.subplots()\nax[0].plot([1, 2], [1, 2])",
    "why": {
     "fa": "subplots() بدون عدد فقط یک نمودار می‌سازد و ax دیگر فهرست نیست؛ ax[0] خطای TypeError می‌دهد و باید مستقیم ax.plot بنویسی.",
     "en": "subplots() with no numbers builds only one chart and ax is no longer a list; ax[0] raises a TypeError and you must write ax.plot directly."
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
   "en": "Styles, Colors and Colormaps"
  },
  "goal": {
   "fa": "ظاهر نمودارت را با استایل‌ها و رنگ‌ها حرفه‌ای می‌کنی و یاد می‌گیری colormap عددها را به رنگ ترجمه می‌کند.",
   "en": "You make your charts look professional with styles and colors and learn how a colormap translates numbers into colors."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "استایل مثل لباس پوشاندن به نمودار توست؛ با یک خط کد پس‌زمینه، رنگ خط‌ها و ضخامت‌ها همه با هم عوض می‌شوند. مثلا plt.style.use('ggplot') نمودار را شبیه نمودارهای معروف سایت‌های آماری می‌کند. اگر خواستی همه‌ی استایل‌های نصب‌شده را ببینی، print(plt.style.available) لیستشان را نشان می‌دهد.",
     "en": "A style is like dressing up your chart; with one line of code the background, line colors and thickness all change together. For example plt.style.use('ggplot') makes the chart look like the famous charts of statistics websites. If you want to see every installed style, print(plt.style.available) lists them for you."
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
     "en": "Keep three parameters of this lesson in mind: color sets the line color and accepts names like red or teal; linewidth is the thickness of the line and linestyle is its shape, for example '--' means a dashed line. A colormap is a map that translates numbers into colors: a small number is one end of the color range and a big number is the other end; the most famous one is viridis."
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
     "en": "To go back to the default look, call plt.style.use('default'); a style affects every chart you draw after it too."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "نمودار دمای هفته را با استایل ggplot، خط قرمز ضخیم و خط‌چین رسم کن و در پایان طول فهرست temp را چاپ کن.",
    "en": "Draw the week temperature chart with the ggplot style, a thick red dashed line, and print the length of temp at the end."
   },
   "hint": {
    "fa": "اول plt.style.use('ggplot') را صدا بزن، بعد plt.plot(days, temp, color='red', linewidth=3, linestyle='--') و در آخر print(len(temp)).",
    "en": "First call plt.style.use('ggplot'), then plt.plot(days, temp, color='red', linewidth=3, linestyle='--'), and finish with print(len(temp))."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# استایل را روشن کن و خط قرمز خط‌چین بکش\ndays = [1, 2, 3, 4, 5, 6, 7]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\ndays = [1, 2, 3, 4, 5, 6, 7]\ntemp = [12, 14, 13, 17, 19, 18, 16]\nplt.style.use('ggplot')\nplt.plot(days, temp, color='red', linewidth=3, linestyle='--')\nplt.title('Week Temp')\nplt.show()\nprint(len(temp))",
   "expected": "7"
  },
  "quiz": [
   {
    "q": {
     "fa": "plt.style.use('ggplot') چه چیزی را عوض می‌کند؟",
     "en": "What does plt.style.use('ggplot') change?"
    },
    "options": [
     {
      "fa": "ظاهر همه‌ی نمودارهای بعدی",
      "en": "The look of every chart drawn after it"
     },
     {
      "fa": "عددهای داده",
      "en": "The numbers of the data"
     },
     {
      "fa": "نام فایل خروجی",
      "en": "The output file name"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "colormap در واقع چیست؟",
     "en": "What is a colormap really?"
    },
    "options": [
     {
      "fa": "جدول ضرب عددها",
      "en": "A multiplication table of numbers"
     },
     {
      "fa": "نوع فایل خروجی",
      "en": "A kind of output file"
     },
     {
      "fa": "ترجمه‌ی عددها به رنگ‌ها",
      "en": "A translation of numbers into colors"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "برای ضخیم‌تر کردن خط کدام پارامتر را عوض کنی؟",
     "en": "Which parameter do you change to make the line thicker?"
    },
    "options": [
     {
      "fa": "linestyle='--'",
      "en": "linestyle='--'"
     },
     {
      "fa": "color='blue'",
      "en": "color='blue'"
     },
     {
      "fa": "linewidth=4",
      "en": "linewidth=4"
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
     "en": "Such a style is not installed; only the names inside plt.style.available are allowed, otherwise you get an error."
    }
   },
   {
    "bad": "plt.color('red')",
    "why": {
     "fa": "تابعی به نام plt.color وجود ندارد؛ رنگ را با پارامتر color= داخل خود plot یا scatter بده.",
     "en": "There is no function named plt.color; give the color through the color= parameter inside plot or scatter itself."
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
   "en": "Project: A 2x2 Dashboard with Subplots"
  },
  "goal": {
   "fa": "همه‌ی آموخته‌های این دوره را در یک پروژه واقعی جمع می‌کنی: داشبوردی با چهار نمودار در یک صفحه.",
   "en": "You gather everything from this course into one real project: a dashboard with four charts on a single page."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "داشبورد مثل صفحه‌ی ساعت ماشین است: چند نشانگر کوچک که با یک نگاه وضعیت کلی را می‌گویند. در این پروژه یک داشبورد دو در دو می‌سازیم که چهار داستان را هم‌زمان نشان می‌دهد: دمای هفته با نمودار خط، فروش ماه‌ها با میله، رابطه‌ی مطالعه و نمره با پراکنده و توزیع نمره‌ها با هیستوگرام. figsize=(10, 8) هم صفحه را برای تو بزرگ‌تر می‌کند تا چهار نمودار راحت جا شوند.",
     "en": "A dashboard is like the panel of a car: several small gauges that tell the whole situation at one glance. In this project we build a two by two dashboard that shows four stories at the same time: the week temperature with a line, the monthly sales with bars, the study and grade relationship with a scatter, and the grade distribution with a histogram. figsize=(10, 8) makes the page larger so the four charts fit comfortably."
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
     "en": "The address of each cell is like a seat in a cinema: first the row number then the column number, and both start from zero; so ax[1, 1] means row two column two, the bottom right. plt.tight_layout() also adjusts the spacing automatically so titles do not overlap. If you want to keep the result, plt.savefig('dashboard.png') saves the final picture into a file."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "به هر نمودار حتما set_title بده؛ داشبورد بدون عنوان مثل تلویزیون خاموش است، تصویر هست اما معنا نیست.",
     "en": "Give every small chart a set_title; a dashboard without titles is like a TV with no signal, the picture is there but the meaning is not."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "یک داشبورد کوچک با شبکه‌ی یک در دو بساز: در خانه‌ی اول خط نمره‌ها [16, 18, 15, 19] و در خانه‌ی دوم میله‌های فروش [120, 95, 140]. در پایان ax.shape را چاپ کن.",
    "en": "Build a small dashboard with a one by two grid: in the first cell a line of the grades [16, 18, 15, 19] and in the second cell bars of the sales [120, 95, 140]. At the end print ax.shape."
   },
   "hint": {
    "fa": "fig, ax = plt.subplots(1, 2, figsize=(10, 4)) بساز؛ ax[0].plot و ax[1].bar با set_title و در آخر print(ax.shape).",
    "en": "Build fig, ax = plt.subplots(1, 2, figsize=(10, 4)); use ax[0].plot and ax[1].bar with set_title, and finish with print(ax.shape)."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# داشبورد یک در دو من\nfig, ax = plt.subplots(1, 2, figsize=(10, 4))",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(1, 2, figsize=(10, 4))\nax[0].plot([1, 2, 3, 4], [16, 18, 15, 19])\nax[0].set_title('Grades')\nax[1].bar(['Jan', 'Feb', 'Mar'], [120, 95, 140])\nax[1].set_title('Sales')\nplt.tight_layout()\nplt.show()\nprint(ax.shape)",
   "expected": "(2,)"
  },
  "quiz": [
   {
    "q": {
     "fa": "figsize=(10, 8) چه چیزی را تعیین می‌کند؟",
     "en": "What does figsize=(10, 8) determine?"
    },
    "options": [
     {
      "fa": "تعداد نمودارها",
      "en": "The number of charts"
     },
     {
      "fa": "اندازه‌ی صفحه بر حسب اینچ",
      "en": "The page size in inches"
     },
     {
      "fa": "رنگ پس‌زمینه",
      "en": "The background color"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در شبکه‌ی ۲×۲ آدرس ax[1, 1] کدام خانه است؟",
     "en": "In a 2x2 grid which cell is the address ax[1, 1]?"
    },
    "options": [
     {
      "fa": "پایین راست",
      "en": "The bottom right"
     },
     {
      "fa": "بالا چپ",
      "en": "The top left"
     },
     {
      "fa": "بالا راست",
      "en": "The top right"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "plt.tight_layout() چه می‌کند؟",
     "en": "What does plt.tight_layout() do?"
    },
    "options": [
     {
      "fa": "برای هر نمودار شبکه می‌کشد",
      "en": "It draws a grid for each chart"
     },
     {
      "fa": "نمودار را در فایل ذخیره می‌کند",
      "en": "It saves the chart to a file"
     },
     {
      "fa": "فاصله‌ها را منظم می‌کند تا عنوان‌ها روی هم نیفتند",
      "en": "It tidies the spacing so titles do not overlap"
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
     "en": "In a two by two grid the largest address is ax[1, 1]; numbering starts from zero and ax[2, 2] raises an IndexError."
    }
   },
   {
    "bad": "ax[0, 1].bar(['Jan'], [120])\nplt.title('Sales')",
    "why": {
     "fa": "plt.title روی نمودار فعلی می‌نشیند نه روی خانه‌ی دلخواه تو؛ برای هر خانه از ax[0, 1].set_title استفاده کن.",
     "en": "plt.title lands on the current chart, not on the cell you chose; for each cell use ax[0, 1].set_title."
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
   "en": "3D Plots with mpl_toolkits.mplot3d"
  },
  "goal": {
   "fa": "با ماژول mpl_toolkits.mplot3d محور سوم را اضافه می‌کنی و نقاط را در فضای سه‌بعدی می‌کاری.",
   "en": "With the mpl_toolkits.mplot3d module you add the third axis and plant your points in 3D space."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "تا حالا تو روی صفحه‌ای با دو محور کار کردی؛ حالا محور سوم به نام z را اضافه می‌کنیم، مثل این‌که از نقشه‌ی شهری به نقشه‌ی خلبان‌ها برویم که ارتفاع هم دارد. برای این کار Matplotlib ماژولی به نام mpl_toolkits.mplot3d دارد که همراه خودش نصب است. هر نقطه حالا سه عدد می‌خواهد: x و y و z؛ مثل موقعیت یک پرنده در شهر: خیابان، خیابان عرضی و ارتفاع.",
     "en": "Until now you worked on a page with two axes; now we add a third axis named z, like moving from a city map to a pilot map which also has height. For this Matplotlib has a module named mpl_toolkits.mplot3d that comes installed with it. Each point now wants three numbers: x, y and z; like the position of a bird in the city: street, cross street and altitude."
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
     "en": "The command fig.add_subplot(projection='3d') builds a 3D chart inside the page and from then on the same ax works like before, except it takes three inputs. Importing Axes3D is not required in new versions but you see it a lot in older code and writing it does no harm. In the chart above the height of each point is the square of its x, so the points line up on a growing path."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "زاویه‌ی دید را با ax.view_init(elev=20, azim=45) عوض کن؛ elev یعنی از بالا یا پایین نگاه کنی و azim چرخش دور نمودار.",
     "en": "Change the viewing angle with ax.view_init(elev=20, azim=45); elev means looking from above or below and azim is the rotation around the plot."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "پنج نقطه‌ی سه‌بعدی با x=[1, 2, 3, 4, 5] و y=[5, 4, 3, 2, 1] و z=[1, 3, 5, 7, 9] رسم کن و در پایان آخرین مقدار z را چاپ کن.",
    "en": "Draw five 3D points with x=[1, 2, 3, 4, 5] and y=[5, 4, 3, 2, 1] and z=[1, 3, 5, 7, 9], and print the last value of z at the end."
   },
   "hint": {
    "fa": "اول fig = plt.figure() و بعد ax = fig.add_subplot(projection='3d')؛ بعد ax.scatter(x, y, z) و در آخر print(z[-1]).",
    "en": "First fig = plt.figure() and then ax = fig.add_subplot(projection='3d'); then ax.scatter(x, y, z) and finish with print(z[-1])."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\n# نقطه‌ها را در فضا بکار\nx = [1, 2, 3, 4, 5]\ny = [5, 4, 3, 2, 1]",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\n\nx = [1, 2, 3, 4, 5]\ny = [5, 4, 3, 2, 1]\nz = [1, 3, 5, 7, 9]\nfig = plt.figure()\nax = fig.add_subplot(projection='3d')\nax.scatter(x, y, z, c='navy', s=60)\nax.set_xlabel('X')\nax.set_ylabel('Y')\nax.set_zlabel('Z')\nplt.show()\nprint(z[-1])",
   "expected": "9"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای ساختن نمودار سه‌بعدی از کدام ماژول کمک می‌گیریم؟",
     "en": "Which module do we use to build a 3D chart?"
    },
    "options": [
     {
      "fa": "pandas",
      "en": "pandas"
     },
     {
      "fa": "numpy.random",
      "en": "numpy.random"
     },
     {
      "fa": "mpl_toolkits.mplot3d",
      "en": "mpl_toolkits.mplot3d"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "کدام خط یک نمودار سه‌بعدی می‌سازد؟",
     "en": "Which line builds a 3D chart?"
    },
    "options": [
     {
      "fa": "plt.plot3d(x, y, z)",
      "en": "plt.plot3d(x, y, z)"
     },
     {
      "fa": "fig.add_subplot(projection='3d')",
      "en": "fig.add_subplot(projection='3d')"
     },
     {
      "fa": "plt.figure(dimension=3)",
      "en": "plt.figure(dimension=3)"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "ax.set_zlabel('Z') چه می‌کند؟",
     "en": "What does ax.set_zlabel('Z') do?"
    },
    "options": [
     {
      "fa": "نام محور z را می‌نویسد",
      "en": "It names the z axis"
     },
     {
      "fa": "نمودار را می‌چرخاند",
      "en": "It rotates the chart"
     },
     {
      "fa": "رنگ نقاط را عوض می‌کند",
      "en": "It changes the color of points"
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
     "en": "A normal scatter is 2D and reads the third number as the size of the points; first build a 3d axes and then call ax.scatter."
    }
   },
   {
    "bad": "fig.add_subplot(projection='three')",
    "why": {
     "fa": "نام دقیق projection باید رشته‌ی 3d باشد؛ هر اسم دیگری مثل three خطای ValueError می‌دهد.",
     "en": "The exact value of projection must be the string 3d; any other name like three raises a ValueError."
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
   "en": "Animation with FuncAnimation"
  },
  "goal": {
   "fa": "می‌فهمی انیمیشن چگونه ساخته می‌شود و با FuncAnimation یک انیمیشن واقعی می‌سازی و عدد فریم‌هایش را چاپ می‌کنی.",
   "en": "You understand how animation is built and with FuncAnimation you create a real one and print its frame count."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "انیمیشن یعنی فریب دادن چشم با پشت سر هم نشان دادن چند تصویر؛ مثل کتاب‌های کوچکی که ورقشان را با شست ورق می‌زنی و نقاشی شروع به راه رفتن می‌کند. هر تصویر یک frame یا فریم نام دارد. در Matplotlib ابزار FuncAnimation این کار را می‌کند: تو یک تابع update می‌نویسی و FuncAnimation در هر فریم یک بار آن را صدا می‌زند تا نمودار کمی‌کمی تغییر کند.",
     "en": "Animation means tricking the eye by showing several images one after another; like small books whose pages you flip with your thumb and the drawing starts to walk. Each image is called a frame. In Matplotlib the tool FuncAnimation does this job: you write an update function and FuncAnimation calls it once per frame so the chart changes little by little."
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
     "en": "The frames parameter sets the number of images; here we have eight frames and the update function is called eight times with the numbers 0 to 7. interval is the gap between two frames in thousandths of a second; so this animation takes 8 times 200, about one and a half seconds. Keep the anim variable too; if it stays nameless Python cleans it too early and the animation stays empty."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "اول یک نمودار ثابت بکش، بعد با تغییر داده در تابع update همان نمودار را زنده کن؛ انیمیشن خوب همیشه از یک نمودار خوب شروع می‌شود.",
     "en": "First draw a still chart, then bring it to life by changing the data inside the update function; a good animation always starts from a good chart."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "انیمیشن رشد خط را با ۱۲ فریم بساز؛ در هر فریم خط تا همان عدد frame پیش برود و مربع‌ها را بکشد. interval را ۱۵۰ بگذار و در پایان تعداد فریم‌ها و کل زمان بر حسب هزارم ثانیه را چاپ کن.",
    "en": "Build the growing line animation with 12 frames; in each frame the line moves up to that frame number and draws the squares. Set interval to 150 and at the end print the number of frames and the total time in thousandths of a second."
   },
   "hint": {
    "fa": "frames = 12 و interval=150 بگذار؛ انیمیشن را در متغیر anim نگه دار و در آخر print(frames) و print(frames * 150) بنویس.",
    "en": "Set frames = 12 and interval=150; keep the animation in the anim variable and finish with print(frames) and print(frames * 150)."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfrom matplotlib.animation import FuncAnimation\n\n# انیمیشن را با دوازده فریم بساز\nfig, ax = plt.subplots()",
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfrom matplotlib.animation import FuncAnimation\n\nfig, ax = plt.subplots()\nline, = ax.plot([], [])\nax.set_xlim(0, 12)\nax.set_ylim(0, 150)\n\ndef update(frame):\n    xs = list(range(frame + 1))\n    ys = [n * n for n in xs]\n    line.set_data(xs, ys)\n    return line,\n\nframes = 12\nanim = FuncAnimation(fig, update, frames=frames, interval=150)\nplt.show()\nprint(frames)\nprint(frames * 150)",
   "expected": "12\n1800"
  },
  "quiz": [
   {
    "q": {
     "fa": "FuncAnimation در واقع چه می‌کند؟",
     "en": "What does FuncAnimation really do?"
    },
    "options": [
     {
      "fa": "در هر فریم یک بار تابع update را صدا می‌زند",
      "en": "It calls the update function once per frame"
     },
     {
      "fa": "همه‌ی نمودارها را پاک می‌کند",
      "en": "It deletes all the charts"
     },
     {
      "fa": "فقط یک نمودار ثابت می‌کشد",
      "en": "It only draws one still chart"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در FuncAnimation معنی interval=150 چیست؟",
     "en": "In FuncAnimation what does interval=150 mean?"
    },
    "options": [
     {
      "fa": "۱۵۰ فریم",
      "en": "150 frames"
     },
     {
      "fa": "۱۵۰ هزارم ثانیه فاصله بین فریم‌ها",
      "en": "150 thousandths of a second between frames"
     },
     {
      "fa": "۱۵۰ نقطه روی خط",
      "en": "150 points on the line"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "تابع update در هر بار صدا زدن چه چیزی می‌گیرد؟",
     "en": "What does the update function receive on each call?"
    },
    "options": [
     {
      "fa": "یک رنگ تصادفی",
      "en": "A random color"
     },
     {
      "fa": "نام شکل",
      "en": "The name of the figure"
     },
     {
      "fa": "شماره‌ی فریم از صفر",
      "en": "The frame number starting from zero"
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
     "en": "An animation not kept in a variable is deleted right after it is built; put it in a variable like anim."
    }
   },
   {
    "bad": "ax.set_data(xs, ys)",
    "why": {
     "fa": "set_data مال خط است نه محور؛ خط را با line, = ax.plot([], []) جدا کن و بعد line.set_data را صدا بزن.",
     "en": "set_data belongs to the line, not the axes; separate the line with line, = ax.plot([], []) and then call line.set_data."
    }
   }
  ]
 },
 {
  "id": "mpl-13-box-violin",
  "library": "matplotlib",
  "level": "beginner",
  "order": 13,
  "minutes": 12,
  "tags": [
   "boxplot",
   "violin",
   "distribution"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.boxplot.html",
  "title": {
   "fa": "نمودار جعبه‌ای و ویولن",
   "en": "Box and Violin Plots"
  },
  "goal": {
   "fa": "در پایان این درس با boxplot چارک‌ها و پرت‌ها را می‌بینی، چارک‌ها را با percentile حساب می‌کنی و با violinplot شکل توزیع را نشان می‌دهی.",
   "en": "By the end of this lesson you see quartiles and outliers with boxplot, compute quartiles with percentile and show a distribution's shape with violinplot."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "جعبه مثل خلاصهٔ رتبه‌بندی است: خط وسط = میانه، لبه‌های جعبه = چارک ۱ و ۳، و خط‌های بیرونی («سبیل») بازهٔ معمول. نقطه‌های جدا از سبیل، پرت (outlier) هستند — همان داده‌های مشکوک که قبل از تصمیم‌گیری باید بررسی شوند.",
     "en": "The box is a summary of ranking: the middle line is the median, the box edges are quartiles 1 and 3, and the outer lines ('whiskers') are the usual range. Points beyond the whiskers are outliers — the suspicious data you must investigate before deciding."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "ویولن مثل جعبه است اما به‌جای خلاصه، «پیکر توزیع» را نشان می‌دهد: هرجا پهن‌تر است، داده در آن حوالی بیشتر است. برای گزارش مدیریتی جعبه کافی است؛ برای کشف دو-قله‌ای بودن توزیع، ویولن وضوحش بیشتر است.",
     "en": "A violin is like a box but instead of a summary it shows the 'body of the distribution': wider means more data around there. For a management report the box is enough; for discovering a two-hump distribution the violin is clearer."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nimport numpy as np\n\ndata = [12, 15, 11, 18, 22, 20, 17]\nplt.boxplot(data)\nplt.show()",
    "out": null
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: با percentile(data, [25, 75]) همان لبه‌های جعبه را عددي می‌بینی؛ میانه هم percentile(data, 50) است.",
     "en": "Tip: percentile(data, [25, 75]) gives the box edges as numbers; the median is percentile(data, 50)."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\ndata = [12, 15, 11, 18, 22, 20, 17]\nprint(len(data))\nprint(np.median(data))\nq1, q3 = np.percentile(data, [25, 75])\nprint(q1, q3)",
    "out": "7\n17.0\n13.5 19.0"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای نمره‌های [8, 9, 15, 16, 17, 18, 19, 20] میانه و چارک‌ها را چاپ کن و IQR (تفاضل q3 و q1) را حساب کن.",
    "en": "For the scores [8, 9, 15, 16, 17, 18, 19, 20] print the median and quartiles and compute the IQR (q3 - q1)."
   },
   "starter": "import numpy as np\ns = [8, 9, 15, 16, 17, 18, 19, 20]\nq1, q3 = np.percentile(s, [25, 75])\n# print median, q1, q3 and IQR\n",
   "hint": {
    "fa": "سه print: np.median(s)؛ بعد q1 و q3؛ آخرش q3 - q1.",
    "en": "Three prints: np.median(s); then q1 and q3; finally q3 - q1."
   },
   "solution": "import numpy as np\ns = [8, 9, 15, 16, 17, 18, 19, 20]\nq1, q3 = np.percentile(s, [25, 75])\nprint(np.median(s))\nprint(q1, q3)\nprint(q3 - q1)",
   "expected": "16.5\n13.5 18.25\n4.75"
  },
  "quiz": [
   {
    "q": {
     "fa": "خط وسط جعبه چه چیزی است؟",
     "en": "What is the middle line of the box?"
    },
    "options": [
     {
      "fa": "میانه",
      "en": "the median"
     },
     {
      "fa": "میانگین",
      "en": "the mean"
     },
     {
      "fa": "بیشینه",
      "en": "the max"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "نقطه‌های بیرون از سبیل چه نام دارند؟",
     "en": "What are the points beyond the whiskers called?"
    },
    "options": [
     {
      "fa": "پرت (outlier)",
      "en": "outliers"
     },
     {
      "fa": "میانه",
      "en": "the median"
     },
     {
      "fa": "چارک",
      "en": "quartiles"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "پهنای ویولن چه معنایی دارد؟",
     "en": "What does the violin's width mean?"
    },
    "options": [
     {
      "fa": "داده در آن حوالی متراکم‌تر است",
      "en": "more data concentrates there"
     },
     {
      "fa": "عدد بزرگ‌تر است",
      "en": "the number is bigger"
     },
     {
      "fa": "هیچ معنایی ندارد",
      "en": "it means nothing"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "plt.boxplot(data) با data خالی",
    "why": {
     "fa": "با لیست خالی خطا می‌گیری؛ حداقل یک مقدار لازم است. دادهٔ NaN هم جعبه را می‌شکند — اول پاک‌سازی کن.",
     "en": "An empty list errors; at least one value is required. NaN data breaks the box too — clean first."
    }
   }
  ]
 },
 {
  "id": "mpl-14-errorbar",
  "library": "matplotlib",
  "level": "beginner",
  "order": 14,
  "minutes": 12,
  "tags": [
   "errorbar",
   "uncertainty"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.errorbar.html",
  "title": {
   "fa": "نمودار خطا: صادق‌باش",
   "en": "Error Bars: Be Honest"
  },
  "goal": {
   "fa": "در پایان این درس اندازهٔ عدم‌قطعیت را با errorbar رسم می‌کنی، بازهٔ بالا/پایین را با NumPy حساب می‌کنی و می‌فهمی چرا نمودار بی‌خطا گاهی دروغ است.",
   "en": "By the end of this lesson you draw uncertainty with errorbar, compute upper/lower bounds with NumPy and understand why a chart without errors sometimes lies."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "هر اندازه‌گیری خطا دارد: دماسنج نیم‌درجه خطا، نظرسنجی حاشیهٔ آماری. errorbar روی هر نقطه یک خط عمودی می‌کشد که می‌گوید «مقدار واقعی بین این دو است». نموداری که این بازه را پنهان کند، بیننده را به بیش‌اطمینانی می‌کشاند.",
     "en": "Every measurement carries error: a thermometer off by half a degree, a survey's statistical margin. errorbar draws a vertical line on each point saying 'the true value lies between these two'. A chart hiding this interval pushes the viewer into overconfidence."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "yerr یک آرایه است به همان طول داده: هر عضو می‌گوید «خطا چقدر». بازهٔ پایین = y - err و بازهٔ بالا = y + err؛ این دو را قبل از رسم حساب کن تا بفهمی نمودار دقیقاً چه می‌کشد. capsize=4 سر خط‌ها را کلاه‌دار می‌کند تا خواناتر شود.",
     "en": "yerr is an array as long as the data: each member says 'how big is the error'. Lower bound = y - err and upper bound = y + err; compute both before plotting to know exactly what the chart draws. capsize=4 caps the lines for readability."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nimport numpy as np\n\nx = np.array([1, 2, 3])\ny = np.array([10, 12, 11])\nerr = np.array([1, 2, 1.5])\nplt.errorbar(x, y, yerr=err, capsize=4)\nplt.show()",
    "out": null
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: اگر خطا بالا و پایین متفاوت است، yerr را به‌صورت آرایهٔ دو سطری بده: yerr=[err_low, err_high] — برای فاصلهٔ اطمینان نامتقارن عالی است.",
     "en": "Tip: if the error differs up and down, pass yerr as a two-row array: yerr=[err_low, err_high] — great for asymmetric confidence intervals."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\ny = np.array([10, 12, 11])\nerr = np.array([1, 2, 1.5])\nprint(y - err)\nprint(y + err)",
    "out": "[ 9.  10.   9.5]\n[11.  14.  12.5]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای میانگین‌های [20, 21, 19] با خطاهای [1, 1.5, 2] بازهٔ پایین و بالا را چاپ کن و نمودار errorbar با capsize=3 رسم کن.",
    "en": "For the means [20, 21, 19] with errors [1, 1.5, 2] print the lower and upper bounds and draw the errorbar chart with capsize=3."
   },
   "starter": "import numpy as np\nimport matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\ny = np.array([20, 21, 19])\nerr = np.array([1, 1.5, 2])\n# print lower, upper; then errorbar(x=[1,2,3], y, yerr, capsize=3) + show\n",
   "hint": {
    "fa": "print(y - err) و print(y + err) بعد plt.errorbar([1, 2, 3], y, yerr=err, capsize=3) و plt.show().",
    "en": "print(y - err) and print(y + err) then plt.errorbar([1, 2, 3], y, yerr=err, capsize=3) and plt.show()."
   },
   "solution": "import numpy as np\nimport matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\ny = np.array([20, 21, 19])\nerr = np.array([1, 1.5, 2])\nprint(y - err)\nprint(y + err)\nplt.errorbar([1, 2, 3], y, yerr=err, capsize=3)\nplt.show()",
   "expected": "[19.  19.5 17. ]\n[21.  22.5 21. ]"
  },
  "quiz": [
   {
    "q": {
     "fa": "yerr چه چیزی را تعیین می‌کند؟",
     "en": "What does yerr define?"
    },
    "options": [
     {
      "fa": "اندازهٔ عدم‌قطعیت عمودی هر نقطه",
      "en": "each point's vertical uncertainty"
     },
     {
      "fa": "رنگ خط",
      "en": "the line color"
     },
     {
      "fa": "عنوان نمودار",
      "en": "the chart title"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "بازهٔ بالا چگونه حساب می‌شود؟",
     "en": "How is the upper bound computed?"
    },
    "options": [
     {
      "fa": "y + err",
      "en": "y + err"
     },
     {
      "fa": "y - err",
      "en": "y - err"
     },
     {
      "fa": "y * err",
      "en": "y * err"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "capsize چه می‌کند؟",
     "en": "What does capsize do?"
    },
    "options": [
     {
      "fa": "سر خط‌های خطا را کلاه‌دار می‌کند",
      "en": "caps the error bar ends"
     },
     {
      "fa": "نمودار را کوچک می‌کند",
      "en": "shrinks the chart"
     },
     {
      "fa": "خطا را صفر می‌کند",
      "en": "zeroes the error"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "plt.errorbar(x, y, yerr=[1, 2]) وقتی y سه عضو دارد",
    "why": {
     "fa": "طول yerr باید با طول y برابر باشد؛ وگرنه ValueError می‌گیری. هر نقطه خطای خودش را دارد.",
     "en": "yerr's length must match y's; otherwise ValueError. Every point carries its own error."
    }
   }
  ]
 },
 {
  "id": "mpl-15-imshow-contour",
  "library": "matplotlib",
  "level": "beginner",
  "order": 15,
  "minutes": 12,
  "tags": [
   "imshow",
   "contour",
   "image"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.imshow.html",
  "title": {
   "fa": "تصویر و خطوط تراز",
   "en": "Images and Contour Lines"
  },
  "goal": {
   "fa": "در پایان این درس یک آرایه دوبعدی را با imshow به‌صورت تصویر می‌بینی، با contour خطوط تراز می‌کشی و می‌فهمی هر پیکسل چه چیزی است.",
   "en": "By the end of this lesson you view a 2-D array as an image with imshow, draw level lines with contour and understand what a pixel is."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "هر تصویر دیجیتال یک آرایهٔ دوبعدی (یا سه‌بعدی برای رنگ) است؛ imshow همان آرایه را رنگ می‌کند: عدد بزرگ = رنگ روشن‌تر (در نقشهٔ رنگی پیش‌فرض). تپش‌قلب، نقشهٔ حرارتی وب‌سایت، نقشهٔ بارش — همه با همین یک دستور رسم می‌شوند.",
     "en": "Every digital image is a 2-D array (3-D for color); imshow paints that array: bigger number = brighter color (in the default map). Heartbeats, website heatmaps, rainfall maps — all drawn with this one command."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "contour خطوط هم‌ارتفاع می‌کشد — مثل نقشهٔ کوهستان که «۲۰۰ متر» نوشته‌ها دارد. contourf بین خطوط را پر می‌کند. برای دادهٔ علمی، ترکیب imshow + contour مربوطه، خوانایی را بالا می‌برد: پس‌زمینهٔ رنگی + خطوط مرزی دقیق.",
     "en": "contour draws equal-level lines — like a mountain map with '200 m' labels. contourf fills between the lines. For scientific data, combining imshow + matching contour lifts readability: a colorful background plus precise boundary lines."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nimport numpy as np\n\nimg = np.array([[0, 50], [100, 255]])\nplt.imshow(img, cmap='gray')\nplt.show()",
    "out": null
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: مبدأ مختصات تصویر بالا-چپ است نه پایین-چپ؛ سطر اول آرایه، بالای تصویر است. برای برگرداندن، origin='lower' بده.",
     "en": "Tip: the image's origin is top-left, not bottom-left; the array's first row is the image's top. To flip, pass origin='lower'."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nimg = np.array([[0, 50], [100, 255]])\nprint(img.shape)\nprint(img.max())",
    "out": "(2, 2)\n255"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "آرایهٔ ۳×۳ از ۰ تا ۸ بساز (reshape)، شکل و بیشینه‌اش را چاپ کن و با imshow و cmap='viridis' نمایش بده.",
    "en": "Build a 3-by-3 array from 0 to 8 (reshape), print its shape and max, then display it with imshow and cmap='viridis'."
   },
   "starter": "import numpy as np\nimport matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nimg = np.arange(9).reshape(3, 3)\n# print shape and max, then imshow(img, cmap='viridis') + show\n",
   "hint": {
    "fa": "print(img.shape) و print(img.max()) بعد plt.imshow(img, cmap='viridis') و plt.show().",
    "en": "print(img.shape) and print(img.max()) then plt.imshow(img, cmap='viridis') and plt.show()."
   },
   "solution": "import numpy as np\nimport matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nimg = np.arange(9).reshape(3, 3)\nprint(img.shape)\nprint(img.max())\nplt.imshow(img, cmap='viridis')\nplt.show()",
   "expected": "(3, 3)\n8"
  },
  "quiz": [
   {
    "q": {
     "fa": "imshow چه چیزی را نمایش می‌دهد؟",
     "en": "What does imshow display?"
    },
    "options": [
     {
      "fa": "آرایهٔ دوبعدی را به‌صورت تصویر",
      "en": "a 2-D array as an image"
     },
     {
      "fa": "لیست را به‌صورت نمودار خطی",
      "en": "a list as a line chart"
     },
     {
      "fa": "دیتابیس را",
      "en": "a database"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "مبدأ تصویر در matplotlib کجاست؟",
     "en": "Where is the image origin in matplotlib?"
    },
    "options": [
     {
      "fa": "بالا-چپ",
      "en": "top-left"
     },
     {
      "fa": "پایین-چپ",
      "en": "bottom-left"
     },
     {
      "fa": "وسط",
      "en": "the center"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "contour چه می‌کشد؟",
     "en": "What does contour draw?"
    },
    "options": [
     {
      "fa": "خطوط هم‌ارتفاع",
      "en": "equal-level lines"
     },
     {
      "fa": "میله‌ها",
      "en": "bars"
     },
     {
      "fa": "دایره‌ها",
      "en": "pies"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "plt.imshow([1, 2, 3])",
    "why": {
     "fa": "imshow به آرایهٔ دوبعدی نیاز دارد؛ لیست یک‌بعدی TypeError می‌دهد. reshape کن یا محورها را مشخص کن.",
     "en": "imshow needs a 2-D array; a 1-D list raises TypeError. Reshape it or specify axes."
    }
   }
  ]
 },
 {
  "id": "mpl-16-grid-spines",
  "library": "matplotlib",
  "level": "beginner",
  "order": 16,
  "minutes": 12,
  "tags": [
   "grid",
   "spines",
   "style"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://matplotlib.org/stable/api/spines_api.html",
  "title": {
   "fa": "شبکه و قاب نمودار",
   "en": "Grid and Spines"
  },
  "goal": {
   "fa": "در پایان این درس با grid خطوط راهنما می‌ساز، قاب اضافی (spine) را خاموش می‌کنی و محورها را با set_xlim تنظیم می‌کنی.",
   "en": "By the end of this lesson you add guide lines with grid, turn off extra spines and set axes with set_xlim."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "حاشیه‌های چهارگانهٔ نمودار «spine» نام دارند. پیش‌فرض هر چهار طرف قاب دارد؛ اما نمودار تمیز معمولاً قاب بالا و راست را خاموش می‌کند: ax.spines['top'].set_visible(False). شبکهٔ نقطه‌چین هم خواندن مقدارها را آسان می‌کند: ax.grid(alpha=0.3).",
     "en": "The four borders of a chart are called 'spines'. The default draws all four; a clean chart usually switches off the top and right: ax.spines['top'].set_visible(False). A faint dotted grid makes reading values easier: ax.grid(alpha=0.3)."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "matplotlib دو لایه دارد: plt (روی‌حال سریع) و ax (شئ‌گرا). برای styleهای حرفه‌ای لایهٔ ax بهتر است چون هر تنظیم دقیقاً روی یک نمودار می‌رود. set_xlim و set_ylim هم بازهٔ محور را قفل می‌کنند تا مقایسهٔ دو نمودار منصفانه شود.",
     "en": "matplotlib has two layers: plt (fast, imperative) and ax (object-oriented). For professional styles the ax layer is better because every setting lands on exactly one chart. set_xlim and set_ylim lock the axis range so two charts compare fairly."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [2, 4, 3])\nax.grid(alpha=0.3)\nax.spines['top'].set_visible(False)\nax.spines['right'].set_visible(False)\nax.set_xlim(0, 4)\nplt.show()",
    "out": null
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: کل این سبک با یک خط هم می‌شود: plt.style.use('seaborn-v0_8-whitegrid') — اما دانستن دستی‌ها برای زمانی است که استایل کافی نباشد.",
     "en": "Tip: the whole style can be one line: plt.style.use('seaborn-v0_8-whitegrid') — but knowing the manual knobs matters when styles are not enough."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.set_xlim(0, 10)\nprint(ax.get_xlim()[0] == 0, ax.get_xlim()[1] == 10)\nax.spines['top'].set_visible(False)\nprint(ax.spines['top'].get_visible(), ax.spines['bottom'].get_visible())",
    "out": "True True\nFalse True"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "نموداری بساز که شبکه با alpha=0.2 داشته باشد، قاب بالا و راست خاموش باشد و set_ylim(0, 12)؛ بعد با get_ylim چاپ کن که بازه درست است.",
    "en": "Build a chart with grid alpha=0.2, top and right spines off and set_ylim(0, 12); then verify the range with get_ylim and print it."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2], [3, 9])\n# grid alpha=0.2, hide top/right spines, set_ylim(0, 12)\n# print ax.get_ylim()[1] == 12\n",
   "hint": {
    "fa": "ax.grid(alpha=0.2)، دو set_visible(False)، ax.set_ylim(0, 12) و print(ax.get_ylim()[1] == 12).",
    "en": "ax.grid(alpha=0.2), two set_visible(False) calls, ax.set_ylim(0, 12) and print(ax.get_ylim()[1] == 12)."
   },
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2], [3, 9])\nax.grid(alpha=0.2)\nax.spines['top'].set_visible(False)\nax.spines['right'].set_visible(False)\nax.set_ylim(0, 12)\nprint(ax.get_ylim()[1] == 12)",
   "expected": "True"
  },
  "quiz": [
   {
    "q": {
     "fa": "چهار حاشیهٔ نمودار چه نام دارند؟",
     "en": "What are the chart's four borders called?"
    },
    "options": [
     {
      "fa": "spines",
      "en": "spines"
     },
     {
      "fa": "grids",
      "en": "grids"
     },
     {
      "fa": "ticks",
      "en": "ticks"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "alpha=0.3 در grid چه می‌کند؟",
     "en": "What does alpha=0.3 do in grid?"
    },
    "options": [
     {
      "fa": "خطوط شبکه را کم‌رنگ می‌کند",
      "en": "makes the grid lines faint"
     },
     {
      "fa": "خطوط را ضخیم می‌کند",
      "en": "makes lines thicker"
     },
     {
      "fa": "شبکه را خاموش می‌کند",
      "en": "turns the grid off"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چرا set_ylim برای مقایسه مهم است؟",
     "en": "Why is set_ylim important for comparison?"
    },
    "options": [
     {
      "fa": "دو نمودار با مقیاس یکسان منصفانه مقایسه می‌شوند",
      "en": "two charts compare fairly at the same scale"
     },
     {
      "fa": "نمودار زیباتر می‌شود",
      "en": "the chart gets prettier"
     },
     {
      "fa": "فایل کوچک‌تر می‌شود",
      "en": "the file gets smaller"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "ax.spines['top'].visible = False",
    "why": {
     "fa": "visible ویژگی مستقیم نیست؛ باید متد set_visible(False) صدا بزنی، وگرنه AttributeError می‌گیری.",
     "en": "visible is not a direct attribute; call the set_visible(False) method or you get AttributeError."
    }
   }
  ]
 },
 {
  "id": "mpl-17-annotate",
  "library": "matplotlib",
  "level": "beginner",
  "order": 17,
  "minutes": 12,
  "tags": [
   "annotate",
   "text",
   "arrow"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.annotate.html",
  "title": {
   "fa": "حاشیه‌نویسی و فلش",
   "en": "Annotations and Arrows"
  },
  "goal": {
   "fa": "در پایان این درس نقطهٔ مهم نمودار را با annotate و فلش نشانه‌گذاری می‌کنی و متن ساده را با ax.text می‌گذاری.",
   "en": "By the end of this lesson you mark a chart's key point with annotate and an arrow, and place plain text with ax.text."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نمودار بی‌حاشیه‌نویسی مثل خبر بی‌تیتر است. annotate دو مختصات دارد: xy نقطهٔ هدف (نوک فلش) و xytext جای متن؛ arrowprops هم فلش بین آن دو را می‌کشد. «قلهٔ فروش»، «شروع افت» — هر قصهٔ داده با یک annotate روایت می‌شود.",
     "en": "A chart without annotation is like a news story without a headline. annotate takes two coordinates: xy is the target point (arrow tip) and xytext is where the text sits; arrowprops draws the arrow between them. 'sales peak', 'decline starts' — every data story is told with one annotate."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "برای متن ساده بدون فلش، ax.text(x, y, 'متن') کافی است و ax.text با سطرها هم کار می‌کند (\\n). قانون طلا: حاشیه‌نویسی کم اما هدفمند؛ اگر همه‌جا فلش بگذاری، هیچ‌چیز برجسته نمی‌ماند.",
     "en": "For plain text without an arrow, ax.text(x, y, 'text') is enough, and it handles newlines (\\n). Golden rule: few but purposeful annotations; arrow everywhere means nothing stands out."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [2, 8, 5])\nax.annotate('peak', xy=(2, 8), xytext=(3, 9), arrowprops=dict(arrowstyle='->'))\nplt.show()",
    "out": null
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برای عنوان کلی، ax.set_title بهتر از text است چون در گزارش‌های خودکار جای ثابت دارد و RTL هم درست مدیریت می‌شود.",
     "en": "Tip: for a general title, ax.set_title beats text because it has a fixed slot in automated reports and handles RTL properly too."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.annotate('peak', xy=(2, 8), xytext=(3, 9))\ntexts = ax.texts\nprint(len(texts))\nprint(texts[0].get_text())",
    "out": "1\npeak"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "روی نمودار [1, 9, 2] نقطهٔ اوج را با annotate و متن 'top' نشانه‌گذاری کن (xy=(2, 9), xytext=(3, 10)) و بعد تعداد متن‌های روی محور را چاپ کن.",
    "en": "Mark the peak of [1, 9, 2] with annotate and the text 'top' (xy=(2, 9), xytext=(3, 10)), then print how many texts sit on the axes."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [1, 9, 2])\n# annotate 'top' at xy=(2, 9), xytext=(3, 10)\n# print len(ax.texts)\n",
   "hint": {
    "fa": "ax.annotate('top', xy=(2, 9), xytext=(3, 10)) بعد print(len(ax.texts)).",
    "en": "ax.annotate('top', xy=(2, 9), xytext=(3, 10)) then print(len(ax.texts))."
   },
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [1, 9, 2])\nax.annotate('top', xy=(2, 9), xytext=(3, 10))\nprint(len(ax.texts))",
   "expected": "1"
  },
  "quiz": [
   {
    "q": {
     "fa": "xy در annotate کجاست؟",
     "en": "Where is xy in annotate?"
    },
    "options": [
     {
      "fa": "نقطهٔ هدف فلش",
      "en": "the arrow's target point"
     },
     {
      "fa": "جای متن",
      "en": "the text location"
     },
     {
      "fa": "عنوان نمودار",
      "en": "the chart title"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "برای متن ساده بدون فلش از چه استفاده می‌کنیم؟",
     "en": "What do we use for plain text without an arrow?"
    },
    "options": [
     {
      "fa": "ax.text",
      "en": "ax.text"
     },
     {
      "fa": "ax.grid",
      "en": "ax.grid"
     },
     {
      "fa": "plt.show",
      "en": "plt.show"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "قانون حاشیه‌نویسی خوب چیست؟",
     "en": "What is the rule for good annotation?"
    },
    "options": [
     {
      "fa": "کم اما هدفمند",
      "en": "few but purposeful"
     },
     {
      "fa": "هرچه بیشتر بهتر",
      "en": "the more the better"
     },
     {
      "fa": "فقط رنگی",
      "en": "only colorful ones"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "ax.annotate('peak', xy=(2, 8)) با xy خارج از بازهٔ محور",
    "why": {
     "fa": "خطا نمی‌دهد اما بیرون از کادر افتاد و دیده نمی‌شود؛ متن را با xytext داخل بازه بگذار یا بازهٔ محور را گسترش بده.",
     "en": "It does not error but lands outside the frame and becomes invisible; keep the text inside the range with xytext or widen the axes."
    }
   }
  ]
 },
 {
  "id": "mpl-18-savefig",
  "library": "matplotlib",
  "level": "beginner",
  "order": 18,
  "minutes": 12,
  "tags": [
   "savefig",
   "export"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.savefig.html",
  "title": {
   "fa": "ذخیرهٔ نمودار در فایل",
   "en": "Saving Charts to Files"
  },
  "goal": {
   "fa": "در پایان این درس نمودار را با savefig به PNG و SVG ذخیره می‌کنی، dpi را تنظیم می‌کنی و bbox_inches='tight' را برای برش سفیدکاری می‌شناسی.",
   "en": "By the end of this lesson you save a chart to PNG and SVG with savefig, tune dpi and know bbox_inches='tight' for trimming whitespace."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نموداری که ذخیره نشود فقط روی صفحهٔ تو زندگی می‌کند. fig.savefig('chart.png') فایل می‌سازد؛ پسوند پسوند تعیین‌کنندهٔ فرمت است: png تصویر، svg برداری (بی‌نهایت بزرگ‌شو)، pdf برای گزارش چاپی. dpi کیفیت PNG را می‌سازد: 100 برای وب، 300 برای چاپ.",
     "en": "A chart that is not saved lives only on your screen. fig.savefig('chart.png') creates the file; the extension picks the format: png raster, svg vector (infinite zoom), pdf for print reports. dpi sets PNG quality: 100 for web, 300 for print."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "bbox_inches='tight' حاشیهٔ سفید اضافی را قیچی می‌کند — نمودار دقیقاً به اندازهٔ محتوایش می‌شود. برای گزارش خودکار این سه پارامتر کافی است: savefig(name, dpi=150, bbox_inches='tight'). یادت باشد savefig را قبل از show صدا بزنی.",
     "en": "bbox_inches='tight' scissors the extra white margin — the chart becomes exactly as big as its content. For automated reports these three parameters are enough: savefig(name, dpi=150, bbox_inches='tight'). Remember: call savefig BEFORE show."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2], [3, 4])\nfig.savefig('/tmp/fig.png', dpi=100)\nimport os\nprint(os.path.exists('/tmp/fig.png'), os.path.getsize('/tmp/fig.png') > 0)",
    "out": "True True"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: در playground این سایت فایل در حافظهٔ مرورگر می‌رود؛ روی کامپیوتر خودت همان جا می‌ماند که مسیرش را دادی. transparent=True پس‌زمینهٔ شفاف می‌سازد — برای اسلاید تیره عالی است.",
     "en": "Tip: in this site's playground the file lands in browser memory; on your own computer it stays where you pointed. transparent=True gives a see-through background — perfect for dark slides."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2], [3, 4])\nfig.savefig('/tmp/v.svg')\nimport os\nprint(os.path.exists('/tmp/v.svg'))\nprint(open('/tmp/v.svg').read()[:4])",
    "out": "True\n<?xm"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "نمودار میله‌ای [4, 7] را با dpi=120 در /tmp/bars.png ذخیره کن و بچاپ کن که فایل وجود دارد و اندازه‌اش بزرگ‌تر از صفر است.",
    "en": "Save the bar chart [4, 7] to /tmp/bars.png with dpi=120 and print that the file exists and is larger than zero."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nimport os\nfig, ax = plt.subplots()\nax.bar(['a', 'b'], [4, 7])\n# savefig dpi=120, then print exists and size > 0\n",
   "hint": {
    "fa": "fig.savefig('/tmp/bars.png', dpi=120) بعد print(os.path.exists('/tmp/bars.png'), os.path.getsize('/tmp/bars.png') > 0).",
    "en": "fig.savefig('/tmp/bars.png', dpi=120) then print(os.path.exists('/tmp/bars.png'), os.path.getsize('/tmp/bars.png') > 0)."
   },
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nimport os\nfig, ax = plt.subplots()\nax.bar(['a', 'b'], [4, 7])\nfig.savefig('/tmp/bars.png', dpi=120)\nprint(os.path.exists('/tmp/bars.png'), os.path.getsize('/tmp/bars.png') > 0)",
   "expected": "True True"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام فرمت برداری و بی‌نهایت بزرگ‌شو است؟",
     "en": "Which format is vector and infinitely scalable?"
    },
    "options": [
     {
      "fa": "SVG",
      "en": "SVG"
     },
     {
      "fa": "PNG",
      "en": "PNG"
     },
     {
      "fa": "JPG",
      "en": "JPG"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "bbox_inches='tight' چه می‌کند؟",
     "en": "What does bbox_inches='tight' do?"
    },
    "options": [
     {
      "fa": "حاشیهٔ سفید اضافی را می‌برید",
      "en": "trims the extra white margin"
     },
     {
      "fa": "کیفیت را کم می‌کند",
      "en": "lowers quality"
     },
     {
      "fa": "فایل را رمز می‌کند",
      "en": "encrypts the file"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "savefig را کجا صدا بزنیم؟",
     "en": "When should savefig be called?"
    },
    "options": [
     {
      "fa": "قبل از show",
      "en": "before show"
     },
     {
      "fa": "بعد از show",
      "en": "after show"
     },
     {
      "fa": "فرقی ندارد",
      "en": "it makes no difference"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "plt.savefig('/tmp/x.png') بعد از plt.show()",
    "why": {
     "fa": "بعد از show نمودار پاک می‌شود و فایل خالی/خطا می‌گیری؛ ترتیب: رسم → savefig → show.",
     "en": "After show the figure is cleared and you get an empty file/error; order: draw -> savefig -> show."
    }
   }
  ]
 },
 {
  "id": "mpl-19-twinx",
  "library": "matplotlib",
  "level": "beginner",
  "order": 19,
  "minutes": 12,
  "tags": [
   "twinx",
   "two-axes"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.twinx.html",
  "title": {
   "fa": "دو محور y با twinx",
   "en": "Two y-Axes with twinx"
  },
  "goal": {
   "fa": "در پایان این درس با twinx محور دوم می‌سازی، دو واحد مختلف را روی یک نمودار مقایسه می‌کنی و برای هر خط رنگ جدا می‌گذاری.",
   "en": "By the end of this lesson you build a second axis with twinx, compare two different units on one chart and give each line its own color."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "دما (۲۰ درجه) و فروش (۲۰٬۰۰۰ تومان) را روی یک محور نکش — فروش همه را می‌بلعد. ax2 = ax1.twinx() محور دوم راست را می‌سازد که محور x مشترک دارد؛ هر خط با محور y خودش. نتیجه: مقایسهٔ «شکل روند» ممکن می‌شود بدون قربانی‌کردن مقیاس.",
     "en": "Do not draw temperature (20 degrees) and sales (20,000 toman) on one axis — sales swallows everything. ax2 = ax1.twinx() builds a second right axis sharing the same x; each line gets its own y. Result: comparing 'trend shape' becomes possible without sacrificing scale."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "سه قانون twinx: رنگ هر خط را صریح بده (color='#22d3ee') تا معلوم باشد کدام به کدام محور است؛ legend را دستی ترکیب کن (از خطوط هر دو محور) و برچسب هر محور را با set_ylabel جدا بنویس.",
     "en": "Three twinx rules: give each line an explicit color (color='#22d3ee') so it is clear which axis it belongs to; combine the legend manually (from both axes' lines); and label each axis separately with set_ylabel."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax1 = plt.subplots()\nax2 = ax1.twinx()\nax1.plot([1, 2, 3], [20, 21, 22], color='#f59e0b')\nax2.plot([1, 2, 3], [100, 250, 180], color='#22d3ee')\nax1.set_ylabel('temp')\nax2.set_ylabel('sales')\nplt.show()",
    "out": null
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: twiny هم هست: محور دوم بالای نمودار با محور y مشترک — برای «عمق چاه در متر و فوت» کاربرد دارد.",
     "en": "Tip: there is also twiny: a second axis on top sharing the y — handy for 'well depth in meters and feet'."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax1 = plt.subplots()\nax2 = ax1.twinx()\nax2.set_ylabel('second axis')\nprint(ax2.yaxis.get_label().get_text())\nprint(ax1.figure is ax2.figure)",
    "out": "second axis\nTrue"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با twinx دما [20, 22] روی ax1 و رطوبت [60, 55] روی ax2 بکش؛ عنوان محور دوم 'humidity' بگذار و چاپ کن؛ بعد بگو هر دو روی یک figure هستند (True/False).",
    "en": "With twinx draw temp [20, 22] on ax1 and humidity [60, 55] on ax2; label the second axis 'humidity', print it, and say whether both share one figure (True/False)."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax1 = plt.subplots()\nax2 = ax1.twinx()\nax1.plot([1, 2], [20, 22])\nax2.plot([1, 2], [60, 55])\n# label ax2 'humidity', print it, print ax1.figure is ax2.figure\n",
   "hint": {
    "fa": "ax2.set_ylabel('humidity') بعد print(ax2.yaxis.get_label().get_text()) و print(ax1.figure is ax2.figure).",
    "en": "ax2.set_ylabel('humidity') then print(ax2.yaxis.get_label().get_text()) and print(ax1.figure is ax2.figure)."
   },
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, ax1 = plt.subplots()\nax2 = ax1.twinx()\nax1.plot([1, 2], [20, 22])\nax2.plot([1, 2], [60, 55])\nax2.set_ylabel('humidity')\nprint(ax2.yaxis.get_label().get_text())\nprint(ax1.figure is ax2.figure)",
   "expected": "humidity\nTrue"
  },
  "quiz": [
   {
    "q": {
     "fa": "twinx محور دوم را کجا می‌سازد؟",
     "en": "Where does twinx put the second axis?"
    },
    "options": [
     {
      "fa": "سمت راست با محور x مشترک",
      "en": "on the right, sharing the x axis"
     },
     {
      "fa": "بالا",
      "en": "on top"
     },
     {
      "fa": "در شکل جدا",
      "en": "in a separate figure"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چرا رنگ صریح لازم است؟",
     "en": "Why is an explicit color needed?"
    },
    "options": [
     {
      "fa": "تا معلوم شود هر خط به کدام محور تعلق دارد",
      "en": "so each line's axis is unambiguous"
     },
     {
      "fa": "تا فایل کوچک شود",
      "en": "to shrink the file"
     },
     {
      "fa": "لا لازم نیست",
      "en": "not needed at all"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "ax1.figure is ax2.figure چه می‌گوید؟",
     "en": "What does ax1.figure is ax2.figure say?"
    },
    "options": [
     {
      "fa": "هر دو روی یک figure هستند",
      "en": "both axes share one figure"
     },
     {
      "fa": "دو figure جدا هستند",
      "en": "they are two separate figures"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "it errors"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "plt.plot(...) بعد از ax2 = ax1.twinx()",
    "why": {
     "fa": "plt بعد از twinx روی محور فعال (دوم) می‌کشد؛ برای کنترل دقیق روی همان محوری بکش که می‌خواهی: ax1.plot / ax2.plot.",
     "en": "After twinx, plt draws on the active (second) axis; for precise control draw on the axis you mean: ax1.plot / ax2.plot."
    }
   }
  ]
 },
 {
  "id": "mpl-20-project-scientific-figure",
  "library": "matplotlib",
  "level": "advanced",
  "order": 3,
  "minutes": 20,
  "tags": [
   "project",
   "figure",
   "capstone"
  ],
  "points": 10,
  "animation": "gridspec",
  "docs": "https://matplotlib.org/stable/gallery/subplots_axes_and_figures/subplots_demo.html",
  "title": {
   "fa": "پروژه: شکل علمی چندپنلی",
   "en": "Project: A Multi-Panel Scientific Figure"
  },
  "goal": {
   "fa": "در پایان این پروژه یک شکل علمی سه‌پنلی می‌سازی: خط، میله و پراکندگی با subplots، عنوان کلی با suptitle، تنظیم فاصله‌ها و ذخیرهٔ نهایی با dpi — خروجی قابل‌فرستادن به استاد یا تیم.",
   "en": "By the end of this project you build a three-panel scientific figure: line, bar and scatter with subplots, a common title via suptitle, spacing tuning and a final dpi save — ready to send to a professor or team."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "گزارش علمی خوب یک شکل با چند پنل است، نه ده فایل پراکنده. plt.subplots(1, 3) سه محور در یک ردیف می‌سازد و axes به‌صورت آرایه برمی‌گردد؛ axes[0].plot(...) پنل اول را می‌کشد. fig.suptitle عنوان کلی بالای هر سه پنل می‌گذارد.",
     "en": "A good scientific report is one figure with several panels, not ten scattered files. plt.subplots(1, 3) builds three axes in one row and returns them as an array; axes[0].plot(...) draws the first panel. fig.suptitle puts a common title above all three."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "مقیاس‌گذاری منصفانه: هر پنل set_ylim خودش را بگیرد تا داده‌ها واقعی بمانند؛ اما برای مقایسهٔ مستقیم دو پنل، بازه‌ها را یکی کن. در آخر tight_layout() فاصله‌ها را می‌چیند و savefig با dpi=150 خروجی گزارش را می‌سازد — سه خط، شکل حرفه‌ای.",
     "en": "Fair scaling: let each panel take its own set_ylim so data stays honest; but for a direct two-panel comparison, unify the ranges. Finally tight_layout() arranges spacing and savefig with dpi=150 produces the report output — three lines, a professional figure."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 3)\naxes[0].plot([1, 2, 3], [2, 8, 5])\naxes[1].bar(['a', 'b'], [3, 5])\naxes[2].scatter([1, 2, 3], [2, 5, 7])\nfig.suptitle('report')\nplt.show()",
    "out": null
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برای چیدمان‌های پیچیده (پنل بزرگ + دو پنل کوچک) از gridspec استفاده کن: fig.add_gridspec(2, 2) و ax = fig.add_subplot(gs[0, :]) — پنل اول کل سطر بالا را می‌گیرد.",
     "en": "Tip: for complex layouts (one big + two small panels) use gridspec: fig.add_gridspec(2, 2) and ax = fig.add_subplot(gs[0, :]) — the first panel takes the whole top row."
    }
   },
   {
    "t": "code",
    "code": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2)\naxes[0].plot([1, 2], [1, 4])\naxes[1].bar(['a', 'b'], [3, 5])\nfig.suptitle('report')\nprint(len(axes))\nprint(fig._suptitle.get_text())",
    "out": "2\nreport"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "شکل دوبنلی بساز: پنل اول plot، پنل دوم hist از [1, 2, 2, 3]؛ suptitle='study'؛ تعداد محورها و متن suptitle را چاپ کن و با dpi=100 در /tmp/rep.png ذخیره کن.",
    "en": "Build a two-panel figure: panel one a plot, panel two a hist of [1, 2, 2, 3]; suptitle='study'; print the axes count and the suptitle text, and save to /tmp/rep.png with dpi=100."
   },
   "starter": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2)\n# axes[0].plot, axes[1].hist([1,2,2,3])\n# suptitle 'study', print len(axes) and suptitle text, savefig\n",
   "hint": {
    "fa": "fig.suptitle('study') بعد print(len(axes))، print(fig._suptitle.get_text()) و fig.savefig('/tmp/rep.png', dpi=100).",
    "en": "fig.suptitle('study') then print(len(axes)), print(fig._suptitle.get_text()) and fig.savefig('/tmp/rep.png', dpi=100)."
   },
   "solution": "import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nimport os\nfig, axes = plt.subplots(1, 2)\naxes[0].plot([1, 2], [1, 3])\naxes[1].hist([1, 2, 2, 3])\nfig.suptitle('study')\nprint(len(axes))\nprint(fig._suptitle.get_text())\nfig.savefig('/tmp/rep.png', dpi=100)\nprint(os.path.exists('/tmp/rep.png'))",
   "expected": "2\nstudy\nTrue"
  },
  "quiz": [
   {
    "q": {
     "fa": "plt.subplots(1, 3) چه می‌سازد؟",
     "en": "What does plt.subplots(1, 3) build?"
    },
    "options": [
     {
      "fa": "سه محور در یک ردیف",
      "en": "three axes in one row"
     },
     {
      "fa": "سه شکل جدا",
      "en": "three separate figures"
     },
     {
      "fa": "یک محور سه‌گانه",
      "en": "one triple axis"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "suptitle کجاست و چه می‌کند؟",
     "en": "Where is suptitle and what does it do?"
    },
    "options": [
     {
      "fa": "بالای شکل؛ عنوان کلی همهٔ پنل‌ها",
      "en": "above the figure; a common title for all panels"
     },
     {
      "fa": "پایین؛ برچسب محور",
      "en": "below; an axis label"
     },
     {
      "fa": "داخل پنل؛ متن",
      "en": "inside a panel; text"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "tight_layout چه می‌کند؟",
     "en": "What does tight_layout do?"
    },
    "options": [
     {
      "fa": "فاصلهٔ پنل‌ها را خودکار می‌چیند",
      "en": "auto-arranges panel spacing"
     },
     {
      "fa": "رنگ‌ها را یکدست می‌کند",
      "en": "unifies colors"
     },
     {
      "fa": "داده را مرتب می‌کند",
      "en": "sorts the data"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "axes.plot(...) بدون اندیس",
    "why": {
     "fa": "axes یک آرایه است؛ باید axes[0].plot(...) بزنی. خطا 'numpy.ndarray' object has no attribute 'plot' می‌بینی.",
     "en": "axes is an array; write axes[0].plot(...). You see 'numpy.ndarray' object has no attribute 'plot'."
    }
   }
  ]
 }
]
