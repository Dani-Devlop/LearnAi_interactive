export const LESSONS = [
 {
  "id": "pandas-01-what-is-pandas",
  "library": "pandas",
  "level": "beginner",
  "order": 1,
  "minutes": 10,
  "tags": [
   "pandas",
   "intro"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "پانداس چیست؟",
   "en": "What is Pandas?",
   "ar": "ما هي مكتبة Pandas؟"
  },
  "goal": {
   "fa": "با کتابخانه Pandas آشنا شوی و بفهمی چرا برای کار با داده‌های جدولی از آن استفاده می‌کنیم.",
   "en": "Get to know the Pandas library and understand why we use it for tabular data.",
   "ar": "التعرّف على مكتبة Pandas وفهم سبب استخدامها للتعامل مع البيانات الجدولية."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "سلام! تو در این درس با مهم‌ترین ابزار کار با داده در پایتون آشنا می‌شوی: کتابخانه‌ای به نام Pandas. «کتابخانه» یعنی مجموعه‌ای از کدهای آماده که دیگران نوشته‌اند و تو می‌توانی در برنامه‌های خودت از آن‌ها استفاده کنی. Pandas به تو کمک می‌کند داده‌ها را مثل یک جدول منظم ببینی و روی آن‌ها حساب و کتاب کنی؛ درست مثل جدول نمرات کلاس که کنار اسم هر دانش‌آموز، نمره ریاضی و علومش نوشته شده است.",
     "en": "Hi there! In this lesson you meet the most important data tool in Python: a library called Pandas. A library is a collection of ready-made code written by others that you can use in your own programs. Pandas helps you see your data as a tidy table and calculate on it, just like a class grade sheet that lists a math and a science score next to every student name.",
     "ar": "مرحباً! في هذا الدرس تتعرف على أهم أداة للتعامل مع البيانات في بايثون: مكتبة اسمها Pandas. المكتبة هي مجموعة من الأكواد الجاهزة كتبها آخرون ويمكنك أنت استخدامها في برامجك. تساعدك Pandas على رؤية بياناتك كجدول مرتّب وإجراء الحسابات عليه، تماماً مثل جدول درجات الصف الذي يعرض بجانب كل طالب درجته في الرياضيات والعلوم."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "در دنیای واقعی تقریباً همه داده‌ها به شکل جدول زندگی می‌کنند: فروش مغازه، لیست خرید خانه، نمرات دانش‌آموزان یا آمار بازیکنان فوتبال. Pandas دقیقاً برای همین کارها ساخته شده است. در این دوره با دو ابزار اصلی آن آشنا می‌شوی: Series که مثل یک ستون داده است و DataFrame که مثل یک جدول کامل با چند ستون.",
     "en": "In the real world almost all data lives in tables: shop sales, the family shopping list, student grades or football statistics. Pandas was built exactly for this kind of work. In this course you get to know its two main tools: Series, which is like a single data column, and DataFrame, which is like a complete table with several columns.",
     "ar": "في العالم الحقيقي تعيش البيانات تقريباً كلها على شكل جداول: مبيعات متجر، قائمة مشتريات البيت، درجات الطلاب أو إحصاءات لاعبي كرة القدم. بُنيت Pandas لهذه الأعمال بالضبط. في هذه الدورة تتعرف على أداةَيها الرئيسيتين: Series وهي كعمود بيانات واحد، و DataFrame وهي كجدول كامل من عدة أعمدة."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\nscores = pd.DataFrame({\n    'name': ['علی', 'سارا', 'رضا'],\n    'math': [18, 15, 20],\n    'science': [17, 19, 16]\n})\nprint(scores)",
    "out": "   name  math  science\n0   علی    18       17\n1  سارا    15       19\n2   رضا    20       16\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "این جدول کامل را DataFrame می‌نامیم؛ یعنی «قاب داده». هر سطر یک دانش‌آموز است و هر ستون یک ویژگی مثل نمره ریاضی. اعداد 0 و 1 و 2 کنار سطرها شماره ردیف‌ها هستند که پانداس خودش می‌سازد. دو خط اول کد هم مهم‌اند: import یعنی «کتابخانه را بیاور» و pd نام مستعار کوتاهی است که برای صدازدن سریع انتخاب می‌کنیم.",
     "en": "This complete table is called a DataFrame, which means a frame for data. Each row is one student and each column is one feature, such as the math score. The numbers 0, 1 and 2 beside the rows are row numbers that Pandas creates by itself. The first two lines of code matter too: import means bring in the library, and pd is a short alias we choose so we can call it quickly.",
     "ar": "هذا الجدول الكامل يُسمى DataFrame أي إطار البيانات. كل صف هو طالب واحد وكل عمود خاصية واحدة مثل درجة الرياضيات. الأرقام 0 و1 و2 بجانب الصفوف هي أرقام الصفوف التي تنشئها Pandas بنفسها. السطران الأولان من الكود مهمان أيضاً: import تعني أحضر المكتبة، و pd اسم بديل قصير نختاره لاستدعائها بسرعة."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\nscores = pd.DataFrame({\n    'name': ['علی', 'سارا', 'رضا'],\n    'math': [18, 15, 20]\n})\nprint(round(scores['math'].mean(), 2))",
    "out": "17.67\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: نام رسمی کتابخانه pandas با حرف کوچک است و هنگام نصب یا import هم همان را می‌نویسیم. نام pd فقط یک اسم مستعار دوستانه است که برنامه‌نویس‌های سراسر دنیا آن را می‌شناسند.",
     "en": "Tip: the official name of the library is pandas with a small letter, and that is exactly what you write when installing or importing it. The name pd is only a friendly alias that programmers all over the world recognize instantly.",
     "ar": "ملاحظة: الاسم الرسمي للمكتبة هو pandas بحرف صغير، وهذا ما تكتبه بالضبط عند التثبيت أو الاستيراد. أما pd فهو اسم بديل ودّي يعرفه المبرمجون في العالم كله فوراً."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "یک DataFrame با دو ستون بساز: ستون fruit با سه میوه و ستون price با قیمت هر میوه. سپس جدول و میانگین قیمت را با round به دو رقم اعشار چاپ کن.",
    "en": "Build a DataFrame with two columns: fruit with three fruits and price with the price of each fruit. Then print the table and the average price rounded to two decimals with round.",
    "ar": "أنشئ DataFrame بعمودين: عمود fruit بثلاث فواكه وعمود price بسعر كل فاكهة. ثم اطبع الجدول ومتوسط السعر مقرباً إلى منزلتين عشريتين باستخدام round."
   },
   "hint": {
    "fa": "اول دیکشنری با دو کلید بساز، بعد از round(fruits[\"price\"].mean(), 2) برای میانگین استفاده کن.",
    "en": "First make a dictionary with two keys, then use round(fruits[\"price\"].mean(), 2) for the average.",
    "ar": "أنشئ أولاً قاموساً بمفتاحين، ثم استخدم round(fruits[\"price\"].mean(), 2) للمتوسط."
   },
   "starter": "import pandas as pd\n\n# جدول میوه‌های فروشگاه را با دو ستون بساز\nfruits = pd.DataFrame({",
   "solution": "import pandas as pd\n\nfruits = pd.DataFrame({\n    'fruit': ['سیب', 'موز', 'پرتقال'],\n    'price': [30000, 25000, 40000]\n})\nprint(fruits)\nprint(round(fruits['price'].mean(), 2))",
   "expected": "fruit  price\n0     سیب  30000\n1     موز  25000\n2  پرتقال  40000\n31666.67"
  },
  "quiz": [
   {
    "q": {
     "fa": "کتابخانه Pandas بیشتر برای چه کاری ساخته شده است؟",
     "en": "What was the Pandas library built for?",
     "ar": "لِمَ بُنيت مكتبة Pandas بشكل أساسي؟"
    },
    "options": [
     {
      "fa": "کار با داده‌های جدولی و تحلیل آن‌ها",
      "en": "Working with tabular data and analyzing it",
      "ar": "التعامل مع البيانات الجدولية وتحليلها"
     },
     {
      "fa": "ساخت بازی‌های کامپیوتری",
      "en": "Building computer games",
      "ar": "صناعة ألعاب الحاسوب"
     },
     {
      "fa": "طراحی ظاهر سایت‌ها",
      "en": "Designing the look of websites",
      "ar": "تصميم مظهر المواقع"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در خط import pandas as pd نام pd چه نقشی دارد؟",
     "en": "In the line import pandas as pd, what is the role of the name pd?",
     "ar": "في السطر import pandas as pd ما دور الاسم pd؟"
    },
    "options": [
     {
      "fa": "نام نسخه کتابخانه",
      "en": "The version name of the library",
      "ar": "اسم إصدار المكتبة"
     },
     {
      "fa": "اسم مستعار کوتاه برای صدا زدن سریع پانداس",
      "en": "A short alias for calling Pandas quickly",
      "ar": "اسم بديل قصير لاستدعاء Pandas بسرعة"
     },
     {
      "fa": "یک نوع داده جدید",
      "en": "A new data type",
      "ar": "نوع بيانات جديد"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در خروجی جدول، اعداد 0 و 1 و 2 کنار سطرها چه هستند؟",
     "en": "In the table output, what are the numbers 0, 1 and 2 beside the rows?",
     "ar": "في مخرجات الجدول، ما هي الأرقام 0 و1 و2 بجانب الصفوف؟"
    },
    "options": [
     {
      "fa": "نمره‌های دانش‌آموزان",
      "en": "The grades of the students",
      "ar": "درجات الطلاب"
     },
     {
      "fa": "تعداد ستون‌های جدول",
      "en": "The number of table columns",
      "ar": "عدد أعمدة الجدول"
     },
     {
      "fa": "شماره ردیف‌هایی که پانداس خودش می‌سازد",
      "en": "Row numbers that Pandas creates itself",
      "ar": "أرقام الصفوف التي تنشئها Pandas بنفسها"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "import pandas\n\ndf = pd.DataFrame()",
    "why": {
     "fa": "وقتی فقط import pandas می‌نویسی، نام pd هنوز وجود ندارد و pd.DataFrame خطای NameError می‌دهد؛ بنویس import pandas as pd.",
     "en": "When you write only import pandas, the name pd does not exist yet and pd.DataFrame raises a NameError; write import pandas as pd instead.",
     "ar": "عندما تكتب import pandas فقط، الاسم pd غير موجود بعد وينتج عن pd.DataFrame خطأ NameError؛ اكتب بدلاً من ذلك import pandas as pd."
    }
   },
   {
    "bad": "pd.dataFrame({'age': [10]})",
    "why": {
     "fa": "نام درست pd.DataFrame با حروف بزرگ D و F است؛ پایتون به بزرگی و کوچکی حروف حساس است و نام اشتباه خطا می‌دهد.",
     "en": "The correct name is pd.DataFrame with capital D and F; Python is case sensitive and the wrong spelling raises an error.",
     "ar": "الاسم الصحيح هو pd.DataFrame بحرف D كبير و F كبير؛ بايثون حساسة لحالة الأحرف والاسم الخطأ ينتج عنه خطأ."
    }
   }
  ]
 },
 {
  "id": "pandas-02-series",
  "library": "pandas",
  "level": "beginner",
  "order": 2,
  "minutes": 10,
  "tags": [
   "series",
   "pandas"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "Series؛ ستون داده در پانداس",
   "en": "Series: a Data Column in Pandas",
   "ar": "Series: عمود البيانات في Pandas"
  },
  "goal": {
   "fa": "یک Series از لیست بسازی و اجزای خروجی آن مثل اندیس، name و dtype را بشناسی.",
   "en": "Build a Series from a list and recognize its parts: index, name and dtype.",
   "ar": "تبني Series من قائمة وتتعرّف على أجزاءها: الفهرس و name و dtype."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "در پانداس ساده‌ترین شکل نگه‌داری داده، Series نام دارد: یک ستون از مقادیر، مثل ستون سن دوستانت در دفترت. هر Series از یک لیست ساده پایتونی ساخته می‌شود و کنار هر مقدار یک برچسب می‌گذارد: 0 و 1 و 2 و به بعد. به این برچسب‌ها «اندیس» می‌گوییم؛ مثل شماره صندلی‌های یک ردیف سالن سینما.",
     "en": "In Pandas the simplest way to hold data is a Series: one column of values, like the column of your friends ages in your notebook. A Series is built from a plain Python list, and it puts a label next to every value: 0, 1, 2 and onward. These labels are called the index, just like the seat numbers of one row in a cinema hall.",
     "ar": "في Pandas أبسط طريقة لحفظ البيانات تُسمى Series: عمود واحد من القيم، مثل عمود أعمار أصدقائك في دفترك. تُبنى الـ Series من قائمة بايثون بسيطة وتضع بجانب كل قيمة علامة: 0 و1 و2 وهكذا. تُسمى هذه العلامات الفهرس، مثل أرقام مقاعد صف واحد في قاعة سينما."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\nages = pd.Series([25, 30, 28], name='age')\nprint(ages)",
    "out": "0    25\n1    30\n2    28\nName: age, dtype: int64\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "خروجی را با دقت نگاه کن: اندیس‌ها سمت چپ ایستاده‌اند و مقادیر سمت راست. دو خط آخر هم جالب‌اند: name همان اسمی است که خودمان برای ستون گذاشتیم و dtype نوع داده را نشان می‌دهد؛ int64 یعنی عدد صحیح. اگر name را ندهی، پانداس Series را بی‌نام می‌سازد، ولی اسم گذاشتن همیشه پیدا کردنش را در آینده راحت‌تر می‌کند.",
     "en": "Look carefully at the output: the index stands on the left and the values on the right. The last two lines are interesting too: name is the label we gave to this column ourselves, and dtype shows the data type, where int64 means whole numbers. If you do not pass name, Pandas builds the Series without one, but naming it always makes it easier to find later.",
     "ar": "انظر بعناية إلى المخرجات: الفهرس يقف على اليسار والقيم على اليمين. السطران الأخيران ممتعان أيضاً: name هو الاسم الذي أعطيناه لهذا العمود بأنفسنا، و dtype يبيّن نوع البيانات، و int64 تعني أرقاماً صحيحة. إذا لم تمرر name، تبني Pandas الـ Series بلا اسم، لكن التسمية تجعل إيجاده لاحقاً أسهل دائماً."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\nprices = pd.Series([12000, 8500, 9500], name='price')\nprint(prices.max())\nprint(prices.sum())",
    "out": "12000\n30000\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "با یک Series می‌توانی مثل ماشین‌حساب رفتار کنی: max بیشترین مقدار، min کمترین، sum جمع همه و mean میانگین را در یک خط کوتاه به تو می‌دهد. این توابع روی ستون‌های تکی DataFrame هم کار می‌کنند و در درس‌های بعدی زیاد به کارت می‌آیند.",
     "en": "You can treat a Series like a pocket calculator: max returns the largest value, min the smallest, sum adds everything up and mean gives the average, all in one short line. These functions also work on single columns of a DataFrame and will serve you a lot in the coming lessons.",
     "ar": "يمكنك التعامل مع الـ Series كآلة حاسبة جيبية: تعيد max أكبر قيمة، و min أصغرها، و sum مجموعها، و mean متوسطها، كل ذلك في سطر قصير واحد. تعمل هذه الدوال أيضاً على أعمدة مفردة من DataFrame وستفيدك كثيراً في الدروس القادمة."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "قیمت سه کالا را در یک Series به نام price بگذار و سپس کمترین و بیشترین قیمت را در دو خط چاپ کن.",
    "en": "Put the prices of three items in a Series named price, then print the smallest and the largest price on two lines.",
    "ar": "ضع أسعار ثلاث سلع في Series باسم price، ثم اطبع أقل سعر وأعلى سعر في سطرين."
   },
   "hint": {
    "fa": "کلمات کلیدی: pd.Series با پارامتر name و دو تابع min و max.",
    "en": "Keywords: pd.Series with a name parameter, then the min and max functions.",
    "ar": "الكلمات المفتاحية: pd.Series مع المعامل name، ثم الدالتان min و max."
   },
   "starter": "import pandas as pd\n\n# یک Series از قیمت‌ها بساز و کمترین و بیشترین را چاپ کن\nprice = pd.Series([1000, 2500, 800], name='price')",
   "solution": "import pandas as pd\n\nprice = pd.Series([1000, 2500, 800], name='price')\nprint(price.min())\nprint(price.max())",
   "expected": "800\n2500"
  },
  "quiz": [
   {
    "q": {
     "fa": "Series در پانداس بیشتر شبیه چیست؟",
     "en": "What is a Series in Pandas most similar to?",
     "ar": "إلى ماذا تشبه الـ Series في Pandas أكثر؟"
    },
    "options": [
     {
      "fa": "یک ستون داده با اندیس کنار هر مقدار",
      "en": "One data column with an index beside each value",
      "ar": "عمود بيانات واحد مع فهرس بجانب كل قيمة"
     },
     {
      "fa": "یک جدول چندستونه",
      "en": "A table with several columns",
      "ar": "جدول من عدة أعمدة"
     },
     {
      "fa": "یک فایل اکسل کامل",
      "en": "A complete Excel file",
      "ar": "ملف إكسل كامل"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در خروجی print(ages) دو خط آخر چه چیزی را نشان می‌دهند؟",
     "en": "In the output of print(ages), what do the last two lines show?",
     "ar": "في مخرجات print(ages) ماذا يعرض السطران الأخيران؟"
    },
    "options": [
     {
      "fa": "میانگین و جمع مقادیر",
      "en": "The mean and sum of the values",
      "ar": "المتوسط ومجموع القيم"
     },
     {
      "fa": "نام ستون و نوع داده آن",
      "en": "The column name and its data type",
      "ar": "اسم العمود ونوع بياناته"
     },
     {
      "fa": "تعداد ستون‌های جدول",
      "en": "The number of table columns",
      "ar": "عدد أعمدة الجدول"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "با کدام تابع بیشترین مقدار یک Series را می‌گیری؟",
     "en": "Which function gives you the largest value of a Series?",
     "ar": "أي دالة تعطيك أكبر قيمة في الـ Series؟"
    },
    "options": [
     {
      "fa": "sum",
      "en": "sum",
      "ar": "sum"
     },
     {
      "fa": "count",
      "en": "count",
      "ar": "count"
     },
     {
      "fa": "max",
      "en": "max",
      "ar": "max"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "ages = Series([25, 30])",
    "why": {
     "fa": "Series یک تابع مستقل پایتونی نیست؛ باید آن را با pd.Series و یک لیست بسازی. بدون import pandas as pd خطای NameError می‌گیری.",
     "en": "Series is not a standalone Python function; you must build it with pd.Series and a list. Without import pandas as pd you get a NameError.",
     "ar": "الـ Series ليست دالة بايثون مستقلة؛ يجب أن تبنيها بـ pd.Series وقائمة. بدون import pandas as pd تحصل على خطأ NameError."
    }
   },
   {
    "bad": "pd.Series([25, 30], Name='age')",
    "why": {
     "fa": "پایتون به بزرگی و کوچکی حروف حساس است؛ نام درست پارامتر name با حرف کوچک است و Name ناشناخته خطای TypeError می‌دهد.",
     "en": "Python is case sensitive; the correct parameter name is lowercase name, and the unknown Name raises a TypeError.",
     "ar": "بايثون حساسة لحالة الأحرف؛ الاسم الصحيح للمعامل هو name بحرف صغير، والاسم Name غير المعروف ينتج عنه خطأ TypeError."
    }
   }
  ]
 },
 {
  "id": "pandas-03-dataframe",
  "library": "pandas",
  "level": "beginner",
  "order": 3,
  "minutes": 10,
  "tags": [
   "dataframe",
   "pandas"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "DataFrame؛ جدول کامل داده",
   "en": "DataFrame: a Complete Data Table",
   "ar": "DataFrame: جدول البيانات الكامل"
  },
  "goal": {
   "fa": "با دیکشنری یک DataFrame بسازی و با shape و len ابعاد آن را ببینی.",
   "en": "Build a DataFrame from a dictionary and inspect its size with shape and len.",
   "ar": "تبني DataFrame من قاموس وتفحص حجمه بـ shape و len."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی چند ستون را کنار هم بگذاریم به DataFrame می‌رسیم: همان جدولی که سطر و ستون‌هایش مثل دفتر نمرات کلاس است. ساده‌ترین راه ساخت آن، دادن یک دیکشنری پایتونی به pd.DataFrame است. هر کلید دیکشنری نام یک ستون می‌شود و لیستِ جلوی آن، محتوای همان ستون از سطر اول به بعد.",
     "en": "When you put several columns side by side you get a DataFrame: the table whose rows and columns look like a class grade book. The easiest way to build one is to pass a Python dictionary to pd.DataFrame. Each dictionary key becomes the name of a column and the list in front of it becomes the content of that column, row by row.",
     "ar": "عندما تضع عدة أعمدة جنباً إلى جنب تصل إلى DataFrame: الجدول الذي تشبه صفوفه وأعمدته دفتر درجات الصف. أسهل طريقة لبنائه هي تمرير قاموس بايثون إلى pd.DataFrame. كل مفتاح في القاموس يصبح اسماً لعمود، والقائمة أمامه تصبح محتوى ذلك العمود صفاً صفاً."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\nshop = pd.DataFrame({\n    'product': ['کتاب', 'مداد', 'دفتر'],\n    'price': [25000, 3000, 15000],\n    'stock': [10, 50, 25]\n})\nprint(shop)",
    "out": "  product  price  stock\n0    کتاب  25000     10\n1    مداد   3000     50\n2    دفتر  15000     25\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "می‌بینی که هر کلید، سرِ ستون شده و اعضای لیست‌ها زیر آن ردیف شده‌اند. پانداس برای هر سطر یک شماره اندیس ساخته و کل جدول را مثل یک قاب منظم نشان داده است. از این‌جا به بعد تقریباً هر چیزی که درباره جدول‌ها در اکسل بلدی، اینجا هم جواب می‌دهد.",
     "en": "Notice that every key has become a column header and the members of the lists are lined up underneath. Pandas builds an index number for every row and shows the whole table as one tidy frame. From here on, almost everything you know about tables in Excel works here too.",
     "ar": "لاحظ أن كل مفتاح أصبح رأس عمود وأن أعضاء القائمات صُفّت تحته. تبني Pandas رقماً في الفهرس لكل صف وتعرض الجدول كله كإطار واحد مرتّب. من هنا فصاعداً، يعمل هنا تقريباً كل ما تعرفه عن الجداول في إكسل."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\nshop = pd.DataFrame({\n    'product': ['کتاب', 'مداد', 'دفتر'],\n    'price': [25000, 3000, 15000],\n    'stock': [10, 50, 25]\n})\nprint(shop.shape)\nprint(len(shop))",
    "out": "(3, 3)\n3\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "shape یک جفت عدد در پرانتز است: اول تعداد سطرها و بعد تعداد ستون‌ها. با این دو عدد در یک نگاه مطمئن می‌شوی که داده‌ات کامل و درست ساخته شده است.",
     "en": "shape is a pair of numbers in parentheses: first the number of rows, then the number of columns. With these two numbers you can confirm at one glance that your data was built completely and correctly.",
     "ar": "الـ shape زوج من الأرقام داخل قوسين: أولاً عدد الصفوف ثم عدد الأعمدة. بهذين الرقمين تتأكد بنظرة واحدة أن بياناتك بُنيت كاملة وصحيحة."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از دیکشنری یک DataFrame دوحرفی بساز: ستون city با سه شهر و ستون temp با دمای هر شهر. جدول را چاپ کن و تعداد سطرهایش را با len نشان بده.",
    "en": "Build a two-column DataFrame from a dictionary: city with three cities and temp with the temperature of each city. Print the table and show its number of rows with len.",
    "ar": "تبني DataFrame من عمودين عبر قاموس: city بثلاث مدن و temp بدرجة حرارة كل مدينة. اطبع الجدول وأظهر عدد صفوفه بـ len."
   },
   "hint": {
    "fa": "کافی است دیکشنری با دو کلید بسازی و بعد print(weather) و print(len(weather)) را بنویسی.",
    "en": "Just make a dictionary with two keys, then write print(weather) and print(len(weather)).",
    "ar": "يكفي أن تنشئ قاموساً بمفتاحين ثم تكتب print(weather) و print(len(weather))."
   },
   "starter": "import pandas as pd\n\n# جدول دمای شهرها را با دیکشنری بساز\nweather = pd.DataFrame({",
   "solution": "import pandas as pd\n\nweather = pd.DataFrame({\n    'city': ['تهران', 'شیراز', 'تبریز'],\n    'temp': [31, 28, 24]\n})\nprint(weather)\nprint(len(weather))",
   "expected": "city  temp\n0  تهران    31\n1  شیراز    28\n2  تبریز    24\n3"
  },
  "quiz": [
   {
    "q": {
     "fa": "ساده‌ترین راه ساخت DataFrame از داده‌های داخل کد چیست؟",
     "en": "What is the easiest way to build a DataFrame from data inside the code?",
     "ar": "ما أسهل طريقة لبناء DataFrame من بيانات داخل الكود؟"
    },
    "options": [
     {
      "fa": "دادن یک دیکشنری به pd.DataFrame",
      "en": "Passing a dictionary to pd.DataFrame",
      "ar": "تمرير قاموس إلى pd.DataFrame"
     },
     {
      "fa": "نوشتن داده در یک فایل اکسل",
      "en": "Writing the data to an Excel file",
      "ar": "كتابة البيانات في ملف إكسل"
     },
     {
      "fa": "صدا زدن تابع print",
      "en": "Calling the print function",
      "ar": "استدعاء الدالة print"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی shop.shape برای جدولی با ۳ سطر و ۳ ستون چیست؟",
     "en": "What is shop.shape for a table with 3 rows and 3 columns?",
     "ar": "ما هي shop.shape لجدول فيه 3 صفوف و3 أعمدة؟"
    },
    "options": [
     {
      "fa": "عدد 6",
      "en": "The number 6",
      "ar": "العدد 6"
     },
     {
      "fa": "عدد 3",
      "en": "The number 3",
      "ar": "العدد 3"
     },
     {
      "fa": "جفت عدد (3, 3)",
      "en": "The pair of numbers (3, 3)",
      "ar": "زوج الأرقام (3, 3)"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "هر کلید دیکشنری داخل pd.DataFrame چه می‌شود؟",
     "en": "What does each dictionary key become inside pd.DataFrame?",
     "ar": "ماذا يصبح كل مفتاح في القاموس داخل pd.DataFrame؟"
    },
    "options": [
     {
      "fa": "نام یک سطر",
      "en": "The name of a row",
      "ar": "اسم صف"
     },
     {
      "fa": "نام یک ستون",
      "en": "The name of a column",
      "ar": "اسم عمود"
     },
     {
      "fa": "یک اندیس عددی",
      "en": "A numeric index",
      "ar": "فهرس رقمي"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "pd.DataFrame({'price': [10, 20], 'stock': [5]})",
    "why": {
     "fa": "طول همه لیست‌ها باید برابر باشد؛ وقتی یک ستون دو عضو و ستون دیگر یک عضو دارد، پانداس نمی‌داند خانه دوم stock چه باشد و خطای ValueError می‌دهد.",
     "en": "All lists must have the same length; when one column has two members and another has one, Pandas does not know what the second stock cell should be and raises a ValueError.",
     "ar": "يجب أن تكون كل القائمات بطول واحد؛ عندما يكون لعمود عضوان ولآخر عضو واحد، لا تعرف Pandas ماذا تكون الخلية الثانية لـ stock وتنتج خطأ ValueError."
    }
   },
   {
    "bad": "pd.DataFrame{'product': ['کتاب']}",
    "why": {
     "fa": "pd.DataFrame یک تابع است و بعد از نامش باید پرانتز بیاید؛ دیکشنری را داخل پرانتز بگذار، نه بلافاصله بعد از نام تابع.",
     "en": "pd.DataFrame is a function and parentheses must come after its name; put the dictionary inside the parentheses, not right after the function name.",
     "ar": "الـ pd.DataFrame دالة ويجب أن يأتي قوسان بعد اسمها؛ ضع القاموس داخل القوسين، لا مباشرة بعد اسم الدالة."
    }
   }
  ]
 },
 {
  "id": "pandas-04-read-csv",
  "library": "pandas",
  "level": "beginner",
  "order": 4,
  "minutes": 10,
  "tags": [
   "csv",
   "pandas"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "خواندن داده از CSV",
   "en": "Reading Data from CSV",
   "ar": "قراءة البيانات من ملف CSV"
  },
  "goal": {
   "fa": "ساختار فایل CSV را بفهمی و با read_csv و StringIO داده را به DataFrame تبدیل کنی.",
   "en": "Understand the CSV format and turn data into a DataFrame with read_csv and StringIO.",
   "ar": "تفهم بنية ملف CSV وتحوّل البيانات إلى DataFrame باستخدام read_csv و StringIO."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "بیشتر داده‌های دنیا در قالبی به نام CSV ذخیره می‌شوند؛ فایلی متنی که در آن هر سطر، یک ردیف جدول است و ستون‌ها با کاما از هم جدا شده‌اند. نامش هم از همین می‌آید: Comma Separated Values یعنی «مقادیر جداشده با کاما». پانداس با تابع read_csv این فایل‌ها را در یک خط به DataFrame تبدیل می‌کند.",
     "en": "Most of the data in the world is stored in a format called CSV: a plain text file where each line is one row of the table and the columns are separated by commas. The name comes from this: Comma Separated Values. Pandas converts such files into a DataFrame in one line with the read_csv function.",
     "ar": "يُخزَّن معظم بيانات العالم بتنسيق اسمه CSV: ملف نصي بسيط كل سطر فيه يمثل صفاً واحداً من الجدول وتفصل الأعمدة الفواصل. الاسم مأخوذ من ذلك: Comma Separated Values أي قيم مفصولة بفواصل. تحوّل Pandas هذه الملفات إلى DataFrame بسطر واحد عبر الدالة read_csv."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "در این درس به‌جای فایل واقعی، متن CSV را داخل خود کد می‌سازیم تا بتوانی همین‌جا بدون دانلود هیچ چیزی تمرین کنی. ابزار StringIO از کتابخانه io متن ما را طوری جلوه می‌دهد که انگار محتوای یک فایل است. در پروژه‌های واقعی فقط آدرس فایل را به read_csv می‌دهی.",
     "en": "In this lesson, instead of a real file, we build the CSV text inside the code itself so you can practise right here without downloading anything. The StringIO tool from the io library makes our text behave exactly like the content of a file. In real projects you only pass the file address to read_csv.",
     "ar": "في هذا الدرس، بدلاً من ملف حقيقي، نبني نص CSV داخل الكود نفسه لكي تتدرب هنا دون تحميل أي شيء. تجعل الأداة StringIO من مكتبة io النص يتصرف تماماً كمحتوى ملف. في المشاريع الحقيقية تمرر عنوان الملف فقط إلى read_csv."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nfrom io import StringIO\n\ncsv_data = StringIO(\"name,age,city\\nAli,25,Tehran\\nSara,30,Shiraz\\nReza,28,Qom\")\ndf = pd.read_csv(csv_data)\nprint(df)",
    "out": "   name  age    city\n0   Ali   25  Tehran\n1  Sara   30  Shiraz\n2  Reza   28     Qom\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "پانداس سطر اول متن را خودش خواند و فهمید که name و age و city سرستون‌ها هستند؛ بعد به هر ردیف شماره داد و جدول را مثل هر DataFrame دیگری نشان داد. به همین سادگیِ خواندن است که CSV این‌قدر محبوب شده: یک متن ساده که هر ابزاری، از جمله پانداس، در لحظه آن را می‌فهمد.",
     "en": "Pandas read the first line of the text by itself and understood that name, age and city are the column headers; then it numbered the rows and showed the table like any other DataFrame. It is this simplicity of reading that made CSV so popular: plain text that any tool, including Pandas, understands in a moment.",
     "ar": "قرأت Pandas السطر الأول من النص بنفسها وفهمت أن name و age و city هي رؤوس الأعمدة؛ ثم رقّمت الصفوف وعرضت الجدول كأي DataFrame آخر. بهذه البساطة في القراءة صار CSV محبوباً جداً: نص بسيط تفهمه أي أداة، ومنها Pandas، في لحظة."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nfrom io import StringIO\n\ncsv_data = StringIO(\"name,age,city\\nAli,25,Tehran\\nSara,30,Shiraz\\nReza,28,Qom\")\ndf = pd.read_csv(csv_data)\nprint(df.head(2))\nprint(len(df))",
    "out": "   name  age    city\n0   Ali   25  Tehran\n1  Sara   30  Shiraz\n3\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر فایل تو جداکننده‌ای غیر از کاما دارد، مثلاً نقطه‌ویرگول، در read_csv بنویس sep=\";\" تا پانداس ستون‌ها را درست جدا کند. هر وقت ساختار فایل عوض شد، می‌توانی همین پارامتر را دوباره تنظیم کنی.",
     "en": "If your file uses a separator other than a comma, for example a semicolon, write sep=\";\" inside read_csv and Pandas will split the columns correctly. You can adjust this same parameter again whenever the structure of your file changes.",
     "ar": "إذا كان ملفك يستخدم فاصلاً غير الفاصلة، مثل الفاصلة المنقوطة، اكتب sep=\";\" داخل read_csv لتفصل Pandas الأعمدة بشكل صحيح. يمكنك تعديل هذا المعامل نفسه مرة أخرى كلما تغيرت بنية ملفك."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "یک CSV سه‌ردیفی درباره حیوانات باغ وحش بساز با ستون‌های animal و age. جدول را بخوان، چاپ کن و میانگین سن را با round به دو رقم اعشار نشان بده.",
    "en": "Build a three-row CSV about zoo animals with the columns animal and age. Read the table, print it, and show the average age rounded to two decimals with round.",
    "ar": "تبني ملف CSV من ثلاثة صفوف عن حيوانات حديقة الحيوان بعمودَي animal و age. اقرأ الجدول واطبعه وأظهر متوسط العمر مقرباً إلى منزلتين عشريتين بـ round."
   },
   "hint": {
    "fa": "همان الگوی درس را تکرار کن: StringIO برای متن، pd.read_csv برای خواندن و round(df[\"age\"].mean(), 2) برای میانگین.",
    "en": "Repeat the pattern of the lesson: StringIO for the text, pd.read_csv to read it, and round(df[\"age\"].mean(), 2) for the average.",
    "ar": "أعد نمط الدرس نفسه: StringIO للنص، و pd.read_csv للقراءة، و round(df[\"age\"].mean(), 2) للمتوسط."
   },
   "starter": "import pandas as pd\n\n# متن CSV را بنویس، بخوان و میانگین سن را چاپ کن\ncsv_data = StringIO(\"animal,age\\ngiraffe,12\\nzebra,7\\nlion,9\")",
   "solution": "import pandas as pd\nfrom io import StringIO\n\ncsv_data = StringIO(\"animal,age\\ngiraffe,12\\nzebra,7\\nlion,9\")\ndf = pd.read_csv(csv_data)\nprint(df)\nprint(round(df['age'].mean(), 2))",
   "expected": "animal  age\n0  giraffe   12\n1    zebra    7\n2     lion    9\n9.33"
  },
  "quiz": [
   {
    "q": {
     "fa": "فایل CSV از نظر شکل، چیست؟",
     "en": "What is a CSV file in its shape?",
     "ar": "ما هو ملف CSV من حيث الشكل؟"
    },
    "options": [
     {
      "fa": "متن ساده‌ای که ستون‌هایش با کاما جدا شده‌اند",
      "en": "Plain text whose columns are separated by commas",
      "ar": "نص بسيط تفصل أعمدته الفواصل"
     },
     {
      "fa": "یک عکس از جدول داده",
      "en": "A picture of a data table",
      "ar": "صورة لجدول بيانات"
     },
     {
      "fa": "یک فایل صوتی فشرده",
      "en": "A compressed audio file",
      "ar": "ملف صوتي مضغوط"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام تابع پانداس فایل CSV را می‌خواند؟",
     "en": "Which Pandas function reads a CSV file?",
     "ar": "أي دالة من Pandas تقرأ ملف CSV؟"
    },
    "options": [
     {
      "fa": "pd.open_csv",
      "en": "pd.open_csv",
      "ar": "pd.open_csv"
     },
     {
      "fa": "pd.read_csv",
      "en": "pd.read_csv",
      "ar": "pd.read_csv"
     },
     {
      "fa": "pd.load_csv",
      "en": "pd.load_csv",
      "ar": "pd.load_csv"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در این درس StringIO چه کاری می‌کرد؟",
     "en": "What did StringIO do in this lesson?",
     "ar": "ماذا كانت تفعل StringIO في هذا الدرس؟"
    },
    "options": [
     {
      "fa": "نمودار می‌کشید",
      "en": "It drew charts",
      "ar": "كانت ترسم الرسوم البيانية"
     },
     {
      "fa": "فایل را حذف می‌کرد",
      "en": "It deleted the file",
      "ar": "كانت تحذف الملف"
     },
     {
      "fa": "متن را مثل محتوای یک فایل جلوه می‌داد",
      "en": "It made the text behave like file content",
      "ar": "جعلت النص يتصرف كمحتوى ملف"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "csv_data = StringIO(\"name,age\\nAli,25\")",
    "why": {
     "fa": "StringIO را باید از کتابخانه io بیاوری؛ اگر خط from io import StringIO را ننویسی، پایتون آن را نمی‌شناسد و NameError می‌گیری.",
     "en": "You must bring StringIO from the io library; if you skip the line from io import StringIO, Python does not recognize it and you get a NameError.",
     "ar": "يجب أن تجلب StringIO من مكتبة io؛ إذا تخطيت السطر from io import StringIO فلن تعرفها بايثون وتحصل على خطأ NameError."
    }
   },
   {
    "bad": "df = pd.read_csv(\"sales.csv\")",
    "why": {
     "fa": "اگر فایل sales.csv کنار کدت وجود نداشته باشد، این خط با خطای FileNotFoundError می‌ایستد؛ اول فایل را بساز یا مسیر درست را بده.",
     "en": "If the file sales.csv does not exist next to your code, this line stops with a FileNotFoundError; create the file first or pass the correct path.",
     "ar": "إذا لم يكن الملف sales.csv موجوداً بجانب كودك، يتوقف هذا السطر بخطأ FileNotFoundError؛ أنشئ الملف أولاً أو مرر المسار الصحيح."
    }
   }
  ]
 },
 {
  "id": "pandas-05-select-columns",
  "library": "pandas",
  "level": "beginner",
  "order": 5,
  "minutes": 10,
  "tags": [
   "columns",
   "dataframe"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "انتخاب ستون‌ها",
   "en": "Selecting Columns",
   "ar": "اختيار الأعمدة"
  },
  "goal": {
   "fa": "یک ستون را به شکل Series و چند ستون را به شکل DataFrame کوچک انتخاب کنی.",
   "en": "Select one column as a Series and several columns as a smaller DataFrame.",
   "ar": "تختار عموداً واحداً على شكل Series وعدة أعمدة على شكل DataFrame أصغر."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی یک جدول داری، معمولاً به همه ستون‌هایش نیاز نداری؛ مثل وقتی که از دفتر نمرات فقط ستون ریاضی را نگاه می‌کنی. برای برداشتن یک ستون، نامش را داخل براکت جلوی نام جدول می‌نویسی: df[\"age\"]. نتیجه یک Series است؛ همان ستون به همراه اندیس‌هایش.",
     "en": "When you have a table you rarely need all of its columns, just like when you look only at the math column of a grade book. To take a single column, write its name inside square brackets after the table name: df[\"age\"]. The result is a Series: the same column together with its index.",
     "ar": "عندما يكون لديك جدول نادراً ما تحتاج كل أعمدته، تماماً كالنظر إلى عمود الرياضيات فقط في دفتر الدرجات. لأخذ عمود واحد، اكتب اسمه بين قوسين مربعين بعد اسم الجدول: df[\"age\"]. النتيجة هي Series: العمود نفسه مع فهرسه."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'name': ['علی', 'سارا', 'رضا'],\n    'age': [25, 30, 28],\n    'city': ['تهران', 'شیراز', 'قم']\n})\nprint(df['age'])",
    "out": "0    25\n1    30\n2    28\nName: age, dtype: int64\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "دقت کن که یک جفت براکت گذاشتیم و نتیجه Series شد. اگر دو جفت براکت بگذاریم، یعنی داریم یک لیست از نام ستون‌ها می‌دهیم و پانداس یک DataFrame کوچک با همان ستون‌ها و به همان ترتیب برمی‌گرداند. پس قانون ساده است: یک جفت براکت یعنی یک ستون، دو جفت براکت یعنی لیستی از ستون‌ها.",
     "en": "Notice that we used one pair of brackets and the result came out as a Series. If you use two pairs of brackets, you are passing a list of column names, and Pandas returns a smaller DataFrame with exactly those columns in that order. So the rule is simple: one pair means one column, two pairs mean a list of columns.",
     "ar": "لاحظ أننا استخدمنا زوج قوسين واحد وأتت النتيجة على شكل Series. إذا استخدمت زوجين من الأقواس، فأنت تمرر قائمة من أسماء الأعمدة، وتعيد Pandas DataFrame أصغر بتلك الأعمدة بالضبط وبتلك الترتيب. فالقاعدة بسيطة: زوج واحد يعني عموداً واحداً، وزوجان يعني قائمة أعمدة."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'name': ['علی', 'سارا', 'رضا'],\n    'age': [25, 30, 28],\n    'city': ['تهران', 'شیراز', 'قم']\n})\nprint(df[['name', 'city']])",
    "out": "   name   city\n0   علی  تهران\n1  سارا  شیراز\n2   رضا     قم\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "ترتیب ستون‌ها داخل دو جفت براکت دست توست؛ اگر بنویسی df[[\"city\", \"name\"]] همان دو ستون با ترتیب برعکس چاپ می‌شوند. یادت باشد انتخاب یک ستون با یک جفت براکت خروجی را Series می‌کند، نه DataFrame.",
     "en": "The order of columns inside the double brackets is yours to choose; df[[\"city\", \"name\"]] prints the same two columns in the reversed order. Remember that selecting one column with a single pair of brackets gives you a Series, not a DataFrame.",
     "ar": "ترتيب الأعمدة داخل الزوجين من الأقواس بيدك؛ إذا كتبت df[[\"city\", \"name\"]] تطبع العمودان نفسهما بالترتيب المعكوس. تذكر أن اختيار عمود واحد بزوج قوسين واحد يعطيك Series وليس DataFrame."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از جدول فروشگاه، دو ستون product و price را با هم انتخاب کن و چاپ کن.",
    "en": "From the shop table select the two columns product and price together and print them.",
    "ar": "من جدول المتجر اختر العمودين product و price معاً واطبعهما."
   },
   "hint": {
    "fa": "دو جفت براکت لازم است: ستون‌ها را داخل یک لیست بگذار مثل df[[\"product\", \"price\"]].",
    "en": "You need two pairs of brackets: put the columns in a list like df[[\"product\", \"price\"]].",
    "ar": "تحتاج إلى زوجين من الأقواس: ضع الأعمدة في قائمة مثل df[[\"product\", \"price\"]]."
   },
   "starter": "import pandas as pd\n\n# دو ستون را با دو جفت براکت انتخاب کن\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر'], 'price': [25000, 3000, 15000], 'stock': [10, 50, 25]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({\n    'product': ['کتاب', 'مداد', 'دفتر'],\n    'price': [25000, 3000, 15000],\n    'stock': [10, 50, 25]\n})\nprint(df[['product', 'price']])",
   "expected": "product  price\n0    کتاب  25000\n1    مداد   3000\n2    دفتر  15000"
  },
  "quiz": [
   {
    "q": {
     "fa": "خروجی df[\"age\"] از چه نوعی است؟",
     "en": "What is the type of df[\"age\"]?",
     "ar": "ما نوع df[\"age\"]؟"
    },
    "options": [
     {
      "fa": "DataFrame",
      "en": "DataFrame",
      "ar": "DataFrame"
     },
     {
      "fa": "Series",
      "en": "Series",
      "ar": "Series"
     },
     {
      "fa": "لیست پایتونی",
      "en": "A Python list",
      "ar": "قائمة بايثون"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "برای انتخاب چند ستون با هم کدام نوشتار درست است؟",
     "en": "Which syntax is correct for selecting several columns together?",
     "ar": "أي صيغة صحيحة لاختيار عدة أعمدة معاً؟"
    },
    "options": [
     {
      "fa": "df(name, city)",
      "en": "df(name, city)",
      "ar": "df(name, city)"
     },
     {
      "fa": "df[\"name\", \"city\"]",
      "en": "df[\"name\", \"city\"]",
      "ar": "df[\"name\", \"city\"]"
     },
     {
      "fa": "df[[\"name\", \"city\"]]",
      "en": "df[[\"name\", \"city\"]]",
      "ar": "df[[\"name\", \"city\"]]"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اگر df[[\"city\", \"name\"]] بنویسی چه اتفاقی می‌افتد؟",
     "en": "What happens if you write df[[\"city\", \"name\"]]?",
     "ar": "ماذا يحدث إذا كتبت df[[\"city\", \"name\"]]؟"
    },
    "options": [
     {
      "fa": "دو ستون با ترتیب city و name چاپ می‌شوند",
      "en": "The two columns print in the order city and name",
      "ar": "يطبع العمودان بترتيب city ثم name"
     },
     {
      "fa": "پانداس خطا می‌دهد",
      "en": "Pandas raises an error",
      "ar": "تنتج Pandas خطأ"
     },
     {
      "fa": "فقط ستون city برگردانده می‌شود",
      "en": "Only the city column is returned",
      "ar": "يعاد عمود city فقط"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "df[name]",
    "why": {
     "fa": "نام ستون باید یک رشته و داخل کوتیشن باشد؛ بدون کوتیشن پایتون آن را متغیری به نام name می‌داند و NameError می‌گیری.",
     "en": "The column name must be a string in quotes; without quotes Python treats it as a variable called name and you get a NameError.",
     "ar": "يجب أن يكون اسم العمود سلسلة نصية بين علامتي تنصيص؛ بدون التنصيص تعاملت بايثون معه كمتغير اسمه name وتحصل على خطأ NameError."
    }
   },
   {
    "bad": "df['Age']",
    "why": {
     "fa": "نام ستون‌ها به بزرگی و کوچکی حروف حساس است؛ اگر ستون تو age باشد، Age پیدا نمی‌شود و خطای KeyError می‌گیری.",
     "en": "Column names are case sensitive; if your column is age, then Age is not found and you get a KeyError.",
     "ar": "أسماء الأعمدة حساسة لحالة الأحرف؛ إذا كان عمودك age فلن يُعثر على Age وتحصل على خطأ KeyError."
    }
   }
  ]
 },
 {
  "id": "pandas-06-loc-iloc",
  "library": "pandas",
  "level": "beginner",
  "order": 6,
  "minutes": 12,
  "tags": [
   "loc",
   "iloc"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "انتخاب سطرها با loc و iloc",
   "en": "Selecting Rows with loc and iloc",
   "ar": "اختيار الصفوف بـ loc و iloc"
  },
  "goal": {
   "fa": "فرق برچسب اندیس و شماره جایگاه را بفهمی و با loc و iloc سطر و خانه دلخواه را برداری.",
   "en": "Understand the difference between an index label and a position number, and take any row or cell with loc and iloc.",
   "ar": "تفهم الفرق بين وسم الفهرس ورقم الموضع، وتأخذ أي صف أو خلية بـ loc و iloc."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "برای برداشتن یک سطر از جدول دو کلید طلایی داریم: loc و iloc. loc با «برچسب اندیس» کار می‌کند و iloc با «شماره جایگاه» که از صفر شمرده می‌شود. وقتی جدول اندیس پیش‌فرض یعنی 0 و 1 و 2 دارد، این دو شبیه هم به نظر می‌رسند؛ پس این‌جا جدولی با برچسب‌های حرفی a و b و c می‌سازیم تا فرق‌شان را واضح ببینی.",
     "en": "To take a row out of the table we have two golden keys: loc and iloc. loc works with the index label, while iloc works with the position number counted from zero. When a table uses the default index 0, 1, 2 the two look identical, so here we build a table with letter labels a, b, c to see the difference clearly.",
     "ar": "لأخذ صف من الجدول لدينا مفتاحان ذهبيان: loc و iloc. يعمل loc مع وسم الفهرس، بينما يعمل iloc مع رقم الموضع الذي يُعد من الصفر. عندما يستخدم الجدول الفهرس الافتراضي 0 و1 و2 يبدوان متطابقين، لذا نبني هنا جدولاً بأوسمة حرفية a و b و c لنرى الفرق بوضوح."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame(\n    {'name': ['علی', 'سارا', 'رضا'], 'age': [25, 30, 28]},\n    index=['a', 'b', 'c']\n)\nprint(df.loc['b'])\nprint(df.iloc[0])",
    "out": "name    سارا\nage       30\nName: b, dtype: object\nname    علی\nage      25\nName: a, dtype: object\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "با loc برچسب b را خواستیم و سارا آمد؛ با iloc جایگاه صفر را خواستیم و علی آمد. یک سطرِ تنها از جدول، خروجی‌اش یک Series است که نامش همان برچسب سطر است. این جمله را در ذهنت نگه دار: loc برای برچسب است و iloc برای عدد.",
     "en": "With loc we asked for the label b and got Sara; with iloc we asked for position zero and got Ali. A single row of a table comes out as a Series whose name is the row label. Keep this sentence in your head: loc is for labels, iloc is for numbers.",
     "ar": "بـ loc طلبنا الوسم b فجاءت سارا؛ وبـ iloc طلبنا الموضع صفر فجاء علي. صف واحد من الجدول يخرج على شكل Series اسمه هو وسم الصف. احتفظ بهذه الجملة في ذهنك: loc للأوسمة و iloc للأرقام."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame(\n    {'name': ['علی', 'سارا', 'رضا'], 'age': [25, 30, 28]},\n    index=['a', 'b', 'c']\n)\nprint(df.loc['a', 'age'])\nprint(df.iloc[2, 0])",
    "out": "25\nرضا\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "قانون ساده: loc برای برچسب و iloc برای عدد. وقتی جدولت اندیس پیش‌فرض عددی دارد هر دو همان سطر را می‌دهند، ولی عادت درست را از همان اول بسا تا بعدها اشتباه نکنی.",
     "en": "A simple rule: loc for labels and iloc for numbers. When your table has the default numeric index both give the same row, but build the right habit from the start so you do not make mistakes later.",
     "ar": "قاعدة بسيطة: loc للأوسمة و iloc للأرقام. عندما يكون لجدولك الفهرس الرقمي الافتراضي يعطيان الصف نفسه، لكن ابنِ العادة الصحيحة من البداية كي لا تخطئ لاحقاً."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از جدول درس، سطرِ برچسب c را با loc و سطرِ جایگاه 1 را با iloc چاپ کن.",
    "en": "From the lesson table print the row with label c using loc and the row at position 1 using iloc.",
    "ar": "من جدول الدرس اطبع الصف ذا الوسم c باستخدام loc والصف في الموضع 1 باستخدام iloc."
   },
   "hint": {
    "fa": "برچسب داخل کوتیشن می‌آید: df.loc[\"c\"] ولی شماره جایگاه بدون کوتیشن است: df.iloc[1].",
    "en": "Labels go inside quotes: df.loc[\"c\"], while position numbers go without quotes: df.iloc[1].",
    "ar": "الأوسمة تكتب بين علامتي تنصيص: df.loc[\"c\"]، أما أرقام المواضع فبدون تنصيص: df.iloc[1]."
   },
   "starter": "import pandas as pd\n\n# با loc برچسب و با iloc شماره جایگاه را بده\ndf = pd.DataFrame({'name': ['علی', 'سارا', 'رضا'], 'age': [25, 30, 28]}, index=['a', 'b', 'c'])",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'name': ['علی', 'سارا', 'رضا'], 'age': [25, 30, 28]}, index=['a', 'b', 'c'])\nprint(df.loc['c'])\nprint(df.iloc[1])",
   "expected": "name    رضا\nage      28\nName: c, dtype: object\nname    سارا\nage       30\nName: b, dtype: object"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام یک با برچسب اندیس کار می‌کند؟",
     "en": "Which one works with the index label?",
     "ar": "أيهما يعمل مع وسم الفهرس؟"
    },
    "options": [
     {
      "fa": "iloc",
      "en": "iloc",
      "ar": "iloc"
     },
     {
      "fa": "loc",
      "en": "loc",
      "ar": "loc"
     },
     {
      "fa": "sort_values",
      "en": "sort_values",
      "ar": "sort_values"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "خروجی df.iloc[2, 0] در جدول این درس چیست؟",
     "en": "What is df.iloc[2, 0] in the table of this lesson?",
     "ar": "ما هي df.iloc[2, 0] في جدول هذا الدرس؟"
    },
    "options": [
     {
      "fa": "رضا",
      "en": "Reza",
      "ar": "رضا"
     },
     {
      "fa": "عدد 28",
      "en": "The number 28",
      "ar": "العدد 28"
     },
     {
      "fa": "برچسب c",
      "en": "The label c",
      "ar": "الوسم c"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در برش با loc مثل df.loc[\"a\":\"c\"] برچسب پایانی چه سرنوشتی دارد؟",
     "en": "In a loc slice like df.loc[\"a\":\"c\"], what happens to the end label?",
     "ar": "في شريحة loc مثل df.loc[\"a\":\"c\"] ما مصير الوسم الأخير؟"
    },
    "options": [
     {
      "fa": "کنار گذاشته می‌شود",
      "en": "It is left out",
      "ar": "يُستبعد"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "It raises an error",
      "ar": "ينتج عنه خطأ"
     },
     {
      "fa": "خودش هم داخل نتیجه می‌آید",
      "en": "It is included in the result too",
      "ar": "يُدخل هو أيضاً في النتيجة"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "df.loc[0]",
    "why": {
     "fa": "در این جدول برچسب اندیس‌ها حرفی است مثل a و b؛ عدد 0 برچسب نیست و KeyError می‌گیری. برای جایگاه عددی از iloc استفاده کن.",
     "en": "In this table the index labels are letters like a and b; the number 0 is not a label and you get a KeyError. Use iloc for a numeric position.",
     "ar": "في هذا الجدول أوسمة الفهرس حرفية مثل a و b؛ الرقم 0 ليس وسماً وتحصل على خطأ KeyError. استخدم iloc لموضع رقمي."
    }
   },
   {
    "bad": "df.iloc['b']",
    "why": {
     "fa": "iloc فقط عدد جایگاه می‌پذیرد؛ رشته b را نمی‌فهمد و خطا می‌دهد. برچسب‌ها مال loc هستند.",
     "en": "iloc only accepts a position number; it does not understand the string b and raises an error. Labels belong to loc.",
     "ar": "الـ iloc لا تقبل سوى رقم الموضع؛ لا تفهم السلسلة b وتنتج خطأ. الأوسمة تعود إلى loc."
    }
   }
  ]
 },
 {
  "id": "pandas-07-filter-rows",
  "library": "pandas",
  "level": "beginner",
  "order": 7,
  "minutes": 12,
  "tags": [
   "filter",
   "boolean"
  ],
  "points": 10,
  "animation": "filter-rows",
  "title": {
   "fa": "فیلتر کردن سطرها با شرط",
   "en": "Filtering Rows with a Condition",
   "ar": "تصفية الصفوف بشرط"
  },
  "goal": {
   "fa": "سطرهایی را که شرطی را برآورده می‌کنند جدا کنی و دو شرط را با & ترکیب کنی.",
   "en": "Pick the rows that satisfy a condition and combine two conditions with &.",
   "ar": "تختار الصفوف التي تحقق شرطاً وتدمج شرطين باستخدام &."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "قدرت اصلی پانداس این است که می‌توانی به آن بگویی: فقط سطرهایی را بده که یک شرط را دارند؛ مثل وقتی که از لیست کلاس فقط بچه‌های بالای ۱۸ سال را می‌خواهی. کافی است شرط را داخل براکت بنویسی: df[df[\"age\"] >= 25]. پانداس هر سطر را جداگانه آزمایش می‌کند و فقط سطرهای قبول‌شده را برمی‌گرداند.",
     "en": "The real power of Pandas is that you can tell it: give me only the rows that meet a condition, like picking only the students older than eighteen from a class list. You just write the condition inside the brackets: df[df[\"age\"] >= 25]. Pandas tests every row one by one and returns only the accepted rows.",
     "ar": "القوة الحقيقية في Pandas هي أنك تستطيع أن تقول لها: أعطني فقط الصفوف التي تحقق شرطاً، كأن تأخذ من قائمة الصف الطلاب الأكبر من ثمانية عشر عاماً فقط. يكفي أن تكتب الشرط داخل الأقواس: df[df[\"age\"] >= 25]. تختبر Pandas كل صفاً على حدة وتعيد الصفوف المقبولة فقط."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'name': ['علی', 'سارا', 'رضا', 'مریم'],\n    'age': [25, 30, 28, 22]\n})\nadults = df[df['age'] >= 25]\nprint(adults)",
    "out": "   name  age\n0   علی   25\n1  سارا   30\n2   رضا   28\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "ببین چه شد: مریم با سن ۲۲ حذف شد چون سطرش در آزمون شرط رد شد و سه سطر دیگر قبول شدند. شماره‌های اندیس هم با سطرهای خودشان ماندند تا همیشه بدانی هر سطر از کجا آمده. این الگوی df[شرط] را هر روز با داده‌ها استفاده خواهی کرد.",
     "en": "See what happened: Maryam with age 22 disappeared because her row failed the test, and the other three rows passed. The index numbers stayed with their own rows so you always know where each row came from. You will use this df[condition] pattern every single day with data.",
     "ar": "انظر ماذا حدث: اختفت مريم بعمرها 22 لأن صفها رسب في الاختبار، ونجحت الصفوف الثلاثة الأخرى. بقت أرقام الفهرس مع صفوفها كي تعرف دائماً من أين جاء كل صف. ستستخدم هذا النمط df[الشرط] كل يوم مع البيانات."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'name': ['علی', 'سارا', 'رضا', 'مریم'],\n    'age': [25, 30, 28, 22]\n})\nyoung = df[(df['age'] >= 25) & (df['age'] < 30)]\nprint(young)",
    "out": "  name  age\n0  علی   25\n2  رضا   28\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "برای ترکیب دو شرط از & به معنی «و» و از | به معنی «یا» استفاده کن و هر شرط را داخل پرانتز خودش بگذار؛ نوشتن کلمه‌های پایتونی and و or در فیلتر پانداس خطا می‌دهد. یادت باشد پرانتزها را فراموش نکنی، چون بدون آن‌ها اولویت عملگرها به هم می‌ریزد.",
     "en": "To combine two conditions use & for and and | for or, and put each condition inside its own parentheses. Using the Python words and and or inside a Pandas filter raises an error.",
     "ar": "لدمج شرطين استخدم & بمعنى و، و | بمعنى أو، وضع كل شرط بين قوسين خاصين به؛ استخدام كلمتي بايثون and و or داخل مرشح Pandas ينتج خطأ. لا تنسَ الأقواس لأن أولوية العمليات تختل بدونها."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از جدول کالاها فقط سطرهایی را نگه دار که قیمت‌شان کمتر از 20000 است و چاپ کن.",
    "en": "Keep only the rows of the products table whose price is below 20000 and print them.",
    "ar": "احتفظ فقط بالصفوف التي سعرها أقل من 20000 في جدول المنتجات واطبعها."
   },
   "hint": {
    "fa": "شرط را داخل براکت جدول بنویس: df[df[\"price\"] < 20000].",
    "en": "Write the condition inside the table brackets: df[df[\"price\"] < 20000].",
    "ar": "اكتب الشرط داخل أقواس الجدول: df[df[\"price\"] < 20000]."
   },
   "starter": "import pandas as pd\n\n# فقط کالاهای ارزان را فیلتر کن\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر', 'کیف'], 'price': [25000, 3000, 15000, 45000]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر', 'کیف'], 'price': [25000, 3000, 15000, 45000]})\ncheap = df[df['price'] < 20000]\nprint(cheap)",
   "expected": "product  price\n1    مداد   3000\n2    دفتر  15000"
  },
  "quiz": [
   {
    "q": {
     "fa": "df[df[\"age\"] > 20] چه چیزی برمی‌گرداند؟",
     "en": "What does df[df[\"age\"] > 20] return?",
     "ar": "ماذا تعيد df[df[\"age\"] > 20]؟"
    },
    "options": [
     {
      "fa": "فقط ستون age",
      "en": "Only the age column",
      "ar": "عمود age فقط"
     },
     {
      "fa": "سطرهایی که سن‌شان بیشتر از 20 است",
      "en": "The rows whose age is above 20",
      "ar": "الصفوف التي عمرها أكبر من 20"
     },
     {
      "fa": "همان جدول بدون هیچ تغییری",
      "en": "The same table with no change",
      "ar": "الجدول نفسه دون أي تغيير"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "برای ترکیب دو شرط در فیلتر پانداس چه می‌نویسی؟",
     "en": "What do you write to combine two conditions in a Pandas filter?",
     "ar": "ماذا تكتب لدمج شرطين في مرشح Pandas؟"
    },
    "options": [
     {
      "fa": "کلمه and بین دو شرط",
      "en": "The word and between the two conditions",
      "ar": "الكلمة and بين الشرطين"
     },
     {
      "fa": "علامت + بین دو شرط",
      "en": "The plus sign between the two conditions",
      "ar": "علامة + بين الشرطين"
     },
     {
      "fa": "علامت & با پرانتز دور هر شرط",
      "en": "The & sign with parentheses around each condition",
      "ar": "علامة & مع قوسين حول كل شرط"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "عبارت df[\"age\"] >= 25 به تنهایی چه چیزی می‌سازد؟",
     "en": "What does the expression df[\"age\"] >= 25 build by itself?",
     "ar": "ماذا يبني التعبير df[\"age\"] >= 25 وحده؟"
    },
    "options": [
     {
      "fa": "یک جدول جدید",
      "en": "A new table",
      "ar": "جدولاً جديداً"
     },
     {
      "fa": "یک رشته درست و نادرست برای هر سطر",
      "en": "A series of true and false for every row",
      "ar": "سلسلة من صحيح وخطأ لكل صف"
     },
     {
      "fa": "میانگین سن‌ها",
      "en": "The average of the ages",
      "ar": "متوسط الأعمار"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "df[(df['age'] >= 25) and (df['age'] < 30)]",
    "why": {
     "fa": "در فیلتر پانداس باید از & استفاده کنی نه از کلمه and؛ پایتون نمی‌داند درست و نادرستِ یک ستون کامل را چطور ترکیب کند و خطا می‌دهد.",
     "en": "In a Pandas filter you must use & and not the word and; Python does not know how to combine the truth values of a whole column and raises an error.",
     "ar": "في مرشح Pandas يجب أن تستخدم & لا الكلمة and؛ لا تعرف بايثون كيف تدمج قيم الصواب لعمود كامل وتنتج خطأ."
    }
   },
   {
    "bad": "df[df['age' >= 25]]",
    "why": {
     "fa": "اینجا مقایسه بین رشته age و عدد 25 انجام شده، نه بین مقادیر ستون؛ پایتون خطای TypeError می‌دهد. شرط باید روی خود ستون نوشته شود: df[\"age\"] >= 25.",
     "en": "Here the string age is compared with the number 25, not the column values; Python raises a TypeError. The condition must be written on the column itself: df[\"age\"] >= 25.",
     "ar": "هنا تمت المقارنة بين السلسلة age والعدد 25، لا بين قيم العمود؛ تنتج بايثون خطأ TypeError. يجب كتابة الشرط على العمود نفسه: df[\"age\"] >= 25."
    }
   }
  ]
 },
 {
  "id": "pandas-08-sorting",
  "library": "pandas",
  "level": "beginner",
  "order": 8,
  "minutes": 10,
  "tags": [
   "sort",
   "pandas"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "مرتب‌سازی با sort_values",
   "en": "Sorting with sort_values",
   "ar": "الترتيب باستخدام sort_values"
  },
  "goal": {
   "fa": "جدول را بر اساس یک ستون از کوچک به بزرگ یا برعکس مرتب کنی و اندیس را از نو بسازی.",
   "en": "Sort a table by one column in either direction and rebuild the index afterwards.",
   "ar": "ترتب الجدول حسب عمود واحد في الاتجاهين وتعيد بناء الفهرس بعدها."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "گاهی می‌خواهی جدول را مثل لیست دانش‌آموزان بر اساس نمره مرتب کنی؛ از کم به زیاد یا برعکس. تابع sort_values این کار را می‌کند: فقط نام ستون را به آن بده. پانداس سطرها را با هم جابه‌جا می‌کند تا نمره علی همیشه با خود علی بماند؛ هیچ‌وقت داده‌ها از هم جدا نمی‌شوند.",
     "en": "Sometimes you want the table ordered like a class list sorted by grade, from smallest to largest or the other way. The sort_values function does this: just give it the column name. Pandas moves the rows together so the grade of Ali always stays glued to Ali himself; the data never gets separated.",
     "ar": "أحياناً تريد ترتيب الجدول مثل قائمة الطلاب حسب الدرجة، من الأصغر إلى الأكبر أو العكس. تقوم الدالة sort_values بذلك: أعطها اسم العمود فقط. تنقل Pandas الصفوف معاً كي تبقى درجة علي ملتصقة بعلي نفسه؛ لا تنفصل البيانات أبداً."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'name': ['علی', 'سارا', 'رضا', 'مریم'],\n    'score': [18, 15, 20, 17]\n})\nprint(df.sort_values('score'))",
    "out": "   name  score\n1  سارا     15\n3  مریم     17\n0   علی     18\n2   رضا     20\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "به شماره‌های سمت چپ نگاه کن: حالا 1 و 3 و 0 و 2 شده‌اند. اندیس، شناسنامه هر سطر است و در مرتب‌سازی همراهش سفر می‌کند. اگر شماره‌های تازه و مرتب از صفر می‌خواهی، بعد از مرتب‌سازی از reset_index با پارامتر drop=True استفاده کن؛ مثل کد بعدی.",
     "en": "Look at the numbers on the left: they are now 1, 3, 0, 2. The index is the identity card of each row and travels with it during sorting. If you want fresh tidy numbers from zero, call reset_index with drop=True after sorting, exactly like the next block.",
     "ar": "انظر إلى الأرقام على اليسار: صارت الآن 1 و3 و0 و2. الفهرس هو بطاقة هوية كل صف ويسافر معه أثناء الترتيب. إذا أردت أرقاماً جديدة مرتبة من الصفر، فاستدعِ reset_index بالمعامل drop=True بعد الترتيب، تماماً مثل الكود التالي."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'name': ['علی', 'سارا', 'رضا', 'مریم'],\n    'score': [18, 15, 20, 17]\n})\ntop = df.sort_values('score', ascending=False).reset_index(drop=True)\nprint(top)",
    "out": "   name  score\n0   رضا     20\n1   علی     18\n2  مریم     17\n3  سارا     15\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "پارامتر ascending=False یعنی مرتب‌سازی از بزرگ به کوچک. برای مرتب‌سازی بر اساس چند ستون هم‌زمان، یک لیست از نام‌ها بده مثل sort_values([\"city\", \"score\"]).",
     "en": "The parameter ascending=False sorts from large to small. To sort by several columns at once, pass a list of names like sort_values([\"city\", \"score\"]).",
     "ar": "المعامل ascending=False يعني الترتيب من الأكبر إلى الأصغر. للترتيب حسب عدة أعمدة في آن واحد، مرر قائمة أسماء مثل sort_values([\"city\", \"score\"])."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "کالاها را بر اساس ستون price از گران‌ترین به ارزان‌ترین مرتب کن و چاپ کن.",
    "en": "Sort the products by the price column from the most expensive to the cheapest and print them.",
    "ar": "رتب المنتجات حسب عمود price من الأغلى إلى الأرخص واطبعها."
   },
   "hint": {
    "fa": "به ascending=False نیاز داری تا جهت مرتب‌سازی برعکس شود.",
    "en": "You need ascending=False to reverse the sort direction.",
    "ar": "تحتاج إلى ascending=False لعكس اتجاه الترتيب."
   },
   "starter": "import pandas as pd\n\n# کالاها را از گران به ارزان مرتب کن\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر'], 'price': [25000, 3000, 15000]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر'], 'price': [25000, 3000, 15000]})\nprint(df.sort_values('price', ascending=False))",
   "expected": "product  price\n0    کتاب  25000\n2    دفتر  15000\n1    مداد   3000"
  },
  "quiz": [
   {
    "q": {
     "fa": "df.sort_values(\"score\") به‌صورت پیش‌فرض چطور مرتب می‌کند؟",
     "en": "How does df.sort_values(\"score\") sort by default?",
     "ar": "كيف ترتب df.sort_values(\"score\") بشكل افتراضي؟"
    },
    "options": [
     {
      "fa": "از کوچک به بزرگ",
      "en": "From small to large",
      "ar": "من الصغير إلى الكبير"
     },
     {
      "fa": "از بزرگ به کوچک",
      "en": "From large to small",
      "ar": "من الكبير إلى الصغير"
     },
     {
      "fa": "به ترتیب الفبای ستون‌ها",
      "en": "Alphabetically by the columns",
      "ar": "أبجدياً حسب الأعمدة"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "بعد از sort_values شماره‌های کنار سطرها چه می‌شوند؟",
     "en": "What happens to the numbers beside the rows after sort_values?",
     "ar": "ماذا يحدث للأرقام بجانب الصفوف بعد sort_values؟"
    },
    "options": [
     {
      "fa": "از صفر دوباره شمرده می‌شوند",
      "en": "They are counted again from zero",
      "ar": "تُعد من الصفر مرة أخرى"
     },
     {
      "fa": "خالی می‌شوند",
      "en": "They become empty",
      "ar": "تصبح فارغة"
     },
     {
      "fa": "با سطر خودشان جابه‌جا می‌شوند چون اندیس هر سطر هستند",
      "en": "They move with their own rows because they are the row index",
      "ar": "تنتقل مع صفوفها لأنها فهرس الصف"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "برای دیدن گران‌ترین کالاها در بالای جدول چه می‌نویسی؟",
     "en": "What do you write to see the most expensive products at the top?",
     "ar": "ماذا تكتب لرؤية أغلى المنتجات في الأعلى؟"
    },
    "options": [
     {
      "fa": "sort_values(\"price\", ascending=False)",
      "en": "sort_values(\"price\", ascending=False)",
      "ar": "sort_values(\"price\", ascending=False)"
     },
     {
      "fa": "sort_values(\"price\")",
      "en": "sort_values(\"price\")",
      "ar": "sort_values(\"price\")"
     },
     {
      "fa": "sort_values(-\"price\")",
      "en": "sort_values(-\"price\")",
      "ar": "sort_values(-\"price\")"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "df.sort_values(price)",
    "why": {
     "fa": "نام ستون باید رشته و داخل کوتیشن باشد: sort_values(\"price\"). بدون کوتیشن پایتون price را متغیری ناشناخته می‌داند و NameError می‌گیری.",
     "en": "The column name must be a string in quotes: sort_values(\"price\"). Without quotes Python treats price as an unknown variable and you get a NameError.",
     "ar": "يجب أن يكون اسم العمود سلسلة بين علامتي تنصيص: sort_values(\"price\"). بدون التنصيص تعاملت بايثون مع price كمتغير غير معروف وتحصل على خطأ NameError."
    }
   },
   {
    "bad": "df.sort_values('price', descending=True)",
    "why": {
     "fa": "نام پارامتر درست ascending است نه descending؛ برای برعکس کردن بنویس ascending=False. پارامتر ناشناخته خطای TypeError می‌دهد.",
     "en": "The correct parameter is named ascending, not descending; to reverse the order write ascending=False. An unknown parameter raises a TypeError.",
     "ar": "الاسم الصحيح للمعامل هو ascending وليس descending؛ لعكس الترتيب اكتب ascending=False. المعامل غير المعروف ينتج خطأ TypeError."
    }
   }
  ]
 },
 {
  "id": "pandas-09-groupby",
  "library": "pandas",
  "level": "beginner",
  "order": 9,
  "minutes": 12,
  "tags": [
   "groupby",
   "pandas"
  ],
  "points": 10,
  "animation": "groupby-rows",
  "title": {
   "fa": "گروه‌بندی با groupby",
   "en": "Grouping with groupby",
   "ar": "التجميع باستخدام groupby"
  },
  "goal": {
   "fa": "سطرها را بر اساس یک ستون گروه کنی و برای هر گروه جمع یا میانگین حساب کنی.",
   "en": "Group rows by one column and compute a sum or mean for every group.",
   "ar": "تجمع الصفوف حسب عمود واحد وتحسب المجموع أو المتوسط لكل مجموعة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "فرض کن یک مغازه کوچک داری و چند فروشنده؛ آخر ماه می‌خواهی بدانی هر نفر چقدر فروخته. حساب کردن دستی این‌ها خسته‌کننده و پر از اشتباه است. متد groupby همه کار را می‌کند: سطرها را بر اساس مقدار یک ستون در گروه‌ها جمع می‌کند و بعد روی هر گروه یک محاسبه انجام می‌دهد، مثل جمع فروش هر فروشنده.",
     "en": "Imagine you have a small shop with several sellers, and at the end of the month you want to know how much each one sold. Doing it by hand is tiring and full of mistakes. The groupby method does the whole job: it collects the rows into groups by the value of one column and then runs a calculation on each group, like the total of each seller.",
     "ar": "تخيّل أن لديك متجراً صغيراً وعدة بائعين، وفي نهاية الشهر تريد معرفة مقدار مبيعات كل منهم. الحساب اليدوي مرهق ومليء بالأخطاء. تقوم الدالة groupby بالعمل كله: تجمع الصفوف في مجموعات حسب قيمة عمود واحد ثم تجري حساباً على كل مجموعة، مثل مجموع مبيعات كل بائع."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\nsales = pd.DataFrame({\n    'seller': ['علی', 'سارا', 'علی', 'رضا', 'سارا'],\n    'amount': [100, 200, 150, 300, 250]\n})\ntotal = sales.groupby('seller')['amount'].sum()\nprint(total)",
    "out": "seller\nرضا     300\nسارا    450\nعلی     250\nName: amount, dtype: int64\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "groupby در سه قدم کوتاه کار می‌کند: اول سطرها را می‌شکند و به هر فروشنده یک گروه می‌دهد؛ بعد محاسبه را که این‌جا sum است روی هر گروه اجرا می‌کند؛ در پایان نتیجه گروه‌ها را در یک Series مرتب کنار هم می‌چیند. به این الگوی سه‌قمی معروف گفته می‌شود: بشکن، اجرا کن، ترکیب کن.",
     "en": "groupby works in three short steps: first it breaks the rows and gives every seller a group; then it applies the calculation, here sum, on every group; finally it stacks the group results side by side into one tidy Series. This three-beat pattern has a famous name: split, apply, combine.",
     "ar": "تعمل groupby في ثلاث خطوات قصيرة: أولاً تكسر الصفوف وتعطي كل بائع مجموعة؛ ثم تطبق الحساب، وهو هنا sum، على كل مجموعة؛ وأخيراً ترص نتائج المجموعات جنباً إلى جنب في Series مرتبة. لهذا النمط الثلاثي اسم مشهور: قسّم، طبّق، ادمج."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\nsales = pd.DataFrame({\n    'seller': ['علی', 'سارا', 'علی', 'رضا', 'سارا'],\n    'amount': [100, 200, 150, 300, 250]\n})\nprint(sales.groupby('seller')['amount'].mean().round(2))",
    "out": "seller\nرضا     300.0\nسارا    225.0\nعلی     125.0\nName: amount, dtype: float64\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "فراموش نکن که groupby به تنهایی هیچ محاسبه‌ای انجام نمی‌دهد؛ باید بگویی روی کدام ستون و با کدام تابع، مثل groupby(\"seller\")[\"amount\"].sum(). نوشتن فقط sales.groupby(\"seller\") یک شی نیمه‌کاره می‌سازد که چاپش چیزی مفید نشان نمی‌دهد.",
     "en": "Do not forget that groupby alone computes nothing; you must say which column and which function, like groupby(\"seller\")[\"amount\"].sum(). Writing only sales.groupby(\"seller\") leaves an unfinished object that prints nothing useful.",
     "ar": "لا تنسَ أن groupby وحدها لا تحسب شيئاً؛ يجب أن تقول أي عمود وأي دالة، مثل groupby(\"seller\")[\"amount\"].sum(). كتابة sales.groupby(\"seller\") فقط تترك كائناً ناقصاً لا يطبع شيئاً مفيداً."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با groupby جمع فروش هر فروشنده را حساب کن و چاپ کن.",
    "en": "Use groupby to compute the total sales of every seller and print the result.",
    "ar": "استخدم groupby لحساب مجموع مبيعات كل بائع واطبع النتيجة."
   },
   "hint": {
    "fa": "الگو: sales.groupby(\"seller\")[\"amount\"].sum() یعنی گروه بر اساس فروشنده و جمع روی ستون amount.",
    "en": "The pattern: sales.groupby(\"seller\")[\"amount\"].sum() means group by seller and sum the amount column.",
    "ar": "النمط: sales.groupby(\"seller\")[\"amount\"].sum() أي تجميع حسب البائع وجمع عمود amount."
   },
   "starter": "import pandas as pd\n\n# سطرها را بر اساس seller گروه کن و جمع بزن\nsales = pd.DataFrame({'seller': ['علی', 'سارا', 'علی', 'رضا'], 'amount': [100, 200, 150, 300]})",
   "solution": "import pandas as pd\n\nsales = pd.DataFrame({'seller': ['علی', 'سارا', 'علی', 'رضا'], 'amount': [100, 200, 150, 300]})\nprint(sales.groupby('seller')['amount'].sum())",
   "expected": "seller\nرضا     300\nسارا    200\nعلی     250\nName: amount, dtype: int64"
  },
  "quiz": [
   {
    "q": {
     "fa": "sales.groupby(\"seller\") به تنهایی چه چیزی می‌دهد؟",
     "en": "What does sales.groupby(\"seller\") give you alone?",
     "ar": "ماذا تعطي sales.groupby(\"seller\") وحدها؟"
    },
    "options": [
     {
      "fa": "جدول نهایی جمع‌شده",
      "en": "The final summed table",
      "ar": "الجدول النهائي المجمّع"
     },
     {
      "fa": "یک شی گروه‌بندی‌شده نیمه‌کاره که باید روی آن محاسبه کنی",
      "en": "An unfinished grouped object you must calculate on",
      "ar": "كائناً مجمّعاً ناقصاً يجب أن تحسب عليه"
     },
     {
      "fa": "پیام خطا",
      "en": "An error message",
      "ar": "رسالة خطأ"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در sales.groupby(\"seller\")[\"amount\"].sum() نقش ستون seller چیست؟",
     "en": "In sales.groupby(\"seller\")[\"amount\"].sum() what is the role of the seller column?",
     "ar": "في sales.groupby(\"seller\")[\"amount\"].sum() ما دور عمود seller؟"
    },
    "options": [
     {
      "fa": "ستونی که جمع می‌شود",
      "en": "The column that gets summed",
      "ar": "العمود الذي يُجمع"
     },
     {
      "fa": "نام اندیس خروجی",
      "en": "The name of the output index",
      "ar": "اسم فهرس المخرجات"
     },
     {
      "fa": "کلید گروه‌بندی سطرها",
      "en": "The key that groups the rows",
      "ar": "المفتاح الذي يجمع الصفوف في مجموعات"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اگر به‌جای sum تابع mean را صدا بزنی چه می‌گیری؟",
     "en": "If you call mean instead of sum, what do you get?",
     "ar": "إذا استدعيت mean بدلاً من sum فماذا تحصل؟"
    },
    "options": [
     {
      "fa": "جمع هر گروه",
      "en": "The sum of every group",
      "ar": "مجموع كل مجموعة"
     },
     {
      "fa": "میانگین هر گروه",
      "en": "The mean of every group",
      "ar": "متوسط كل مجموعة"
     },
     {
      "fa": "تعداد سطرهای هر گروه",
      "en": "The number of rows in every group",
      "ar": "عدد صفوف كل مجموعة"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "print(sales.groupby('seller'))",
    "why": {
     "fa": "گروه‌بندی به تنهایی محاسبه‌ای انجام نمی‌دهد؛ باید روی ستون دلخواه تابعی مثل sum یا mean صدا بزنی تا عدد ببینی. چاپ مستقیم فقط یک شی GroupBy را نشان می‌دهد.",
     "en": "Grouping alone performs no calculation; you must call a function like sum or mean on the chosen column to see numbers. Printing it directly only shows a GroupBy object.",
     "ar": "التجميع وحده لا يجري أي حساب؛ يجب أن تستدعي دالة مثل sum أو mean على العمود المختار لترى أرقاماً. طباعتها مباشرة تعرض كائن GroupBy فقط."
    }
   },
   {
    "bad": "sales.groupby()['amount'].sum()",
    "why": {
     "fa": "داخل پرانتز groupby باید نام ستون گروه‌بندی بیاید؛ بدون آن پانداس نمی‌داند بر اساس چه گروه کند و خطای TypeError می‌دهد.",
     "en": "The groupby parentheses must contain the name of the grouping column; without it Pandas does not know what to group by and raises a TypeError.",
     "ar": "يجب أن يحتوي قوسا groupby على اسم عمود التجميع؛ بدونها لا تعرف Pandas على أي أساس تجمّع وتنتج خطأ TypeError."
    }
   }
  ]
 },
 {
  "id": "pandas-10-aggregation",
  "library": "pandas",
  "level": "beginner",
  "order": 10,
  "minutes": 10,
  "tags": [
   "aggregation",
   "pandas"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "توابع تجمیعی: sum، mean، count و agg",
   "en": "Aggregation Functions: sum, mean, count and agg",
   "ar": "دوال التجميع: sum و mean و count و agg"
  },
  "goal": {
   "fa": "مفهوم تجمیع را بفهمی و با توابع آماده و agg چند خلاصه را یکجا بگیری.",
   "en": "Understand aggregation and grab several summaries at once with ready functions and agg.",
   "ar": "تفهم مفهوم التجميع وتحصل على عدة ملخصات دفعة واحدة بالدوال الجاهزة و agg."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "تجمیع یعنی گرفتن چند عدد و خلاصه‌کردن آن‌ها در یک عدد: وقتی میانگین نمره‌های کلاس را می‌گیری، یک عدد به دست می‌آید که وضع کل کلاس را نشان می‌دهد. پانداس توابع تجمیعی آماده دارد: sum جمع می‌زند، mean میانگین می‌گیرد، max و min بیشترین و کمترین را پیدا می‌کنند و count تعداد مقدارهای موجود و غیر خالی را می‌شمارد.",
     "en": "Aggregation means taking many numbers and squeezing them into one summary: when you average the grades of a class, one single number appears that describes the whole class. Pandas ships with ready aggregation functions: sum adds, mean averages, max and min find the extremes, and count tells how many non-empty values exist.",
     "ar": "التجميع يعني أخذ أعداد كثيرة وضغطها في ملخص واحد: عندما تحسب متوسط درجات الصف يظهر رقم واحد يصف الصف كله. توفر Pandas دوال تجميع جاهزة: sum تجمع، و mean تحسب المتوسط، و max و min تجدان الحدين، و count تُعد القيم الموجودة غير الفارغة."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'product': ['کتاب', 'مداد', 'دفتر', 'کیف'],\n    'price': [25000, 3000, 15000, 45000]\n})\nprint(df['price'].sum())\nprint(round(df['price'].mean(), 2))\nprint(df['price'].count())",
    "out": "88000\n22000.0\n4\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "از چهار عدد قیمت، سه خلاصه به دست آمد: 88000 جمع همه قیمت‌هاست، 22000.0 میانگین و 4 تعداد مقدارها. دقت کن که count همان len نیست؛ count مقدارهای واقعاً موجود را می‌شمارد و وقتی بعضی خانه‌ها خالی باشند، این دو می‌توانند فرق کنند.",
     "en": "From four price numbers came three summaries: 88000 is the total of all prices, 22000.0 is the average and 4 is the count. Note that count is not len; count counts values that really exist, and when some cells are empty the two can differ.",
     "ar": "من أربعة أرقام أسعار جاءت ثلاثة ملخصات: 88000 مجموع كل الأسعار، و 22000.0 المتوسط، و 4 عدد القيم. لاحظ أن count ليست len؛ count تُعد القيم الموجودة فعلاً، وعندما تكون بعض الخلايا فارغة يمكن أن يختلف الاثنان."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'product': ['کتاب', 'مداد', 'دفتر', 'کیف'],\n    'price': [25000, 3000, 15000, 45000]\n})\nprint(df['price'].agg(['sum', 'min', 'max']))",
    "out": "sum    88000\nmin     3000\nmax    45000\nName: price, dtype: int64\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "متد agg یک لیست از نام توابع را می‌پذیرد و همه را یکجا جواب می‌دهد: agg([\"mean\", \"sum\"]). این جدول کوچک دقیقاً همان چیزی است که در بالای یک گزارش مدیریتی دوست دارند ببینند.",
     "en": "The agg method accepts a list of function names and answers all of them at once: agg([\"mean\", \"sum\"]). This small table is exactly what managers love to see at the top of a report.",
     "ar": "تقبل الدالة agg قائمة من أسماء الدوال وتجيب عنها كلها دفعة واحدة: agg([\"mean\", \"sum\"]). هذا الجدول الصغير هو بالضبط ما يحب المديرون أن يرونه في أعلى تقرير."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای ستون quantity کمترین و بیشترین را با agg بگیر و میانگین را جدا با round به دو رقم اعشار چاپ کن.",
    "en": "Get the minimum and maximum of the quantity column with agg, and print the mean separately rounded to two decimals with round.",
    "ar": "احصل على أدنى وأعلى قيمة لعمود quantity باستخدام agg، واطبع المتوسط منفصلاً مقرباً إلى منزلتين عشريتين بـ round."
   },
   "hint": {
    "fa": "برای چند تابع از agg([\"min\", \"max\"]) استفاده کن و برای میانگین از round(df[\"quantity\"].mean(), 2).",
    "en": "For several functions use agg([\"min\", \"max\"]) and for the mean use round(df[\"quantity\"].mean(), 2).",
    "ar": "لعدة دوال استخدم agg([\"min\", \"max\"])، وللمتوسط استخدم round(df[\"quantity\"].mean(), 2)."
   },
   "starter": "import pandas as pd\n\n# با agg چند خلاصه را یکجا بگیر\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر'], 'quantity': [10, 50, 25]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر'], 'quantity': [10, 50, 25]})\nprint(df['quantity'].agg(['min', 'max']))\nprint(round(df['quantity'].mean(), 2))",
   "expected": "min    10\nmax    50\nName: quantity, dtype: int64\n28.33"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام تابع تعداد مقدارهای موجود و غیر خالی را می‌شمارد؟",
     "en": "Which function counts the existing non-empty values?",
     "ar": "أي دالة تُعد القيم الموجودة غير الفارغة؟"
    },
    "options": [
     {
      "fa": "sum",
      "en": "sum",
      "ar": "sum"
     },
     {
      "fa": "count",
      "en": "count",
      "ar": "count"
     },
     {
      "fa": "mean",
      "en": "mean",
      "ar": "mean"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "میانگین ستون price را چطور می‌گیری؟",
     "en": "How do you take the mean of the price column?",
     "ar": "كيف تحسب متوسط عمود price؟"
    },
    "options": [
     {
      "fa": "df.mean(\"price\")",
      "en": "df.mean(\"price\")",
      "ar": "df.mean(\"price\")"
     },
     {
      "fa": "df[\"price\"].sum()",
      "en": "df[\"price\"].sum()",
      "ar": "df[\"price\"].sum()"
     },
     {
      "fa": "df[\"price\"].mean()",
      "en": "df[\"price\"].mean()",
      "ar": "df[\"price\"].mean()"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "خروجی agg([\"sum\", \"max\"]) چه شکلی است؟",
     "en": "What shape is the output of agg([\"sum\", \"max\"])?",
     "ar": "ما شكل مخرجات agg([\"sum\", \"max\"])؟"
    },
    "options": [
     {
      "fa": "یک عدد تنها",
      "en": "A single number",
      "ar": "رقم واحد"
     },
     {
      "fa": "یک Series با یک سطر برای هر تابع",
      "en": "A Series with one row per function",
      "ar": "Series بصف واحد لكل دالة"
     },
     {
      "fa": "همان جدول اولیه بدون تغییر",
      "en": "The original table unchanged",
      "ar": "الجدول الأصلي دون تغيير"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "df['price'].agg('sum', 'max')",
    "why": {
     "fa": "چند تابع را باید داخل یک لیست بدهی: agg([\"sum\", \"max\"]). دادن دو رشته جداگانه خطای TypeError می‌دهد.",
     "en": "Several functions must be passed inside one list: agg([\"sum\", \"max\"]). Passing two separate strings raises a TypeError.",
     "ar": "يجب تمرير عدة دوال داخل قائمة واحدة: agg([\"sum\", \"max\"]). تمرير سلسلتين منفصلتين ينتج خطأ TypeError."
    }
   },
   {
    "bad": "df['name'].mean()",
    "why": {
     "fa": "میانگین گرفتن از ستون متنی بی‌معناست و خطا یا نتیجه بی‌ربط می‌دهد؛ توابع تجمیعی عددی را روی ستون‌های عددی صدا بزن.",
     "en": "Taking the mean of a text column is meaningless and gives an error or a strange result; call numeric aggregation functions on numeric columns.",
     "ar": "حساب متوسط عمود نصي لا معنى له وينتج خطأ أو نتيجة غريبة؛ استدعِ دوال التجميع الرقمية على الأعمدة الرقمية."
    }
   }
  ]
 },
 {
  "id": "pandas-11-missing-data",
  "library": "pandas",
  "level": "beginner",
  "order": 11,
  "minutes": 12,
  "tags": [
   "missing-data",
   "pandas"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "مقادیر گم‌شده: isna، fillna و dropna",
   "en": "Missing Values: isna, fillna and dropna",
   "ar": "القيم المفقودة: isna و fillna و dropna"
  },
  "goal": {
   "fa": "جاهای خالی را پیدا کنی و بین پر کردن با fillna و حذف با dropna انتخاب کنی.",
   "en": "Find the empty cells and choose between filling them with fillna or dropping rows with dropna.",
   "ar": "تجد الخلايا الفارغة وتختار بين ملئها بـ fillna أو حذف صفوفها بـ dropna."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "داده‌های واقعی همیشه سوراخ‌سوراخ‌اند: دانش‌آموزی امتحان را از دست داده، مشتری‌ای شماره تلفنش را ننوشته. پانداس این جاهای خالی را با نشان NaN علامت می‌زند که خلاصه Not a Number یعنی «عدم عدد» است. اول باید بدانی سوراخ‌ها کجایند: تابع isna برای هر خانه درست یا نادرست می‌دهد و اگر آن را جمع کنی، تعداد خانه‌های خالی هر ستون را می‌بینی.",
     "en": "Real data always has holes: a student who missed the exam, a customer who did not leave a phone number. Pandas marks these holes with the sign NaN, short for Not a Number. First you must know where the holes are: isna answers true or false for every cell, and if you sum it, you get the number of empty cells per column.",
     "ar": "البيانات الحقيقية دائماً فيها ثقوب: طالب فوّت الامتحان، زبون لم يكتب رقم هاتفه. تضع Pandas علامة على هذه الثقوب بالرمز NaN وهو اختصار Not a Number. أولاً يجب أن تعرف أين الثقوب: تعطي الدالة isna صحيح أو خطأ لكل خلية، وإذا جمعتها رأيت عدد الخلايا الفارغة في كل عمود."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'name': ['علی', 'سارا', 'رضا'],\n    'age': [25, None, 28]\n})\nprint(df.isna().sum())",
    "out": "name    0\nage     1\ndtype: int64\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "خروجی می‌گوید ستون name هیچ خانه خالی ندارد و ستون age دقیقاً یک خانه خالی دارد. مقدار None که داخل لیست نوشتیم، پانداس بی‌سر و صدا به NaN تبدیلش کرد. دو راه درمان داریم: پر کردن سوراخ با fillna یا دور انداختن کل سطر با dropna؛ هر دو را در کد بعدی می‌بینی.",
     "en": "The output says the name column has no empty cells and the age column has exactly one. The None we wrote inside the list was quietly turned into NaN by Pandas. There are two cures: fill the hole with fillna or throw the whole row away with dropna; you see both in the next block.",
     "ar": "تقول المخرجات إن عمود name لا يحتوي أي خلية فارغة وإن عمود age يحتوي خلية فارغة واحدة بالضبط. حوّلت Pandas القيمة None التي كتبناها في القائمة بصمت إلى NaN. لدينا علاجان: ملء الثقب بـ fillna أو رمي الصف كله بـ dropna؛ وتراهما في الكود التالي."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'name': ['علی', 'سارا', 'رضا'],\n    'age': [25, None, 28]\n})\nprint(df['age'].fillna(df['age'].mean()).round(2))\nprint(df.dropna())",
    "out": "0    25.0\n1    26.5\n2    28.0\nName: age, dtype: float64\n  name   age\n0  علی  25.0\n2  رضا  28.0\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "انتخاب بین fillna و dropna به داده بستگی دارد. اگر خانه‌های خالی کم باشند dropna سریع است ولی سطرها را دور می‌ریزد؛ پر کردن ستون عددی با میانگین همه سطرها را نگه می‌دارد و معمولاً انتخاب امن‌تری است.",
     "en": "Choosing between fillna and dropna depends on the data. If empty cells are few, dropna is fast but throws rows away, while filling a numeric column with its mean keeps every row and is usually the safer choice.",
     "ar": "الاختيار بين fillna و dropna يعتمد على البيانات. إذا كانت الخلايا الفارغة قليلة فالـ dropna سريعة لكنها ترمي الصفوف، بينما ملء العمود الرقمي بمتوسطه يحفظ كل الصفوف وهو عادة الخيار الأكثر أماناً."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "خانه‌های خالی ستون score را با صفر پر کن و سپس جمع ستون پرشده را چاپ کن.",
    "en": "Fill the empty cells of the score column with zero, then print the sum of the filled column.",
    "ar": "املأ الخلايا الفارغة لعمود score بالصفر، ثم اطبع مجموع العمود بعد الملء."
   },
   "hint": {
    "fa": "ستون پرشده را با df[\"score\"].fillna(0) بگیر و بعد با sum جمعش کن.",
    "en": "Take the filled column with df[\"score\"].fillna(0) and then add it up with sum.",
    "ar": "خذ العمود الممتلئ بـ df[\"score\"].fillna(0) ثم اجمعه بـ sum."
   },
   "starter": "import pandas as pd\n\n# خالی‌های ستون score را با صفر پر کن\ndf = pd.DataFrame({'name': ['علی', 'سارا', 'رضا'], 'score': [18, None, 20]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'name': ['علی', 'سارا', 'رضا'], 'score': [18, None, 20]})\nfilled = df['score'].fillna(0)\nprint(filled)\nprint(filled.sum())",
   "expected": "0    18.0\n1     0.0\n2    20.0\nName: score, dtype: float64\n38.0"
  },
  "quiz": [
   {
    "q": {
     "fa": "پانداس خانه‌های خالی را با چه نشانی نشان می‌دهد؟",
     "en": "How does Pandas mark empty cells?",
     "ar": "كيف تعلّم Pandas الخلايا الفارغة؟"
    },
    "options": [
     {
      "fa": "با عدد 0",
      "en": "With the number 0",
      "ar": "بالعدد 0"
     },
     {
      "fa": "با NaN",
      "en": "With NaN",
      "ar": "بـ NaN"
     },
     {
      "fa": "با عدد 1-",
      "en": "With the number -1",
      "ar": "بالعدد -1"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "df.dropna() دقیقاً چه می‌کند؟",
     "en": "What exactly does df.dropna() do?",
     "ar": "ماذا تفعل df.dropna() بالضبط؟"
    },
    "options": [
     {
      "fa": "خالی‌ها را با میانگین پر می‌کند",
      "en": "It fills empties with the mean",
      "ar": "تملأ الفراغات بالمتوسط"
     },
     {
      "fa": "همه ستون‌ها را پاک می‌کند",
      "en": "It clears all columns",
      "ar": "تمسح كل الأعمدة"
     },
     {
      "fa": "سطرهایی که مقدار خالی دارند را حذف می‌کند",
      "en": "It removes rows that contain a missing value",
      "ar": "تحذف الصفوف التي تحتوي قيمة مفقودة"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "df.isna().sum() به تو چه می‌گوید؟",
     "en": "What does df.isna().sum() tell you?",
     "ar": "ماذا تخبرك df.isna().sum()؟"
    },
    "options": [
     {
      "fa": "جمع مقادیر هر ستون",
      "en": "The sum of each column",
      "ar": "مجموع كل عمود"
     },
     {
      "fa": "تعداد خانه‌های خالی هر ستون",
      "en": "The number of empty cells per column",
      "ar": "عدد الخلايا الفارغة لكل عمود"
     },
     {
      "fa": "میانگین هر ستون",
      "en": "The mean of each column",
      "ar": "متوسط كل عمود"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "df['age'].fillna('mean')",
    "why": {
     "fa": "داخل پرانتز fillna باید مقداری واقعی بگذاری مثل 0 یا میانگین محاسبه‌شده ستون؛ رشته mean فقط کلمه mean را داخل خانه‌ها می‌نویسد.",
     "en": "Inside fillna you must pass a real value like 0 or the computed mean of the column; the string mean just writes the word mean into the cells.",
     "ar": "داخل قوسي fillna يجب أن تمرر قيمة حقيقية مثل 0 أو متوسط العمود المحسوب؛ السلسلة mean تكتب الكلمة mean داخل الخلايا فقط."
    }
   },
   {
    "bad": "df[df['age'] == None]",
    "why": {
     "fa": "NaN با هیچ مقداری حتی خودش برابر نیست؛ برای پیدا کردن خالی‌ها از isna استفاده کن نه از == None، وگرنه هیچ سطری پیدا نمی‌شود.",
     "en": "NaN equals nothing, not even itself; to find the empty cells use isna instead of == None, otherwise no rows are found.",
     "ar": "الـ NaN لا تساوي شيئاً ولا حتى نفسها؛ للعثور على الفراغات استخدم isna بدلاً من == None وإلا فلن يُعثر على أي صف."
    }
   }
  ]
 },
 {
  "id": "pandas-12-project-sales",
  "library": "pandas",
  "level": "beginner",
  "order": 12,
  "minutes": 15,
  "tags": [
   "project",
   "sales"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "پروژه: تحلیل داده‌های فروش",
   "en": "Project: Analyzing Sales Data",
   "ar": "مشروع: تحليل بيانات المبيعات"
  },
  "goal": {
   "fa": "همه مهارت‌های دوره را روی یک جدول فروش واقعی‌نما اجرا کنی و یک گزارش سه‌خطی بسازی.",
   "en": "Apply every skill of the course to a realistic sales table and build a three-line report.",
   "ar": "تطبق كل مهارات الدورة على جدول مبيعات واقعي وتبني تقريراً من ثلاثة أسطر."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "زمان آن رسیده که همه تکه‌های پازل را کنار هم بگذاری! تصور کن صاحب یک فروشگاه کوچک لوازم دیجیتال هستی و این جدول فروش هفته‌ات است: نام کالا، قیمت هر واحد و تعداد فروش. می‌خواهی بدانی کدام کالا بیشترین درآمد را ساخته، جمع پول‌ها چقدر است و میانگین قیمت چند بوده.",
     "en": "Time to put all the puzzle pieces together! Imagine you own a small digital gadgets shop and this is your weekly sales table: product name, unit price and quantity sold. You want to know which product earned the most, how much money came in total, and what the average price was.",
     "ar": "حان الوقت لتركيب قطع الألغاز كلها معاً! تخيّل أنك تملك متجراً صغيراً للإلكترونيات وهذا جدول مبيعات أسبوعك: اسم المنتج وسعر الوحدة والكمية المباعة. تريد معرفة أي منتج حقق أكبر إيراد، وكم مجموع المال، وكم كان متوسط السعر."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\nsales = pd.DataFrame({\n    'product': ['لپ تاپ', 'گوشی', 'تبلت', 'هدست', 'ماوس'],\n    'price': [45, 22, 18, 5, 3],\n    'quantity': [4, 10, 6, 20, 15]\n})\nsales['revenue'] = sales['price'] * sales['quantity']\nprint(sales)",
    "out": "  product  price  quantity  revenue\n0  لپ تاپ     45         4      180\n1    گوشی     22        10      220\n2    تبلت     18         6      108\n3    هدست      5        20      100\n4    ماوس      3        15       45\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "ستون revenue از اول در داده نبود؛ ما خودمان ساختیمش با ضرب price در quantity و پانداس این ضرب را در یک خط کوتاه، خانه‌به‌خانه انجام داد. به چنین ستونی «ستون مشتق‌شده» می‌گویند و یکی از پرکاربردترین ترفندهای کار روزانه با داده است.",
     "en": "The revenue column did not exist in the data; we built it ourselves by multiplying price by quantity, and Pandas did the multiplication row by row in one short line. Such a column is called a derived column and it is one of the most useful tricks in daily data work.",
     "ar": "لم يكن عمود revenue موجوداً في البيانات؛ بناه أنفسنا بضرب price في quantity، وقامت Pandas بالضرب صفاً صفاً في سطر قصير واحد. يسمى هذا العمود عموداً مشتقاً وهو من أكثر الحيل نفعاً في العمل اليومي مع البيانات."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\nsales = pd.DataFrame({\n    'product': ['لپ تاپ', 'گوشی', 'تبلت', 'هدست', 'ماوس'],\n    'price': [45, 22, 18, 5, 3],\n    'quantity': [4, 10, 6, 20, 15]\n})\nsales['revenue'] = sales['price'] * sales['quantity']\nbest = sales.loc[sales['revenue'].idxmax(), 'product']\nprint(best)\nprint(sales['revenue'].sum())\nprint(round(sales['price'].mean(), 2))",
    "out": "گوشی\n653\n18.6\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "این چند خط، در واقع یک گزارش مدیریتی کامل است؛ در پروژه‌های واقعی فقط جدول را اول از فایل می‌خوانی. با sort_values(\"revenue\", ascending=False) هم می‌توانی کالاها را از پردرآمدترین به کم‌درآمدترین بچینی و بالای گزارش بگذاری.",
     "en": "These few lines already form a complete management report; in real projects you would only read the table from a file first. You can also rank the products with sort_values(\"revenue\", ascending=False) and put the best earners at the top of the report.",
     "ar": "هذه الأسطر القليلة تشكل بالفعل تقريراً إدارياً كاملاً؛ في المشاريع الحقيقية تقرأ الجدول من ملف أولاً فقط. ويمكنك أيضاً ترتيب المنتجات بـ sort_values(\"revenue\", ascending=False) ووضع الأعلى إيراداً في أعلى التقرير."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "گزارش سه‌خطی بساز: نام پرفروش‌ترین کالا بر اساس quantity، جمع کل درآمد و میانگین quantity با round به دو رقم اعشار.",
    "en": "Build a three-line report: the name of the best-selling product by quantity, the total revenue, and the mean of quantity rounded to two decimals with round.",
    "ar": "ابنِ تقريراً من ثلاثة أسطر: اسم المنتج الأكثر مبيعاً حسب quantity، ومجموع الإيراد الكلي، ومتوسط quantity مقرباً إلى منزلتين عشريتين بـ round."
   },
   "hint": {
    "fa": "برای پرفروش‌ترین از idxmax استفاده کن: sales.loc[sales[\"quantity\"].idxmax(), \"product\"].",
    "en": "For the best seller use idxmax: sales.loc[sales[\"quantity\"].idxmax(), \"product\"].",
    "ar": "للمنتج الأكثر مبيعاً استخدم idxmax: sales.loc[sales[\"quantity\"].idxmax(), \"product\"]."
   },
   "starter": "import pandas as pd\n\n# ستون درآمد را بساز و سه گزارش چاپ کن\nsales = pd.DataFrame({'product': ['لپ تاپ', 'گوشی', 'تبلت'], 'price': [45, 22, 18], 'quantity': [4, 10, 6]})",
   "solution": "import pandas as pd\n\nsales = pd.DataFrame({'product': ['لپ تاپ', 'گوشی', 'تبلت'], 'price': [45, 22, 18], 'quantity': [4, 10, 6]})\nsales['revenue'] = sales['price'] * sales['quantity']\nprint(sales.loc[sales['quantity'].idxmax(), 'product'])\nprint(sales['revenue'].sum())\nprint(round(sales['quantity'].mean(), 2))",
   "expected": "گوشی\n508\n6.67"
  },
  "quiz": [
   {
    "q": {
     "fa": "sales[\"price\"] * sales[\"quantity\"] چه چیزی می‌سازد؟",
     "en": "What does sales[\"price\"] * sales[\"quantity\"] build?",
     "ar": "ماذا يبني sales[\"price\"] * sales[\"quantity\"]؟"
    },
    "options": [
     {
      "fa": "یک عدد تنها",
      "en": "A single number",
      "ar": "رقماً واحداً"
     },
     {
      "fa": "خطا، چون ستون‌ها عدد نیستند",
      "en": "An error, because the columns are not numbers",
      "ar": "خطأ، لأن الأعمدة ليست أرقاماً"
     },
     {
      "fa": "یک ستون تازه که خانه‌به‌خانه ضرب شده است",
      "en": "A new column multiplied cell by cell",
      "ar": "عموداً جديداً مضروباً خلية بخلية"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "تابع idxmax چه چیزی برمی‌گرداند؟",
     "en": "What does idxmax return?",
     "ar": "ماذا تعيد idxmax؟"
    },
    "options": [
     {
      "fa": "اندیس سطری که بیشترین مقدار را دارد",
      "en": "The index of the row holding the largest value",
      "ar": "فهرس الصف الذي يحمل أكبر قيمة"
     },
     {
      "fa": "خود مقدار بیشینه",
      "en": "The maximum value itself",
      "ar": "القيمة العظمى نفسها"
     },
     {
      "fa": "تعداد سطرهای جدول",
      "en": "The number of table rows",
      "ar": "عدد صفوف الجدول"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "برای چیدن کالاها از پردرآمدترین به کم‌درآمدترین چه می‌نویسی؟",
     "en": "What do you write to rank products from highest to lowest revenue?",
     "ar": "ماذا تكتب لترتيب المنتجات من أعلى إيراد إلى أدنى؟"
    },
    "options": [
     {
      "fa": "sales.sort_values(\"revenue\")",
      "en": "sales.sort_values(\"revenue\")",
      "ar": "sales.sort_values(\"revenue\")"
     },
     {
      "fa": "sales.sort_values(\"revenue\", ascending=False)",
      "en": "sales.sort_values(\"revenue\", ascending=False)",
      "ar": "sales.sort_values(\"revenue\", ascending=False)"
     },
     {
      "fa": "sales.order(\"revenue\")",
      "en": "sales.order(\"revenue\")",
      "ar": "sales.order(\"revenue\")"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "sales['revenue'] = 'price' * 'quantity'",
    "why": {
     "fa": "دو رشته را نمی‌توان در پایتون در هم ضرب کرد و خطای TypeError می‌گیری؛ باید خود ستون‌های عددی جدول را ضرب کنی نه نامشان را.",
     "en": "Two strings cannot be multiplied together in Python and you get a TypeError; you must multiply the numeric columns of the table themselves, not their names.",
     "ar": "لا يمكن ضرب سلسلتين نصيتين في بايثون وتحصل على خطأ TypeError؛ يجب أن تضرب عمودَي الجدول الرقميَين نفسيهما لا اسميهما."
    }
   },
   {
    "bad": "sales.loc[sales['revenue'].max(), 'product']",
    "why": {
     "fa": "max خودِ مقدار بیشینه را می‌دهد که اندیس نیست؛ idxmax جایگاه بیشینه را می‌دهد. با max پانداس دنبال سطری با برچسب 220 می‌گردد و پیدا نمی‌کند.",
     "en": "max gives the maximum value itself, which is not an index; idxmax gives the position of the maximum. With max, Pandas looks for a row labeled 220 and does not find one.",
     "ar": "تعطي max القيمة العظمى نفسها وهي ليست فهرساً؛ تعطي idxmax موضع العظمى. بـ max تبحث Pandas عن صف وسمه 220 ولا تجده."
    }
   }
  ]
 },
 {
  "id": "pandas-13-merge-join",
  "library": "pandas",
  "level": "advanced",
  "order": 1,
  "minutes": 15,
  "tags": [
   "merge",
   "concat"
  ],
  "points": 15,
  "animation": "merge-tables",
  "title": {
   "fa": "ترکیب جدول‌ها با merge و concat",
   "en": "Combining Tables with merge and concat",
   "ar": "دمج الجداول باستخدام merge و concat"
  },
  "goal": {
   "fa": "دو جدول را روی یک ستون مشترک با merge بدوزی و چند جدول را با concat روی هم بچینی.",
   "en": "Stitch two tables on a shared column with merge and stack several tables with concat.",
   "ar": "تربط جدولين على عمود مشترك بـ merge وترص عدة جداول بـ concat."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "در دنیای واقعی داده‌ها تقریباً هرگز در یک جدول تنها زندگی نمی‌کنند: مشتری‌ها در یک فایل‌اند و سفارش‌هایشان در فایل دیگر. قبل از تحلیل باید تکه‌ها را به هم بدوزی، مثل چسباندن دو ورق کاغذ لبه‌به‌لبه. دو ابزار اصلی داری: merge دو جدول را روی یک ستون مشترک به هم می‌دوزد و concat جدول‌ها را روی هم می‌چیند.",
     "en": "In the real world data almost never lives in one single table: customers sit in one file and their orders in another. Before analyzing you must stitch the pieces together, like gluing two sheets of paper edge to edge. You have two main tools: merge stitches two tables on a shared column, and concat stacks tables on top of each other.",
     "ar": "في العالم الحقيقي لا تعيش البيانات تقريباً أبداً في جدول واحد: العملاء في ملف وطلباتهم في ملف آخر. قبل التحليل يجب أن تخيط القطع معاً، كإلصاق ورقتين حافة إلى حافة. لديك أداة أساسيتان: merge تربط جدولين على عمود مشترك، و concat ترص الجداول فوق بعضها."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ncustomers = pd.DataFrame({\n    'id': [1, 2],\n    'name': ['علی', 'سارا']\n})\norders = pd.DataFrame({\n    'id': [1, 2],\n    'total': [150, 230]\n})\nmerged = pd.merge(customers, orders, on='id')\nprint(merged)",
    "out": "   id  name  total\n0   1   علی    150\n1   2  سارا    230\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "پارامتر on=\"id\" به merge گفت که لبه مشترک کدام ستون است: برای id شماره ۱، نام علی را از جدول اول و مبلغ 150 را از جدول دوم آورد و دو نیمه، یک سطر کامل شدند. این جفت‌کردن سطرها نانِ روزیِ هر تحلیل‌گر داده است.",
     "en": "The on=\"id\" parameter told merge which column is the shared edge: for id 1 it brought the name Ali from the first table and the total 150 from the second, and the two halves became one complete row. This matching of rows is the daily bread of every data analyst.",
     "ar": "أخبر المعامل on=\"id\" الدالة merge أن الحافة المشتركة هي العمود id: للـ id رقم 1 جلبت اسم علي من الجدول الأول والمبلغ 150 من الجدول الثاني، وصار النصفان صفاً واحداً كاملاً. هذا الجمع بين الصفوف هو خبز كل محلل بيانات يومياً."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\npart1 = pd.DataFrame({'city': ['تهران', 'قم'], 'sales': [100, 60]})\npart2 = pd.DataFrame({'city': ['شیراز'], 'sales': [80]})\nall_sales = pd.concat([part1, part2], ignore_index=True)\nprint(all_sales)",
    "out": "    city  sales\n0  تهران    100\n1     قم     60\n2  شیراز     80\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر ignore_index=True ندهی، concat شماره‌های قدیمی سطرها را نگه می‌دارد و در نتیجه شاید اندیس تکراری ببینی. در merge هم پیش‌فرض این است که سطری فقط وقتی بیاید که کلیدش در هر دو جدول باشد؛ با how=\"left\" یا how=\"outer\" می‌توانی این رفتار را عوض کنی.",
     "en": "Without ignore_index=True, concat keeps the old row numbers and you may see repeated indexes in the result. In merge the default is that a row appears only when its key exists in both tables; you can change that behaviour with how=\"left\" or how=\"outer\".",
     "ar": "بدون ignore_index=True تحتفظ concat بأرقام الصفوف القديمة وقد ترى فهارس متكررة في النتيجة. وفي merge الافتراضي أن يظهر الصف فقط عندما يكون مفتاحه في الجدولين؛ يمكنك تغيير هذا السلوك بـ how=\"left\" أو how=\"outer\"."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "دو جدول نمره ریاضی و علوم را روی ستون مشترک name به هم بدوز و چاپ کن.",
    "en": "Stitch the math and science score tables together on the shared column name and print the result.",
    "ar": "اربط جدولي درجات الرياضيات والعلوم على العمود المشترك name واطبع النتيجة."
   },
   "hint": {
    "fa": "هر دو جدول ستون name دارند؛ پس کافی است pd.merge(math, science, on=\"name\") بنویسی.",
    "en": "Both tables have a name column, so it is enough to write pd.merge(math, science, on=\"name\").",
    "ar": "كلا الجدولين فيهما عمود name، فيكفي أن تكتب pd.merge(math, science, on=\"name\")."
   },
   "starter": "import pandas as pd\n\n# دو جدول را روی ستون مشترک name به هم بدوز\nmath = pd.DataFrame({'name': ['علی', 'سارا'], 'math': [18, 15]})",
   "solution": "import pandas as pd\n\nmath = pd.DataFrame({'name': ['علی', 'سارا'], 'math': [18, 15]})\nscience = pd.DataFrame({'name': ['علی', 'سارا'], 'science': [17, 19]})\nmerged = pd.merge(math, science, on='name')\nprint(merged)",
   "expected": "name  math  science\n0   علی    18       17\n1  سارا    15       19"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام تابع دو جدول را روی یک ستون مشترک به هم می‌دوزد؟",
     "en": "Which function stitches two tables on a shared column?",
     "ar": "أي دالة تربط جدولين على عمود مشترك؟"
    },
    "options": [
     {
      "fa": "pd.merge",
      "en": "pd.merge",
      "ar": "pd.merge"
     },
     {
      "fa": "pd.concat",
      "en": "pd.concat",
      "ar": "pd.concat"
     },
     {
      "fa": "pd.pivot_table",
      "en": "pd.pivot_table",
      "ar": "pd.pivot_table"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "پارامتر on=\"id\" در merge چه کاری می‌کند؟",
     "en": "What does the on=\"id\" parameter do in merge?",
     "ar": "ماذا يفعل المعامل on=\"id\" في merge؟"
    },
    "options": [
     {
      "fa": "می‌گوید چند سطر بیاید",
      "en": "It says how many rows to bring",
      "ar": "يقول كم صفاً تأتي"
     },
     {
      "fa": "ستون id را حذف می‌کند",
      "en": "It deletes the id column",
      "ar": "تحذف عمود id"
     },
     {
      "fa": "می‌گوید ردیف‌ها بر اساس کدام ستون جفت شوند",
      "en": "It says on which column the rows are matched",
      "ar": "تقول على أي عمود تُطابق الصفوف"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "pd.concat([t1, t2]) جدول‌ها را چگونه کنار هم می‌گذارد؟",
     "en": "How does pd.concat([t1, t2]) put tables together?",
     "ar": "كيف تضع pd.concat([t1, t2]) الجداول معاً؟"
    },
    "options": [
     {
      "fa": "ستون‌هایشان را کنار هم می‌گذارد",
      "en": "It places their columns side by side",
      "ar": "تضع أعمدتها جنباً إلى جنب"
     },
     {
      "fa": "سطرهایشان را روی هم می‌چیند",
      "en": "It stacks their rows on top of each other",
      "ar": "ترص صفوفها فوق بعضها"
     },
     {
      "fa": "فقط جدول اول را برمی‌گرداند",
      "en": "It returns only the first table",
      "ar": "تعيد الجدول الأول فقط"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "pd.merge(customers, orders, on='name')",
    "why": {
     "fa": "on باید نام ستونی باشد که در هر دو جدول وجود دارد؛ اگر orders ستون name نداشته باشد، خطای KeyError می‌گیری. ستون مشترک درست را انتخاب کن.",
     "en": "on must name a column that exists in both tables; if orders has no name column you get a KeyError. Choose the correct shared column.",
     "ar": "يجب أن يكون on اسماً لعمود موجود في الجدولين؛ إذا لم يكن لـ orders عمود name تحصل على خطأ KeyError. اختر العمود المشترك الصحيح."
    }
   },
   {
    "bad": "pd.concat([part1, part2], axis=1)",
    "why": {
     "fa": "با axis=1 جدول‌ها ستونی کنار هم می‌چسبند و اندیس‌هایشان جفت می‌شود؛ اگر سطرها جور نباشند خانه‌های خالی NaN می‌گیری. برای چیدن سطر روی سطر از پیش‌فرض axis=0 استفاده کن.",
     "en": "With axis=1 the tables glue side by side as columns and their indexes are matched; if the rows do not correspond you get NaN holes. To stack rows on rows keep the default axis=0.",
     "ar": "بـ axis=1 تلصق الجداول جنباً إلى جنب كأعمدة وتُطابق فهارسها؛ إذا لم تتقابل الصفوف تحصل على ثقوب NaN. لرص الصفوف فوق الصفوف أبقِ الافتراضي axis=0."
    }
   }
  ]
 },
 {
  "id": "pandas-14-pivot-table",
  "library": "pandas",
  "level": "advanced",
  "order": 2,
  "minutes": 15,
  "tags": [
   "pivot-table"
  ],
  "points": 15,
  "animation": null,
  "title": {
   "fa": "جدول محوری با pivot_table",
   "en": "Pivot Tables with pivot_table",
   "ar": "الجداول المحورية مع pivot_table"
  },
  "goal": {
   "fa": "داده بلند را به جدول خلاصه سطر-ستون تبدیل کنی و خانه‌های خالی را با fill_value مدیریت کنی.",
   "en": "Turn long data into a compact rows-versus-columns summary and handle empty cells with fill_value.",
   "ar": "تحول البيانات الطويلة إلى ملخص مدمج صفوف-أعمدة وتتعامل مع الخلايا الفارغة بـ fill_value."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "جدول محوری همان جدولی است که شاید در اکسل دیده‌ای: داده‌های بلند و دراز را فشرده می‌کند و مثل جدول ضرب می‌چیند؛ یک ویژگی در سطرها، یکی در ستون‌ها و یک محاسبه در خانه‌ها. با یک نگاه، فروش هر شهر در هر فصل را می‌بینی.",
     "en": "A pivot table is the same table you may have seen in Excel: it squeezes long data into a compact grid laid out like a multiplication table; one feature becomes the rows, another becomes the columns and a calculation sits inside the cells. With one glance you see the sales of every city in every quarter.",
     "ar": "الجدول المحوري هو الجدول نفسه الذي ربما رأيته في إكسل: يضغط البيانات الطويلة في شبكة مدمجة مرصوصة مثل جدول الضرب؛ خاصية تصبح الصفوف، وأخرى تصبح الأعمدة، وحساب يجلس داخل الخلايا. بنظرة واحدة ترى مبيعات كل مدينة في كل فصل."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'city': ['تهران', 'تهران', 'شیراز', 'شیراز'],\n    'quarter': ['Q1', 'Q2', 'Q1', 'Q2'],\n    'sales': [100, 150, 80, 120]\n})\ntable = pd.pivot_table(df, values='sales', index='city', columns='quarter', aggfunc='sum')\nprint(table)",
    "out": "quarter   Q1   Q2\ncity             \nتهران    100  150\nشیراز     80  120\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "چهار سطر بلند، یک جدول دو در دو شد: مقدارها از ستون sales داخل خانه‌ها نشسته‌اند، شهرها سطر شدند و فصل‌ها ستون؛ و aggfunc=\"sum\" گفت که اگر چند سطر در یک خانه بیفتند، چه محاسبه‌ای انجام شود. همین چهار پارامتر یعنی values و index و columns و aggfunc، کل دستور پخت جدول محوری هستند.",
     "en": "Four long rows became a two by two grid: the values from the sales column sit inside the cells, the cities became the rows and the quarters became the columns, and aggfunc=\"sum\" says which calculation to run when several rows fall into one cell. These four parameters, values, index, columns and aggfunc, are the whole recipe of a pivot table.",
     "ar": "أربعة صفوف طويلة صارت شبكة اثنين في اثنين: القيم من عمود sales تجلس داخل الخلايا، والمدن صارت الصفوف والفصول صارت الأعمدة، و aggfunc=\"sum\" تقول أي حساب يُجري عندما تقع عدة صفوف في خلية واحدة. هذه المعاملات الأربعة: values و index و columns و aggfunc هي وصفة الجدول المحوري كلها."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    'city': ['تهران', 'تهران', 'شیراز', 'شیراز', 'تهران'],\n    'quarter': ['Q1', 'Q2', 'Q1', 'Q2', 'Q1'],\n    'sales': [100, 150, 80, 120, 50]\n})\nprint(pd.pivot_table(df, values='sales', index='city', aggfunc='sum'))",
    "out": "       sales\ncity        \nتهران    300\nشیراز    200\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر برای یک ترکیب سطر-ستون هیچ داده‌ای نداشته باشی، پانداس آن خانه را NaN می‌گذارد. با پارامتر fill_value=0 می‌توانی جایش صفر بگذاری تا جدول تمیز و خوانا بماند.",
     "en": "If some row and column combination has no data at all, Pandas puts NaN in that cell. Passing fill_value=0 replaces the holes with zero and keeps the table clean and readable.",
     "ar": "إذا لم يكن لتركيبة صف-عمود معينة أي بيانات، تضع Pandas NaN في تلك الخلية. بتمرير fill_value=0 تستبدل الثقوب بالصفر ويبقى الجدول نظيفاً مقروءاً."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "همان جدول محوری فروش شهر در فصل را بساز، ولی این بار با fill_value=0 تا خانه‌های بدون داده صفر شوند.",
    "en": "Build the same city by quarter pivot of sales, but this time with fill_value=0 so cells without data become zero.",
    "ar": "ابنِ الجدول المحوري نفسه لمبيعات كل مدينة في كل فصل، لكن هذه المرة بـ fill_value=0 لتصبح الخلايا بلا بيانات صفراً."
   },
   "hint": {
    "fa": "کافی است پارامتر fill_value=0 را به همان دستور pivot_table اضافه کنی.",
    "en": "Just add the parameter fill_value=0 to the same pivot_table call.",
    "ar": "يكفي أن تضيف المعامل fill_value=0 إلى استدعاء pivot_table نفسه."
   },
   "starter": "import pandas as pd\n\n# جدول محوری را با fill_value صفر بساز\ndf = pd.DataFrame({'city': ['تهران', 'شیراز', 'تهران'], 'quarter': ['Q1', 'Q1', 'Q2'], 'sales': [100, 80, 150]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'city': ['تهران', 'شیراز', 'تهران'], 'quarter': ['Q1', 'Q1', 'Q2'], 'sales': [100, 80, 150]})\ntable = pd.pivot_table(df, values='sales', index='city', columns='quarter', aggfunc='sum', fill_value=0)\nprint(table)",
   "expected": "quarter   Q1   Q2\ncity\nتهران    100  150\nشیراز     80    0"
  },
  "quiz": [
   {
    "q": {
     "fa": "پارامتر values در pivot_table چه را تعیین می‌کند؟",
     "en": "What does the values parameter decide in pivot_table?",
     "ar": "ماذا يحدد المعامل values في pivot_table؟"
    },
    "options": [
     {
      "fa": "کدام ستون در خانه‌های جدول محاسبه شود",
      "en": "Which column is calculated inside the cells",
      "ar": "أي عمود يُحسب داخل الخلايا"
     },
     {
      "fa": "کدام ستون سطرها را بسازد",
      "en": "Which column builds the rows",
      "ar": "أي عمود يبني الصفوف"
     },
     {
      "fa": "کدام ستون متن بماند",
      "en": "Which column stays as text",
      "ar": "أي عمود يبقى نصاً"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اگر برای یک ترکیب سطر-ستون هیچ داده‌ای نباشد چه می‌شود؟",
     "en": "What happens if a row-column combination has no data at all?",
     "ar": "ماذا يحدث إذا لم يكن لتركيبة صف-عمود أي بيانات؟"
    },
    "options": [
     {
      "fa": "خطا می‌گیریم",
      "en": "We get an error",
      "ar": "نحصل على خطأ"
     },
     {
      "fa": "خانه با NaN پر می‌شود مگر fill_value داده باشیم",
      "en": "The cell is filled with NaN unless we pass fill_value",
      "ar": "تُملأ الخلية بـ NaN ما لم نمرر fill_value"
     },
     {
      "fa": "آن سطر از جدول حذف می‌شود",
      "en": "That row is removed from the table",
      "ar": "يُحذف ذلك الصف من الجدول"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "کدام گزینه نقش پارامتر index را درست توضیح می‌دهد؟",
     "en": "Which option correctly explains the role of the index parameter?",
     "ar": "أي خيار يشرح بشكل صحيح دور المعامل index؟"
    },
    "options": [
     {
      "fa": "نوع محاسبه خانه‌ها",
      "en": "The type of cell calculation",
      "ar": "نوع حساب الخلايا"
     },
     {
      "fa": "ستونی که در ستون‌های جدول می‌نشیند",
      "en": "The column that becomes the table columns",
      "ar": "العمود الذي يصبح أعمدة الجدول"
     },
     {
      "fa": "ستونی که در سطرهای جدول محوری می‌نشیند",
      "en": "The column that becomes the pivot rows",
      "ar": "العمود الذي يصبح صفوف الجدول المحوري"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "pd.pivot_table(df, values='sales')",
    "why": {
     "fa": "بدون index و columns پانداس نمی‌داند جدول را حول چه بچیند و فقط یک عدد خلاصه برمی‌گرداند؛ برای جدول محوری دست‌کم index را بده.",
     "en": "Without index and columns Pandas does not know what to lay the table around and returns only one summary number; give at least the index for a pivot table.",
     "ar": "بدون index و columns لا تعرف Pandas حول ماذا ترص الجدول وتعيد رقماً ملخصاً واحداً فقط؛ أعط على الأقل index لجدول محوري."
    }
   },
   {
    "bad": "pd.pivot_table(df, value='sales', index='city')",
    "why": {
     "fa": "نام پارامتر values با s است نه value؛ پارامتر ناشناخته خطای TypeError می‌دهد.",
     "en": "The parameter is named values with an s, not value; an unknown parameter raises a TypeError.",
     "ar": "اسم المعامل values بحرف s وليس value؛ المعامل غير المعروف ينتج خطأ TypeError."
    }
   }
  ]
 },
 {
  "id": "pandas-15-project-real-data",
  "library": "pandas",
  "level": "advanced",
  "order": 3,
  "minutes": 20,
  "tags": [
   "project",
   "groupby",
   "pivot"
  ],
  "points": 15,
  "animation": null,
  "title": {
   "fa": "پروژه: تحلیل یک دیتاست شبیه‌سازی‌شده",
   "en": "Project: Analyzing a Simulated Dataset",
   "ar": "مشروع: تحليل مجموعة بيانات محاكاة"
  },
  "goal": {
   "fa": "یک دیتاست ۲۰ ردیفی قطعی بسازی و با groupby و pivot_table خلاصه‌های واقعی از آن بگیری.",
   "en": "Build a deterministic 20-row dataset and extract real summaries from it with groupby and pivot_table.",
   "ar": "تبني مجموعة بيانات من 20 صفاً بشكل حتمي وتستخرج منها ملخصات حقيقية بـ groupby و pivot_table."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "در پروژه پایانی یک دیتاست ۲۰ ردیفی می‌سازیم که فروش سه شعبه یک فروشگاه را در چهار محصول شبیه‌سازی می‌کند: تهران، اصفهان و شیراز. داده را با یک حلقه و الگوی عددی می‌سازیم تا هر بار که کد اجرا شود، دقیقاً همان اعداد چاپ شوند. این ویژگی را «قطعیت» یا deterministic می‌گویند و برای آموزش، آزمون و تکرارپذیری نتایج خیلی ارزشمند است.",
     "en": "In this final project we build a dataset of twenty rows that simulates the sales of three shop branches, Tehran, Isfahan and Shiraz, across four products. We generate the data with a loop and a numeric pattern so every run of the code prints exactly the same numbers. This property is called being deterministic and it is very valuable for teaching, testing and reproducing results.",
     "ar": "في المشروع الأخير نبني مجموعة بيانات من عشرين صفاً تحاكي مبيعات ثلاثة فروع لمتجر في أربعة منتجات: طهران وأصفهان وشيراز. نولّد البيانات بحلقة ونمط عددي ليطبع الكود الأرقام نفسها بالضبط في كل تشغيل. تسمى هذه الخاصية الحتمية وهي ثمينة جداً للتعليم والاختبار وإعادة إنتاج النتائج."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ncities = ['تهران', 'اصفهان', 'شیراز']\nproducts = ['گوشی', 'لپ تاپ', 'هدست', 'ماوس']\nrows = []\nfor i in range(20):\n    rows.append({\n        'city': cities[i % 3],\n        'product': products[i % 4],\n        'quantity': 1 + (i * 3) % 7,\n        'price': 10 + (i * 5) % 30\n    })\ndf = pd.DataFrame(rows)\nprint(df.head(5))\nprint(len(df))",
    "out": "     city product  quantity  price\n0   تهران    گوشی         1     10\n1  اصفهان  لپ تاپ         4     15\n2   شیراز    هدست         7     20\n3   تهران    ماوس         3     25\n4  اصفهان    گوشی         6     30\n20\n"
   },
   {
    "t": "p",
    "x": {
     "fa": "حلقه، لیست rows را ردیف‌به‌ردیف پر می‌کند: عبارت i % 3 بین شهرها می‌چرخد و i % 4 بین محصولات؛ فرمول‌های ساده هم quantity و price را می‌دهند. بیست سطر آن‌قدر کوچک است که با چشم می‌توانی کنترلش کنی و آن‌قدر بزرگ که خلاصه‌های واقعی از آن دربیاید. حالا وقت آن است که از دیتاست چند سؤال جدی بپرسیم.",
     "en": "The loop fills the rows list row by row: the expression i % 3 cycles through the cities and i % 4 through the products, while simple arithmetic formulas give quantity and price. Twenty rows are small enough to check by eye and big enough to produce real summaries. Now it is time to ask the dataset some serious questions.",
     "ar": "تملأ الحلقة القائمة rows صفاً صفاً: يلف التعبير i % 3 بين المدن و i % 4 بين المنتجات، وتعطي الصيغ الحسابية البسيطة quantity و price. عشرون صفاً صغيرة بما يكفي لتفحصها بالعين وكبيرة بما يكفي لإنتاج ملخصات حقيقية. الآن حان وقت أن نطرح على البيانات بعض الأسئلة الجادة."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ncities = ['تهران', 'اصفهان', 'شیراز']\nproducts = ['گوشی', 'لپ تاپ', 'هدست', 'ماوس']\nrows = []\nfor i in range(20):\n    rows.append({\n        'city': cities[i % 3],\n        'product': products[i % 4],\n        'quantity': 1 + (i * 3) % 7,\n        'price': 10 + (i * 5) % 30\n    })\ndf = pd.DataFrame(rows)\ndf['revenue'] = df['price'] * df['quantity']\nprint(df.groupby('city')['revenue'].sum())\nprint(df.groupby('product')['quantity'].sum())",
    "out": "city\nاصفهان    660\nتهران     490\nشیراز     625\nName: revenue, dtype: int64\nproduct\nلپ تاپ    21\nماوس      16\nهدست      22\nگوشی      20\nName: quantity, dtype: int64\n"
   },
   {
    "t": "code",
    "code": "import pandas as pd\n\ncities = ['تهران', 'اصفهان', 'شیراز']\nproducts = ['گوشی', 'لپ تاپ', 'هدست', 'ماوس']\nrows = []\nfor i in range(20):\n    rows.append({\n        'city': cities[i % 3],\n        'product': products[i % 4],\n        'quantity': 1 + (i * 3) % 7,\n        'price': 10 + (i * 5) % 30\n    })\ndf = pd.DataFrame(rows)\ndf['revenue'] = df['price'] * df['quantity']\nprint(df.pivot_table(values='revenue', index='city', columns='product', aggfunc='sum', fill_value=0))\ntop = df.groupby('product')['revenue'].sum().sort_values(ascending=False)\nprint(top.head(3))",
    "out": "product  لپ تاپ  ماوس  هدست  گوشی\ncity                             \nاصفهان      135    45    90   390\nتهران       175   175   110    30\nشیراز       175   210   160    80\nproduct\nگوشی      500\nلپ تاپ    485\nماوس      430\nName: revenue, dtype: int64\n"
   },
   {
    "t": "note",
    "x": {
     "fa": "جدول محوری، درآمد هر شهر از هر محصول را یکجا نشان می‌دهد و لیست مرتب‌شده بالای آن به سؤال کلاسیک کسب‌وکار جواب می‌دهد: کدام محصول بیشترین درآمد را دارد؟ با groupby و sort_values و pivot_table حالا می‌توانی تقریباً هر جدولی را که در دنیای واقعی می‌بینی کاوش کنی.",
     "en": "The pivot shows the revenue of every city from every product at once, and the sorted list above it answers the classic business question: which product earns the most? With groupby, sort_values and pivot_table you can now explore almost any table you meet in real life.",
     "ar": "يعرض الجدول المحوري إيراد كل مدينة من كل منتج في آن واحد، والقائمة المرتبة فوقه تجيب عن سؤال الأعمال الكلاسيكي: أي منتج يكسب أكثر؟ بـ groupby و sort_values و pivot_table تستطيع الآن استكشاف أي جدول تقريباً تقابله في الحياة الواقعية."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از همان دیتاست، جمع درآمد هر شهر را با groupby حساب کن و نام شهری که بیشترین درآمد را دارد با idxmax چاپ کن.",
    "en": "From the same dataset compute the total revenue of every city with groupby and print the name of the city with the highest revenue using idxmax.",
    "ar": "من مجموعة البيانات نفسها احسب مجموع إيراد كل مدينة بـ groupby واطبع اسم المدينة صاحبة أعلى إيراد باستخدام idxmax."
   },
   "hint": {
    "fa": "جمع درآمد هر شهر را در متغیر totals بگذار و بعد totals.idxmax() را چاپ کن.",
    "en": "Store the revenue per city in a variable named totals and then print totals.idxmax().",
    "ar": "ضع مجموع إيراد كل مدينة في متغير اسمه totals ثم اطبع totals.idxmax()."
   },
   "starter": "import pandas as pd\n\n# جمع درآمد هر شهر را بگیر و بیشترین را چاپ کن\ntotals = df.groupby('city')['revenue'].sum()",
   "solution": "import pandas as pd\n\ncities = ['تهران', 'اصفهان', 'شیراز']\nproducts = ['گوشی', 'لپ تاپ', 'هدست', 'ماوس']\nrows = []\nfor i in range(20):\n    rows.append({\n        'city': cities[i % 3],\n        'product': products[i % 4],\n        'quantity': 1 + (i * 3) % 7,\n        'price': 10 + (i * 5) % 30\n    })\ndf = pd.DataFrame(rows)\ndf['revenue'] = df['price'] * df['quantity']\ntotals = df.groupby('city')['revenue'].sum()\nprint(totals.idxmax())",
   "expected": "اصفهان"
  },
  "quiz": [
   {
    "q": {
     "fa": "چرا داده را با حلقه و الگوی عددی ساختیم؟",
     "en": "Why did we build the data with a loop and a numeric pattern?",
     "ar": "لماذا بنينا البيانات بحلقة ونمط عددي؟"
    },
    "options": [
     {
      "fa": "تا هر بار اجرای کد همان نتیجه بیاید",
      "en": "So every run of the code gives the same result",
      "ar": "لكي يعطي الكود النتيجة نفسها في كل تشغيل"
     },
     {
      "fa": "تا کد کوتاه‌تر شود",
      "en": "So the code becomes shorter",
      "ar": "لكي يصير الكود أقصر"
     },
     {
      "fa": "تا اجرای کد سریع‌تر شود",
      "en": "So the code runs faster",
      "ar": "لكي يعمل الكود أسرع"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در کد ساخت داده، عبارت i % 3 چه می‌کند؟",
     "en": "In the data building code, what does the expression i % 3 do?",
     "ar": "في كود بناء البيانات ماذا يفعل التعبير i % 3؟"
    },
    "options": [
     {
      "fa": "i را در 3 ضرب می‌کند",
      "en": "It multiplies i by 3",
      "ar": "تضرب i في 3"
     },
     {
      "fa": "i را به پایین گرد می‌کند",
      "en": "It rounds i down",
      "ar": "تقرّب i إلى الأسفل"
     },
     {
      "fa": "باقی‌مانده تقسیم i بر 3 را می‌دهد و بین شهرها می‌چرخد",
      "en": "It gives the remainder of i divided by 3 and cycles through the cities",
      "ar": "تعطي باقي قسمة i على 3 وتلف بين المدن"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "برای پیدا کردن پردرآمدترین محصولات از کدام زنجیره استفاده کردیم؟",
     "en": "Which chain did we use to find the highest-revenue products?",
     "ar": "أي سلسلة استخدمنا لإيجاد المنتجات الأعلى إيراداً؟"
    },
    "options": [
     {
      "fa": "merge سپس concat",
      "en": "merge then concat",
      "ar": "merge ثم concat"
     },
     {
      "fa": "groupby سپس sum سپس sort_values",
      "en": "groupby then sum then sort_values",
      "ar": "groupby ثم sum ثم sort_values"
     },
     {
      "fa": "fillna سپس dropna",
      "en": "fillna then dropna",
      "ar": "fillna ثم dropna"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "for i in range(20):\n    rows.append({'city': cities[i % 3]})",
    "why": {
     "fa": "لیست rows را باید قبل از حلقه با rows = [] بسازی؛ اگر لیست تعریف نشده باشد، پایتون آن را نمی‌شناسد و NameError می‌گیری.",
     "en": "You must create the rows list before the loop with rows = []; if the list is not defined, Python does not recognize it and you get a NameError.",
     "ar": "يجب أن تنشئ قائمة rows قبل الحلقة بـ rows = []؛ إذا لم تُعرَّف القائمة فلن تعرفها بايثون وتحصل على خطأ NameError."
    }
   },
   {
    "bad": "print(totals.idxmax)",
    "why": {
     "fa": "idxmax یک تابع است و برای اجرا پرانتز می‌خواهد: totals.idxmax(). بدون پرانتز فقط خود تابع چاپ می‌شود نه نام شهر.",
     "en": "idxmax is a function and needs parentheses to run: totals.idxmax(). Without parentheses only the function itself is printed, not the city name.",
     "ar": "الـ idxmax دالة وتحتاج قوسين لتعمل: totals.idxmax(). بدون القوسين تطبع الدالة نفسها لا اسم المدينة."
    }
   }
  ]
 }
]
