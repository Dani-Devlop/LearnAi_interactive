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
   "en": "What is Pandas?"
  },
  "goal": {
   "fa": "با کتابخانه Pandas آشنا شوی و بفهمی چرا برای کار با داده‌های جدولی از آن استفاده می‌کنیم.",
   "en": "Get to know the Pandas library and understand why we use it for tabular data."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "سلام! تو در این درس با مهم‌ترین ابزار کار با داده در پایتون آشنا می‌شوی: کتابخانه‌ای به نام Pandas. «کتابخانه» یعنی مجموعه‌ای از کدهای آماده که دیگران نوشته‌اند و تو می‌توانی در برنامه‌های خودت از آن‌ها استفاده کنی. Pandas به تو کمک می‌کند داده‌ها را مثل یک جدول منظم ببینی و روی آن‌ها حساب و کتاب کنی؛ درست مثل جدول نمرات کلاس که کنار اسم هر دانش‌آموز، نمره ریاضی و علومش نوشته شده است.",
     "en": "Hi there! In this lesson you meet the most important data tool in Python: a library called Pandas. A library is a collection of ready-made code written by others that you can use in your own programs. Pandas helps you see your data as a tidy table and calculate on it, just like a class grade sheet that lists a math and a science score next to every student name."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "در دنیای واقعی تقریباً همه داده‌ها به شکل جدول زندگی می‌کنند: فروش مغازه، لیست خرید خانه، نمرات دانش‌آموزان یا آمار بازیکنان فوتبال. Pandas دقیقاً برای همین کارها ساخته شده است. در این دوره با دو ابزار اصلی آن آشنا می‌شوی: Series که مثل یک ستون داده است و DataFrame که مثل یک جدول کامل با چند ستون.",
     "en": "In the real world almost all data lives in tables: shop sales, the family shopping list, student grades or football statistics. Pandas was built exactly for this kind of work. In this course you get to know its two main tools: Series, which is like a single data column, and DataFrame, which is like a complete table with several columns."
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
     "en": "This complete table is called a DataFrame, which means a frame for data. Each row is one student and each column is one feature, such as the math score. The numbers 0, 1 and 2 beside the rows are row numbers that Pandas creates by itself. The first two lines of code matter too: import means bring in the library, and pd is a short alias we choose so we can call it quickly."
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
     "en": "Tip: the official name of the library is pandas with a small letter, and that is exactly what you write when installing or importing it. The name pd is only a friendly alias that programmers all over the world recognize instantly."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "یک DataFrame با دو ستون بساز: ستون fruit با سه میوه و ستون price با قیمت هر میوه. سپس جدول و میانگین قیمت را با round به دو رقم اعشار چاپ کن.",
    "en": "Build a DataFrame with two columns: fruit with three fruits and price with the price of each fruit. Then print the table and the average price rounded to two decimals with round."
   },
   "hint": {
    "fa": "اول دیکشنری با دو کلید بساز، بعد از round(fruits[\"price\"].mean(), 2) برای میانگین استفاده کن.",
    "en": "First make a dictionary with two keys, then use round(fruits[\"price\"].mean(), 2) for the average."
   },
   "starter": "import pandas as pd\n\n# جدول میوه‌های فروشگاه را با دو ستون بساز\nfruits = pd.DataFrame({",
   "solution": "import pandas as pd\n\nfruits = pd.DataFrame({\n    'fruit': ['سیب', 'موز', 'پرتقال'],\n    'price': [30000, 25000, 40000]\n})\nprint(fruits)\nprint(round(fruits['price'].mean(), 2))",
   "expected": "fruit  price\n0     سیب  30000\n1     موز  25000\n2  پرتقال  40000\n31666.67"
  },
  "quiz": [
   {
    "q": {
     "fa": "کتابخانه Pandas بیشتر برای چه کاری ساخته شده است؟",
     "en": "What was the Pandas library built for?"
    },
    "options": [
     {
      "fa": "کار با داده‌های جدولی و تحلیل آن‌ها",
      "en": "Working with tabular data and analyzing it"
     },
     {
      "fa": "ساخت بازی‌های کامپیوتری",
      "en": "Building computer games"
     },
     {
      "fa": "طراحی ظاهر سایت‌ها",
      "en": "Designing the look of websites"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در خط import pandas as pd نام pd چه نقشی دارد؟",
     "en": "In the line import pandas as pd, what is the role of the name pd?"
    },
    "options": [
     {
      "fa": "نام نسخه کتابخانه",
      "en": "The version name of the library"
     },
     {
      "fa": "اسم مستعار کوتاه برای صدا زدن سریع پانداس",
      "en": "A short alias for calling Pandas quickly"
     },
     {
      "fa": "یک نوع داده جدید",
      "en": "A new data type"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در خروجی جدول، اعداد 0 و 1 و 2 کنار سطرها چه هستند؟",
     "en": "In the table output, what are the numbers 0, 1 and 2 beside the rows?"
    },
    "options": [
     {
      "fa": "نمره‌های دانش‌آموزان",
      "en": "The grades of the students"
     },
     {
      "fa": "تعداد ستون‌های جدول",
      "en": "The number of table columns"
     },
     {
      "fa": "شماره ردیف‌هایی که پانداس خودش می‌سازد",
      "en": "Row numbers that Pandas creates itself"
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
     "en": "When you write only import pandas, the name pd does not exist yet and pd.DataFrame raises a NameError; write import pandas as pd instead."
    }
   },
   {
    "bad": "pd.dataFrame({'age': [10]})",
    "why": {
     "fa": "نام درست pd.DataFrame با حروف بزرگ D و F است؛ پایتون به بزرگی و کوچکی حروف حساس است و نام اشتباه خطا می‌دهد.",
     "en": "The correct name is pd.DataFrame with capital D and F; Python is case sensitive and the wrong spelling raises an error."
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
   "en": "Series: a Data Column in Pandas"
  },
  "goal": {
   "fa": "یک Series از لیست بسازی و اجزای خروجی آن مثل اندیس، name و dtype را بشناسی.",
   "en": "Build a Series from a list and recognize its parts: index, name and dtype."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "در پانداس ساده‌ترین شکل نگه‌داری داده، Series نام دارد: یک ستون از مقادیر، مثل ستون سن دوستانت در دفترت. هر Series از یک لیست ساده پایتونی ساخته می‌شود و کنار هر مقدار یک برچسب می‌گذارد: 0 و 1 و 2 و به بعد. به این برچسب‌ها «اندیس» می‌گوییم؛ مثل شماره صندلی‌های یک ردیف سالن سینما.",
     "en": "In Pandas the simplest way to hold data is a Series: one column of values, like the column of your friends ages in your notebook. A Series is built from a plain Python list, and it puts a label next to every value: 0, 1, 2 and onward. These labels are called the index, just like the seat numbers of one row in a cinema hall."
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
     "en": "Look carefully at the output: the index stands on the left and the values on the right. The last two lines are interesting too: name is the label we gave to this column ourselves, and dtype shows the data type, where int64 means whole numbers. If you do not pass name, Pandas builds the Series without one, but naming it always makes it easier to find later."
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
     "en": "You can treat a Series like a pocket calculator: max returns the largest value, min the smallest, sum adds everything up and mean gives the average, all in one short line. These functions also work on single columns of a DataFrame and will serve you a lot in the coming lessons."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "قیمت سه کالا را در یک Series به نام price بگذار و سپس کمترین و بیشترین قیمت را در دو خط چاپ کن.",
    "en": "Put the prices of three items in a Series named price, then print the smallest and the largest price on two lines."
   },
   "hint": {
    "fa": "کلمات کلیدی: pd.Series با پارامتر name و دو تابع min و max.",
    "en": "Keywords: pd.Series with a name parameter, then the min and max functions."
   },
   "starter": "import pandas as pd\n\n# یک Series از قیمت‌ها بساز و کمترین و بیشترین را چاپ کن\nprice = pd.Series([1000, 2500, 800], name='price')",
   "solution": "import pandas as pd\n\nprice = pd.Series([1000, 2500, 800], name='price')\nprint(price.min())\nprint(price.max())",
   "expected": "800\n2500"
  },
  "quiz": [
   {
    "q": {
     "fa": "Series در پانداس بیشتر شبیه چیست؟",
     "en": "What is a Series in Pandas most similar to?"
    },
    "options": [
     {
      "fa": "یک ستون داده با اندیس کنار هر مقدار",
      "en": "One data column with an index beside each value"
     },
     {
      "fa": "یک جدول چندستونه",
      "en": "A table with several columns"
     },
     {
      "fa": "یک فایل اکسل کامل",
      "en": "A complete Excel file"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در خروجی print(ages) دو خط آخر چه چیزی را نشان می‌دهند؟",
     "en": "In the output of print(ages), what do the last two lines show?"
    },
    "options": [
     {
      "fa": "میانگین و جمع مقادیر",
      "en": "The mean and sum of the values"
     },
     {
      "fa": "نام ستون و نوع داده آن",
      "en": "The column name and its data type"
     },
     {
      "fa": "تعداد ستون‌های جدول",
      "en": "The number of table columns"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "با کدام تابع بیشترین مقدار یک Series را می‌گیری؟",
     "en": "Which function gives you the largest value of a Series?"
    },
    "options": [
     {
      "fa": "sum",
      "en": "sum"
     },
     {
      "fa": "count",
      "en": "count"
     },
     {
      "fa": "max",
      "en": "max"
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
     "en": "Series is not a standalone Python function; you must build it with pd.Series and a list. Without import pandas as pd you get a NameError."
    }
   },
   {
    "bad": "pd.Series([25, 30], Name='age')",
    "why": {
     "fa": "پایتون به بزرگی و کوچکی حروف حساس است؛ نام درست پارامتر name با حرف کوچک است و Name ناشناخته خطای TypeError می‌دهد.",
     "en": "Python is case sensitive; the correct parameter name is lowercase name, and the unknown Name raises a TypeError."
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
   "en": "DataFrame: a Complete Data Table"
  },
  "goal": {
   "fa": "با دیکشنری یک DataFrame بسازی و با shape و len ابعاد آن را ببینی.",
   "en": "Build a DataFrame from a dictionary and inspect its size with shape and len."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی چند ستون را کنار هم بگذاریم به DataFrame می‌رسیم: همان جدولی که سطر و ستون‌هایش مثل دفتر نمرات کلاس است. ساده‌ترین راه ساخت آن، دادن یک دیکشنری پایتونی به pd.DataFrame است. هر کلید دیکشنری نام یک ستون می‌شود و لیستِ جلوی آن، محتوای همان ستون از سطر اول به بعد.",
     "en": "When you put several columns side by side you get a DataFrame: the table whose rows and columns look like a class grade book. The easiest way to build one is to pass a Python dictionary to pd.DataFrame. Each dictionary key becomes the name of a column and the list in front of it becomes the content of that column, row by row."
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
     "en": "Notice that every key has become a column header and the members of the lists are lined up underneath. Pandas builds an index number for every row and shows the whole table as one tidy frame. From here on, almost everything you know about tables in Excel works here too."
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
     "en": "shape is a pair of numbers in parentheses: first the number of rows, then the number of columns. With these two numbers you can confirm at one glance that your data was built completely and correctly."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از دیکشنری یک DataFrame دوحرفی بساز: ستون city با سه شهر و ستون temp با دمای هر شهر. جدول را چاپ کن و تعداد سطرهایش را با len نشان بده.",
    "en": "Build a two-column DataFrame from a dictionary: city with three cities and temp with the temperature of each city. Print the table and show its number of rows with len."
   },
   "hint": {
    "fa": "کافی است دیکشنری با دو کلید بسازی و بعد print(weather) و print(len(weather)) را بنویسی.",
    "en": "Just make a dictionary with two keys, then write print(weather) and print(len(weather))."
   },
   "starter": "import pandas as pd\n\n# جدول دمای شهرها را با دیکشنری بساز\nweather = pd.DataFrame({",
   "solution": "import pandas as pd\n\nweather = pd.DataFrame({\n    'city': ['تهران', 'شیراز', 'تبریز'],\n    'temp': [31, 28, 24]\n})\nprint(weather)\nprint(len(weather))",
   "expected": "city  temp\n0  تهران    31\n1  شیراز    28\n2  تبریز    24\n3"
  },
  "quiz": [
   {
    "q": {
     "fa": "ساده‌ترین راه ساخت DataFrame از داده‌های داخل کد چیست؟",
     "en": "What is the easiest way to build a DataFrame from data inside the code?"
    },
    "options": [
     {
      "fa": "دادن یک دیکشنری به pd.DataFrame",
      "en": "Passing a dictionary to pd.DataFrame"
     },
     {
      "fa": "نوشتن داده در یک فایل اکسل",
      "en": "Writing the data to an Excel file"
     },
     {
      "fa": "صدا زدن تابع print",
      "en": "Calling the print function"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی shop.shape برای جدولی با ۳ سطر و ۳ ستون چیست؟",
     "en": "What is shop.shape for a table with 3 rows and 3 columns?"
    },
    "options": [
     {
      "fa": "عدد 6",
      "en": "The number 6"
     },
     {
      "fa": "عدد 3",
      "en": "The number 3"
     },
     {
      "fa": "جفت عدد (3, 3)",
      "en": "The pair of numbers (3, 3)"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "هر کلید دیکشنری داخل pd.DataFrame چه می‌شود؟",
     "en": "What does each dictionary key become inside pd.DataFrame?"
    },
    "options": [
     {
      "fa": "نام یک سطر",
      "en": "The name of a row"
     },
     {
      "fa": "نام یک ستون",
      "en": "The name of a column"
     },
     {
      "fa": "یک اندیس عددی",
      "en": "A numeric index"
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
     "en": "All lists must have the same length; when one column has two members and another has one, Pandas does not know what the second stock cell should be and raises a ValueError."
    }
   },
   {
    "bad": "pd.DataFrame{'product': ['کتاب']}",
    "why": {
     "fa": "pd.DataFrame یک تابع است و بعد از نامش باید پرانتز بیاید؛ دیکشنری را داخل پرانتز بگذار، نه بلافاصله بعد از نام تابع.",
     "en": "pd.DataFrame is a function and parentheses must come after its name; put the dictionary inside the parentheses, not right after the function name."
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
   "en": "Reading Data from CSV"
  },
  "goal": {
   "fa": "ساختار فایل CSV را بفهمی و با read_csv و StringIO داده را به DataFrame تبدیل کنی.",
   "en": "Understand the CSV format and turn data into a DataFrame with read_csv and StringIO."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "بیشتر داده‌های دنیا در قالبی به نام CSV ذخیره می‌شوند؛ فایلی متنی که در آن هر سطر، یک ردیف جدول است و ستون‌ها با کاما از هم جدا شده‌اند. نامش هم از همین می‌آید: Comma Separated Values یعنی «مقادیر جداشده با کاما». پانداس با تابع read_csv این فایل‌ها را در یک خط به DataFrame تبدیل می‌کند.",
     "en": "Most of the data in the world is stored in a format called CSV: a plain text file where each line is one row of the table and the columns are separated by commas. The name comes from this: Comma Separated Values. Pandas converts such files into a DataFrame in one line with the read_csv function."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "در این درس به‌جای فایل واقعی، متن CSV را داخل خود کد می‌سازیم تا بتوانی همین‌جا بدون دانلود هیچ چیزی تمرین کنی. ابزار StringIO از کتابخانه io متن ما را طوری جلوه می‌دهد که انگار محتوای یک فایل است. در پروژه‌های واقعی فقط آدرس فایل را به read_csv می‌دهی.",
     "en": "In this lesson, instead of a real file, we build the CSV text inside the code itself so you can practise right here without downloading anything. The StringIO tool from the io library makes our text behave exactly like the content of a file. In real projects you only pass the file address to read_csv."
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
     "en": "Pandas read the first line of the text by itself and understood that name, age and city are the column headers; then it numbered the rows and showed the table like any other DataFrame. It is this simplicity of reading that made CSV so popular: plain text that any tool, including Pandas, understands in a moment."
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
     "en": "If your file uses a separator other than a comma, for example a semicolon, write sep=\";\" inside read_csv and Pandas will split the columns correctly. You can adjust this same parameter again whenever the structure of your file changes."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "یک CSV سه‌ردیفی درباره حیوانات باغ وحش بساز با ستون‌های animal و age. جدول را بخوان، چاپ کن و میانگین سن را با round به دو رقم اعشار نشان بده.",
    "en": "Build a three-row CSV about zoo animals with the columns animal and age. Read the table, print it, and show the average age rounded to two decimals with round."
   },
   "hint": {
    "fa": "همان الگوی درس را تکرار کن: StringIO برای متن، pd.read_csv برای خواندن و round(df[\"age\"].mean(), 2) برای میانگین.",
    "en": "Repeat the pattern of the lesson: StringIO for the text, pd.read_csv to read it, and round(df[\"age\"].mean(), 2) for the average."
   },
   "starter": "import pandas as pd\n\n# متن CSV را بنویس، بخوان و میانگین سن را چاپ کن\ncsv_data = StringIO(\"animal,age\\ngiraffe,12\\nzebra,7\\nlion,9\")",
   "solution": "import pandas as pd\nfrom io import StringIO\n\ncsv_data = StringIO(\"animal,age\\ngiraffe,12\\nzebra,7\\nlion,9\")\ndf = pd.read_csv(csv_data)\nprint(df)\nprint(round(df['age'].mean(), 2))",
   "expected": "animal  age\n0  giraffe   12\n1    zebra    7\n2     lion    9\n9.33"
  },
  "quiz": [
   {
    "q": {
     "fa": "فایل CSV از نظر شکل، چیست؟",
     "en": "What is a CSV file in its shape?"
    },
    "options": [
     {
      "fa": "متن ساده‌ای که ستون‌هایش با کاما جدا شده‌اند",
      "en": "Plain text whose columns are separated by commas"
     },
     {
      "fa": "یک عکس از جدول داده",
      "en": "A picture of a data table"
     },
     {
      "fa": "یک فایل صوتی فشرده",
      "en": "A compressed audio file"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام تابع پانداس فایل CSV را می‌خواند؟",
     "en": "Which Pandas function reads a CSV file?"
    },
    "options": [
     {
      "fa": "pd.open_csv",
      "en": "pd.open_csv"
     },
     {
      "fa": "pd.read_csv",
      "en": "pd.read_csv"
     },
     {
      "fa": "pd.load_csv",
      "en": "pd.load_csv"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در این درس StringIO چه کاری می‌کرد؟",
     "en": "What did StringIO do in this lesson?"
    },
    "options": [
     {
      "fa": "نمودار می‌کشید",
      "en": "It drew charts"
     },
     {
      "fa": "فایل را حذف می‌کرد",
      "en": "It deleted the file"
     },
     {
      "fa": "متن را مثل محتوای یک فایل جلوه می‌داد",
      "en": "It made the text behave like file content"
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
     "en": "You must bring StringIO from the io library; if you skip the line from io import StringIO, Python does not recognize it and you get a NameError."
    }
   },
   {
    "bad": "df = pd.read_csv(\"sales.csv\")",
    "why": {
     "fa": "اگر فایل sales.csv کنار کدت وجود نداشته باشد، این خط با خطای FileNotFoundError می‌ایستد؛ اول فایل را بساز یا مسیر درست را بده.",
     "en": "If the file sales.csv does not exist next to your code, this line stops with a FileNotFoundError; create the file first or pass the correct path."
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
   "en": "Selecting Columns"
  },
  "goal": {
   "fa": "یک ستون را به شکل Series و چند ستون را به شکل DataFrame کوچک انتخاب کنی.",
   "en": "Select one column as a Series and several columns as a smaller DataFrame."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی یک جدول داری، معمولاً به همه ستون‌هایش نیاز نداری؛ مثل وقتی که از دفتر نمرات فقط ستون ریاضی را نگاه می‌کنی. برای برداشتن یک ستون، نامش را داخل براکت جلوی نام جدول می‌نویسی: df[\"age\"]. نتیجه یک Series است؛ همان ستون به همراه اندیس‌هایش.",
     "en": "When you have a table you rarely need all of its columns, just like when you look only at the math column of a grade book. To take a single column, write its name inside square brackets after the table name: df[\"age\"]. The result is a Series: the same column together with its index."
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
     "en": "Notice that we used one pair of brackets and the result came out as a Series. If you use two pairs of brackets, you are passing a list of column names, and Pandas returns a smaller DataFrame with exactly those columns in that order. So the rule is simple: one pair means one column, two pairs mean a list of columns."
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
     "en": "The order of columns inside the double brackets is yours to choose; df[[\"city\", \"name\"]] prints the same two columns in the reversed order. Remember that selecting one column with a single pair of brackets gives you a Series, not a DataFrame."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از جدول فروشگاه، دو ستون product و price را با هم انتخاب کن و چاپ کن.",
    "en": "From the shop table select the two columns product and price together and print them."
   },
   "hint": {
    "fa": "دو جفت براکت لازم است: ستون‌ها را داخل یک لیست بگذار مثل df[[\"product\", \"price\"]].",
    "en": "You need two pairs of brackets: put the columns in a list like df[[\"product\", \"price\"]]."
   },
   "starter": "import pandas as pd\n\n# دو ستون را با دو جفت براکت انتخاب کن\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر'], 'price': [25000, 3000, 15000], 'stock': [10, 50, 25]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({\n    'product': ['کتاب', 'مداد', 'دفتر'],\n    'price': [25000, 3000, 15000],\n    'stock': [10, 50, 25]\n})\nprint(df[['product', 'price']])",
   "expected": "product  price\n0    کتاب  25000\n1    مداد   3000\n2    دفتر  15000"
  },
  "quiz": [
   {
    "q": {
     "fa": "خروجی df[\"age\"] از چه نوعی است؟",
     "en": "What is the type of df[\"age\"]?"
    },
    "options": [
     {
      "fa": "DataFrame",
      "en": "DataFrame"
     },
     {
      "fa": "Series",
      "en": "Series"
     },
     {
      "fa": "لیست پایتونی",
      "en": "A Python list"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "برای انتخاب چند ستون با هم کدام نوشتار درست است؟",
     "en": "Which syntax is correct for selecting several columns together?"
    },
    "options": [
     {
      "fa": "df(name, city)",
      "en": "df(name, city)"
     },
     {
      "fa": "df[\"name\", \"city\"]",
      "en": "df[\"name\", \"city\"]"
     },
     {
      "fa": "df[[\"name\", \"city\"]]",
      "en": "df[[\"name\", \"city\"]]"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اگر df[[\"city\", \"name\"]] بنویسی چه اتفاقی می‌افتد؟",
     "en": "What happens if you write df[[\"city\", \"name\"]]?"
    },
    "options": [
     {
      "fa": "دو ستون با ترتیب city و name چاپ می‌شوند",
      "en": "The two columns print in the order city and name"
     },
     {
      "fa": "پانداس خطا می‌دهد",
      "en": "Pandas raises an error"
     },
     {
      "fa": "فقط ستون city برگردانده می‌شود",
      "en": "Only the city column is returned"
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
     "en": "The column name must be a string in quotes; without quotes Python treats it as a variable called name and you get a NameError."
    }
   },
   {
    "bad": "df['Age']",
    "why": {
     "fa": "نام ستون‌ها به بزرگی و کوچکی حروف حساس است؛ اگر ستون تو age باشد، Age پیدا نمی‌شود و خطای KeyError می‌گیری.",
     "en": "Column names are case sensitive; if your column is age, then Age is not found and you get a KeyError."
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
   "en": "Selecting Rows with loc and iloc"
  },
  "goal": {
   "fa": "فرق برچسب اندیس و شماره جایگاه را بفهمی و با loc و iloc سطر و خانه دلخواه را برداری.",
   "en": "Understand the difference between an index label and a position number, and take any row or cell with loc and iloc."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "برای برداشتن یک سطر از جدول دو کلید طلایی داریم: loc و iloc. loc با «برچسب اندیس» کار می‌کند و iloc با «شماره جایگاه» که از صفر شمرده می‌شود. وقتی جدول اندیس پیش‌فرض یعنی 0 و 1 و 2 دارد، این دو شبیه هم به نظر می‌رسند؛ پس این‌جا جدولی با برچسب‌های حرفی a و b و c می‌سازیم تا فرق‌شان را واضح ببینی.",
     "en": "To take a row out of the table we have two golden keys: loc and iloc. loc works with the index label, while iloc works with the position number counted from zero. When a table uses the default index 0, 1, 2 the two look identical, so here we build a table with letter labels a, b, c to see the difference clearly."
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
     "en": "With loc we asked for the label b and got Sara; with iloc we asked for position zero and got Ali. A single row of a table comes out as a Series whose name is the row label. Keep this sentence in your head: loc is for labels, iloc is for numbers."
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
     "en": "A simple rule: loc for labels and iloc for numbers. When your table has the default numeric index both give the same row, but build the right habit from the start so you do not make mistakes later."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از جدول درس، سطرِ برچسب c را با loc و سطرِ جایگاه 1 را با iloc چاپ کن.",
    "en": "From the lesson table print the row with label c using loc and the row at position 1 using iloc."
   },
   "hint": {
    "fa": "برچسب داخل کوتیشن می‌آید: df.loc[\"c\"] ولی شماره جایگاه بدون کوتیشن است: df.iloc[1].",
    "en": "Labels go inside quotes: df.loc[\"c\"], while position numbers go without quotes: df.iloc[1]."
   },
   "starter": "import pandas as pd\n\n# با loc برچسب و با iloc شماره جایگاه را بده\ndf = pd.DataFrame({'name': ['علی', 'سارا', 'رضا'], 'age': [25, 30, 28]}, index=['a', 'b', 'c'])",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'name': ['علی', 'سارا', 'رضا'], 'age': [25, 30, 28]}, index=['a', 'b', 'c'])\nprint(df.loc['c'])\nprint(df.iloc[1])",
   "expected": "name    رضا\nage      28\nName: c, dtype: object\nname    سارا\nage       30\nName: b, dtype: object"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام یک با برچسب اندیس کار می‌کند؟",
     "en": "Which one works with the index label?"
    },
    "options": [
     {
      "fa": "iloc",
      "en": "iloc"
     },
     {
      "fa": "loc",
      "en": "loc"
     },
     {
      "fa": "sort_values",
      "en": "sort_values"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "خروجی df.iloc[2, 0] در جدول این درس چیست؟",
     "en": "What is df.iloc[2, 0] in the table of this lesson?"
    },
    "options": [
     {
      "fa": "رضا",
      "en": "Reza"
     },
     {
      "fa": "عدد 28",
      "en": "The number 28"
     },
     {
      "fa": "برچسب c",
      "en": "The label c"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در برش با loc مثل df.loc[\"a\":\"c\"] برچسب پایانی چه سرنوشتی دارد؟",
     "en": "In a loc slice like df.loc[\"a\":\"c\"], what happens to the end label?"
    },
    "options": [
     {
      "fa": "کنار گذاشته می‌شود",
      "en": "It is left out"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "It raises an error"
     },
     {
      "fa": "خودش هم داخل نتیجه می‌آید",
      "en": "It is included in the result too"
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
     "en": "In this table the index labels are letters like a and b; the number 0 is not a label and you get a KeyError. Use iloc for a numeric position."
    }
   },
   {
    "bad": "df.iloc['b']",
    "why": {
     "fa": "iloc فقط عدد جایگاه می‌پذیرد؛ رشته b را نمی‌فهمد و خطا می‌دهد. برچسب‌ها مال loc هستند.",
     "en": "iloc only accepts a position number; it does not understand the string b and raises an error. Labels belong to loc."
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
   "en": "Filtering Rows with a Condition"
  },
  "goal": {
   "fa": "سطرهایی را که شرطی را برآورده می‌کنند جدا کنی و دو شرط را با & ترکیب کنی.",
   "en": "Pick the rows that satisfy a condition and combine two conditions with &."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "قدرت اصلی پانداس این است که می‌توانی به آن بگویی: فقط سطرهایی را بده که یک شرط را دارند؛ مثل وقتی که از لیست کلاس فقط بچه‌های بالای ۱۸ سال را می‌خواهی. کافی است شرط را داخل براکت بنویسی: df[df[\"age\"] >= 25]. پانداس هر سطر را جداگانه آزمایش می‌کند و فقط سطرهای قبول‌شده را برمی‌گرداند.",
     "en": "The real power of Pandas is that you can tell it: give me only the rows that meet a condition, like picking only the students older than eighteen from a class list. You just write the condition inside the brackets: df[df[\"age\"] >= 25]. Pandas tests every row one by one and returns only the accepted rows."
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
     "en": "See what happened: Maryam with age 22 disappeared because her row failed the test, and the other three rows passed. The index numbers stayed with their own rows so you always know where each row came from. You will use this df[condition] pattern every single day with data."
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
     "en": "To combine two conditions use & for and and | for or, and put each condition inside its own parentheses. Using the Python words and and or inside a Pandas filter raises an error."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از جدول کالاها فقط سطرهایی را نگه دار که قیمت‌شان کمتر از 20000 است و چاپ کن.",
    "en": "Keep only the rows of the products table whose price is below 20000 and print them."
   },
   "hint": {
    "fa": "شرط را داخل براکت جدول بنویس: df[df[\"price\"] < 20000].",
    "en": "Write the condition inside the table brackets: df[df[\"price\"] < 20000]."
   },
   "starter": "import pandas as pd\n\n# فقط کالاهای ارزان را فیلتر کن\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر', 'کیف'], 'price': [25000, 3000, 15000, 45000]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر', 'کیف'], 'price': [25000, 3000, 15000, 45000]})\ncheap = df[df['price'] < 20000]\nprint(cheap)",
   "expected": "product  price\n1    مداد   3000\n2    دفتر  15000"
  },
  "quiz": [
   {
    "q": {
     "fa": "df[df[\"age\"] > 20] چه چیزی برمی‌گرداند؟",
     "en": "What does df[df[\"age\"] > 20] return?"
    },
    "options": [
     {
      "fa": "فقط ستون age",
      "en": "Only the age column"
     },
     {
      "fa": "سطرهایی که سن‌شان بیشتر از 20 است",
      "en": "The rows whose age is above 20"
     },
     {
      "fa": "همان جدول بدون هیچ تغییری",
      "en": "The same table with no change"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "برای ترکیب دو شرط در فیلتر پانداس چه می‌نویسی؟",
     "en": "What do you write to combine two conditions in a Pandas filter?"
    },
    "options": [
     {
      "fa": "کلمه and بین دو شرط",
      "en": "The word and between the two conditions"
     },
     {
      "fa": "علامت + بین دو شرط",
      "en": "The plus sign between the two conditions"
     },
     {
      "fa": "علامت & با پرانتز دور هر شرط",
      "en": "The & sign with parentheses around each condition"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "عبارت df[\"age\"] >= 25 به تنهایی چه چیزی می‌سازد؟",
     "en": "What does the expression df[\"age\"] >= 25 build by itself?"
    },
    "options": [
     {
      "fa": "یک جدول جدید",
      "en": "A new table"
     },
     {
      "fa": "یک رشته درست و نادرست برای هر سطر",
      "en": "A series of true and false for every row"
     },
     {
      "fa": "میانگین سن‌ها",
      "en": "The average of the ages"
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
     "en": "In a Pandas filter you must use & and not the word and; Python does not know how to combine the truth values of a whole column and raises an error."
    }
   },
   {
    "bad": "df[df['age' >= 25]]",
    "why": {
     "fa": "اینجا مقایسه بین رشته age و عدد 25 انجام شده، نه بین مقادیر ستون؛ پایتون خطای TypeError می‌دهد. شرط باید روی خود ستون نوشته شود: df[\"age\"] >= 25.",
     "en": "Here the string age is compared with the number 25, not the column values; Python raises a TypeError. The condition must be written on the column itself: df[\"age\"] >= 25."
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
   "en": "Sorting with sort_values"
  },
  "goal": {
   "fa": "جدول را بر اساس یک ستون از کوچک به بزرگ یا برعکس مرتب کنی و اندیس را از نو بسازی.",
   "en": "Sort a table by one column in either direction and rebuild the index afterwards."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "گاهی می‌خواهی جدول را مثل لیست دانش‌آموزان بر اساس نمره مرتب کنی؛ از کم به زیاد یا برعکس. تابع sort_values این کار را می‌کند: فقط نام ستون را به آن بده. پانداس سطرها را با هم جابه‌جا می‌کند تا نمره علی همیشه با خود علی بماند؛ هیچ‌وقت داده‌ها از هم جدا نمی‌شوند.",
     "en": "Sometimes you want the table ordered like a class list sorted by grade, from smallest to largest or the other way. The sort_values function does this: just give it the column name. Pandas moves the rows together so the grade of Ali always stays glued to Ali himself; the data never gets separated."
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
     "en": "Look at the numbers on the left: they are now 1, 3, 0, 2. The index is the identity card of each row and travels with it during sorting. If you want fresh tidy numbers from zero, call reset_index with drop=True after sorting, exactly like the next block."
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
     "en": "The parameter ascending=False sorts from large to small. To sort by several columns at once, pass a list of names like sort_values([\"city\", \"score\"])."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "کالاها را بر اساس ستون price از گران‌ترین به ارزان‌ترین مرتب کن و چاپ کن.",
    "en": "Sort the products by the price column from the most expensive to the cheapest and print them."
   },
   "hint": {
    "fa": "به ascending=False نیاز داری تا جهت مرتب‌سازی برعکس شود.",
    "en": "You need ascending=False to reverse the sort direction."
   },
   "starter": "import pandas as pd\n\n# کالاها را از گران به ارزان مرتب کن\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر'], 'price': [25000, 3000, 15000]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر'], 'price': [25000, 3000, 15000]})\nprint(df.sort_values('price', ascending=False))",
   "expected": "product  price\n0    کتاب  25000\n2    دفتر  15000\n1    مداد   3000"
  },
  "quiz": [
   {
    "q": {
     "fa": "df.sort_values(\"score\") به‌صورت پیش‌فرض چطور مرتب می‌کند؟",
     "en": "How does df.sort_values(\"score\") sort by default?"
    },
    "options": [
     {
      "fa": "از کوچک به بزرگ",
      "en": "From small to large"
     },
     {
      "fa": "از بزرگ به کوچک",
      "en": "From large to small"
     },
     {
      "fa": "به ترتیب الفبای ستون‌ها",
      "en": "Alphabetically by the columns"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "بعد از sort_values شماره‌های کنار سطرها چه می‌شوند؟",
     "en": "What happens to the numbers beside the rows after sort_values?"
    },
    "options": [
     {
      "fa": "از صفر دوباره شمرده می‌شوند",
      "en": "They are counted again from zero"
     },
     {
      "fa": "خالی می‌شوند",
      "en": "They become empty"
     },
     {
      "fa": "با سطر خودشان جابه‌جا می‌شوند چون اندیس هر سطر هستند",
      "en": "They move with their own rows because they are the row index"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "برای دیدن گران‌ترین کالاها در بالای جدول چه می‌نویسی؟",
     "en": "What do you write to see the most expensive products at the top?"
    },
    "options": [
     {
      "fa": "sort_values(\"price\", ascending=False)",
      "en": "sort_values(\"price\", ascending=False)"
     },
     {
      "fa": "sort_values(\"price\")",
      "en": "sort_values(\"price\")"
     },
     {
      "fa": "sort_values(-\"price\")",
      "en": "sort_values(-\"price\")"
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
     "en": "The column name must be a string in quotes: sort_values(\"price\"). Without quotes Python treats price as an unknown variable and you get a NameError."
    }
   },
   {
    "bad": "df.sort_values('price', descending=True)",
    "why": {
     "fa": "نام پارامتر درست ascending است نه descending؛ برای برعکس کردن بنویس ascending=False. پارامتر ناشناخته خطای TypeError می‌دهد.",
     "en": "The correct parameter is named ascending, not descending; to reverse the order write ascending=False. An unknown parameter raises a TypeError."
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
   "en": "Grouping with groupby"
  },
  "goal": {
   "fa": "سطرها را بر اساس یک ستون گروه کنی و برای هر گروه جمع یا میانگین حساب کنی.",
   "en": "Group rows by one column and compute a sum or mean for every group."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "فرض کن یک مغازه کوچک داری و چند فروشنده؛ آخر ماه می‌خواهی بدانی هر نفر چقدر فروخته. حساب کردن دستی این‌ها خسته‌کننده و پر از اشتباه است. متد groupby همه کار را می‌کند: سطرها را بر اساس مقدار یک ستون در گروه‌ها جمع می‌کند و بعد روی هر گروه یک محاسبه انجام می‌دهد، مثل جمع فروش هر فروشنده.",
     "en": "Imagine you have a small shop with several sellers, and at the end of the month you want to know how much each one sold. Doing it by hand is tiring and full of mistakes. The groupby method does the whole job: it collects the rows into groups by the value of one column and then runs a calculation on each group, like the total of each seller."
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
     "en": "groupby works in three short steps: first it breaks the rows and gives every seller a group; then it applies the calculation, here sum, on every group; finally it stacks the group results side by side into one tidy Series. This three-beat pattern has a famous name: split, apply, combine."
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
     "en": "Do not forget that groupby alone computes nothing; you must say which column and which function, like groupby(\"seller\")[\"amount\"].sum(). Writing only sales.groupby(\"seller\") leaves an unfinished object that prints nothing useful."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با groupby جمع فروش هر فروشنده را حساب کن و چاپ کن.",
    "en": "Use groupby to compute the total sales of every seller and print the result."
   },
   "hint": {
    "fa": "الگو: sales.groupby(\"seller\")[\"amount\"].sum() یعنی گروه بر اساس فروشنده و جمع روی ستون amount.",
    "en": "The pattern: sales.groupby(\"seller\")[\"amount\"].sum() means group by seller and sum the amount column."
   },
   "starter": "import pandas as pd\n\n# سطرها را بر اساس seller گروه کن و جمع بزن\nsales = pd.DataFrame({'seller': ['علی', 'سارا', 'علی', 'رضا'], 'amount': [100, 200, 150, 300]})",
   "solution": "import pandas as pd\n\nsales = pd.DataFrame({'seller': ['علی', 'سارا', 'علی', 'رضا'], 'amount': [100, 200, 150, 300]})\nprint(sales.groupby('seller')['amount'].sum())",
   "expected": "seller\nرضا     300\nسارا    200\nعلی     250\nName: amount, dtype: int64"
  },
  "quiz": [
   {
    "q": {
     "fa": "sales.groupby(\"seller\") به تنهایی چه چیزی می‌دهد؟",
     "en": "What does sales.groupby(\"seller\") give you alone?"
    },
    "options": [
     {
      "fa": "جدول نهایی جمع‌شده",
      "en": "The final summed table"
     },
     {
      "fa": "یک شی گروه‌بندی‌شده نیمه‌کاره که باید روی آن محاسبه کنی",
      "en": "An unfinished grouped object you must calculate on"
     },
     {
      "fa": "پیام خطا",
      "en": "An error message"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در sales.groupby(\"seller\")[\"amount\"].sum() نقش ستون seller چیست؟",
     "en": "In sales.groupby(\"seller\")[\"amount\"].sum() what is the role of the seller column?"
    },
    "options": [
     {
      "fa": "ستونی که جمع می‌شود",
      "en": "The column that gets summed"
     },
     {
      "fa": "نام اندیس خروجی",
      "en": "The name of the output index"
     },
     {
      "fa": "کلید گروه‌بندی سطرها",
      "en": "The key that groups the rows"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اگر به‌جای sum تابع mean را صدا بزنی چه می‌گیری؟",
     "en": "If you call mean instead of sum, what do you get?"
    },
    "options": [
     {
      "fa": "جمع هر گروه",
      "en": "The sum of every group"
     },
     {
      "fa": "میانگین هر گروه",
      "en": "The mean of every group"
     },
     {
      "fa": "تعداد سطرهای هر گروه",
      "en": "The number of rows in every group"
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
     "en": "Grouping alone performs no calculation; you must call a function like sum or mean on the chosen column to see numbers. Printing it directly only shows a GroupBy object."
    }
   },
   {
    "bad": "sales.groupby()['amount'].sum()",
    "why": {
     "fa": "داخل پرانتز groupby باید نام ستون گروه‌بندی بیاید؛ بدون آن پانداس نمی‌داند بر اساس چه گروه کند و خطای TypeError می‌دهد.",
     "en": "The groupby parentheses must contain the name of the grouping column; without it Pandas does not know what to group by and raises a TypeError."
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
   "en": "Aggregation Functions: sum, mean, count and agg"
  },
  "goal": {
   "fa": "مفهوم تجمیع را بفهمی و با توابع آماده و agg چند خلاصه را یکجا بگیری.",
   "en": "Understand aggregation and grab several summaries at once with ready functions and agg."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "تجمیع یعنی گرفتن چند عدد و خلاصه‌کردن آن‌ها در یک عدد: وقتی میانگین نمره‌های کلاس را می‌گیری، یک عدد به دست می‌آید که وضع کل کلاس را نشان می‌دهد. پانداس توابع تجمیعی آماده دارد: sum جمع می‌زند، mean میانگین می‌گیرد، max و min بیشترین و کمترین را پیدا می‌کنند و count تعداد مقدارهای موجود و غیر خالی را می‌شمارد.",
     "en": "Aggregation means taking many numbers and squeezing them into one summary: when you average the grades of a class, one single number appears that describes the whole class. Pandas ships with ready aggregation functions: sum adds, mean averages, max and min find the extremes, and count tells how many non-empty values exist."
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
     "en": "From four price numbers came three summaries: 88000 is the total of all prices, 22000.0 is the average and 4 is the count. Note that count is not len; count counts values that really exist, and when some cells are empty the two can differ."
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
     "en": "The agg method accepts a list of function names and answers all of them at once: agg([\"mean\", \"sum\"]). This small table is exactly what managers love to see at the top of a report."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای ستون quantity کمترین و بیشترین را با agg بگیر و میانگین را جدا با round به دو رقم اعشار چاپ کن.",
    "en": "Get the minimum and maximum of the quantity column with agg, and print the mean separately rounded to two decimals with round."
   },
   "hint": {
    "fa": "برای چند تابع از agg([\"min\", \"max\"]) استفاده کن و برای میانگین از round(df[\"quantity\"].mean(), 2).",
    "en": "For several functions use agg([\"min\", \"max\"]) and for the mean use round(df[\"quantity\"].mean(), 2)."
   },
   "starter": "import pandas as pd\n\n# با agg چند خلاصه را یکجا بگیر\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر'], 'quantity': [10, 50, 25]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'product': ['کتاب', 'مداد', 'دفتر'], 'quantity': [10, 50, 25]})\nprint(df['quantity'].agg(['min', 'max']))\nprint(round(df['quantity'].mean(), 2))",
   "expected": "min    10\nmax    50\nName: quantity, dtype: int64\n28.33"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام تابع تعداد مقدارهای موجود و غیر خالی را می‌شمارد؟",
     "en": "Which function counts the existing non-empty values?"
    },
    "options": [
     {
      "fa": "sum",
      "en": "sum"
     },
     {
      "fa": "count",
      "en": "count"
     },
     {
      "fa": "mean",
      "en": "mean"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "میانگین ستون price را چطور می‌گیری؟",
     "en": "How do you take the mean of the price column?"
    },
    "options": [
     {
      "fa": "df.mean(\"price\")",
      "en": "df.mean(\"price\")"
     },
     {
      "fa": "df[\"price\"].sum()",
      "en": "df[\"price\"].sum()"
     },
     {
      "fa": "df[\"price\"].mean()",
      "en": "df[\"price\"].mean()"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "خروجی agg([\"sum\", \"max\"]) چه شکلی است؟",
     "en": "What shape is the output of agg([\"sum\", \"max\"])?"
    },
    "options": [
     {
      "fa": "یک عدد تنها",
      "en": "A single number"
     },
     {
      "fa": "یک Series با یک سطر برای هر تابع",
      "en": "A Series with one row per function"
     },
     {
      "fa": "همان جدول اولیه بدون تغییر",
      "en": "The original table unchanged"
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
     "en": "Several functions must be passed inside one list: agg([\"sum\", \"max\"]). Passing two separate strings raises a TypeError."
    }
   },
   {
    "bad": "df['name'].mean()",
    "why": {
     "fa": "میانگین گرفتن از ستون متنی بی‌معناست و خطا یا نتیجه بی‌ربط می‌دهد؛ توابع تجمیعی عددی را روی ستون‌های عددی صدا بزن.",
     "en": "Taking the mean of a text column is meaningless and gives an error or a strange result; call numeric aggregation functions on numeric columns."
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
   "en": "Missing Values: isna, fillna and dropna"
  },
  "goal": {
   "fa": "جاهای خالی را پیدا کنی و بین پر کردن با fillna و حذف با dropna انتخاب کنی.",
   "en": "Find the empty cells and choose between filling them with fillna or dropping rows with dropna."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "داده‌های واقعی همیشه سوراخ‌سوراخ‌اند: دانش‌آموزی امتحان را از دست داده، مشتری‌ای شماره تلفنش را ننوشته. پانداس این جاهای خالی را با نشان NaN علامت می‌زند که خلاصه Not a Number یعنی «عدم عدد» است. اول باید بدانی سوراخ‌ها کجایند: تابع isna برای هر خانه درست یا نادرست می‌دهد و اگر آن را جمع کنی، تعداد خانه‌های خالی هر ستون را می‌بینی.",
     "en": "Real data always has holes: a student who missed the exam, a customer who did not leave a phone number. Pandas marks these holes with the sign NaN, short for Not a Number. First you must know where the holes are: isna answers true or false for every cell, and if you sum it, you get the number of empty cells per column."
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
     "en": "The output says the name column has no empty cells and the age column has exactly one. The None we wrote inside the list was quietly turned into NaN by Pandas. There are two cures: fill the hole with fillna or throw the whole row away with dropna; you see both in the next block."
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
     "en": "Choosing between fillna and dropna depends on the data. If empty cells are few, dropna is fast but throws rows away, while filling a numeric column with its mean keeps every row and is usually the safer choice."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "خانه‌های خالی ستون score را با صفر پر کن و سپس جمع ستون پرشده را چاپ کن.",
    "en": "Fill the empty cells of the score column with zero, then print the sum of the filled column."
   },
   "hint": {
    "fa": "ستون پرشده را با df[\"score\"].fillna(0) بگیر و بعد با sum جمعش کن.",
    "en": "Take the filled column with df[\"score\"].fillna(0) and then add it up with sum."
   },
   "starter": "import pandas as pd\n\n# خالی‌های ستون score را با صفر پر کن\ndf = pd.DataFrame({'name': ['علی', 'سارا', 'رضا'], 'score': [18, None, 20]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'name': ['علی', 'سارا', 'رضا'], 'score': [18, None, 20]})\nfilled = df['score'].fillna(0)\nprint(filled)\nprint(filled.sum())",
   "expected": "0    18.0\n1     0.0\n2    20.0\nName: score, dtype: float64\n38.0"
  },
  "quiz": [
   {
    "q": {
     "fa": "پانداس خانه‌های خالی را با چه نشانی نشان می‌دهد؟",
     "en": "How does Pandas mark empty cells?"
    },
    "options": [
     {
      "fa": "با عدد 0",
      "en": "With the number 0"
     },
     {
      "fa": "با NaN",
      "en": "With NaN"
     },
     {
      "fa": "با عدد 1-",
      "en": "With the number -1"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "df.dropna() دقیقاً چه می‌کند؟",
     "en": "What exactly does df.dropna() do?"
    },
    "options": [
     {
      "fa": "خالی‌ها را با میانگین پر می‌کند",
      "en": "It fills empties with the mean"
     },
     {
      "fa": "همه ستون‌ها را پاک می‌کند",
      "en": "It clears all columns"
     },
     {
      "fa": "سطرهایی که مقدار خالی دارند را حذف می‌کند",
      "en": "It removes rows that contain a missing value"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "df.isna().sum() به تو چه می‌گوید؟",
     "en": "What does df.isna().sum() tell you?"
    },
    "options": [
     {
      "fa": "جمع مقادیر هر ستون",
      "en": "The sum of each column"
     },
     {
      "fa": "تعداد خانه‌های خالی هر ستون",
      "en": "The number of empty cells per column"
     },
     {
      "fa": "میانگین هر ستون",
      "en": "The mean of each column"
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
     "en": "Inside fillna you must pass a real value like 0 or the computed mean of the column; the string mean just writes the word mean into the cells."
    }
   },
   {
    "bad": "df[df['age'] == None]",
    "why": {
     "fa": "NaN با هیچ مقداری حتی خودش برابر نیست؛ برای پیدا کردن خالی‌ها از isna استفاده کن نه از == None، وگرنه هیچ سطری پیدا نمی‌شود.",
     "en": "NaN equals nothing, not even itself; to find the empty cells use isna instead of == None, otherwise no rows are found."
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
   "en": "Project: Analyzing Sales Data"
  },
  "goal": {
   "fa": "همه مهارت‌های دوره را روی یک جدول فروش واقعی‌نما اجرا کنی و یک گزارش سه‌خطی بسازی.",
   "en": "Apply every skill of the course to a realistic sales table and build a three-line report."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "زمان آن رسیده که همه تکه‌های پازل را کنار هم بگذاری! تصور کن صاحب یک فروشگاه کوچک لوازم دیجیتال هستی و این جدول فروش هفته‌ات است: نام کالا، قیمت هر واحد و تعداد فروش. می‌خواهی بدانی کدام کالا بیشترین درآمد را ساخته، جمع پول‌ها چقدر است و میانگین قیمت چند بوده.",
     "en": "Time to put all the puzzle pieces together! Imagine you own a small digital gadgets shop and this is your weekly sales table: product name, unit price and quantity sold. You want to know which product earned the most, how much money came in total, and what the average price was."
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
     "en": "The revenue column did not exist in the data; we built it ourselves by multiplying price by quantity, and Pandas did the multiplication row by row in one short line. Such a column is called a derived column and it is one of the most useful tricks in daily data work."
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
     "en": "These few lines already form a complete management report; in real projects you would only read the table from a file first. You can also rank the products with sort_values(\"revenue\", ascending=False) and put the best earners at the top of the report."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "گزارش سه‌خطی بساز: نام پرفروش‌ترین کالا بر اساس quantity، جمع کل درآمد و میانگین quantity با round به دو رقم اعشار.",
    "en": "Build a three-line report: the name of the best-selling product by quantity, the total revenue, and the mean of quantity rounded to two decimals with round."
   },
   "hint": {
    "fa": "برای پرفروش‌ترین از idxmax استفاده کن: sales.loc[sales[\"quantity\"].idxmax(), \"product\"].",
    "en": "For the best seller use idxmax: sales.loc[sales[\"quantity\"].idxmax(), \"product\"]."
   },
   "starter": "import pandas as pd\n\n# ستون درآمد را بساز و سه گزارش چاپ کن\nsales = pd.DataFrame({'product': ['لپ تاپ', 'گوشی', 'تبلت'], 'price': [45, 22, 18], 'quantity': [4, 10, 6]})",
   "solution": "import pandas as pd\n\nsales = pd.DataFrame({'product': ['لپ تاپ', 'گوشی', 'تبلت'], 'price': [45, 22, 18], 'quantity': [4, 10, 6]})\nsales['revenue'] = sales['price'] * sales['quantity']\nprint(sales.loc[sales['quantity'].idxmax(), 'product'])\nprint(sales['revenue'].sum())\nprint(round(sales['quantity'].mean(), 2))",
   "expected": "گوشی\n508\n6.67"
  },
  "quiz": [
   {
    "q": {
     "fa": "sales[\"price\"] * sales[\"quantity\"] چه چیزی می‌سازد؟",
     "en": "What does sales[\"price\"] * sales[\"quantity\"] build?"
    },
    "options": [
     {
      "fa": "یک عدد تنها",
      "en": "A single number"
     },
     {
      "fa": "خطا، چون ستون‌ها عدد نیستند",
      "en": "An error, because the columns are not numbers"
     },
     {
      "fa": "یک ستون تازه که خانه‌به‌خانه ضرب شده است",
      "en": "A new column multiplied cell by cell"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "تابع idxmax چه چیزی برمی‌گرداند؟",
     "en": "What does idxmax return?"
    },
    "options": [
     {
      "fa": "اندیس سطری که بیشترین مقدار را دارد",
      "en": "The index of the row holding the largest value"
     },
     {
      "fa": "خود مقدار بیشینه",
      "en": "The maximum value itself"
     },
     {
      "fa": "تعداد سطرهای جدول",
      "en": "The number of table rows"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "برای چیدن کالاها از پردرآمدترین به کم‌درآمدترین چه می‌نویسی؟",
     "en": "What do you write to rank products from highest to lowest revenue?"
    },
    "options": [
     {
      "fa": "sales.sort_values(\"revenue\")",
      "en": "sales.sort_values(\"revenue\")"
     },
     {
      "fa": "sales.sort_values(\"revenue\", ascending=False)",
      "en": "sales.sort_values(\"revenue\", ascending=False)"
     },
     {
      "fa": "sales.order(\"revenue\")",
      "en": "sales.order(\"revenue\")"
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
     "en": "Two strings cannot be multiplied together in Python and you get a TypeError; you must multiply the numeric columns of the table themselves, not their names."
    }
   },
   {
    "bad": "sales.loc[sales['revenue'].max(), 'product']",
    "why": {
     "fa": "max خودِ مقدار بیشینه را می‌دهد که اندیس نیست؛ idxmax جایگاه بیشینه را می‌دهد. با max پانداس دنبال سطری با برچسب 220 می‌گردد و پیدا نمی‌کند.",
     "en": "max gives the maximum value itself, which is not an index; idxmax gives the position of the maximum. With max, Pandas looks for a row labeled 220 and does not find one."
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
   "en": "Combining Tables with merge and concat"
  },
  "goal": {
   "fa": "دو جدول را روی یک ستون مشترک با merge بدوزی و چند جدول را با concat روی هم بچینی.",
   "en": "Stitch two tables on a shared column with merge and stack several tables with concat."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "در دنیای واقعی داده‌ها تقریباً هرگز در یک جدول تنها زندگی نمی‌کنند: مشتری‌ها در یک فایل‌اند و سفارش‌هایشان در فایل دیگر. قبل از تحلیل باید تکه‌ها را به هم بدوزی، مثل چسباندن دو ورق کاغذ لبه‌به‌لبه. دو ابزار اصلی داری: merge دو جدول را روی یک ستون مشترک به هم می‌دوزد و concat جدول‌ها را روی هم می‌چیند.",
     "en": "In the real world data almost never lives in one single table: customers sit in one file and their orders in another. Before analyzing you must stitch the pieces together, like gluing two sheets of paper edge to edge. You have two main tools: merge stitches two tables on a shared column, and concat stacks tables on top of each other."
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
     "en": "The on=\"id\" parameter told merge which column is the shared edge: for id 1 it brought the name Ali from the first table and the total 150 from the second, and the two halves became one complete row. This matching of rows is the daily bread of every data analyst."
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
     "en": "Without ignore_index=True, concat keeps the old row numbers and you may see repeated indexes in the result. In merge the default is that a row appears only when its key exists in both tables; you can change that behaviour with how=\"left\" or how=\"outer\"."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "دو جدول نمره ریاضی و علوم را روی ستون مشترک name به هم بدوز و چاپ کن.",
    "en": "Stitch the math and science score tables together on the shared column name and print the result."
   },
   "hint": {
    "fa": "هر دو جدول ستون name دارند؛ پس کافی است pd.merge(math, science, on=\"name\") بنویسی.",
    "en": "Both tables have a name column, so it is enough to write pd.merge(math, science, on=\"name\")."
   },
   "starter": "import pandas as pd\n\n# دو جدول را روی ستون مشترک name به هم بدوز\nmath = pd.DataFrame({'name': ['علی', 'سارا'], 'math': [18, 15]})",
   "solution": "import pandas as pd\n\nmath = pd.DataFrame({'name': ['علی', 'سارا'], 'math': [18, 15]})\nscience = pd.DataFrame({'name': ['علی', 'سارا'], 'science': [17, 19]})\nmerged = pd.merge(math, science, on='name')\nprint(merged)",
   "expected": "name  math  science\n0   علی    18       17\n1  سارا    15       19"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام تابع دو جدول را روی یک ستون مشترک به هم می‌دوزد؟",
     "en": "Which function stitches two tables on a shared column?"
    },
    "options": [
     {
      "fa": "pd.merge",
      "en": "pd.merge"
     },
     {
      "fa": "pd.concat",
      "en": "pd.concat"
     },
     {
      "fa": "pd.pivot_table",
      "en": "pd.pivot_table"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "پارامتر on=\"id\" در merge چه کاری می‌کند؟",
     "en": "What does the on=\"id\" parameter do in merge?"
    },
    "options": [
     {
      "fa": "می‌گوید چند سطر بیاید",
      "en": "It says how many rows to bring"
     },
     {
      "fa": "ستون id را حذف می‌کند",
      "en": "It deletes the id column"
     },
     {
      "fa": "می‌گوید ردیف‌ها بر اساس کدام ستون جفت شوند",
      "en": "It says on which column the rows are matched"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "pd.concat([t1, t2]) جدول‌ها را چگونه کنار هم می‌گذارد؟",
     "en": "How does pd.concat([t1, t2]) put tables together?"
    },
    "options": [
     {
      "fa": "ستون‌هایشان را کنار هم می‌گذارد",
      "en": "It places their columns side by side"
     },
     {
      "fa": "سطرهایشان را روی هم می‌چیند",
      "en": "It stacks their rows on top of each other"
     },
     {
      "fa": "فقط جدول اول را برمی‌گرداند",
      "en": "It returns only the first table"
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
     "en": "on must name a column that exists in both tables; if orders has no name column you get a KeyError. Choose the correct shared column."
    }
   },
   {
    "bad": "pd.concat([part1, part2], axis=1)",
    "why": {
     "fa": "با axis=1 جدول‌ها ستونی کنار هم می‌چسبند و اندیس‌هایشان جفت می‌شود؛ اگر سطرها جور نباشند خانه‌های خالی NaN می‌گیری. برای چیدن سطر روی سطر از پیش‌فرض axis=0 استفاده کن.",
     "en": "With axis=1 the tables glue side by side as columns and their indexes are matched; if the rows do not correspond you get NaN holes. To stack rows on rows keep the default axis=0."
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
   "en": "Pivot Tables with pivot_table"
  },
  "goal": {
   "fa": "داده بلند را به جدول خلاصه سطر-ستون تبدیل کنی و خانه‌های خالی را با fill_value مدیریت کنی.",
   "en": "Turn long data into a compact rows-versus-columns summary and handle empty cells with fill_value."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "جدول محوری همان جدولی است که شاید در اکسل دیده‌ای: داده‌های بلند و دراز را فشرده می‌کند و مثل جدول ضرب می‌چیند؛ یک ویژگی در سطرها، یکی در ستون‌ها و یک محاسبه در خانه‌ها. با یک نگاه، فروش هر شهر در هر فصل را می‌بینی.",
     "en": "A pivot table is the same table you may have seen in Excel: it squeezes long data into a compact grid laid out like a multiplication table; one feature becomes the rows, another becomes the columns and a calculation sits inside the cells. With one glance you see the sales of every city in every quarter."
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
     "en": "Four long rows became a two by two grid: the values from the sales column sit inside the cells, the cities became the rows and the quarters became the columns, and aggfunc=\"sum\" says which calculation to run when several rows fall into one cell. These four parameters, values, index, columns and aggfunc, are the whole recipe of a pivot table."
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
     "en": "If some row and column combination has no data at all, Pandas puts NaN in that cell. Passing fill_value=0 replaces the holes with zero and keeps the table clean and readable."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "همان جدول محوری فروش شهر در فصل را بساز، ولی این بار با fill_value=0 تا خانه‌های بدون داده صفر شوند.",
    "en": "Build the same city by quarter pivot of sales, but this time with fill_value=0 so cells without data become zero."
   },
   "hint": {
    "fa": "کافی است پارامتر fill_value=0 را به همان دستور pivot_table اضافه کنی.",
    "en": "Just add the parameter fill_value=0 to the same pivot_table call."
   },
   "starter": "import pandas as pd\n\n# جدول محوری را با fill_value صفر بساز\ndf = pd.DataFrame({'city': ['تهران', 'شیراز', 'تهران'], 'quarter': ['Q1', 'Q1', 'Q2'], 'sales': [100, 80, 150]})",
   "solution": "import pandas as pd\n\ndf = pd.DataFrame({'city': ['تهران', 'شیراز', 'تهران'], 'quarter': ['Q1', 'Q1', 'Q2'], 'sales': [100, 80, 150]})\ntable = pd.pivot_table(df, values='sales', index='city', columns='quarter', aggfunc='sum', fill_value=0)\nprint(table)",
   "expected": "quarter   Q1   Q2\ncity\nتهران    100  150\nشیراز     80    0"
  },
  "quiz": [
   {
    "q": {
     "fa": "پارامتر values در pivot_table چه را تعیین می‌کند؟",
     "en": "What does the values parameter decide in pivot_table?"
    },
    "options": [
     {
      "fa": "کدام ستون در خانه‌های جدول محاسبه شود",
      "en": "Which column is calculated inside the cells"
     },
     {
      "fa": "کدام ستون سطرها را بسازد",
      "en": "Which column builds the rows"
     },
     {
      "fa": "کدام ستون متن بماند",
      "en": "Which column stays as text"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اگر برای یک ترکیب سطر-ستون هیچ داده‌ای نباشد چه می‌شود؟",
     "en": "What happens if a row-column combination has no data at all?"
    },
    "options": [
     {
      "fa": "خطا می‌گیریم",
      "en": "We get an error"
     },
     {
      "fa": "خانه با NaN پر می‌شود مگر fill_value داده باشیم",
      "en": "The cell is filled with NaN unless we pass fill_value"
     },
     {
      "fa": "آن سطر از جدول حذف می‌شود",
      "en": "That row is removed from the table"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "کدام گزینه نقش پارامتر index را درست توضیح می‌دهد؟",
     "en": "Which option correctly explains the role of the index parameter?"
    },
    "options": [
     {
      "fa": "نوع محاسبه خانه‌ها",
      "en": "The type of cell calculation"
     },
     {
      "fa": "ستونی که در ستون‌های جدول می‌نشیند",
      "en": "The column that becomes the table columns"
     },
     {
      "fa": "ستونی که در سطرهای جدول محوری می‌نشیند",
      "en": "The column that becomes the pivot rows"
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
     "en": "Without index and columns Pandas does not know what to lay the table around and returns only one summary number; give at least the index for a pivot table."
    }
   },
   {
    "bad": "pd.pivot_table(df, value='sales', index='city')",
    "why": {
     "fa": "نام پارامتر values با s است نه value؛ پارامتر ناشناخته خطای TypeError می‌دهد.",
     "en": "The parameter is named values with an s, not value; an unknown parameter raises a TypeError."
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
   "en": "Project: Analyzing a Simulated Dataset"
  },
  "goal": {
   "fa": "یک دیتاست ۲۰ ردیفی قطعی بسازی و با groupby و pivot_table خلاصه‌های واقعی از آن بگیری.",
   "en": "Build a deterministic 20-row dataset and extract real summaries from it with groupby and pivot_table."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "در پروژه پایانی یک دیتاست ۲۰ ردیفی می‌سازیم که فروش سه شعبه یک فروشگاه را در چهار محصول شبیه‌سازی می‌کند: تهران، اصفهان و شیراز. داده را با یک حلقه و الگوی عددی می‌سازیم تا هر بار که کد اجرا شود، دقیقاً همان اعداد چاپ شوند. این ویژگی را «قطعیت» یا deterministic می‌گویند و برای آموزش، آزمون و تکرارپذیری نتایج خیلی ارزشمند است.",
     "en": "In this final project we build a dataset of twenty rows that simulates the sales of three shop branches, Tehran, Isfahan and Shiraz, across four products. We generate the data with a loop and a numeric pattern so every run of the code prints exactly the same numbers. This property is called being deterministic and it is very valuable for teaching, testing and reproducing results."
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
     "en": "The loop fills the rows list row by row: the expression i % 3 cycles through the cities and i % 4 through the products, while simple arithmetic formulas give quantity and price. Twenty rows are small enough to check by eye and big enough to produce real summaries. Now it is time to ask the dataset some serious questions."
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
     "en": "The pivot shows the revenue of every city from every product at once, and the sorted list above it answers the classic business question: which product earns the most? With groupby, sort_values and pivot_table you can now explore almost any table you meet in real life."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از همان دیتاست، جمع درآمد هر شهر را با groupby حساب کن و نام شهری که بیشترین درآمد را دارد با idxmax چاپ کن.",
    "en": "From the same dataset compute the total revenue of every city with groupby and print the name of the city with the highest revenue using idxmax."
   },
   "hint": {
    "fa": "جمع درآمد هر شهر را در متغیر totals بگذار و بعد totals.idxmax() را چاپ کن.",
    "en": "Store the revenue per city in a variable named totals and then print totals.idxmax()."
   },
   "starter": "import pandas as pd\n\n# جمع درآمد هر شهر را بگیر و بیشترین را چاپ کن\ntotals = df.groupby('city')['revenue'].sum()",
   "solution": "import pandas as pd\n\ncities = ['تهران', 'اصفهان', 'شیراز']\nproducts = ['گوشی', 'لپ تاپ', 'هدست', 'ماوس']\nrows = []\nfor i in range(20):\n    rows.append({\n        'city': cities[i % 3],\n        'product': products[i % 4],\n        'quantity': 1 + (i * 3) % 7,\n        'price': 10 + (i * 5) % 30\n    })\ndf = pd.DataFrame(rows)\ndf['revenue'] = df['price'] * df['quantity']\ntotals = df.groupby('city')['revenue'].sum()\nprint(totals.idxmax())",
   "expected": "اصفهان"
  },
  "quiz": [
   {
    "q": {
     "fa": "چرا داده را با حلقه و الگوی عددی ساختیم؟",
     "en": "Why did we build the data with a loop and a numeric pattern?"
    },
    "options": [
     {
      "fa": "تا هر بار اجرای کد همان نتیجه بیاید",
      "en": "So every run of the code gives the same result"
     },
     {
      "fa": "تا کد کوتاه‌تر شود",
      "en": "So the code becomes shorter"
     },
     {
      "fa": "تا اجرای کد سریع‌تر شود",
      "en": "So the code runs faster"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در کد ساخت داده، عبارت i % 3 چه می‌کند؟",
     "en": "In the data building code, what does the expression i % 3 do?"
    },
    "options": [
     {
      "fa": "i را در 3 ضرب می‌کند",
      "en": "It multiplies i by 3"
     },
     {
      "fa": "i را به پایین گرد می‌کند",
      "en": "It rounds i down"
     },
     {
      "fa": "باقی‌مانده تقسیم i بر 3 را می‌دهد و بین شهرها می‌چرخد",
      "en": "It gives the remainder of i divided by 3 and cycles through the cities"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "برای پیدا کردن پردرآمدترین محصولات از کدام زنجیره استفاده کردیم؟",
     "en": "Which chain did we use to find the highest-revenue products?"
    },
    "options": [
     {
      "fa": "merge سپس concat",
      "en": "merge then concat"
     },
     {
      "fa": "groupby سپس sum سپس sort_values",
      "en": "groupby then sum then sort_values"
     },
     {
      "fa": "fillna سپس dropna",
      "en": "fillna then dropna"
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
     "en": "You must create the rows list before the loop with rows = []; if the list is not defined, Python does not recognize it and you get a NameError."
    }
   },
   {
    "bad": "print(totals.idxmax)",
    "why": {
     "fa": "idxmax یک تابع است و برای اجرا پرانتز می‌خواهد: totals.idxmax(). بدون پرانتز فقط خود تابع چاپ می‌شود نه نام شهر.",
     "en": "idxmax is a function and needs parentheses to run: totals.idxmax(). Without parentheses only the function itself is printed, not the city name."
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
   "en": "Reading and Writing Excel"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی جدول را در فایل xlsx بنویسی و دوباره بخوانی، نام برگه را انتخاب کنی و بدانی Excel چه وقت ابزار درستی برای تبادل داده است.",
   "en": "By the end of this lesson you can write a table to an xlsx file and read it back, choose a sheet name and know when Excel is the right exchange format."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "دنیای واقعی پر از فایل Excel است؛ pandas با دو دستور عضویت این باشگاه را می‌دهد: df.to_excel('file.xlsx') برای نوشتن و pd.read_excel('file.xlsx') برای خواندن. اگر در محیط واقعی خطای engine گرفتی، کتابخانهٔ openpyxl را نصب کن — pandas خودش از آن استفاده می‌کند.",
     "en": "The real world is full of Excel files; pandas grants membership with two commands: df.to_excel('file.xlsx') to write and pd.read_excel('file.xlsx') to read. If you get an engine error in a real environment, install openpyxl — pandas uses it under the hood."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "فایل Excel چند «برگه» دارد؛ با پارامتر sheet_name کدام برگه را می‌خواهی انتخاب می‌کنی. index=False موقع نوشتن یعنی ستون شمارهٔ ردیف را ننویس — تا موقع خواندن ستون بی‌نام اضافه نشود. برای جدول‌های چند برگه‌ای هم pd.ExcelFile همه را یک‌جا می‌دهد.",
     "en": "An Excel file has several 'sheets'; the sheet_name parameter picks which one. index=False while writing means 'do not write the row-number column' — so reading does not add an unnamed column. For multi-sheet workbooks pd.ExcelFile gives you everything at once."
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
     "en": "Tip: to write several DataFrames into different sheets, build pd.ExcelWriter and call df.to_excel(writer, sheet_name='...') per frame; finish with writer.close()."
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
    "en": "Save a sales table ('item', 'price') into /tmp/sales.xlsx (without index), read it back and print the sum of prices."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'item': ['pen', 'book'], 'price': [3000, 15000]})\n# save without index, read back, print price sum\n",
   "hint": {
    "fa": "df.to_excel('/tmp/sales.xlsx', index=False) بعد df2 = pd.read_excel(...) و print(df2['price'].sum()).",
    "en": "df.to_excel('/tmp/sales.xlsx', index=False) then df2 = pd.read_excel(...) and print(df2['price'].sum())."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'item': ['pen', 'book'], 'price': [3000, 15000]})\ndf.to_excel('/tmp/sales.xlsx', index=False)\ndf2 = pd.read_excel('/tmp/sales.xlsx')\nprint(df2['price'].sum())",
   "expected": "18000"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام پارامتر جلوی ستون اضافهٔ بی‌نام را می‌گیرد؟",
     "en": "Which parameter prevents the extra unnamed column?"
    },
    "options": [
     {
      "fa": "index=False",
      "en": "index=False"
     },
     {
      "fa": "sheet_name",
      "en": "sheet_name"
     },
     {
      "fa": "header=0",
      "en": "header=0"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "برگهٔ موردنظر با کدام پارامتر انتخاب می‌شود؟",
     "en": "Which parameter picks the sheet?"
    },
    "options": [
     {
      "fa": "sheet_name",
      "en": "sheet_name"
     },
     {
      "fa": "index",
      "en": "index"
     },
     {
      "fa": "columns",
      "en": "columns"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "پیش‌نیاز خواندن xlsx در محیط واقعی چیست؟",
     "en": "What do you need to read xlsx in a real environment?"
    },
    "options": [
     {
      "fa": "کتابخانهٔ openpyxl",
      "en": "the openpyxl library"
     },
     {
      "fa": "matplotlib",
      "en": "matplotlib"
     },
     {
      "fa": "هیچی؛ خود pandas کافی است",
      "en": "nothing; pandas alone is enough"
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
     "en": "You see an ImportError about openpyxl; fix with pip install openpyxl — via micropip in Pyodide."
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
   "en": "JSON and SQL: Two More Gateways"
  },
  "goal": {
   "fa": "در پایان این درس جدول را از/to JSON می‌بری، با sqlite3 یک پایگاه واقعی می‌سازی و نتیجهٔ یک کوئری SQL را مستقیم در DataFrame می‌بینی.",
   "en": "By the end of this lesson you go to/from JSON, build a real database with sqlite3 and see an SQL query's result land straight in a DataFrame."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وب‌APIها عمدتاً با JSON حرف می‌زنند؛ df.to_json() و pd.read_json() این زبان را برای DataFrame ترجمه می‌کنند. حالت orient مهم است: 'records' یعنی لیستی از رکوردها — رایج‌ترین شکل در APIها. برای خروجی نهایی گزارش‌ها هم JSON سبک و همه‌جا قابل‌خواندن است.",
     "en": "Web APIs mostly speak JSON; df.to_json() and pd.read_json() translate that language for a DataFrame. The orient option matters: 'records' means a list of records — the most common shape in APIs. JSON is also light and universally readable for final report exports."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "پایگاه دادهٔ واقعی نزدیک‌تر از فکر توست: sqlite3 در کتابخانهٔ استاندارد پایتون است. با df.to_sql جدول را می‌نویسی و با pd.read_sql هر کوئری SELECT را اجرا می‌کنی. مزیت: فیلتر و جمع را SQL انجام می‌دهد و فقط نتیجه به pandas می‌آید — برای دادهٔ بزرگ خیلی اقتصادی است.",
     "en": "A real database is closer than you think: sqlite3 ships with Python's standard library. Write tables with df.to_sql and run any SELECT through pd.read_sql. The benefit: SQL does the filtering and aggregation and only the result reaches pandas — very economical for big data."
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
     "en": "Tip: in this sandbox the /tmp path is free for database files; in a real project you usually pass ':memory:' so the database is built in RAM and flies."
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
    "en": "Write the scores table into sqlite and use an SQL query to fetch only scores >= 17, then print the list of their names."
   },
   "starter": "import pandas as pd\nimport sqlite3\nconn = sqlite3.connect('/tmp/q.db')\ndf = pd.DataFrame({'name': ['ali', 'sara', 'omid'], 'score': [15, 17, 19]})\n# write to sql, SELECT score >= 17, print names list\n",
   "hint": {
    "fa": "WHERE score >= 17 در کوئری؛ بعد print(res['name'].tolist()).",
    "en": "WHERE score >= 17 in the query; then print(res['name'].tolist())."
   },
   "solution": "import pandas as pd\nimport sqlite3\nconn = sqlite3.connect('/tmp/q.db')\ndf = pd.DataFrame({'name': ['ali', 'sara', 'omid'], 'score': [15, 17, 19]})\ndf.to_sql('scores', conn, if_exists='replace', index=False)\nres = pd.read_sql('SELECT name FROM scores WHERE score >= 17', conn)\nprint(res['name'].tolist())",
   "expected": "['sara', 'omid']"
  },
  "quiz": [
   {
    "q": {
     "fa": "orient='records' چه شکلی می‌سازد؟",
     "en": "What shape does orient='records' build?"
    },
    "options": [
     {
      "fa": "لیستی از دیکشنری‌ها",
      "en": "a list of dictionaries"
     },
     {
      "fa": "یک متن ساده",
      "en": "a plain string"
     },
     {
      "fa": "یک ماتریس NumPy",
      "en": "a NumPy matrix"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "sqlite3 از کجا می‌آید؟",
     "en": "Where does sqlite3 come from?"
    },
    "options": [
     {
      "fa": "کتابخانهٔ استاندارد پایتون",
      "en": "Python's standard library"
     },
     {
      "fa": "خود pandas",
      "en": "pandas itself"
     },
     {
      "fa": "باید نصبش کنی",
      "en": "you must install it"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "مزیت اجرای کوئری در SQL چیست؟",
     "en": "What is the benefit of running queries in SQL?"
    },
    "options": [
     {
      "fa": "فیلتر و جمع در موتور دیتابیس انجام می‌شود",
      "en": "filtering and aggregation happen in the database engine"
     },
     {
      "fa": "خروجی زیباتر است",
      "en": "the output looks prettier"
     },
     {
      "fa": "DataFrame را بزرگ‌تر می‌کند",
      "en": "it enlarges the DataFrame"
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
     "en": "If the JSON shape does not match the default the columns scramble; pass orient='records' or 'columns' explicitly to fix interpretation."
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
   "en": "The Index: set_index and reset_index"
  },
  "goal": {
   "fa": "در پایان این درس ستونی را به اندیس تبدیل می‌کنی، با loc مقدار از روی برچسب می‌گیری و با reset_index همه‌چیز را به شمارهٔ ساده برمی‌گردانی.",
   "en": "By the end of this lesson you turn a column into the index, fetch a value by label with loc and bring everything back to plain numbers with reset_index."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "اندیس مثل فهرست کتاب است: به‌جای «صفحهٔ سوم» می‌گویی «فصل جنگ». با set_index('city') شهر می‌شود کلید جست‌وجو و df.loc['tehran'] مستقیم آن ردیف را می‌دهد. اندیس خوب، سرعت و خوانایی را با هم می‌آورد.",
     "en": "The index is like a book's table of contents: instead of 'page three' you say 'chapter war'. With set_index('city') the city becomes the lookup key and df.loc['tehran'] hands you that row directly. A good index brings speed AND readability."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "reset_index نقطهٔ مقابل است: اندیس را به ستون عادی برمی‌گرداند. drop=True یعنی «اندیس قدیمی را کلاً دور بریز» — معمولاً بعد از فیلتر یا groupby می‌خواهی شماره‌های تمیز از صفر. بدون drop، اندیس قدیمی به‌عنوان ستون جدید می‌ماند و گاهی دقیقاً همان چیزی است که می‌خواهی.",
     "en": "reset_index is the opposite point: it turns the index back into a regular column. drop=True means 'throw the old index away' — you usually want clean numbers from zero after filtering or groupby. Without drop the old index stays as a new column, sometimes exactly what you want."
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
     "en": "Tip: the index need not be unique; on a repeated index loc returns a GROUP of rows. Check df.index.is_unique to confirm uniqueness."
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
    "en": "set_index to city, fetch shiraz's population with loc, then reset_index(drop=True) for clean numbers and print the first row."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'city': ['tehran', 'shiraz'], 'pop': [9, 1.5]})\n# 1) set_index('city')\n# 2) print df.loc['shiraz', 'pop']\n# 3) reset_index(drop=True) and print first row values\n",
   "hint": {
    "fa": "بعد از reset، سه خط چاپ کن: print(d.loc['shiraz', 'pop'])، print(d2['city'].iloc[0]) و print(d2['pop'].iloc[0]).",
    "en": "After the reset, print three lines: print(d.loc['shiraz', 'pop']), print(d2['city'].iloc[0]) and print(d2['pop'].iloc[0])."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'city': ['tehran', 'shiraz'], 'pop': [9, 1.5]})\nd = df.set_index('city')\nprint(d.loc['shiraz', 'pop'])\nd2 = df.reset_index(drop=True)\nprint(d2['city'].iloc[0])\nprint(d2['pop'].iloc[0])",
   "expected": "1.5\ntehran\n9.0"
  },
  "quiz": [
   {
    "q": {
     "fa": "df.loc['tehran'] بر چه اساسی جست‌وجو می‌کند؟",
     "en": "What does df.loc['tehran'] search by?"
    },
    "options": [
     {
      "fa": "برچسب اندیس",
      "en": "the index label"
     },
     {
      "fa": "شمارهٔ ردیف",
      "en": "the row number"
     },
     {
      "fa": "مقدار ستون اول",
      "en": "the first column's value"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "reset_index(drop=True) چه می‌کند؟",
     "en": "What does reset_index(drop=True) do?"
    },
    "options": [
     {
      "fa": "اندیس را می‌اندازد و شماره می‌گذارد",
      "en": "drops the index and numbers rows"
     },
     {
      "fa": "اندیس را مرتب می‌کند",
      "en": "sorts the index"
     },
     {
      "fa": "ستون‌ها را حذف می‌کند",
      "en": "deletes columns"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اندیس می‌تواند تکراری باشد؟",
     "en": "Can the index be duplicated?"
    },
    "options": [
     {
      "fa": "بله؛ loc آن‌وقت گروه می‌دهد",
      "en": "yes; loc then returns a group"
     },
     {
      "fa": "نه، هرگز",
      "en": "no, never"
     },
     {
      "fa": "فقط برای اعداد",
      "en": "only for numbers"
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
     "en": "loc works by label, not position; if 0 is not a label you get KeyError. Use iloc for positions."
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
   "en": "Duplicates and dtypes"
  },
  "goal": {
   "fa": "در پایان این درس ردیف‌های تکراری را پیدا و حذف می‌کنی، dtype ستون‌ها را می‌بینی و تبدیل نوع برای آماده‌سازی داده را بلدی.",
   "en": "By the end of this lesson you find and drop duplicate rows, inspect column dtypes and convert types to prepare data."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "دادهٔ واقعی تکرار دارد: یک فرم دوبار ثبت شده یا سنجر چند بار ترکیب شده. df.duplicated() برای هر ردیف می‌گوید «قبلاً دیدمت؟» و drop_duplicates() تکراری‌ها را می‌اندازد؛ با subset فقط چند ستون مشخص را ملاک قرار می‌دهی.",
     "en": "Real data has duplicates: a form submitted twice or a phone merged twice. df.duplicated() tells each row 'seen you before?' and drop_duplicates() drops them; with subset you pick specific columns as the criterion."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "دوtester سلامت داده: df.dtypes نوع هر ستون را نشان می‌دهد و astype تبدیل می‌کند. کلاسیک‌ترین bug داده‌ای: عدد که به‌صورت متن خوانده شده ('۱۲')؛ با astype(int) یا pd.to_numeric درستش کن. dtype درست = محاسبهٔ درست.",
     "en": "Two data-health testers: df.dtypes shows each column's type and astype converts. The classic data bug: a number read as text ('12'); fix with astype(int) or pd.to_numeric. Right dtype = right math."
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
     "en": "Tip: keep='last' keeps the LAST row of each duplicate group; golden for 'latest registration status'."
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
    "en": "Drop duplicates from the sales table (criterion: the id column) and print the remaining row count; then convert the textual price column to numbers and print the sum."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'id': [1, 2, 2, 3], 'price': ['10', '20', '20', '30']})\n# 1) drop_duplicates(subset=['id']) -> row count\n# 2) convert price to int, print sum\n",
   "hint": {
    "fa": "d = df.drop_duplicates(subset=['id']) بعد len(d) و d['price'].astype(int).sum().",
    "en": "d = df.drop_duplicates(subset=['id']) then len(d) and d['price'].astype(int).sum()."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'id': [1, 2, 2, 3], 'price': ['10', '20', '20', '30']})\nd = df.drop_duplicates(subset=['id'])\nprint(len(d))\nprint(d['price'].astype(int).sum())",
   "expected": "3\n60"
  },
  "quiz": [
   {
    "q": {
     "fa": "df.duplicated() چه چیزی می‌دهد؟",
     "en": "What does df.duplicated() give?"
    },
    "options": [
     {
      "fa": "آرایهٔ bool برای هر ردیف",
      "en": "a bool array per row"
     },
     {
      "fa": "تعداد تکراری‌ها فقط",
      "en": "just the duplicate count"
     },
     {
      "fa": "جدول بدون تکراری‌ها",
      "en": "the table without duplicates"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "ستون '12' از نوع object است؛ چطور عددش کنی؟",
     "en": "Column '12' is object; how to make it numeric?"
    },
    "options": [
     {
      "fa": "astype(int) یا pd.to_numeric",
      "en": "astype(int) or pd.to_numeric"
     },
     {
      "fa": "drop_duplicates",
      "en": "drop_duplicates"
     },
     {
      "fa": "set_index",
      "en": "set_index"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "subset=['email'] در drop_duplicates چه می‌کند؟",
     "en": "What does subset=['email'] do in drop_duplicates?"
    },
    "options": [
     {
      "fa": "فقط بر اساس ایمیل مقایسه می‌کند",
      "en": "compares only by email"
     },
     {
      "fa": "ستون ایمیل را حذف می‌کند",
      "en": "deletes the email column"
     },
     {
      "fa": "ایمیل‌ها را مرتب می‌کند",
      "en": "sorts emails"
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
     "en": "Non-numeric text raises ValueError; to stay safe use pd.to_numeric(..., errors='coerce') — bad values become NaN."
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
   "en": "str: The Text Toolbox"
  },
  "goal": {
   "fa": "در پایان این درس با accesor .str روی کل ستون متن کار می‌کنی: بزرگ‌کردن، طول، برش، جایگزینی و جست‌وجو — بدون حتی یک حلقه.",
   "en": "By the end of this lesson you work on a whole text column with the .str accessor: uppercasing, length, slicing, replacing and searching — without a single loop."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "accesor .str مثل جعبه‌ابزاری است که روی هر عضو ستون، همان متد رشتهٔ پایتونی را اجرا می‌کند: df['name'].str.upper() همه را بزرگ می‌کند. زیرش همان مقایسهٔ برداری NumPy است؛ برای صدها هزار ردیف هم لحظه‌ای تمام می‌شود.",
     "en": "The .str accessor is a toolbox that runs Python's string methods on every member of a column: df['name'].str.upper() uppercases all. Under the hood it is NumPy's vectorization; even hundreds of thousands of rows finish in a moment."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "ابزارهای پرکاربرد: str.len() طول، str[:3] برش، str.replace('x', 'y') جایگزینی، str.contains('a') جست‌وجو (خروجی bool برای mask!) و str.strip() پاک‌سازی فاصله‌ها. ترکیب چند تای آن‌ها یک خط «پاک‌سازی نام» می‌سازد.",
     "en": "Popular tools: str.len() length, str[:3] slicing, str.replace('x', 'y') replacement, str.contains('a') search (a bool output for masks!) and str.strip() whitespace cleanup. Combining a few builds a one-line 'name cleanup'."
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
     "en": "Tip: str.contains is case-sensitive; pass case=False so 'ALI' matches 'ali'. It also accepts regex for complex patterns."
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
    "en": "For the product column with values [' chair ', 'TABLE', 'sofa']: strip whitespace, uppercase and print each length."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'product': [' chair ', 'TABLE', 'sofa']})\n# 1) strip then upper -> print list\n# 2) print lengths list\n",
   "hint": {
    "fa": "c = df['product'].str.strip().str.upper() بعد print(c.tolist()) و print(c.str.len().tolist()).",
    "en": "c = df['product'].str.strip().str.upper() then print(c.tolist()) and print(c.str.len().tolist())."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'product': [' chair ', 'TABLE', 'sofa']})\nc = df['product'].str.strip().str.upper()\nprint(c.tolist())\nprint(c.str.len().tolist())",
   "expected": "['CHAIR', 'TABLE', 'SOFA']\n[5, 5, 4]"
  },
  "quiz": [
   {
    "q": {
     "fa": ".str.upper() روی چه چیزی اجرا می‌شود؟",
     "en": "What does .str.upper() run on?"
    },
    "options": [
     {
      "fa": "همهٔ عضوهای ستون هم‌زمان",
      "en": "every member of the column at once"
     },
     {
      "fa": "فقط ردیف اول",
      "en": "only the first row"
     },
     {
      "fa": "کل DataFrame",
      "en": "the whole DataFrame"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی str.contains چه نوعی است؟",
     "en": "What type does str.contains return?"
    },
    "options": [
     {
      "fa": "آرایهٔ bool برای mask",
      "en": "a bool array for masking"
     },
     {
      "fa": "رشته",
      "en": "a string"
     },
     {
      "fa": "عدد",
      "en": "a number"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "case=False در contains چه می‌کند؟",
     "en": "What does case=False do in contains?"
    },
    "options": [
     {
      "fa": "حساس به بزرگ/کوچکی را خاموش می‌کند",
      "en": "turns off case sensitivity"
     },
     {
      "fa": "خروجی را مرتب می‌کند",
      "en": "sorts the output"
     },
     {
      "fa": "regex را خاموش می‌کند",
      "en": "turns off regex"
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
     "en": "A DataFrame has no upper method; go through the accessor: df['name'].str.upper()."
    }
   },
   {
    "bad": "df['name'].str.upper() روی ستون عددی",
    "why": {
     "fa": "str فقط برای dtype متن کار می‌کند و AttributeError می‌دهد؛ اول با astype(str) متنش کن.",
     "en": "str works only on text dtypes and raises AttributeError; first convert with astype(str)."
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
   "en": "apply and map: Your Function on Data"
  },
  "goal": {
   "fa": "در پایان این درس تابع دلخواهت را با map روی یک ستون، با apply روی ردیف‌ها اجرا می‌کنی و ستون جدید را بی‌خطر با assign می‌سازی.",
   "en": "By the end of this lesson you run your own function on a column with map, on rows with apply, and build new columns safely with assign."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی منطق تو از عملگرهای آماده پیچیده‌تر است، تابع خودت را بنویس و بسپار pandas روی همهٔ ردیف‌ها اجرا کند: map برای یک ستون (هر مقدار جداگانه)، apply برای ردیف کامل (axis=1 یعنی هر بار یک ردیف). خروجی مستقیم یک ستون/جدول جدید است.",
     "en": "When your logic is more complex than the ready-made operators, write your function and let pandas run it over the data: map for one column (each value separately), apply for a whole row (axis=1 means one row at a time). The output is directly a new column/table."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "قانون طلایی: اگر عمل با توابع pandas قابل‌نوشتن است، همان را بزن — ده‌ها برابر سریع‌تر است چون map/apply پایتون را دونه‌دونه صدا می‌زنند. assign هم ستون جدید را در جدول موقتی می‌سازد بدون تغییر نسخهٔ اصلی — دوست زنجیره‌سازی در درس پیشرفته.",
     "en": "Golden rule: if the operation is writable with pandas functions, prefer them — tens of times faster because map/apply call Python per item. assign builds a new column in a temporary table without touching the original — the friend of chaining in the advanced lesson."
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
     "en": "Tip: map also takes a dictionary: df['team'].map({'A': 'Ali', 'B': 'Sara'}) — each key translates to its value and missing keys become NaN."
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
    "en": "For prices [8, 12, 20] build an 'expensive/cheap' column with map (>=10 expensive) and print the list; then with assign build price_with_tax (+11%) and print it rounded."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'price': [8, 12, 20]})\n# 1) map -> 'expensive' if >= 10 else 'cheap'\n# 2) assign price_with_tax = price * 1.11 rounded\n",
   "hint": {
    "fa": "print(df['price'].map(lambda p: 'expensive' if p >= 10 else 'cheap').tolist()) و df.assign(tax=(df['price'] * 1.11).round(2))['tax'].tolist().",
    "en": "print(df['price'].map(lambda p: 'expensive' if p >= 10 else 'cheap').tolist()) and df.assign(tax=(df['price'] * 1.11).round(2))['tax'].tolist()."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'price': [8, 12, 20]})\nprint(df['price'].map(lambda p: 'expensive' if p >= 10 else 'cheap').tolist())\ntax = df.assign(tax=(df['price'] * 1.11).round(2))\nprint(tax['tax'].tolist())",
   "expected": "['cheap', 'expensive', 'expensive']\n[8.88, 13.32, 22.2]"
  },
  "quiz": [
   {
    "q": {
     "fa": "map روی چه چیزی اجرا می‌شود؟",
     "en": "What does map run on?"
    },
    "options": [
     {
      "fa": "یک ستون (Series)، عضو به عضو",
      "en": "one column (Series), member by member"
     },
     {
      "fa": "کل جدول",
      "en": "the whole table"
     },
     {
      "fa": "فقط اندیس",
      "en": "the index only"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "axis=1 در apply یعنی چه؟",
     "en": "What does axis=1 mean in apply?"
    },
    "options": [
     {
      "fa": "هر بار یک ردیف کامل داده می‌شود",
      "en": "a full row is given each time"
     },
     {
      "fa": "هر بار یک ستون",
      "en": "a column each time"
     },
     {
      "fa": "مستقیم روی NumPy",
      "en": "straight on NumPy"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چرا توابع pandas از map سریع‌ترند؟",
     "en": "Why are pandas functions faster than map?"
    },
    "options": [
     {
      "fa": "برداری‌اند؛ پایتون دونه‌دونه صدا نمی‌زند",
      "en": "they are vectorized; no per-item Python calls"
     },
     {
      "fa": "چون map کپی می‌گیرد",
      "en": "because map copies"
     },
     {
      "fa": "تصادفی است",
      "en": "it is random"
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
     "en": "apply defaults to axis=0 (column by column); write axis=1 explicitly to receive a whole row each time."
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
   "en": "groupby + transform"
  },
  "goal": {
   "fa": "در پایان این درس فرق agg و transform را می‌فهمی، میانگین هر گروه را به همهٔ ردیف‌های همان گروه برمی‌گردانی و «انحراف از میانگین گروه» را حساب می‌کنی.",
   "en": "By the end of this lesson you understand agg vs transform, broadcast each group's mean back onto every row of that group and compute 'deviation from the group mean'."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "agg هر گروه را به یک عدد خلاصه می‌کند (۴ گروه = ۴ سطر)؛ اما transform نتیجه را به همان اندازهٔ اولیه برمی‌گرداند (۴ گروه = همچنان همهٔ ردیف‌ها). یعنی transform جواب گروه را «تا هر ردیف می‌رساند» — برای ستون‌سازی آماری عالی است.",
     "en": "agg shrinks each group to one number (4 groups = 4 rows); transform returns the result at the ORIGINAL size (4 groups but still every row). So transform 'delivers the group's answer to each row' — perfect for building statistical columns."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "پرکاربردترین الگو: ستون میانگین تیم کنار هر بازیکن؛ بعد تفریق ساده = «سهم فرد از تیم». همین الگو در «نمره نسبت به میانگین کلاس»، «فروش نسبت به میانگین فروشگاه» و هر جا مقایسهٔ فرد با گروهش زندگی می‌کند.",
     "en": "The most used pattern: a column with the team's mean next to every player; then a simple subtraction = 'the individual's contribution to the team'. The same pattern lives in 'score vs class average' and 'sales vs store average' — anywhere you compare an individual with its group."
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
     "en": "Tip: transform also takes a lambda: transform(lambda x: x.max() - x.min()) — builds a range per group and hands it back to every row."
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
    "en": "For three stores with different sales, build a 'sales relative to its own store's mean' column and print its values rounded to 2 decimals."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'store': ['X', 'X', 'Y'], 'sales': [100, 200, 50]})\n# ratio = sales / group mean, print rounded list\n",
   "hint": {
    "fa": "ratio = df['sales'] / df.groupby('store')['sales'].transform('mean') بعد print(ratio.round(2).tolist()).",
    "en": "ratio = df['sales'] / df.groupby('store')['sales'].transform('mean') then print(ratio.round(2).tolist())."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'store': ['X', 'X', 'Y'], 'sales': [100, 200, 50]})\nratio = df['sales'] / df.groupby('store')['sales'].transform('mean')\nprint(ratio.round(2).tolist())",
   "expected": "[0.67, 1.33, 1.0]"
  },
  "quiz": [
   {
    "q": {
     "fa": "خروجی transform چه اندازه‌ای دارد؟",
     "en": "What size is transform's output?"
    },
    "options": [
     {
      "fa": "هم‌اندازهٔ جدول اولیه",
      "en": "the same size as the original table"
     },
     {
      "fa": "به تعداد گروه‌ها",
      "en": "one row per group"
     },
     {
      "fa": "یک عدد",
      "en": "one number"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام «انحراف از میانگین گروه» را می‌سازد؟",
     "en": "Which builds 'deviation from the group mean'?"
    },
    "options": [
     {
      "fa": "value - groupby(...).transform('mean')",
      "en": "value - groupby(...).transform('mean')"
     },
     {
      "fa": "groupby(...).agg('mean')",
      "en": "groupby(...).agg('mean')"
     },
     {
      "fa": "value.mean()",
      "en": "value.mean()"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "agg با ۴ گروه چند سطر می‌دهد؟",
     "en": "With 4 groups, how many rows does agg give?"
    },
    "options": [
     {
      "fa": "۴",
      "en": "4"
     },
     {
      "fa": "تعداد ردیف‌های جدول",
      "en": "the table's row count"
     },
     {
      "fa": "۱",
      "en": "1"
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
     "en": "mean() gives one value per group and the rows misalign; it must be transform('mean') to hand each row its group's value."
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
   "en": "melt and crosstab: Long and Wide"
  },
  "goal": {
   "fa": "در پایان این درس جدول عریض را با melt به فرمت بلند می‌بری، جدول فراوانی دو ستون را با crosstab می‌سازی و می‌فهمی هر فرمت برای چه کاری ساخته شده.",
   "en": "By the end of this lesson you take a wide table to long format with melt, build a two-column frequency table with crosstab and know what each format is for."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "دو فرهنگ داده: «عریض» — هر موضوع یک ستون (خوانا برای گزارش) و «بلند» — همهٔ اندازه‌ها در دو ستون کلید/مقدار (استاندارد رسم، groupby و یادگیری ماشین). melt کارخانهٔ تبدیل عریض به بلند است؛ id_vars می‌گوید کدام ستون‌ها هویت بمانند.",
     "en": "Two data cultures: 'wide' — one column per topic (readable for reports) and 'long' — all measurements in two key/value columns (the standard for plotting, groupby and machine learning). melt is the wide-to-long factory; id_vars says which columns stay as identity."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "crosstab مثل جدول تشکیل کلاس است: سطرها یک دسته، ستون‌ها دستهٔ دوم و هر خانه تعداد دیده‌شدن آن ترکیب. pd.crosstab(df['month'], df['k']) در یک خط جدول فراوانی می‌سازد؛ با normalize='index' به درصد سطری تبدیل می‌شود — عالی برای گزارش.",
     "en": "crosstab is like a seating chart: rows are one category, columns a second, and each cell counts how often that combination appeared. pd.crosstab(df['month'], df['k']) builds a frequency table in one line; normalize='index' turns it into row percentages — great for reports."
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
     "en": "Tip: melt's output always has the columns variable and value; give them custom names with var_name and value_name for a friendlier report."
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
    "en": "Melt the wide table sales_wide with columns month, rev and cost into long form, print the result's row count, then print the sum of the value column."
   },
   "starter": "import pandas as pd\nsales_wide = pd.DataFrame({'month': ['jan', 'feb'], 'rev': [100, 120], 'cost': [60, 70]})\n# melt with id_vars=['month'] -> row count and value sum\n",
   "hint": {
    "fa": "m = pd.melt(sales_wide, id_vars=['month']) بعد print(len(m)) و print(m['value'].sum()).",
    "en": "m = pd.melt(sales_wide, id_vars=['month']) then print(len(m)) and print(m['value'].sum())."
   },
   "solution": "import pandas as pd\nsales_wide = pd.DataFrame({'month': ['jan', 'feb'], 'rev': [100, 120], 'cost': [60, 70]})\nm = pd.melt(sales_wide, id_vars=['month'])\nprint(len(m))\nprint(m['value'].sum())",
   "expected": "4\n350"
  },
  "quiz": [
   {
    "q": {
     "fa": "فرمت «بلند» برای چه مناسب است؟",
     "en": "What is 'long' format good for?"
    },
    "options": [
     {
      "fa": "رسم، groupby و یادگیری ماشین",
      "en": "plotting, groupby and machine learning"
     },
     {
      "fa": "فقط چاپ زیبا",
      "en": "pretty printing only"
     },
     {
      "fa": "هیچ‌کدام",
      "en": "none of these"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "id_vars در melt چه نقشی دارد؟",
     "en": "What role does id_vars play in melt?"
    },
    "options": [
     {
      "fa": "ستون‌های هویت که دست‌نخورده می‌مانند",
      "en": "identity columns that stay untouched"
     },
     {
      "fa": "ستون‌های حذف‌شدنی",
      "en": "columns to delete"
     },
     {
      "fa": "نام ستون خروجی",
      "en": "the output column name"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "crosstab چه جدولی می‌سازد؟",
     "en": "What kind of table does crosstab build?"
    },
    "options": [
     {
      "fa": "جدول فراوانی دو دسته",
      "en": "a two-category frequency table"
     },
     {
      "fa": "جدول میانگین‌ها",
      "en": "a table of means"
     },
     {
      "fa": "جدول زمانی",
      "en": "a time table"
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
     "en": "If the wide table has a labeled index, melt does not see it; reset_index first so it becomes a column."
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
   "en": "concat: Gluing Tables"
  },
  "goal": {
   "fa": "در پایان این درس چند جدول را زیر هم (axis=0) و کنار هم (axis=1) می‌چسبانی، ignore_index را به‌جا به کار می‌بری و ستون‌های ناهماهنگ را مدیریت می‌کنی.",
   "en": "By the end of this lesson you glue tables below each other (axis=0) and side by side (axis=1), use ignore_index at the right moment and manage mismatched columns."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "ماه ژانویه و ماه فوریه دو فایل فروش جدا هستند؛ concat آن‌ها را به یک جدول تبدیل می‌کند. axis=0 یعنی ردیف‌ها پشت هم (جدول بلندتر) و axis=1 یعنی ستون‌ها کنار هم (جدول پهن‌تر). آرایه‌ها را همیشه داخل یک لیست بده: pd.concat([d1, d2]).",
     "en": "January and February are two separate sales files; concat turns them into one table. axis=0 puts rows after each other (taller table) and axis=1 puts columns side by side (wider). Always pass the frames inside one list: pd.concat([d1, d2])."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "دو نکتهٔ حرفه‌ای: اول ignore_index=True تا شماره‌های تکراری ۰،۱،۲،۰،۱،۲ نشود؛ دوم اگر ستون‌های دو جدول یکی نباشند، pandas ستون‌های گمشده را NaN می‌کند — گاهی خواسته‌ی تو است، گاهی نه؛ join='inner' فقط ستون‌های مشترک را نگه می‌دارد.",
     "en": "Two pro notes: first ignore_index=True so numbers do not repeat 0,1,2,0,1,2; second, if the two tables' columns differ, pandas fills missing ones with NaN — sometimes wanted, sometimes not; join='inner' keeps only shared columns."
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
     "en": "Tip: for smart gluing by a key (like a join) go to the merge lesson; concat only stacks and does not check keys."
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
    "en": "Glue three monthly sales tables with ignore_index=True and print the total sales and the row count."
   },
   "starter": "import pandas as pd\njan = pd.DataFrame({'sales': [100, 150]})\nfeb = pd.DataFrame({'sales': [120]})\nmar = pd.DataFrame({'sales': [80, 60, 40]})\n# concat vertically with ignore_index, print sum and len\n",
   "hint": {
    "fa": "c = pd.concat([jan, feb, mar], ignore_index=True) بعد print(c['sales'].sum()) و print(len(c)).",
    "en": "c = pd.concat([jan, feb, mar], ignore_index=True) then print(c['sales'].sum()) and print(len(c))."
   },
   "solution": "import pandas as pd\njan = pd.DataFrame({'sales': [100, 150]})\nfeb = pd.DataFrame({'sales': [120]})\nmar = pd.DataFrame({'sales': [80, 60, 40]})\nc = pd.concat([jan, feb, mar], ignore_index=True)\nprint(c['sales'].sum())\nprint(len(c))",
   "expected": "550\n6"
  },
  "quiz": [
   {
    "q": {
     "fa": "axis=1 در concat چه می‌کند؟",
     "en": "What does axis=1 do in concat?"
    },
    "options": [
     {
      "fa": "جدول‌ها را کنار هم می‌گذارد",
      "en": "puts tables side by side"
     },
     {
      "fa": "زیر هم",
      "en": "stacks below"
     },
     {
      "fa": "با کلید می‌چسباند",
      "en": "joins by key"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اگر ستون‌ها یکی نباشند چه می‌شود؟",
     "en": "What happens if columns differ?"
    },
    "options": [
     {
      "fa": "ستون‌های گم‌شده NaN می‌شوند",
      "en": "missing columns get NaN"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "it raises an error"
     },
     {
      "fa": "خودکار ستون‌ها را یکی می‌کند",
      "en": "it auto-merges columns"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "join='inner' چه می‌کند؟",
     "en": "What does join='inner' do?"
    },
    "options": [
     {
      "fa": "فقط ستون‌های مشترک را نگه می‌دارد",
      "en": "keeps only shared columns"
     },
     {
      "fa": "همهٔ ستون‌ها را نگه می‌دارد",
      "en": "keeps all columns"
     },
     {
      "fa": "ردیف‌ها را فیلتر می‌کند",
      "en": "filters rows"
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
     "en": "The first parameter must be a list; two separate DataFrames raise TypeError: pd.concat([d1, d2])."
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
   "en": "Dates and Times in pandas"
  },
  "goal": {
   "fa": "در پایان این درس متن تاریخ را با to_datetime به datetime64 تبدیل می‌کنی، با dt ماه/روز‌هفته را می‌کشی و اختلاف دو تاریخ را به روز حساب می‌کنی.",
   "en": "By the end of this lesson you convert date text with to_datetime to datetime64, extract month/weekday via dt and compute the gap between two dates in days."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "تاریخ در فایل‌های خام فقط متن است ('2024-01-15')؛ pandas نمی‌داند ماه است یا متن بی‌معنا. pd.to_datetime آن را به نوع واقعی زمان (datetime64) تبدیل می‌کند. بعد از این تبدیل، dt باز می‌شود: dt.month ماه، dt.day_name نام روز هفته، dt.year سال.",
     "en": "In raw files a date is just text ('2024-01-15'); pandas cannot tell it is a month. pd.to_datetime converts it to the real time type (datetime64). After that the dt accessor opens: dt.month for month, dt.day_name for weekday name, dt.year for year."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "جمع و تفریق تاریخ‌ها timedelta می‌دهد: (df['d'].max() - df['d'].min()).days یعنی کل طول دوره به روز. برای تاریخ جاری pd.Timestamp('today') داری. در دادهٔ ایرانی هم to_datetime با پارامتر format خوب کار می‌کند تا ترتیب روز/ماه قاطی نشود.",
     "en": "Adding/subtracting dates gives a timedelta: (df['d'].max() - df['d'].min()).days is the whole span in days. For today you have pd.Timestamp('today'). For ambiguous formats pass the format parameter to to_datetime so day/month order never mixes up."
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
     "en": "Tip: if conversion fails, pass errors='coerce' so bad dates become NaN and you can filter them later; without it you get ValueError."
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
    "en": "Convert '2024-06-01' and '2024-06-10', print the second date's weekday name and their gap in days."
   },
   "starter": "import pandas as pd\nd = pd.to_datetime(['2024-06-01', '2024-06-10'])\n# 1) print weekday name of second\n# 2) print gap in days\n",
   "hint": {
    "fa": "s = pd.Series(d) بعد s.dt.day_name() و (s.max() - s.min()).days.",
    "en": "s = pd.Series(d) then s.dt.day_name() and (s.max() - s.min()).days."
   },
   "solution": "import pandas as pd\nd = pd.to_datetime(['2024-06-01', '2024-06-10'])\ns = pd.Series(d)\nprint(s.dt.day_name().tolist()[1])\nprint((s.max() - s.min()).days)",
   "expected": "Monday\n9"
  },
  "quiz": [
   {
    "q": {
     "fa": "pd.to_datetime چه می‌کند؟",
     "en": "What does pd.to_datetime do?"
    },
    "options": [
     {
      "fa": "متن تاریخ را به نوع واقعی زمان تبدیل می‌کند",
      "en": "converts date text to the real time type"
     },
     {
      "fa": "تاریخ را حذف می‌کند",
      "en": "deletes the date"
     },
     {
      "fa": "تاریخ را مرتب می‌کند",
      "en": "sorts the date"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "dt.day_name چه می‌دهد؟",
     "en": "What does dt.day_name give?"
    },
    "options": [
     {
      "fa": "نام روز هفته",
      "en": "the weekday name"
     },
     {
      "fa": "شمارهٔ روز ماه",
      "en": "the day-of-month number"
     },
     {
      "fa": "ساعت",
      "en": "the hour"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اختلاف دو تاریخ چه چیزی می‌دهد؟",
     "en": "What does subtracting two dates give?"
    },
    "options": [
     {
      "fa": "timedelta",
      "en": "timedelta"
     },
     {
      "fa": "رشته",
      "en": "a string"
     },
     {
      "fa": "datetime",
      "en": "datetime"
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
     "en": "April 3rd or March 4th? pandas guesses and may guess wrong; pass format='%d/%m/%Y' to be certain."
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
   "en": "Time Series: resample and rolling"
  },
  "goal": {
   "fa": "در پایان این درس با date_range یک تقویم می‌سازی، با resample دادهٔ روزانه را هفتگی جمع می‌کنی و میانگین متحرک با rolling می‌گیری.",
   "en": "By the end of this lesson you build a calendar with date_range, aggregate daily data to weekly with resample and take a moving average with rolling."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "سری زمانی یعنی داده‌ای که اندیسش تاریخ است. pd.date_range('2024-01-01', periods=6, freq='D') شش روز پشت‌سرهم می‌سازد؛ به‌جای D می‌توانی W هفتگی، M ماهانه و h ساعتی بخواهی. وقتی اندیس تاریخ شد، همهٔ ابزار زمانی باز می‌شوند.",
     "en": "A time series is data whose index is a date. pd.date_range('2024-01-01', periods=6, freq='D') builds six consecutive days; swap D for W (weekly), M (monthly) or h (hourly). Once the index is a date, every time tool opens up."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "دو ابرقدرت زمان: resample('2D') دادهٔ ریز را در بازه‌های بزرگ‌تر خلاصه می‌کند (جمع/میانگین هر دو روز) — شاید با sum/mean تمام شود. rolling(2).mean() پنجرهٔ لغزان است: میانگین دو نقطهٔ آخر در هر قدم؛ برای حذف نویز از نمودارها بی‌رقیب است.",
     "en": "Two time superpowers: resample('2D') summarizes fine data into bigger buckets (sum/mean every two days). rolling(2).mean() is a sliding window: the mean of the last two points at every step; unbeatable for de-noising charts."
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
     "en": "Tip: rolling's first value is NaN because the window is not full yet; with min_periods=1 you get values from day one."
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
    "en": "For seven days of sales, take a 3-day rolling mean and print its max after dropping NaN; then print the week's total via resample('7D')."
   },
   "starter": "import pandas as pd\nw = pd.Series([12, 15, 11, 18, 22, 20, 17], index=pd.date_range('2024-06-03', periods=7, freq='D'))\n# 1) rolling(3).mean() -> max after dropna\n# 2) resample('7D').sum()\n",
   "hint": {
    "fa": "r = w.rolling(3).mean().dropna() بعد print(r.max()) و print(w.resample('7D').sum().iloc[0]).",
    "en": "r = w.rolling(3).mean().dropna() then print(r.max()) and print(w.resample('7D').sum().iloc[0])."
   },
   "solution": "import pandas as pd\nw = pd.Series([12, 15, 11, 18, 22, 20, 17], index=pd.date_range('2024-06-03', periods=7, freq='D'))\nr = w.rolling(3).mean().dropna()\nprint(r.max())\nprint(w.resample('7D').sum().iloc[0])",
   "expected": "20.0\n115"
  },
  "quiz": [
   {
    "q": {
     "fa": "resample چه کاری می‌کند؟",
     "en": "What does resample do?"
    },
    "options": [
     {
      "fa": "داده را در بازه‌های زمانی خلاصه می‌کند",
      "en": "summarizes data into time buckets"
     },
     {
      "fa": "ستون اضافه می‌کند",
      "en": "adds a column"
     },
     {
      "fa": "اندیس را حذف می‌کند",
      "en": "drops the index"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اولین مقدار rolling(2) چیست؟",
     "en": "What is rolling(2)'s first value?"
    },
    "options": [
     {
      "fa": "NaN چون پنجره پر نیست",
      "en": "NaN because the window is not full"
     },
     {
      "fa": "همان مقدار اول",
      "en": "the first raw value"
     },
     {
      "fa": "صفر",
      "en": "zero"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "freq='W' چه معنایی دارد؟",
     "en": "What does freq='W' mean?"
    },
    "options": [
     {
      "fa": "هفتگی",
      "en": "weekly"
     },
     {
      "fa": "روزانه",
      "en": "daily"
     },
     {
      "fa": "سالانه",
      "en": "yearly"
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
     "en": "resample works only with a DatetimeIndex; first set_index on the date column or to_datetime it."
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
   "en": "Ranking and Windows"
  },
  "goal": {
   "fa": "در پایان این درس با rank به هر عضو رتبه می‌دهی، با rolling بیشینهٔ پنجره را می‌گیری و درصد تغییر با pct_change را می‌خوانی.",
   "en": "By the end of this lesson you rank members with rank, grab a window's max with rolling and read percent change with pct_change."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "rank به هر مقدار می‌گوید «تو چندمی هستی؟» — با ascending=False می‌شوی رتبهٔ مسابقه (۱ = بهترین). وقتی دو مقدار برابرند، روش میانگین پیش‌فرض به هر دو رتبهٔ نیمه می‌دهد؛ با method='min' هر دو رتبهٔ یکسان می‌گیرند.",
     "en": "rank tells each value 'you are which place?' — with ascending=False it becomes a competition rank (1 = best). When two values tie, the default average method gives both a half rank; method='min' gives both the same rank."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "پنجره‌ها فقط میانگین نیستند: rolling(2).max() «بهترین در دو روز اخیر» را می‌دهد؛ pct_change() درصد رشد نسبت به قبلی — زبان بورس و فروش. سه‌تای آن‌ها گزارش‌های هفتگی را در چند خط می‌سازد.",
     "en": "Windows are not only means: rolling(2).max() gives 'best in the last two days'; pct_change() is percent growth vs the previous one — the language of stocks and sales. The trio builds weekly reports in a few lines."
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
     "en": "Tip: rank also works on text columns (alphabetical order); for 'which salesperson is nth' use rank not sort — because rank delivers the answer to each row."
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
    "en": "For prices [50, 55, 52] print each price's descending rank plus the 2-window max; then the percent change of each step rounded to 3 decimals."
   },
   "starter": "import pandas as pd\ns = pd.Series([50, 55, 52])\n# 1) descending rank\n# 2) rolling(2).max()\n# 3) pct_change rounded\n",
   "hint": {
    "fa": "سه print با rank(ascending=False)، rolling(2).max() و pct_change().round(3).tolist().",
    "en": "Three prints with rank(ascending=False), rolling(2).max() and pct_change().round(3).tolist()."
   },
   "solution": "import pandas as pd\ns = pd.Series([50, 55, 52])\nprint(s.rank(ascending=False).tolist())\nprint(s.rolling(2).max().tolist())\nprint(s.pct_change().round(3).tolist())",
   "expected": "[3.0, 1.0, 2.0]\n[nan, 55.0, 55.0]\n[nan, 0.1, -0.055]"
  },
  "quiz": [
   {
    "q": {
     "fa": "ascending=False در rank چه می‌کند؟",
     "en": "What does ascending=False do in rank?"
    },
    "options": [
     {
      "fa": "بزرگ‌ترین می‌شود رتبهٔ ۱",
      "en": "the biggest becomes rank 1"
     },
     {
      "fa": "ترتیب را معکوس چاپ می‌کند",
      "en": "prints the order reversed"
     },
     {
      "fa": "جدول را مرتب می‌کند",
      "en": "sorts the table"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "pct_change چه چیزی حساب می‌کند؟",
     "en": "What does pct_change compute?"
    },
    "options": [
     {
      "fa": "درصد تغییر نسبت به عضو قبلی",
      "en": "percent change vs the previous member"
     },
     {
      "fa": "میانگین کل",
      "en": "the overall mean"
     },
     {
      "fa": "رتبه",
      "en": "the rank"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "rolling(2).max() چه می‌دهد؟",
     "en": "What does rolling(2).max() give?"
    },
    "options": [
     {
      "fa": "بیشینهٔ دو عضو آخر در هر گام",
      "en": "the max of the last two members at each step"
     },
     {
      "fa": "بیشینهٔ کل",
      "en": "the overall max"
     },
     {
      "fa": "میانگین کل",
      "en": "the overall mean"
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
     "en": "rank returns a Series; comparing it to 1 works but to get 'the first member's index' prefer idxmax."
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
   "en": "One-Line Charts with pandas"
  },
  "goal": {
   "fa": "در پایان این درس با df.plot در یک خط نمودار می‌سازی، kindهای پرکاربرد را می‌شناسی و می‌فهمی پشت صحنه چه اتفاقی می‌افتد.",
   "en": "By the end of this lesson you build charts in one line with df.plot, know the popular kinds and understand what happens behind the scenes."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "df.plot() یک میان‌بُر فوق‌العاده است: خودش matplotlib را صدا می‌زند، ستون‌ها را می‌خواند و نمودار می‌سازد. kind وسیلهٔ انتخاب نوع است: 'line' خط، 'bar' ستونی، 'barh' ستونی افقی، 'hist' هیستوگرام، 'pie' دایره‌ای و 'scatter' پراکندگی.",
     "en": "df.plot() is a superb shortcut: it calls matplotlib itself, reads the columns and draws. The kind option picks the type: 'line', 'bar', 'barh' (horizontal bars), 'hist', 'pie' and 'scatter'."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "خروجی df.plot یک Axes از matplotlib است؛ پس هر چیز درس‌های matplotlib این‌جا هم کار می‌کند: ax.set_title، ax.set_xlabel و … در Pyodide هم نمودار زیر کد نمایش داده می‌شود — بدون ذخیرهٔ فایل.",
     "en": "df.plot returns a matplotlib Axes; so everything from the matplotlib lessons works here too: ax.set_title, ax.set_xlabel and more. In Pyodide the chart renders right under the code — no file saving needed."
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
     "en": "Tip: for several columns plot puts them all on one Axes and builds the legend automatically; to separate them, plot each column alone or pass subplots=True."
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
    "en": "For the sales series [5, 10, 7] build a bar chart, print the bar count, set the title 'week' and print it."
   },
   "starter": "import pandas as pd\ns = pd.Series([5, 10, 7])\n# bar plot, print len(ax.patches), set title and print it\n",
   "hint": {
    "fa": "ax = s.plot(kind='bar') بعد print(len(ax.patches)) و ax.set_title('week') و print(ax.get_title()).",
    "en": "ax = s.plot(kind='bar') then print(len(ax.patches)) and ax.set_title('week') and print(ax.get_title())."
   },
   "solution": "import pandas as pd\ns = pd.Series([5, 10, 7])\nax = s.plot(kind='bar')\nprint(len(ax.patches))\nax.set_title('week')\nprint(ax.get_title())",
   "expected": "3\nweek"
  },
  "quiz": [
   {
    "q": {
     "fa": "df.plot در پس‌زمینه از چه استفاده می‌کند؟",
     "en": "What does df.plot use under the hood?"
    },
    "options": [
     {
      "fa": "matplotlib",
      "en": "matplotlib"
     },
     {
      "fa": "NumPy",
      "en": "NumPy"
     },
     {
      "fa": "sqlite",
      "en": "sqlite"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "kind='barh' چه نموداری است؟",
     "en": "What kind is kind='barh'?"
    },
    "options": [
     {
      "fa": "میله‌ای افقی",
      "en": "horizontal bars"
     },
     {
      "fa": "خطی",
      "en": "a line"
     },
     {
      "fa": "دایره‌ای",
      "en": "a pie"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی df.plot چه نوعی است؟",
     "en": "What type does df.plot return?"
    },
    "options": [
     {
      "fa": "Axes",
      "en": "Axes"
     },
     {
      "fa": "DataFrame",
      "en": "DataFrame"
     },
     {
      "fa": "None",
      "en": "None"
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
     "en": "The vertical axis must be numeric; you get ValueError. Keep text for labels, not plotted data."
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
   "en": "pandas Display Options"
  },
  "goal": {
   "fa": "در پایان این درس چند تنظیم نمایش را عوض می‌کنی: تعداد سطرها/ستون‌های نمایشی، ارقام اعشار و عرض جدول — و می‌دانی این تنظیم‌ها فقط ظاهری‌اند.",
   "en": "By the end of this lesson you tweak a few display settings: visible rows/columns, decimal places and table width — and know they are cosmetic only."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی جدول بزرگ می‌شود pandas وسطش «...» می‌گذارد. این حذف، ذهنیت توست نه داده: pd.set_option('display.max_rows', 10) نمایش را محدود می‌کند اما len(df) همه را می‌شمارد. با pd.get_option می‌توانی مقدار فعلی را بخوانی.",
     "en": "When a table grows pandas puts '...' in the middle. That hiding is a display choice, not data: pd.set_option('display.max_rows', 10) limits the VIEW while len(df) still counts everything. Read the current value with pd.get_option."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "دو تنظیم پرکاربرد دیگر: display.float_format برای تعداد ارقام اعشار (مثل '{:.2f}'.format) و display.width برای جدول‌های پهن. یادت باشد این‌ها فقط نمایش‌اند؛ اگر می‌خواهی واقعاً گرد شود از .round() استفاده کن.",
     "en": "Two more handy settings: display.float_format for decimal places (like '{:.2f}'.format) and display.width for wide tables. Remember they are display-only; for a true rounded value use .round()."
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
     "en": "Tip: reset_option restores the default; defaults can change between versions, so in teaching code prefer setting values explicitly."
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
    "en": "Set display.max_rows to 2, print it, then reset_option and print again."
   },
   "starter": "import pandas as pd\n# set max_rows to 2, print, reset, print again\n",
   "hint": {
    "fa": "pd.set_option('display.max_rows', 2) بعد print(pd.get_option('display.max_rows')) و pd.reset_option('display.max_rows') و دوباره print.",
    "en": "pd.set_option('display.max_rows', 2) then print(pd.get_option('display.max_rows')) and pd.reset_option('display.max_rows') and print again."
   },
   "solution": "import pandas as pd\npd.set_option('display.max_rows', 2)\nprint(pd.get_option('display.max_rows'))\npd.reset_option('display.max_rows')\nprint(pd.get_option('display.max_rows'))",
   "expected": "2\n60"
  },
  "quiz": [
   {
    "q": {
     "fa": "تنظیم‌های display روی داده اثر واقعی دارند؟",
     "en": "Do display options really change data?"
    },
    "options": [
     {
      "fa": "نه؛ فقط نحوهٔ نمایش است",
      "en": "no; they only change the view"
     },
     {
      "fa": "بله، مقادیر را گرد می‌کنند",
      "en": "yes, they round values"
     },
     {
      "fa": "فقط برای CSV",
      "en": "only for CSV"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام مقدار فعلی را می‌خواند؟",
     "en": "Which one reads the current value?"
    },
    "options": [
     {
      "fa": "pd.get_option",
      "en": "pd.get_option"
     },
     {
      "fa": "pd.set_option",
      "en": "pd.set_option"
     },
     {
      "fa": "pd.reset_option",
      "en": "pd.reset_option"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "برای گرد کردن واقعی از چه استفاده می‌کنیم؟",
     "en": "What do we use for true rounding?"
    },
    "options": [
     {
      "fa": ".round()",
      "en": ".round()"
     },
     {
      "fa": "set_option",
      "en": "set_option"
     },
     {
      "fa": "reset_option",
      "en": "reset_option"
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
     "en": "The value must be an integer or None; a string raises ValueError."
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
   "en": "MultiIndex: Multi-Level Indexing"
  },
  "goal": {
   "fa": "در پایان این درس یک اندیس دولایه می‌سازی، با loc به لایهٔ اول و با xs به لایهٔ دوم می‌رسی و خروجی هر سطح را پیش‌بینی می‌کنی.",
   "en": "By the end of this lesson you build a two-level index, reach level one with loc and level two with xs, and predict each level's output."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی یک کلید کافی نیست — مثلاً «شهر + ماه» — MultiIndex دو لایهٔ اندیس می‌سازد. df.loc['tehran'] همهٔ ردیف‌های تهران را می‌دهد و df.xs(1, level=1) از لایهٔ دوم (مثلاً ماه ۱) در همهٔ شهرها می‌گیرد. نتیجهٔ groupby چند ستونی خودش MultiIndex می‌شود.",
     "en": "When one key is not enough — say 'city + month' — MultiIndex builds two index levels. df.loc['tehran'] gives all tehran rows and df.xs(1, level=1) takes level two (month 1) across all cities. The result of a multi-column groupby becomes a MultiIndex by itself."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "قانون مختصات: هر اندیس در loc لایه‌ای جلوتر می‌رود. برای گرفتن یک خانه: df.loc[('tehran', 1)] یا df.loc[('tehran', 1), 'pop']. اگر گیج شدی، reset_index() همه‌چیز را به جدول عادی برمی‌گرداند — راه فرار امن همیشه باز است.",
     "en": "The coordinate rule: each index in loc advances one level. For one cell: df.loc[('tehran', 1)] or df.loc[('tehran', 1), 'pop']. If confused, reset_index() returns everything to a plain table — the escape hatch is always open."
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
     "en": "Tip: sort_index your MultiIndex; lookups on a sorted index are faster and warning-free."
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
    "en": "With a two-level MultiIndex read the score 18 at ('sara', 'math') and sum all of sara's scores with loc; print both."
   },
   "starter": "import pandas as pd\nidx = pd.MultiIndex.from_tuples([('sara', 'math'), ('sara', 'art'), ('ali', 'math')])\ndf = pd.DataFrame({'score': [18, 15, 12]}, index=idx)\n# 1) print df.loc[('sara', 'math'), 'score']\n# 2) print sum of sara's scores\n",
   "hint": {
    "fa": "print(df.loc[('sara', 'math'), 'score']) و بعد print(df.loc['sara', 'score'].sum()).",
    "en": "print(df.loc[('sara', 'math'), 'score']) then print(df.loc['sara', 'score'].sum())."
   },
   "solution": "import pandas as pd\nidx = pd.MultiIndex.from_tuples([('sara', 'math'), ('sara', 'art'), ('ali', 'math')])\ndf = pd.DataFrame({'score': [18, 15, 12]}, index=idx)\nprint(df.loc[('sara', 'math'), 'score'])\nprint(df.loc['sara', 'score'].sum())",
   "expected": "18\n33"
  },
  "quiz": [
   {
    "q": {
     "fa": "xs به کدام لایه می‌رسی؟",
     "en": "What does xs reach?"
    },
    "options": [
     {
      "fa": "هر لایه با level",
      "en": "any level via the level parameter"
     },
     {
      "fa": "فقط لایهٔ اول",
      "en": "only level one"
     },
     {
      "fa": "ستون‌ها",
      "en": "columns"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "groupby دو ستونی چه اندیسی می‌سازد؟",
     "en": "What index does a two-column groupby build?"
    },
    "options": [
     {
      "fa": "MultiIndex",
      "en": "a MultiIndex"
     },
     {
      "fa": "اندیس عددی ساده",
      "en": "a plain numeric index"
     },
     {
      "fa": "بدون اندیس",
      "en": "no index"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "راه امن برای بیرون آمدن از MultiIndex چیست؟",
     "en": "What is the safe way out of a MultiIndex?"
    },
    "options": [
     {
      "fa": "reset_index()",
      "en": "reset_index()"
     },
     {
      "fa": "dropna()",
      "en": "dropna()"
     },
     {
      "fa": "astype(str)",
      "en": "astype(str)"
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
     "en": "For a multi-level key pass a tuple: df.loc[('a', 1)]; the comma form can mean (row, column) and gets confusing."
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
   "en": "Chaining and pipe"
  },
  "goal": {
   "fa": "در پایان این درس یک خطِ خوانا از assign/query/sort_values می‌سازی، با pipe تابع سفارشی را وسط زنجیره می‌گنجانی و می‌فهمی چرا این سبک خطاها را کم می‌کند.",
   "en": "By the end of this lesson you build a readable one-liner from assign/query/sort_values, insert a custom function mid-chain with pipe and understand why this style reduces bugs."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "سبک زنجیره یعنی هر قدم روی خروجی قدم قبلی: (df.assign(ratio=df['x']/df['y']).query('ratio > 1').sort_values('ratio')). پرانتز بیرونی اجازهٔ چندخطی بودن می‌دهد و ترتیب از بالا به پایین می‌شود — مثل دستور آشپزی، خوانا و قابل‌ردیابی.",
     "en": "Chaining means each step operates on the previous step's output: (df.assign(ratio=df['x']/df['y']).query('ratio > 1').sort_values('ratio')). The outer parentheses allow multi-line writing and the order reads top to bottom — like a recipe, readable and traceable."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "pipe تابع دلخواه تو را وسط زنجیره صدا می‌زند: df.pipe(add_one) یعنی add_one(df) اما داخل جریان. قانون: تابع فقط DataFrame بگیرد و DataFrame برگرداند؛ این‌طور هر تکه مثل لگو به زنجیره می‌چسبد و تست‌کردنش ساده است.",
     "en": "pipe calls your custom function in mid-chain: df.pipe(add_one) means add_one(df) but inside the flow. The rule: a function that only takes a DataFrame and returns a DataFrame; then every piece snaps into the chain like Lego and stays easy to test."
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
     "en": "Tip: never mutate the original table inside a chain; chains work on copies, which means your source data always stays safe."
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
    "en": "Build a chain: add dbl = x*2 with assign, keep dbl >= 4 rows with query and print the x values."
   },
   "starter": "import pandas as pd\ndf = pd.DataFrame({'x': [1, 2, 3]})\n# chain: assign dbl, query dbl >= 4, print x list\n",
   "hint": {
    "fa": "(df.assign(dbl=df['x'] * 2).query('dbl >= 4'))['x'].tolist() چاپ کن.",
    "en": "Print (df.assign(dbl=df['x'] * 2).query('dbl >= 4'))['x'].tolist()."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'x': [1, 2, 3]})\nres = df.assign(dbl=df['x'] * 2).query('dbl >= 4')\nprint(res['x'].tolist())",
   "expected": "[2, 3]"
  },
  "quiz": [
   {
    "q": {
     "fa": "pipe چه کاری می‌کند؟",
     "en": "What does pipe do?"
    },
    "options": [
     {
      "fa": "تابع سفارشی را وسط زنجیره صدا می‌زند",
      "en": "calls your custom function mid-chain"
     },
     {
      "fa": "جدول را مرتب می‌کند",
      "en": "sorts the table"
     },
     {
      "fa": "ستون حذف می‌کند",
      "en": "drops a column"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چرا زنجیره خطا کمتر می‌کند؟",
     "en": "Why does chaining reduce bugs?"
    },
    "options": [
     {
      "fa": "هر قدم خروجی مشخص دارد و ترتیب خوانا است",
      "en": "each step has a clear output and the order reads clearly"
     },
     {
      "fa": "چون سریع‌تر است",
      "en": "because it is faster"
     },
     {
      "fa": "چون حافظه می‌گیرد",
      "en": "because it saves memory"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "قرارداد تابع pipe چیست؟",
     "en": "What is the pipe function contract?"
    },
    "options": [
     {
      "fa": "DataFrame می‌گیرد، DataFrame برمی‌گرداند",
      "en": "takes a DataFrame, returns a DataFrame"
     },
     {
      "fa": "لیست می‌گیرد",
      "en": "takes a list"
     },
     {
      "fa": "هیچ ورودی ندارد",
      "en": "takes no input"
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
     "en": "query only sees existing columns; assign first, then query — step order in a chain matters."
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
   "en": "Performance: Vectorize, Don't Loop"
  },
  "goal": {
   "fa": "در پایان این درس می‌دانی چرا حلقهٔ for روی DataFrame کند است، کجا از .values یا .to_numpy استفاده کنی و سه قانون سرعت pandas را بلدی.",
   "en": "By the end of this lesson you know why a for loop over a DataFrame is slow, when to reach for .values/.to_numpy and three pandas speed rules."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "حلقه روی ردیف‌ها مثل این است که برای جمع ۱۰۰ عدد، صد بار دفتر را باز و ببندی؛ عملیات برداری یک بار دفتر را باز می‌کند و همه را با یک دستور جمع می‌زند. تفاوت سرعت روی ۱۰۰٬۰۰۰ ردیف به صد برابر می‌رسد.",
     "en": "Looping over rows is like opening and closing the notebook 100 times to add 100 numbers; a vectorized operation opens it once and adds everything with one command. On 100,000 rows the speed gap reaches 100x."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "سه قانون سرعت: ۱) اول عملیات برداری، ۲) بعد .values/.to_numpy برای رفتن به سطح NumPy، ۳) آخر راه apply/iterrows. برای ساختن ستون، assign یا مستقیم df['new'] = ... برداری. برای سنجش، %%time یا timeit بزن تا حدس نزنی، اندازه بگیری!",
     "en": "Three speed rules: 1) vectorized ops first, 2) .values/.to_numpy to drop to NumPy level, 3) apply/iterrows only as the last resort. To build a column use assign or a direct vectorized df['new'] = .... To measure, use timeit — never guess, measure!"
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
     "en": "Tip: iterrows converts every row into a Series — that conversion itself is expensive. If you must, itertuples is faster because tuples are light."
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
    "en": "Compute the sum of column x three ways: df['x'].sum(), df['x'].values.sum() and sum(df['x'].tolist()) — print all three to see they agree."
   },
   "starter": "import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({'x': [1, 2, 3, 4]})\n# print the three sums\n",
   "hint": {
    "fa": "سه خط print: df['x'].sum()، df['x'].values.sum() و sum(df['x'].tolist()).",
    "en": "Three prints: df['x'].sum(), df['x'].values.sum() and sum(df['x'].tolist())."
   },
   "solution": "import pandas as pd\ndf = pd.DataFrame({'x': [1, 2, 3, 4]})\nprint(df['x'].sum())\nprint(df['x'].values.sum())\nprint(sum(df['x'].tolist()))",
   "expected": "10\n10\n10"
  },
  "quiz": [
   {
    "q": {
     "fa": "سریع‌ترین راه جمع ستون چیست؟",
     "en": "What is the fastest way to sum a column?"
    },
    "options": [
     {
      "fa": "df['x'].sum()",
      "en": "df['x'].sum()"
     },
     {
      "fa": "حلقهٔ for روی ردیف‌ها",
      "en": "a for loop over rows"
     },
     {
      "fa": "apply با lambda",
      "en": "apply with a lambda"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "df['x'].values چه می‌دهد؟",
     "en": "What does df['x'].values give?"
    },
    "options": [
     {
      "fa": "آرایهٔ NumPy زیرین",
      "en": "the underlying NumPy array"
     },
     {
      "fa": "لیست پایتونی",
      "en": "a Python list"
     },
     {
      "fa": "دیتابیس",
      "en": "a database"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "ترتیب انتخاب ابزار سرعت چیست؟",
     "en": "What is the tool order for speed?"
    },
    "options": [
     {
      "fa": "برداری → NumPy → apply/loop",
      "en": "vectorized -> NumPy -> apply/loop"
     },
     {
      "fa": "حلقه → apply → برداری",
      "en": "loop -> apply -> vectorized"
     },
     {
      "fa": "فرقی ندارد",
      "en": "it does not matter"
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
     "en": "It works but takes minutes for 100k rows; df['new'] = df['x'] * 2 gives the same answer in milliseconds."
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
   "en": "Project: Cleaning Raw Data"
  },
  "goal": {
   "fa": "در پایان این پروژه خط لولهٔ پاک‌سازی کامل می‌سازی: حذف ردیف‌های خالی، حذف تکراری‌ها، تبدیل نوع و بازنشانی اندیس — و در هر قدم تعداد ردیف‌ها را می‌سنجی.",
   "en": "By the end of this project you build a full cleaning pipeline: drop empty rows, drop duplicates, convert types and reset the index — measuring row counts at every step."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "دادهٔ واقعی کثیف می‌آید: ردیف ناقص، تکرار، عددِ متنی. ترتیب پاک‌سازی مهم است: اول dropna (ردیف بی‌نام مفید نیست)، بعد drop_duplicates (تکرار آمار را خراب می‌کند)، بعد astype (محاسبه روی متن خطا می‌دهد) و در آخر reset_index(drop=True).",
     "en": "Real data arrives dirty: incomplete rows, duplicates, numbers-as-text. The cleaning order matters: dropna first (an unnamed row is useless), then drop_duplicates (duplicates corrupt statistics), then astype (math on text fails), finally reset_index(drop=True)."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "قانون حرفه‌ای: هر قدم را بسنج! len(df) قبل و بعد از هر پاک‌سازی چاپ کن تا دقیقاً بدانی چند ردیف از هر دلیل رفت. گزارش پاک‌سازی به همین‌قدر برای ناظر داده مهم است که خود داده؛ حذف بی‌حساب = بوی گندمک.",
     "en": "Pro rule: measure every step! Print len(df) before and after each cleaning action so you know exactly how many rows left and why. A cleaning report matters as much as the data itself to any data auditor; blind deletion smells like fraud."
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
     "en": "Tip: dropna with subset=['name'] drops only rows whose name is empty — less, more precise deletion. The default looks at all columns."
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
    "en": "Build the pipeline: dropna, then drop_duplicates, then price to int, finally reset_index(drop=True); print the row count before and after."
   },
   "starter": "import pandas as pd\nraw = pd.DataFrame({'name': ['ali', 'sara', 'sara', None], 'price': ['10', '20', '20', '30']})\n# pipeline + print len before and after\n",
   "hint": {
    "fa": "print(len(raw)) اول؛ بعد clean = raw.dropna().drop_duplicates().reset_index(drop=True) و print(len(clean)).",
    "en": "print(len(raw)) first; then clean = raw.dropna().drop_duplicates().reset_index(drop=True) and print(len(clean))."
   },
   "solution": "import pandas as pd\nraw = pd.DataFrame({'name': ['ali', 'sara', 'sara', None], 'price': ['10', '20', '20', '30']})\nprint(len(raw))\nclean = raw.dropna().drop_duplicates().reset_index(drop=True)\nprint(len(clean))",
   "expected": "4\n2"
  },
  "quiz": [
   {
    "q": {
     "fa": "ترتیب درست پاک‌سازی چیست؟",
     "en": "What is the right cleaning order?"
    },
    "options": [
     {
      "fa": "dropna → drop_duplicates → astype → reset_index",
      "en": "dropna -> drop_duplicates -> astype -> reset_index"
     },
     {
      "fa": "astype → dropna → reset",
      "en": "astype -> dropna -> reset"
     },
     {
      "fa": "ترتیب مهم نیست",
      "en": "order does not matter"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چرا هر قدم را می‌سنجیم؟",
     "en": "Why measure each step?"
    },
    "options": [
     {
      "fa": "تا بدانیم چند ردیف حذف شد و گزارش شفاف باشد",
      "en": "to know how many rows dropped and keep the report transparent"
     },
     {
      "fa": "تا کد سریع‌تر شود",
      "en": "to make the code faster"
     },
     {
      "fa": "لا ضرورتی ندارد",
      "en": "no reason, skip it"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "dropna با subset چه تفاوتی دارد؟",
     "en": "How does dropna with subset differ?"
    },
    "options": [
     {
      "fa": "فقط ستون‌های مشخص را ملاک می‌گیرد",
      "en": "only looks at the given columns"
     },
     {
      "fa": "همهٔ ستون‌ها را فیلتر می‌کند",
      "en": "filters all columns"
     },
     {
      "fa": "ستون خالی می‌سازد",
      "en": "creates empty columns"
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
     "en": "NaN cannot convert to int and errors; drop empties first, then change the type."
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
   "en": "Project: Weather Report"
  },
  "goal": {
   "fa": "در پایان این پروژه یک گزارش هواشناسی هفتگی کامل می‌سازی: اندیس تاریخی، میانگین دما، بیشینهٔ میانگین متحرک، روزهای گرم و بالاترین روز با argsort — همهٔ آموخته‌های pandas یک‌جا.",
   "en": "By the end of this project you build a complete weekly weather report: a date index, mean temperature, the max of the moving average, hot days and the hottest day via argsort — every pandas skill together."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "این پروژه همهٔ تکه‌های دوره را به هم می‌دوزد: اندیس تاریخی (درس ۲۵)، resample/rolling (درس ۲۶)، mask (درس ۷)، rank و argsort (درس‌های ۸ و numpy). گزارش هواشناسی یکی از پرتکرارترین قالب‌های داده در دنیای واقعی است.",
     "en": "This project stitches the whole course together: date index (lesson 25), resample/rolling (26), masks (7), rank and argsort (8 and the NumPy track). A weather report is one of the most repeated data formats in the real world."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "حرفه‌ای‌ها برای «روز گرم‌تر» همیشه از مقایسهٔ mean متحرک استفاده می‌کنند، نه عدد خام — چون عدد خام ممکن است روز یک‌بارگی باشد. میانگین سه‌روزه روند را نشان می‌دهد. این تفاوت «تحلیل» و «چک‌کردن اعداد» است.",
     "en": "Professionals always compare the moving average, not the raw number, to find 'the hotter day' — a raw value may be a one-off. The three-day average shows the trend. That is the difference between 'analysis' and 'number checking'."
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
     "en": "Tip: w['temp'].idxmax() gives the hottest date directly; strftime('%A') turns it into the weekday name."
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
    "en": "For the week [14, 16, 13, 19, 21, 18, 15] with a date index print: the week's mean (round 1), the count of days >= 18 and the hottest day's date."
   },
   "starter": "import pandas as pd\nw = pd.Series([14, 16, 13, 19, 21, 18, 15], index=pd.date_range('2024-07-01', periods=7, freq='D'))\n# 1) mean rounded to 1\n# 2) count of temps >= 18\n# 3) idxmax date as string\n",
   "hint": {
    "fa": "سه print: w.mean().round(1)، (w >= 18).sum() و str(w.idxmax().date()).",
    "en": "Three prints: w.mean().round(1), (w >= 18).sum() and str(w.idxmax().date())."
   },
   "solution": "import pandas as pd\nw = pd.Series([14, 16, 13, 19, 21, 18, 15], index=pd.date_range('2024-07-01', periods=7, freq='D'))\nprint(w.mean().round(1))\nprint((w >= 18).sum())\nprint(str(w.idxmax().date()))",
   "expected": "16.6\n3\n2024-07-05"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای یافتن روند از چه استفاده می‌کنیم؟",
     "en": "What do we use to find the trend?"
    },
    "options": [
     {
      "fa": "میانگین متحرک rolling",
      "en": "the rolling moving average"
     },
     {
      "fa": "عدد خام هر روز",
      "en": "each day's raw number"
     },
     {
      "fa": "تعداد ردیف‌ها",
      "en": "the row count"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "idxmax چه می‌دهد؟",
     "en": "What does idxmax give?"
    },
    "options": [
     {
      "fa": "اندیس (اینجا: تاریخ) بزرگ‌ترین عضو",
      "en": "the index (here: date) of the biggest member"
     },
     {
      "fa": "مقدار بزرگ‌ترین",
      "en": "the biggest value"
     },
     {
      "fa": "میانگین",
      "en": "the mean"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "resample('3D') در پروژه چه کرد؟",
     "en": "What did resample('3D') do in the project?"
    },
    "options": [
     {
      "fa": "بیشینهٔ هر سه روز را داد",
      "en": "gave each 3-day bucket's max"
     },
     {
      "fa": "همه را جمع کرد",
      "en": "summed everything"
     },
     {
      "fa": "اندیس را حذف کرد",
      "en": "dropped the index"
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
     "en": "The mean computes per column; for a single number select the column first: w['temp'].mean()."
    }
   }
  ]
 }
]
