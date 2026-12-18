export const LESSONS = [
 {
  "id": "numpy-01-what-is-numpy",
  "library": "numpy",
  "level": "beginner",
  "order": 1,
  "minutes": 10,
  "tags": [
   "numpy",
   "array",
   "basics"
  ],
  "points": 10,
  "animation": "array-create",
  "title": {
   "fa": "NumPy چیست؟",
   "en": "What is NumPy?",
   "ar": "ما هي NumPy؟"
  },
  "goal": {
   "fa": "بفهمی NumPy چیست و چرا آرایه‌های آن خیلی سریع‌تر از لیست‌های پایتون با اعداد کار می‌کنند.",
   "en": "Understand what NumPy is and why its arrays handle numbers much faster than Python lists.",
   "ar": "أن تفهم ما هي NumPy ولماذا تعالج مصفوفاتها الأرقام أسرع بكثير من قوائم بايثون."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "NumPy مهم‌ترین کتابخانه‌ی پایتون برای کار با اعداد است. کتابخانه یعنی جعبه‌ابزاری پر از ابزارهای آماده که برنامه‌نویسان دیگر ساخته‌اند و تو می‌توانی از آن‌ها استفاده کنی. اگر پایتون را یک آشپزخانه بدانی، NumPy مثل یک دستگاه غذاساز حرفه‌ای است: همان کاری را که با دست انجام می‌دادی، سریع‌تر و تمیزتر انجام می‌دهد.",
     "en": "NumPy is the most important Python library for working with numbers. A library is a toolbox full of ready-made tools that other programmers built and you can use. If Python were a kitchen, NumPy would be a professional food processor: it does what you did by hand, only faster and cleaner.",
     "ar": "NumPy هي أهم مكتبة في بايثون للعمل مع الأرقام. المكتبة هي صندوق أدوات مليء بأدوات جاهزة بناها مبرمجون آخرون ويمكنك أنت استخدامها. إذا كانت بايثون مطبخا فـ NumPy مثل خلاط احترافي: يقوم بالعمل الذي كنت تفعله بيدك، لكن أسرع وأنظف."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nscores = [18, 15, 20]\nprint(scores + scores)",
    "out": "[18, 15, 20, 18, 15, 20]"
   },
   {
    "t": "p",
    "x": {
     "fa": "می‌بینی که لیست پایتون دو لیست را فقط پشت سر هم می‌چسباند و حسابی انجام نمی‌دهد. اما آرایه NumPy می‌داند که با اعداد باید حساب کند. آرایه یعنی ردیفی از اعداد که کنار هم در حافظه نشسته‌اند؛ مثل ردیف صندلی‌های یک کلاس که هر صندلی یک شماره دارد.",
     "en": "You can see that a Python list only glues two lists together and does no real math. But a NumPy array knows that numbers are meant for calculation. An array is a row of numbers sitting side by side in memory, like a row of classroom seats where each seat has a number.",
     "ar": "ترى أن قائمة بايثون تلصق القائمتين معا فقط ولا تقوم بحساب حقيقي. لكن مصفوفة NumPy تعرف أن الأرقام مخصصة للحساب. المصفوفة هي صف من الأرقام جالسة جنبا إلى جنب في الذاكرة، مثل صف مقاعد في فصل لكل مقعد فيه رقم."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([18, 15, 20])\nprint(a + 1)",
    "out": "[19 16 21]"
   },
   {
    "t": "note",
    "x": {
     "fa": "به اضافه شدن یک عدد روی همه‌ی عناصر، عملیات عنصر به عنصر می‌گویند؛ یعنی هر عنصر جداگانه با آن عدد حساب می‌شود. دقت کن خروجی آرایه بین اعداد فاصله دارد نه ویرگول؛ همین نشانه می‌گوید با NumPy کار می‌کنی نه با لیست پایتون.",
     "en": "Applying one number over all elements is called an element-wise operation; each element is calculated with that number separately. Notice that an array prints with spaces between numbers, not commas; that sign alone tells you it is NumPy, not a Python list.",
     "ar": "تطبيق رقم واحد فوق جميع العناصر يسمى العملية عنصرا بعنصر؛ أي أن كل عنصر يحسب مع ذلك الرقم على حدة. لاحظ أن المصفوفة تطبع بمسافات بين الأرقام وليس بفواصل؛ هذه العلامة وحدها تخبرك أنك تعمل مع NumPy وليس مع قائمة بايثون."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "قد سه دوستت ۱۶۰ و ۱۵۵ و ۱۷۰ سانتی‌متر است. لیست heights را به آرایه تبدیل کن و از قد هر کدام ۱۰ سانتی‌متر کم کن، بعد نتیجه را چاپ کن.",
    "en": "Your three friends are 160, 155 and 170 centimeters tall. Turn the heights list into an array, subtract 10 centimeters from each height, then print the result.",
    "ar": "أطوال أصدقائك الثلاثة هي 160 و155 و170 سنتيمترا. حوّل قائمة heights إلى مصفوفة، واطرح 10 سنتيمترات من كل طول، ثم اطبع النتيجة."
   },
   "hint": {
    "fa": "اول با np.array لیست را به آرایه تبدیل کن، بعد از کل آرایه ۱۰ کم کن و با print نشان بده.",
    "en": "First convert the list with np.array, then subtract 10 from the whole array and show it with print.",
    "ar": "أولا حوّل القائمة بـ np.array، ثم اطرح 10 من المصفوفة كلها وأظهر النتيجة بـ print."
   },
   "starter": "import numpy as np\nheights = [160, 155, 170]\n# لیست را به آرایه تبدیل کن، ۱۰ کم کن و چاپ کن",
   "solution": "import numpy as np\nheights = [160, 155, 170]\na = np.array(heights)\nprint(a - 10)",
   "expected": "[150 145 160]"
  },
  "quiz": [
   {
    "q": {
     "fa": "اگر scores یک لیست پایتون باشد، خروجی print(scores + scores) چیست؟",
     "en": "If scores is a Python list, what does print(scores + scores) output?",
     "ar": "إذا كانت scores قائمة بايثون، فماذا تطبع print(scores + scores)؟"
    },
    "options": [
     {
      "fa": "دو لیست پشت سر هم: [18, 15, 20, 18, 15, 20]",
      "en": "Two lists glued together: [18, 15, 20, 18, 15, 20]",
      "ar": "قائمتان متلاصقتان: [18, 15, 20, 18, 15, 20]"
     },
     {
      "fa": "هر نمره با خودش جمع می‌شود: [36, 30, 40]",
      "en": "Each score is added to itself: [36, 30, 40]",
      "ar": "تضاف كل درجة إلى نفسها: [36, 30, 40]"
     },
     {
      "fa": "برنامه خطا می‌دهد و هیچ چیز چاپ نمی‌شود",
      "en": "The program crashes and prints nothing",
      "ar": "البرنامج يفشل ولا يطبع شيئا"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اگر a آرایه‌ای با مقدار [18, 15, 20] باشد، print(a + 1) چه می‌چاپد؟",
     "en": "If a is an array holding [18, 15, 20], what does print(a + 1) print?",
     "ar": "إذا كانت a مصفوفة تحمل [18, 15, 20]، فماذا تطبع print(a + 1)؟"
    },
    "options": [
     {
      "fa": "عدد ۱ را به انتهای آرایه می‌چسباند",
      "en": "It glues the number 1 to the end of the array",
      "ar": "تلصق الرقم 1 في نهاية المصفوفة"
     },
     {
      "fa": "[19 16 21] چون به هر عنصر یک واحد اضافه می‌شود",
      "en": "[19 16 21] because 1 is added to every element",
      "ar": "[19 16 21] لأنه يضاف 1 إلى كل عنصر"
     },
     {
      "fa": "فقط اولین عنصر می‌شود ۲",
      "en": "Only the first element becomes 2",
      "ar": "العنصر الأول فقط يصبح 2"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "NumPy بیشتر برای چه کاری ساخته شده است؟",
     "en": "What was NumPy mostly built for?",
     "ar": "لماذا بُنيت NumPy بالأساس؟"
    },
    "options": [
     {
      "fa": "ساختن وب‌سایت",
      "en": "Building websites",
      "ar": "بناء المواقع"
     },
     {
      "fa": "نوشتن نامه و متن",
      "en": "Writing letters and texts",
      "ar": "كتابة الرسائل والنصوص"
     },
     {
      "fa": "حساب سریع روی ردیف‌های عدد",
      "en": "Fast calculation on rows of numbers",
      "ar": "الحساب السريع على صفوف الأرقام"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\nscores = [18, 15, 20]\nprint(scores + 1)",
    "why": {
     "fa": "لیست پایتون نمی‌تواند با یک عدد جمع شود و خطای TypeError می‌دهد؛ جمع با یک عدد مخصوص آرایه‌های NumPy است. اول لیست را با np.array به آرایه تبدیل کن.",
     "en": "A Python list cannot be added to a number and raises TypeError; adding a single number works on NumPy arrays. First turn the list into an array with np.array.",
     "ar": "لا يمكن جمع قائمة بايثون مع رقم وتظهر رسالة TypeError؛ الجمع مع رقم واحد مخصص لمصفوفات NumPy. حوّل القائمة أولا إلى مصفوفة بـ np.array."
    }
   },
   {
    "bad": "import numpy\nprint(array([1, 2, 3]))",
    "why": {
     "fa": "توابع NumPy با پیشوند np صدا زده می‌شوند؛ اینجا باید بنویسی np.array([1, 2, 3]) وگرنه خطای NameError می‌گیری.",
     "en": "NumPy functions are called with the np prefix; here you must write np.array([1, 2, 3]) or you get a NameError.",
     "ar": "تُستدعى دوال NumPy بالبادئة np؛ هنا يجب أن تكتب np.array([1, 2, 3]) وإلا ظهر خطأ NameError."
    }
   }
  ]
 },
 {
  "id": "numpy-02-create-array",
  "library": "numpy",
  "level": "beginner",
  "order": 2,
  "minutes": 10,
  "tags": [
   "numpy",
   "array",
   "basics"
  ],
  "points": 10,
  "animation": "array-create",
  "title": {
   "fa": "ساخت آرایه با np.array",
   "en": "Creating an Array with np.array",
   "ar": "إنشاء مصفوفة بـ np.array"
  },
  "goal": {
   "fa": "یاد بگیری چطور از یک لیست ساده پایتون یک آرایه NumPy بسازی و نوع آن را ببینی.",
   "en": "Learn how to turn a simple Python list into a NumPy array and inspect its type.",
   "ar": "تعلم كيف تحول قائمة بايثون بسيطة إلى مصفوفة NumPy وتتعرف على نوعها."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "ساخت آرایه مثل خریدن یک تخته‌ی مخصوص برای نمره‌هاست: لیست پایتون را می‌دهی و np.array آن را به ردیفی مرتب از اعداد تبدیل می‌کند. به هر عدد داخل آرایه عنصر می‌گوییم. عنصرها می‌توانند سن، نمره یا قیمت باشند؛ مهم این است که همه از یک جنس باشند.",
     "en": "Creating an array is like buying a special board for your grades: you hand over a Python list and np.array turns it into a tidy row of numbers. Each number inside an array is called an element. Elements can be ages, grades or prices; what matters is that they all share one kind.",
     "ar": "إنشاء المصفوفة مثل شراء لوحة خاصة للدرجات: تعطي قائمة بايثون وnp.array يحولها إلى صف مرتب من الأرقام. كل رقم داخل المصفوفة يسمى عنصرا. يمكن أن تكون العناصر أعمارا أو درجات أو أسعارا؛ والمهم أن تكون جميعها من نوع واحد."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nages = [12, 15, 11, 14]\na = np.array(ages)\nprint(a)",
    "out": "[12 15 11 14]"
   },
   {
    "t": "p",
    "x": {
     "fa": "آرایه‌ای که np.array می‌سازد از جنس ndarray است؛ یعنی آرایه‌ی چندبعدی مخصوص NumPy. فعلا با آرایه‌های یک‌بعدی کار می‌کنیم که مثل یک ردیف ساده‌اند. ویژگی ndim تعداد بعد آرایه را می‌گوید؛ برای یک ردیف ساده، همین عدد ۱ است.",
     "en": "The array np.array builds is of the ndarray kind, the multi-dimensional array made for NumPy. For now we work with one-dimensional arrays that are like a simple row. The ndim attribute reports the number of dimensions; for a simple row it is just 1.",
     "ar": "المصفوفة التي ينشئها np.array من نوع ndarray أي المصفوفة متعددة الأبعاد المخصصة لـ NumPy. نعمل الآن مع المصفوفات أحادية البعد التي تشبه صفا بسيطا. الخاصية ndim تخبرك بعداد الأبعاد؛ ولصف بسيط تكون 1."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([10, 20, 30])\nprint(type(a))\nprint(a.ndim)",
    "out": "<class 'numpy.ndarray'>\n1"
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر عناصر لیست ناجور باشند، مثل عدد و متن کنار هم، NumPy همه را به یک نوع مشترک تبدیل می‌کند؛ مثلا همه را متن می‌کند و حساب از دست می‌رود. پس از اول فقط اعداد خالص به np.array بده.",
     "en": "If the list mixes kinds, like numbers and text together, NumPy converts everything to one common type; for example everything becomes text and the math is lost. So pass pure numbers to np.array from the start.",
     "ar": "إذا اختلطت الأنواع في القائمة، كالأرقام والنصوص معا، فـ NumPy يحول الكل إلى نوع مشترك واحد؛ مثلا تصبح جميعها نصا ويضيع الحساب. لذا مرر أرقاما نقية إلى np.array من البداية."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "سه دوستت به ترتیب ۳ و ۷ و ۱ آبنبات دارند. لیست sweets را به آرایه تبدیل کن و چاپش کن تا شکل آرایه را با چشم خودت ببینی.",
    "en": "Your three friends have 3, 7 and 1 candies. Turn the sweets list into an array and print it so you see the shape of an array with your own eyes.",
    "ar": "لأصدقائك الثلاثة 3 و7 و1 حلوى. حوّل قائمة sweets إلى مصفوفة واطبعها لترى شكل المصفوفة بعينيك."
   },
   "hint": {
    "fa": "فقط یک خط کم داری: a = np.array(sweets) بنویس و بعد a را چاپ کن.",
    "en": "You are one line short: write a = np.array(sweets) and then print a.",
    "ar": "ينقصك سطر واحد: اكتب a = np.array(sweets) ثم اطبع a."
   },
   "starter": "import numpy as np\nsweets = [3, 7, 1]\n# a را با np.array بساز و چاپش کن",
   "solution": "import numpy as np\nsweets = [3, 7, 1]\na = np.array(sweets)\nprint(a)",
   "expected": "[3 7 1]"
  },
  "quiz": [
   {
    "q": {
     "fa": "خروجی print(np.array([3, 5, 7])) چیست؟",
     "en": "What does print(np.array([3, 5, 7])) output?",
     "ar": "ماذا تطبع print(np.array([3, 5, 7]))؟"
    },
    "options": [
     {
      "fa": "[3, 5, 7] با ویرگول مثل لیست",
      "en": "[3, 5, 7] with commas like a list",
      "ar": "[3, 5, 7] بفواصل مثل القائمة"
     },
     {
      "fa": "[3 5 7] با فاصله، چون آرایه است",
      "en": "[3 5 7] with spaces, because it is an array",
      "ar": "[3 5 7] بمسافات لأنها مصفوفة"
     },
     {
      "fa": "۳۵۷ بدون هیچ فاصله‌ای",
      "en": "357 with no space at all",
      "ar": "357 دون أي مسافة"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "خروجی type(np.array([1, 2])) چیست؟",
     "en": "What does type(np.array([1, 2])) output?",
     "ar": "ماذا يعطي type(np.array([1, 2]))؟"
    },
    "options": [
     {
      "fa": "<class 'list'>",
      "en": "<class 'list'>",
      "ar": "<class 'list'>"
     },
     {
      "fa": "<class 'int'>",
      "en": "<class 'int'>",
      "ar": "<class 'int'>"
     },
     {
      "fa": "<class 'numpy.ndarray'>",
      "en": "<class 'numpy.ndarray'>",
      "ar": "<class 'numpy.ndarray'>"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "برای ساختن آرایه، به np.array معمولا چه می‌دهیم؟",
     "en": "What do we usually pass to np.array to build an array?",
     "ar": "ماذا نعطي عادة لـ np.array لبناء مصفوفة؟"
    },
    "options": [
     {
      "fa": "یک لیست از اعداد",
      "en": "A list of numbers",
      "ar": "قائمة من الأرقام"
     },
     {
      "fa": "فقط یک عدد تکی",
      "en": "Just a single number",
      "ar": "رقما واحدا فقط"
     },
     {
      "fa": "هیچ چیزی؛ آرایه خالی می‌سازد",
      "en": "Nothing; it builds an empty array",
      "ar": "لا شيء؛ يبني مصفوفة فارغة"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\nnp.array(1, 2, 3)",
    "why": {
     "fa": "np.array انتظار یک لیست را دارد نه چند عدد جدا؛ درستش np.array([1, 2, 3]) است وگرنه خطای TypeError می‌گیری.",
     "en": "np.array expects a list, not several separate numbers; the right form is np.array([1, 2, 3]) or you get a TypeError.",
     "ar": "تتوقع np.array قائمة وليس عدة أرقام منفصلة؛ الصواب np.array([1, 2, 3]) وإلا ظهر خطأ TypeError."
    }
   },
   {
    "bad": "import numpy as np\nnp.Array([1, 2, 3])",
    "why": {
     "fa": "اسم تابع با حرف کوچک است: np.array نه np.Array؛ پایتون به بزرگی و کوچکی حروف حساس است و AttributeError می‌دهد.",
     "en": "The function name is lowercase: np.array, not np.Array; Python is case sensitive and raises AttributeError.",
     "ar": "اسم الدالة بحروف صغيرة: np.array وليس np.Array؛ فبايثون حساسة لحالة الحروف ويعطي AttributeError."
    }
   }
  ]
 },
 {
  "id": "numpy-03-2d-arrays",
  "library": "numpy",
  "level": "beginner",
  "order": 3,
  "minutes": 12,
  "tags": [
   "numpy",
   "matrix",
   "shape"
  ],
  "points": 10,
  "animation": "reshape",
  "title": {
   "fa": "آرایه دوبعدی و ماتریس",
   "en": "Two-Dimensional Arrays and Matrices",
   "ar": "المصفوفات ثنائية البعد"
  },
  "goal": {
   "fa": "آرایه دوبعدی بسازی و شکل (shape) و نوع داده (dtype) آن را بخوانی.",
   "en": "Build a 2-D array and read its shape and dtype.",
   "ar": "أنشئ مصفوفة ثنائية البعد وتقرأ شكلها ونوع بياناتها."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "گاهی داده‌ها در جدول زندگی می‌کنند: نمره‌های چند دانش‌آموز در چند درس، مثل جدول کارنامه. برای این حالت آرایه دوبعدی را داریم؛ آرایه‌ای با ردیف و ستون که به آن ماتریس هم می‌گویند. برای ساختنش کافی است به np.array یک لیست از لیست‌ها بدهی؛ هر لیست داخلی یک ردیف جدول است.",
     "en": "Sometimes data lives in tables: the grades of several students in several subjects, like a report card. For this we have the two-dimensional array, an array with rows and columns that is also called a matrix. To build one, just give np.array a list of lists; each inner list is one row of the table.",
     "ar": "أحيانا تعيش البيانات في جداول: درجات عدة طلاب في عدة مواد، مثل جدول التقرير المدرسي. لذلك لدينا المصفوفة ثنائية البعد، وهي مصفوفة ذات صفوف وأعمدة وتسمى أيضا مصفوفة. لبنائها يكفي أن تعطي np.array قائمة من القوائم؛ كل قائمة داخلية هي صف واحد من الجدول."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\ngrades = [[18, 15, 20], [14, 17, 12]]\nm = np.array(grades)\nprint(m)",
    "out": "[[18 15 20]\n [14 17 12]]"
   },
   {
    "t": "p",
    "x": {
     "fa": "دو ویژگی مثل شناسنامه‌ی آرایه عمل می‌کنند: shape تعداد ردیف و ستون را می‌گوید و dtype نوع داده‌های داخل را. وقتی shape را چاپ کنی جفتی مثل (2, 3) می‌بینی یعنی ۲ ردیف و ۳ ستون. dtype=int64 یعنی اعداد صحیح ۶۴بیتی؛ عدد صحیح یعنی عدد بدون اعشار.",
     "en": "Two attributes act as the identity card of the array: shape gives the number of rows and columns, and dtype gives the type of the data inside. When you print shape you see a pair like (2, 3) meaning 2 rows and 3 columns. dtype int64 means 64-bit integers; an integer is a number with no decimal part.",
     "ar": "خاصيتان تعملان كبطاقة هوية للمصفوفة: shape تعطي عدد الصفوف والأعمدة، وdtype تعطي نوع البيانات الداخلية. عندما تطبع shape ترى زوجا مثل (2, 3) بمعنى صفين وثلاثة أعمدة. وdtype بقيمة int64 تعني أعدادا صحيحة 64-بت؛ والعدد الصحيح هو عدد بلا جزء عشري."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nm = np.array([[1, 2, 3], [4, 5, 6]])\nprint(m.shape)\nprint(m.dtype)",
    "out": "(2, 3)\nint64"
   },
   {
    "t": "note",
    "x": {
     "fa": "همه ردیف‌های آرایه دوبعدی باید هم‌اندازه باشند؛ اگر یک ردیف ۳ ستون و ردیف بعدش ۲ ستون داشته باشد، NumPy نمی‌تواند جدولی منظم بسازد و خطا می‌دهد.",
     "en": "All rows of a 2-D array must be the same size; if one row has 3 columns and the next has 2, NumPy cannot build a tidy table and raises an error.",
     "ar": "يجب أن تكون جميع صفوف المصفوفة ثنائية البعد متساوية؛ إذا كان لصف ثلاثة أعمدة وللصف التالي عمودان فلن يستطيع NumPy بناء جدول منظم وسيظهر خطأ."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "جدول کوچک قیمت دو میوه در دو روز را در متغیر m با np.array بساز و خود آرایه و shape آن را چاپ کن.",
    "en": "Build the small table of prices of two fruits on two days into the variable m with np.array, then print the array and its shape.",
    "ar": "ابنِ الجدول الصغير لأسعار ثمارتين في يومين في المتغير m بـ np.array، ثم اطبع المصفوفة وشكلها."
   },
   "hint": {
    "fa": "لیستِ لیست‌ها بنویس مثل [[2, 4], [6, 8]] و در پایان m و m.shape را چاپ کن.",
    "en": "Write a list of lists like [[2, 4], [6, 8]] and print m and m.shape at the end.",
    "ar": "اكتب قائمة من القوائم مثل [[2, 4], [6, 8]] واطبع m وm.shape في النهاية."
   },
   "starter": "import numpy as np\n# m را با یک لیست از لیست‌ها بساز\nprint(m)",
   "solution": "import numpy as np\nm = np.array([[2, 4], [6, 8]])\nprint(m)\nprint(m.shape)",
   "expected": "[[2 4]\n [6 8]]\n(2, 2)"
  },
  "quiz": [
   {
    "q": {
     "fa": "shape آرایه [[1, 2, 3], [4, 5, 6]] چیست؟",
     "en": "What is the shape of the array [[1, 2, 3], [4, 5, 6]]?",
     "ar": "ما هو شكل المصفوفة [[1, 2, 3], [4, 5, 6]]؟"
    },
    "options": [
     {
      "fa": "(3, 2)",
      "en": "(3, 2)",
      "ar": "(3, 2)"
     },
     {
      "fa": "فقط عدد 6",
      "en": "Just the number 6",
      "ar": "الرقم 6 فقط"
     },
     {
      "fa": "(2, 3)",
      "en": "(2, 3)",
      "ar": "(2, 3)"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "dtype آرایه np.array([1, 2]) چیست؟",
     "en": "What is the dtype of np.array([1, 2])?",
     "ar": "ما هو dtype للمصفوفة np.array([1, 2])؟"
    },
    "options": [
     {
      "fa": "int64",
      "en": "int64",
      "ar": "int64"
     },
     {
      "fa": "float64",
      "en": "float64",
      "ar": "float64"
     },
     {
      "fa": "U3",
      "en": "U3",
      "ar": "U3"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در آرایه [[1, 2], [3, 4], [5, 6]] چند ردیف داریم؟",
     "en": "How many rows does [[1, 2], [3, 4], [5, 6]] have?",
     "ar": "كم صفا في المصفوفة [[1, 2], [3, 4], [5, 6]]؟"
    },
    "options": [
     {
      "fa": "۲ ردیف",
      "en": "2 rows",
      "ar": "صفان"
     },
     {
      "fa": "۳ ردیف",
      "en": "3 rows",
      "ar": "ثلاثة صفوف"
     },
     {
      "fa": "۶ ردیف",
      "en": "6 rows",
      "ar": "ستة صفوف"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\nnp.array([1, 2], [3, 4])",
    "why": {
     "fa": "ردیف‌ها باید داخل یک لیست بزرگ‌تر باشند؛ درستش np.array([[1, 2], [3, 4]]) است. شکل فعلی مثل این است که دو برگه را بدون پوشه به دفتر مدرسه بدهی.",
     "en": "The rows must live inside one bigger list; the right form is np.array([[1, 2], [3, 4]]). The current form is like handing two loose papers to the school office without a folder.",
     "ar": "يجب أن تكون الصفوف داخل قائمة أكبر؛ الصواب np.array([[1, 2], [3, 4]]). والشكل الحالي كأن تعطي ورقتين مفككتين للإدارة دون مجلد."
    }
   },
   {
    "bad": "import numpy as np\nnp.array([[1, 2], [3]])",
    "why": {
     "fa": "ردیف‌ها باید هم‌طول باشند؛ یک ردیف ۲ ستونی کنار ردیف ۱ ستونی جدول نامرتبی می‌سازد و NumPy با ValueError مخالفت می‌کند.",
     "en": "Rows must be the same length; a 2-column row beside a 1-column row makes a ragged table and NumPy refuses with a ValueError.",
     "ar": "يجب أن تتساوى أطوال الصفوف؛ صف بعمودين بجانب صف بعمود واحد يجعل الجدول مشوها ويرفض NumPy بـ ValueError."
    }
   }
  ]
 },
 {
  "id": "numpy-04-indexing-slicing",
  "library": "numpy",
  "level": "beginner",
  "order": 4,
  "minutes": 10,
  "tags": [
   "numpy",
   "indexing",
   "slicing"
  ],
  "points": 10,
  "animation": "indexing",
  "title": {
   "fa": "ایندکس و برش",
   "en": "Indexing and Slicing",
   "ar": "الفهرسة والتقطيع"
  },
  "goal": {
   "fa": "با ایندکس به تک‌تک عناصر و با برش به یک تکه پیوسته از آرایه دسترسی پیدا کنی.",
   "en": "Reach single elements with indexing and a continuous piece of the array with slicing.",
   "ar": "الوصول إلى كل عنصر على حدة بالفهرسة وإلى قطعة متصلة من المصفوفة بالتقطيع."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "ایندکس یعنی شماره جای هر عنصر؛ مثل شماره صندلی‌های سینما. نکته مهم اینکه شماره‌ها از صفر شروع می‌شوند، پس a[0] اولین عنصر است نه دومین. عدد منفی از آخر می‌شمارد؛ a[-1] یعنی آخرین عنصر، انگار از انتهای صف به اول نگاه کنی.",
     "en": "An index is the seat number of each element, like cinema seat numbers. The key point is that numbering starts at zero, so a[0] is the first element, not the second. A negative number counts from the end; a[-1] is the last element, as if you look at the line from its end.",
     "ar": "الفهرس هو رقم مقعد كل عنصر، مثل أرقام مقاعد السينما. والنقطة المهمة أن الترقيم يبدأ من الصفر، فـ a[0] هو العنصر الأول وليس الثاني. والعدد السالب يعد من النهاية؛ فـ a[-1] هو العنصر الأخير، كأنك تنظر إلى الصف من نهايته."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([10, 20, 30, 40, 50])\nprint(a[0])\nprint(a[-1])",
    "out": "10\n50"
   },
   {
    "t": "p",
    "x": {
     "fa": "برش یعنی برداشتن یک تکه پیوسته با الگوی a[شروع: پایان]. عنصر شروع داخل برش می‌آید اما عنصر پایان بیرون می‌ماند؛ پس a[1:4] عنصرهای شماره ۱ و ۲ و ۳ را می‌دهد. مثل این است که بگویی از صندلی ۱ تا قبل از صندلی ۴.",
     "en": "Slicing means taking a continuous piece with the pattern a[start:end]. The start element comes in but the end element stays out; so a[1:4] gives elements 1, 2 and 3. It is like saying from seat 1 up to before seat 4.",
     "ar": "التقطيع يعني أخذ قطعة متصلة بالنمط a[start:end]. عنصر البداية يدخل لكن عنصر النهاية يبقى خارجا؛ لذا a[1:4] يعطي العناصر 1 و2 و3. الأمر كأن تقول من المقعد 1 حتى قبل المقعد 4."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([10, 20, 30, 40, 50])\nprint(a[1:4])",
    "out": "[20 30 40]"
   },
   {
    "t": "note",
    "x": {
     "fa": "برش شامل شروع است و شامل پایان نیست؛ این را با جمله «تا قبل از» به خاطر بسپار تا همیشه بدانی آخرین عنصر برش کدام است. خروجی برش خودش یک آرایه تازه است.",
     "en": "A slice includes the start but not the end; memorize it as up to before, so you always know which element is last in a slice. The result of a slice is itself a fresh array.",
     "ar": "التقطيع يشمل البداية ولا يشمل النهاية؛ احفظها بعبارة حتى قبل لتعرف دائما أي عنصر هو الأخير في التقطيع. وناتج التقطيع هو نفسه مصفوفة جديدة."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "در آرایه a که قیمت پنج کتاب است، قیمت کتاب سوم یعنی ایندکس ۲ و قیمت سه کتاب اول را چاپ کن.",
    "en": "In the array a holding the prices of five books, print the price of the third book, index 2, and the prices of the first three books.",
    "ar": "في المصفوفة a التي تحمل أسعار خمسة كتب، اطبع سعر الكتاب الثالث أي الفهرس 2 وأسعار الكتب الثلاثة الأولى."
   },
   "hint": {
    "fa": "برای کتاب سوم از a[2] و برای سه تای اول از a[0:3] استفاده کن.",
    "en": "Use a[2] for the third book and a[0:3] for the first three.",
    "ar": "استخدم a[2] للكتاب الثالث وa[0:3] للأول ثلاثة."
   },
   "starter": "import numpy as np\na = np.array([5, 10, 15, 20, 25])\n# ایندکس ۲ و برش ۰ تا ۳ را چاپ کن",
   "solution": "import numpy as np\na = np.array([5, 10, 15, 20, 25])\nprint(a[2])\nprint(a[0:3])",
   "expected": "15\n[ 5 10 15]"
  },
  "quiz": [
   {
    "q": {
     "fa": "در آرایه a = np.array([10, 20, 30, 40, 50]) خروجی a[2] چیست؟",
     "en": "In a = np.array([10, 20, 30, 40, 50]), what is a[2]?",
     "ar": "في a = np.array([10, 20, 30, 40, 50])، ما قيمة a[2]؟"
    },
    "options": [
     {
      "fa": "30",
      "en": "30",
      "ar": "30"
     },
     {
      "fa": "20",
      "en": "20",
      "ar": "20"
     },
     {
      "fa": "40",
      "en": "40",
      "ar": "40"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی a[1:3] چیست؟",
     "en": "What is a[1:3]?",
     "ar": "ما قيمة a[1:3]؟"
    },
    "options": [
     {
      "fa": "[20 30 40]",
      "en": "[20 30 40]",
      "ar": "[20 30 40]"
     },
     {
      "fa": "[20 30]",
      "en": "[20 30]",
      "ar": "[20 30]"
     },
     {
      "fa": "[10 20]",
      "en": "[10 20]",
      "ar": "[10 20]"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "خروجی a[-1] چیست؟",
     "en": "What is a[-1]?",
     "ar": "ما قيمة a[-1]؟"
    },
    "options": [
     {
      "fa": "10",
      "en": "10",
      "ar": "10"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "It raises an error",
      "ar": "يعطي خطأ"
     },
     {
      "fa": "50",
      "en": "50",
      "ar": "50"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\na = np.array([10, 20, 30, 40, 50])\nprint(a[5])",
    "why": {
     "fa": "آرایه پنج عنصر با ایندکس‌های ۰ تا ۴ دارد؛ ایندکس ۵ وجود ندارد و IndexError می‌گیری. آخرین ایندکس همیشه اندازه آرایه منهای یک است.",
     "en": "The array has five elements with indexes 0 to 4; index 5 does not exist and you get IndexError. The last index is always the size minus one.",
     "ar": "للمصفوفة خمسة عناصر بفهارس من 0 إلى 4؛ الفهرس 5 غير موجود وستحصل على IndexError. وآخر فهرس هو الحجم ناقص واحد دائما."
    }
   },
   {
    "bad": "import numpy as np\na = np.array([10, 20, 30, 40, 50])\nprint(a[1, 3])",
    "why": {
     "fa": "در آرایه یک‌بعدی باید از دونقطه استفاده کنی: a[1:3]؛ ویرگول برای انتخاب از آرایه دوبعدی است و در آرایه یک‌بعدی IndexError می‌دهد.",
     "en": "In a 1-D array use the colon: a[1:3]; the comma is for picking from 2-D arrays and raises IndexError on a 1-D array.",
     "ar": "في المصفوفة أحادية البعد استخدم النقطتين: a[1:3]؛ فالفاصلة للاختيار من مصفوفة ثنائية البعد وتعطي IndexError في الأحادية."
    }
   }
  ]
 },
 {
  "id": "numpy-05-math-operations",
  "library": "numpy",
  "level": "beginner",
  "order": 5,
  "minutes": 12,
  "tags": [
   "numpy",
   "math",
   "operations"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "عملیات ریاضی عنصر به عنصر",
   "en": "Element-wise Math Operations",
   "ar": "العمليات الحسابية عنصرا بعنصر"
  },
  "goal": {
   "fa": "جمع و ضرب و توان را روی کل آرایه انجام بدهی و تفاوتش را با لیست‌های پایتون بفهمی.",
   "en": "Perform addition, multiplication and power on a whole array and grasp how Python lists differ.",
   "ar": "نفذ الجمع والضرب والأس على المصفوفة كلها وافهم الفرق عن قوائم بايثون."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "قوی‌ترین ویژگی NumPy این است که یک عملیات را روی همه‌ی عناصر یک‌جا انجام می‌دهد. جمع دو آرایه مثل مقایسه کارنامه دو نفر درس به درس است: نمره اول با اول، دومی با دوم. ضرب دو آرایه هم هر جفت را در هم ضرب می‌کند؛ نه ضرب ماتریسی سنگین کتاب‌های دانشگاه.",
     "en": "The strongest feature of NumPy is applying one operation to all elements at once. Adding two arrays is like comparing two report cards subject by subject: first with first, second with second. Multiplying two arrays multiplies each pair together; not the heavy university-style matrix multiplication.",
     "ar": "أقوى ميزة في NumPy هي تطبيق عملية واحدة على جميع العناصر دفعة واحدة. جمع مصفوفتين مثل مقارنة تقريرين مدرسيين مادة بمادة: الأول مع الأول والثاني مع الثاني. وضرب مصفوفتين يضرب كل زوجا معا؛ وليس ضرب المصفوفات الثقيل في كتب الجامعة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([10, 20, 30])\nprint(a + b)\nprint(a * b)",
    "out": "[11 22 33]\n[10 40 90]"
   },
   {
    "t": "p",
    "x": {
     "fa": "ضرب آرایه در یک عدد ساده هم مثل این است که قیمت همه اقلام لیست خرید را یک‌باره نصف کنی. علامت ** توان را حساب می‌کند؛ مثلا a ** 2 هر عنصر را به توان ۲ می‌رساند. در لیست پایتون اما علامت * لیست را تکرار می‌کند نه اینکه در اعداد ضرب کند؛ این تفاوت گول‌زننده است.",
     "en": "Multiplying an array by one simple number is like halving every price on a shopping list in one go. The ** sign computes a power; for example a ** 2 raises every element to the power of 2. In a Python list, however, the * sign repeats the list instead of multiplying numbers; this difference is deceiving.",
     "ar": "وضرب المصفوفة في رقم بسيط واحد كأن تخفض كل أسعار قائمة المشتريات مرة واحدة. الرمز ** يحسب الأس؛ مثلا a ** 2 يرفع كل عنصر إلى الأس اثنين. لكن في قائمة بايثون الرمز * يكرر القائمة ولا يضرب الأرقام؛ وهذا فرق خادع."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 2, 3])\nprint(a * 3)\nprint(a ** 2)",
    "out": "[3 6 9]\n[1 4 9]"
   },
   {
    "t": "note",
    "x": {
     "fa": "جمع یا ضرب دو آرایه فقط وقتی کار می‌کند که اندازه‌شان برابر باشد؛ دو آرایه با طول متفاوت مثل دو کفش با سایزهای مختلف است که جفت نمی‌شوند. اگر طول‌ها نابرابر باشند NumPy با ValueError جلوی تو می‌ایستد.",
     "en": "Adding or multiplying two arrays only works when their sizes are equal; two arrays of different lengths are like two shoes of different sizes that never make a pair. With unequal lengths NumPy stops you with a ValueError.",
     "ar": "جمع أو ضرب مصفوفتين لا يعمل إلا إذا تساوى حجمهما؛ مصفوفتان بطولين مختلفين مثل حذاءين بمقاسين مختلفين لا يتزوجان أبدا. وعند عدم التساوي يوقفك NumPy بخطأ ValueError."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "قیمت سه کتاب ۱۰۰ و ۲۵۰ و ۴۰ هزار تومان است. آرایه prices را بساز و با تقسیم بر ۲، قیمت حراج هر کدام را چاپ کن.",
    "en": "Three books cost 100, 250 and 40 thousand tomans. Build the prices array and print the half-price sale cost of each by dividing by 2.",
    "ar": "ثلاثة كتب أسعارها 100 و250 و40 ألف تومان. ابنِ مصفوفة prices واطبع سعر التنزيل لكل كتاب بالقسمة على 2."
   },
   "hint": {
    "fa": "فقط بنویس print(prices / 2)؛ تقسیم روی همه عناصر یک‌جا انجام می‌شود و نتیجه اعشاری چاپ می‌شود.",
    "en": "Just write print(prices / 2); the division runs on all elements at once and the result prints as floats.",
    "ar": "اكتب فقط print(prices / 2)؛ القسمة تجري على جميع العناصر دفعة واحدة ويطبع الناتج كأعداد عشرية."
   },
   "starter": "import numpy as np\nprices = np.array([100, 250, 40])\n# نصف قیمت‌ها را چاپ کن",
   "solution": "import numpy as np\nprices = np.array([100, 250, 40])\nprint(prices / 2)",
   "expected": "[ 50. 125.  20.]"
  },
  "quiz": [
   {
    "q": {
     "fa": "اگر lst = [1, 2, 3] یک لیست باشد، خروجی print(lst * 2) چیست؟",
     "en": "If lst = [1, 2, 3] is a list, what does print(lst * 2) output?",
     "ar": "إذا كانت lst = [1, 2, 3] قائمة، فماذا تطبع print(lst * 2)؟"
    },
    "options": [
     {
      "fa": "[2, 4, 6]",
      "en": "[2, 4, 6]",
      "ar": "[2, 4, 6]"
     },
     {
      "fa": "[1, 2, 3, 1, 2, 3]",
      "en": "[1, 2, 3, 1, 2, 3]",
      "ar": "[1, 2, 3, 1, 2, 3]"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "It raises an error",
      "ar": "يعطي خطأ"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "خروجی print(np.array([1, 2, 3]) ** 2) چیست؟",
     "en": "What does print(np.array([1, 2, 3]) ** 2) output?",
     "ar": "ماذا تطبع print(np.array([1, 2, 3]) ** 2)؟"
    },
    "options": [
     {
      "fa": "[2 4 6]",
      "en": "[2 4 6]",
      "ar": "[2 4 6]"
     },
     {
      "fa": "[1, 2, 3, 1, 2, 3]",
      "en": "[1, 2, 3, 1, 2, 3]",
      "ar": "[1, 2, 3, 1, 2, 3]"
     },
     {
      "fa": "[1 4 9]",
      "en": "[1 4 9]",
      "ar": "[1 4 9]"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "خروجی print(np.array([10, 20, 30]) + np.array([1, 1, 1])) چیست؟",
     "en": "What does print(np.array([10, 20, 30]) + np.array([1, 1, 1])) output?",
     "ar": "ماذا تطبع print(np.array([10, 20, 30]) + np.array([1, 1, 1]))؟"
    },
    "options": [
     {
      "fa": "[11 21 31]",
      "en": "[11 21 31]",
      "ar": "[11 21 31]"
     },
     {
      "fa": "[10 20 30 1 1 1]",
      "en": "[10 20 30 1 1 1]",
      "ar": "[10 20 30 1 1 1]"
     },
     {
      "fa": "[11 12 13]",
      "en": "[11 12 13]",
      "ar": "[11 12 13]"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\nnp.array([1, 2]) + np.array([1, 2, 3])",
    "why": {
     "fa": "دو آرایه با طول متفاوت جمع نمی‌شوند و ValueError می‌گیری؛ طول‌ها باید برابر باشند. قانونی که اجازه‌های خاص می‌دهد برودکستینگ نام دارد و در درس ۹ می‌آموزی.",
     "en": "Two arrays of different lengths cannot be added and you get a ValueError; lengths must match. The rule that allows special cases is called broadcasting and you learn it in lesson 9.",
     "ar": "لا يمكن جمع مصفوفتين بطولين مختلفين وستحصل على ValueError؛ يجب أن يتساوى الطولان. القاعدة التي تسمح بالحالات الخاصة تسمى البث وتتعلمها في الدرس 9."
    }
   },
   {
    "bad": "prices = [100, 250, 40]\nprint(prices * 0.5)",
    "why": {
     "fa": "لیست را نمی‌شود در عدد اعشاری ضرب کرد و TypeError می‌گیری؛ اول با np.array آن را به آرایه تبدیل کن بعد ضرب کن.",
     "en": "A list cannot be multiplied by a float and raises TypeError; first turn it into an array with np.array and then multiply.",
     "ar": "لا يمكن ضرب القائمة في عدد عشري وتعطي TypeError؛ حوّلها أولا إلى مصفوفة بـ np.array ثم اضرب."
    }
   }
  ]
 },
 {
  "id": "numpy-06-reshape",
  "library": "numpy",
  "level": "beginner",
  "order": 6,
  "minutes": 10,
  "tags": [
   "numpy",
   "reshape",
   "shape"
  ],
  "points": 10,
  "animation": "reshape",
  "title": {
   "fa": "تغییر شکل با reshape",
   "en": "Changing Shape with reshape",
   "ar": "تغيير الشكل بـ reshape"
  },
  "goal": {
   "fa": "یک آرایه یک‌بعدی را با reshape به ماتریس تبدیل کنی و قانون طلایی ابعاد را بدانی.",
   "en": "Turn a 1-D array into a matrix with reshape and learn the golden rule of dimensions.",
   "ar": "تحول مصفوفة أحادية البعد إلى مصفوفة بـ reshape وتتعلم القاعدة الذهبية للأبعاد."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "reshape یعنی تغییر شکل؛ آرایه را مثل خمیر بازی در نظر بگیر که می‌توانی بدون کم و زیاد کردن تکه‌ها، آن را از ردیف بلند به جدول کوتاه و پهن تبدیل کنی. reshape(2, 3) یعنی ۲ ردیف و هر ردیف ۳ ستون. اعداد به ترتیب، ردیف به ردیف، در شکل جدید می‌نشینند.",
     "en": "reshape means changing shape; think of the array as play dough you can turn from a long row into a short wide table without adding or removing pieces. reshape(2, 3) means 2 rows of 3 columns each. The numbers settle into the new shape in order, row by row.",
     "ar": "reshape تعني تغيير الشكل؛ تصور المصفوفة كعجينة يمكن تحويلها من صف طويل إلى جدول قصير عريض دون إضافة أو حذف قطع. reshape(2, 3) تعني صفين بثلاثة أعمدة لكل صف. تستقر الأرقام بالترتيب، صفا صفا، في الشكل الجديد."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 2, 3, 4, 5, 6])\nm = a.reshape(2, 3)\nprint(m)",
    "out": "[[1 2 3]\n [4 5 6]]"
   },
   {
    "t": "p",
    "x": {
     "fa": "قانون طلایی: حاصل‌ضرب ابعاد جدید باید برابر تعداد عناصر باشد؛ ۲ ضربدر ۳ می‌شود ۶ و آرایه ما هم ۶ عنصر دارد. reshape آرایه‌ی اصلی را تغییر نمی‌دهد بلکه نمای جدیدی از همان اعداد می‌سازد؛ پس بهتر است نتیجه را در متغیر بریزی.",
     "en": "Golden rule: the product of the new dimensions must equal the number of elements; 2 times 3 is 6 and our array has 6 elements. reshape does not change the original array; it builds a new view of the same numbers, so it is better to store the result in a variable.",
     "ar": "القاعدة الذهبية: حاصل ضرب الأبعاد الجديدة يجب أن يساوي عدد العناصر؛ 2 × 3 تساوي 6 ومصفوفتنا بها 6 عناصر. reshape لا تغير المصفوفة الأصلية بل تنشئ عرضا جديدا لنفس الأرقام، لذا من الأفضل أن تخزن النتيجة في متغير."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 2, 3, 4, 5, 6])\nm = a.reshape(3, 2)\nprint(m.shape)\nprint(m)",
    "out": "(3, 2)\n[[1 2]\n [3 4]\n [5 6]]"
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر ابعاد جدید با تعداد عناصر جور نشود، مثلا ۶ عنصر را بخواهی در (2, 4) جا بدهی، NumPy با ValueError جلوی تو می‌ایستد و نمی‌گذارد عنصری گم شود.",
     "en": "If the new dimensions do not fit the number of elements, for example squeezing 6 elements into (2, 4), NumPy stops you with a ValueError so no element gets lost.",
     "ar": "إذا لم تتوافق الأبعاد الجديدة مع عدد العناصر، مثلا حشر 6 عناصر في (2, 4)، فسيرد NumPy عليك بخطأ ValueError حتى لا يضيع أي عنصر."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "آرایه هشت‌عنصری a را با reshape به جدول ۴ ردیفه و ۲ ستونه تبدیل کن و چاپش کن.",
    "en": "Turn the eight-element array a into a table of 4 rows and 2 columns with reshape and print it.",
    "ar": "حول المصفوفة a ذات الثمانية عناصر إلى جدول من 4 صفوف وعمودين بـ reshape واطبعها."
   },
   "hint": {
    "fa": "بنویس m = a.reshape(4, 2) و بعد m را چاپ کن؛ چون ۴ ضربدر ۲ برابر ۸ است، قانون طلایی رعایت شده است.",
    "en": "Write m = a.reshape(4, 2) and then print m; since 4 times 2 equals 8, the golden rule is satisfied.",
    "ar": "اكتب m = a.reshape(4, 2) ثم اطبع m؛ بما أن 4 × 2 تساوي 8 فقد تحققت القاعدة الذهبية."
   },
   "starter": "import numpy as np\na = np.array([1, 2, 3, 4, 5, 6, 7, 8])\n# m را با reshape بساز و چاپ کن",
   "solution": "import numpy as np\na = np.array([1, 2, 3, 4, 5, 6, 7, 8])\nm = a.reshape(4, 2)\nprint(m)",
   "expected": "[[1 2]\n [3 4]\n [5 6]\n [7 8]]"
  },
  "quiz": [
   {
    "q": {
     "fa": "اگر a شش عنصر داشته باشد، shape حاصل a.reshape(2, 3) چیست؟",
     "en": "If a has six elements, what is the shape after a.reshape(2, 3)?",
     "ar": "إذا كان لـ a ستة عناصر، فما شكل الناتج من a.reshape(2, 3)؟"
    },
    "options": [
     {
      "fa": "(3, 2)",
      "en": "(3, 2)",
      "ar": "(3, 2)"
     },
     {
      "fa": "(6,)",
      "en": "(6,)",
      "ar": "(6,)"
     },
     {
      "fa": "(2, 3)",
      "en": "(2, 3)",
      "ar": "(2, 3)"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اجرای a.reshape(2, 4) روی آرایه شش‌عنصری چه می‌کند؟",
     "en": "What does a.reshape(2, 4) do to a six-element array?",
     "ar": "ماذا تفعل a.reshape(2, 4) مع مصفوفة من ستة عناصر؟"
    },
    "options": [
     {
      "fa": "با ValueError خطا می‌دهد",
      "en": "It raises a ValueError",
      "ar": "يعطي خطأ ValueError"
     },
     {
      "fa": "به هر حال آرایه را می‌سازد",
      "en": "It builds the array anyway",
      "ar": "يبني المصفوفة على أي حال"
     },
     {
      "fa": "دو عنصر آخر را حذف می‌کند",
      "en": "It drops the last two elements",
      "ar": "يحذف آخر عنصرين"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "بعد از اجرای m = a.reshape(2, 3) خود آرایه‌ی a چه شکلی دارد؟",
     "en": "After running m = a.reshape(2, 3), what shape does the array a itself have?",
     "ar": "بعد تشغيل m = a.reshape(2, 3) ما هو شكل المصفوفة a نفسها؟"
    },
    "options": [
     {
      "fa": "همان شکل (2, 3) را می‌گیرد",
      "en": "It becomes the (2, 3) shape",
      "ar": "تصبح بالشكل (2, 3)"
     },
     {
      "fa": "همچنان یک‌بعدی می‌ماند",
      "en": "It stays one-dimensional",
      "ar": "تبقى أحادية البعد"
     },
     {
      "fa": "به شکل (3, 2) درمی‌آید",
      "en": "It becomes (3, 2)",
      "ar": "تصبح (3, 2)"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\nnp.array([1, 2, 3]).reshape(2, 2)",
    "why": {
     "fa": "آرایه ۳ عنصر دارد ولی ۲ ضربدر ۲ فقط جای ۴ عنصر است؛ NumPy اجازه نمی‌دهد عنصری گم یا جعل شود و ValueError می‌دهد.",
     "en": "The array has 3 elements but 2 times 2 only holds 4 slots; NumPy never lets an element get lost or invented and raises ValueError.",
     "ar": "للمصفوفة 3 عناصر لكن 2 × 2 تتسع لـ 4 خانات فقط؛ لا يسمح NumPy أن يضيع عنصر أو يُخترع ويبدل، ويعطي ValueError."
    }
   },
   {
    "bad": "import numpy as np\na = np.array([1, 2, 3, 4, 5, 6])\na.reshape(2, 3)\nprint(a)",
    "why": {
     "fa": "reshape خود آرایه را تغییر نمی‌دهد و خروجی همچنان یک‌بعدی چاپ می‌شود؛ نتیجه را در متغیر بریز مثل m = a.reshape(2, 3) و بعد m را چاپ کن.",
     "en": "reshape does not change the array itself and the output still prints one-dimensional; store the result in a variable like m = a.reshape(2, 3) and then print m.",
     "ar": "reshape لا تغير المصفوفة نفسها ويبقى الناتج أحادي البعد؛ خزّن النتيجة في متغير مثل m = a.reshape(2, 3) ثم اطبع m."
    }
   }
  ]
 },
 {
  "id": "numpy-07-special-arrays",
  "library": "numpy",
  "level": "beginner",
  "order": 7,
  "minutes": 12,
  "tags": [
   "numpy",
   "zeros",
   "arange"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "آرایه‌های خاص: zeros و ones و arange و linspace",
   "en": "Special Arrays: zeros, ones, arange, linspace",
   "ar": "المصفوفات الخاصة: zeros وones وarange وlinspace"
  },
  "goal": {
   "fa": "با چهار کارخانه‌ی آماده‌سازی آرایه، بدون نوشتن لیست، آرایه بسازی.",
   "en": "Use four ready-made array factories to build arrays without typing a list.",
   "ar": "استخدم أربعة مصانع جاهزة للمصفوفات لبنائها دون كتابة قائمة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "NumPy چند کارخانه‌ی آرایه‌سازی دارد که بدون لیست، مستقیم آرایه می‌سازند. np.zeros(3) سه صفر می‌سازد؛ مثل سه ظرف خالی که بعدا پرشان می‌کنی. np.ones(4) هم چهار یک می‌سازد؛ مثلا برای شمردن چهار کلاس که هر کدام یک بار دیده شده‌اند. دقت کن خروجی‌شان اعشاری است و با نقطه چاپ می‌شود.",
     "en": "NumPy has several array factories that build arrays directly without a list. np.zeros(3) makes three zeros, like three empty boxes you will fill later. np.ones(4) makes four ones, for example to count four classes each seen once. Notice their output is float and prints with a dot.",
     "ar": "لدى NumPy عدة مصانع للمصفوفات تنشئها مباشرة دون قائمة. np.zeros(3) تصنع ثلاثة أصفار، مثل ثلاثة علب فارغة ستملاها لاحقا. وnp.ones(4) تصنع أربعة آحاد، مثلا لعد أربع فصول شوهد كل منها مرة. لاحظ أن الناتج عشري ويطبع بنقطة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nprint(np.zeros(3))\nprint(np.ones(4))",
    "out": "[0. 0. 0.]\n[1. 1. 1. 1.]"
   },
   {
    "t": "p",
    "x": {
     "fa": "np.arange مثل range پایتون کار می‌کند: np.arange(0, 10, 2) از صفر شروع می‌کند، با گام ۲ جلو می‌رود و قبل از ۱۰ می‌ایستد؛ پس خود ۱۰ نمی‌آید. np.linspace(0, 1, 5) برعکس، فاصله بین ۰ تا ۱ را به ۵ نقطه‌ی مساوی تقسیم می‌کند و این‌بار ۱ هم داخل است؛ مثل خط‌کشی‌های مساوی روی یک استخر.",
     "en": "np.arange works like the Python range: np.arange(0, 10, 2) starts at zero, steps by 2 and stops before 10, so 10 itself does not appear. np.linspace(0, 1, 5) instead cuts the interval from 0 to 1 into 5 equally spaced points and this time 1 is included, like the equal marks of a ruler.",
     "ar": "يعمل np.arange مثل range في بايثون: np.arange(0, 10, 2) يبدأ من الصفر ويخطو بمقدار 2 ويتوقف قبل 10، فلا يظهر الرقم 10 نفسه. أما np.linspace(0, 1, 5) فيقسم المسافة من 0 إلى 1 إلى خمس نقاط متساوية وهذه المرة الرقم 1 مشمول، مثل علامات مسطرة متساوية."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nprint(np.arange(0, 10, 2))\nprint(np.linspace(0, 1, 5))",
    "out": "[0 2 4 6 8]\n[0.   0.25 0.5  0.75 1.  ]"
   },
   {
    "t": "note",
    "x": {
     "fa": "اگر ماتریس صفر یا یک می‌خواهی، اندازه را داخل دو پرانتز بده: np.zeros((2, 3)) یک جدول ۲ در ۳ می‌سازد؛ بدون پرانتز دوم، NumPy عدد دوم را نوع داده می‌فهمد و خطا می‌دهد.",
     "en": "To get a matrix of zeros or ones, pass the size inside two parentheses: np.zeros((2, 3)) builds a 2 by 3 table; without the inner parentheses NumPy reads the second number as a dtype and raises an error.",
     "ar": "للحصول على مصفوفة من الأصفار أو الآحاد مرر الحجم داخل قوسين: np.zeros((2, 3)) تبني جدولا 2×3؛ بدون القوس الداخلي يفهم NumPy الرقم الثاني كنوع بيانات ويظهر خطأ."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "سه ظرف خالی با np.zeros بساز و بعد به هر ظرف ۵ واحد شیرینی اضافه کن و نتیجه را چاپ کن.",
    "en": "Make three empty boxes with np.zeros, then add 5 units of sweets to each box and print the result.",
    "ar": "اصنع ثلاث علب فارغة بـ np.zeros، ثم أضف 5 وحدات حلوى لكل علبة واطبع النتيجة."
   },
   "hint": {
    "fa": "اول a = np.zeros(3) بنویس، بعد print(a + 5)؛ جمع عدد با آرایه روی همه عناصر انجام می‌شود.",
    "en": "First write a = np.zeros(3), then print(a + 5); adding a number to an array runs on all elements.",
    "ar": "أولا اكتب a = np.zeros(3)، ثم print(a + 5)؛ جمع الرقم مع المصفوفة يجري على جميع العناصر."
   },
   "starter": "import numpy as np\na = np.zeros(3)\n# به همه عناصر ۵ اضافه کن و چاپ کن",
   "solution": "import numpy as np\na = np.zeros(3)\nprint(a + 5)",
   "expected": "[5. 5. 5.]"
  },
  "quiz": [
   {
    "q": {
     "fa": "خروجی print(np.zeros(2)) چیست؟",
     "en": "What does print(np.zeros(2)) output?",
     "ar": "ماذا تطبع print(np.zeros(2))؟"
    },
    "options": [
     {
      "fa": "[0. 0.]",
      "en": "[0. 0.]",
      "ar": "[0. 0.]"
     },
     {
      "fa": "[0 0]",
      "en": "[0 0]",
      "ar": "[0 0]"
     },
     {
      "fa": "[0, 0]",
      "en": "[0, 0]",
      "ar": "[0, 0]"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی print(np.arange(1, 4)) چیست؟",
     "en": "What does print(np.arange(1, 4)) output?",
     "ar": "ماذا تطبع print(np.arange(1, 4))؟"
    },
    "options": [
     {
      "fa": "[1 2 3 4]",
      "en": "[1 2 3 4]",
      "ar": "[1 2 3 4]"
     },
     {
      "fa": "[1 2 3]",
      "en": "[1 2 3]",
      "ar": "[1 2 3]"
     },
     {
      "fa": "[1 4]",
      "en": "[1 4]",
      "ar": "[1 4]"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "خروجی print(np.linspace(0, 1, 3)) چیست؟",
     "en": "What does print(np.linspace(0, 1, 3)) output?",
     "ar": "ماذا تطبع print(np.linspace(0, 1, 3))؟"
    },
    "options": [
     {
      "fa": "[0. 1.]",
      "en": "[0. 1.]",
      "ar": "[0. 1.]"
     },
     {
      "fa": "[0 1 2]",
      "en": "[0 1 2]",
      "ar": "[0 1 2]"
     },
     {
      "fa": "[0.  0.5 1. ]",
      "en": "[0.  0.5 1. ]",
      "ar": "[0.  0.5 1. ]"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\nnp.zeros(2, 3)",
    "why": {
     "fa": "برای ساختن ماتریس باید اندازه را داخل تاپل بدهی: np.zeros((2, 3))؛ در این شکل غلط NumPy عدد ۳ را نوع داده می‌فهمد و TypeError می‌دهد.",
     "en": "To build a matrix pass the size as a tuple: np.zeros((2, 3)); in this wrong form NumPy reads the 3 as a dtype and raises TypeError.",
     "ar": "لبناء مصفوفة مرر الحجم كزوج: np.zeros((2, 3))؛ وفي هذا الشكل الخاطئ يفهم NumPy الرقم 3 كنوع بيانات ويعطي TypeError."
    }
   },
   {
    "bad": "import numpy as np\nprint(np.arange(0, 5, 2))",
    "why": {
     "fa": "پایان بازه در arange داخل خروجی نمی‌آید؛ خروجی [0 2 4] است نه چیزی تا ۵. اگر ۵ را لازم داری پایان را ۶ بگذار یا از linspace استفاده کن.",
     "en": "The stop of arange never appears in the output; you get [0 2 4], nothing up to 5. If you need the 5, set the stop to 6 or use linspace.",
     "ar": "نهاية المدى في arange لا تظهر في الناتج؛ تحصل على [0 2 4] وليس شيئا حتى 5. إذا احتجت الرقم 5 اجعل النهاية 6 أو استخدم linspace."
    }
   }
  ]
 },
 {
  "id": "numpy-08-copy-view",
  "library": "numpy",
  "level": "beginner",
  "order": 8,
  "minutes": 12,
  "tags": [
   "numpy",
   "copy",
   "view"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "تفاوت کپی و نما",
   "en": "Copy versus View",
   "ar": "الفرق بين النسخة والعرض"
  },
  "goal": {
   "fa": "بفهمی چرا تغییر یک برش می‌تواند آرایه‌ی اصلی را عوض کند و کپی چطور جلوی این را می‌گیرد.",
   "en": "Understand why editing a slice can change the original array and how copy prevents this.",
   "ar": "افهم لماذا يمكن أن يغير تعديل شريحة المصفوفة الأصلية وكيف يمنع copy ذلك."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی با برش مثل a[0:2] تکه‌ای از آرایه را برمی‌داری، NumPy برای صرفه‌جویی در حافظه نسخه‌ی تازه‌ای نمی‌سازد؛ بلکه یک نما (view) می‌دهد که همان حافظه‌ی اصلی را نشان می‌دهد. مثل پنجره‌ای به همان اتاق است: هر چیزی که از پشت پنجره جابه‌جا می‌کنی، واقعا در اتاق جابه‌جا شده است.",
     "en": "When you take a piece of an array with a slice like a[0:2], NumPy does not build a fresh copy to save memory; it gives you a view that points to the same original memory. It is like a window into the same room: whatever you move behind the window has really been moved in the room.",
     "ar": "عندما تأخذ قطعة من المصفوفة بتقطيع مثل a[0:2]، لا يبني NumPy نسخة جديدة توفيرا للذاكرة؛ بل يعطيك عرضا يشير إلى نفس الذاكرة الأصلية. الأمر كنافذة إلى الغرفة نفسها: ما تحركه خلف النافذة قد تحرك فعلا في الغرفة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 2, 3])\nb = a[0:2]\nb[0] = 99\nprint(a)",
    "out": "[99  2  3]"
   },
   {
    "t": "p",
    "x": {
     "fa": "اگر نسخه‌ی مستقل می‌خواهی، از a.copy() استفاده کن؛ کپی مثل عکسی از اتاق است که تغییرش هیچ تاثیری روی اتاق واقعی ندارد. در کدهای بزرگ این تفاوت حیاتی است؛ خیلی از باگ‌های عجیب از فراموش کردن کپی زاده می‌شوند.",
     "en": "If you want an independent version, use a.copy(); a copy is like a photo of the room, and changing it has no effect on the real room. In big code this difference is vital; many strange bugs are born from forgetting to copy.",
     "ar": "إذا أردت نسخة مستقلة استخدم a.copy()؛ النسخة مثل صورة للغرفة، وتغييرها لا يؤثر على الغرفة الحقيقية. في البرامج الكبيرة هذا الفرق حاسم؛ كثير من الأخطاء الغريبة تولد من نسيان النسخ."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 2, 3])\nc = a.copy()\nc[0] = 99\nprint(a)\nprint(c)",
    "out": "[1 2 3]\n[99  2  3]"
   },
   {
    "t": "note",
    "x": {
     "fa": "یک قانون ساده به خاطر بسپار: برش و reshape نما می‌دهند، ولی copy نسخه‌ی مستقل می‌دهد. اگر نمی‌دانی کدام را داری، با یک تغییر کوچک امتحانش کن و آرایه اصلی را چاپ کن.",
     "en": "Remember one simple rule: slices and reshape give views, while copy gives an independent version. If you are unsure which one you hold, test it with a tiny change and print the original.",
     "ar": "احفظ قاعدة بسيطة: التقطيع وreshape يعطيان عرضا، بينما copy يعطي نسخة مستقلة. إذا لم تكن متأكدا ما الذي بحوزتك، اختبره بتغيير صغير واطبع الأصل."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از آرایه a یک کپی مستقل بساز، عدد آخر کپی را به ۱۰۰ تغییر بده و بعد هر دو را چاپ کن تا ببینی آرایه اصلی دست‌نخورده مانده است.",
    "en": "Make an independent copy of the array a, change the last number of the copy to 100, then print both to see the original stayed untouched.",
    "ar": "اصنع نسخة مستقلة من المصفوفة a، غير آخر رقم في النسخة إلى 100، ثم اطبع الاثنين لترى أن الأصل بقى سليما."
   },
   "hint": {
    "fa": "با c = a.copy() شروع کن و در پایان هر دو را با دو print جدا چاپ کن.",
    "en": "Start with c = a.copy() and print both with two separate prints at the end.",
    "ar": "ابدأ بـ c = a.copy() واطبع الاثنين بـ print منفصلين في النهاية."
   },
   "starter": "import numpy as np\na = np.array([5, 6, 7])\n# کپی مستقل بساز، عنصر آخر را ۱۰۰ کن و هر دو را چاپ کن",
   "solution": "import numpy as np\na = np.array([5, 6, 7])\nc = a.copy()\nc[2] = 100\nprint(a)\nprint(c)",
   "expected": "[5 6 7]\n[  5   6 100]"
  },
  "quiz": [
   {
    "q": {
     "fa": "اگر b = a[0:2] و بعد b[0] = 9 باشد، آرایه‌ی a چه می‌شود؟",
     "en": "If b = a[0:2] and then b[0] = 9, what happens to the array a?",
     "ar": "إذا كانت b = a[0:2] ثم b[0] = 9، فماذا يحدث للمصفوفة a؟"
    },
    "options": [
     {
      "fa": "دست‌نخورده می‌ماند",
      "en": "It stays untouched",
      "ar": "تبقى سليمة"
     },
     {
      "fa": "همان تغییر می‌کند چون برش نما است",
      "en": "It changes too, because a slice is a view",
      "ar": "تتغير أيضا لأن التقطيع عرض"
     },
     {
      "fa": "فقط اگر دوبعدی باشد تغییر می‌کند",
      "en": "It changes only if it is 2-D",
      "ar": "تتغير فقط إذا كانت ثنائية البعد"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "برای داشتن آرایه‌ای مستقل از a باید چه کرد؟",
     "en": "What should you do to get an array independent of a?",
     "ar": "ماذا يجب أن تفعل للحصول على مصفوفة مستقلة عن a؟"
    },
    "options": [
     {
      "fa": "a[0:2]",
      "en": "a[0:2]",
      "ar": "a[0:2]"
     },
     {
      "fa": "a.reshape(3, 1)",
      "en": "a.reshape(3, 1)",
      "ar": "a.reshape(3, 1)"
     },
     {
      "fa": "a.copy()",
      "en": "a.copy()",
      "ar": "a.copy()"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اگر c = a.copy() و c[0] = 99 باشد، print(a) برای a با مقادیر [1, 2, 3] چه می‌چاپد؟",
     "en": "If c = a.copy() and c[0] = 99, what does print(a) print for a holding [1, 2, 3]?",
     "ar": "إذا كانت c = a.copy() وc[0] = 99، فماذا تطبع print(a) عندما تحمل a القيم [1, 2, 3]؟"
    },
    "options": [
     {
      "fa": "[1 2 3]",
      "en": "[1 2 3]",
      "ar": "[1 2 3]"
     },
     {
      "fa": "[99  2  3]",
      "en": "[99  2  3]",
      "ar": "[99  2  3]"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "It raises an error",
      "ar": "يعطي خطأ"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\na = np.array([1, 2, 3])\na.copy[0] = 99",
    "why": {
     "fa": "copy یک تابع است و باید با پرانتز صدا زده شود: a.copy()؛ بدون پرانتز فقط خود تابع را گرفته‌ای و TypeError می‌گیری.",
     "en": "copy is a function and must be called with parentheses: a.copy(); without them you only hold the function itself and get a TypeError.",
     "ar": "copy دالة ويجب استدعاؤها بقوسين: a.copy()؛ بدون القوسين تحمل الدالة نفسها فقط وتحصل على TypeError."
    }
   },
   {
    "bad": "import numpy as np\na = np.array([1, 2, 3])\nb = a[0:2]\nb[0] = 99\nprint(a)",
    "why": {
     "fa": "برش نما است و همان حافظه را نشان می‌دهد؛ پس a هم تغییر کرده و [99  2  3] چاپ می‌شود. اگر a باید سالم بماند از c = a.copy() استفاده کن.",
     "en": "A slice is a view over the same memory; so a changed too and [99  2  3] prints. If a must stay safe, use c = a.copy().",
     "ar": "التقطيع عرض على نفس الذاكرة؛ لذا تغيرت a أيضا وطُبع [99  2  3]. إذا كان يجب أن تبقى a سليمة استخدم c = a.copy()."
    }
   }
  ]
 },
 {
  "id": "numpy-09-broadcasting",
  "library": "numpy",
  "level": "beginner",
  "order": 9,
  "minutes": 12,
  "tags": [
   "numpy",
   "broadcasting"
  ],
  "points": 10,
  "animation": "broadcasting",
  "title": {
   "fa": "برودکستینگ: عملیات بین شکل‌های متفاوت",
   "en": "Broadcasting: Operations Between Different Shapes",
   "ar": "البث: العمليات بين الأشكال المختلفة"
  },
  "goal": {
   "fa": "عملیات بین آرایه‌های با شکل‌های متفاوت را با قانون برودکستینگ انجام بدهی.",
   "en": "Perform operations between arrays of different shapes using broadcasting.",
   "ar": "نفذ العمليات بين مصفوفات بأشكال مختلفة باستخدام قاعدة البث."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "برودکستینگ یعنی پخش کردن؛ وقتی یک عدد کوچک با یک آرایه بزرگ جمع می‌شود، NumPy خودش آن عدد را روی همه عناصر پخش می‌کند. مثل این است که یک اطلاعیه را یک بار بنویسی و روی در همه کلاس‌ها بچسبانی. برای همین print(a + 10) بدون هیچ حلقه‌ای کار می‌کند.",
     "en": "Broadcasting means spreading out; when a small number meets a big array, NumPy spreads that number over all elements by itself. It is like writing one announcement and sticking it on the door of every class. That is why print(a + 10) works without any loop.",
     "ar": "البث يعني النشر؛ عندما يلتقي رقم صغير بمصفوفة كبيرة، ينشر NumPy ذلك الرقم على جميع العناصر بنفسه. الأمر كأن تكتب إعلانا واحدا وتلصقه على باب كل الفصول. لهذا يعمل print(a + 10) دون أي حلقة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 2, 3])\nprint(a + 10)",
    "out": "[11 12 13]"
   },
   {
    "t": "p",
    "x": {
     "fa": "برودکستینگ بین آرایه‌ها هم کار می‌کند: ماتریس ۲ در ۳ به‌علاوه آرایه‌ی یک‌بعدی با طول ۳، در هر ردیف همان آرایه کوچک را اضافه می‌کند. قانونش این است که از سمت راستِ شکل‌ها مقایسه کنیم؛ طول آخر باید برابر باشد یا یکی از آن‌ها ۱ باشد، وگرنه خطا می‌گیریم.",
     "en": "Broadcasting also works between arrays: a 2 by 3 matrix plus a 1-D array of length 3 adds that small array to every row. The rule is to compare the shapes from the right; the last lengths must be equal or one of them must be 1, otherwise you get an error.",
     "ar": "يعمل البث أيضا بين المصفوفات: مصفوفة 2×3 مضافة إلى مصفوفة أحادية بطول 3 تضيف تلك المصفوفة الصغيرة إلى كل صف. القاعدة هي مقارنة الأشكال من اليمين؛ يجب أن يتساوى الطول الأخير أو يكون أحدهما 1، وإلا ظهر خطأ."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6]])\nb = np.array([100, 100, 100])\nprint(a + b)",
    "out": "[[101 102 103]\n [104 105 106]]"
   },
   {
    "t": "note",
    "x": {
     "fa": "برودکستینک آرایه‌ی کوچک را واقعا کپی نمی‌کند؛ NumPy فقط همان چند عدد را چند بار از حافظه می‌خواند. برای همین هم سریع است هم حافظه را پر نمی‌کند.",
     "en": "Broadcasting does not truly copy the small array; NumPy just reads those few numbers from memory several times. That is why it is both fast and light on memory.",
     "ar": "البث لا ينسخ المصفوفة الصغيرة فعليا؛ NumPy يقرأ تلك الأعداد القليلة من الذاكرة عدة مرات فقط. لهذا فهو سريع ولا يستهلك ذاكرة كثيرة."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "ماتریس قیمت‌های prices و آرایه مالیات tax با طول ۳ داده شده‌اند؛ مالیات را با برودکستینگ به هر دو ردیف اضافه کن و نتیجه را چاپ کن.",
    "en": "The prices matrix and the tax array of length 3 are given; add the tax to both rows via broadcasting and print the result.",
    "ar": "مصفوفة الأسعار prices ومصفوفة الضريبة tax بطول 3 معطيتان؛ أضف الضريبة إلى الصفين بالبث واطبع النتيجة."
   },
   "hint": {
    "fa": "طول tax با تعداد ستون‌های prices برابر است، پس فقط بنویس print(prices + tax).",
    "en": "The length of tax equals the number of columns of prices, so just write print(prices + tax).",
    "ar": "طول tax يساوي عدد أعمدة prices، فاكتب فقط print(prices + tax)."
   },
   "starter": "import numpy as np\nprices = np.array([[10, 20, 30], [40, 50, 60]])\n# tax با طول ۳ بساز و جمع برودکستینگی را چاپ کن",
   "solution": "import numpy as np\nprices = np.array([[10, 20, 30], [40, 50, 60]])\ntax = np.array([1, 2, 3])\nprint(prices + tax)",
   "expected": "[[11 22 33]\n [41 52 63]]"
  },
  "quiz": [
   {
    "q": {
     "fa": "خروجی print(np.array([1, 2, 3]) + 5) چیست؟",
     "en": "What does print(np.array([1, 2, 3]) + 5) output?",
     "ar": "ماذا تطبع print(np.array([1, 2, 3]) + 5)؟"
    },
    "options": [
     {
      "fa": "[1 2 3 5]",
      "en": "[1 2 3 5]",
      "ar": "[1 2 3 5]"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "It raises an error",
      "ar": "يعطي خطأ"
     },
     {
      "fa": "[6 7 8]",
      "en": "[6 7 8]",
      "ar": "[6 7 8]"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "جمع ماتریس ۲ در ۳ با آرایه یک‌بعدی به طول ۳ چه نتیجه‌ای دارد؟",
     "en": "What results from adding a 2 by 3 matrix and a 1-D array of length 3?",
     "ar": "ما نتيجة جمع مصفوفة 2×3 مع مصفوفة أحادية بطول 3؟"
    },
    "options": [
     {
      "fa": "در هر ردیف همان آرایه کوچک اضافه می‌شود",
      "en": "The small array is added to every row",
      "ar": "تضاف المصفوفة الصغيرة إلى كل صف"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "It raises an error",
      "ar": "يعطي خطأ"
     },
     {
      "fa": "فقط ردیف اول اضافه می‌شود",
      "en": "Only the first row gets it",
      "ar": "يضاف إلى الصف الأول فقط"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی print(np.array([[1, 2], [3, 4]]) + np.array([1, 2, 3])) چیست؟",
     "en": "What does print(np.array([[1, 2], [3, 4]]) + np.array([1, 2, 3])) output?",
     "ar": "ماذا تطبع print(np.array([[1, 2], [3, 4]]) + np.array([1, 2, 3]))؟"
    },
    "options": [
     {
      "fa": "ماتریس ۲ در ۳ می‌سازد",
      "en": "It builds a 2 by 3 matrix",
      "ar": "يبني مصفوفة 2×3"
     },
     {
      "fa": "با ValueError خطا می‌دهد",
      "en": "It raises a ValueError",
      "ar": "يعطي خطأ ValueError"
     },
     {
      "fa": "همان ماتریس را بدون تغییر می‌دهد",
      "en": "It returns the matrix unchanged",
      "ar": "يعيد المصفوفة دون تغيير"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\nnp.arange(3) + np.arange(4)",
    "why": {
     "fa": "طول ۳ و ۴ از سمت راست با هم برابر نیستند و هیچ‌کدام هم ۱ نیستند؛ پس ValueError می‌گیری. برای جمع مستقیم، طول‌ها باید برابر باشند.",
     "en": "Lengths 3 and 4 do not match from the right and neither is 1; so you get a ValueError. For a direct addition the lengths must be equal.",
     "ar": "الطولان 3 و4 لا يتساويان من اليمين ولا أي منهما 1؛ لذا تحصل على ValueError. وللجمع المباشر يجب أن يتساوى الطولان."
    }
   },
   {
    "bad": "import numpy as np\nnp.array([1, 2, 3]) + np.array([[1, 2], [3, 4]])",
    "why": {
     "fa": "آخرین طول آرایه کوچک ۳ است ولی ماتریس ۲ ستون دارد؛ برودکستینگ فقط وقتی جواب می‌دهد که طول‌ها برابر یا ۱ باشند.",
     "en": "The last length of the small array is 3 but the matrix has 2 columns; broadcasting only works when lengths are equal or 1.",
     "ar": "الطول الأخير للمصفوفة الصغيرة 3 لكن للمصفوفة عمودان؛ البث لا يعمل إلا إذا تساوت الأطوال أو كان أحدها 1."
    }
   }
  ]
 },
 {
  "id": "numpy-10-boolean-masks",
  "library": "numpy",
  "level": "beginner",
  "order": 10,
  "minutes": 12,
  "tags": [
   "numpy",
   "mask",
   "filter"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "فیلتر کردن با ماسک بولی",
   "en": "Filtering with Boolean Masks",
   "ar": "التصفية بالأقنعة المنطقية"
  },
  "goal": {
   "fa": "با شرطی مثل a > 5 یک ماسک بسازی و فقط عناصر دلخواه را فیلتر کنی.",
   "en": "Build a mask with a condition like a > 5 and filter only the elements you want.",
   "ar": "ابنِ قناعا بشرط مثل a > 5 وفلتر العناصر التي تريد فقط."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "ماسک بولی یعنی صافی درست و غلط. وقتی می‌نویسی a > 5، NumPy برای هر عنصر یک جواب True یا False می‌سازد؛ مثل راهنمای مدرسه که برای هر صندلی تیک می‌زند پر است یا خالی. خروجی، آرایه‌ای از True و False هم‌اندازه‌ی آرایه اصلی است.",
     "en": "A boolean mask is a true/false filter. When you write a > 5, NumPy produces a True or False answer for every element, like a school guide ticking each seat as occupied or empty. The output is an array of True and False with the same size as the original.",
     "ar": "القناع المنطقي هو مرشح من صح وخطأ. عندما تكتب a > 5، يعطي NumPy إجابة True أو False لكل عنصر، مثل مرشد مدرسة يضع علامة لكل مقعد هل مشغول أم فارغ. الناتج مصفوفة من True وFalse بحجم المصفوفة الأصلية نفسها."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([2, 7, 4, 9, 1, 8])\nprint(a > 5)",
    "out": "[False  True False  True False  True]"
   },
   {
    "t": "p",
    "x": {
     "fa": "جادو وقتی اتفاق می‌افتد که ماسک را داخل براکت بگذاری: a[a > 5] فقط عنصرهایی را نگه می‌دارد که جایشان True است. برای شمردن اینکه چند عنصر شرط را دارند، np.sum(a > 5) را صدا بزن؛ چون True در NumPy معادل ۱ است، جمع ماسک همان تعداد است.",
     "en": "The magic happens when you put the mask inside brackets: a[a > 5] keeps only the elements whose positions are True. To count how many elements pass the condition, call np.sum(a > 5); since True equals 1 in NumPy, the sum of the mask is exactly the count.",
     "ar": "يحدث السحر عندما تضع القناع داخل الأقواس: a[a > 5] يحفظ فقط العناصر التي مواقعها True. ولعد العناصر التي تحقق الشرط استدعِ np.sum(a > 5)؛ بما أن True تساوي 1 في NumPy، فمجموع القناع هو العدد نفسه."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([2, 7, 4, 9, 1, 8])\nprint(a[a > 5])\nprint(np.sum(a > 5))",
    "out": "[7 9 8]\n3"
   },
   {
    "t": "note",
    "x": {
     "fa": "برای ترکیب دو شرط از & و | با پرانتز استفاده کن: (a > 2) & (a < 9). کلمه‌ی ساده‌ی and برای آرایه کار نمی‌کند و خطای مبهم بودن مقدار درستی می‌دهد.",
     "en": "To combine two conditions use & and | with parentheses: (a > 2) & (a < 9). The plain word and does not work on arrays and raises the ambiguous truth value error.",
     "ar": "لدمج شرطين استخدم & و| مع الأقواس: (a > 2) & (a < 9). الكلمة and العادية لا تعمل مع المصفوفات وتعطي خطأ القيمة المنطقية الغامضة."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از آرایه نمره‌ها، ماسک grades >= 17 را بساز و هم خود ماسک و هم نمره‌های قبول‌شده را چاپ کن.",
    "en": "From the grades array, build the mask grades >= 17 and print both the mask and the passing grades.",
    "ar": "من مصفوفة الدرجات grades ابنِ القناع grades >= 17 واطبع القناع والدرجات الناجحة معا."
   },
   "hint": {
    "fa": "دو بار print بزن: یک‌بار خود شرط و یک‌بار grades[grades >= 17].",
    "en": "Print twice: once the condition itself and once grades[grades >= 17].",
    "ar": "اطبع مرتين: مرة الشرط نفسه ومرة grades[grades >= 17]."
   },
   "starter": "import numpy as np\ngrades = np.array([18, 12, 17, 15, 20])\n# ماسک ۱۷ به بالا و نمره‌های قبول‌شده را چاپ کن",
   "solution": "import numpy as np\ngrades = np.array([18, 12, 17, 15, 20])\nprint(grades >= 17)\nprint(grades[grades >= 17])",
   "expected": "[ True False  True False  True]\n[18 17 20]"
  },
  "quiz": [
   {
    "q": {
     "fa": "خروجی print(a > 5) برای یک آرایه عددی چه نوع خروجی‌ای است؟",
     "en": "What kind of output does print(a > 5) give for a numeric array?",
     "ar": "ما نوع ناتج print(a > 5) لمصفوفة عددية؟"
    },
    "options": [
     {
      "fa": "آرایه‌ای از True و False",
      "en": "An array of True and False",
      "ar": "مصفوفة من True وFalse"
     },
     {
      "fa": "عددهای بزرگ‌تر از ۵",
      "en": "The numbers bigger than 5",
      "ar": "الأرقام الأكبر من 5"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "It raises an error",
      "ar": "يعطي خطأ"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی a[a > 5] چیست؟",
     "en": "What is a[a > 5]?",
     "ar": "ما هي a[a > 5]؟"
    },
    "options": [
     {
      "fa": "آرایه True و False",
      "en": "The True and False array",
      "ar": "مصفوفة True وFalse"
     },
     {
      "fa": "فقط عددهایی که بزرگ‌تر از ۵ هستند",
      "en": "Only the numbers bigger than 5",
      "ar": "الأرقام الأكبر من 5 فقط"
     },
     {
      "fa": "همه عناصر آرایه",
      "en": "All elements of the array",
      "ar": "جميع عناصر المصفوفة"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "برای شمردن عناصر بزرگ‌تر از ۵ کدام درست است؟",
     "en": "Which is the right way to count elements bigger than 5?",
     "ar": "ما الطريقة الصحيحة لعد العناصر الأكبر من 5؟"
    },
    "options": [
     {
      "fa": "len(a)",
      "en": "len(a)",
      "ar": "len(a)"
     },
     {
      "fa": "np.mean(a > 5)",
      "en": "np.mean(a > 5)",
      "ar": "np.mean(a > 5)"
     },
     {
      "fa": "np.sum(a > 5)",
      "en": "np.sum(a > 5)",
      "ar": "np.sum(a > 5)"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\na = np.array([1, 7, 3])\nif a > 5:\n    print('big')",
    "why": {
     "fa": "آرایه یک جواب درست یا غلط نیست و پایتون نمی‌داند منظورت کدام عنصر است؛ ValueError مبهم بودن مقدار درستی می‌دهد. برای بررسی کل آرایه از a.all() یا a.any() استفاده کن.",
     "en": "An array is not a single true/false answer and Python cannot know which element you mean; it raises the ambiguous truth value ValueError. To check a whole array use a.all() or a.any().",
     "ar": "المصفوفة ليست إجابة واحدة صحيحة أو خاطئة ولا يعرف بايثون أي عنصر تقصد؛ يعطي ValueError بقيمة منطقية غامضة. لفحص المصفوفة كلها استخدم a.all() أو a.any()."
    }
   },
   {
    "bad": "import numpy as np\na = np.array([3, 7, 4])\na[(a > 2) and (a < 9)]",
    "why": {
     "fa": "کلمه‌ی and برای آرایه کار نمی‌کند و همان خطای مبهم می‌دهد؛ برای ماسک‌ها از & با پرانتز استفاده کن: (a > 2) & (a < 9).",
     "en": "The word and does not work on arrays and gives the same ambiguous error; for masks use & with parentheses: (a > 2) & (a < 9).",
     "ar": "الكلمة and لا تعمل مع المصفوفات وتعطي الخطأ الغامض نفسه؛ للأقنعة استخدم & مع الأقواس: (a > 2) & (a < 9)."
    }
   }
  ]
 },
 {
  "id": "numpy-11-statistics",
  "library": "numpy",
  "level": "beginner",
  "order": 11,
  "minutes": 10,
  "tags": [
   "numpy",
   "statistics",
   "mean"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "توابع آماری NumPy",
   "en": "Statistics Functions in NumPy",
   "ar": "دوال الإحصاء في NumPy"
  },
  "goal": {
   "fa": "میانگین، کمینه، بیشینه، انحراف معیار و argmax را روی آرایه حساب کنی.",
   "en": "Compute mean, min, max, standard deviation and argmax on an array.",
   "ar": "احسب المتوسط والحد الأدنى والحد الأقصى والانحراف المعياري وargmax على مصفوفة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "NumPy مثل یک دفتر مشاور آمار دارد که با یک دستور کل جدول را خلاصه می‌کند. np.mean میانگین می‌گیرد؛ یعنی همه را جمع کن و تقسیم بر تعداد. np.min و np.max هم کوچک‌ترین و بزرگ‌ترین عضو را پیدا می‌کنند؛ مثل پیدا کردن کوتاه‌ترین و بلندقدترین هم‌کلاسی.",
     "en": "NumPy has a statistics desk that summarizes a whole table with one command. np.mean takes the average: add everything and divide by the count. np.min and np.max find the smallest and largest member, like finding the shortest and tallest classmate.",
     "ar": "لدى NumPy مكتب إحصاء يلخص جدولا كاملا بأمر واحد. np.mean يأخذ المتوسط: اجمع الكل واقسم على العدد. وnp.min وnp.max يجدان أصغر عضو وأكبر عضو، مثل إيجاد أقصر زميل وأطوله في الفصل."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([2, 4, 6, 8])\nprint(np.mean(a))\nprint(np.min(a))\nprint(np.max(a))",
    "out": "5.0\n2\n8"
   },
   {
    "t": "p",
    "x": {
     "fa": "دو دستور باحال دیگر: np.std انحراف معیار را می‌دهد که میزان پراکندگی اعداد دور میانگین است؛ هرچه بیشتر باشد اعداد از هم فاصله بیشتری دارند. np.argmax جایگاه ایندکس بزرگ‌ترین عنصر را می‌دهد، نه خود عدد را؛ پس برای [1, 9, 3] جواب ۱ است چون عدد ۹ در جایگاه ۱ نشسته است.",
     "en": "Two more cool commands: np.std gives the standard deviation, which measures how spread out the numbers are around the mean; the larger it is, the farther apart the numbers live. np.argmax gives the index of the largest element, not the number itself; so for [1, 9, 3] the answer is 1 because the 9 sits at position 1.",
     "ar": "وهناك أمران رائعان آخران: np.std يعطي الانحراف المعياري الذي يقيس تشتت الأرقام حول المتوسط؛ وكلما كبر ازدادت المسافة بين الأرقام. وnp.argmax يعطي فهرس أكبر عنصر وليس الرقم نفسه؛ فعند العمل مع [1, 9, 3] يكون الجواب 1 لأن الرقم 9 يجلس في الموضع 1."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 3, 2, 7, 4])\nprint(np.argmax(a))\nprint(round(np.std(a), 2))",
    "out": "3\n2.06"
   },
   {
    "t": "note",
    "x": {
     "fa": "خروجی np.mean همیشه اعشاری است حتی اگر اعداد صحیح باشند؛ ولی np.max و np.min نوع خود اعداد را نگه می‌دارند. اگر خروجی اعشاری بلند گرفتی با round(x, 2) گردش کن.",
     "en": "The output of np.mean is always float even for integer arrays, while np.max and np.min keep the original number type. If a float has too many digits, round it with round(x, 2).",
     "ar": "ناتج np.mean عشري دائما حتى لو كانت الأعداد صحيحة، بينما np.max وnp.min يحفظان نوع الأعداد الأصلي. إذا ظهر لك عدد عشري طويل فقربه بـ round(x, 2)."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای قد‌های چهار نفر، میانگین را تا ۲ رقم گردشده، بیشترین قد و جایگاه بلندقدترین را چاپ کن.",
    "en": "For the heights of four people, print the mean rounded to 2 digits, the tallest height and the position of that tallest person.",
    "ar": "لأطوال أربعة أشخاص، اطبع المتوسط مقربا إلى رقمين، وأطول طول، وموضع ذلك الشخص الأطول."
   },
   "hint": {
    "fa": "از round(np.mean(heights), 2) و بعد np.max و np.argmax به ترتیب استفاده کن.",
    "en": "Use round(np.mean(heights), 2), then np.max and np.argmax in order.",
    "ar": "استخدم round(np.mean(heights), 2) ثم np.max وnp.argmax بالترتيب."
   },
   "starter": "import numpy as np\nheights = np.array([150, 165, 172, 158])\n# میانگین گردشده، بیشترین قد و ایندکس آن را چاپ کن",
   "solution": "import numpy as np\nheights = np.array([150, 165, 172, 158])\nprint(round(np.mean(heights), 2))\nprint(np.max(heights))\nprint(np.argmax(heights))",
   "expected": "161.25\n172\n2"
  },
  "quiz": [
   {
    "q": {
     "fa": "خروجی print(np.mean(np.array([2, 4, 6]))) چیست؟",
     "en": "What does print(np.mean(np.array([2, 4, 6]))) output?",
     "ar": "ماذا تطبع print(np.mean(np.array([2, 4, 6])))؟"
    },
    "options": [
     {
      "fa": "4",
      "en": "4",
      "ar": "4"
     },
     {
      "fa": "4.0",
      "en": "4.0",
      "ar": "4.0"
     },
     {
      "fa": "12",
      "en": "12",
      "ar": "12"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "خروجی print(np.argmax(np.array([5, 9, 3]))) چیست؟",
     "en": "What does print(np.argmax(np.array([5, 9, 3]))) output?",
     "ar": "ماذا تطبع print(np.argmax(np.array([5, 9, 3])))؟"
    },
    "options": [
     {
      "fa": "9",
      "en": "9",
      "ar": "9"
     },
     {
      "fa": "0",
      "en": "0",
      "ar": "0"
     },
     {
      "fa": "1",
      "en": "1",
      "ar": "1"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "خروجی print(np.min(np.array([3, 1, 2]))) چیست؟",
     "en": "What does print(np.min(np.array([3, 1, 2]))) output?",
     "ar": "ماذا تطبع print(np.min(np.array([3, 1, 2])))؟"
    },
    "options": [
     {
      "fa": "1",
      "en": "1",
      "ar": "1"
     },
     {
      "fa": "3",
      "en": "3",
      "ar": "3"
     },
     {
      "fa": "0",
      "en": "0",
      "ar": "0"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\na = np.array([2, 4, 6])\nb = np.array([1, 3, 5])\nprint(np.mean(a, b))",
    "why": {
     "fa": "np.mean فقط آرایه را می‌گیرد و آرگومان دومش مخصوص محور است؛ دو آرایه را نمی‌شود یک‌جا میانگین گرفت و TypeError می‌گیری. اول با np.concatenate یکی‌شان کن یا جدا میانگین بگیر.",
     "en": "np.mean takes only the array and its second argument is for the axis; you cannot average two arrays in one call and you get a TypeError. Join them with np.concatenate first or average each separately.",
     "ar": "تأخذ np.mean المصفوفة فقط ووسيطها الثاني مخصص للمحور؛ لا يمكن أخذ متوسط مصفوفتين في نداء واحد وتحصل على TypeError. ادمجهما أولا بـ np.concatenate أو خذ المتوسط لكل على حدة."
    }
   },
   {
    "bad": "import numpy as np\na = np.array([5, 9, 3])\nprint(np.argmax(a))",
    "why": {
     "fa": "اگر دنبال خود بزرگ‌ترین عددی، این کد اشتباه است؛ np.argmax ایندکس می‌دهد نه عدد. برای دیدن خود عدد از np.max استفاده کن؛ argmax یعنی جایگاه بیشینه.",
     "en": "If you want the largest number itself this code is wrong; np.argmax gives the index, not the value. To see the value use np.max; argmax means the position of the maximum.",
     "ar": "إذا أردت العدد الأكبر نفسه فهذا الكود خطأ؛ np.argmax يعطي الفهرس وليس القيمة. لرؤية القيمة استخدم np.max؛ فـ argmax تعني موضع الأقصى."
    }
   }
  ]
 },
 {
  "id": "numpy-12-ufuncs",
  "library": "numpy",
  "level": "advanced",
  "order": 1,
  "minutes": 15,
  "tags": [
   "numpy",
   "ufunc",
   "performance"
  ],
  "points": 20,
  "animation": null,
  "title": {
   "fa": "توابع جهان‌شمول (ufuncs)",
   "en": "Universal Functions (ufuncs)",
   "ar": "الدوال الشاملة (ufuncs)"
  },
  "goal": {
   "fa": "بفهمی ufunc چیست و چرا توابعی مثل np.sqrt و np.floor از حلقه‌های پایتون سریع‌ترند.",
   "en": "Understand what a ufunc is and why functions like np.sqrt and np.floor beat Python loops.",
   "ar": "افهم ما هي ufunc ولماذا دوال مثل np.sqrt وnp.floor أسرع من حلقات بايثون."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "ufunc مخفف universal function یعنی تابع جهان‌شمول است؛ تابعی که روی هر عنصر آرایه اجرا می‌شود و داخلش با زبان C نوشته شده. حلقه‌ی for پایتون برای هر عنصر چند دستور تفسیری اجرا می‌کند ولی ufunc کل کار را یک‌جا به C می‌سپارد؛ به همین دلیل روی میلیون‌ها عنصر مثل صاعقه عمل می‌کند.",
     "en": "ufunc stands for universal function; a function that runs on each element of an array and is implemented in C. A Python for loop interprets several instructions for every element, while a ufunc hands the whole job to C in one go; that is why it flies on millions of elements.",
     "ar": "ufunc اختصار لـ universal function أي الدالة الشاملة؛ وهي دالة تعمل على كل عنصر من المصفوفة ومكتوبة بلغة C من الداخل. حلقة for في بايثون تفسر عدة أوامر لكل عنصر، بينما تسلم ufunc العمل كله إلى C دفعة واحدة؛ لذلك فهي صاعقة على ملايين العناصر."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 4, 9, 16])\nprint(np.sqrt(a))",
    "out": "[1. 2. 3. 4.]"
   },
   {
    "t": "p",
    "x": {
     "fa": "خانواده‌ی این توابع بزرگ است: np.sqrt جذر هر عنصر را می‌دهد، np.abs قدر مطلق یعنی فاصله عدد از صفر بدون علامت منفی را حساب می‌کند، و np.floor و np.ceil عدد اعشاری را به پایین و بالا گرد می‌کنند؛ مثل گرد کردن نمره‌ی 12.7 به 12 یا 13.",
     "en": "The family is large: np.sqrt gives the square root of every element, np.abs computes the absolute value, the distance from zero with no minus sign, and np.floor and np.ceil round a float down and up; like turning the grade 12.7 into 12 or 13.",
     "ar": "العائلة كبيرة: np.sqrt تعطي الجذر التربيعي لكل عنصر، وnp.abs تحسب القيمة المطلقة أي المسافة عن الصفر بلا إشارة سالبة، وnp.floor وnp.ceil تقربان العدد العشري إلى الأسفل والأعلى؛ مثل تحويل الدرجة 12.7 إلى 12 أو 13."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([-2, 7, -5])\nprint(np.abs(a))\nb = np.array([2.7, 3.1])\nprint(np.floor(b))\nprint(np.ceil(b))",
    "out": "[2 7 5]\n[2. 3.]\n[3. 4.]"
   },
   {
    "t": "note",
    "x": {
     "fa": "همه‌ی عملگرهای ساده مثل + و * هم پشت صحنه ufunc هستند؛ یعنی np.add(a, b) همان a + b است. هر وقت تابعی برای کل آرایه خواستی، اول نسخه‌ی ufunc آن را پیدا کن؛ تقریبا همیشه وجود دارد.",
     "en": "All the simple operators like + and * are ufuncs behind the scenes; np.add(a, b) is the same as a + b. Whenever you need a function over a whole array, first find its ufunc version; it almost always exists.",
     "ar": "جميع العمليات البسيطة مثل + و* هي ufunc في الكواليس؛ فـ np.add(a, b) هي نفسها a + b. كلما احتجت دالة على مصفوفة كاملة ابحث أولا عن نسختها من ufunc؛ فهي موجودة تقريبا دائما."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "مساحت سه مربع ۴ و ۹ و ۱۶ است؛ با np.sqrt طول ضلع هر مربع را پیدا کن و چاپ کن.",
    "en": "The areas of three squares are 4, 9 and 16; find the side length of each square with np.sqrt and print it.",
    "ar": "مساحات ثلاث مربعات هي 4 و9 و16؛ اوجد طول ضلع كل مربع بـ np.sqrt واطبعه."
   },
   "hint": {
    "fa": "ضلع مربع، جذر مساحتش است؛ فقط print(np.sqrt(areas)) بنویس.",
    "en": "The side of a square is the root of its area; just write print(np.sqrt(areas)).",
    "ar": "ضلع المربع هو جذر مساحته؛ اكتب فقط print(np.sqrt(areas))."
   },
   "starter": "import numpy as np\nareas = np.array([4, 9, 16])\n# طول هر ضلع را با جذر مساحت پیدا کن",
   "solution": "import numpy as np\nareas = np.array([4, 9, 16])\nprint(np.sqrt(areas))",
   "expected": "[2. 3. 4.]"
  },
  "quiz": [
   {
    "q": {
     "fa": "ufunc چه ویژگی‌ای دارد؟",
     "en": "What is true about a ufunc?",
     "ar": "ما الصحيح عن ufunc؟"
    },
    "options": [
     {
      "fa": "فقط برای لیست‌های پایتون ساخته شده",
      "en": "It is built only for Python lists",
      "ar": "مبنية للقوائم في بايثون فقط"
     },
     {
      "fa": "آرایه را مرتب می‌کند",
      "en": "It sorts the array",
      "ar": "ترتب المصفوفة"
     },
     {
      "fa": "روی هر عنصر آرایه اجرا می‌شود و چون با C نوشته شده سریع است",
      "en": "It runs on every element and is fast because it is written in C",
      "ar": "تعمل على كل عنصر وهي سريعة لأنها مكتوبة بلغة C"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "خروجی print(np.sqrt(np.array([16]))) چیست؟",
     "en": "What does print(np.sqrt(np.array([16]))) output?",
     "ar": "ماذا تطبع print(np.sqrt(np.array([16])))؟"
    },
    "options": [
     {
      "fa": "[4.]",
      "en": "[4.]",
      "ar": "[4.]"
     },
     {
      "fa": "4",
      "en": "4",
      "ar": "4"
     },
     {
      "fa": "[16.]",
      "en": "[16.]",
      "ar": "[16.]"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی print(np.floor(2.9)) چیست؟",
     "en": "What does print(np.floor(2.9)) output?",
     "ar": "ماذا تطبع print(np.floor(2.9))؟"
    },
    "options": [
     {
      "fa": "2.9",
      "en": "2.9",
      "ar": "2.9"
     },
     {
      "fa": "2.0",
      "en": "2.0",
      "ar": "2.0"
     },
     {
      "fa": "3.0",
      "en": "3.0",
      "ar": "3.0"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\nprint(np.squrt(4))",
    "why": {
     "fa": "اسم تابع را اشتباه نوشته‌ای؛ درستش np.sqrt است. پایتون چنین ویژگی‌ای در numpy پیدا نمی‌کند و AttributeError می‌دهد.",
     "en": "You misspelled the function name; the right one is np.sqrt. Python finds no such attribute in numpy and raises AttributeError.",
     "ar": "كتبت اسم الدالة خطأ؛ الصواب np.sqrt. لا يجد بايثون هذه الخاصية في numpy ويعطي AttributeError."
    }
   },
   {
    "bad": "import numpy as np\nprint(np.floor(-2.5))",
    "why": {
     "fa": "floor همیشه به سمت پایین می‌رود و جوابش 3.0- می‌شود نه 2.0-؛ اگر گرد کردن عادی می‌خواهی از np.round استفاده کن.",
     "en": "floor always goes downward so the result is -3.0, not -2.0; for normal rounding use np.round.",
     "ar": "floor تذهب دائما إلى الأسفل فالناتج -3.0 وليس -2.0؛ للتقريب العادي استخدم np.round."
    }
   }
  ]
 },
 {
  "id": "numpy-13-structured-arrays",
  "library": "numpy",
  "level": "advanced",
  "order": 2,
  "minutes": 15,
  "tags": [
   "numpy",
   "dtype",
   "structured"
  ],
  "points": 20,
  "animation": null,
  "title": {
   "fa": "آرایه‌های ساختاریافته",
   "en": "Structured Arrays",
   "ar": "المصفوفات المهيكلة"
  },
  "goal": {
   "fa": "با dtype سفارشی، آرایه‌ای بسازی که هر عنصرش مثل یک رکورد با چند فیلد است.",
   "en": "Use a custom dtype to build an array whose elements are records with several fields.",
   "ar": "استخدم dtype مخصصا لبناء مصفوفة عناصرها سجلات بعدة حقول."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "تا حالا هر عنصر آرایه یک عدد بود؛ اما آرایه‌ی ساختاریافته هر عنصر را مثل یک کارت دانش‌آموز می‌سازد که چند خانه دارد: اسم و سن. با np.dtype یک قالب می‌سازیم: فیلد name از جنس متن تا ۱۰ نویسه و فیلد age از جنس عدد صحیح ۴بیتی. بعد به np.array می‌گوییم داده‌ها را با همین قالب بچیند.",
     "en": "So far every element was a single number; a structured array instead builds each element like a student card with several boxes: name and age. With np.dtype we make a template: a name field of text up to 10 characters and an age field of 4-byte integers. Then we tell np.array to pack the data using that template.",
     "ar": "حتى الآن كان كل عنصر رقما واحدا؛ لكن المصفوفة المهيكلة تبني كل عنصر مثل بطاقة طالب بها عدة خانات: الاسم والعمر. بـ np.dtype نصنع قالبا: حقل name من نص حتى 10 أحرف وحقل age من أعداد صحيحة 4-بت. ثم نقول لـ np.array أن يحزم البيانات بهذا القالب."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\ndt = np.dtype([('name', 'U10'), ('age', 'i4')])\npeople = np.array([('Sara', 12), ('Ali', 14)], dtype=dt)\nprint(people['age'])",
    "out": "[12 14]"
   },
   {
    "t": "p",
    "x": {
     "fa": "دسترسی به فیلدها مثل انتخاب ستون جدول است: people[age] ستون سن را می‌دهد و people[0] کارت اول را با همه‌ی خانه‌هایش. وقتی داده‌ها ساختار دارند ولی حجمشان کم است و نمی‌خواهی pandas نصب کنی، این روش مثل یک دفترچه‌ی جیبی مرتب عمل می‌کند.",
     "en": "Accessing fields is like picking a table column: people[age] gives the age column and people[0] gives the first card with all its boxes. When data has structure but is small and you do not want to install pandas, this works like a tidy pocket notebook.",
     "ar": "الوصول إلى الحقول مثل اختيار عمود من جدول: people[age] يعطي عمود الأعمار وpeople[0] يعطي البطاقة الأولى بكل خاناتها. عندما تكون البيانات مهيكلة لكن صغيرة ولا تريد تثبيت pandas، فهذه الطريقة تعمل مثل دفتر جيب مرتب."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\ndt = np.dtype([('name', 'U10'), ('age', 'i4')])\npeople = np.array([('Sara', 12), ('Ali', 14)], dtype=dt)\nprint(people[0]['name'])\nprint(people['name'])",
    "out": "Sara\n['Sara' 'Ali']"
   },
   {
    "t": "note",
    "x": {
     "fa": "U10 یعنی رشته‌ی یونیکد تا ۱۰ نویسه؛ اسم بلندتر بی‌سروصدا بریده می‌شود. i4 هم عدد صحیح ۴ بایتی است. اندازه هر فیلد را از اول درست انتخاب کن تا چیزی از قلم نیفتد.",
     "en": "U10 means a unicode string of up to 10 characters; a longer name is silently cut. i4 is a 4-byte integer. Choose field sizes correctly at the start so nothing gets lost.",
     "ar": "U10 تعني سلسلة يونيكود حتى 10 أحرف؛ والاسم الأطول يقطع بصمت. وi4 هو عدد صحيح 4-بت. اختر أحجام الحقول بدقة من البداية حتى لا يضيع شيء."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "قالبی با فیلدهای name و grade بساز، دو دانش‌آموز در آن بگذار و ستون نمره‌ها و اسم نفر اول را چاپ کن.",
    "en": "Build a template with the name and grade fields, put two students in it, and print the grades column and the first student name.",
    "ar": "ابنِ قالبا بحقلين name وgrade، ضع فيه طالبين، واطبع عمود الدرجات واسم الطالب الأول."
   },
   "hint": {
    "fa": "مثل نمونه‌ی درس عمل کن ولی به‌جای age از grade با نوع i4 استفاده کن.",
    "en": "Follow the lesson example but use grade with the i4 type instead of age.",
    "ar": "اتبع مثال الدرس لكن استخدم grade بالنوع i4 بدل age."
   },
   "starter": "import numpy as np\ndt = np.dtype([('name', 'U10'), ('grade', 'i4')])\n# students را با dtype بساز، ستون grade و اسم اول را چاپ کن",
   "solution": "import numpy as np\ndt = np.dtype([('name', 'U10'), ('grade', 'i4')])\nstudents = np.array([('Maryam', 19), ('Reza', 16)], dtype=dt)\nprint(students['grade'])\nprint(students[0]['name'])",
   "expected": "[19 16]\nMaryam"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای گرفتن ستون سن از آرایه ساختاریافته people کدام درست است؟",
     "en": "How do you correctly get the age column from the structured array people?",
     "ar": "كيف تحصل بشكل صحيح على عمود الأعمار من المصفوفة المهيكلة people؟"
    },
    "options": [
     {
      "fa": "people['age']",
      "en": "people['age']",
      "ar": "people['age']"
     },
     {
      "fa": "people.age",
      "en": "people.age",
      "ar": "people.age"
     },
     {
      "fa": "people[age]",
      "en": "people[age]",
      "ar": "people[age]"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در dtype، قسمت U10 چه معنی‌ای دارد؟",
     "en": "In the dtype, what does the U10 part mean?",
     "ar": "في dtype ماذا تعني الجزء U10؟"
    },
    "options": [
     {
      "fa": "۱۰ ردیف",
      "en": "10 rows",
      "ar": "10 صفوف"
     },
     {
      "fa": "متن تا ۱۰ نویسه",
      "en": "Text of up to 10 characters",
      "ar": "نص حتى 10 أحرف"
     },
     {
      "fa": "عدد ۱۰ رقمی",
      "en": "A 10-digit number",
      "ar": "عدد من 10 خانات"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "people[0] چه چیزی می‌دهد؟",
     "en": "What does people[0] give?",
     "ar": "ماذا يعطي people[0]؟"
    },
    "options": [
     {
      "fa": "ستون اول",
      "en": "The first column",
      "ar": "العمود الأول"
     },
     {
      "fa": "آخرین رکورد",
      "en": "The last record",
      "ar": "السجل الأخير"
     },
     {
      "fa": "رکورد اول با همه‌ی فیلدهایش",
      "en": "The first record with all its fields",
      "ar": "السجل الأول بجميع حقوله"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\npeople = np.array([('Sara', 12), ('Ali', 14)])\nprint(people['age'])",
    "why": {
     "fa": "بدون dtype، NumPy این داده‌ها را آرایه‌ی متنی می‌کند نه رکوردی؛ بعد از چنین آرایه‌ای people[age] خطا می‌دهد. حتما dtype را مشخص کن.",
     "en": "Without a dtype, NumPy turns this data into a text array, not records; people[age] on such an array raises an error. Always specify the dtype.",
     "ar": "بدون dtype يحول NumPy هذه البيانات إلى مصفوفة نصية وليست سجلات؛ وpeople[age] على مثل هذه تعطي خطأ. حدد dtype دائما."
    }
   },
   {
    "bad": "import numpy as np\ndt = np.dtype([('name', 'U10'), ('age', 'i4')])\npeople = np.array([('Sara', 12), ('Ali', 14)], dtype=dt)\nprint(people.age)",
    "why": {
     "fa": "فیلدهای آرایه NumPy با براکت خوانده می‌شوند نه با نقطه؛ درستش people[age] است وگرنه AttributeError می‌گیری.",
     "en": "Array fields are read with brackets, not with a dot; the right form is people[age] or you get an AttributeError.",
     "ar": "تُقرأ حقول المصفوفة بالأقواس وليس بالنقطة؛ الصواب people[age] وإلا ظهر AttributeError."
    }
   }
  ]
 },
 {
  "id": "numpy-14-vectorization",
  "library": "numpy",
  "level": "advanced",
  "order": 3,
  "minutes": 15,
  "tags": [
   "numpy",
   "vectorization",
   "performance"
  ],
  "points": 20,
  "animation": null,
  "title": {
   "fa": "برداری‌سازی و بهینه‌سازی",
   "en": "Vectorization and Optimization",
   "ar": "التحويل إلى متجهات والتحسين"
  },
  "goal": {
   "fa": "حلقه‌ی for را با عملیات کل‌آرایه جایگزین کنی و تفاوت سرعت را بفهمی.",
   "en": "Replace a for loop with whole-array operations and grasp the speed gap.",
   "ar": "استبدل حلقة for بعمليات على المصفوفة كلها وافهم فرق السرعة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "برداری‌سازی یعنی به‌جای رفتن دانه‌دانه روی عناصر، کل آرایه را مثل یک موجود یک‌جا فرمان بدهی. حلقه‌ی for پایتون مثل این است که برای هر شاگرد یک بار وارد کلاس شوی؛ ولی عملیات NumPy مثل اعلام بلندگویی است که هم‌زمان به همه می‌رسد. نتیجه‌ی هر دو یکی است؛ تفاوت در سرعت است.",
     "en": "Vectorization means commanding the whole array at once instead of walking over elements one by one. A Python for loop is like entering the class once per student, while a NumPy operation is a loudspeaker announcement everyone hears at the same time. Both give the same result; the difference is speed.",
     "ar": "التحويل إلى متجهات يعني إعطاء الأمر للمصفوفة كلها دفعة واحدة بدل المرور على العناصر واحدا واحدا. حلقة for في بايثون كأنك تدخل الفصل مرة لكل طالب، بينما عملية NumPy مثل إعلان عبر مكبر الصوت يسمعه الجميع في اللحظة نفسها. النتيجة واحدة في الحالتين؛ والفرق هو السرعة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.arange(10)\ntotal = 0\nfor x in a:\n    total = total + x\nprint(total)\nprint(np.sum(a))",
    "out": "45\n45"
   },
   {
    "t": "p",
    "x": {
     "fa": "در کد نمونه جمع یک میلیون عدد را می‌بینیم: np.sum آن را در یک خط و در زمانی خیلی کوتاه حساب می‌کند در حالی که حلقه‌ی پایتون برای همین کار چند صد برابر کندتر است. دلیلش ساده است: حلقه‌ی داخلی NumPy با C نوشته شده و حلقه‌ی تو برای هر عنصر هزینه‌ی تفسیر می‌پردازد.",
     "en": "In the sample code we sum a million numbers: np.sum does it in one line and in a very short time, while the Python loop for the same job can be hundreds of times slower. The reason is simple: the inner loop of NumPy is written in C, and your loop pays interpretation costs for every element.",
     "ar": "في المثال نجمع مليون رقم: np.sum يفعلها بسطر واحد وفي وقت قصير جدا، بينما حلقة بايثون للعمل نفسه أبطأ مئات المرات. السبب بسيط: الحلقة الداخلية في NumPy مكتوبة بلغة C، وحلقتك تدفع كلفة التفسير لكل عنصر."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.arange(1_000_000)\nprint(np.sum(a))",
    "out": "499999500000"
   },
   {
    "t": "note",
    "x": {
     "fa": "قانون سرانگشتی: هرجا حلقه‌ی for فقط جمع، ضرب یا تابعی روی اعداد انجام می‌دهد، تقریبا همیشه می‌توانی آن را با یک عملیات NumPy جایگزین کنی؛ کد کوتاه‌تر می‌شود و سرعت شاید صدها برابر.",
     "en": "Rule of thumb: wherever a for loop only adds, multiplies or applies a function to numbers, you can almost always replace it with one NumPy operation; the code gets shorter and the speed can grow by hundreds of times.",
     "ar": "قاعدة عامة: أينما كانت حلقة for تجمع أو تضرب أو تطبق دالة على أعداد فقط، يمكنك دائما تقريبا استبدالها بعملية NumPy واحدة؛ يصبح الكود أقصر وقد تصل السرعة مئات المرات."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "آرایه‌ی اعداد ۱ تا ۱٬۰۰۰٬۰۰۰ را بساز و جمع و میانگین آن را با توابع NumPy چاپ کن؛ بدون هیچ حلقه‌ای.",
    "en": "Build the array of numbers 1 to 1000000 and print its sum and mean with NumPy functions; without any loop.",
    "ar": "ابنِ مصفوفة الأعداد من 1 إلى 1000000 واطبع مجموعها ومتوسطها بدوال NumPy؛ دون أي حلقة."
   },
   "hint": {
    "fa": "از np.arange(1, 1000001) و بعد np.sum و np.mean استفاده کن.",
    "en": "Use np.arange(1, 1000001) and then np.sum and np.mean.",
    "ar": "استخدم np.arange(1, 1000001) ثم np.sum وnp.mean."
   },
   "starter": "import numpy as np\na = np.arange(1, 1000001)\n# جمع و میانگین را بدون حلقه چاپ کن",
   "solution": "import numpy as np\na = np.arange(1, 1000001)\nprint(np.sum(a))\nprint(np.mean(a))",
   "expected": "500000500000\n500000.5"
  },
  "quiz": [
   {
    "q": {
     "fa": "برداری‌سازی یعنی چه؟",
     "en": "What does vectorization mean?",
     "ar": "ماذا يعني التحويل إلى متجهات؟"
    },
    "options": [
     {
      "fa": "بزرگ کردن اندازه آرایه",
      "en": "Making the array bigger",
      "ar": "تكبير حجم المصفوفة"
     },
     {
      "fa": "جایگزین کردن حلقه با عملیات روی کل آرایه",
      "en": "Replacing a loop with an operation on the whole array",
      "ar": "استبدال الحلقة بعملية على المصفوفة كلها"
     },
     {
      "fa": "فقط جمع بردارهای هندسی",
      "en": "Only adding geometry vectors",
      "ar": "جمع متجهات الهندسة فقط"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "برای جمع یک میلیون عدد کدام سریع‌تر است؟",
     "en": "Which is faster for summing a million numbers?",
     "ar": "أيهما أسرع لجمع مليون رقم؟"
    },
    "options": [
     {
      "fa": "حلقه‌ی for پایتون",
      "en": "The Python for loop",
      "ar": "حلقة for في بايثون"
     },
     {
      "fa": "هر دو یکسان‌اند",
      "en": "Both are equal",
      "ar": "كلاهما متساويان"
     },
     {
      "fa": "np.sum",
      "en": "np.sum",
      "ar": "np.sum"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "نتیجه‌ی حلقه‌ی for و np.sum روی یک آرایه چه تفاوتی دارد؟",
     "en": "What is the difference between a for loop and np.sum on one array?",
     "ar": "ما الفرق بين حلقة for وnp.sum على مصفوفة واحدة؟"
    },
    "options": [
     {
      "fa": "هر دو نتیجه‌ی یکسان می‌دهند",
      "en": "Both give the same result",
      "ar": "كلاهما يعطي النتيجة نفسها"
     },
     {
      "fa": "حلقه‌ی for دقیق‌تر است",
      "en": "The for loop is more exact",
      "ar": "حلقة for أدق"
     },
     {
      "fa": "np.sum فقط تقریب می‌زند",
      "en": "np.sum only approximates",
      "ar": "np.sum يعطي تقريبا فقط"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\na = np.arange(10)\ntotal = 0\nfor x in a:\n    total + x\nprint(total)",
    "why": {
     "fa": "داخل حلقه فقط جمع نوشته‌ای ولی نتیجه را به هیچ متغیری نداده‌ای؛ باید بنویسی total = total + x یا total += x. نتیجه‌ی فعلی همیشه همان صفر اول است.",
     "en": "Inside the loop you only wrote the addition but never stored it; write total = total + x or total += x. The current output is always the initial zero.",
     "ar": "داخل الحلقة كتبت الجمع فقط دون تخزين النتيجة؛ اكتب total = total + x أو total += x. الناتج الحالي يبقى الصفر الابتدائي دائما."
    }
   },
   {
    "bad": "import numpy as np\ntotal = 0\nfor x in range(1000000):\n    total += x\nprint(total)",
    "why": {
     "fa": "این حلقه کار می‌کند ولی از سرعت NumPy محرومی؛ اول a = np.arange(1000000) بساز بعد با np.sum(a) جمع کن تا کد کوتاه و سریع شود.",
     "en": "This loop works but you miss the speed of NumPy; first build a = np.arange(1000000) then sum it with np.sum(a) to make the code shorter and faster.",
     "ar": "هذه الحلقة تعمل لكنك تفوتك سرعة NumPy؛ ابنِ أولا a = np.arange(1000000) ثم اجمعها بـ np.sum(a) ليصبح الكود أقصر وأسرع."
    }
   }
  ]
 },
 {
  "id": "numpy-15-project-monte-carlo",
  "library": "numpy",
  "level": "advanced",
  "order": 4,
  "minutes": 20,
  "tags": [
   "numpy",
   "random",
   "project"
  ],
  "points": 20,
  "animation": null,
  "title": {
   "fa": "پروژه: تخمین عدد پی با مونت‌کارلو",
   "en": "Project: Estimating Pi with Monte Carlo",
   "ar": "مشروع: تقدير العدد π بمحاكاة مونت كارلو"
  },
  "goal": {
   "fa": "با پرتاب تصادفی هزاران تیر به یک مربع، عدد پی را تخمین بزنی.",
   "en": "Estimate the number pi by randomly throwing thousands of darts at a square.",
   "ar": "قدّر العدد π برمي آلاف السهام عشوائيا على مربع."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "روش مونت‌کارلو یعنی استفاده از شانس برای حل یک مسئله‌ی عددی. تصور کن داخل یک مربع، یک‌چهارم دایره کشیده‌ای و چشم بسته تیر می‌اندازی؛ نسبت تیرهایی که داخل آن می‌افتند به کل تیرها، تقریبا برابر نسبت مساحت آن دایره به مربع است و اگر در ۴ ضربش کنی عدد پی به دست می‌آید. هرچه تیر بیشتر، تخمین بهتر.",
     "en": "The Monte Carlo method means using chance to solve a numeric problem. Imagine a quarter circle drawn inside a square while you throw darts with closed eyes; the fraction of darts landing inside is roughly the ratio of that circle area to the square area, and multiplying it by 4 gives pi. More darts, better estimate.",
     "ar": "أسلوب مونت كارلو يعني استخدام الصدفة لحل مسألة عددية. تخيل ربع دائرة مرسومة داخل مربع وأنت ترمي السهام بعينين مغلقتين؛ نسبة السهام التي تسقط داخل الربع إلى الكل تقارب نسبة مساحة الدائرة إلى المربع، وبضربها في 4 نحصل على العدد π. وكلما زادت السهام تحسن التقدير."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nnp.random.seed(42)\npoints = np.random.rand(5)\nprint(np.round(points, 2))",
    "out": "[0.37 0.95 0.73 0.6  0.16]"
   },
   {
    "t": "p",
    "x": {
     "fa": "با np.random.rand(n) نقطه‌های تصادفی بین ۰ و ۱ می‌سازیم؛ هر نقطه یک زوج x و y است. شرط x**2 + y**2 <= 1 یعنی نقطه داخل ربع دایره است؛ جمع این شرط با np.sum تعداد تیرهای داخل را می‌شمارد. فرمول نهایی: تعداد داخل تقسیم بر کل، ضربدر ۴.",
     "en": "With np.random.rand(n) we make random points between 0 and 1; each point is a pair x and y. The condition x**2 + y**2 <= 1 says the point is inside the quarter circle; summing that condition with np.sum counts the darts inside. Final formula: inside divided by total, times 4.",
     "ar": "بـ np.random.rand(n) نصنع نقاطا عشوائية بين 0 و1؛ كل نقطة زوج x وy. الشرط x**2 + y**2 <= 1 يعني أن النقطة داخل ربع الدائرة؛ وجمع هذا الشرط بـ np.sum يعد السهام الداخلة. الصيغة النهائية: عدد الداخلة مقسوما على الكل، مضروبا في 4."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nnp.random.seed(42)\nn = 100000\nx = np.random.rand(n)\ny = np.random.rand(n)\ninside = np.sum(x**2 + y**2 <= 1)\nprint(round(inside / n * 4, 2))",
    "out": "3.14"
   },
   {
    "t": "p",
    "x": {
     "fa": "فرمان np.random.seed(42) قبل از تولید تصادفی، مثل تنظیم ساعت ماشین زمان است: اعداد شبه‌تصادفی همیشه از یک نقطه‌ی مشخص شروع می‌شوند، پس هر بار اجرا همان اعداد و همان جواب را می‌گیری. در آزمایش‌های علمی و تست کد، همین تکرارپذیری طلایی است.",
     "en": "The command np.random.seed(42) before random generation is like setting a time machine: pseudo-random numbers always start from the same point, so every run produces the same numbers and the same answer. In science and code testing, this repeatability is gold.",
     "ar": "الأمر np.random.seed(42) قبل التوليد العشوائي مثل ضبط آلة الزمن: الأعداد شبه العشوائية تبدأ دائما من نقطة واحدة، فكل تشغيل يعطي الأعداد نفسها والجواب نفسه. في التجارب العلمية واختبار الكود، هذه القابلية للتكرار ذهبية."
    }
   },
   {
    "t": "note",
    "x": {
     "fa": "همیشه قبل از np.random.rand دستور seed را بزن تا نتیجه تکرارپذیر شود؛ برای مقایسه‌ی دو روش هم بهتر است هر دو با یک seed اجرا شوند تا شانس با آن‌ها یک‌جور رفتار کند.",
     "en": "Always call seed before np.random.rand so results are repeatable; when comparing two methods, run both with the same seed so chance treats them equally.",
     "ar": "استدعِ seed دائما قبل np.random.rand حتى تكون النتائج قابلة للتكرار؛ وعند مقارنة طريقتين شغلهما بنفس seed ليصطف الحظ معهما بالتساوي."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با seed برابر ۴۲ و فقط ۱۰ تیر، تعداد تیرهای داخل ربع دایره و پی تخمین‌زده‌شده را چاپ کن؛ بعد در متن پاسخ بنویس چرا این عدد با نسخه‌ی صد هزار تیری فرق دارد.",
    "en": "With seed 42 and only 10 darts, print the count of darts inside the quarter circle and the estimated pi; then explain in your answer why this differs from the 100000-dart version.",
    "ar": "بـ seed يساوي 42 وعشرة سهام فقط، اطبع عدد السهام داخل ربع الدائرة وقيمة π المقدرة؛ ثم اشرح في جوابك لماذا يختلف هذا عن نسخة المئة ألف سهم."
   },
   "hint": {
    "fa": "همین کد نمونه را با n = 10 اجرا کن؛ داخل‌ها را با np.sum(x**2 + y**2 <= 1) بشمار و در پایان در n ضربدر ۴ کن.",
    "en": "Run the sample code with n = 10; count inside hits with np.sum(x**2 + y**2 <= 1) and multiply by 4 divided by n at the end.",
    "ar": "شغّل كود المثال بـ n = 10؛ عد الداخلة بـ np.sum(x**2 + y**2 <= 1) واضرب في 4 مقسومة على n في النهاية."
   },
   "starter": "import numpy as np\nnp.random.seed(42)\n# برای n = 10 تیر بساز، داخل‌ها را بشمار و pi را گردشده چاپ کن",
   "solution": "import numpy as np\nnp.random.seed(42)\nn = 10\nx = np.random.rand(n)\ny = np.random.rand(n)\ninside = np.sum(x**2 + y**2 <= 1)\nprint(inside)\nprint(round(inside / n * 4, 2))",
   "expected": "7\n2.8"
  },
  "quiz": [
   {
    "q": {
     "fa": "چرا از np.random.seed استفاده می‌کنیم؟",
     "en": "Why do we use np.random.seed?",
     "ar": "لماذا نستخدم np.random.seed؟"
    },
    "options": [
     {
      "fa": "تا برنامه سریع‌تر شود",
      "en": "To make the program faster",
      "ar": "لجعل البرنامج أسرع"
     },
     {
      "fa": "تا اعداد تصادفی‌تر شوند",
      "en": "To make the numbers more random",
      "ar": "لجعل الأعداد أكثر عشوائية"
     },
     {
      "fa": "تا در هر اجرا همان اعداد تولید شود",
      "en": "So every run produces the same numbers",
      "ar": "لكل تشغيل ينتج الأعداد نفسها"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "خروجی np.random.rand(3) چیست؟",
     "en": "What does np.random.rand(3) output?",
     "ar": "ماذا يعطي np.random.rand(3)؟"
    },
    "options": [
     {
      "fa": "سه عدد اعشاری بین ۰ و ۱",
      "en": "Three floats between 0 and 1",
      "ar": "ثلاثة أعداد عشرية بين 0 و1"
     },
     {
      "fa": "سه عدد صحیح تصادفی",
      "en": "Three random integers",
      "ar": "ثلاثة أعداد صحيحة عشوائية"
     },
     {
      "fa": "آرایه‌ای از سه صفر",
      "en": "An array of three zeros",
      "ar": "مصفوفة من ثلاثة أصفار"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چرا در فرمول مونت‌کارلو در ۴ ضرب می‌کنیم؟",
     "en": "Why do we multiply by 4 in the Monte Carlo formula?",
     "ar": "لماذا نضرب في 4 في صيغة مونت كارلو؟"
    },
    "options": [
     {
      "fa": "تا جواب عدد صحیح شود",
      "en": "So the answer becomes an integer",
      "ar": "لكي يصبح الجواب صحيحا"
     },
     {
      "fa": "چون مساحت مربع چهار برابر ربع دایره است",
      "en": "Because the square area is four times the quarter circle",
      "ar": "لأن مساحة المربع أربعة أضعاف ربع الدائرة"
     },
     {
      "fa": "چون قانون میانگین این را می‌خواهد",
      "en": "Because the mean formula requires it",
      "ar": "لأن قانون المتوسط يقتضيه"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "import numpy as np\nx = np.random.rand(5)\nprint(x)",
    "why": {
     "fa": "بدون seed، هر بار اجرا اعداد تازه‌ای تولید می‌شود و نتیجه تکرارپذیر نیست؛ اگر جواب ثابت می‌خواهی اول np.random.seed(42) را صدا بزن.",
     "en": "Without a seed, every run generates new numbers and the result is not repeatable; for a fixed answer call np.random.seed(42) first.",
     "ar": "بدون seed ينتج كل تشغيل أعددا جديدة ولا تكون النتيجة قابلة للتكرار؛ لجواب ثابت استدعِ np.random.seed(42) أولا."
    }
   },
   {
    "bad": "import numpy as np\nnp.random.rand(5, 5)",
    "why": {
     "fa": "هر عدد ورودی یک بعد جدید است؛ rand(5, 5) یک ماتریس ۵ در ۵ یعنی ۲۵ نقطه می‌سازد. برای ۵ تیر فقط rand(5) بنویس.",
     "en": "Each input number adds a new dimension; rand(5, 5) builds a 5 by 5 matrix, 25 points. For 5 darts write just rand(5).",
     "ar": "كل عدد مُمرر يضيف بعدا جديدا؛ rand(5, 5) تبني مصفوفة 5×5 أي 25 نقطة. لخمسة سهام اكتب rand(5) فقط."
    }
   }
  ]
 }
]
