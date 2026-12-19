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
 },
 {
  "id": "pandas-16-excel",
  "library": "pandas",
  "level": "beginner",
  "order": 16,
  "minutes": 12,
  "tags": [
   "excel",
   "io"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/reference/api/pandas.read_excel.html",
  "title": {
   "fa": "خواندن و نوشتن Excel",
   "en": "Reading and Writing Excel",
   "ar": "قراءة وكتابة Excel"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی جدول را در فایل xlsx بنویسی و دوباره بخوانی، نام برگه را انتخاب کنی و بدانی Excel چه وقت ابزار درستی برای تبادل داده است.",
   "en": "By the end of this lesson you can write a table to an xlsx file and read it back, choose a sheet name and know when Excel is the right exchange format.",
   "ar": "بنهاية هذا الدرس تستطيع كتابة جدول في ملف xlsx وقراءته مجدداً، واختيار اسم الورقة، ومعرفة متى يكون Excel الصيغة المناسبة لتبادل البيانات."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "دنیای واقعی پر از فایل Excel است؛ pandas با دو دستور عضویت این باشگاه را می‌دهد: df.to_excel('file.xlsx') برای نوشتن و pd.read_excel('file.xlsx') برای خواندن. اگر در محیط واقعی خطای engine گرفتی، کتابخانهٔ openpyxl را نصب کن — pandas خودش از آن استفاده می‌کند.",
     "en": "The real world is full of Excel files; pandas grants membership with two commands: df.to_excel('file.xlsx') to write and pd.read_excel('file.xlsx') to read. If you get an engine error in a real environment, install openpyxl — pandas uses it under the hood.",
     "ar": "العالم الحقيقي مليء بملفات Excel؛ تمنحك pandas العضوية بأمرين: df.to_excel('file.xlsx') للكتابة و pd.read_excel('file.xlsx') للقراءة. إذا ظهر خطأ في المحرك فثبت openpyxl — pandas تستخدمه من الداخل."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "فایل Excel چند «برگه» دارد؛ با پارامتر sheet_name کدام برگه را می‌خواهی انتخاب می‌کنی. index=False موقع نوشتن یعنی ستون شمارهٔ ردیف را ننویس — تا موقع خواندن ستون بی‌نام اضافه نشود. برای جدول‌های چند برگه‌ای هم pd.ExcelFile همه را یک‌جا می‌دهد.",
     "en": "An Excel file has several 'sheets'; the sheet_name parameter picks which one. index=False while writing means 'do not write the row-number column' — so reading does not add an unnamed column. For multi-sheet workbooks pd.ExcelFile gives you everything at once.",
     "ar": "ملف Excel يحتوي عدة «أوراق»؛ معامل sheet_name يختار أي ورقة. و index=False عند الكتابة تعني «لا تكتب عمود رقم الصف» — فلا تظهر عمود بلا اسم عند القراءة. وللملفات متعددة الأوراق تعطيك pd.ExcelFile كل شيء دفعة واحدة."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'city': ['tehran', 'shiraz'], 'pop': [9, 1.5]})\ndf.to_excel('/tmp/x.xlsx', index=False)\ndf2 = pd.read_excel('/tmp/x.xlsx')\nprint(df2.shape)\nprint(df2['city'].tolist())\nprint(df2['pop'].sum())",
    "out": "(2, 2)\n['tehran', 'shiraz']\n10.5"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برای نوشتن چند DataFrame در برگه‌های مختلف، pd.ExcelWriter بساز و با هر df.to_excel(writer, sheet_name='...') برگه بساز؛ در آخر writer.close().",
     "en": "Tip: to write several DataFrames into different sheets, build pd.ExcelWriter and call df.to_excel(writer, sheet_name='...') per frame; finish with writer.close().",
     "ar": "نصيحة: لكتابة عدة DataFrames في أوراق مختلفة، أنشئ pd.ExcelWriter ونادِ df.to_excel(writer, sheet_name='...') لكل جدول؛ وأنهِ بـ writer.close()."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'name': ['ali', 'sara'], 'score': [18, 15]})\ndf.to_excel('/tmp/y.xlsx', index=False, sheet_name='grades')\nback = pd.read_excel('/tmp/y.xlsx', sheet_name='grades')\nprint(back['score'].tolist())\nprint(list(back.columns))",
    "out": "[18, 15]\n['name', 'score']"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "جدول فروش ('item', 'price') را در /tmp/sales.xlsx ذخیره کن (بدون index)، بخوان و مجموع قیمت‌ها را چاپ کن.",
    "en": "Save a sales table ('item', 'price') into /tmp/sales.xlsx (without index), read it back and print the sum of prices.",
    "ar": "احفظ جدول مبيعات ('item', 'price') في /tmp/sales.xlsx (بدون index)، ثم اقرأه واطبع مجموع الأسعار."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'item': ['pen', 'book'], 'price': [3000, 15000]})\n# save without index, read back, print price sum\n",
   "hint": {
    "fa": "df.to_excel('/tmp/sales.xlsx', index=False) بعد df2 = pd.read_excel(...) و print(df2['price'].sum()).",
    "en": "df.to_excel('/tmp/sales.xlsx', index=False) then df2 = pd.read_excel(...) and print(df2['price'].sum()).",
    "ar": "df.to_excel('/tmp/sales.xlsx', index=False) ثم df2 = pd.read_excel(...) و print(df2['price'].sum())."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'item': ['pen', 'book'], 'price': [3000, 15000]})\ndf.to_excel('/tmp/sales.xlsx', index=False)\ndf2 = pd.read_excel('/tmp/sales.xlsx')\nprint(df2['price'].sum())",
   "expected": "18000"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام پارامتر جلوی ستون اضافهٔ بی‌نام را می‌گیرد؟",
     "en": "Which parameter prevents the extra unnamed column?",
     "ar": "أي معامل يمنع العمود الإضافي غير المسماة؟"
    },
    "options": [
     {
      "fa": "index=False",
      "en": "index=False",
      "ar": "index=False"
     },
     {
      "fa": "sheet_name",
      "en": "sheet_name",
      "ar": "sheet_name"
     },
     {
      "fa": "header=0",
      "en": "header=0",
      "ar": "header=0"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "برگهٔ موردنظر با کدام پارامتر انتخاب می‌شود؟",
     "en": "Which parameter picks the sheet?",
     "ar": "أي معامل يختار الورقة؟"
    },
    "options": [
     {
      "fa": "sheet_name",
      "en": "sheet_name",
      "ar": "sheet_name"
     },
     {
      "fa": "index",
      "en": "index",
      "ar": "index"
     },
     {
      "fa": "columns",
      "en": "columns",
      "ar": "columns"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "پیش‌نیاز خواندن xlsx در محیط واقعی چیست؟",
     "en": "What do you need to read xlsx in a real environment?",
     "ar": "ما تحتاجه لقراءة xlsx في بيئة حقيقية؟"
    },
    "options": [
     {
      "fa": "کتابخانهٔ openpyxl",
      "en": "the openpyxl library",
      "ar": "مكتبة openpyxl"
     },
     {
      "fa": "matplotlib",
      "en": "matplotlib",
      "ar": "matplotlib"
     },
     {
      "fa": "هیچی؛ خود pandas کافی است",
      "en": "nothing; pandas alone is enough",
      "ar": "لا شيء؛ pandas تكفي"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "pd.read_excel('file.xlsx') با نصب‌نبودن openpyxl",
    "why": {
     "fa": "پیام ImportError دربارهٔ openpyxl می‌بینی؛ با pip install openpyxl حل می‌شود — در Pyodide با micropip.",
     "en": "You see an ImportError about openpyxl; fix with pip install openpyxl — via micropip in Pyodide.",
     "ar": "ترى ImportError عن openpyxl؛ الحل pip install openpyxl — عبر micropip في Pyodide."
    }
   }
  ]
 },
 {
  "id": "pandas-17-json-sql",
  "library": "pandas",
  "level": "beginner",
  "order": 17,
  "minutes": 12,
  "tags": [
   "json",
   "sql",
   "io"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/reference/api/pandas.read_json.html",
  "title": {
   "fa": "JSON و SQL: دو دروازهٔ دیگر",
   "en": "JSON and SQL: Two More Gateways",
   "ar": "JSON وSQL: بوابتان أخريان"
  },
  "goal": {
   "fa": "در پایان این درس جدول را از/to JSON می‌بری، با sqlite3 یک پایگاه واقعی می‌سازی و نتیجهٔ یک کوئری SQL را مستقیم در DataFrame می‌بینی.",
   "en": "By the end of this lesson you go to/from JSON, build a real database with sqlite3 and see an SQL query's result land straight in a DataFrame.",
   "ar": "بنهاية هذا الدرس تنتقل من وإلى JSON، وتبني قاعدة بيانات حقيقية بـ sqlite3، وترى نتيجة استعلام SQL تهبط مباشرة في DataFrame."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وب‌APIها عمدتاً با JSON حرف می‌زنند؛ df.to_json() و pd.read_json() این زبان را برای DataFrame ترجمه می‌کنند. حالت orient مهم است: 'records' یعنی لیستی از رکوردها — رایج‌ترین شکل در APIها. برای خروجی نهایی گزارش‌ها هم JSON سبک و همه‌جا قابل‌خواندن است.",
     "en": "Web APIs mostly speak JSON; df.to_json() and pd.read_json() translate that language for a DataFrame. The orient option matters: 'records' means a list of records — the most common shape in APIs. JSON is also light and universally readable for final report exports.",
     "ar": "تتحدث واجهات الويب غالباً بلغة JSON؛ تترجم df.to_json() و pd.read_json() هذه اللغة إلى DataFrame. وخيار orient مهم: 'records' تعني قائمة سجلات — الشكل الأكثر شيوعاً في الواجهات. و JSON خفيف ومقروء عالمياً لتصدير التقارير النهائية أيضاً."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "پایگاه دادهٔ واقعی نزدیک‌تر از فکر توست: sqlite3 در کتابخانهٔ استاندارد پایتون است. با df.to_sql جدول را می‌نویسی و با pd.read_sql هر کوئری SELECT را اجرا می‌کنی. مزیت: فیلتر و جمع را SQL انجام می‌دهد و فقط نتیجه به pandas می‌آید — برای دادهٔ بزرگ خیلی اقتصادی است.",
     "en": "A real database is closer than you think: sqlite3 ships with Python's standard library. Write tables with df.to_sql and run any SELECT through pd.read_sql. The benefit: SQL does the filtering and aggregation and only the result reaches pandas — very economical for big data.",
     "ar": "قاعدة البيانات الحقيقية أقرب مما تظن: sqlite3 ضمن مكتبة بايثون القياسية. اكتب الجداول بـ df.to_sql ونفذ أي SELECT عبر pd.read_sql. الميزة: تقوم SQL بالتصفية والتجميع ولا يصل إلى pandas إلا النتيجة — اقتصادية جداً للبيانات الكبيرة."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'name': ['ali', 'sara'], 'score': [18, 15]})\nprint(df.to_json(orient='records'))\nback = pd.read_json(df.to_json(orient='records'))\nprint(back['score'].tolist())",
    "out": "[{\"name\":\"ali\",\"score\":18},{\"name\":\"sara\",\"score\":15}]\n[18, 15]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: در این sandbox مسیر /tmp برای فایل پایگاه داده آزاد است؛ در پروژهٔ واقعی معمولاً ':memory:' می‌گذاری تا پایگاه در حافظه ساخته شود و سرعت پرواز کند.",
     "en": "Tip: in this sandbox the /tmp path is free for database files; in a real project you usually pass ':memory:' so the database is built in RAM and flies.",
     "ar": "نصيحة: في هذه البيئة مسار /tmp حر لملفات قواعد البيانات؛ وفي مشروع حقيقي تمرر عادة ':memory:' لتُبنى القاعدة في الذاكرة وتطير."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nimport sqlite3\nconn = sqlite3.connect('/tmp/t.db')\ndf = pd.DataFrame({'name': ['ali', 'sara'], 'age': [30, 25]})\ndf.to_sql('people', conn, if_exists='replace', index=False)\nback = pd.read_sql('SELECT name, age FROM people WHERE age > 26', conn)\nprint(back['name'].tolist())\nprint(len(back))",
    "out": "['ali']\n1"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "جدول scores را در sqlite بنویس و با کوئری SQL فقط نمره‌های بالاتر یا مساوی ۱۷ را بگیر و لیست نام‌هایشان را چاپ کن.",
    "en": "Write the scores table into sqlite and use an SQL query to fetch only scores >= 17, then print the list of their names.",
    "ar": "اكتب جدول الدرجات في sqlite واستعلام SQL لجلب الدرجات >= 17 فقط، ثم اطبع قائمة الأسماء."
   },
   "starter": "import pandas as pd\nimport sqlite3\nconn = sqlite3.connect('/tmp/q.db')\ndf = pd.DataFrame({'name': ['ali', 'sara', 'omid'], 'score': [15, 17, 19]})\n# write to sql, SELECT score >= 17, print names list\n",
   "hint": {
    "fa": "WHERE score >= 17 در کوئری؛ بعد print(res['name'].tolist()).",
    "en": "WHERE score >= 17 in the query; then print(res['name'].tolist()).",
    "ar": "WHERE score >= 17 في الاستعلام؛ ثم print(res['name'].tolist())."
   },
   "solution": "import pandas as pd\nimport sqlite3\nconn = sqlite3.connect('/tmp/q.db')\ndf = pd.DataFrame({'name': ['ali', 'sara', 'omid'], 'score': [15, 17, 19]})\ndf.to_sql('scores', conn, if_exists='replace', index=False)\nres = pd.read_sql('SELECT name FROM scores WHERE score >= 17', conn)\nprint(res['name'].tolist())",
   "expected": "['sara', 'omid']"
  },
  "quiz": [
   {
    "q": {
     "fa": "orient='records' چه شکلی می‌سازد؟",
     "en": "What shape does orient='records' build?",
     "ar": "أي شكل يبنيه orient='records'؟"
    },
    "options": [
     {
      "fa": "لیستی از دیکشنری‌ها",
      "en": "a list of dictionaries",
      "ar": "قائمة قواميس"
     },
     {
      "fa": "یک متن ساده",
      "en": "a plain string",
      "ar": "نصاً بسيطاً"
     },
     {
      "fa": "یک ماتریس NumPy",
      "en": "a NumPy matrix",
      "ar": "مصفوفة NumPy"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "sqlite3 از کجا می‌آید؟",
     "en": "Where does sqlite3 come from?",
     "ar": "من أين يأتي sqlite3؟"
    },
    "options": [
     {
      "fa": "کتابخانهٔ استاندارد پایتون",
      "en": "Python's standard library",
      "ar": "المكتبة القياسية لباطن"
     },
     {
      "fa": "خود pandas",
      "en": "pandas itself",
      "ar": "pandas نفسها"
     },
     {
      "fa": "باید نصبش کنی",
      "en": "you must install it",
      "ar": "يجب تثبيتها"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "مزیت اجرای کوئری در SQL چیست؟",
     "en": "What is the benefit of running queries in SQL?",
     "ar": "ما فائدة تنفيذ الاستعلام في SQL؟"
    },
    "options": [
     {
      "fa": "فیلتر و جمع در موتور دیتابیس انجام می‌شود",
      "en": "filtering and aggregation happen in the database engine",
      "ar": "تتم التصفية والتجميع في محرك القاعدة"
     },
     {
      "fa": "خروجی زیباتر است",
      "en": "the output looks prettier",
      "ar": "المخرجات أجمل"
     },
     {
      "fa": "DataFrame را بزرگ‌تر می‌کند",
      "en": "it enlarges the DataFrame",
      "ar": "يكبّر DataFrame"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "pd.read_json('...') با نتیجهٔ تخت و بدون orient",
    "why": {
     "fa": "اگر شکل JSON با پیش‌فرض نمی‌خواند ستون‌ها به‌هم می‌ریزند؛ orient='records' یا 'columns' را صریح بده تا تفسیر مشخص شود.",
     "en": "If the JSON shape does not match the default the columns scramble; pass orient='records' or 'columns' explicitly to fix interpretation.",
     "ar": "إذا لم يطابق شكل JSON الافتراضية فستختلط الأعمدة؛ مرر orient='records' أو 'columns' صراحةً."
    }
   }
  ]
 },
 {
  "id": "pandas-18-index-reset",
  "library": "pandas",
  "level": "beginner",
  "order": 18,
  "minutes": 12,
  "tags": [
   "index",
   "reset",
   "set"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.reset_index.html",
  "title": {
   "fa": "اندیس: set_index و reset_index",
   "en": "The Index: set_index and reset_index",
   "ar": "الفهرس: set_index و reset_index"
  },
  "goal": {
   "fa": "در پایان این درس ستونی را به اندیس تبدیل می‌کنی، با loc مقدار از روی برچسب می‌گیری و با reset_index همه‌چیز را به شمارهٔ ساده برمی‌گردانی.",
   "en": "By the end of this lesson you turn a column into the index, fetch a value by label with loc and bring everything back to plain numbers with reset_index.",
   "ar": "بنهاية هذا الدرس تحوّل عموداً إلى فهرس، وتأخذ قيمة بالملصق عبر loc، وتعيد كل شيء إلى أرقام بسيطة بـ reset_index."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "اندیس مثل فهرست کتاب است: به‌جای «صفحهٔ سوم» می‌گویی «فصل جنگ». با set_index('city') شهر می‌شود کلید جست‌وجو و df.loc['tehran'] مستقیم آن ردیف را می‌دهد. اندیس خوب، سرعت و خوانایی را با هم می‌آورد.",
     "en": "The index is like a book's table of contents: instead of 'page three' you say 'chapter war'. With set_index('city') the city becomes the lookup key and df.loc['tehran'] hands you that row directly. A good index brings speed AND readability.",
     "ar": "الفهرس مثل فهرس كتاب: بدل «الصفحة الثالثة» تقول «فصل الحرب». مع set_index('city') يصبح المفتاح، و df.loc['tehran'] يعطيك الصف مباشرة. الفهرس الجيد يجلب السرعة والوضوح معاً."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "reset_index نقطهٔ مقابل است: اندیس را به ستون عادی برمی‌گرداند. drop=True یعنی «اندیس قدیمی را کلاً دور بریز» — معمولاً بعد از فیلتر یا groupby می‌خواهی شماره‌های تمیز از صفر. بدون drop، اندیس قدیمی به‌عنوان ستون جدید می‌ماند و گاهی دقیقاً همان چیزی است که می‌خواهی.",
     "en": "reset_index is the opposite point: it turns the index back into a regular column. drop=True means 'throw the old index away' — you usually want clean numbers from zero after filtering or groupby. Without drop the old index stays as a new column, sometimes exactly what you want.",
     "ar": "reset_index هي النقطة المقابلة: تعيد الفهرس عموداً عادياً. drop=True تعني «ارمِ الفهرس القديم» — تريد عادة أرقاماً نظيفة من الصفر بعد التصفية أو groupby. بدون drop يبقى الفهرس القديم عموداً جديداً، وأحياناً هذا بالضبط ما تريد."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'score': [10, 20, 30]}, index=['a', 'b', 'c'])\nprint(df.loc['b', 'score'])\ndf2 = df.reset_index(drop=True)\nprint(df2['score'].tolist())\ndf3 = df.set_index('score')\nprint(df3.loc[20].name)",
    "out": "20\n[10, 20, 30]\n20"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: اندیس لزوماً یکتا نیست؛ روی اندیس تکراری loc یک گروه از ردیف‌ها می‌دهد. برای اندیس یکتا می‌توانی df.index.is_unique را چک کنی.",
     "en": "Tip: the index need not be unique; on a repeated index loc returns a GROUP of rows. Check df.index.is_unique to confirm uniqueness.",
     "ar": "نصيحة: الفهرس ليس بالضرورة فريداً؛ على فهرس مكرر تعيد loc مجموعة صفوف. تحقق من df.index.is_unique للتأكد."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'city': ['tehran', 'shiraz', 'tehran'], 'pop': [9, 1.5, 8.5]})\nd = df.set_index('city')\nprint(d.loc['tehran', 'pop'].tolist())\nprint(d.index.is_unique)",
    "out": "[9.0, 8.5]\nFalse"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "اندیس را به شهر set کن، با loc جمعیت shiraz را بگیر و بعد با reset_index(drop=True) شماره‌های تمیز بساز و ردیف اول را چاپ کن.",
    "en": "set_index to city, fetch shiraz's population with loc, then reset_index(drop=True) for clean numbers and print the first row.",
    "ar": "اجعل الفهرس city، وخذ سكان shiraz بـ loc، ثم reset_index(drop=True) وأطبع الصف الأول."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'city': ['tehran', 'shiraz'], 'pop': [9, 1.5]})\n# 1) set_index('city')\n# 2) print df.loc['shiraz', 'pop']\n# 3) reset_index(drop=True) and print first row values\n",
   "hint": {
    "fa": "بعد از reset، سه خط چاپ کن: print(d.loc['shiraz', 'pop'])، print(d2['city'].iloc[0]) و print(d2['pop'].iloc[0]).",
    "en": "After the reset, print three lines: print(d.loc['shiraz', 'pop']), print(d2['city'].iloc[0]) and print(d2['pop'].iloc[0]).",
    "ar": "بعد إعادة الضبط اطبع ثلاثة أسطر: print(d.loc['shiraz', 'pop']) و print(d2['city'].iloc[0]) و print(d2['pop'].iloc[0])."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'city': ['tehran', 'shiraz'], 'pop': [9, 1.5]})\nd = df.set_index('city')\nprint(d.loc['shiraz', 'pop'])\nd2 = df.reset_index(drop=True)\nprint(d2['city'].iloc[0])\nprint(d2['pop'].iloc[0])",
   "expected": "1.5\ntehran\n9.0"
  },
  "quiz": [
   {
    "q": {
     "fa": "df.loc['tehran'] بر چه اساسی جست‌وجو می‌کند؟",
     "en": "What does df.loc['tehran'] search by?",
     "ar": "عما يبحث df.loc['tehran']؟"
    },
    "options": [
     {
      "fa": "برچسب اندیس",
      "en": "the index label",
      "ar": "ملصق الفهرس"
     },
     {
      "fa": "شمارهٔ ردیف",
      "en": "the row number",
      "ar": "رقم الصف"
     },
     {
      "fa": "مقدار ستون اول",
      "en": "the first column's value",
      "ar": "قيمة العمود الأول"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "reset_index(drop=True) چه می‌کند؟",
     "en": "What does reset_index(drop=True) do?",
     "ar": "ماذا تفعل reset_index(drop=True)؟"
    },
    "options": [
     {
      "fa": "اندیس را می‌اندازد و شماره می‌گذارد",
      "en": "drops the index and numbers rows",
      "ar": "ترمي الفهرس وترقّم الصفوف"
     },
     {
      "fa": "اندیس را مرتب می‌کند",
      "en": "sorts the index",
      "ar": "ترتب الفهرس"
     },
     {
      "fa": "ستون‌ها را حذف می‌کند",
      "en": "deletes columns",
      "ar": "تحذف الأعمدة"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اندیس می‌تواند تکراری باشد؟",
     "en": "Can the index be duplicated?",
     "ar": "هل يمكن تكرار الفهرس؟"
    },
    "options": [
     {
      "fa": "بله؛ loc آن‌وقت گروه می‌دهد",
      "en": "yes; loc then returns a group",
      "ar": "نعم؛ تعيد loc مجموعة"
     },
     {
      "fa": "نه، هرگز",
      "en": "no, never",
      "ar": "لا، أبداً"
     },
     {
      "fa": "فقط برای اعداد",
      "en": "only for numbers",
      "ar": "للأرقام فقط"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "df.loc[0] روی اندیس برچسب‌دار",
    "why": {
     "fa": "loc با برچسب کار می‌کند نه شماره؛ اگر ۰ برچسب نداشته باشد KeyError می‌گیری. برای شماره از iloc استفاده کن.",
     "en": "loc works by label, not position; if 0 is not a label you get KeyError. Use iloc for positions.",
     "ar": "loc تعمل بالملصق لا بالموضع؛ إذا لم يكن 0 ملصقاً تحصل على KeyError. استخدم iloc للمواضع."
    }
   }
  ]
 },
 {
  "id": "pandas-19-dupes-dtypes",
  "library": "pandas",
  "level": "beginner",
  "order": 19,
  "minutes": 12,
  "tags": [
   "duplicates",
   "dtypes",
   "cleaning"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html",
  "title": {
   "fa": "تکراری‌ها و dtypeها",
   "en": "Duplicates and dtypes",
   "ar": "المكررات والأنواع"
  },
  "goal": {
   "fa": "در پایان این درس ردیف‌های تکراری را پیدا و حذف می‌کنی، dtype ستون‌ها را می‌بینی و تبدیل نوع برای آماده‌سازی داده را بلدی.",
   "en": "By the end of this lesson you find and drop duplicate rows, inspect column dtypes and convert types to prepare data.",
   "ar": "بنهاية هذا الدرس تجد الصفوف المكررة وتحذفها، وتفحص أنواع الأعمدة، وتحوّل الأنواع لتجهيز البيانات."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "دادهٔ واقعی تکرار دارد: یک فرم دوبار ثبت شده یا سنجر چند بار ترکیب شده. df.duplicated() برای هر ردیف می‌گوید «قبلاً دیدمت؟» و drop_duplicates() تکراری‌ها را می‌اندازد؛ با subset فقط چند ستون مشخص را ملاک قرار می‌دهی.",
     "en": "Real data has duplicates: a form submitted twice or a phone merged twice. df.duplicated() tells each row 'seen you before?' and drop_duplicates() drops them; with subset you pick specific columns as the criterion.",
     "ar": "البيانات الحقيقية بها مكررات: استمارة أُرسلت مرتين أو هاتف دُمج مرتين. df.duplicated() تقول لكل صف «رأيتك سابقاً؟» و drop_duplicates() تُسقطها؛ و subset تحدد أعمدة معينة كمعيار."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "دوtester سلامت داده: df.dtypes نوع هر ستون را نشان می‌دهد و astype تبدیل می‌کند. کلاسیک‌ترین bug داده‌ای: عدد که به‌صورت متن خوانده شده ('۱۲')؛ با astype(int) یا pd.to_numeric درستش کن. dtype درست = محاسبهٔ درست.",
     "en": "Two data-health testers: df.dtypes shows each column's type and astype converts. The classic data bug: a number read as text ('12'); fix with astype(int) or pd.to_numeric. Right dtype = right math.",
     "ar": "مختبران صحة البيانات: df.dtypes تعرض نوع كل عمود و astype تحوّل. الخطأ الكلاسيكي: رقم قُرئ كنص ('12')؛ أصلحه بـ astype(int) أو pd.to_numeric. النوع الصحيح = الحساب الصحيح."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'x': [1, 2, 2, 3], 'y': ['a', 'b', 'b', 'c']})\nprint(df.duplicated().sum())\nprint(df.drop_duplicates().shape[0])\nprint(df['x'].dtype)",
    "out": "1\n3\nint64"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: keep='last' یعنی از هر گروه تکراری، آخرین را نگه دار؛ برای «آخرین وضعیت ثبت‌نام» طلایی است.",
     "en": "Tip: keep='last' keeps the LAST row of each duplicate group; golden for 'latest registration status'.",
     "ar": "نصيحة: keep='last' تحتفظ بآخر صف من كل مجموعة مكررة؛ ذهبية لـ«آخر حالة تسجيل»."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'age': ['12', '30', '25']})\nprint(df['age'].dtype)\nprint(df['age'].astype(int).sum())\nprint(pd.to_numeric(df['age'], errors='coerce').tolist())",
    "out": "object\n67\n[12, 30, 25]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از جدول فروش تکراری‌ها را حذف کن (ملاک: ستون id) و تعداد ردیف‌های باقی‌مانده را چاپ کن؛ بعد dtype ستون price متنی را به عدد ببر و مجموع را چاپ کن.",
    "en": "Drop duplicates from the sales table (criterion: the id column) and print the remaining row count; then convert the textual price column to numbers and print the sum.",
    "ar": "احذف المكررات من جدول المبيعات (المعيار: عمود id) واطبع عدد الصفوف المتبقية؛ ثم حوّل عمود السعر النصي إلى أرقام واطبع المجموع."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'id': [1, 2, 2, 3], 'price': ['10', '20', '20', '30']})\n# 1) drop_duplicates(subset=['id']) -> row count\n# 2) convert price to int, print sum\n",
   "hint": {
    "fa": "d = df.drop_duplicates(subset=['id']) بعد len(d) و d['price'].astype(int).sum().",
    "en": "d = df.drop_duplicates(subset=['id']) then len(d) and d['price'].astype(int).sum().",
    "ar": "d = df.drop_duplicates(subset=['id']) ثم len(d) و d['price'].astype(int).sum()."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'id': [1, 2, 2, 3], 'price': ['10', '20', '20', '30']})\nd = df.drop_duplicates(subset=['id'])\nprint(len(d))\nprint(d['price'].astype(int).sum())",
   "expected": "3\n60"
  },
  "quiz": [
   {
    "q": {
     "fa": "df.duplicated() چه چیزی می‌دهد؟",
     "en": "What does df.duplicated() give?",
     "ar": "ماذا تعيد df.duplicated()؟"
    },
    "options": [
     {
      "fa": "آرایهٔ bool برای هر ردیف",
      "en": "a bool array per row",
      "ar": "مصفوفة منطقية لكل صف"
     },
     {
      "fa": "تعداد تکراری‌ها فقط",
      "en": "just the duplicate count",
      "ar": "عدد المكررات فقط"
     },
     {
      "fa": "جدول بدون تکراری‌ها",
      "en": "the table without duplicates",
      "ar": "الجدول بلا مكررات"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "ستون '12' از نوع object است؛ چطور عددش کنی؟",
     "en": "Column '12' is object; how to make it numeric?",
     "ar": "العمود '12' من نوع object؛ كيف تجعله رقماً؟"
    },
    "options": [
     {
      "fa": "astype(int) یا pd.to_numeric",
      "en": "astype(int) or pd.to_numeric",
      "ar": "astype(int) أو pd.to_numeric"
     },
     {
      "fa": "drop_duplicates",
      "en": "drop_duplicates",
      "ar": "drop_duplicates"
     },
     {
      "fa": "set_index",
      "en": "set_index",
      "ar": "set_index"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "subset=['email'] در drop_duplicates چه می‌کند؟",
     "en": "What does subset=['email'] do in drop_duplicates?",
     "ar": "ماذا تفعل subset=['email'] في drop_duplicates؟"
    },
    "options": [
     {
      "fa": "فقط بر اساس ایمیل مقایسه می‌کند",
      "en": "compares only by email",
      "ar": "تقارن بالبريد فقط"
     },
     {
      "fa": "ستون ایمیل را حذف می‌کند",
      "en": "deletes the email column",
      "ar": "تحذف عمود البريد"
     },
     {
      "fa": "ایمیل‌ها را مرتب می‌کند",
      "en": "sorts emails",
      "ar": "ترتب البريدات"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "df['age'].astype(int) وقتی 'ab' در داده است",
    "why": {
     "fa": "متن غیرعددی ValueError می‌دهد؛ اگر می‌خواهی بی‌خطر باشد pd.to_numeric(..., errors='coerce') — مقدار بد می‌شود NaN.",
     "en": "Non-numeric text raises ValueError; to stay safe use pd.to_numeric(..., errors='coerce') — bad values become NaN.",
     "ar": "النص غير الرقمي يرفع ValueError؛ لتكون آمناً استخدم pd.to_numeric(..., errors='coerce') — القيم السيئة تصبح NaN."
    }
   }
  ]
 },
 {
  "id": "pandas-20-strings",
  "library": "pandas",
  "level": "beginner",
  "order": 20,
  "minutes": 12,
  "tags": [
   "str",
   "text",
   "accessor"
  ],
  "points": 10,
  "animation": "str-accessor",
  "docs": "https://pandas.pydata.org/docs/user_guide/text.html",
  "title": {
   "fa": "str: جعبه‌ابزار متن",
   "en": "str: The Text Toolbox",
   "ar": "str: صندوق أدوات النص"
  },
  "goal": {
   "fa": "در پایان این درس با accesor .str روی کل ستون متن کار می‌کنی: بزرگ‌کردن، طول، برش، جایگزینی و جست‌وجو — بدون حتی یک حلقه.",
   "en": "By the end of this lesson you work on a whole text column with the .str accessor: uppercasing, length, slicing, replacing and searching — without a single loop.",
   "ar": "بنهاية هذا الدرس تعمل على عمود نصي كامل بـ .str: التكبير، الطول، التقطيع، الاستبدال والبحث — دون أي حلقة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "accesor .str مثل جعبه‌ابزاری است که روی هر عضو ستون، همان متد رشتهٔ پایتونی را اجرا می‌کند: df['name'].str.upper() همه را بزرگ می‌کند. زیرش همان مقایسهٔ برداری NumPy است؛ برای صدها هزار ردیف هم لحظه‌ای تمام می‌شود.",
     "en": "The .str accessor is a toolbox that runs Python's string methods on every member of a column: df['name'].str.upper() uppercases all. Under the hood it is NumPy's vectorization; even hundreds of thousands of rows finish in a moment.",
     "ar": "الملحق .str صندوق أدوات ينفذ دوال نص بايثون على كل عضو في العمود: df['name'].str.upper() تكبر الجميع. تحت الغطاء هي التعميم الشعاعي لـ NumPy؛ مئات الآلاف من الصفوف تنتهي في لحظة."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "ابزارهای پرکاربرد: str.len() طول، str[:3] برش، str.replace('x', 'y') جایگزینی، str.contains('a') جست‌وجو (خروجی bool برای mask!) و str.strip() پاک‌سازی فاصله‌ها. ترکیب چند تای آن‌ها یک خط «پاک‌سازی نام» می‌سازد.",
     "en": "Popular tools: str.len() length, str[:3] slicing, str.replace('x', 'y') replacement, str.contains('a') search (a bool output for masks!) and str.strip() whitespace cleanup. Combining a few builds a one-line 'name cleanup'.",
     "ar": "الأدوات الشائعة: str.len() الطول، str[:3] التقطيع، str.replace('x', 'y') الاستبدال، str.contains('a') البحث (ناتج منطقي للأقنعة!) و str.strip() تنظيف المسافات. ودمج بعضها يبني «تنظيف الأسماء» بسطر واحد."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'name': ['ali', 'sara', 'OMID']})\nprint(df['name'].str.upper().tolist())\nprint(df['name'].str.len().tolist())\nprint(df['name'].str.contains('a').sum())",
    "out": "['ALI', 'SARA', 'OMID']\n[3, 4, 4]\n2"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: str.contains به بزرگی و کوچکی حساس است؛ case=False بده تا 'ALI' هم با 'ali' پیدا شود. برای الگوهای پیچیده، regex هم می‌پذیرد.",
     "en": "Tip: str.contains is case-sensitive; pass case=False so 'ALI' matches 'ali'. It also accepts regex for complex patterns.",
     "ar": "نصيحة: str.contains حساسة لحالة الأحرف؛ مرر case=False ليتطابق 'ALI' مع 'ali'. وتقبل regex للأنماط المعقدة أيضاً."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nraw = pd.DataFrame({'name': ['  ali ', 'sara!', 'OMID']})\nclean = raw['name'].str.strip().str.rstrip('!').str.title()\nprint(clean.tolist())\nprint(raw['name'].str[:2].tolist())",
    "out": "['Ali', 'Sara', 'Omid']\n['  ', 'sa', 'OM']"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای ستون product با مقادیر [' chair ', 'TABLE', 'sofa'] :فاصله‌ها را strip کن، به حروف بزرگ ببر و طول هرکدام را چاپ کن.",
    "en": "For the product column with values [' chair ', 'TABLE', 'sofa']: strip whitespace, uppercase and print each length.",
    "ar": "لعمود المنتجات [' chair ', 'TABLE', 'sofa']: نظّف المسافات، كبّر الحروف واطبع طول كل واحد."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'product': [' chair ', 'TABLE', 'sofa']})\n# 1) strip then upper -> print list\n# 2) print lengths list\n",
   "hint": {
    "fa": "c = df['product'].str.strip().str.upper() بعد print(c.tolist()) و print(c.str.len().tolist()).",
    "en": "c = df['product'].str.strip().str.upper() then print(c.tolist()) and print(c.str.len().tolist()).",
    "ar": "c = df['product'].str.strip().str.upper() ثم print(c.tolist()) و print(c.str.len().tolist())."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'product': [' chair ', 'TABLE', 'sofa']})\nc = df['product'].str.strip().str.upper()\nprint(c.tolist())\nprint(c.str.len().tolist())",
   "expected": "['CHAIR', 'TABLE', 'SOFA']\n[5, 5, 4]"
  },
  "quiz": [
   {
    "q": {
     "fa": ".str.upper() روی چه چیزی اجرا می‌شود؟",
     "en": "What does .str.upper() run on?",
     "ar": "على ماذا تنفذ .str.upper()؟"
    },
    "options": [
     {
      "fa": "همهٔ عضوهای ستون هم‌زمان",
      "en": "every member of the column at once",
      "ar": "كل أعضاء العمود دفعة واحدة"
     },
     {
      "fa": "فقط ردیف اول",
      "en": "only the first row",
      "ar": "الصف الأول فقط"
     },
     {
      "fa": "کل DataFrame",
      "en": "the whole DataFrame",
      "ar": "كامل DataFrame"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی str.contains چه نوعی است؟",
     "en": "What type does str.contains return?",
     "ar": "أي نوع تعيد str.contains؟"
    },
    "options": [
     {
      "fa": "آرایهٔ bool برای mask",
      "en": "a bool array for masking",
      "ar": "مصفوفة منطقية للقناع"
     },
     {
      "fa": "رشته",
      "en": "a string",
      "ar": "سلسلة"
     },
     {
      "fa": "عدد",
      "en": "a number",
      "ar": "رقم"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "case=False در contains چه می‌کند؟",
     "en": "What does case=False do in contains?",
     "ar": "ماذا تفعل case=False في contains؟"
    },
    "options": [
     {
      "fa": "حساس به بزرگ/کوچکی را خاموش می‌کند",
      "en": "turns off case sensitivity",
      "ar": "تطفئ حساسية الحالة"
     },
     {
      "fa": "خروجی را مرتب می‌کند",
      "en": "sorts the output",
      "ar": "ترتب الناتج"
     },
     {
      "fa": "regex را خاموش می‌کند",
      "en": "turns off regex",
      "ar": "تطفئ regex"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "df['name'].upper()",
    "why": {
     "fa": "DataFrame متد upper ندارد؛ باید از accesor رد شوی: df['name'].str.upper().",
     "en": "A DataFrame has no upper method; go through the accessor: df['name'].str.upper().",
     "ar": "لا يملك DataFrame دالة upper؛ اعبر الملحق: df['name'].str.upper()."
    }
   },
   {
    "bad": "df['name'].str.upper() روی ستون عددی",
    "why": {
     "fa": "str فقط برای dtype متن کار می‌کند و AttributeError می‌دهد؛ اول با astype(str) متنش کن.",
     "en": "str works only on text dtypes and raises AttributeError; first convert with astype(str).",
     "ar": "تعمل str على أنواع النص فقط وترفع AttributeError؛ حوّل أولاً بـ astype(str)."
    }
   }
  ]
 },
 {
  "id": "pandas-21-apply-map",
  "library": "pandas",
  "level": "beginner",
  "order": 21,
  "minutes": 12,
  "tags": [
   "apply",
   "map",
   "assign"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.apply.html",
  "title": {
   "fa": "apply و map: تابع خودت روی داده",
   "en": "apply and map: Your Function on Data",
   "ar": "apply وmap: دالتك على البيانات"
  },
  "goal": {
   "fa": "در پایان این درس تابع دلخواهت را با map روی یک ستون، با apply روی ردیف‌ها اجرا می‌کنی و ستون جدید را بی‌خطر با assign می‌سازی.",
   "en": "By the end of this lesson you run your own function on a column with map, on rows with apply, and build new columns safely with assign.",
   "ar": "بنهاية هذا الدرس تنفذ دالتك على عمود بـ map، وعلى الصفوف بـ apply، وتبني أعمدة جديدة بأمان بـ assign."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی منطق تو از عملگرهای آماده پیچیده‌تر است، تابع خودت را بنویس و بسپار pandas روی همهٔ ردیف‌ها اجرا کند: map برای یک ستون (هر مقدار جداگانه)، apply برای ردیف کامل (axis=1 یعنی هر بار یک ردیف). خروجی مستقیم یک ستون/جدول جدید است.",
     "en": "When your logic is more complex than the ready-made operators, write your function and let pandas run it over the data: map for one column (each value separately), apply for a whole row (axis=1 means one row at a time). The output is directly a new column/table.",
     "ar": "عندما يكون منطقك أعقد من العوامل الجاهزة، اكتب دالتك ودع pandas تنفذها على البيانات: map لعمود واحد (كل قيمة على حدة)، و apply لصف كامل (axis=1 تعني صفاً في كل مرة). الناتج مباشرة عمود/جدول جديد."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "قانون طلایی: اگر عمل با توابع pandas قابل‌نوشتن است، همان را بزن — ده‌ها برابر سریع‌تر است چون map/apply پایتون را دونه‌دونه صدا می‌زنند. assign هم ستون جدید را در جدول موقتی می‌سازد بدون تغییر نسخهٔ اصلی — دوست زنجیره‌سازی در درس پیشرفته.",
     "en": "Golden rule: if the operation is writable with pandas functions, prefer them — tens of times faster because map/apply call Python per item. assign builds a new column in a temporary table without touching the original — the friend of chaining in the advanced lesson.",
     "ar": "القاعدة الذهبية: إذا كان يمكن كتابة العملية بدوال pandas ففضلها — أسرع عشرات المرات لأن map/apply تستدعي بايثون لعنصر عنصر. و assign تبني عموداً جديداً في جدول مؤقت دون تغيير الأصل — صديقة التسلسل في الدرس المتقدم."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'price': [10, 25, 40]})\nprint(df['price'].map(lambda p: p * 2).tolist())\nprint(df.apply(lambda row: row['price'] + 1, axis=1).tolist())\nprint(df.assign(new=df['price'] * 3)['new'].tolist())",
    "out": "[20, 50, 80]\n[11, 26, 41]\n[30, 75, 120]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: map با دیکشنری هم کار می‌کند: df['team'].map({'A': 'Ali', 'B': 'Sara'}) — هر کلید به مقدارش ترجمه می‌شود و کلید غایب NaN می‌شود.",
     "en": "Tip: map also takes a dictionary: df['team'].map({'A': 'Ali', 'B': 'Sara'}) — each key translates to its value and missing keys become NaN.",
     "ar": "نصيحة: تقبل map قاموساً أيضاً: df['team'].map({'A': 'Ali', 'B': 'Sara'}) — كل مفتاح يترجم لقيمته والمفاتيح الغائبة تصبح NaN."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'name': ['ali', 'sara'], 'score': [19, 14]})\ngrade = df['score'].map(lambda s: 'great' if s >= 18 else 'ok')\nprint(grade.tolist())\nprint(df.assign(dbl=df['score'] * 2)['dbl'].tolist())",
    "out": "['great', 'ok']\n[38, 28]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای قیمت‌های [8, 12, 20] با map یک ستون «گرون/ارزون» بساز (>=۱۰ گرون) و لیستش را چاپ کن؛ بعد با assign ستون price_with_tax (۱۱ درصد) بساز و گردشدهٔ چاپ کن.",
    "en": "For prices [8, 12, 20] build an 'expensive/cheap' column with map (>=10 expensive) and print the list; then with assign build price_with_tax (+11%) and print it rounded.",
    "ar": "للأسعار [8, 12, 20] ابني عمود «غالي/رخيص» بـ map (>=10 غالي) واطبع القائمة؛ ثم بـ assign ابني price_with_tax (+11%) واطبعها مقربة."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'price': [8, 12, 20]})\n# 1) map -> 'expensive' if >= 10 else 'cheap'\n# 2) assign price_with_tax = price * 1.11 rounded\n",
   "hint": {
    "fa": "print(df['price'].map(lambda p: 'expensive' if p >= 10 else 'cheap').tolist()) و df.assign(tax=(df['price'] * 1.11).round(2))['tax'].tolist().",
    "en": "print(df['price'].map(lambda p: 'expensive' if p >= 10 else 'cheap').tolist()) and df.assign(tax=(df['price'] * 1.11).round(2))['tax'].tolist().",
    "ar": "print(df['price'].map(lambda p: 'expensive' if p >= 10 else 'cheap').tolist()) و df.assign(tax=(df['price'] * 1.11).round(2))['tax'].tolist()."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'price': [8, 12, 20]})\nprint(df['price'].map(lambda p: 'expensive' if p >= 10 else 'cheap').tolist())\ntax = df.assign(tax=(df['price'] * 1.11).round(2))\nprint(tax['tax'].tolist())",
   "expected": "['cheap', 'expensive', 'expensive']\n[8.88, 13.32, 22.2]"
  },
  "quiz": [
   {
    "q": {
     "fa": "map روی چه چیزی اجرا می‌شود؟",
     "en": "What does map run on?",
     "ar": "على ماذا تنفذ map؟"
    },
    "options": [
     {
      "fa": "یک ستون (Series)، عضو به عضو",
      "en": "one column (Series), member by member",
      "ar": "عمود واحد، عضواً عضواً"
     },
     {
      "fa": "کل جدول",
      "en": "the whole table",
      "ar": "الجدول كله"
     },
     {
      "fa": "فقط اندیس",
      "en": "the index only",
      "ar": "الفهرس فقط"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "axis=1 در apply یعنی چه؟",
     "en": "What does axis=1 mean in apply?",
     "ar": "ماذا يعني axis=1 في apply؟"
    },
    "options": [
     {
      "fa": "هر بار یک ردیف کامل داده می‌شود",
      "en": "a full row is given each time",
      "ar": "يُعطى صف كامل كل مرة"
     },
     {
      "fa": "هر بار یک ستون",
      "en": "a column each time",
      "ar": "عمود كل مرة"
     },
     {
      "fa": "مستقیم روی NumPy",
      "en": "straight on NumPy",
      "ar": "مباشرة على NumPy"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چرا توابع pandas از map سریع‌ترند؟",
     "en": "Why are pandas functions faster than map?",
     "ar": "لماذا دوال pandas أسرع من map؟"
    },
    "options": [
     {
      "fa": "برداری‌اند؛ پایتون دونه‌دونه صدا نمی‌زند",
      "en": "they are vectorized; no per-item Python calls",
      "ar": "شعاعية؛ لا تستدعي بايثون لعنصر عنصر"
     },
     {
      "fa": "چون map کپی می‌گیرد",
      "en": "because map copies",
      "ar": "لأن map تنسخ"
     },
     {
      "fa": "تصادفی است",
      "en": "it is random",
      "ar": "عشوائي"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "df.apply(lambda r: r + 1) با فرض ردیف",
    "why": {
     "fa": "پیش‌فرض apply axis=0 است یعنی ستون‌به‌ستون؛ برای ردیف صریح بنویس axis=1 تا هر بار کل ردیف بگیرد.",
     "en": "apply defaults to axis=0 (column by column); write axis=1 explicitly to receive a whole row each time.",
     "ar": "افتراض apply هو axis=0 (عموداً بعمود)؛ اكتب axis=1 صراحةً لتأخذ صفاً كاملاً كل مرة."
    }
   }
  ]
 },
 {
  "id": "pandas-22-groupby-transform",
  "library": "pandas",
  "level": "beginner",
  "order": 22,
  "minutes": 12,
  "tags": [
   "groupby",
   "transform"
  ],
  "points": 10,
  "animation": "groupby-transform",
  "docs": "https://pandas.pydata.org/docs/reference/api/pandas.core.groupby.GroupBy.transform.html",
  "title": {
   "fa": "groupby + transform",
   "en": "groupby + transform",
   "ar": "groupby + transform"
  },
  "goal": {
   "fa": "در پایان این درس فرق agg و transform را می‌فهمی، میانگین هر گروه را به همهٔ ردیف‌های همان گروه برمی‌گردانی و «انحراف از میانگین گروه» را حساب می‌کنی.",
   "en": "By the end of this lesson you understand agg vs transform, broadcast each group's mean back onto every row of that group and compute 'deviation from the group mean'.",
   "ar": "بنهاية هذا الدرس تفهم الفرق بين agg و transform، وتعيد متوسط كل مجموعة إلى كل صفوفها، وتحسب «الانحراف عن متوسط المجموعة»."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "agg هر گروه را به یک عدد خلاصه می‌کند (۴ گروه = ۴ سطر)؛ اما transform نتیجه را به همان اندازهٔ اولیه برمی‌گرداند (۴ گروه = همچنان همهٔ ردیف‌ها). یعنی transform جواب گروه را «تا هر ردیف می‌رساند» — برای ستون‌سازی آماری عالی است.",
     "en": "agg shrinks each group to one number (4 groups = 4 rows); transform returns the result at the ORIGINAL size (4 groups but still every row). So transform 'delivers the group's answer to each row' — perfect for building statistical columns.",
     "ar": "تقلص agg كل مجموعة إلى رقم واحد (4 مجموعات = 4 صفوف)؛ أما transform فتعيد النتيجة بالحجم الأصلي (4 مجموعات وكل الصفوف تبقى). أي أن transform «توصل جواب المجموعة إلى كل صف» — مثالية لبناء أعمدة إحصائية."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "پرکاربردترین الگو: ستون میانگین تیم کنار هر بازیکن؛ بعد تفریق ساده = «سهم فرد از تیم». همین الگو در «نمره نسبت به میانگین کلاس»، «فروش نسبت به میانگین فروشگاه» و هر جا مقایسهٔ فرد با گروهش زندگی می‌کند.",
     "en": "The most used pattern: a column with the team's mean next to every player; then a simple subtraction = 'the individual's contribution to the team'. The same pattern lives in 'score vs class average' and 'sales vs store average' — anywhere you compare an individual with its group.",
     "ar": "النمط الأكثر استخداماً: عمود متوسط الفريق بجانب كل لاعب؛ ثم طرح بسيط = «مساهمة الفرد في الفريق». يعيش النمط نفسه في «الدرجة مقابل متوسط الصف» و«المبيعات مقابل متوسط المتجر» — أينما قارنت الفرد بمجموعته."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'team': ['A', 'A', 'B', 'B'], 'pts': [10, 20, 30, 40]})\nprint(df.groupby('team')['pts'].transform('mean').tolist())\nprint((df['pts'] - df.groupby('team')['pts'].transform('mean')).tolist())",
    "out": "[15.0, 15.0, 35.0, 35.0]\n[-5.0, 5.0, -5.0, 5.0]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: transform با lambda هم کار می‌کند: transform(lambda x: x.max() - x.min()) — برای هر گروه یک بازه می‌سازد و به همهٔ ردیف‌ها برمی‌گرداند.",
     "en": "Tip: transform also takes a lambda: transform(lambda x: x.max() - x.min()) — builds a range per group and hands it back to every row.",
     "ar": "نصيحة: تقبل transform دالة lambda أيضاً: transform(lambda x: x.max() - x.min()) — تبني مدى لكل مجموعة وتعيده لكل صفوفها."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'team': ['A', 'A', 'B'], 'pts': [10, 30, 40]})\nnormalized = df['pts'] / df.groupby('team')['pts'].transform('sum')\nprint(normalized.round(2).tolist())",
    "out": "[0.25, 0.75, 1.0]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای سه مغازه با فروش‌های مختلف، ستون «فروش نسبت به میانگین مغازهٔ خودش» بساز و مقادیرش را با round(2) چاپ کن.",
    "en": "For three stores with different sales, build a 'sales relative to its own store's mean' column and print its values rounded to 2 decimals.",
    "ar": "لثلاثة متاجر بمبيعات مختلفة، ابنِ عمود «المبيعات نسبةً لمتوسط متجرها» واطبع القيم مقربة لمنزلتين."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'store': ['X', 'X', 'Y'], 'sales': [100, 200, 50]})\n# ratio = sales / group mean, print rounded list\n",
   "hint": {
    "fa": "ratio = df['sales'] / df.groupby('store')['sales'].transform('mean') بعد print(ratio.round(2).tolist()).",
    "en": "ratio = df['sales'] / df.groupby('store')['sales'].transform('mean') then print(ratio.round(2).tolist()).",
    "ar": "ratio = df['sales'] / df.groupby('store')['sales'].transform('mean') ثم print(ratio.round(2).tolist())."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'store': ['X', 'X', 'Y'], 'sales': [100, 200, 50]})\nratio = df['sales'] / df.groupby('store')['sales'].transform('mean')\nprint(ratio.round(2).tolist())",
   "expected": "[0.67, 1.33, 1.0]"
  },
  "quiz": [
   {
    "q": {
     "fa": "خروجی transform چه اندازه‌ای دارد؟",
     "en": "What size is transform's output?",
     "ar": "أي حجم لناتج transform؟"
    },
    "options": [
     {
      "fa": "هم‌اندازهٔ جدول اولیه",
      "en": "the same size as the original table",
      "ar": "بنفس حجم الجدول الأصلي"
     },
     {
      "fa": "به تعداد گروه‌ها",
      "en": "one row per group",
      "ar": "صف لكل مجموعة"
     },
     {
      "fa": "یک عدد",
      "en": "one number",
      "ar": "رقم واحد"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام «انحراف از میانگین گروه» را می‌سازد؟",
     "en": "Which builds 'deviation from the group mean'?",
     "ar": "أي منها تبني «الانحراف عن متوسط المجموعة»؟"
    },
    "options": [
     {
      "fa": "value - groupby(...).transform('mean')",
      "en": "value - groupby(...).transform('mean')",
      "ar": "value - groupby(...).transform('mean')"
     },
     {
      "fa": "groupby(...).agg('mean')",
      "en": "groupby(...).agg('mean')",
      "ar": "groupby(...).agg('mean')"
     },
     {
      "fa": "value.mean()",
      "en": "value.mean()",
      "ar": "value.mean()"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "agg با ۴ گروه چند سطر می‌دهد؟",
     "en": "With 4 groups, how many rows does agg give?",
     "ar": "مع 4 مجموعات كم صفاً تعطي agg؟"
    },
    "options": [
     {
      "fa": "۴",
      "en": "4",
      "ar": "4"
     },
     {
      "fa": "تعداد ردیف‌های جدول",
      "en": "the table's row count",
      "ar": "عدد صفوف الجدول"
     },
     {
      "fa": "۱",
      "en": "1",
      "ar": "1"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "df['pts'] - df.groupby('team')['pts'].mean()",
    "why": {
     "fa": "mean() فقط یکی در هر گروه می‌دهد و تراز ردیف‌ها به‌هم می‌ریزد؛ باید transform('mean') باشد تا به هر ردیف مقدار گروهش برسد.",
     "en": "mean() gives one value per group and the rows misalign; it must be transform('mean') to hand each row its group's value.",
     "ar": "mean() تعطي قيمة لكل مجموعة فيختل تراصف الصفوف؛ يجب transform('mean') ليوصل لكل صف قيمة مجموعته."
    }
   }
  ]
 },
 {
  "id": "pandas-23-melt-crosstab",
  "library": "pandas",
  "level": "beginner",
  "order": 23,
  "minutes": 12,
  "tags": [
   "melt",
   "crosstab",
   "reshape"
  ],
  "points": 10,
  "animation": "pivot-melt",
  "docs": "https://pandas.pydata.org/docs/reference/api/pandas.melt.html",
  "title": {
   "fa": "melt و crosstab: بلند و عریض",
   "en": "melt and crosstab: Long and Wide",
   "ar": "melt وcrosstab: طويل وعريض"
  },
  "goal": {
   "fa": "در پایان این درس جدول عریض را با melt به فرمت بلند می‌بری، جدول فراوانی دو ستون را با crosstab می‌سازی و می‌فهمی هر فرمت برای چه کاری ساخته شده.",
   "en": "By the end of this lesson you take a wide table to long format with melt, build a two-column frequency table with crosstab and know what each format is for.",
   "ar": "بنهاية هذا الدرس تنقل الجدول العريض إلى الصيغة الطويلة بـ melt، وتبني جدول تكرار لعمودين بـ crosstab، وتعرف لماذا صُنع كل صيغة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "دو فرهنگ داده: «عریض» — هر موضوع یک ستون (خوانا برای گزارش) و «بلند» — همهٔ اندازه‌ها در دو ستون کلید/مقدار (استاندارد رسم، groupby و یادگیری ماشین). melt کارخانهٔ تبدیل عریض به بلند است؛ id_vars می‌گوید کدام ستون‌ها هویت بمانند.",
     "en": "Two data cultures: 'wide' — one column per topic (readable for reports) and 'long' — all measurements in two key/value columns (the standard for plotting, groupby and machine learning). melt is the wide-to-long factory; id_vars says which columns stay as identity.",
     "ar": "ثقافتان للبيانات: «عريض» — عمود لكل موضوع (مقروء للتقارير) و«طويل» — كل القياسات في عمودين مفتاح/قيمة (المعيار للرسم و groupby وتعلم الآلة). melt هي مصنع التحويل من العريض إلى الطويل؛ و id_vars تحدد الأعمدة التي تبقى هوية."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "crosstab مثل جدول تشکیل کلاس است: سطرها یک دسته، ستون‌ها دستهٔ دوم و هر خانه تعداد دیده‌شدن آن ترکیب. pd.crosstab(df['month'], df['k']) در یک خط جدول فراوانی می‌سازد؛ با normalize='index' به درصد سطری تبدیل می‌شود — عالی برای گزارش.",
     "en": "crosstab is like a seating chart: rows are one category, columns a second, and each cell counts how often that combination appeared. pd.crosstab(df['month'], df['k']) builds a frequency table in one line; normalize='index' turns it into row percentages — great for reports.",
     "ar": "crosstab مثل جدول تقسيم الفصول: الصفوف فئة، والأعمدة فئة ثانية، وكل خلية تحسب عدد ظهور ذلك المزيج. تبني pd.crosstab(df['month'], df['k']) جدول تكرار في سطر؛ و normalize='index' تحوله لنسب صفية — ممتازة للتقارير."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'month': ['jan', 'jan', 'feb'], 'k': ['rev', 'cost', 'rev'], 'v': [100, 60, 120]})\nwide = df.pivot(index='month', columns='k', values='v')\nprint(wide['rev'].tolist())\nprint(pd.melt(wide.reset_index(), id_vars=['month']).shape[0])\nprint(pd.crosstab(df['month'], df['k']).values.sum())",
    "out": "[120.0, 100.0]\n4\n3"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: خروجی melt همیشه ستون‌های variable و value دارد؛ با var_name و value_name اسم‌های فارسی/دلخواه بگذار تا گزارش خواناتر شود.",
     "en": "Tip: melt's output always has the columns variable and value; give them custom names with var_name and value_name for a friendlier report.",
     "ar": "نصيحة: ناتج melt دائماً فيه عمودا variable و value؛ سمّهما بما تشاء بـ var_name و value_name ليقرأ التقرير أسهل."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'gender': ['m', 'f', 'm', 'f'], 'pref': ['a', 'a', 'b', 'b']})\nct = pd.crosstab(df['gender'], df['pref'], normalize='index')\nprint(ct.round(2).values.tolist())",
    "out": "[[0.5, 0.5], [0.5, 0.5]]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "جدول عریض sales_wide با ستون‌های month، rev و cost را با melt بلند کن و تعداد ردیف‌های نتیجه را چاپ کن؛ بعد جمع ستون value را چاپ کن.",
    "en": "Melt the wide table sales_wide with columns month, rev and cost into long form, print the result's row count, then print the sum of the value column.",
    "ar": "حوّل الجدول العريض sales_wide بأعمدة month و rev و cost إلى الطويل بـ melt، واطبع عدد صفوف الناتج، ثم اطبع مجموع عمود value."
   },
   "starter": "import pandas as pd\nsales_wide = pd.DataFrame({'month': ['jan', 'feb'], 'rev': [100, 120], 'cost': [60, 70]})\n# melt with id_vars=['month'] -> row count and value sum\n",
   "hint": {
    "fa": "m = pd.melt(sales_wide, id_vars=['month']) بعد print(len(m)) و print(m['value'].sum()).",
    "en": "m = pd.melt(sales_wide, id_vars=['month']) then print(len(m)) and print(m['value'].sum()).",
    "ar": "m = pd.melt(sales_wide, id_vars=['month']) ثم print(len(m)) و print(m['value'].sum())."
   },
   "solution": "import pandas as pd\nsales_wide = pd.DataFrame({'month': ['jan', 'feb'], 'rev': [100, 120], 'cost': [60, 70]})\nm = pd.melt(sales_wide, id_vars=['month'])\nprint(len(m))\nprint(m['value'].sum())",
   "expected": "4\n350"
  },
  "quiz": [
   {
    "q": {
     "fa": "فرمت «بلند» برای چه مناسب است؟",
     "en": "What is 'long' format good for?",
     "ar": "لماذا تصلح الصيغة «الطويلة»؟"
    },
    "options": [
     {
      "fa": "رسم، groupby و یادگیری ماشین",
      "en": "plotting, groupby and machine learning",
      "ar": "الرسم و groupby وتعلم الآلة"
     },
     {
      "fa": "فقط چاپ زیبا",
      "en": "pretty printing only",
      "ar": "الطباعة الجميلة فقط"
     },
     {
      "fa": "هیچ‌کدام",
      "en": "none of these",
      "ar": "ولا واحدة"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "id_vars در melt چه نقشی دارد؟",
     "en": "What role does id_vars play in melt?",
     "ar": "ما دور id_vars في melt؟"
    },
    "options": [
     {
      "fa": "ستون‌های هویت که دست‌نخورده می‌مانند",
      "en": "identity columns that stay untouched",
      "ar": "أعمدة الهوية التي تبقى كما هي"
     },
     {
      "fa": "ستون‌های حذف‌شدنی",
      "en": "columns to delete",
      "ar": "أعمدة تحذف"
     },
     {
      "fa": "نام ستون خروجی",
      "en": "the output column name",
      "ar": "اسم عمود الناتج"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "crosstab چه جدولی می‌سازد؟",
     "en": "What kind of table does crosstab build?",
     "ar": "أي جدول تبنيه crosstab؟"
    },
    "options": [
     {
      "fa": "جدول فراوانی دو دسته",
      "en": "a two-category frequency table",
      "ar": "جدول تكرار لفئتين"
     },
     {
      "fa": "جدول میانگین‌ها",
      "en": "a table of means",
      "ar": "جدول المتوسطات"
     },
     {
      "fa": "جدول زمانی",
      "en": "a time table",
      "ar": "جدول زمني"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "pd.melt(wide) بدون reset_index",
    "why": {
     "fa": "اگر اندیس جدول عریض برچسب‌دار است، melt اندیس را نمی‌بیند؛ اول reset_index کن تا به ستون تبدیل شود.",
     "en": "If the wide table has a labeled index, melt does not see it; reset_index first so it becomes a column.",
     "ar": "إذا كان للجدول العريض فهرس بملصقات فلن تراه melt؛ أعد الضبط أولاً ليصبح عموداً."
    }
   }
  ]
 },
 {
  "id": "pandas-24-concat",
  "library": "pandas",
  "level": "beginner",
  "order": 24,
  "minutes": 12,
  "tags": [
   "concat",
   "combine"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/reference/api/pandas.concat.html",
  "title": {
   "fa": "concat: چسباندن جدول‌ها",
   "en": "concat: Gluing Tables",
   "ar": "concat: لصق الجداول"
  },
  "goal": {
   "fa": "در پایان این درس چند جدول را زیر هم (axis=0) و کنار هم (axis=1) می‌چسبانی، ignore_index را به‌جا به کار می‌بری و ستون‌های ناهماهنگ را مدیریت می‌کنی.",
   "en": "By the end of this lesson you glue tables below each other (axis=0) and side by side (axis=1), use ignore_index at the right moment and manage mismatched columns.",
   "ar": "بنهاية هذا الدرس تلصق جداول تحت بعضها (axis=0) وجانباً لجانب (axis=1)، وتستخدم ignore_index في مكانها، وتدير الأعمدة غير المتطابقة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "ماه ژانویه و ماه فوریه دو فایل فروش جدا هستند؛ concat آن‌ها را به یک جدول تبدیل می‌کند. axis=0 یعنی ردیف‌ها پشت هم (جدول بلندتر) و axis=1 یعنی ستون‌ها کنار هم (جدول پهن‌تر). آرایه‌ها را همیشه داخل یک لیست بده: pd.concat([d1, d2]).",
     "en": "January and February are two separate sales files; concat turns them into one table. axis=0 puts rows after each other (taller table) and axis=1 puts columns side by side (wider). Always pass the frames inside one list: pd.concat([d1, d2]).",
     "ar": "يناير وفبراير ملفا مبيعات منفصلان؛ concat تحولهما إلى جدول واحد. axis=0 تضع الصفوف تباعاً (أطول) و axis=1 تضع الأعمدة جانباً لجانب (أعرض). مرر الجداول دائماً في قائمة واحدة: pd.concat([d1, d2])."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "دو نکتهٔ حرفه‌ای: اول ignore_index=True تا شماره‌های تکراری ۰،۱،۲،۰،۱،۲ نشود؛ دوم اگر ستون‌های دو جدول یکی نباشند، pandas ستون‌های گمشده را NaN می‌کند — گاهی خواسته‌ی تو است، گاهی نه؛ join='inner' فقط ستون‌های مشترک را نگه می‌دارد.",
     "en": "Two pro notes: first ignore_index=True so numbers do not repeat 0,1,2,0,1,2; second, if the two tables' columns differ, pandas fills missing ones with NaN — sometimes wanted, sometimes not; join='inner' keeps only shared columns.",
     "ar": "ملاحظتان محترفتان: أولاً ignore_index=True حتى لا تتكرر الأرقام 0،1،2،0،1،2؛ ثانياً إذا اختلفت أعمدة الجدولين فتملأ pandas الناقص بـ NaN — أحياناً مرغوب وأحياناً لا؛ و join='inner' تحفظ الأعمدة المشتركة فقط."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nd1 = pd.DataFrame({'x': [1, 2]})\nd2 = pd.DataFrame({'x': [3, 4]})\nprint(pd.concat([d1, d2], ignore_index=True)['x'].tolist())\nprint(pd.concat([d1, d2], axis=1).shape)",
    "out": "[1, 2, 3, 4]\n(2, 2)"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برای چسباندن هوشمند با کلید (مثل join) به درس merge برو؛ concat فقط می‌چسباند و کلیدها را نمی‌سنجد.",
     "en": "Tip: for smart gluing by a key (like a join) go to the merge lesson; concat only stacks and does not check keys.",
     "ar": "نصيحة: للصق الذكي بمفتاح (مثل join) راجع درس merge؛ concat ترصّ فقط ولا تفحص المفاتيح."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nd1 = pd.DataFrame({'x': [1], 'y': [2]})\nd2 = pd.DataFrame({'x': [3], 'z': [4]})\nc = pd.concat([d1, d2], ignore_index=True)\nprint(sorted(c.columns))\nprint(c['z'].isna().sum())",
    "out": "['x', 'y', 'z']\n1"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "سه ماه فروش را با ignore_index=True زیر هم بچسبان و مجموع فروش و تعداد ردیف‌ها را چاپ کن.",
    "en": "Glue three monthly sales tables with ignore_index=True and print the total sales and the row count.",
    "ar": "الصق ثلاثة جداول مبيعات شهرية بـ ignore_index=True واطبع مجموع المبيعات وعدد الصفوف."
   },
   "starter": "import pandas as pd\njan = pd.DataFrame({'sales': [100, 150]})\nfeb = pd.DataFrame({'sales': [120]})\nmar = pd.DataFrame({'sales': [80, 60, 40]})\n# concat vertically with ignore_index, print sum and len\n",
   "hint": {
    "fa": "c = pd.concat([jan, feb, mar], ignore_index=True) بعد print(c['sales'].sum()) و print(len(c)).",
    "en": "c = pd.concat([jan, feb, mar], ignore_index=True) then print(c['sales'].sum()) and print(len(c)).",
    "ar": "c = pd.concat([jan, feb, mar], ignore_index=True) ثم print(c['sales'].sum()) و print(len(c))."
   },
   "solution": "import pandas as pd\njan = pd.DataFrame({'sales': [100, 150]})\nfeb = pd.DataFrame({'sales': [120]})\nmar = pd.DataFrame({'sales': [80, 60, 40]})\nc = pd.concat([jan, feb, mar], ignore_index=True)\nprint(c['sales'].sum())\nprint(len(c))",
   "expected": "550\n6"
  },
  "quiz": [
   {
    "q": {
     "fa": "axis=1 در concat چه می‌کند؟",
     "en": "What does axis=1 do in concat?",
     "ar": "ماذا تفعل axis=1 في concat؟"
    },
    "options": [
     {
      "fa": "جدول‌ها را کنار هم می‌گذارد",
      "en": "puts tables side by side",
      "ar": "تضع الجداول جانباً لجانب"
     },
     {
      "fa": "زیر هم",
      "en": "stacks below",
      "ar": "ترصّ تحت بعضها"
     },
     {
      "fa": "با کلید می‌چسباند",
      "en": "joins by key",
      "ar": "تلصق بمفتاح"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اگر ستون‌ها یکی نباشند چه می‌شود؟",
     "en": "What happens if columns differ?",
     "ar": "ماذا يحدث إذا اختلفت الأعمدة؟"
    },
    "options": [
     {
      "fa": "ستون‌های گم‌شده NaN می‌شوند",
      "en": "missing columns get NaN",
      "ar": "الأعمدة الناقصة تملأ بـ NaN"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "it raises an error",
      "ar": "ترفع خطأ"
     },
     {
      "fa": "خودکار ستون‌ها را یکی می‌کند",
      "en": "it auto-merges columns",
      "ar": "تدمج الأعمدة تلقائياً"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "join='inner' چه می‌کند؟",
     "en": "What does join='inner' do?",
     "ar": "ماذا تفعل join='inner'؟"
    },
    "options": [
     {
      "fa": "فقط ستون‌های مشترک را نگه می‌دارد",
      "en": "keeps only shared columns",
      "ar": "تحفظ الأعمدة المشتركة فقط"
     },
     {
      "fa": "همهٔ ستون‌ها را نگه می‌دارد",
      "en": "keeps all columns",
      "ar": "تحفظ كل الأعمدة"
     },
     {
      "fa": "ردیف‌ها را فیلتر می‌کند",
      "en": "filters rows",
      "ar": "تصفي الصفوف"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "pd.concat(d1, d2)",
    "why": {
     "fa": "پارامتر اول باید لیست باشد؛ دو DataFrame جدا TypeError می‌دهد: pd.concat([d1, d2]).",
     "en": "The first parameter must be a list; two separate DataFrames raise TypeError: pd.concat([d1, d2]).",
     "ar": "الوسيط الأول يجب أن يكون قائمة؛ جدولان منفصلان يرفعان TypeError: pd.concat([d1, d2])."
    }
   }
  ]
 },
 {
  "id": "pandas-25-datetime",
  "library": "pandas",
  "level": "beginner",
  "order": 25,
  "minutes": 12,
  "tags": [
   "datetime",
   "to_datetime"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/user_guide/timeseries.html",
  "title": {
   "fa": "تاریخ و زمان در pandas",
   "en": "Dates and Times in pandas",
   "ar": "التواريخ والأوقات في pandas"
  },
  "goal": {
   "fa": "در پایان این درس متن تاریخ را با to_datetime به datetime64 تبدیل می‌کنی، با dt ماه/روز‌هفته را می‌کشی و اختلاف دو تاریخ را به روز حساب می‌کنی.",
   "en": "By the end of this lesson you convert date text with to_datetime to datetime64, extract month/weekday via dt and compute the gap between two dates in days.",
   "ar": "بنهاية هذا الدرس تحوّل نص التاريخ بـ to_datetime إلى datetime64، وتستخرج الشهر/يوم الأسبوع عبر dt، وتحسب الفرق بين تاريخين بالأيام."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "تاریخ در فایل‌های خام فقط متن است ('2024-01-15')؛ pandas نمی‌داند ماه است یا متن بی‌معنا. pd.to_datetime آن را به نوع واقعی زمان (datetime64) تبدیل می‌کند. بعد از این تبدیل، dt باز می‌شود: dt.month ماه، dt.day_name نام روز هفته، dt.year سال.",
     "en": "In raw files a date is just text ('2024-01-15'); pandas cannot tell it is a month. pd.to_datetime converts it to the real time type (datetime64). After that the dt accessor opens: dt.month for month, dt.day_name for weekday name, dt.year for year.",
     "ar": "في الملفات الخام التاريخ مجرد نص ('2024-01-15')؛ ولا تعرف pandas أنه شهر. تحوّل pd.to_datetime إياه إلى نوع الزمن الحقيقي (datetime64). وبعد ذلك يفتح الملحق dt: dt.month للشهر، و dt.day_name لاسم يوم الأسبوع، و dt.year للسنة."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "جمع و تفریق تاریخ‌ها timedelta می‌دهد: (df['d'].max() - df['d'].min()).days یعنی کل طول دوره به روز. برای تاریخ جاری pd.Timestamp('today') داری. در دادهٔ ایرانی هم to_datetime با پارامتر format خوب کار می‌کند تا ترتیب روز/ماه قاطی نشود.",
     "en": "Adding/subtracting dates gives a timedelta: (df['d'].max() - df['d'].min()).days is the whole span in days. For today you have pd.Timestamp('today'). For ambiguous formats pass the format parameter to to_datetime so day/month order never mixes up.",
     "ar": "جمع وطرح التواريخ يعطي timedelta: (df['d'].max() - df['d'].min()).days هي كامل المدة بالأيام. وللحصول على اليوم لديك pd.Timestamp('today'). وللصيغ الملتبشة مرر معامل format إلى to_datetime حتى لا يختلط ترتيب اليوم/الشهر."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'d': pd.to_datetime(['2024-01-15', '2024-03-01'])})\nprint(df['d'].dt.month.tolist())\nprint(df['d'].dt.day_name().tolist())\nprint((df['d'].max() - df['d'].min()).days)",
    "out": "[1, 3]\n['Monday', 'Friday']\n46"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: اگر تبدیل شکست بخورد، errors='coerce' بده تا تاریخ‌های بد NaN شوند و بعداً فیلترشان کنی؛ بدون آن ValueError می‌گیری.",
     "en": "Tip: if conversion fails, pass errors='coerce' so bad dates become NaN and you can filter them later; without it you get ValueError.",
     "ar": "نصيحة: إذا فشل التحويل مرر errors='coerce' فتصبح التواريخ السيئة NaN وتصفّيها لاحقاً؛ وإلا حصلت على ValueError."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'d': ['15/01/2024', '01/03/2024']})\nparsed = pd.to_datetime(df['d'], format='%d/%m/%Y')\nprint(parsed.dt.day.tolist())\nprint(parsed.dt.strftime('%Y-%m').tolist())",
    "out": "[15, 1]\n['2024-01', '2024-03']"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "دو تاریخ '2024-06-01' و '2024-06-10' را تبدیل کن، نام روز هفتهٔ دومی را چاپ کن و فاصله‌شان را به روز بگو.",
    "en": "Convert '2024-06-01' and '2024-06-10', print the second date's weekday name and their gap in days.",
    "ar": "حوّل '2024-06-01' و '2024-06-10'، واطبع اسم يوم الأسبوع للتاريخ الثاني والفارق بينهما بالأيام."
   },
   "starter": "import pandas as pd\nd = pd.to_datetime(['2024-06-01', '2024-06-10'])\n# 1) print weekday name of second\n# 2) print gap in days\n",
   "hint": {
    "fa": "s = pd.Series(d) بعد s.dt.day_name() و (s.max() - s.min()).days.",
    "en": "s = pd.Series(d) then s.dt.day_name() and (s.max() - s.min()).days.",
    "ar": "s = pd.Series(d) ثم s.dt.day_name() و (s.max() - s.min()).days."
   },
   "solution": "import pandas as pd\nd = pd.to_datetime(['2024-06-01', '2024-06-10'])\ns = pd.Series(d)\nprint(s.dt.day_name().tolist()[1])\nprint((s.max() - s.min()).days)",
   "expected": "Monday\n9"
  },
  "quiz": [
   {
    "q": {
     "fa": "pd.to_datetime چه می‌کند؟",
     "en": "What does pd.to_datetime do?",
     "ar": "ماذا تفعل pd.to_datetime؟"
    },
    "options": [
     {
      "fa": "متن تاریخ را به نوع واقعی زمان تبدیل می‌کند",
      "en": "converts date text to the real time type",
      "ar": "تحوّل نص التاريخ إلى نوع الزمن الحقيقي"
     },
     {
      "fa": "تاریخ را حذف می‌کند",
      "en": "deletes the date",
      "ar": "تحذف التاريخ"
     },
     {
      "fa": "تاریخ را مرتب می‌کند",
      "en": "sorts the date",
      "ar": "ترتب التاريخ"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "dt.day_name چه می‌دهد؟",
     "en": "What does dt.day_name give?",
     "ar": "ماذا تعطي dt.day_name؟"
    },
    "options": [
     {
      "fa": "نام روز هفته",
      "en": "the weekday name",
      "ar": "اسم يوم الأسبوع"
     },
     {
      "fa": "شمارهٔ روز ماه",
      "en": "the day-of-month number",
      "ar": "رقم اليوم في الشهر"
     },
     {
      "fa": "ساعت",
      "en": "the hour",
      "ar": "الساعة"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اختلاف دو تاریخ چه چیزی می‌دهد؟",
     "en": "What does subtracting two dates give?",
     "ar": "ماذا يعطي طرح تاريخين؟"
    },
    "options": [
     {
      "fa": "timedelta",
      "en": "timedelta",
      "ar": "timedelta"
     },
     {
      "fa": "رشته",
      "en": "a string",
      "ar": "سلسلة"
     },
     {
      "fa": "datetime",
      "en": "datetime",
      "ar": "datetime"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "pd.to_datetime(['03/04/2024']) بدون format",
    "why": {
     "fa": "۳ آوریل یا ۴ مارس؟ pandas حدس می‌زند و ممکن است غلط بزند؛ format='%d/%m/%Y' بده تا قطعی شود.",
     "en": "April 3rd or March 4th? pandas guesses and may guess wrong; pass format='%d/%m/%Y' to be certain.",
     "ar": "3 أبريل أم 4 مارس؟ تخمّن pandas وقد تخطئ؛ مرر format='%d/%m/%Y' للحسم."
    }
   }
  ]
 },
 {
  "id": "pandas-26-timeseries",
  "library": "pandas",
  "level": "beginner",
  "order": 26,
  "minutes": 12,
  "tags": [
   "timeseries",
   "resample",
   "rolling"
  ],
  "points": 10,
  "animation": "resample-rolling",
  "docs": "https://pandas.pydata.org/docs/user_guide/timeseries.html",
  "title": {
   "fa": "سری زمانی: resample و rolling",
   "en": "Time Series: resample and rolling",
   "ar": "السلاسل الزمنية: resample و rolling"
  },
  "goal": {
   "fa": "در پایان این درس با date_range یک تقویم می‌سازی، با resample دادهٔ روزانه را هفتگی جمع می‌کنی و میانگین متحرک با rolling می‌گیری.",
   "en": "By the end of this lesson you build a calendar with date_range, aggregate daily data to weekly with resample and take a moving average with rolling.",
   "ar": "بنهاية هذا الدرس تبني تقويم بـ date_range، وتجمع البيانات اليومية إلى أسبوعية بـ resample، وتأخذ المتوسط المتحرك بـ rolling."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "سری زمانی یعنی داده‌ای که اندیسش تاریخ است. pd.date_range('2024-01-01', periods=6, freq='D') شش روز پشت‌سرهم می‌سازد؛ به‌جای D می‌توانی W هفتگی، M ماهانه و h ساعتی بخواهی. وقتی اندیس تاریخ شد، همهٔ ابزار زمانی باز می‌شوند.",
     "en": "A time series is data whose index is a date. pd.date_range('2024-01-01', periods=6, freq='D') builds six consecutive days; swap D for W (weekly), M (monthly) or h (hourly). Once the index is a date, every time tool opens up.",
     "ar": "السلسلة الزمنية بيانات فهرسها تاريخ. تبني pd.date_range('2024-01-01', periods=6, freq='D') ستة أيام متتالية؛ بدّل D بـ W أسبوعي أو M شهري أو h ساعي. وبمجرد أن يصبح الفهرس تاريخاً تنفتح كل أدوات الزمن."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "دو ابرقدرت زمان: resample('2D') دادهٔ ریز را در بازه‌های بزرگ‌تر خلاصه می‌کند (جمع/میانگین هر دو روز) — شاید با sum/mean تمام شود. rolling(2).mean() پنجرهٔ لغزان است: میانگین دو نقطهٔ آخر در هر قدم؛ برای حذف نویز از نمودارها بی‌رقیب است.",
     "en": "Two time superpowers: resample('2D') summarizes fine data into bigger buckets (sum/mean every two days). rolling(2).mean() is a sliding window: the mean of the last two points at every step; unbeatable for de-noising charts.",
     "ar": "قوتان زمنيتان: تلخص resample('2D') البيانات الدقيقة في دلاء أكبر (مجموع/متوسط كل يومين). و rolling(2).mean() نافذة منزلقة: متوسط آخر نقطتين في كل خطوة؛ لا تُغلب لإزالة الضوضاء من الرسوم."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nidx = pd.date_range('2024-01-01', periods=6, freq='D')\nts = pd.Series([1, 2, 3, 4, 5, 6], index=idx)\nprint(ts.resample('2D').sum().tolist())\nprint(ts.rolling(2).mean().round(1).tolist())",
    "out": "[3, 7, 11]\n[nan, 1.5, 2.5, 3.5, 4.5, 5.5]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: اولین مقدار rolling NaN است چون هنوز پنجره پر نشده؛ با min_periods=1 می‌توانی از روز اول مقدار بگیری.",
     "en": "Tip: rolling's first value is NaN because the window is not full yet; with min_periods=1 you get values from day one.",
     "ar": "نصيحة: أول قيمة في rolling هي NaN لأن النافذة لم تمتلئ؛ مع min_periods=1 تحصل على قيم من اليوم الأول."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nidx = pd.date_range('2024-01-01', periods=4, freq='D')\nts = pd.Series([10, 20, 30, 40], index=idx)\nprint(ts.rolling(2).mean().round(1).tolist())\nprint(ts.resample('4D').max().tolist())",
    "out": "[nan, 15.0, 25.0, 35.0]\n[40]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای فروش هفت روزه، میانگین پنجرهٔ ۳ روزه را با rolling بگیر و بیشترین مقدار آن را (dropna) چاپ کن؛ بعد مجموع هفته با resample('7D') را چاپ کن.",
    "en": "For seven days of sales, take a 3-day rolling mean and print its max after dropping NaN; then print the week's total via resample('7D').",
    "ar": "لمبيعات سبعة أيام، خذ متوسطاً متحركاً لثلاثة أيام واطبع أقصاه بعد إسقاط NaN؛ ثم اطبع مجموع الأسبوع عبر resample('7D')."
   },
   "starter": "import pandas as pd\nw = pd.Series([12, 15, 11, 18, 22, 20, 17], index=pd.date_range('2024-06-03', periods=7, freq='D'))\n# 1) rolling(3).mean() -> max after dropna\n# 2) resample('7D').sum()\n",
   "hint": {
    "fa": "r = w.rolling(3).mean().dropna() بعد print(r.max()) و print(w.resample('7D').sum().iloc[0]).",
    "en": "r = w.rolling(3).mean().dropna() then print(r.max()) and print(w.resample('7D').sum().iloc[0]).",
    "ar": "r = w.rolling(3).mean().dropna() ثم print(r.max()) و print(w.resample('7D').sum().iloc[0])."
   },
   "solution": "import pandas as pd\nw = pd.Series([12, 15, 11, 18, 22, 20, 17], index=pd.date_range('2024-06-03', periods=7, freq='D'))\nr = w.rolling(3).mean().dropna()\nprint(r.max())\nprint(w.resample('7D').sum().iloc[0])",
   "expected": "20.0\n115"
  },
  "quiz": [
   {
    "q": {
     "fa": "resample چه کاری می‌کند؟",
     "en": "What does resample do?",
     "ar": "ماذا تفعل resample؟"
    },
    "options": [
     {
      "fa": "داده را در بازه‌های زمانی خلاصه می‌کند",
      "en": "summarizes data into time buckets",
      "ar": "تلخص البيانات في دلاء زمنية"
     },
     {
      "fa": "ستون اضافه می‌کند",
      "en": "adds a column",
      "ar": "تضيف عموداً"
     },
     {
      "fa": "اندیس را حذف می‌کند",
      "en": "drops the index",
      "ar": "تحذف الفهرس"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اولین مقدار rolling(2) چیست؟",
     "en": "What is rolling(2)'s first value?",
     "ar": "ما أول قيمة في rolling(2)؟"
    },
    "options": [
     {
      "fa": "NaN چون پنجره پر نیست",
      "en": "NaN because the window is not full",
      "ar": "NaN لأن النافذة غير ممتلئة"
     },
     {
      "fa": "همان مقدار اول",
      "en": "the first raw value",
      "ar": "القيمة الأولى الخام"
     },
     {
      "fa": "صفر",
      "en": "zero",
      "ar": "صفر"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "freq='W' چه معنایی دارد؟",
     "en": "What does freq='W' mean?",
     "ar": "ماذا تعني freq='W'؟"
    },
    "options": [
     {
      "fa": "هفتگی",
      "en": "weekly",
      "ar": "أسبوعي"
     },
     {
      "fa": "روزانه",
      "en": "daily",
      "ar": "يومي"
     },
     {
      "fa": "سالانه",
      "en": "yearly",
      "ar": "سنوي"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "ts.resample('2D') روی اندیس غیرتاریخی",
    "why": {
     "fa": "resample فقط با اندیس DatetimeIndex کار می‌کند؛ اول set_index با ستون تاریخ یا to_datetime کن.",
     "en": "resample works only with a DatetimeIndex; first set_index on the date column or to_datetime it.",
     "ar": "تعمل resample مع DatetimeIndex فقط؛ اضبط الفهرس على عمود التاريخ أولاً أو حوّله بـ to_datetime."
    }
   }
  ]
 },
 {
  "id": "pandas-27-window-rank",
  "library": "pandas",
  "level": "beginner",
  "order": 27,
  "minutes": 12,
  "tags": [
   "rank",
   "rolling",
   "pct_change"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/reference/api/pandas.Series.rank.html",
  "title": {
   "fa": "رتبه‌بندی و پنجره‌ها",
   "en": "Ranking and Windows",
   "ar": "الترتيب والنوافذ"
  },
  "goal": {
   "fa": "در پایان این درس با rank به هر عضو رتبه می‌دهی، با rolling بیشینهٔ پنجره را می‌گیری و درصد تغییر با pct_change را می‌خوانی.",
   "en": "By the end of this lesson you rank members with rank, grab a window's max with rolling and read percent change with pct_change.",
   "ar": "بنهاية هذا الدرس ترتب الأعضاء بـ rank، وتأخذ أقصى النافذة بـ rolling، وتقرأ النسبة المئوية للتغير بـ pct_change."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "rank به هر مقدار می‌گوید «تو چندمی هستی؟» — با ascending=False می‌شوی رتبهٔ مسابقه (۱ = بهترین). وقتی دو مقدار برابرند، روش میانگین پیش‌فرض به هر دو رتبهٔ نیمه می‌دهد؛ با method='min' هر دو رتبهٔ یکسان می‌گیرند.",
     "en": "rank tells each value 'you are which place?' — with ascending=False it becomes a competition rank (1 = best). When two values tie, the default average method gives both a half rank; method='min' gives both the same rank.",
     "ar": "تخبر rank كل قيمة «أنت في أي مكان؟» — مع ascending=False تصبح ترتيب مسابقة (1 = الأفضل). عند التعادل تعطي طريقة المتوسط الافتراضية رتبة نصفية للطرفين؛ و method='min' تعطيهما نفس الرتبة."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "پنجره‌ها فقط میانگین نیستند: rolling(2).max() «بهترین در دو روز اخیر» را می‌دهد؛ pct_change() درصد رشد نسبت به قبلی — زبان بورس و فروش. سه‌تای آن‌ها گزارش‌های هفتگی را در چند خط می‌سازد.",
     "en": "Windows are not only means: rolling(2).max() gives 'best in the last two days'; pct_change() is percent growth vs the previous one — the language of stocks and sales. The trio builds weekly reports in a few lines.",
     "ar": "النوافذ ليست متوسطات فقط: rolling(2).max() تعطي «الأفضل في آخر يومين»؛ و pct_change() نسبة النمو مقارنة بالسابق — لغة الأسهم والمبيعات. الثلاثية تبني التقارير الأسبوعية في أسطر قليلة."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'name': ['ali', 'sara', 'omid'], 'score': [15, 20, 17]})\nprint(df['score'].rank(ascending=False).tolist())\nprint(df['score'].rolling(2).max().tolist())",
    "out": "[3.0, 1.0, 2.0]\n[nan, 20.0, 20.0]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: rank روی ستون متنی هم کار می‌کند (ترتیب الفبایی)؛ برای «چندمین فروشنده» از rank استفاده کن نه sort — چون rank جوابش را دونه‌دونه به ردیف‌ها می‌رساند.",
     "en": "Tip: rank also works on text columns (alphabetical order); for 'which salesperson is nth' use rank not sort — because rank delivers the answer to each row.",
     "ar": "نصيحة: تعمل rank على الأعمدة النصية أيضاً (ترتيب أبجدي)؛ لمعرفة «أي بائع في المكان كذا» استخدم rank لا sort — لأن rank توصل الجواب لكل صف."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ns = pd.Series([100, 120, 90])\nprint(s.pct_change().round(3).tolist())\nprint(s.rank(ascending=False).tolist())",
    "out": "[nan, 0.2, -0.25]\n[2.0, 1.0, 3.0]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای قیمت‌های [50, 55, 52] رتبهٔ نزولی هر قیمت را چاپ کن و بیشینهٔ پنجرهٔ ۲تایی را هم؛ بعد درصد تغییر هر گام را با round(3) بده.",
    "en": "For prices [50, 55, 52] print each price's descending rank plus the 2-window max; then the percent change of each step rounded to 3 decimals.",
    "ar": "للأسعار [50, 55, 52] اطبع رتبة كل سعر تنازلياً وأقصى النافذة الثنائية؛ ثم نسبة التغير لكل خطوة مقربة لثلاث منازل."
   },
   "starter": "import pandas as pd\ns = pd.Series([50, 55, 52])\n# 1) descending rank\n# 2) rolling(2).max()\n# 3) pct_change rounded\n",
   "hint": {
    "fa": "سه print با rank(ascending=False)، rolling(2).max() و pct_change().round(3).tolist().",
    "en": "Three prints with rank(ascending=False), rolling(2).max() and pct_change().round(3).tolist().",
    "ar": "ثلاثة مطبعات مع rank(ascending=False) و rolling(2).max() و pct_change().round(3).tolist()."
   },
   "solution": "import pandas as pd\ns = pd.Series([50, 55, 52])\nprint(s.rank(ascending=False).tolist())\nprint(s.rolling(2).max().tolist())\nprint(s.pct_change().round(3).tolist())",
   "expected": "[3.0, 1.0, 2.0]\n[nan, 55.0, 55.0]\n[nan, 0.1, -0.055]"
  },
  "quiz": [
   {
    "q": {
     "fa": "ascending=False در rank چه می‌کند؟",
     "en": "What does ascending=False do in rank?",
     "ar": "ماذا تفعل ascending=False في rank؟"
    },
    "options": [
     {
      "fa": "بزرگ‌ترین می‌شود رتبهٔ ۱",
      "en": "the biggest becomes rank 1",
      "ar": "الأكبر يصبح رتبة 1"
     },
     {
      "fa": "ترتیب را معکوس چاپ می‌کند",
      "en": "prints the order reversed",
      "ar": "تطبع الترتيب معكوساً"
     },
     {
      "fa": "جدول را مرتب می‌کند",
      "en": "sorts the table",
      "ar": "ترتب الجدول"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "pct_change چه چیزی حساب می‌کند؟",
     "en": "What does pct_change compute?",
     "ar": "ماذا تحسب pct_change؟"
    },
    "options": [
     {
      "fa": "درصد تغییر نسبت به عضو قبلی",
      "en": "percent change vs the previous member",
      "ar": "نسبة التغير مقارنة بالعضو السابق"
     },
     {
      "fa": "میانگین کل",
      "en": "the overall mean",
      "ar": "المتوسط الكلي"
     },
     {
      "fa": "رتبه",
      "en": "the rank",
      "ar": "الرتبة"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "rolling(2).max() چه می‌دهد؟",
     "en": "What does rolling(2).max() give?",
     "ar": "ماذا تعطي rolling(2).max()؟"
    },
    "options": [
     {
      "fa": "بیشینهٔ دو عضو آخر در هر گام",
      "en": "the max of the last two members at each step",
      "ar": "أقصى آخر عضوين في كل خطوة"
     },
     {
      "fa": "بیشینهٔ کل",
      "en": "the overall max",
      "ar": "الأقصى الكلي"
     },
     {
      "fa": "میانگین کل",
      "en": "the overall mean",
      "ar": "المتوسط الكلي"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "s.rank() == 1 برای پیدا کردن اول",
    "why": {
     "fa": "rank یک سری می‌دهد؛ مقایسهٔ سری با عدد درست است ولی برای گرفتن «اندیس اول» بهتر است idxmax بزنی.",
     "en": "rank returns a Series; comparing it to 1 works but to get 'the first member's index' prefer idxmax.",
     "ar": "تعيد rank سلسلة؛ مقارنتها بـ 1 تعمل لكن لإيجاد «فهرس الأول» يفضل idxmax."
    }
   }
  ]
 },
 {
  "id": "pandas-28-pandas-plot",
  "library": "pandas",
  "level": "beginner",
  "order": 28,
  "minutes": 12,
  "tags": [
   "plot",
   "visualization"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/user_guide/visualization.html",
  "title": {
   "fa": "نمودار یک‌خطی با pandas",
   "en": "One-Line Charts with pandas",
   "ar": "رسوم بسطر واحد مع pandas"
  },
  "goal": {
   "fa": "در پایان این درس با df.plot در یک خط نمودار می‌سازی، kindهای پرکاربرد را می‌شناسی و می‌فهمی پشت صحنه چه اتفاقی می‌افتد.",
   "en": "By the end of this lesson you build charts in one line with df.plot, know the popular kinds and understand what happens behind the scenes.",
   "ar": "بنهاية هذا الدرس تبني رسوم بسطر واحد بـ df.plot، وتعرف الأنواع الشائعة، وتفهم ما يحدث خلف الكواليس."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "df.plot() یک میان‌بُر فوق‌العاده است: خودش matplotlib را صدا می‌زند، ستون‌ها را می‌خواند و نمودار می‌سازد. kind وسیلهٔ انتخاب نوع است: 'line' خط، 'bar' ستونی، 'barh' ستونی افقی، 'hist' هیستوگرام، 'pie' دایره‌ای و 'scatter' پراکندگی.",
     "en": "df.plot() is a superb shortcut: it calls matplotlib itself, reads the columns and draws. The kind option picks the type: 'line', 'bar', 'barh' (horizontal bars), 'hist', 'pie' and 'scatter'.",
     "ar": "df.plot() اختصار رائع: تستدعي matplotlib بنفسها، تقرأ الأعمدة وترسم. وخيار kind يختار النوع: 'line' و 'bar' و 'barh' الأفقي و 'hist' و 'pie' و 'scatter'."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "خروجی df.plot یک Axes از matplotlib است؛ پس هر چیز درس‌های matplotlib این‌جا هم کار می‌کند: ax.set_title، ax.set_xlabel و … در Pyodide هم نمودار زیر کد نمایش داده می‌شود — بدون ذخیرهٔ فایل.",
     "en": "df.plot returns a matplotlib Axes; so everything from the matplotlib lessons works here too: ax.set_title, ax.set_xlabel and more. In Pyodide the chart renders right under the code — no file saving needed.",
     "ar": "تعيد df.plot محور Axes من matplotlib؛ فكل ما في دروس matplotlib يعمل هنا أيضاً: ax.set_title و ax.set_xlabel وغيرها. وفي Pyodide يظهر الرسم تحت الكود مباشرة — دون حفظ ملف."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'y': [1, 4, 9]})\nax = df.plot(kind='line')\nprint(type(ax).__name__)\nprint(len(ax.lines))",
    "out": "Axes\n1"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برای چند ستون، plot همه را روی یک Axes می‌گذارد و جدول (legend) خودکار می‌سازد؛ برای جدا کردن، هر ستون را جدا plot کن یا subplots=True بده.",
     "en": "Tip: for several columns plot puts them all on one Axes and builds the legend automatically; to separate them, plot each column alone or pass subplots=True.",
     "ar": "نصيحة: لعدة أعمدة تضعها plot كلها على محور واحد وتبني مفتاح الرسم تلقائياً؛ لفصلها ارسم كل عمود وحده أو مرر subplots=True."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'a': [1, 2], 'b': [3, 1]})\nax = df.plot(kind='bar')\nprint(len(ax.patches))\nax.set_title('sales')\nprint(ax.get_title())",
    "out": "4\nsales"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای سری فروش [5, 10, 7] نمودار میله‌ای بساز، تعداد میله‌ها را چاپ کن و عنوان 'week' بگذار و چاپ کن.",
    "en": "For the sales series [5, 10, 7] build a bar chart, print the bar count, set the title 'week' and print it.",
    "ar": "لسلسلة مبيعات [5, 10, 7] ابني رسماً عمودياً، اطبع عدد الأعمدة، وضع العنوان 'week' واطبعه."
   },
   "starter": "import pandas as pd\ns = pd.Series([5, 10, 7])\n# bar plot, print len(ax.patches), set title and print it\n",
   "hint": {
    "fa": "ax = s.plot(kind='bar') بعد print(len(ax.patches)) و ax.set_title('week') و print(ax.get_title()).",
    "en": "ax = s.plot(kind='bar') then print(len(ax.patches)) and ax.set_title('week') and print(ax.get_title()).",
    "ar": "ax = s.plot(kind='bar') ثم print(len(ax.patches)) و ax.set_title('week') و print(ax.get_title())."
   },
   "solution": "import pandas as pd\ns = pd.Series([5, 10, 7])\nax = s.plot(kind='bar')\nprint(len(ax.patches))\nax.set_title('week')\nprint(ax.get_title())",
   "expected": "3\nweek"
  },
  "quiz": [
   {
    "q": {
     "fa": "df.plot در پس‌زمینه از چه استفاده می‌کند؟",
     "en": "What does df.plot use under the hood?",
     "ar": "ماذا تستخدم df.plot خلف الكواليس؟"
    },
    "options": [
     {
      "fa": "matplotlib",
      "en": "matplotlib",
      "ar": "matplotlib"
     },
     {
      "fa": "NumPy",
      "en": "NumPy",
      "ar": "NumPy"
     },
     {
      "fa": "sqlite",
      "en": "sqlite",
      "ar": "sqlite"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "kind='barh' چه نموداری است؟",
     "en": "What kind is kind='barh'?",
     "ar": "أي نوع هو kind='barh'؟"
    },
    "options": [
     {
      "fa": "میله‌ای افقی",
      "en": "horizontal bars",
      "ar": "أعمدة أفقية"
     },
     {
      "fa": "خطی",
      "en": "a line",
      "ar": "خط"
     },
     {
      "fa": "دایره‌ای",
      "en": "a pie",
      "ar": "دائري"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی df.plot چه نوعی است؟",
     "en": "What type does df.plot return?",
     "ar": "أي نوع تعيده df.plot؟"
    },
    "options": [
     {
      "fa": "Axes",
      "en": "Axes",
      "ar": "Axes"
     },
     {
      "fa": "DataFrame",
      "en": "DataFrame",
      "ar": "DataFrame"
     },
     {
      "fa": "None",
      "en": "None",
      "ar": "None"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "df.plot() با ستون متنی روی محور y",
    "why": {
     "fa": "محور عمودی باید عدد باشد؛ ValueError می‌گیری. متن را برای برچسب (label) نگه دار، نه دادهٔ رسم.",
     "en": "The vertical axis must be numeric; you get ValueError. Keep text for labels, not plotted data.",
     "ar": "المحور العمودي يجب أن يكون رقماً؛ تحصل على ValueError. اجعل النص للملصقات لا للرسم."
    }
   }
  ]
 },
 {
  "id": "pandas-29-options",
  "library": "pandas",
  "level": "beginner",
  "order": 29,
  "minutes": 10,
  "tags": [
   "options",
   "display"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/user_guide/options.html",
  "title": {
   "fa": "تنظیمات نمایش pandas",
   "en": "pandas Display Options",
   "ar": "خيارات العرض في pandas"
  },
  "goal": {
   "fa": "در پایان این درس چند تنظیم نمایش را عوض می‌کنی: تعداد سطرها/ستون‌های نمایشی، ارقام اعشار و عرض جدول — و می‌دانی این تنظیم‌ها فقط ظاهری‌اند.",
   "en": "By the end of this lesson you tweak a few display settings: visible rows/columns, decimal places and table width — and know they are cosmetic only.",
   "ar": "بنهاية هذا الدرس تعدل بعض خيارات العرض: عدد الصفوف/الأعمدة الظاهرة، المنازل العشرية وعرض الجدول — وتعرف أنها تجميلية فقط."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی جدول بزرگ می‌شود pandas وسطش «...» می‌گذارد. این حذف، ذهنیت توست نه داده: pd.set_option('display.max_rows', 10) نمایش را محدود می‌کند اما len(df) همه را می‌شمارد. با pd.get_option می‌توانی مقدار فعلی را بخوانی.",
     "en": "When a table grows pandas puts '...' in the middle. That hiding is a display choice, not data: pd.set_option('display.max_rows', 10) limits the VIEW while len(df) still counts everything. Read the current value with pd.get_option.",
     "ar": "عندما يكبر الجدول تضع pandas «...» في وسطه. هذا الإخفاء خيار عرض وليس بيانات: تقيّد pd.set_option('display.max_rows', 10) الرؤية بينما تعد len(df) كل شيء. واقرأ القيمة الحالية بـ pd.get_option."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "دو تنظیم پرکاربرد دیگر: display.float_format برای تعداد ارقام اعشار (مثل '{:.2f}'.format) و display.width برای جدول‌های پهن. یادت باشد این‌ها فقط نمایش‌اند؛ اگر می‌خواهی واقعاً گرد شود از .round() استفاده کن.",
     "en": "Two more handy settings: display.float_format for decimal places (like '{:.2f}'.format) and display.width for wide tables. Remember they are display-only; for a true rounded value use .round().",
     "ar": "خياران مفيدان آخر: display.float_format لعدد المنازل العشرية (مثل '{:.2f}'.format) و display.width للجداول العريضة. تذكر أنها للعرض فقط؛ للاقتراب الحقيقي استخدم .round()."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nprint(pd.get_option('display.max_columns'))\npd.set_option('display.max_rows', 4)\nprint(pd.get_option('display.max_rows'))\npd.reset_option('display.max_rows')\nprint(pd.get_option('display.max_rows'))",
    "out": "0\n4\n60"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: reset_option مقدار پیش‌فرض را برمی‌گرداند؛ چون پیش‌فرض‌ها بین نسخه‌ها ممکن است فرق کنند، در کد آموزشی بهتر است مستقیم set کنی.",
     "en": "Tip: reset_option restores the default; defaults can change between versions, so in teaching code prefer setting values explicitly.",
     "ar": "نصيحة: تعيد reset_option الافتراض؛ وقد تختلف الافتراضات بين الإصدارات، فعيّن القيم صراحةً في الكود التعليمي."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'x': [1.23456]})\npd.set_option('display.float_format', '{:.2f}'.format)\nprint(df['x'].iloc[0].round(2))\nprint(str(df.iloc[0, 0]))",
    "out": "1.23\n1.23456"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "display.max_rows را روی ۲ بگذار، مقدارش را چاپ کن و بعد با reset_option به حالت اول برگردان و دوباره چاپ کن.",
    "en": "Set display.max_rows to 2, print it, then reset_option and print again.",
    "ar": "اضبط display.max_rows على 2، اطبعها، ثم reset_option واطبعها مجدداً."
   },
   "starter": "import pandas as pd\n# set max_rows to 2, print, reset, print again\n",
   "hint": {
    "fa": "pd.set_option('display.max_rows', 2) بعد print(pd.get_option('display.max_rows')) و pd.reset_option('display.max_rows') و دوباره print.",
    "en": "pd.set_option('display.max_rows', 2) then print(pd.get_option('display.max_rows')) and pd.reset_option('display.max_rows') and print again.",
    "ar": "pd.set_option('display.max_rows', 2) ثم print(pd.get_option('display.max_rows')) و pd.reset_option('display.max_rows') ثم print مجدداً."
   },
   "solution": "import pandas as pd\npd.set_option('display.max_rows', 2)\nprint(pd.get_option('display.max_rows'))\npd.reset_option('display.max_rows')\nprint(pd.get_option('display.max_rows'))",
   "expected": "2\n60"
  },
  "quiz": [
   {
    "q": {
     "fa": "تنظیم‌های display روی داده اثر واقعی دارند؟",
     "en": "Do display options really change data?",
     "ar": "هل تغير خيارات العرض البيانات فعلاً؟"
    },
    "options": [
     {
      "fa": "نه؛ فقط نحوهٔ نمایش است",
      "en": "no; they only change the view",
      "ar": "لا؛ تغير العرض فقط"
     },
     {
      "fa": "بله، مقادیر را گرد می‌کنند",
      "en": "yes, they round values",
      "ar": "نعم، تقرب القيم"
     },
     {
      "fa": "فقط برای CSV",
      "en": "only for CSV",
      "ar": "لـ CSV فقط"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام مقدار فعلی را می‌خواند؟",
     "en": "Which one reads the current value?",
     "ar": "أي واحدة تقرأ القيمة الحالية؟"
    },
    "options": [
     {
      "fa": "pd.get_option",
      "en": "pd.get_option",
      "ar": "pd.get_option"
     },
     {
      "fa": "pd.set_option",
      "en": "pd.set_option",
      "ar": "pd.set_option"
     },
     {
      "fa": "pd.reset_option",
      "en": "pd.reset_option",
      "ar": "pd.reset_option"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "برای گرد کردن واقعی از چه استفاده می‌کنیم؟",
     "en": "What do we use for true rounding?",
     "ar": "ماذا نستخدم للتقريب الحقيقي؟"
    },
    "options": [
     {
      "fa": ".round()",
      "en": ".round()",
      "ar": ".round()"
     },
     {
      "fa": "set_option",
      "en": "set_option",
      "ar": "set_option"
     },
     {
      "fa": "reset_option",
      "en": "reset_option",
      "ar": "reset_option"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "pd.set_option('display.max_rows', 'many')",
    "why": {
     "fa": "مقدار باید عدد صحیح یا None باشد؛ رشته ValueError می‌دهد.",
     "en": "The value must be an integer or None; a string raises ValueError.",
     "ar": "يجب أن تكون القيمة عدداً صحيحاً أو None؛ السلسلة ترفع ValueError."
    }
   }
  ]
 },
 {
  "id": "pandas-30-multiindex",
  "library": "pandas",
  "level": "advanced",
  "order": 4,
  "minutes": 15,
  "tags": [
   "multiindex",
   "xs",
   "advanced"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/user_guide/advanced.html",
  "title": {
   "fa": "MultiIndex: اندیس چندلایه",
   "en": "MultiIndex: Multi-Level Indexing",
   "ar": "MultiIndex: الفهرسة متعددة الطبقات"
  },
  "goal": {
   "fa": "در پایان این درس یک اندیس دولایه می‌سازی، با loc به لایهٔ اول و با xs به لایهٔ دوم می‌رسی و خروجی هر سطح را پیش‌بینی می‌کنی.",
   "en": "By the end of this lesson you build a two-level index, reach level one with loc and level two with xs, and predict each level's output.",
   "ar": "بنهاية هذا الدرس تبني فهرساً من مستويين، وتصل للمستوى الأول بـ loc وللمستوى الثاني بـ xs، وتتوقع ناتج كل مستوى."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی یک کلید کافی نیست — مثلاً «شهر + ماه» — MultiIndex دو لایهٔ اندیس می‌سازد. df.loc['tehran'] همهٔ ردیف‌های تهران را می‌دهد و df.xs(1, level=1) از لایهٔ دوم (مثلاً ماه ۱) در همهٔ شهرها می‌گیرد. نتیجهٔ groupby چند ستونی خودش MultiIndex می‌شود.",
     "en": "When one key is not enough — say 'city + month' — MultiIndex builds two index levels. df.loc['tehran'] gives all tehran rows and df.xs(1, level=1) takes level two (month 1) across all cities. The result of a multi-column groupby becomes a MultiIndex by itself.",
     "ar": "عندما لا يكفي مفتاح واحد — مثل «مدينة + شهر» — يبني MultiIndex طبقتين. تعطي df.loc['tehran'] كل صفو تهران، وتأخذ df.xs(1, level=1) الطبقة الثانية (الشهر 1) في كل المدن. وناتج groupby بعدة أعمدة يصبح MultiIndex تلقائياً."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "قانون مختصات: هر اندیس در loc لایه‌ای جلوتر می‌رود. برای گرفتن یک خانه: df.loc[('tehran', 1)] یا df.loc[('tehran', 1), 'pop']. اگر گیج شدی، reset_index() همه‌چیز را به جدول عادی برمی‌گرداند — راه فرار امن همیشه باز است.",
     "en": "The coordinate rule: each index in loc advances one level. For one cell: df.loc[('tehran', 1)] or df.loc[('tehran', 1), 'pop']. If confused, reset_index() returns everything to a plain table — the escape hatch is always open.",
     "ar": "قاعدة الإحداثيات: كل فهرس في loc يتقدم طبقة. لخلية واحدة: df.loc[('tehran', 1)] أو df.loc[('tehran', 1), 'pop']. وإذا ارتبكت فـ reset_index() تعيد كل شيء إلى جدول عادي — باب الهروب مفتوح دائماً."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nidx = pd.MultiIndex.from_tuples([('a', 1), ('a', 2), ('b', 1)])\ndf = pd.DataFrame({'v': [10, 20, 30]}, index=idx)\nprint(df.loc['a']['v'].tolist())\nprint(df.xs(1, level=1)['v'].tolist())",
    "out": "[10, 20]\n[10, 30]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برای مرتب‌سازی درست، MultiIndex را sort_index کن؛ جست‌وجوی روی اندیس مرتب‌شده هم سریع‌تر است هم بی‌هشدار.",
     "en": "Tip: sort_index your MultiIndex; lookups on a sorted index are faster and warning-free.",
     "ar": "نصيحة: رتب MultiIndex بـ sort_index؛ البحث على فهرس مرتب أسرع وبلا تحذيرات."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nidx = pd.MultiIndex.from_tuples([('a', 1), ('a', 2), ('b', 1)])\ndf = pd.DataFrame({'v': [10, 20, 30]}, index=idx)\nprint(df.loc[('a', 2), 'v'])\nprint(df.xs('b', level=0)['v'].tolist())",
    "out": "20\n[30]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با MultiIndex از ('sara', 'math') نمره ۱۸ را در یک DataFrame دو لایه‌ای بخوان و مجموع نمره‌های sara را با loc بگیر و چاپ کن.",
    "en": "With a two-level MultiIndex read the score 18 at ('sara', 'math') and sum all of sara's scores with loc; print both.",
    "ar": "بفهرس من مستويين اقرأ الدرجة 18 عند ('sara', 'math')، واجمع درجات sara كلها بـ loc؛ واطبع كليهما."
   },
   "starter": "import pandas as pd\nidx = pd.MultiIndex.from_tuples([('sara', 'math'), ('sara', 'art'), ('ali', 'math')])\ndf = pd.DataFrame({'score': [18, 15, 12]}, index=idx)\n# 1) print df.loc[('sara', 'math'), 'score']\n# 2) print sum of sara's scores\n",
   "hint": {
    "fa": "print(df.loc[('sara', 'math'), 'score']) و بعد print(df.loc['sara', 'score'].sum()).",
    "en": "print(df.loc[('sara', 'math'), 'score']) then print(df.loc['sara', 'score'].sum()).",
    "ar": "print(df.loc[('sara', 'math'), 'score']) ثم print(df.loc['sara', 'score'].sum())."
   },
   "solution": "import pandas as pd\nidx = pd.MultiIndex.from_tuples([('sara', 'math'), ('sara', 'art'), ('ali', 'math')])\ndf = pd.DataFrame({'score': [18, 15, 12]}, index=idx)\nprint(df.loc[('sara', 'math'), 'score'])\nprint(df.loc['sara', 'score'].sum())",
   "expected": "18\n33"
  },
  "quiz": [
   {
    "q": {
     "fa": "xs به کدام لایه می‌رسی؟",
     "en": "What does xs reach?",
     "ar": "إلى أي طبقة تصل xs؟"
    },
    "options": [
     {
      "fa": "هر لایه با level",
      "en": "any level via the level parameter",
      "ar": "أي طبقة عبر level"
     },
     {
      "fa": "فقط لایهٔ اول",
      "en": "only level one",
      "ar": "المستوى الأول فقط"
     },
     {
      "fa": "ستون‌ها",
      "en": "columns",
      "ar": "الأعمدة"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "groupby دو ستونی چه اندیسی می‌سازد؟",
     "en": "What index does a two-column groupby build?",
     "ar": "أي فهرس يبنيه groupby بعمودين؟"
    },
    "options": [
     {
      "fa": "MultiIndex",
      "en": "a MultiIndex",
      "ar": "MultiIndex"
     },
     {
      "fa": "اندیس عددی ساده",
      "en": "a plain numeric index",
      "ar": "فهرس رقمي بسيط"
     },
     {
      "fa": "بدون اندیس",
      "en": "no index",
      "ar": "بلا فهرس"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "راه امن برای بیرون آمدن از MultiIndex چیست؟",
     "en": "What is the safe way out of a MultiIndex?",
     "ar": "ما الطريقة الآمنة للخروج من MultiIndex؟"
    },
    "options": [
     {
      "fa": "reset_index()",
      "en": "reset_index()",
      "ar": "reset_index()"
     },
     {
      "fa": "dropna()",
      "en": "dropna()",
      "ar": "dropna()"
     },
     {
      "fa": "astype(str)",
      "en": "astype(str)",
      "ar": "astype(str)"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "df.loc['a', 1] روی MultiIndex",
    "why": {
     "fa": "برای کلید چندلایه باید تاپل بدهی: df.loc[('a', 1)]؛ فرم با کاما گاهی معنای (سطر، ستون) می‌دهد و گیج‌کننده است.",
     "en": "For a multi-level key pass a tuple: df.loc[('a', 1)]; the comma form can mean (row, column) and gets confusing.",
     "ar": "للمفتاح متعدد الطبقات مرر صفّاً: df.loc[('a', 1)]؛ والصيغة بالفاصلة قد تعني (صف، عمود) فتربك."
    }
   }
  ]
 },
 {
  "id": "pandas-31-chaining-pipe",
  "library": "pandas",
  "level": "advanced",
  "order": 5,
  "minutes": 15,
  "tags": [
   "chain",
   "pipe",
   "query",
   "advanced"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.pipe.html",
  "title": {
   "fa": "زنجیره‌سازی و pipe",
   "en": "Chaining and pipe",
   "ar": "التسلسل و pipe"
  },
  "goal": {
   "fa": "در پایان این درس یک خطِ خوانا از assign/query/sort_values می‌سازی، با pipe تابع سفارشی را وسط زنجیره می‌گنجانی و می‌فهمی چرا این سبک خطاها را کم می‌کند.",
   "en": "By the end of this lesson you build a readable one-liner from assign/query/sort_values, insert a custom function mid-chain with pipe and understand why this style reduces bugs.",
   "ar": "بنهاية هذا الدرس تبني سطراً مقروءاً من assign/query/sort_values، وتدخل دالة مخصصة وسط السلسلة بـ pipe، وتفهم لماذا يقلل هذا الأسلوب الأخطاء."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "سبک زنجیره یعنی هر قدم روی خروجی قدم قبلی: (df.assign(ratio=df['x']/df['y']).query('ratio > 1').sort_values('ratio')). پرانتز بیرونی اجازهٔ چندخطی بودن می‌دهد و ترتیب از بالا به پایین می‌شود — مثل دستور آشپزی، خوانا و قابل‌ردیابی.",
     "en": "Chaining means each step operates on the previous step's output: (df.assign(ratio=df['x']/df['y']).query('ratio > 1').sort_values('ratio')). The outer parentheses allow multi-line writing and the order reads top to bottom — like a recipe, readable and traceable.",
     "ar": "التسلسل يعني أن كل خطوة تعمل على ناتج السابقة: (df.assign(ratio=df['x']/df['y']).query('ratio > 1').sort_values('ratio')). الأقواس الخارجية تسمح بالكتابة متعددة الأسطر والترتيب يُقرأ من الأعلى للأسفل — كوصفة طبخ، مقروءة وقابلة للتتبع."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "pipe تابع دلخواه تو را وسط زنجیره صدا می‌زند: df.pipe(add_one) یعنی add_one(df) اما داخل جریان. قانون: تابع فقط DataFrame بگیرد و DataFrame برگرداند؛ این‌طور هر تکه مثل لگو به زنجیره می‌چسبد و تست‌کردنش ساده است.",
     "en": "pipe calls your custom function in mid-chain: df.pipe(add_one) means add_one(df) but inside the flow. The rule: a function that only takes a DataFrame and returns a DataFrame; then every piece snaps into the chain like Lego and stays easy to test.",
     "ar": "تستدعي pipe دالتك المخصصة وسط السلسلة: df.pipe(add_one) تعني add_one(df) لكن داخل التدفق. القاعدة: دالة تأخذ DataFrame وتعيد DataFrame فقط؛ عندئذ تنطبق كل قطعة كالليغو ويبقى اختبارها سهلاً."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'x': [1, 2, 3], 'y': [4, 0, 6]})\nres = (df.assign(ratio=df['x'] / df['y'].replace(0, 1))\n         .query('ratio > 0.3')\n         .sort_values('ratio'))\nprint(res['x'].tolist())\ndef add_one(d):\n    d['z'] = d['x'] + 1\n    return d\nprint(add_one(df)['z'].tolist())",
    "out": "[3, 2]\n[2, 3, 4]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: داخل زنجیره هرگز روی جدول اصلی بنویس (mutate نکن)؛ زنجیره روی نسخه‌ها کار می‌کند و این یعنی دادهٔ اصلی همیشه سالم می‌ماند.",
     "en": "Tip: never mutate the original table inside a chain; chains work on copies, which means your source data always stays safe.",
     "ar": "نصيحة: لا تغير الجدول الأصلي داخل سلسلة أبداً؛ السلاسل تعمل على النسخ، فتبقى بياناتك المصدرية سليمة دائماً."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\ndf = pd.DataFrame({'v': [5, 15, 25]})\ndef cap(d, limit):\n    return d.assign(v=d['v'].clip(upper=limit))\nres = df.pipe(cap, limit=20)\nprint(res['v'].tolist())\nprint(df['v'].tolist())",
    "out": "[5, 15, 20]\n[5, 15, 25]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "زنجیره‌ای بساز: ستون dbl = x*2 با assign اضافه کن، با query فقط ردیف‌های dbl >= 4 را بگیر و مقدارهای x را چاپ کن.",
    "en": "Build a chain: add dbl = x*2 with assign, keep dbl >= 4 rows with query and print the x values.",
    "ar": "ابنِ سلسلة: أضف dbl = x*2 بـ assign، واحفظ صفوف dbl >= 4 بـ query واطبع قيم x."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'x': [1, 2, 3]})\n# chain: assign dbl, query dbl >= 4, print x list\n",
   "hint": {
    "fa": "(df.assign(dbl=df['x'] * 2).query('dbl >= 4'))['x'].tolist() چاپ کن.",
    "en": "Print (df.assign(dbl=df['x'] * 2).query('dbl >= 4'))['x'].tolist().",
    "ar": "اطبع (df.assign(dbl=df['x'] * 2).query('dbl >= 4'))['x'].tolist()."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'x': [1, 2, 3]})\nres = df.assign(dbl=df['x'] * 2).query('dbl >= 4')\nprint(res['x'].tolist())",
   "expected": "[2, 3]"
  },
  "quiz": [
   {
    "q": {
     "fa": "pipe چه کاری می‌کند؟",
     "en": "What does pipe do?",
     "ar": "ماذا تفعل pipe؟"
    },
    "options": [
     {
      "fa": "تابع سفارشی را وسط زنجیره صدا می‌زند",
      "en": "calls your custom function mid-chain",
      "ar": "تستدعي دالتك المخصصة وسط السلسلة"
     },
     {
      "fa": "جدول را مرتب می‌کند",
      "en": "sorts the table",
      "ar": "ترتب الجدول"
     },
     {
      "fa": "ستون حذف می‌کند",
      "en": "drops a column",
      "ar": "تحذف عموداً"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چرا زنجیره خطا کمتر می‌کند؟",
     "en": "Why does chaining reduce bugs?",
     "ar": "لماذا يقلل التسلسل الأخطاء؟"
    },
    "options": [
     {
      "fa": "هر قدم خروجی مشخص دارد و ترتیب خوانا است",
      "en": "each step has a clear output and the order reads clearly",
      "ar": "لكل خطوة ناتج واضح والترتيب مقروء"
     },
     {
      "fa": "چون سریع‌تر است",
      "en": "because it is faster",
      "ar": "لأنها أسرع"
     },
     {
      "fa": "چون حافظه می‌گیرد",
      "en": "because it saves memory",
      "ar": "لأنها توفر الذاكرة"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "قرارداد تابع pipe چیست؟",
     "en": "What is the pipe function contract?",
     "ar": "ما عقد دالة pipe؟"
    },
    "options": [
     {
      "fa": "DataFrame می‌گیرد، DataFrame برمی‌گرداند",
      "en": "takes a DataFrame, returns a DataFrame",
      "ar": "تأخذ DataFrame وتعيد DataFrame"
     },
     {
      "fa": "لیست می‌گیرد",
      "en": "takes a list",
      "ar": "تأخذ قائمة"
     },
     {
      "fa": "هیچ ورودی ندارد",
      "en": "takes no input",
      "ar": "بلا مدخلات"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "df.query('ratio > 0.3') وقتی ستون ratio هنوز ساخته نشده",
    "why": {
     "fa": "query فقط ستون‌های موجود را می‌بیند؛ اول assign کن بعد query — ترتیب قدم‌ها در زنجیره مهم است.",
     "en": "query only sees existing columns; assign first, then query — step order in a chain matters.",
     "ar": "لا ترى query إلا الأعمدة الموجودة؛ استخدم assign أولاً ثم query — ترتيب الخطوات مهم."
    }
   }
  ]
 },
 {
  "id": "pandas-32-performance",
  "library": "pandas",
  "level": "advanced",
  "order": 6,
  "minutes": 15,
  "tags": [
   "performance",
   "vectorization",
   "advanced"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/user_guide/enhancingperf.html",
  "title": {
   "fa": "کارایی: برداری‌سازی به‌جای حلقه",
   "en": "Performance: Vectorize, Don't Loop",
   "ar": "الأداء: التعميم الشعاعي بدلاً من الحلقة"
  },
  "goal": {
   "fa": "در پایان این درس می‌دانی چرا حلقهٔ for روی DataFrame کند است، کجا از .values یا .to_numpy استفاده کنی و سه قانون سرعت pandas را بلدی.",
   "en": "By the end of this lesson you know why a for loop over a DataFrame is slow, when to reach for .values/.to_numpy and three pandas speed rules.",
   "ar": "بنهاية هذا الدرس تعرف لماذا تكون حلقة for على DataFrame بطيئة، ومتى تلجأ لـ .values/.to_numpy، وثلاث قواعد سرعة في pandas."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "حلقه روی ردیف‌ها مثل این است که برای جمع ۱۰۰ عدد، صد بار دفتر را باز و ببندی؛ عملیات برداری یک بار دفتر را باز می‌کند و همه را با یک دستور جمع می‌زند. تفاوت سرعت روی ۱۰۰٬۰۰۰ ردیف به صد برابر می‌رسد.",
     "en": "Looping over rows is like opening and closing the notebook 100 times to add 100 numbers; a vectorized operation opens it once and adds everything with one command. On 100,000 rows the speed gap reaches 100x.",
     "ar": "الدوران على الصفوف كفتح وإغلاق الدفتر مئة مرة لجمع 100 رقم؛ العملية الشعاعية تفتحه مرة وتجمع الكل بأمر واحد. على 100,000 صف يصل الفارق إلى مئة ضعف."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "سه قانون سرعت: ۱) اول عملیات برداری، ۲) بعد .values/.to_numpy برای رفتن به سطح NumPy، ۳) آخر راه apply/iterrows. برای ساختن ستون، assign یا مستقیم df['new'] = ... برداری. برای سنجش، %%time یا timeit بزن تا حدس نزنی، اندازه بگیری!",
     "en": "Three speed rules: 1) vectorized ops first, 2) .values/.to_numpy to drop to NumPy level, 3) apply/iterrows only as the last resort. To build a column use assign or a direct vectorized df['new'] = .... To measure, use timeit — never guess, measure!",
     "ar": "ثلاث قواعد سرعة: 1) العمليات الشعاعية أولاً، 2) .values/.to_numpy للنزول إلى مستوى NumPy، 3) apply/iterrows كملاذ أخير. لبناء عمود استخدم assign أو الإسناد الشعاعي المباشر. وللقياس استخدم timeit — لا تخمّن بل قِس!"
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({'x': np.arange(100000)})\nprint((df['x'].sum() == df['x'].values.sum()))\nprint(type(df['x'].values).__name__)",
    "out": "True\nndarray"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: iterrows هر ردیف را به Series تبدیل می‌کند — این تبدیل خودش گران است. اگر مجبور شدی، itertuples سرعت بیشتری دارد چون تاپل سبک است.",
     "en": "Tip: iterrows converts every row into a Series — that conversion itself is expensive. If you must, itertuples is faster because tuples are light.",
     "ar": "نصيحة: تحول iterrows كل صف إلى Series — وهذا التحويل مكلف بذاته. إذا اضطررت فـ itertuples أسرع لأن الصفوف الثابتة خفيفة."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({'x': np.arange(10)})\ndf['vec'] = df['x'] * 2\nprint(df['vec'].tolist())\nprint((df['vec'].values == np.arange(10) * 2).all())",
    "out": "[0, 2, 4, 6, 8, 10, 12, 14, 16, 18]\nTrue"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "جمع ستون x را با سه راه حساب کن: df['x'].sum()، df['x'].values.sum() و sum(df['x'].tolist()) — هر سه را چاپ کن تا برابری‌شان را ببینی.",
    "en": "Compute the sum of column x three ways: df['x'].sum(), df['x'].values.sum() and sum(df['x'].tolist()) — print all three to see they agree.",
    "ar": "احسب مجموع العمود x بثلاث طرق: df['x'].sum() و df['x'].values.sum() و sum(df['x'].tolist()) — واطبع الثلاثة لتتأكد من تساويها."
   },
   "starter": "import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({'x': [1, 2, 3, 4]})\n# print the three sums\n",
   "hint": {
    "fa": "سه خط print: df['x'].sum()، df['x'].values.sum() و sum(df['x'].tolist()).",
    "en": "Three prints: df['x'].sum(), df['x'].values.sum() and sum(df['x'].tolist()).",
    "ar": "ثلاثة مطبعات: df['x'].sum() و df['x'].values.sum() و sum(df['x'].tolist())."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'x': [1, 2, 3, 4]})\nprint(df['x'].sum())\nprint(df['x'].values.sum())\nprint(sum(df['x'].tolist()))",
   "expected": "10\n10\n10"
  },
  "quiz": [
   {
    "q": {
     "fa": "سریع‌ترین راه جمع ستون چیست؟",
     "en": "What is the fastest way to sum a column?",
     "ar": "أي طريقة أسرع لجمع عمود؟"
    },
    "options": [
     {
      "fa": "df['x'].sum()",
      "en": "df['x'].sum()",
      "ar": "df['x'].sum()"
     },
     {
      "fa": "حلقهٔ for روی ردیف‌ها",
      "en": "a for loop over rows",
      "ar": "حلقة for على الصفوف"
     },
     {
      "fa": "apply با lambda",
      "en": "apply with a lambda",
      "ar": "apply مع lambda"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "df['x'].values چه می‌دهد؟",
     "en": "What does df['x'].values give?",
     "ar": "ماذا تعيد df['x'].values؟"
    },
    "options": [
     {
      "fa": "آرایهٔ NumPy زیرین",
      "en": "the underlying NumPy array",
      "ar": "المصفوفة الأساسية في NumPy"
     },
     {
      "fa": "لیست پایتونی",
      "en": "a Python list",
      "ar": "قائمة بايثون"
     },
     {
      "fa": "دیتابیس",
      "en": "a database",
      "ar": "قاعدة بيانات"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "ترتیب انتخاب ابزار سرعت چیست؟",
     "en": "What is the tool order for speed?",
     "ar": "ما ترتيب الأدوات للسرعة؟"
    },
    "options": [
     {
      "fa": "برداری → NumPy → apply/loop",
      "en": "vectorized -> NumPy -> apply/loop",
      "ar": "شعاعية -> NumPy -> apply/loop"
     },
     {
      "fa": "حلقه → apply → برداری",
      "en": "loop -> apply -> vectorized",
      "ar": "حلقة -> apply -> شعاعية"
     },
     {
      "fa": "فرقی ندارد",
      "en": "it does not matter",
      "ar": "لا يهم"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "for i, row in df.iterrows():\n    df.loc[i, 'new'] = row['x'] * 2",
    "why": {
     "fa": "درست کار می‌کند اما برای ۱۰۰ هزار ردیف دقیقه‌ها طول می‌کشد؛ df['new'] = df['x'] * 2 همان جواب را در میلی‌ثانیه می‌دهد.",
     "en": "It works but takes minutes for 100k rows; df['new'] = df['x'] * 2 gives the same answer in milliseconds.",
     "ar": "تعمل لكن تستغرق دقائق لـ100 ألف صف؛ df['new'] = df['x'] * 2 تعطي نفس الجواب في أجزاء من الثانية."
    }
   }
  ]
 },
 {
  "id": "pandas-33-project-cleaning",
  "library": "pandas",
  "level": "advanced",
  "order": 7,
  "minutes": 20,
  "tags": [
   "project",
   "cleaning",
   "capstone"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/user_guide/missing_data.html",
  "title": {
   "fa": "پروژه: پاک‌سازی دادهٔ خام",
   "en": "Project: Cleaning Raw Data",
   "ar": "مشروع: تنظيف البيانات الخام"
  },
  "goal": {
   "fa": "در پایان این پروژه خط لولهٔ پاک‌سازی کامل می‌سازی: حذف ردیف‌های خالی، حذف تکراری‌ها، تبدیل نوع و بازنشانی اندیس — و در هر قدم تعداد ردیف‌ها را می‌سنجی.",
   "en": "By the end of this project you build a full cleaning pipeline: drop empty rows, drop duplicates, convert types and reset the index — measuring row counts at every step.",
   "ar": "بنهاية هذا المشروع تبني خط تنظيف كاملاً: إسقاط الصفوف الفارغة، إسقاط المكررات، تحويل الأنواع وإعادة ضبط الفهرس — مع عد الصفوف في كل خطوة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "دادهٔ واقعی کثیف می‌آید: ردیف ناقص، تکرار، عددِ متنی. ترتیب پاک‌سازی مهم است: اول dropna (ردیف بی‌نام مفید نیست)، بعد drop_duplicates (تکرار آمار را خراب می‌کند)، بعد astype (محاسبه روی متن خطا می‌دهد) و در آخر reset_index(drop=True).",
     "en": "Real data arrives dirty: incomplete rows, duplicates, numbers-as-text. The cleaning order matters: dropna first (an unnamed row is useless), then drop_duplicates (duplicates corrupt statistics), then astype (math on text fails), finally reset_index(drop=True).",
     "ar": "تصل البيانات الحقيقية وسخة: صفوف ناقصة، مكررات، أرقام كنص. ترتيب التنظيف مهم: dropna أولاً (الصف الأعمى بلا فائدة)، ثم drop_duplicates (المكرر يفسد الإحصاء)، ثم astype (الحساب على النص يفشل)، أخيراً reset_index(drop=True)."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "قانون حرفه‌ای: هر قدم را بسنج! len(df) قبل و بعد از هر پاک‌سازی چاپ کن تا دقیقاً بدانی چند ردیف از هر دلیل رفت. گزارش پاک‌سازی به همین‌قدر برای ناظر داده مهم است که خود داده؛ حذف بی‌حساب = بوی گندمک.",
     "en": "Pro rule: measure every step! Print len(df) before and after each cleaning action so you know exactly how many rows left and why. A cleaning report matters as much as the data itself to any data auditor; blind deletion smells like fraud.",
     "ar": "قاعدة المحترفين: قِس كل خطوة! اطبع len(df) قبل وبعد كل عملية تنظيف لتعرف بالضبط كم صفاً خرج ولماذا. تقرير التنظيف لا يقل أهمية عن البيانات نفسها لأي مدقق؛ الحذف بلا حساب رائحة تلاعب."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nraw = pd.DataFrame({'name': ['ali', 'sara', 'ali', None], 'age': [30, 25, 30, 40]})\nprint(len(raw))\nclean = raw.dropna().drop_duplicates().reset_index(drop=True)\nprint(clean['name'].tolist())\nprint(clean['age'].mean())",
    "out": "4\n['ali', 'sara']\n27.5"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: dropna با subset=['name'] فقط ردیف‌هایی را می‌اندازد که name خالی دارند — حذف کمتر و دقیق‌تر. پیش‌فرض همهٔ ستون‌ها را نگاه می‌کند.",
     "en": "Tip: dropna with subset=['name'] drops only rows whose name is empty — less, more precise deletion. The default looks at all columns.",
     "ar": "نصيحة: dropna مع subset=['name'] تُسقط الصفوف التي فرغ فيها الاسم فقط — حذف أقل وأدق. والافتراض يفحص كل الأعمدة."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nraw = pd.DataFrame({'price': ['100', '250', None, '100']})\ns1 = raw.dropna()\ns2 = s1.drop_duplicates().reset_index(drop=True)\ns3 = s2.assign(price=s2['price'].astype(int))\nprint(len(raw), len(s3))\nprint(s3['price'].sum())",
    "out": "4 2\n350"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "خط پاک‌سازی بساز: dropna، بعد drop_duplicates، بعد تبدیل price به int، در آخر reset_index(drop=True)؛ تعداد ردیف اول و آخر را چاپ کن.",
    "en": "Build the pipeline: dropna, then drop_duplicates, then price to int, finally reset_index(drop=True); print the row count before and after.",
    "ar": "ابنِ خط الأنابيب: dropna، ثم drop_duplicates، ثم تحويل price إلى int، وأخيراً reset_index(drop=True)؛ واطبع عدد الصفوف قبل وبعد."
   },
   "starter": "import pandas as pd\nraw = pd.DataFrame({'name': ['ali', 'sara', 'sara', None], 'price': ['10', '20', '20', '30']})\n# pipeline + print len before and after\n",
   "hint": {
    "fa": "print(len(raw)) اول؛ بعد clean = raw.dropna().drop_duplicates().reset_index(drop=True) و print(len(clean)).",
    "en": "print(len(raw)) first; then clean = raw.dropna().drop_duplicates().reset_index(drop=True) and print(len(clean)).",
    "ar": "اطبع print(len(raw)) أولاً؛ ثم clean = raw.dropna().drop_duplicates().reset_index(drop=True) و print(len(clean))."
   },
   "solution": "import pandas as pd\nraw = pd.DataFrame({'name': ['ali', 'sara', 'sara', None], 'price': ['10', '20', '20', '30']})\nprint(len(raw))\nclean = raw.dropna().drop_duplicates().reset_index(drop=True)\nprint(len(clean))",
   "expected": "4\n2"
  },
  "quiz": [
   {
    "q": {
     "fa": "ترتیب درست پاک‌سازی چیست؟",
     "en": "What is the right cleaning order?",
     "ar": "ما الترتيب الصحيح للتنظيف؟"
    },
    "options": [
     {
      "fa": "dropna → drop_duplicates → astype → reset_index",
      "en": "dropna -> drop_duplicates -> astype -> reset_index",
      "ar": "dropna -> drop_duplicates -> astype -> reset_index"
     },
     {
      "fa": "astype → dropna → reset",
      "en": "astype -> dropna -> reset",
      "ar": "astype -> dropna -> reset"
     },
     {
      "fa": "ترتیب مهم نیست",
      "en": "order does not matter",
      "ar": "الترتيب لا يهم"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چرا هر قدم را می‌سنجیم؟",
     "en": "Why measure each step?",
     "ar": "لماذا نقيس كل خطوة؟"
    },
    "options": [
     {
      "fa": "تا بدانیم چند ردیف حذف شد و گزارش شفاف باشد",
      "en": "to know how many rows dropped and keep the report transparent",
      "ar": "لنعرف كم صفاً حُذف ولنظل التقرير شفافاً"
     },
     {
      "fa": "تا کد سریع‌تر شود",
      "en": "to make the code faster",
      "ar": "لجعل الكود أسرع"
     },
     {
      "fa": "لا ضرورتی ندارد",
      "en": "no reason, skip it",
      "ar": "لا داعي لها"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "dropna با subset چه تفاوتی دارد؟",
     "en": "How does dropna with subset differ?",
     "ar": "بماذا يختلف dropna مع subset؟"
    },
    "options": [
     {
      "fa": "فقط ستون‌های مشخص را ملاک می‌گیرد",
      "en": "only looks at the given columns",
      "ar": "تفحص الأعمدة المحددة فقط"
     },
     {
      "fa": "همهٔ ستون‌ها را فیلتر می‌کند",
      "en": "filters all columns",
      "ar": "تصفي كل الأعمدة"
     },
     {
      "fa": "ستون خالی می‌سازد",
      "en": "creates empty columns",
      "ar": "تبني أعمدة فارغة"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "astype(int) قبل از dropna",
    "why": {
     "fa": "NaN به عدد صحیح تبدیل نمی‌شود و خطا می‌گیری؛ اول خالی‌ها را کنار بگذار بعد نوع را عوض کن.",
     "en": "NaN cannot convert to int and errors; drop empties first, then change the type.",
     "ar": "لا تتحول NaN إلى int وترفع خطأ؛ أزل الفارغ أولاً ثم غيّر النوع."
    }
   }
  ]
 },
 {
  "id": "pandas-34-project-weather",
  "library": "pandas",
  "level": "advanced",
  "order": 8,
  "minutes": 20,
  "tags": [
   "project",
   "weather",
   "capstone"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://pandas.pydata.org/docs/user_guide/timeseries.html",
  "title": {
   "fa": "پروژه: گزارش هوا",
   "en": "Project: Weather Report",
   "ar": "مشروع: تقرير الطقس"
  },
  "goal": {
   "fa": "در پایان این پروژه یک گزارش هواشناسی هفتگی کامل می‌سازی: اندیس تاریخی، میانگین دما، بیشینهٔ میانگین متحرک، روزهای گرم و بالاترین روز با argsort — همهٔ آموخته‌های pandas یک‌جا.",
   "en": "By the end of this project you build a complete weekly weather report: a date index, mean temperature, the max of the moving average, hot days and the hottest day via argsort — every pandas skill together.",
   "ar": "بنهاية هذا المشروع تبني تقرير طقس أسبوعياً كاملاً: فهرس تاريخي، متوسط الحرارة، أقصى المتوسط المتحرك، الأيام الحارة وأحر يوم عبر argsort — كل مهارات pandas معاً."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "این پروژه همهٔ تکه‌های دوره را به هم می‌دوزد: اندیس تاریخی (درس ۲۵)، resample/rolling (درس ۲۶)، mask (درس ۷)، rank و argsort (درس‌های ۸ و numpy). گزارش هواشناسی یکی از پرتکرارترین قالب‌های داده در دنیای واقعی است.",
     "en": "This project stitches the whole course together: date index (lesson 25), resample/rolling (26), masks (7), rank and argsort (8 and the NumPy track). A weather report is one of the most repeated data formats in the real world.",
     "ar": "هذا المشروع يخيط كل قطع الدورة معاً: الفهرس التاريخي (الدرس 25)، resample/rolling (26)، الأقنعة (7)، الترتيب و argsort (8 ومسار NumPy). تقرير الطقس أحد أكثر قوالب البيانات تكراراً في العالم الحقيقي."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "حرفه‌ای‌ها برای «روز گرم‌تر» همیشه از مقایسهٔ mean متحرک استفاده می‌کنند، نه عدد خام — چون عدد خام ممکن است روز یک‌بارگی باشد. میانگین سه‌روزه روند را نشان می‌دهد. این تفاوت «تحلیل» و «چک‌کردن اعداد» است.",
     "en": "Professionals always compare the moving average, not the raw number, to find 'the hotter day' — a raw value may be a one-off. The three-day average shows the trend. That is the difference between 'analysis' and 'number checking'.",
     "ar": "يحترف الدائمون مقارنة المتوسط المتحرك لا الرقم الخام لإيجاد «اليوم الأحر» — فقد يكون الرقم الخام حالة عابرة. المتوسط ثلاثي الأيام يُظهر الاتجاه. هذا هو الفرق بين «التحليل» و«فحص الأرقام»."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nw = pd.DataFrame({'temp': [12, 15, 11, 18, 22, 20, 17]}, index=pd.date_range('2024-06-03', periods=7, freq='D'))\nprint(w['temp'].mean().round(1))\nprint(w['temp'].rolling(3).mean().max().round(2))\nprint((w['temp'] > 18).sum())",
    "out": "16.4\n20.0\n2"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برای نام روز گرم‌ترین، w['temp'].idxmax() مستقیم تاریخ را می‌دهد؛ و strftime('%A') آن را به اسم روز هفته تبدیل می‌کند.",
     "en": "Tip: w['temp'].idxmax() gives the hottest date directly; strftime('%A') turns it into the weekday name.",
     "ar": "نصيحة: تعطي w['temp'].idxmax() تاريخ اليوم الأحر مباشرة؛ و strftime('%A') تحوله إلى اسم يوم الأسبوع."
    }
   },
   {
    "t": "code",
    "code": "import pandas as pd\nw = pd.DataFrame({'temp': [12, 15, 11, 18, 22, 20, 17]}, index=pd.date_range('2024-06-03', periods=7, freq='D'))\nprint(w['temp'].idxmax().strftime('%A'))\nprint(w['temp'].resample('3D').max().tolist())",
    "out": "Friday\n[15, 22, 17]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای هفتهٔ [14, 16, 13, 19, 21, 18, 15] با اندیس تاریخی چاپ کن: میانگین هفته (round 1)، تعداد روزهای با دمای >= ۱۸ و تاریخ گرم‌ترین روز.",
    "en": "For the week [14, 16, 13, 19, 21, 18, 15] with a date index print: the week's mean (round 1), the count of days >= 18 and the hottest day's date.",
    "ar": "لأسبوع [14, 16, 13, 19, 21, 18, 15] بفهرس تاريخي اطبع: متوسط الأسبوع (تقريب 1)، وعدد الأيام >= 18، وتاريخ اليوم الأحر."
   },
   "starter": "import pandas as pd\nw = pd.Series([14, 16, 13, 19, 21, 18, 15], index=pd.date_range('2024-07-01', periods=7, freq='D'))\n# 1) mean rounded to 1\n# 2) count of temps >= 18\n# 3) idxmax date as string\n",
   "hint": {
    "fa": "سه print: w.mean().round(1)، (w >= 18).sum() و str(w.idxmax().date()).",
    "en": "Three prints: w.mean().round(1), (w >= 18).sum() and str(w.idxmax().date()).",
    "ar": "ثلاثة مطبعات: w.mean().round(1) و (w >= 18).sum() و str(w.idxmax().date())."
   },
   "solution": "import pandas as pd\nw = pd.Series([14, 16, 13, 19, 21, 18, 15], index=pd.date_range('2024-07-01', periods=7, freq='D'))\nprint(w.mean().round(1))\nprint((w >= 18).sum())\nprint(str(w.idxmax().date()))",
   "expected": "16.6\n3\n2024-07-05"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای یافتن روند از چه استفاده می‌کنیم؟",
     "en": "What do we use to find the trend?",
     "ar": "ماذا نستخدم لإيجاد الاتجاه؟"
    },
    "options": [
     {
      "fa": "میانگین متحرک rolling",
      "en": "the rolling moving average",
      "ar": "المتوسط المتحرك rolling"
     },
     {
      "fa": "عدد خام هر روز",
      "en": "each day's raw number",
      "ar": "الرقم الخام لكل يوم"
     },
     {
      "fa": "تعداد ردیف‌ها",
      "en": "the row count",
      "ar": "عدد الصفوف"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "idxmax چه می‌دهد؟",
     "en": "What does idxmax give?",
     "ar": "ماذا تعطي idxmax؟"
    },
    "options": [
     {
      "fa": "اندیس (اینجا: تاریخ) بزرگ‌ترین عضو",
      "en": "the index (here: date) of the biggest member",
      "ar": "فهرس (التاريخ هنا) لأكبر عضو"
     },
     {
      "fa": "مقدار بزرگ‌ترین",
      "en": "the biggest value",
      "ar": "قيمة الأكبر"
     },
     {
      "fa": "میانگین",
      "en": "the mean",
      "ar": "المتوسط"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "resample('3D') در پروژه چه کرد؟",
     "en": "What did resample('3D') do in the project?",
     "ar": "ماذا فعلت resample('3D') في المشروع؟"
    },
    "options": [
     {
      "fa": "بیشینهٔ هر سه روز را داد",
      "en": "gave each 3-day bucket's max",
      "ar": "تعطي أقصى كل ثلاثة أيام"
     },
     {
      "fa": "همه را جمع کرد",
      "en": "summed everything",
      "ar": "جمعت كل شيء"
     },
     {
      "fa": "اندیس را حذف کرد",
      "en": "dropped the index",
      "ar": "حذفت الفهرس"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "w.mean() روی DataFrame چندستونه بدون انتخاب ستون",
    "why": {
     "fa": "میانگین هر ستون جدا حساب می‌شود؛ اگر یک عدد می‌خواهی ستون را انتخاب کن: w['temp'].mean().",
     "en": "The mean computes per column; for a single number select the column first: w['temp'].mean().",
     "ar": "يحسب المتوسط لكل عمود على حدة؛ ولرقم واحد اختر العمود أولاً: w['temp'].mean()."
    }
   }
  ]
 }
]
