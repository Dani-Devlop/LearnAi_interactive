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
 },
 {
  "id": "numpy-16-dtype",
  "library": "numpy",
  "level": "beginner",
  "order": 12.5,
  "minutes": 12,
  "tags": [
   "dtype",
   "memory"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://numpy.org/doc/stable/user/basics.types.html",
  "title": {
   "fa": "dtype: نوع داده و حافظه",
   "en": "dtype: Data Types and Memory",
   "ar": "dtype: أنواع البيانات والذاكرة"
  },
  "goal": {
   "fa": "در پایان این درس می‌فهمی هر آرایه یک dtype یکسان دارد، چطور نوع را موقع ساخت تعیین کنی و چگونه با astype تغییرش دهی؛ و حساب می‌کنی هر آرایه چند بایت حافظه می‌خورد.",
   "en": "By the end of this lesson you understand that every array has one uniform dtype, how to pick it at creation and change it with astype, and you can compute how many bytes an array eats.",
   "ar": "بنهاية هذا الدرس ستفهم أن كل مصفوفة لها dtype موحد، وكيف تحدد النوع عند الإنشاء وتغيره بـ astype، وتحسب كم بايت تستهلك المصفوفة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "در لیست پایتون هر خانه می‌تواند نوع خودش را داشته باشد؛ اما در NumPy همهٔ خانه‌های یک آرایه از یک جنس هستند و این جنس را dtype می‌نامند. این یکنواختی همان راز سرعت است: کامپیوتر می‌داند هر خانه دقیقاً چند بایت است و می‌تواند همه را یک‌جا سریع جمع بزند.",
     "en": "In a Python list every slot can have its own type; in NumPy all slots of one array share one type called the dtype. This uniformity is the speed secret: the computer knows exactly how many bytes each slot takes and can sum everything fast in one go.",
     "ar": "في قائمة بايثون لكل خانة نوعها الخاص؛ لكن في NumPy كل خانات المصفوفة من نوع واحد يسمى dtype. هذا التوحيد هو سر السرعة: الحاسوب يعرف بالضبط كم بايت لكل خانة ويستطيع جمعها بسرعة دفعة واحدة."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "نوع‌های پرکاربرد: int64 عدد کامل بزرگ، float64 اعشاری دقیق، bool درست/غلط. اگر آرایه‌ات فقط عدد ۰ تا ۱۰۰ دارد، int16 کافی است و یک‌چهارم حافظه می‌خورد؛ عدد بایت‌ها با nbytes حساب می‌شود. برای تغییر نوع، astype را صدا بزن — خروجی یک آرایهٔ جدید است، آرایهٔ اصلی دست‌نخورده می‌ماند.",
     "en": "Common types: int64 big whole numbers, float64 precise decimals, bool True/False. If your array only holds 0-100, int16 is enough and eats a quarter of the memory; count bytes with nbytes. To change a type call astype — the output is a NEW array, the original stays untouched.",
     "ar": "الأنواع الشائعة: int64 للأعداد الصحيحة الكبيرة، float64 للعشرية الدقيقة، bool للصحيح/الخطأ. إذا كانت مصفوفتك تحفظ 0-100 فقط فـ int16 كافية وتستهلك ربع الذاكرة؛ عد البايتات بـ nbytes. ولتغيير النوع نادِ astype — الناتج مصفوفة جديدة والأصل يبقى كما هو."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 2, 3, 4])\nprint(a.dtype)\nb = np.array([1.5, 2.5])\nprint(b.dtype)\nc = np.array([1, 2, 3], dtype=np.float64)\nprint(c.dtype, c)",
    "out": "int64\nfloat64\nfloat64 [1. 2. 3.]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: int16 فقط تا ۳۲۷۶۷ جا دارد؛ اگر عددی بزرگ‌تر بگذاری overflow می‌شود و عدد عجیب می‌بینی. برای شمارش‌های معمولی int64 امن‌ترین انتخاب است.",
     "en": "Tip: int16 only holds up to 32767; a bigger number overflows and you see a weird value. For everyday counting int64 is the safe choice.",
     "ar": "نصيحة: int16 يتسع حتى 32767 فقط؛ الرقم الأكبر يفيض وترى قيمة غريبة. للعد اليومي int64 هي الخيار الآمن."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nsmall = np.array([10, 200, 3000], dtype=np.int16)\nprint(small.dtype, small.nbytes)\nbig = small.astype(np.int64)\nprint(big.dtype, big.nbytes)",
    "out": "int16 6\nint64 24"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "آرایهٔ [5, 10, 15] را با dtype=float64 بساز و dtype و مجموعش را چاپ کن؛ سپس همین آرایه را با astype به int64 ببر و دوباره چاپ کن.",
    "en": "Build the array [5, 10, 15] with dtype=float64, print its dtype and sum; then convert it to int64 with astype and print it again.",
    "ar": "ابنِ المصفوفة [5, 10, 15] بالـ dtype=float64 واطبع نوعها ومجموعها؛ ثم حوّلها إلى int64 بـ astype واطبعها مجددًا."
   },
   "starter": "import numpy as np\na = np.array([5, 10, 15], dtype=np.float64)\n# print dtype, sum\n# convert to int64 and print\n",
   "hint": {
    "fa": "سه خط print: اول a.dtype، بعد a.sum() و در آخر a.astype(np.int64).",
    "en": "Three prints: a.dtype first, then a.sum(), finally a.astype(np.int64).",
    "ar": "ثلاثة مطبعات: a.dtype ثم a.sum() وأخيرًا a.astype(np.int64)."
   },
   "solution": "import numpy as np\na = np.array([5, 10, 15], dtype=np.float64)\nprint(a.dtype)\nprint(a.sum())\nprint(a.astype(np.int64))",
   "expected": "float64\n30.0\n[ 5 10 15]"
  },
  "quiz": [
   {
    "q": {
     "fa": "چرا یکنواختی dtype سرعت می‌آورد؟",
     "en": "Why does a uniform dtype make things fast?",
     "ar": "لماذا توحيد dtype يجعل الأمور سريعة؟"
    },
    "options": [
     {
      "fa": "کامپیوتر اندازهٔ هر خانه را از قبل می‌داند",
      "en": "the computer knows each slot's size in advance",
      "ar": "الحاسوب يعرف حجم كل خانة مسبقًا"
     },
     {
      "fa": "چون آرایه زیباتر چاپ می‌شود",
      "en": "because arrays print prettier",
      "ar": "لأن المصفوفات تطبع بشكل أجمل"
     },
     {
      "fa": "چون حافظه را بزرگ‌تر می‌کند",
      "en": "because it enlarges memory",
      "ar": "لأنه يكبّر الذاكرة"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "astype چه چیزی برمی‌گرداند؟",
     "en": "What does astype return?",
     "ar": "ماذا تعيد astype؟"
    },
    "options": [
     {
      "fa": "آرایهٔ جدید با نوع تازه",
      "en": "a new array with the new type",
      "ar": "مصفوفة جديدة بالنوع الجديد"
     },
     {
      "fa": "همان آرایه را درجا تغییر می‌دهد",
      "en": "it modifies the same array in place",
      "ar": "تعدل نفس المصفوفة في مكانها"
     },
     {
      "fa": "یک لیست پایتونی",
      "en": "a Python list",
      "ar": "قائمة بايثون"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "سه عضو int64 چند بایت می‌شود؟",
     "en": "How many bytes do three int64 members take?",
     "ar": "كم بايت تشغل ثلاثة أعضاء int64؟"
    },
    "options": [
     {
      "fa": "3",
      "en": "3",
      "ar": "3"
     },
     {
      "fa": "24",
      "en": "24",
      "ar": "24"
     },
     {
      "fa": "64",
      "en": "64",
      "ar": "64"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "np.array([10, 30000], dtype=np.int16)",
    "why": {
     "fa": "۳۰۰۰۰ از ظرفیت int16 بزرگ‌تر است؛ نتیجه عدد عجیب و غلط می‌شود (overflow). برای این عددها int32 یا int64 بگیر.",
     "en": "30000 exceeds the int16 capacity; the result wraps into a strange wrong value (overflow). Use int32 or int64 for such numbers.",
     "ar": "30000 يتجاوز سعة int16؛ تظهر قيمة غريبة خاطئة (فيض). استخدم int32 أو int64 لهذه الأرقام."
    }
   },
   {
    "bad": "np.array([1, 'two', 3.5])",
    "why": {
     "fa": "NumPy همه را به یک dtype می‌کشاند و به رشتهٔ '<U3' تبدیل می‌کند؛ محاسبهٔ ریاضی بعداً خطا می‌دهد. دادهٔ عددی را با دادهٔ متنی مخلوط نکن.",
     "en": "NumPy drags everything to one dtype, here the string '<U3'; later math fails. Do not mix numeric data with text.",
     "ar": "يسحب NumPy كل شيء إلى dtype واحد، هنا '<U3'؛ ويفشل الحساب لاحقًا. لا تخلط البيانات الرقمية بالنصية."
    }
   }
  ]
 },
 {
  "id": "numpy-17-where",
  "library": "numpy",
  "level": "beginner",
  "order": 12.6,
  "minutes": 12,
  "tags": [
   "where",
   "mask",
   "conditional"
  ],
  "points": 10,
  "animation": "where-mask",
  "docs": "https://numpy.org/doc/stable/reference/generated/numpy.where.html",
  "title": {
   "fa": "np.where: انتخاب شرطی",
   "en": "np.where: Conditional Picking",
   "ar": "np.where: الاختيار الشرطي"
  },
  "goal": {
   "fa": "در پایان این درس با هر سه چهرهٔ np.where کار می‌کنی: ساختن آرایهٔ جدید از دو شاخه، پیدا کردن اندیس‌های درست، و پیدا کردن مکان بزرگ‌ترین عضو.",
   "en": "By the end of this lesson you work with all three faces of np.where: building a new array from two branches, finding the indexes where a condition holds, and locating the biggest member.",
   "ar": "بنهاية هذا الدرس ستتعامل مع الوجوه الثلاثة لـ np.where: بناء مصفوفة جديدة من فرعين، إيجاد الفهارس حيث يتحقق الشرط، وتحديد موقع العضو الأكبر."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "np.where سه پارامتر دارد: شرط، مقدار برای جاهای درست، مقدار برای جاهای غلط. مثل if/else که روی همهٔ خانه‌ها هم‌زمان اجرا می‌شود — بدون حلقهٔ دستی. اگر پارامترهای دوم و سوم را ندهی، فقط اندیس‌های جاهای درست را برمی‌گرداند.",
     "en": "np.where takes three arguments: a condition, a value for True spots and a value for False spots. It is an if/else that runs on all slots at once — no hand-written loop. If you skip the second and third arguments, it returns only the indexes where the condition holds.",
     "ar": "تأخذ np.where ثلاثة وسيطات: الشرط، وقيمة للمواضع الصحيحة، وقيمة للمواضع الخاطئة. إنها if/else تعمل على كل الخانات دفعة واحدة — بلا حلقة يدوية. وإذا حذفت الوسيطتين الثانية والثالثة تعيد فقط الفهارس حيث يتحقق الشرط."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "دو خواهر مفید دیگر: np.argmax بزرگ‌ترین عضو را پیدا می‌کند و اندیسش را می‌دهد؛ np.maximum دو آرایه را خانه‌به‌خانه مقایسه می‌کند و بزرگ‌ترها را می‌چیند. این سه ابزار ترکیب می‌شوند تا بدون یک حلقه، منطق‌های پیچیده بسازی.",
     "en": "Two useful siblings: np.argmax finds the biggest member and gives its index; np.maximum compares two arrays slot by slot and stacks the winners. These tools combine so you can build complex logic without a single loop.",
     "ar": "أختان مفيدتان: np.argmax تجد العضو الأكبر وتعطي فهرسه؛ np.maximum تقارن مصفوفتين خانة بخانة وتصف المنتصرين. تتكامل هذه الأدوات لتبني منطقًا معقدًا دون أي حلقة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nvals = np.array([3, 12, 7, 20])\nprint(np.where(vals > 8, vals, -1))\nprint(np.where(vals > 8))\nprint(np.argmax(vals))",
    "out": "[-1 12 -1 20]\n(array([1, 3]),)\n3"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: خروجی np.where(فقط شرط) یک تاپل است چون برای آرایه‌های چندبعدی چند آرایهٔ اندیس برمی‌گرداند؛ برای آرایهٔ یک‌بعدی اندیس‌ها در عضو اول تاپل هستند.",
     "en": "Tip: np.where(condition-only) returns a tuple because for multi-dimensional arrays it returns several index arrays; for 1-D the indexes are in the first tuple member.",
     "ar": "نصيحة: تعيد np.where(الشرط فقط) مجموعة ثابتة لأنها تعيد عدة مصفوفات فهارس للفن متعدد الأبعاد؛ وفي البعد الواحد الفهارس في العضو الأول."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\ngrid = np.array([[1, 8], [9, 2]])\nprint(np.where(grid % 2 == 0, 'even', 'odd'))",
    "out": "[['odd' 'even']\n ['odd' 'even']]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای آرایهٔ d = np.array([5, -3, 12, -8, 0]) با np.where یک آرایهٔ بساز که عددهای منفی را 0 کند و بقیه را نگه دارد؛ بعد اندیس بزرگ‌ترین عضو را با argmax چاپ کن.",
    "en": "For d = np.array([5, -3, 12, -8, 0]) build an array with np.where that zeroes negatives and keeps the rest; then print the index of the biggest member with argmax.",
    "ar": "لـ d = np.array([5, -3, 12, -8, 0]) ابنِ مصفوفة بـ np.where تجعل السالبة صفرًا وتبقي الباقي؛ ثم اطبع فهرس العضو الأكبر بـ argmax."
   },
   "starter": "import numpy as np\nd = np.array([5, -3, 12, -8, 0])\n# 1) np.where: negatives -> 0, else keep\n# 2) print np.argmax(d)\n",
   "hint": {
    "fa": "شرط d < 0 است؛ جواب درست 0 و جواب غلط خود d باشد. argmax روی آرایهٔ اصلی کار می‌کند.",
    "en": "The condition is d < 0; True branch 0 and False branch d itself. argmax works on the original array.",
    "ar": "الشرط هو d < 0؛ الفرع الصحيح 0 والفرع الخاطئ d نفسها. argmax تعمل على المصفوفة الأصلية."
   },
   "solution": "import numpy as np\nd = np.array([5, -3, 12, -8, 0])\nprint(np.where(d < 0, 0, d))\nprint(np.argmax(d))",
   "expected": "[ 5  0 12  0  0]\n2"
  },
  "quiz": [
   {
    "q": {
     "fa": "np.where(c, a, b) در خانه‌ای که شرط غلط است چه می‌گذارد؟",
     "en": "In a slot where the condition is False, what does np.where(c, a, b) place?",
     "ar": "في خانة الشرط الخاطئ، ماذا تضع np.where(c, a, b)؟"
    },
    "options": [
     {
      "fa": "a",
      "en": "a",
      "ar": "a"
     },
     {
      "fa": "b",
      "en": "b",
      "ar": "b"
     },
     {
      "fa": "هیچی؛ خانه خالی می‌ماند",
      "en": "nothing; the slot stays empty",
      "ar": "لا شيء؛ تبقى الخانة فارغة"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "np.argmax([3, 12, 7]) چه می‌دهد؟",
     "en": "What does np.argmax([3, 12, 7]) return?",
     "ar": "ماذا تعيد np.argmax([3, 12, 7])؟"
    },
    "options": [
     {
      "fa": "12",
      "en": "12",
      "ar": "12"
     },
     {
      "fa": "1",
      "en": "1",
      "ar": "1"
     },
     {
      "fa": "7",
      "en": "7",
      "ar": "7"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "np.where یک if/else برای ...",
     "en": "np.where is an if/else for...",
     "ar": "np.where هي if/else لـ..."
    },
    "options": [
     {
      "fa": "یک خانه",
      "en": "one slot",
      "ar": "خانة واحدة"
     },
     {
      "fa": "همهٔ خانه‌ها هم‌زمان",
      "en": "all slots at once",
      "ar": "كل الخانات دفعة واحدة"
     },
     {
      "fa": "فقط رشته‌ها",
      "en": "strings only",
      "ar": "النصوص فقط"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "np.where(vals > 8, vals, -1, extra=1)",
    "why": {
     "fa": "np.where فقط سه پارامتر می‌پذیرد؛ پارامتر چهارم TypeError می‌دهد.",
     "en": "np.where accepts exactly three arguments; a fourth raises TypeError.",
     "ar": "تقبل np.where ثلاثة وسيطات فقط؛ الوسيط الرابع يرفع TypeError."
    }
   },
   {
    "bad": "np.where(vals > 8)[0][10]",
    "why": {
     "fa": "اندیس ۱۰ در نتیجهٔ شرط وجود ندارد (فقط اندیس‌های ۱ و ۳ درست‌اند)؛ IndexError می‌گیری. اول طول آرایهٔ اندیس‌ها را چک کن.",
     "en": "Index 10 does not exist in the result (only indexes 1 and 3 are True); you get IndexError. Check the length of the index array first.",
     "ar": "الفهرس 10 غير موجود في النتيجة (فقط 1 و3 صحيحان)؛ تحصل على IndexError. تحقق من طول مصفوفة الفهارس أولًا."
    }
   }
  ]
 },
 {
  "id": "numpy-18-fancy-indexing",
  "library": "numpy",
  "level": "beginner",
  "order": 12.7,
  "minutes": 12,
  "tags": [
   "fancy",
   "indexing"
  ],
  "points": 10,
  "animation": "indexing",
  "docs": "https://numpy.org/doc/stable/user/basics.indexing.html",
  "title": {
   "fa": "اندیس‌گذاری فانتزی",
   "en": "Fancy Indexing",
   "ar": "الفهرسة الذكية"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی با یک لیست اندیس چند عضو دلخواه را یک‌جا برداری، ترتیب را عوض کنی و در آرایه‌های دوبعدی هم‌زمان سطر و ستون را هدف بزنی.",
   "en": "By the end of this lesson you can grab several chosen members at once with a list of indexes, reorder them, and target rows and columns simultaneously in 2-D arrays.",
   "ar": "بنهاية هذا الدرس ستستطيع أخذ عدة أعضاء مختارة دفعة واحدة بقائمة فهارس، وإعادة ترتيبها، واستهداف الصفوف والأعمدة معًا في المصفوفات ثنائية الأبعاد."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "به گذاشتن یک لیست اندیس داخل کروشه می‌گویند اندیس‌گذاری فانتزی: a[[1, 3, 1]] عضوهای ۱ و ۳ و دوباره ۱ را به همان ترتیب می‌دهد. تکرار اندیس مجاز است و برای «این ترتیب را نگه دار» عالی است — مثل برداشتن کارت‌ها با هر ترتیبی که می‌خواهی.",
     "en": "Putting a list of indexes inside brackets is called fancy indexing: a[[1, 3, 1]] returns members 1, 3 and 1 again, in that order. Repeating an index is allowed and great for 'keep this exact order' — like picking cards in any order you want.",
     "ar": "وضع قائمة فهارس داخل الأقواس يسمى الفهرسة الذكية: a[[1, 3, 1]] تعيد الأعضاء 1 و3 و1 مرة أخرى بهذا الترتيب. تكرار الفهرس مسموح وممتاز للحفاظ على ترتيب محدد — مثل انتقاء البطاقات بأي ترتيب تشاء."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "در آرایهٔ دوبعدی جادوی واقعی است: grid[rows, cols] برای هر جفت (سطر، ستون) یک خانه برمی‌دارد — نه سطر کامل. اگر فقط grid[rows] بنویسی سطرها را کامل می‌گیری؛ پس کاما یعنی «جفت جفت برو».",
     "en": "In 2-D arrays the real magic happens: grid[rows, cols] picks one cell per (row, column) pair — not whole rows. Writing grid[rows] gives complete rows; so the comma means 'go pair by pair'.",
     "ar": "في المصفوفات ثنائية الأبعاد يحدث السحر الحقيقي: grid[rows, cols] تلتقط خلية واحدة لكل زوج (صف، عمود) — لا صفوفاً كاملة. كتابة grid[rows] تعطي صفوفاً كاملة؛ فالفاصلة تعني «اذهب زوجًا بزوج»."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([10, 20, 30, 40, 50])\npick = [1, 3, 1]\nprint(a[pick])\nidx = np.array([4, 0])\nprint(a[idx])",
    "out": "[20 40 20]\n[50 10]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: نتیجهٔ فانتزی همیشه یک «کپی» است، نه نمای آرایه؛ پس تغییرش روی آرایهٔ اصلی اثر نمی‌گذارد. برای نوشتن به خانه‌های خاص می‌توانی از همین ترتیب در سمت چپ مساوی استفاده کنی: a[[0, 2]] = 99.",
     "en": "Tip: fancy indexing always returns a COPY, not a view; changing it never touches the original. To write into specific slots you can use the same syntax on the left side: a[[0, 2]] = 99.",
     "ar": "نصيحة: نتيجة الفهرسة الذكية دائماً نسخة وليست عرضاً؛ تعديلها لا يمس الأصل. وللكتابة في خانات محددة يمكنك استخدام نفس الصيغة يسار الإسناد: a[[0, 2]] = 99."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\ngrid = np.array([[5, 6], [7, 8]])\nrows = np.array([0, 1])\ncols = np.array([1, 0])\nprint(grid[rows, cols])",
    "out": "[6 7]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "از آرایهٔ week = np.array([31, 28, 33, 30, 35]) دماهای دوشنبه، پنجشنبه و یکشنبه (اندیس‌های 1 و 3 و 0) را به همین ترتیب با اندیس‌گذاری فانتزی بردار و چاپ کن.",
    "en": "From week = np.array([31, 28, 33, 30, 35]) grab the temperatures of Monday, Thursday and Sunday (indexes 1, 3, 0) in exactly this order with fancy indexing and print them.",
    "ar": "من المصفوفة week = np.array([31, 28, 33, 30, 35]) خذ درجات الاثنين والخميس والأحد (الفهارس 1 و3 و0) بهذا الترتيب بالفهرسة الذكية واطبعها."
   },
   "starter": "import numpy as np\nweek = np.array([31, 28, 33, 30, 35])\n# fancy-index with [1, 3, 0] and print\n",
   "hint": {
    "fa": "print(week[[1, 3, 0]]) — لیست اندیس داخل کروشه دوم.",
    "en": "print(week[[1, 3, 0]]) — the index list goes inside the second brackets.",
    "ar": "print(week[[1, 3, 0]]) — قائمة الفهارس داخل الأقواس الثانية."
   },
   "solution": "import numpy as np\nweek = np.array([31, 28, 33, 30, 35])\nprint(week[[1, 3, 0]])",
   "expected": "[28 30 31]"
  },
  "quiz": [
   {
    "q": {
     "fa": "a = [10, 20, 30, 40]؛ خروجی a[[2, 0]] چیست؟",
     "en": "With a = [10, 20, 30, 40], what is a[[2, 0]]?",
     "ar": "مع a = [10, 20, 30, 40]، ما هي a[[2, 0]]؟"
    },
    "options": [
     {
      "fa": "[10 20]",
      "en": "[10 20]",
      "ar": "[10 20]"
     },
     {
      "fa": "[30 10]",
      "en": "[30 10]",
      "ar": "[30 10]"
     },
     {
      "fa": "[30 30]",
      "en": "[30 30]",
      "ar": "[30 30]"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "grid[rows, cols] چه فرقی با grid[rows] دارد؟",
     "en": "How does grid[rows, cols] differ from grid[rows]?",
     "ar": "بماذا تختلف grid[rows, cols] عن grid[rows]؟"
    },
    "options": [
     {
      "fa": "جفت (سطر، ستون) می‌گیرد نه سطر کامل",
      "en": "it takes (row, column) pairs, not whole rows",
      "ar": "تأخذ أزواج (صف، عمود) لا صفوفاً كاملة"
     },
     {
      "fa": "فرقی ندارد",
      "en": "no difference at all",
      "ar": "لا فرق إطلاقًا"
     },
     {
      "fa": "فقط روی آرایهٔ یک‌بعدی کار می‌کند",
      "en": "it works only on 1-D arrays",
      "ar": "تعمل على المصفوفات أحادية البعد فقط"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "نتیجهٔ اندیس‌گذاری فانتزی کپی است یا نما؟",
     "en": "Is fancy indexing result a copy or a view?",
     "ar": "هل نتيجة الفهرسة الذكية نسخة أم عرض؟"
    },
    "options": [
     {
      "fa": "کپی — مستقل از آرایهٔ اصلی",
      "en": "a copy — independent of the original",
      "ar": "نسخة — مستقلة عن الأصل"
     },
     {
      "fa": "نما — تغییرش به اصلی هم می‌رسد",
      "en": "a view — changes reach the original",
      "ar": "عرض — تعديلها يصل للأصل"
     },
     {
      "fa": "بستگی به dtype دارد",
      "en": "it depends on the dtype",
      "ar": "يتوقف على dtype"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "a[pick] = a[pick] + 1  # برای جمع تکراری",
    "why": {
     "fa": "با اندیس تکراری، خواندن دو بار می‌دهد اما نوشتن += فقط یک بار روی آخرین جا می‌افتد؛ برای شمارش امن از np.add.at استفاده کن.",
     "en": "With a repeated index, reading gives it twice but += writes only once onto the last slot; for safe counting use np.add.at.",
     "ar": "مع فهرس مكرر، القراءة تعطيه مرتين لكن += تكتب مرة واحدة فقط؛ للعد الآمن استخدم np.add.at."
    }
   },
   {
    "bad": "a[[5]]  # آرایه ۵ عضو ندارد",
    "why": {
     "fa": "اندیس فانتزی از مرز آرایه بیرون بزند IndexError می‌دهد — برخلاف برش که بی‌صدا کوتاه می‌شود.",
     "en": "A fancy index outside the array bounds raises IndexError — unlike slicing which silently shortens.",
     "ar": "الفهرس الذكي خارج حدود المصفوفة يرفع IndexError — على عكس التقطيع الذي يقصر بصمت."
    }
   }
  ]
 },
 {
  "id": "numpy-19-transpose",
  "library": "numpy",
  "level": "beginner",
  "order": 12.8,
  "minutes": 12,
  "tags": [
   "transpose",
   "shape"
  ],
  "points": 10,
  "animation": "reshape",
  "docs": "https://numpy.org/doc/stable/reference/generated/numpy.ndarray.T.html",
  "title": {
   "fa": "ترانهاده و ستون‌سازی",
   "en": "Transpose and Column Making",
   "ar": "النقل وبناء الأعمدة"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی با .T سطر و ستون را عوض کنی، شکل نتیجه را پیش‌بینی کنی و یک بردار یک‌بعدی را به ستون واقعی تبدیل کنی.",
   "en": "By the end of this lesson you can swap rows and columns with .T, predict the result's shape and turn a 1-D vector into a true column.",
   "ar": "بنهاية هذا الدرس ستستطيع تبديل الصفوف والأعمدة بـ .T، وتوقّع شكل النتيجة، وتحويل المتجه الأحادي إلى عمود حقيقي."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "ترانهاده یعنی چرخش جدول روی قطرش: سطر اول می‌شود ستون اول. در NumPy فقط یک نقطه و T کافی است: g.T. هیچ داده‌ای جابه‌جا نمی‌شود؛ فقط شکل و قدم‌ها عوض می‌شوند، پس هزینه‌اش تقریباً صفر است و برای جدول‌های بزرگ هم عالی کار می‌کند.",
     "en": "Transposing means rotating the table around its diagonal: the first row becomes the first column. In NumPy it is just a dot and a T: g.T. No data actually moves; only shape and strides change, so it costs almost nothing and works great on huge tables too.",
     "ar": "النقل يعني تدوير الجدول حول قطره: الصف الأول يصبح العمود الأول. في NumPy مجرد نقطة و T: g.T. لا تتحرك أي بيانات؛ يتغير الشكل والخطوات فقط، فتكلته شبه صفرية وتعمل ممتازاً على الجداول الضخمة أيضاً."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "یک کاربرد مهم: بردار یک‌بعدی نه سطر است نه ستون. وقتی می‌خواهی آن را به‌عنوان ستون در محاسبه بگنجانی، با reshape(-1, 1) یا v[:, np.newaxis] آن را عمودی کن؛ شکل (۳,) می‌شود (۳, ۱) و قوانین broadcast درست کار می‌کنند.",
     "en": "One key use: a 1-D vector is neither a row nor a column. When you want it as a column inside a calculation, make it vertical with reshape(-1, 1) or v[:, np.newaxis]; shape (3,) becomes (3, 1) and broadcasting rules work correctly.",
     "ar": "استخدام رئيسي: المتجه الأحادي ليس صفاً ولا عموداً. عندما تريده كعمود داخل حساب، اجعله عمودياً بـ reshape(-1, 1) أو v[:, np.newaxis]؛ الشكل (3,) يصبح (3, 1) وتعمل قواعد broadcast بشكل صحيح."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\ng = np.array([[1, 2, 3], [4, 5, 6]])\nprint(g.shape)\nprint(g.T.shape)\nprint(g.T)",
    "out": "(2, 3)\n(3, 2)\n[[1 4]\n [2 5]\n [3 6]]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: ترانهادهٔ ترانهاده آرایهٔ اصلی است: g.T.T یعنی خود g. برای آرایه‌های یک‌بعدی .T هیچ کاری نمی‌کند چون یک محور بیشتر ندارد.",
     "en": "Tip: the transpose of a transpose is the original: g.T.T is g. For 1-D arrays .T does nothing since there is only one axis.",
     "ar": "نصيحة: نقل النقل هو الأصل: g.T.T تساوي g. للمصفوفات أحادية البعد لا تفعل .T شيئاً لأن هناك محوراً واحداً فقط."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nv = np.array([1, 2, 3])\nprint(v.reshape(-1, 1))\nprint(v[:, np.newaxis].shape)",
    "out": "[[1]\n [2]\n [3]]\n(3, 1)"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "جدولscores = np.array([[90, 80], [70, 60], [50, 40]]) را ترانهاده کن، شکل نتیجه را چاپ کن و بعد میانگین هر ردیفِ نتیجهٔ ترانهاده را با axis=1 بگیر.",
    "en": "Transpose scores = np.array([[90, 80], [70, 60], [50, 40]]), print the result's shape, then take the mean of each row of the transposed result with axis=1.",
    "ar": "انقل scores = np.array([[90, 80], [70, 60], [50, 40]])، اطبع شكل النتيجة، ثم خذ متوسط كل صف من النتيجة المنقولة بـ axis=1."
   },
   "starter": "import numpy as np\nscores = np.array([[90, 80], [70, 60], [50, 40]])\n# 1) transpose and print shape\n# 2) mean of each row with axis=1\n",
   "hint": {
    "fa": "اول scores.T و print(scores.T.shape)، بعد scores.T.mean(axis=1).",
    "en": "First scores.T and print(scores.T.shape), then scores.T.mean(axis=1).",
    "ar": "أولاً scores.T و print(scores.T.shape)، ثم scores.T.mean(axis=1)."
   },
   "solution": "import numpy as np\nscores = np.array([[90, 80], [70, 60], [50, 40]])\nprint(scores.T.shape)\nprint(scores.T.mean(axis=1))",
   "expected": "(2, 3)\n[70. 60.]"
  },
  "quiz": [
   {
    "q": {
     "fa": "شکل آرایهٔ (۲، ۳) بعد از ترانهاده چیست؟",
     "en": "What is the shape of a (2, 3) array after transposing?",
     "ar": "ما هو شكل مصفوفة (2, 3) بعد النقل؟"
    },
    "options": [
     {
      "fa": "(2, 3)",
      "en": "(2, 3)",
      "ar": "(2, 3)"
     },
     {
      "fa": "(3, 2)",
      "en": "(3, 2)",
      "ar": "(3, 2)"
     },
     {
      "fa": "(6,)",
      "en": "(6,)",
      "ar": "(6,)"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "ترانهاده چقدر داده جابه‌جا می‌کند؟",
     "en": "How much data does transposing move?",
     "ar": "كم من البيانات ينقلها النقل؟"
    },
    "options": [
     {
      "fa": "همهٔ داده‌ها را کپی می‌کند",
      "en": "it copies all data",
      "ar": "ينسخ كل البيانات"
     },
     {
      "fa": "هیچ‌کدام؛ فقط شکل عوض می‌شود",
      "en": "none; only the shape changes",
      "ar": "لا شيء؛ يتغير الشكل فقط"
     },
     {
      "fa": "نیمی از داده‌ها",
      "en": "half of the data",
      "ar": "نصف البيانات"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "v = np.array([1, 2, 3])؛ v.reshape(-1, 1) چه شکلی می‌دهد؟",
     "en": "With v = np.array([1, 2, 3]), what shape does v.reshape(-1, 1) give?",
     "ar": "مع v = np.array([1, 2, 3])، ما الشكل الذي يعطيه v.reshape(-1, 1)؟"
    },
    "options": [
     {
      "fa": "(3,)",
      "en": "(3,)",
      "ar": "(3,)"
     },
     {
      "fa": "(1, 3)",
      "en": "(1, 3)",
      "ar": "(1, 3)"
     },
     {
      "fa": "(3, 1)",
      "en": "(3, 1)",
      "ar": "(3, 1)"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "v.T.reshape(3, 1)  # روی بردار یک‌بعدی",
    "why": {
     "fa": "روی بردار یک‌بعدی .T بی‌اثر است؛ اشتباه رایج این است که فکر می‌کنی ستون می‌سازد. مستقیم reshape(-1, 1) بزن.",
     "en": "On a 1-D vector .T has no effect; a common mistake is thinking it makes a column. Go straight to reshape(-1, 1).",
     "ar": "على المتجه الأحادي لا تفعّل .T شيئاً؛ خطأ شائع أن تظنها تبني عموداً. اذهب مباشرة إلى reshape(-1, 1)."
    }
   }
  ]
 },
 {
  "id": "numpy-20-concat-stack",
  "library": "numpy",
  "level": "beginner",
  "order": 12.9,
  "minutes": 12,
  "tags": [
   "concatenate",
   "stack",
   "vstack"
  ],
  "points": 10,
  "animation": "concat-stack",
  "docs": "https://numpy.org/doc/stable/reference/generated/numpy.concatenate.html",
  "title": {
   "fa": "چسباندن و روی‌هم‌چیدن آرایه‌ها",
   "en": "Concatenating and Stacking Arrays",
   "ar": "لصق وتركيب المصفوفات"
  },
  "goal": {
   "fa": "در پایان این درس آرایه‌ها را با concatenate در راستای دلخواه می‌چسبانی، فرق vstack و hstack را می‌دانی و شرط هم‌خوانی شکل‌ها را می‌شناسی.",
   "en": "By the end of this lesson you glue arrays with concatenate along any axis, know the difference between vstack and hstack and recognize the shape compatibility rule.",
   "ar": "بنهاية هذا الدرس تلصق المصفوفات بـ concatenate على أي محور، وتعرف الفرق بين vstack و hstack، وتتعرف على قاعدة توافق الأشكال."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "concatenate چند آرایه را در یک محور به هم می‌چسباند: axis=0 یعنی زیر هم (بلندتر می‌شود)، axis=1 یعنی کنار هم (پهن‌تر می‌شود). قانون مهم: در محور چسباندن باید اندازهٔ آرایه‌ها یکی باشد؛ دو سطرِ ۳تایی زیر هم می‌روند اما سطر ۳تایی و سطر ۴تایی نه.",
     "en": "concatenate glues several arrays along one axis: axis=0 stacks them below (taller), axis=1 puts them side by side (wider). The key rule: sizes must match along the GLUING axis; two rows of 3 fit below each other, a row of 3 and a row of 4 do not.",
     "ar": "تلصق concatenate عدة مصفوفات على محور واحد: axis=0 تحت بعضها (تصير أطول)، و axis=1 بجانب بعضها (تصير أعرض). القاعدة الأساسية: يجب أن تتساوى الأحجام على محور اللصق؛ صفان من 3 يلائمان، وصف من 3 وصف من 4 لا يلائمان."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "میان‌بُرهای خوانا: vstack مثل یک دفتر که برگه‌ها را روی هم می‌گذارد و hstack مثل مهره‌های مچ‌بند که کنار هم می‌روند. برای آرایهٔ یک‌بعدی، hstack و concatenate نتیجهٔ یکسان می‌دهند؛ اما vstack از دو بردار یک جدول ۲×ن می‌سازد.",
     "en": "Readable shortcuts: vstack is like a binder stacking sheets on top of each other and hstack like bracelet beads going side by side. For 1-D arrays hstack and concatenate give the same result; but vstack turns two vectors into an n-by-2 style table.",
     "ar": "اختصارات مقروءة: vstack مثل مجلد يرص الصفحات فوق بعضها، و hstack مثل خرز الإسورة يمضي جانباً بجانب. للمصفوفات الأحادية تعطي hstack و concatenate النتيجة نفسها؛ لكن vstack تحول متجهين إلى جدول 2×n."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 2])\nb = np.array([3, 4])\nprint(np.concatenate([a, b]))\nprint(np.vstack([a, b]).shape)\nprint(np.hstack([a, b]))",
    "out": "[1 2 3 4]\n(2, 2)\n[1 2 3 4]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: آرایه‌ها را داخل یک لیست بده: np.concatenate([a, b]) — نه با کاما. خروجی همیشه کپی تازه است، پس آرایه‌های اصلی سالم می‌مانند.",
     "en": "Tip: pass the arrays inside one list: np.concatenate([a, b]) — not comma-separated. The output is always a fresh copy, so the originals stay safe.",
     "ar": "نصيحة: مرّر المصفوفات داخل قائمة واحدة: np.concatenate([a, b]) — لا مفصولة بفواصل. الناتج دائماً نسخة جديدة فتبقى الأصول سليمة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nA = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6]])\nprint(np.vstack([A, B]))\nprint(np.column_stack([A.T, B.T]).shape)",
    "out": "[[1 2]\n [3 4]\n [5 6]]\n(2, 3)"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "دو ستون نمره را با column_stack به یک جدول ۳×۲ تبدیل کن: math = [18, 15, 20] و science = [17, 19, 16]؛ شکل و جدول را چاپ کن.",
    "en": "Turn two score columns into a 3-by-2 table with column_stack: math = [18, 15, 20] and science = [17, 19, 16]; print the shape and the table.",
    "ar": "حوّل عمودي درجات إلى جدول 3×2 بـ column_stack: math = [18, 15, 20] و science = [17, 19, 16]؛ اطبع الشكل والجدول."
   },
   "starter": "import numpy as np\nmath = np.array([18, 15, 20])\nscience = np.array([17, 19, 16])\n# column_stack them, print shape and table\n",
   "hint": {
    "fa": "table = np.column_stack([math, science]) بعد print(table.shape) و print(table).",
    "en": "table = np.column_stack([math, science]) then print(table.shape) and print(table).",
    "ar": "table = np.column_stack([math, science]) ثم print(table.shape) و print(table)."
   },
   "solution": "import numpy as np\nmath = np.array([18, 15, 20])\nscience = np.array([17, 19, 16])\ntable = np.column_stack([math, science])\nprint(table.shape)\nprint(table)",
   "expected": "(3, 2)\n[[18 17]\n [15 19]\n [20 16]]"
  },
  "quiz": [
   {
    "q": {
     "fa": "concatenate با axis=0 چه شکلی می‌سازد؟",
     "en": "What does concatenate with axis=0 build?",
     "ar": "ماذا يبني concatenate مع axis=0؟"
    },
    "options": [
     {
      "fa": "بلندتر (زیر هم)",
      "en": "taller (stacked below)",
      "ar": "أطول (تحت بعضها)"
     },
     {
      "fa": "پهن‌تر (کنار هم)",
      "en": "wider (side by side)",
      "ar": "أعرض (جانباً بجانب)"
     },
     {
      "fa": "عمق‌دار (سه‌بعدی)",
      "en": "deeper (3-D)",
      "ar": "أعمق (ثلاثي الأبعاد)"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "کدام جفت با vstack هم‌خوان است؟",
     "en": "Which pair is compatible with vstack?",
     "ar": "أي زوج متوافق مع vstack؟"
    },
    "options": [
     {
      "fa": "دو بردار ۳تایی",
      "en": "two vectors of length 3",
      "ar": "متجهان طول كل منهما 3"
     },
     {
      "fa": "سطر ۳تایی و سطر ۵تایی",
      "en": "a row of 3 and a row of 5",
      "ar": "صف من 3 وصف من 5"
     },
     {
      "fa": "ماتریس ۲×۲ و ماتریس ۳×۳",
      "en": "a 2x2 matrix and a 3x3 matrix",
      "ar": "مصفوفة 2×2 ومصفوفة 3×3"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "خروجی concatenate کپی است یا نما؟",
     "en": "Is concatenate's output a copy or a view?",
     "ar": "هل ناتج concatenate نسخة أم عرض؟"
    },
    "options": [
     {
      "fa": "کپی تازه",
      "en": "a fresh copy",
      "ar": "نسخة جديدة"
     },
     {
      "fa": "نمای آرایهٔ اول",
      "en": "a view of the first array",
      "ar": "عرض للمصفوفة الأولى"
     },
     {
      "fa": "بستگی به dtype دارد",
      "en": "depends on the dtype",
      "ar": "يتوقف على dtype"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "np.concatenate(a, b)",
    "why": {
     "fa": "پارامتر اول باید یک لیست/تاپل آرایه‌ها باشد؛ دو پارامتر جدا TypeError می‌دهد: np.concatenate([a, b]).",
     "en": "The first parameter must be one list/tuple of arrays; two separate ones raise TypeError: np.concatenate([a, b]).",
     "ar": "الوسيط الأول يجب أن يكون قائمة/مجموعة ثابتة من المصفوفات؛ وسيطان منفصلان يرفعان TypeError: np.concatenate([a, b])."
    }
   },
   {
    "bad": "np.concatenate([np.ones((2, 3)), np.ones((2, 4))], axis=1)",
    "why": {
     "fa": "در محور ۱ اندازه‌ها برابر نیستند (۳ و ۴)؛ ValueError می‌گیری. سطرها را هم‌اندازه کن یا محور را عوض کن.",
     "en": "Sizes along axis 1 differ (3 vs 4); you get ValueError. Make the rows equal or change the axis.",
     "ar": "الأحجام على المحور 1 مختلفة (3 و4)؛ تحصل على ValueError. اجعل الصفوف متساوية أو غيّر المحور."
    }
   }
  ]
 },
 {
  "id": "numpy-21-axis",
  "library": "numpy",
  "level": "beginner",
  "order": 13,
  "minutes": 12,
  "tags": [
   "axis",
   "reduction"
  ],
  "points": 10,
  "animation": "axis",
  "docs": "https://numpy.org/doc/stable/user/basics.broadcasting.html",
  "title": {
   "fa": "axis: جهت محاسبه",
   "en": "axis: The Direction of a Calculation",
   "ar": "axis: اتجاه الحساب"
  },
  "goal": {
   "fa": "در پایان این درس معنای axis=0 و axis=1 را با یک جمله به یاد می‌آوری و می‌توانی برای هر سؤالی («هر ستون؟ هر سطر؟») جهت درست را انتخاب کنی.",
   "en": "By the end of this lesson you can recall axis=0 vs axis=1 in one sentence and pick the right direction for any question ('per column? per row?').",
   "ar": "بنهاية هذا الدرس ستتذكر معنى axis=0 و axis=1 بجملة واحدة، وتختار الاتجاه الصحيح لأي سؤال («لكل عمود؟ لكل صف؟»)."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "قانون یک‌جمله‌ای: axis=0 یعنی «در طول سطرها پایین برو» — برای هر ستون یک عدد؛ axis=1 یعنی «در طول ستون‌ها برو» — برای هر سطر یک عدد. محوری که می‌گویی، فرو می‌ریزد و از بین می‌رود.",
     "en": "One-sentence rule: axis=0 means 'travel down the rows' — one number per column; axis=1 means 'travel across the columns' — one number per row. The axis you name collapses and disappears.",
     "ar": "قاعدة بجملة واحدة: axis=0 تعني «انزل عبر الصفوف» — رقم لكل عمود؛ و axis=1 تعني «اعبر الأعمدة» — رقم لكل صف. المحور الذي تسميه ينهار ويختفي."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "اگر بخواهی شکل جدول حفظ شود ولی باز هم در جهت‌ها جمع کنی، keepdims=True بزن؛ نتیجه همان جمع است اما با محور ۱×... باقی‌مانده که بعداً در broadcast مفید می‌شود. مجموع کل هم با axis ندادن به دست می‌آید.",
     "en": "If you want the table's shape kept while still reducing, pass keepdims=True; the result is the same sums but with a 1-by-... leftover axis that becomes handy later in broadcasting. The grand total comes from leaving out axis entirely.",
     "ar": "إذا أردت الحفاظ على شكل الجدول مع التقليص، مرر keepdims=True؛ النتيجة نفس المجاميع لكن مع محور متبقٍ 1×... يفيد لاحقاً في broadcast. والمجموع الكلي يأتي بترك axis فارغاً."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\ng = np.array([[1, 2, 3], [4, 5, 6]])\nprint(np.sum(g, axis=0))\nprint(np.sum(g, axis=1))\nprint(np.mean(g, axis=1))",
    "out": "[5 7 9]\n[ 6 15]\n[2. 5.]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: همین axis برای sum، mean، max، min، std و argmax کار می‌کند؛ یک بار یاد بگیری، همه‌جا استفاده می‌شود. برای آرایهٔ سه‌بعدی axis=2 یعنی سومین جهت.",
     "en": "Tip: the same axis works for sum, mean, max, min, std and argmax; learn it once, use it everywhere. In 3-D arrays axis=2 is the third direction.",
     "ar": "نصيحة: نفس axis تعمل مع sum و mean و max و min و std و argmax؛ تعلمها مرة واستخدمها في كل مكان. في المصفوفات ثلاثية الأبعاد axis=2 هي الاتجاه الثالث."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\ng = np.array([[1, 2, 3], [4, 5, 6]])\nprint(g.sum(keepdims=True))\nprint(np.max(g, axis=0))",
    "out": "[[21]]\n[4 5 6]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای جدول temps (سه روز، دو شهر) میانگین هر شهر (هر ستون) و دمای بیشینهٔ هر روز (هر سطر) را چاپ کن.",
    "en": "For the temps table (three days, two cities) print each city's mean (per column) and each day's max (per row).",
    "ar": "لجدول temps (ثلاثة أيام، مدينتان) اطبع متوسط كل مدينة (لكل عمود) وأقصى درجة لكل يوم (لكل صف)."
   },
   "starter": "import numpy as np\ntemps = np.array([[30, 22], [32, 25], [28, 21]])\n# 1) mean per city (columns) -> axis=0\n# 2) max per day (rows) -> axis=1\n",
   "hint": {
    "fa": "ستون‌ها با axis=0 فرو می‌ریزند و سطرها با axis=1؛ دو خط print بنویس.",
    "en": "Columns collapse with axis=0 and rows with axis=1; write two prints.",
    "ar": "الأعمدة تنهار بـ axis=0 والصفوف بـ axis=1؛ اكتب مطبعتين."
   },
   "solution": "import numpy as np\ntemps = np.array([[30, 22], [32, 25], [28, 21]])\nprint(temps.mean(axis=0))\nprint(temps.max(axis=1))",
   "expected": "[30. 22.66666667]\n[30 32 28]"
  },
  "quiz": [
   {
    "q": {
     "fa": "میانگین هر ستون کدام axis است؟",
     "en": "Which axis gives per-column means?",
     "ar": "أي محور يعطي متوسط لكل عمود؟"
    },
    "options": [
     {
      "fa": "axis=0",
      "en": "axis=0",
      "ar": "axis=0"
     },
     {
      "fa": "axis=1",
      "en": "axis=1",
      "ar": "axis=1"
     },
     {
      "fa": "axis=2",
      "en": "axis=2",
      "ar": "axis=2"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "np.sum(g, axis=1) برای جدول ۲×۳ چه شکلی می‌دهد؟",
     "en": "What shape does np.sum(g, axis=1) give for a 2-by-3 table?",
     "ar": "ما الشكل الذي يعطيه np.sum(g, axis=1) لجدول 2×3؟"
    },
    "options": [
     {
      "fa": "(2,)",
      "en": "(2,)",
      "ar": "(2,)"
     },
     {
      "fa": "(3,)",
      "en": "(3,)",
      "ar": "(3,)"
     },
     {
      "fa": "(2, 3)",
      "en": "(2, 3)",
      "ar": "(2, 3)"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "keepdims=True چه می‌کند؟",
     "en": "What does keepdims=True do?",
     "ar": "ماذا يفعل keepdims=True؟"
    },
    "options": [
     {
      "fa": "محور فروریخته را با اندازهٔ ۱ نگه می‌دارد",
      "en": "keeps the collapsed axis with size 1",
      "ar": "يبقي المحور المنهار بحجم 1"
     },
     {
      "fa": "نتیجه را گرد می‌کند",
      "en": "rounds the result",
      "ar": "يقرب النتيجة"
     },
     {
      "fa": "محاسبه را سریع‌تر می‌کند",
      "en": "makes the calculation faster",
      "ar": "يجعل الحساب أسرع"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "g.sum(axis=2)  # برای آرایهٔ دوبعدی",
    "why": {
     "fa": "آرایهٔ دوبعدی فقط محورهای ۰ و ۱ دارد؛ axis=2 IndexError می‌دهد. اول ndim را چک کن.",
     "en": "A 2-D array only has axes 0 and 1; axis=2 raises IndexError. Check ndim first.",
     "ar": "المصفوفة ثنائية الأبعاد لها المحوران 0 و1 فقط؛ axis=2 يرفع IndexError. تحقق من ndim أولاً."
    }
   }
  ]
 },
 {
  "id": "numpy-22-compare-logic",
  "library": "numpy",
  "level": "beginner",
  "order": 13.1,
  "minutes": 12,
  "tags": [
   "compare",
   "logic",
   "bool"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://numpy.org/doc/stable/reference/routines.logic.html",
  "title": {
   "fa": "مقایسه و منطق برداری",
   "en": "Vectorized Comparison and Logic",
   "ar": "المقارنة والمنطق الشعاعي"
  },
  "goal": {
   "fa": "در پایان این درس مقایسه‌های خانه‌به‌خانه را به آرایهٔ bool تبدیل می‌کنی، با all/any خلاصه می‌گیری و شرط‌های ترکیبی را با & و | می‌سازی.",
   "en": "By the end of this lesson you turn slot-wise comparisons into bool arrays, summarize with all/any and build combined conditions with & and |.",
   "ar": "بنهاية هذا الدرس تحول المقارنات خانة بخانة إلى مصفوفات منطقية، تلخص بـ all/any، وتبني شروطاً مركبة بـ & و |."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی یک آرایه را با عدد مقایسه می‌کنی، جواب یک آرایهٔ bool است: برای هر خانه True یا False. از این نقاب‌ها در درس mask استفاده کردی؛ این‌جا ابزارهای خلاصه‌ساز را یاد می‌گیری: .all() یعنی «همه درست‌اند؟» و .any() یعنی «حتی یکی درست است؟».",
     "en": "Comparing an array with a number yields a bool array: True or False per slot. You used such masks in the mask lesson; here you learn the summarizers: .all() means 'are ALL true?' and .any() means 'is even ONE true?'.",
     "ar": "مقارنة مصفوفة برقم تعطي مصفوفة منطقية: صحيح أو خطأ لكل خانة. استخدمت هذه الأقنعة في درس الأقنعة؛ هنا تتعلم الملخصات: .all() تعني «هل كلها صحيحة؟» و .any() تعني «هل واحدة على الأقل صحيحة؟»."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "برای ترکیب شرط‌ها در NumPy از and/or پایتون استفاده نکن — خطا می‌دهد! باید & (و)، | (یا) و ~ (نقیض) برداری به کار ببری و هر شرط را داخل پرانتز بگذاری. np.logical_and همین کار را با خوانایی بیشتر انجام می‌دهد.",
     "en": "Do NOT combine NumPy conditions with Python's and/or — it errors! Use the vectorized & (and), | (or) and ~ (not), wrapping each condition in parentheses. np.logical_and does the same with extra readability.",
     "ar": "لا تدمج شروط NumPy مع and/or في بايثون — ستفشل! استخدم & (و) و | (أو) و ~ (نفي) الشعاعية، وضَع كل شرط بين قوسين. np.logical_and تفعل نفس الشيء بوضوح أكبر."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([2, 9, 4])\nprint(a > 3)\nprint((a > 3).all(), (a > 3).any())\nprint(np.logical_and(a > 1, a < 8))",
    "out": "[False  True  True]\nFalse True\n[ True False  True]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: پرانتز فراموش نشود! a > 3 & a < 8 اول 3 & a را حساب می‌کند و گیج می‌شود؛ (a > 3) & (a < 8) درست است.",
     "en": "Tip: never forget parentheses! a > 3 & a < 8 computes 3 & a first and gets confused; (a > 3) & (a < 8) is right.",
     "ar": "نصيحة: لا تنسَ الأقواس! a > 3 & a < 8 تحسب 3 & a أولاً وتتشوش؛ (a > 3) & (a < 8) هي الصحيحة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nages = np.array([12, 25, 17, 40])\nteen = (ages >= 13) & (ages <= 19)\nprint(teen)\nprint(ages[teen])\nprint((ages >= 18).sum())",
    "out": "[False False  True False]\n[17]\n2"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای نمره‌های s = np.array([20, 9, 14, 7, 18]) چاپ کن: چند نفر مردودند (زیر ۱۰)، آیا همه قبول‌اند (>=10) و نمره‌های بین ۱۵ تا ۲۰.",
    "en": "For the scores s = np.array([20, 9, 14, 7, 18]) print: how many failed (below 10), whether ALL passed (>=10), and the scores between 15 and 20.",
    "ar": "للدرجات s = np.array([20, 9, 14, 7, 18]) اطبع: كم واحد رسب (أقل من 10)، هل نجح الكل (>=10)، والدرجات بين 15 و20."
   },
   "starter": "import numpy as np\ns = np.array([20, 9, 14, 7, 18])\n# 1) count of s < 10\n# 2) (s >= 10).all()\n# 3) scores in [15, 20] via mask\n",
   "hint": {
    "fa": "سه print: (s < 10).sum()، سپس (s >= 10).all() و آخرش s[(s >= 15) & (s <= 20)].",
    "en": "Three prints: (s < 10).sum(), then (s >= 10).all() and finally s[(s >= 15) & (s <= 20)].",
    "ar": "ثلاثة مطبعات: (s < 10).sum()، ثم (s >= 10).all() وأخيراً s[(s >= 15) & (s <= 20)]."
   },
   "solution": "import numpy as np\ns = np.array([20, 9, 14, 7, 18])\nprint((s < 10).sum())\nprint((s >= 10).all())\nprint(s[(s >= 15) & (s <= 20)])",
   "expected": "2\nFalse\n[20 18]"
  },
  "quiz": [
   {
    "q": {
     "fa": "جواب a > 3 برای آرایه چه نوعی است؟",
     "en": "What type does a > 3 return for an array?",
     "ar": "ماذا تعيد a > 3 للمصفوفة؟"
    },
    "options": [
     {
      "fa": "یک bool",
      "en": "a single bool",
      "ar": "قيمة منطقية واحدة"
     },
     {
      "fa": "آرایهٔ bool هم‌شکل آرایه",
      "en": "a bool array shaped like the array",
      "ar": "مصفوفة منطقية بنفس الشكل"
     },
     {
      "fa": "اندیس‌ها",
      "en": "the indexes",
      "ar": "الفهارس"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "برای «یا» برداری از کدام استفاده می‌کنیم؟",
     "en": "Which operator is the vectorized OR?",
     "ar": "أي عامل يمثل أو الشعاعية؟"
    },
    "options": [
     {
      "fa": "|",
      "en": "|",
      "ar": "|"
     },
     {
      "fa": "or",
      "en": "or",
      "ar": "or"
     },
     {
      "fa": "||",
      "en": "||",
      "ar": "||"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "(a > 3).all() چه زمانی True می‌دهد؟",
     "en": "When does (a > 3).all() give True?",
     "ar": "متى تعطي (a > 3).all() صحيحاً؟"
    },
    "options": [
     {
      "fa": "وقتی همهٔ عضوها بزرگ‌تر از ۳ باشند",
      "en": "when every member is greater than 3",
      "ar": "عندما يكون كل عضو أكبر من 3"
     },
     {
      "fa": "وقتی حداقل یکی بزرگ‌تر باشد",
      "en": "when at least one is greater",
      "ar": "عندما يكون واحد على الأقل أكبر"
     },
     {
      "fa": "هرگز",
      "en": "never",
      "ar": "أبداً"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "(a > 3) and (a < 8)",
    "why": {
     "fa": "and پایتونی نمی‌داند چطور دو آرایهٔ bool را با هم بسنجد و ValueError می‌دهد؛ از & یا np.logical_and استفاده کن.",
     "en": "Python's and does not know how to evaluate two bool arrays together and raises ValueError; use & or np.logical_and.",
     "ar": "and في بايثون لا تعرف كيف تقيّم مصفوفتين منطقيتين معاً وترفع ValueError؛ استخدم & أو np.logical_and."
    }
   },
   {
    "bad": "a > 3 & a < 8",
    "why": {
     "fa": "اولویت عملگرها: & قبل > اجرا می‌شود و پیام «The truth value of an array is ambiguous» می‌بینی؛ هر شرط را پرانتز کن.",
     "en": "Operator precedence: & runs before > and you see 'The truth value of an array is ambiguous'; wrap each condition in parentheses.",
     "ar": "أولوية العوامل: تسبق & علامة > فترى رسالة «قيمة الحقيقة للمصفوفة غامضة»؛ ضع كل شرط بين قوسين."
    }
   }
  ]
 },
 {
  "id": "numpy-23-sort-search",
  "library": "numpy",
  "level": "beginner",
  "order": 13.2,
  "minutes": 12,
  "tags": [
   "sort",
   "argsort",
   "searchsorted"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://numpy.org/doc/stable/reference/routines.sort.html",
  "title": {
   "fa": "مرتب‌سازی و جست‌وجو",
   "en": "Sorting and Searching",
   "ar": "الترتيب والبحث"
  },
  "goal": {
   "fa": "در پایان این درس با np.sort و np.argsort آرایه را مرتب می‌کنی و ترتیب اندیس‌ها را می‌گیری، و با np.searchsorted جای درج یک عدد در آرایهٔ مرتب را پیدا می‌کنی.",
   "en": "By the end of this lesson you sort arrays with np.sort and np.argsort (getting the index order) and find where a number would insert in a sorted array with np.searchsorted.",
   "ar": "بنهاية هذا الدرس ترتب المصفوفات بـ np.sort و np.argsort (الحصول على ترتيب الفهارس)، وتجد موضع إدخال رقم في مصفوفة مرتبة بـ np.searchsorted."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "np.sort نسخهٔ مرتب‌شده برمی‌گرداند و اگر بنویسی a.sort() خود آرایه درجا مرتب می‌شود. حالت جالب‌تر argsort است: به‌جای خود عددها، ترتیب اندیس‌ها را می‌دهد؛ با آن می‌فهمی اگر مرتب می‌شد، هر عضو کجا می‌رفت — پایهٔ رتبه‌بندی جدول‌ها.",
     "en": "np.sort returns a sorted copy, and a.sort() sorts the array in place. The more interesting one is argsort: instead of the values it gives the index order; with it you learn where each member WOULD go if sorted — the backbone of ranking tables.",
     "ar": "تعيد np.sort نسخة مرتبة، و a.sort() ترتب المصفوفة في مكانها. الأكثر إثارة هو argsort: بدلاً من القيم تعطي ترتيب الفهارس؛ بها تعرف أين سيذهب كل عضو لو رُتبت — أساس ترتيب الجداول."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "np.searchsorted سؤال جالب می‌پرسد: «اگر ۲۵ را در آرایهٔ مرتب [۱۰، ۲۰، ۳۰] بگذارم کجا می‌رود؟» جواب: اندیس ۲. این جست‌وجو دوبخشی (binary search) است و روی میلیون‌ها عضو هم آنی جواب می‌دهد، به شرطی که آرایه از قبل مرتب باشد.",
     "en": "np.searchsorted asks a clever question: 'if I put 25 into the sorted [10, 20, 30], where does it land?' Answer: index 2. This is a binary search and answers instantly even on millions of members — provided the array is already sorted.",
     "ar": "تطرح np.searchsorted سؤالاً ذكياً: «إذا وضعت 25 في [10, 20, 30] المرتبة أين تذهب؟» الجواب: الفهرس 2. هذا بحث ثنائي يجيب فوراً حتى على ملايين الأعضاء — بشرط أن تكون المصفوفة مرتبة مسبقاً."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([30, 10, 20])\nprint(np.sort(a))\nprint(np.argsort(a))\na.sort()\nprint(a)\nprint(np.searchsorted(np.array([10, 20, 30]), 25))",
    "out": "[10 20 30]\n[1 2 0]\n[10 20 30]\n2"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برای مرتب‌سازی نزولی از np.sort(a)[::-1] یا در نسخه‌های جدید پارامتر ... استفاده کن؛ در argsort هم می‌توانی ترتیب معکوس بگیری.",
     "en": "Tip: for descending order use np.sort(a)[::-1]; in argsort you can get the reversed order the same way.",
     "ar": "نصيحة: للترتيب التنازلي استخدم np.sort(a)[::-1]؛ وفي argsORIZ يمكنك الحصول على الترتيب المعكوس بنفس الطريقة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nscores = np.array([85, 92, 78])\norder = np.argsort(scores)\nprint(order)\nprint(scores[order])\nnames = np.array(['ali', 'sara', 'omid'])\nprint(names[order])",
    "out": "[2 0 1]\n[78 85 92]\n['omid' 'ali' 'sara']"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با argsort اسم‌های ['sara', 'ali', 'omid'] را بر اساس نمره‌های [15, 20, 17] از بهترین به کمترین مرتب کن و اسم‌های مرتب‌شده را چاپ کن.",
    "en": "Order the names ['sara', 'ali', 'omid'] by scores [15, 20, 17] from best to lowest using argsort and print the ordered names.",
    "ar": "رتّب الأسماء ['sara', 'ali', 'omid'] حسب الدرجات [15, 20, 17] من الأفضل إلى الأقل باستخدام argsort واطبع الأسماء المرتبة."
   },
   "starter": "import numpy as np\nnames = np.array(['sara', 'ali', 'omid'])\nscores = np.array([15, 20, 17])\n# descending order by score, print ordered names\n",
   "hint": {
    "fa": "order = np.argsort(scores)[::-1] بعد print(names[order]).",
    "en": "order = np.argsort(scores)[::-1] then print(names[order]).",
    "ar": "order = np.argsort(scores)[::-1] ثم print(names[order])."
   },
   "solution": "import numpy as np\nnames = np.array(['sara', 'ali', 'omid'])\nscores = np.array([15, 20, 17])\norder = np.argsort(scores)[::-1]\nprint(names[order])",
   "expected": "['ali' 'omid' 'sara']"
  },
  "quiz": [
   {
    "q": {
     "fa": "argsort چه چیزی برمی‌گرداند؟",
     "en": "What does argsort return?",
     "ar": "ماذا تعيد argsort؟"
    },
    "options": [
     {
      "fa": "مقدارهای مرتب‌شده",
      "en": "the sorted values",
      "ar": "القيم المرتبة"
     },
     {
      "fa": "اندیس‌هایی که ترتیب مرتب را نشان می‌دهند",
      "en": "the indexes that encode the sorted order",
      "ar": "الفهارس التي تشفر الترتيب"
     },
     {
      "fa": "بزرگ‌ترین عضو",
      "en": "the biggest member",
      "ar": "أكبر عضو"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "np.searchsorted([10, 20, 30], 25) چند می‌دهد؟",
     "en": "What does np.searchsorted([10, 20, 30], 25) give?",
     "ar": "ماذا تعطي np.searchsorted([10, 20, 30], 25)؟"
    },
    "options": [
     {
      "fa": "1",
      "en": "1",
      "ar": "1"
     },
     {
      "fa": "2",
      "en": "2",
      "ar": "2"
     },
     {
      "fa": "25",
      "en": "25",
      "ar": "25"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "پیش‌نیاز searchsorted چیست؟",
     "en": "What is the prerequisite for searchsorted?",
     "ar": "ما هو شرط استخدام searchsorted؟"
    },
    "options": [
     {
      "fa": "آرایهٔ مرتب",
      "en": "a sorted array",
      "ar": "مصفوفة مرتبة"
     },
     {
      "fa": "آرایهٔ bool",
      "en": "a bool array",
      "ar": "مصفوفة منطقية"
     },
     {
      "fa": "dtype یکسان",
      "en": "matching dtypes",
      "ar": "نوع موحد"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "np.searchsorted([30, 10, 20], 25)",
    "why": {
     "fa": "آرایه مرتب نیست؛ جواب بی‌معنا می‌شود. اول sort کن بعد search بزن.",
     "en": "The array is not sorted; the answer becomes meaningless. Sort first, then search.",
     "ar": "المصفوفة غير مرتبة؛ يصبح الجواب بلا معنى. رتب أولاً ثم ابحث."
    }
   }
  ]
 },
 {
  "id": "numpy-24-unique-sets",
  "library": "numpy",
  "level": "beginner",
  "order": 13.3,
  "minutes": 12,
  "tags": [
   "unique",
   "sets",
   "intersection"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://numpy.org/doc/stable/reference/generated/numpy.unique.html",
  "title": {
   "fa": "unique و عملیات مجموعه‌ای",
   "en": "unique and Set Operations",
   "ar": "unique وعمليات المجموعات"
  },
  "goal": {
   "fa": "در پایان این درس عضوهای یکتا را با شمارششان می‌گیری و اجتماع/اشتراک/تفاضل دو مجموعه از اعداد را با توابع ۱d می‌سازی.",
   "en": "By the end of this lesson you extract unique members WITH their counts and build union/intersection/difference of two number sets with the 1d functions.",
   "ar": "بنهاية هذا الدرس تستخرج الأعضاء الفريدة مع عدّها، وتبني الاتحاد والتقاطع والفرق بين مجموعتين بالدوال الأحادية."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "np.unique کار یک set پایتونی را می‌کند اما با دویست‌برابر قدرت: memberهای یکتا را مرتب برمی‌گرداند و اگر return_counts=True بدهی، تعداد تکرار هرکدام را هم می‌دهد — همان چیزی که برای «رأی‌گیری» یا «پرفروش‌ترین محصول» لازم داری.",
     "en": "np.unique does what a Python set does but with two hundred times the power: it returns sorted unique members and with return_counts=True also how often each one appears — exactly what you need for 'elections' or 'best-selling product'.",
     "ar": "تقوم np.unique بما تفعله set في بايثون لكن بقوة مضاعفة: تعيد الأعضاء الفريدة مرتبة، ومع return_counts=True تعيد أيضاً عدد تكرار كل واحد — بالضبط ما تحتاجه للتصويت أو للمنتج الأكثر مبيعاً."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "خانوادهٔ مجموعه‌ای: intersect1d اشتراک (چیز مشترک)، union1d اجتماع (همه، یکتا)، setdiff1d تفاضل (در اولی هست، در دومی نه). خروجی همه مرتب است؛ برای دادهٔ پولی یا زمانی مرتب بودن هدیه است، نه مشکل!",
     "en": "The set family: intersect1d intersection (what is common), union1d union (everything, unique), setdiff1d difference (in the first, not the second). All outputs are sorted; for money or time data being sorted is a gift, not a problem!",
     "ar": "عائلة المجموعات: intersect1d تقاطع (المشترك)، union1d اتحاد (الكل، فريد)، setdiff1d فرق (في الأولى وليست في الثانية). كل المخرجات مرتبة؛ للبيانات المالية أو الزمنية فالترتيب هدية وليس مشكلة!"
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nvotes = np.array([1, 3, 2, 3, 1, 3])\nuniq, counts = np.unique(votes, return_counts=True)\nprint(uniq, counts)\nprint(np.intersect1d([1, 2, 3], [2, 3, 4]))\nprint(np.union1d([1, 2], [2, 3]))",
    "out": "[1 2 3] [2 1 3]\n[2 3]\n[1 2 3]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برندهٔ رأی‌گیری را این‌طوری پیدا کن: uniq[np.argmax(counts)] — اندیس بزرگ‌ترین شمارش را می‌گیرد و نام گزینه را می‌دهد.",
     "en": "Tip: find the election winner like this: uniq[np.argmax(counts)] — it takes the index of the biggest count and returns the option name.",
     "ar": "نصيحة: ابحث عن فائز التصويت هكذا: uniq[np.argmax(counts)] — تأخذ فهرس أكبر عدّ وتعيد اسم الخيار."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nuniq, counts = np.unique(np.array([1, 3, 2, 3, 1, 3]), return_counts=True)\nwinner = uniq[np.argmax(counts)]\nprint(winner)\nprint(np.setdiff1d([1, 2, 3, 4], [2, 4]))",
    "out": "3\n[1 3]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای sales = np.array(['a', 'b', 'a', 'c', 'b', 'a']) عضوهای یکتا و شمارششان را چاپ کن و پرتکرارترین را بنویس.",
    "en": "For sales = np.array(['a', 'b', 'a', 'c', 'b', 'a']) print the unique members with their counts and name the most frequent one.",
    "ar": "لـ sales = np.array(['a', 'b', 'a', 'c', 'b', 'a']) اطبع الأعضاء الفريعة وعدّها، وسمِّ الأكثر تكراراً."
   },
   "starter": "import numpy as np\nsales = np.array(['a', 'b', 'a', 'c', 'b', 'a'])\n# 1) unique + counts\n# 2) most frequent item\n",
   "hint": {
    "fa": "uniq, counts = np.unique(sales, return_counts=True) بعد print(uniq, counts) و print(uniq[np.argmax(counts)]).",
    "en": "uniq, counts = np.unique(sales, return_counts=True) then print(uniq, counts) and print(uniq[np.argmax(counts)]).",
    "ar": "uniq, counts = np.unique(sales, return_counts=True) ثم print(uniq, counts) و print(uniq[np.argmax(counts)])."
   },
   "solution": "import numpy as np\nsales = np.array(['a', 'b', 'a', 'c', 'b', 'a'])\nuniq, counts = np.unique(sales, return_counts=True)\nprint(uniq, counts)\nprint(uniq[np.argmax(counts)])",
   "expected": "['a' 'b' 'c'] [3 2 1]\na"
  },
  "quiz": [
   {
    "q": {
     "fa": "np.unique([2, 2, 1, 3]) چه می‌دهد؟",
     "en": "What does np.unique([2, 2, 1, 3]) return?",
     "ar": "ماذا تعيد np.unique([2, 2, 1, 3])؟"
    },
    "options": [
     {
      "fa": "[1 2 3]",
      "en": "[1 2 3]",
      "ar": "[1 2 3]"
     },
     {
      "fa": "[2 2 1 3]",
      "en": "[2 2 1 3]",
      "ar": "[2 2 1 3]"
     },
     {
      "fa": "[2 3]",
      "en": "[2 3]",
      "ar": "[2 3]"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "intersect1d چه چیزی را برمی‌گرداند؟",
     "en": "What does intersect1d return?",
     "ar": "ماذا تعيد intersect1d؟"
    },
    "options": [
     {
      "fa": "عضوهای مشترک دو آرایه",
      "en": "members common to both arrays",
      "ar": "الأعضاء المشتركة بين المصفوفتين"
     },
     {
      "fa": "همهٔ عضوها بدون تکرار",
      "en": "all members without duplicates",
      "ar": "كل الأعضاء بدون تكرار"
     },
     {
      "fa": "فقط در اولی هستند",
      "en": "members only in the first",
      "ar": "الأعضاء في الأولى فقط"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چطور برندهٔ رأی‌گیری را پیدا کنیم؟",
     "en": "How do we find the election winner?",
     "ar": "كيف نجد فائز التصويت؟"
    },
    "options": [
     {
      "fa": "uniq[np.argmax(counts)]",
      "en": "uniq[np.argmax(counts)]",
      "ar": "uniq[np.argmax(counts)]"
     },
     {
      "fa": "counts.max()",
      "en": "counts.max()",
      "ar": "counts.max()"
     },
     {
      "fa": "np.union1d(uniq, counts)",
      "en": "np.union1d(uniq, counts)",
      "ar": "np.union1d(uniq, counts)"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "uniq, counts = np.unique(votes)",
    "why": {
     "fa": "بدون return_counts=True فقط یک آرایه برمی‌گردد و unpack کردن ValueError می‌دهد؛ پارامتر را فراموش نکن.",
     "en": "Without return_counts=True only one array returns and unpacking raises ValueError; do not forget the parameter.",
     "ar": "بدون return_counts=True تعيد مصفوفة واحدة فقط ويفشل الفك برفع ValueError؛ لا تنسَ المعامل."
    }
   }
  ]
 },
 {
  "id": "numpy-25-random",
  "library": "numpy",
  "level": "beginner",
  "order": 13.4,
  "minutes": 12,
  "tags": [
   "random",
   "rng",
   "seed"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://numpy.org/doc/stable/reference/random/generator.html",
  "title": {
   "fa": "اعداد تصادفی با seed",
   "en": "Random Numbers with a Seed",
   "ar": "الأرقام العشوائية مع البذرة"
  },
  "goal": {
   "fa": "در پایان این درس با default_rng تاس می‌ریزی، عدد اعشاری می‌گیری و متوجه می‌شوی چرا seed نتایج را تکرارپذیر می‌کند — کلید آزمایش علمی و شبیه‌سازی.",
   "en": "By the end of this lesson you roll dice with default_rng, draw decimals and understand why a seed makes results reproducible — the key to scientific testing and simulation.",
   "ar": "بنهاية هذا الدرس ترمي النرد بـ default_rng، وتسحب أعداداً عشرية، وتفهم لماذا تجعل البذرة النتائج قابلة للتكرار — مفتاح التجربة العلمية والمحاكاة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "استایل قدیمی np.random.randint هنوز کار می‌کند، اما روش مدرن یک شیء Generator می‌سازد: rng = np.random.default_rng(). حالا از این rng به‌عنوان منبع تصادف استفاده می‌کنی: rng.integers، rng.random، rng.choice — همه با نام‌های واضح و سرعت بهتر.",
     "en": "The old style np.random.randint still works, but the modern way builds a Generator object: rng = np.random.default_rng(). Then rng is your randomness source: rng.integers, rng.random, rng.choice — all with clear names and better speed.",
     "ar": "الطريقة القديمة np.random.randint لا تزال تعمل، لكن الأسلوب الحديث يبني كائن Generator: rng = np.random.default_rng(). ثم يكون rng مصدر العشوائية: rng.integers و rng.random و rng.choice — بأسماء واضحة وسرعة أفضل."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "راز تکرارپذیری: seed. default_rng(42) یعنی «همیشه از همین جا شروع کن»؛ هر کس در هر کامپیوتری همان دنبالهٔ اعداد را می‌گیرد. برای آموزش، اشتراک‌گذاری کد و دیباگ طلاست. بدون seed هر بار اجرا جواب تازه می‌دهد و هیچ‌کس نمی‌تواند خطای تو را بازتولید کند!",
     "en": "The reproducibility secret: the seed. default_rng(42) means 'always start from here'; everyone on any computer gets the same number sequence. It is gold for teaching, code sharing and debugging. Without a seed every run gives fresh numbers and nobody can reproduce your bug!",
     "ar": "سر القابلية للتكرار: البذرة. default_rng(42) تعني «ابدأ دائماً من هنا»؛ كل شخص على أي حاسوب يحصل على نفس السلسلة. ذهب للتعليم ومشاركة الكود وتصحيح الأخطاء. بدون بذرة كل تشغيل يعطي أرقاماً جديدة ولا يستطيع أحد إعادة إنتاج خطئك!"
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nrng = np.random.default_rng(42)\nprint(rng.integers(1, 7, size=5))\nprint(rng.random(2).round(2))\ndice = rng.integers(1, 7, size=10000)\nprint((dice == 6).mean().round(3))",
    "out": "[1 5 4 3 3]\n[0.7  0.09]\n0.163"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: rng.integers(1, 7) مثل تاس است: از ۱ تا ۶؛ عدد بالایی شامل نمی‌شود (قانون range در پایتون). برای انتخاب تصادفی از یک لیست هم rng.choice(['a', 'b']) داری.",
     "en": "Tip: rng.integers(1, 7) is like a die: 1 to 6; the upper bound is excluded (Python's range rule). For picking randomly from a list you also have rng.choice(['a', 'b']).",
     "ar": "نصيحة: rng.integers(1, 7) مثل النرد: من 1 إلى 6؛ الحد الأعلى غير مشمول (قاعدة range في بايثون). وللاختيار العشوائي من قائمة لديك أيضاً rng.choice(['a', 'b'])."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nrng = np.random.default_rng(0)\nplayers = np.array(['ali', 'sara', 'omid'])\nprint(rng.choice(players, size=2, replace=False))\nprint(rng.choice([True, False]))",
    "out": "['sara' 'omid']\nTrue"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با seed = 1 دو بار پشت‌سرهم ۵ تاس بریز (rng.integers(1, 7, size=5)) و هر دو نتیجه را چاپ کن؛ خروجی دو بار باید یکسان باشد!",
    "en": "With seed = 1 roll 5 dice twice in a row (rng.integers(1, 7, size=5)) and print both results; the output must be identical both times!",
    "ar": "بالبذرة 1 ارمِ 5 حجارات نرد مرتين متتاليتين (rng.integers(1, 7, size=5)) واطبع النتيجتين؛ يجب أن تكونان متطابقتين!"
   },
   "starter": "import numpy as np\n# create rng with seed 1, roll 5 dice, print, roll again, print\n",
   "hint": {
    "fa": "rng = np.random.default_rng(1) یک بار بساز؛ دو بار print(rng.integers(1, 7, size=5)) صدا بزن — ولی هر بار عدد جدید می‌دهد! برای یکسان بودن، rng را قبل از هر پرتاب دوباره بساز.",
    "en": "Build rng = np.random.default_rng(1) once; call print(rng.integers(1, 7, size=5)) twice — each call gives NEW numbers! For identical output, rebuild rng before each roll.",
    "ar": "ابنِ rng = np.random.default_rng(1) مرة واحدة؛ نادِ print(rng.integers(1, 7, size=5)) مرتين — كل نداء يعطي أرقاماً جديدة! ليتساوى الناتجان أعد بناء rng قبل كل رمية."
   },
   "solution": "import numpy as np\nprint(np.random.default_rng(1).integers(1, 7, size=5))\nprint(np.random.default_rng(1).integers(1, 7, size=5))",
   "expected": "[3 4 5 6 1]\n[3 4 5 6 1]"
  },
  "quiz": [
   {
    "q": {
     "fa": "seed چه فایده‌ای دارد؟",
     "en": "What is the seed good for?",
     "ar": "ما فائدة البذرة؟"
    },
    "options": [
     {
      "fa": "نتایج تصادفی تکرارپذیر می‌شوند",
      "en": "random results become reproducible",
      "ar": "تصبح النتائج العشوائية قابلة للتكرار"
     },
     {
      "fa": "اعداد را سریع‌تر می‌سازد",
      "en": "it generates numbers faster",
      "ar": "تولّد الأرقام أسرع"
     },
     {
      "fa": "اعداد را بزرگ‌تر می‌کند",
      "en": "it makes numbers bigger",
      "ar": "تجعل الأرقام أكبر"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "rng.integers(1, 7) چه بازه‌ای می‌دهد؟",
     "en": "What range does rng.integers(1, 7) give?",
     "ar": "أي مدى تعطي rng.integers(1, 7)؟"
    },
    "options": [
     {
      "fa": "۱ تا ۷ شامل ۷",
      "en": "1 to 7 including 7",
      "ar": "من 1 إلى 7 شاملة 7"
     },
     {
      "fa": "۱ تا ۶ (۷ شامل نیست)",
      "en": "1 to 6 (7 excluded)",
      "ar": "من 1 إلى 6 (7 غير مشمولة)"
     },
     {
      "fa": "۰ تا ۷",
      "en": "0 to 7",
      "ar": "من 0 إلى 7"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "روش مدرن تصادف در NumPy چیست؟",
     "en": "What is the modern randomness API in NumPy?",
     "ar": "ما هي الواجهة الحديثة للعشوائية في NumPy؟"
    },
    "options": [
     {
      "fa": "default_rng و شیء Generator",
      "en": "default_rng and a Generator object",
      "ar": "default_rng وكائن Generator"
     },
     {
      "fa": "import random پایتون",
      "en": "Python's import random",
      "ar": "import random في بايثون"
     },
     {
      "fa": "np.math.random",
      "en": "np.math.random",
      "ar": "np.math.random"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "rng.integers(1, 6, size=3)  # برای تاس",
    "why": {
     "fa": "عدد بالا شامل نمی‌شود، پس ۶ هرگز نمی‌آید؛ برای تاس بنویس rng.integers(1, 7).",
     "en": "The upper bound is excluded so 6 never appears; for a die write rng.integers(1, 7).",
     "ar": "الحد الأعلى غير مشمول فلن يظهر 6 أبداً؛ للنرد اكتب rng.integers(1, 7)."
    }
   }
  ]
 },
 {
  "id": "numpy-26-save-load",
  "library": "numpy",
  "level": "beginner",
  "order": 13.5,
  "minutes": 12,
  "tags": [
   "save",
   "load",
   "npy",
   "txt"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://numpy.org/doc/stable/reference/routines.io.html",
  "title": {
   "fa": "ذخیره و بارگذاری آرایه‌ها",
   "en": "Saving and Loading Arrays",
   "ar": "حفظ وتحميل المصفوفات"
  },
  "goal": {
   "fa": "در پایان این درس آرایه را با np.save در فایل دودویی npy نگه می‌داری، با np.load پس می‌گیری و برای هم‌رسانی با دنیای بیرون از np.savetxt/np.loadtxt استفاده می‌کنی.",
   "en": "By the end of this lesson you keep an array in the binary npy file with np.save, take it back with np.load and use np.savetxt/np.loadtxt to share with the outside world.",
   "ar": "بنهاية هذا الدرس تحفظ المصفوفة في ملف npy الثنائي بـ np.save، وتستعيدها بـ np.load، وتستخدم np.savetxt/np.loadtxt للمشاركة مع العالم الخارجي."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "فرمت اختصاصی NumPy یعنی .npy: علاوه بر عددها، dtype و shape را هم داخل فایل ذخیره می‌کند؛ پس بارگذاری سریع و بدون سؤال است. فقط برای خود NumPy است؛ اگر دوستت با Excel یا هر زبان دیگر بخواند، از متن استفاده کن.",
     "en": "NumPy's own format is .npy: besides the numbers it stores dtype and shape inside the file; loading is fast and question-free. It is only for NumPy; if a friend wants to read it in Excel or any other language, use text instead.",
     "ar": "صيغة NumPy الخاصة هي .npy: إلى جانب الأرقام تحفظ dtype والشكل داخل الملف؛ فالتحميل سريع وبلا أسئلة. هي لـ NumPy فقط؛ إذا أراد صديقك قراءتها في Excel أو أي لغة أخرى استخدم النص."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "np.savetxt آرایه را در فایل متنی می‌نویسد و fmt نوع نوشتن را تعیین می‌کند (fmt='%d' یعنی عدد کامل). خواندن با np.loadtxt به float برمی‌گردد؛ اگر لازم شد دوباره به int تبدیل کن. قاعدهٔ کلی: npy برای ادامهٔ کار خودت، txt برای هم‌رسانی.",
     "en": "np.savetxt writes the array into a text file and fmt decides the writing style (fmt='%d' means whole numbers). Reading with np.loadtxt gives floats; convert back to int if needed. General rule: npy for continuing your own work, txt for sharing.",
     "ar": "تكتب np.savetxt المصفوفة في ملف نصي و fmt يحدد أسلوب الكتابة (fmt='%d' تعني أعداداً صحيحة). والقراءة بـ np.loadtxt تعيد أعداداً عشرية؛ حوّل إلى int إذا لزم. القاعدة العامة: npy لمواصلة عملك، txt للمشاركة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 2, 3])\nnp.save('/tmp/nums.npy', a)\nb = np.load('/tmp/nums.npy')\nprint(b)\nnp.savetxt('/tmp/nums.txt', a, fmt='%d')\nprint(np.loadtxt('/tmp/nums.txt'))",
    "out": "[1 2 3]\n[1. 2. 3.]"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: در playground این سایت فایل‌ها در حافظهٔ مرورگر می‌روند و بین اجراها پاک می‌شوند؛ روی کامپیوتر خودت می‌مانند. برای چند آرایه در یک فایل، np.savez با اسم برای هرکدام.",
     "en": "Tip: in this site's playground files live in the browser's memory and vanish between runs; on your own computer they stay. For several arrays in one file, np.savez with a name for each.",
     "ar": "نصيحة: في ملعب هذا الموقع تعيش الملفات في ذاكرة المتصفح وتختفي بين التشغيلات؛ وعلى حاسوبك تبقى. لعدة مصفوفات في ملف واحد استخدم np.savez مع اسم لكل واحدة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\na = np.array([1, 2, 3])\nnp.save('/tmp/nums.npy', a)\nb = np.load('/tmp/nums.npy')\nprint(b.dtype, b.dtype == a.dtype)\nprint(np.loadtxt('/tmp/nums.txt', dtype=int))",
    "out": "int64 True\n[1 2 3]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "آرایهٔ [4, 8, 15] را در /tmp/ex.npy ذخیره کن، با np.load بخوان و ضرب همهٔ عضوها را چاپ کن.",
    "en": "Save the array [4, 8, 15] into /tmp/ex.npy, read it back with np.load and print the product of all members.",
    "ar": "احفظ المصفوفة [4, 8, 15] في /tmp/ex.npy، ثم اقرأها بـ np.load واطبع جداء أعضائها."
   },
   "starter": "import numpy as np\na = np.array([4, 8, 15])\n# save, load, print product of loaded array\n",
   "hint": {
    "fa": "بعد از load بگو loaded.prod() — حاصل‌ضرب عضوها.",
    "en": "After loading call loaded.prod() — the product of members.",
    "ar": "بعد التحميل نادِ loaded.prod() — جداء الأعضاء."
   },
   "solution": "import numpy as np\na = np.array([4, 8, 15])\nnp.save('/tmp/ex.npy', a)\nloaded = np.load('/tmp/ex.npy')\nprint(loaded.prod())",
   "expected": "480"
  },
  "quiz": [
   {
    "q": {
     "fa": "فایل .npy چه چیزهایی را ذخیره می‌کند؟",
     "en": "What does the .npy file store?",
     "ar": "ماذا يحفظ ملف .npy؟"
    },
    "options": [
     {
      "fa": "فقط عددها",
      "en": "only the numbers",
      "ar": "الأرقام فقط"
     },
     {
      "fa": "عددها + dtype + shape",
      "en": "numbers + dtype + shape",
      "ar": "الأرقام + dtype + الشكل"
     },
     {
      "fa": "کد پایتون",
      "en": "Python code",
      "ar": "كود بايثون"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "np.loadtxt چه نوعی می‌دهد؟",
     "en": "What type does np.loadtxt give?",
     "ar": "أي نوع يعطيه np.loadtxt؟"
    },
    "options": [
     {
      "fa": "int همیشه",
      "en": "always int",
      "ar": "int دائماً"
     },
     {
      "fa": "float به‌طور پیش‌فرض",
      "en": "float by default",
      "ar": "float افتراضياً"
     },
     {
      "fa": "رشته",
      "en": "string",
      "ar": "سلسلة"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "برای هم‌رسانی با Excel کدام بهتر است؟",
     "en": "Which is better for sharing with Excel?",
     "ar": "أيهما أفضل للمشاركة مع Excel؟"
    },
    "options": [
     {
      "fa": "npy دودویی",
      "en": "binary npy",
      "ar": "npy الثنائية"
     },
     {
      "fa": "savetxt متنی",
      "en": "text via savetxt",
      "ar": "نص عبر savetxt"
     },
     {
      "fa": "print در کنسول",
      "en": "print to console",
      "ar": "الطباعة في المِفصلة"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "np.load('/tmp/nums.npy')[0] = 9  # بعد از .npy مرتب",
    "why": {
     "fa": "این خطا از فایل نیست؛ اگر فایل وجود ندارد FileNotFoundError می‌بینی — همیشه اول save کن بعد load.",
     "en": "That error is not from the file; if the file does not exist you see FileNotFoundError — always save first, then load.",
     "ar": "هذا الخطأ ليس من الملف؛ إذا لم يوجد الملف ترى FileNotFoundError — احفظ أولاً ثم اقرأ."
    }
   }
  ]
 },
 {
  "id": "numpy-27-linalg",
  "library": "numpy",
  "level": "advanced",
  "order": 5,
  "minutes": 15,
  "tags": [
   "linalg",
   "solve",
   "norm",
   "advanced"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://numpy.org/doc/stable/reference/routines.linalg.html",
  "title": {
   "fa": "جبر خطی: حل دستگاه معادلات",
   "en": "Linear Algebra: Solving Equation Systems",
   "ar": "الجبر الخطي: حل أنظمة المعادلات"
  },
  "goal": {
   "fa": "در پایان این درس دستگاه دو معادلهٔ دو مجهولی را با np.linalg.solve حل می‌کنی، طول بردار را با norm می‌گیری و معنی بردار مجهول در معادلهٔ ماتریسی Ax=b را می‌فهمی.",
   "en": "By the end of this lesson you solve a 2x2 equation system with np.linalg.solve, get a vector's length with norm and understand the unknown vector in the matrix equation Ax=b.",
   "ar": "بنهاية هذا الدرس تحل نظام معادلتين بمجهولين بـ np.linalg.solve، وتحصل على طول المتجه بـ norm، وتفهم المتجه المجهول في معادلة المصفوفة Ax=b."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "دستگاه «2x + y = 3 و x + 3y = 5» را می‌توان به شکل ماتریسی نوشت: A·x = b. به‌جای حل دستی با حذف، np.linalg.solve(A, b) در یک خط جواب می‌دهد. این تابع از تجزیهٔ LU استفاده می‌کند و برای دستگاه‌های هزار مجهولی هم آنی جواب می‌دهد.",
     "en": "The system '2x + y = 3 and x + 3y = 5' can be written in matrix form: A·x = b. Instead of solving by hand with elimination, np.linalg.solve(A, b) answers in one line. It uses LU decomposition and answers instantly even for systems with thousands of unknowns.",
     "ar": "يمكن كتابة النظام «2x + y = 3 و x + 3y = 5» بصورة مصفوفية: A·x = b. وبدلاً من الحل اليدوي بالحذف، تعطي np.linalg.solve(A, b) الجواب في سطر واحد. تستخدم تجزئة LU وتجيب فوراً حتى للأنظمة بآلاف المجهولات."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "طول (نُرم) بردار [3, 4] با قضیهٔ فیثاغورس ۵ است؛ در NumPy: np.linalg.norm(v). برای «فاصلهٔ دو نقطه»، «اندازهٔ خطا» و «تطبیع مدل» هر روز استفاده می‌شود. det هم مقیاس تغییر حجم ماتریس است؛ det صفر یعنی دستگاه جواب یکتا ندارد.",
     "en": "The length (norm) of [3, 4] is 5 by Pythagoras; in NumPy: np.linalg.norm(v). It is used daily for 'distance between two points', 'error size' and 'model fitting'. det measures a matrix's scaling; det = 0 means the system has no unique solution.",
     "ar": "طول (النُرم) المتجه [3, 4] هو 5 بقسم فيثاغورس؛ في NumPy: np.linalg.norm(v). تُستخدم يومياً لـ«المسافة بين نقطتين» و«حجم الخطأ» و«ملاءمة النموذج». و det يقيس تحجيم المصفوفة؛ det = 0 يعني أن النظام لا حل وحيد له."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nfrom numpy.linalg import solve, norm\nA = np.array([[2., 1.], [1., 3.]])\nb = np.array([3., 5.])\nprint(np.round(solve(A, b), 2))\nv = np.array([3., 4.])\nprint(norm(v))\nprint(np.round(np.linalg.det(A), 2))",
    "out": "[0.8 1.4]\n5.0\n5.0"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: m @ v ضرب ماتریس در بردار است — از عملگر @ استفاده کن نه *. علامت ستاره در NumPy ضرب خانه‌به‌خانه است و در جبر خطی جواب متفاوت می‌دهد.",
     "en": "Tip: m @ v is matrix-times-vector — use the @ operator, not *. The star in NumPy is slot-wise multiplication and gives a different answer in linear algebra.",
     "ar": "نصيحة: m @ v هي ضرب مصفوفة في متجه — استخدم العامل @ لا *. النجمة في NumPy هي الضرب خانة بخانة وتعطي نتيجة مختلفة في الجبر الخطي."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nA = np.array([[2., 1.], [1., 3.]])\nx = np.array([0.8, 1.4])\nprint(np.round(A @ x, 2))\nprint(np.round(A * x, 2))",
    "out": "[3. 5.]\n[[1.6 1.4]\n [0.8 4.2]]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "دستگاه «x + y = 10 و 2x - y = 2» را با np.linalg.solve حل کن و نتیجه را با round(2) چاپ کن.",
    "en": "Solve the system 'x + y = 10 and 2x - y = 2' with np.linalg.solve and print the result rounded to 2 decimals.",
    "ar": "حل النظام «x + y = 10 و 2x - y = 2» بـ np.linalg.solve واطبع النتيجة مقربة إلى منزلتين."
   },
   "starter": "import numpy as np\nfrom numpy.linalg import solve\nA = np.array([[1., 1.], [2., -1.]])\nb = np.array([10., 2.])\n# solve and print rounded\n",
   "hint": {
    "fa": "print(np.round(solve(A, b), 2)) — جواب باید [4, 6] باشد.",
    "en": "print(np.round(solve(A, b), 2)) — the answer should be [4, 6].",
    "ar": "print(np.round(solve(A, b), 2)) — الجواب [4, 6]."
   },
   "solution": "import numpy as np\nfrom numpy.linalg import solve\nA = np.array([[1., 1.], [2., -1.]])\nb = np.array([10., 2.])\nprint(np.round(solve(A, b), 2))",
   "expected": "[4. 6.]"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام عملگر ضرب ماتریسی است؟",
     "en": "Which operator is matrix multiplication?",
     "ar": "أي عامل يمثل الضرب المصفوفي؟"
    },
    "options": [
     {
      "fa": "*",
      "en": "*",
      "ar": "*"
     },
     {
      "fa": "@",
      "en": "@",
      "ar": "@"
     },
     {
      "fa": "&",
      "en": "&",
      "ar": "&"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "norm([3, 4]) چند است؟",
     "en": "What is norm([3, 4])?",
     "ar": "كم تساوي norm([3, 4])؟"
    },
    "options": [
     {
      "fa": "5",
      "en": "5",
      "ar": "5"
     },
     {
      "fa": "7",
      "en": "7",
      "ar": "7"
     },
     {
      "fa": "12",
      "en": "12",
      "ar": "12"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "det صفر یعنی چه؟",
     "en": "What does det = 0 mean?",
     "ar": "ماذا يعني det = 0؟"
    },
    "options": [
     {
      "fa": "ماتریس بزرگ است",
      "en": "the matrix is big",
      "ar": "المصفوفة كبيرة"
     },
     {
      "fa": "جواب یکتا وجود ندارد",
      "en": "no unique solution exists",
      "ar": "لا يوجد حل وحيد"
     },
     {
      "fa": "ماتریس متقارن است",
      "en": "the matrix is symmetric",
      "ar": "المصفوفة متناظرة"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "A * b  # برای Ax=b",
    "why": {
     "fa": "ستاره خانه‌به‌خانه ضرب می‌کند و معنی ماتریسی ندارد؛ برای Ax=b باید A @ x را حساب کنی.",
     "en": "The star multiplies slot-wise and has no matrix meaning; for Ax=b you must compute A @ x.",
     "ar": "النجمة تضرب خانة بخانة وليس لها معنى مصفوفي؛ لحساب Ax=b استخدم A @ x."
    }
   },
   {
    "bad": "solve(A, b) با A عدد صحیح int",
    "why": {
     "fa": "بعض توابع linalg با dtype صحیح سر و صدای نوع می‌دهند؛ ماتریس را با اعشار بساز: np.array([[2., 1.], ...]).",
     "en": "Some linalg functions complain about integer dtypes; build the matrix with floats: np.array([[2., 1.], ...]).",
     "ar": "بعض دوال linalg تشكو أنواع الأعداد الصحيحة؛ ابنِ المصفوفة بعشريات: np.array([[2., 1.], ...])."
    }
   }
  ]
 },
 {
  "id": "numpy-28-einsum",
  "library": "numpy",
  "level": "advanced",
  "order": 6,
  "minutes": 15,
  "tags": [
   "einsum",
   "trace",
   "advanced"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://numpy.org/doc/stable/reference/generated/numpy.einsum.html",
  "title": {
   "fa": "einsum: زبان کوتاه محاسبات",
   "en": "einsum: A Compact Language for Computation",
   "ar": "einsum: لغة موجزة للحساب"
  },
  "goal": {
   "fa": "در پایان این درس سه الگوی پرکاربرد einsum را می‌شناسی: ضرب ماتریسی، ضرب ماتریس در بردار و trace؛ و منطق «اندیس‌های تکراری یعنی جمع» را می‌فهمی.",
   "en": "By the end of this lesson you know three heavily used einsum patterns: matrix multiplication, matrix-times-vector and trace; and understand the 'repeated index means sum' logic.",
   "ar": "بنهاية هذا الدرس تعرف ثلاثة أنماط شائعة لـ einsum: الضرب المصفوفي، ضرب المصفوفة في متجه، والأثر trace؛ وتفهم منطق «الفهرس المتكرر يعني الجمع»."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "einsum یک زبان کوچک برای نوشتن محاسبات چندخطی در یک رشته است: 'ik,kj->ij' یعنی «ماتریس A با اندیس ik، ماتریس B با kj، نتیجه ij». اندیس k که دو بار آمده و در خروجی نیست، رویش جمع می‌خورد. همین یک قاعده، ده‌ها تابع را پوشش می‌دهد.",
     "en": "einsum is a small language for writing multi-line computations in one string: 'ik,kj->ij' means 'matrix A with index ik, matrix B with kj, result ij'. The index k that appears twice and is absent from the output gets summed over. This one rule covers dozens of functions.",
     "ar": "einsum لغة صغيرة لكتابة حسابات متعددة الأسطر في سلسلة واحدة: 'ik,kj->ij' تعني «المصفوفة A بفهرس ik، والمصفوفة B بفهرس kj، والنتيجة ij». الفهرس k الذي يظهر مرتين ويغيب عن الناتج يجري عليه الجمع. هذه القاعدة الواحدة تغطي عشرات الدوال."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "سه مثال طلایی: A @ B با 'ik,kj->ij'، ضرب هر سطر A در بردار j با 'ij,j->i' (همان هر سطر ضرب در بردار) و trace با 'ii->' (اندیس i دو بار روی قطر، خروجی یک عدد). برای زنجیرهٔ محاسبات پیچیده، einsum خواناترین و سریع‌ترین انتخاب است.",
     "en": "Three golden examples: A @ B as 'ik,kj->ij', each row of A times vector j as 'ij,j->i' (row-times-vector), and trace as 'ii->' (index i twice on the diagonal, output one number). For chains of complex computation einsum is the most readable and fastest choice.",
     "ar": "ثلاثة أمثلة ذهبية: A @ B بصيغة 'ik,kj->ij'، وضرب كل صف من A في متجه j بصيغة 'ij,j->i'، والأثر بصيغة 'ii->' (الفهرس i مرتين على القطر، والناتج رقم واحد). لسلاسل الحساب المعقدة فإن einsum هي الخيار الأكثر وضوحاً وسرعة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nA = np.array([[1., 2.], [3., 4.]])\nB = np.array([[5., 6.], [7., 8.]])\nprint(np.round(A @ B, 1))\nprint(np.round(np.einsum('ij,j->i', A, np.array([1., 1.])), 1))\nprint(np.round(np.trace(A), 1))",
    "out": "[[19. 22.]\n [43. 50.]]\n[3. 7.]\n5.0"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: نسخهٔ بهینه با optimize=True برای زنجیره‌های طولانی خودش بهترین ترتیب ضرب را پیدا می‌کند؛ برای دو ماتریس تفاوتی حس نمی‌کنی ولی در شبکه‌های عصبی فرق زمین تا آسمان است.",
     "en": "Tip: the optimized version with optimize=True finds the best multiplication order for long chains by itself; for two matrices you feel no difference but in neural networks it is night and day.",
     "ar": "نصيحة: النسخة المحسّنة بـ optimize=True تجد أفضل ترتيب ضرب للسلاسل الطويلة بنفسها؛ لمصفوفتين لن تشعر بالفرق لكن في الشبكات العصبية الفرق هائل."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nA = np.array([[1., 2., 3.], [4., 5., 6.]])\nprint(np.round(np.einsum('ij->i', A), 1))\nprint(np.round(np.einsum('ij->', A), 1))\nprint(np.round(np.einsum('ij->ji', A), 1))",
    "out": "[ 6. 15.]\n21.0\n[[1. 4.]\n [2. 5.]\n [3. 6.]]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با einsum مجموع هر سطر جدول g = np.array([[1, 2], [3, 4]]) را حساب کن و بعد مجموع کل را با الگوی 'ij->' بگیر؛ هر دو را چاپ کن.",
    "en": "With einsum compute each row's sum of g = np.array([[1, 2], [3, 4]]) and then the grand total with pattern 'ij->'; print both.",
    "ar": "بـ einsum احسب مجموع كل صف من g = np.array([[1, 2], [3, 4]]) ثم المجموع الكلي بالنمط 'ij->'؛ اطبع كليهما."
   },
   "starter": "import numpy as np\ng = np.array([[1, 2], [3, 4]])\n# 1) row sums with einsum\n# 2) grand total with 'ij->'\n",
   "hint": {
    "fa": "الگوهای 'ij->i' برای هر سطر و 'ij->' برای کل؛ هر دو را print کن.",
    "en": "Patterns 'ij->i' for per-row and 'ij->' for the total; print both.",
    "ar": "النمطان 'ij->i' لكل صف و 'ij->' للمجموع؛ اطبع كليهما."
   },
   "solution": "import numpy as np\ng = np.array([[1, 2], [3, 4]])\nprint(np.einsum('ij->i', g))\nprint(np.einsum('ij->', g))",
   "expected": "[3 7]\n10"
  },
  "quiz": [
   {
    "q": {
     "fa": "در einsum، اندیس تکراری که در خروجی نیست چه می‌شود؟",
     "en": "In einsum, what happens to a repeated index missing from the output?",
     "ar": "في einsum، ماذا يحدث للفهرس المتكرر الغائب عن الناتج؟"
    },
    "options": [
     {
      "fa": "رویش جمع می‌خورد",
      "en": "it is summed over",
      "ar": "يجري عليه الجمع"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "it raises an error",
      "ar": "ترفع خطأ"
     },
     {
      "fa": "خودکار حذف می‌شود",
      "en": "it is auto-deleted",
      "ar": "يُحذف تلقائياً"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "الگوی trace کدام است؟",
     "en": "Which pattern is the trace?",
     "ar": "أي نمط يمثل الأثر؟"
    },
    "options": [
     {
      "fa": "'ii->'",
      "en": "'ii->'",
      "ar": "'ii->'"
     },
     {
      "fa": "'ij->i'",
      "en": "'ij->i'",
      "ar": "'ij->i'"
     },
     {
      "fa": "'ij,jk->ik'",
      "en": "'ij,jk->ik'",
      "ar": "'ij,jk->ik'"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "'ij->ji' چه می‌سازد؟",
     "en": "What does 'ij->ji' build?",
     "ar": "ماذا يبني 'ij->ji'؟"
    },
    "options": [
     {
      "fa": "ترانهاده",
      "en": "the transpose",
      "ar": "المُنقَلة"
     },
     {
      "fa": "مجموع کل",
      "en": "the grand total",
      "ar": "المجموع الكلي"
     },
     {
      "fa": "قرینهٔ ماتریس",
      "en": "the matrix inverse",
      "ar": "معكوس المصفوفة"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "np.einsum('ij->i', A) با A سه‌بعدی",
    "why": {
     "fa": "تعداد اندیس الگو باید با تعداد محورهای آرایه برابر باشد؛ برای سه‌بعدی باید سه اندیس بنویسی وگرنه ValueError می‌گیری.",
     "en": "The pattern's index count must match the array's axes; for 3-D you must write three indexes or you get ValueError.",
     "ar": "عدد فهارس النمط يجب أن يطابق عدد محاور المصفوفة؛ للأبعاد الثلاثة اكتب ثلاثة فهارس وإلا حصلت على ValueError."
    }
   }
  ]
 },
 {
  "id": "numpy-29-project-grades",
  "library": "numpy",
  "level": "advanced",
  "order": 7,
  "minutes": 20,
  "tags": [
   "project",
   "grades",
   "capstone"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://numpy.org/doc/stable/user/quickstart.html",
  "title": {
   "fa": "پروژه: کارنامه با NumPy",
   "en": "Project: Report Cards with NumPy",
   "ar": "مشروع: كشوف الدرجات بـ NumPy"
  },
  "goal": {
   "fa": "در پایان این پروژه کارنامهٔ دو دانش‌آموز را کامل پردازش می‌کنی: میانگین هر نفر، بیشینهٔ هر درس، معدل کل و یک نمره‌دهی منصفانه با axis و keepdims — همه در چند خط بدون حلقه.",
   "en": "By the end of this project you fully process a two-student report card: each person's mean, each subject's max, the grand average and a fair curving with axis and keepdims — all in a few lines without any loop.",
   "ar": "بنهاية هذا المشروع تعالج كشف درجات طالبين بالكامل: متوسط كل شخص، أقصى كل مادة، المعدل العام ومنحنى عادل بـ axis و keepdims — في أسطر قليلة دون أي حلقة."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "کارنامه یک جدول است: سطرها دانش‌آموزها و ستون‌ها درس‌ها. حالا همهٔ سؤال‌های محیط کار را بپرس: میانگین هر کس؟ (axis=1)، سخت‌ترین درس کدام است؟ (میانگین هر ستون، axis=0)، معدل کل؟ (بدون axis). می‌بینی که یک درس axis، کل گزارش را می‌سازد.",
     "en": "A report card is a table: rows are students and columns are subjects. Now ask all the work questions: each person's mean? (axis=1), which subject is hardest? (per-column mean, axis=0), the grand average? (no axis). You see that one lesson about axis builds the whole report.",
     "ar": "كشف الدرجات جدول: الصفوف طلاب والأعمدة مواد. اسأل الآن كل أسئلة العمل: متوسط كل شخص؟ (axis=1)، أي مادة أصعب؟ (متوسط كل عمود، axis=0)، المعدل العام؟ (بدون axis). ترى أن درساً واحداً عن axis يبني التقرير كاملاً."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "چالش آخر: هر دانش‌آموز را به میانگین کلاسی ۱۶ رساندن! برای هر نفر «فاصله تا ۱۶» را حساب کن و از همهٔ نمره‌های همان سطر کم کن — اینجا keepdims=True لازم است تا شکل ستونی حفظ شود و broadcast درست کار کند. این الگوی «نرمال‌سازی» پایهٔ یادگیری ماشین است.",
     "en": "Final challenge: bring every student to a class average of 16! For each person compute the 'distance to 16' and subtract it from all scores of that row — here keepdims=True is required so the column shape survives and broadcasting works right. This 'normalization' pattern is the backbone of machine learning.",
     "ar": "التحدي الأخير: أوصل كل طالب إلى متوسط 16! احسب لكل شخص «المسافة إلى 16» واطرحها من كل درجات صفه — هنا تلزم keepdims=True ليبقى شكل العمود ويعمل broadcast بشكل صحيح. هذا نمط «التطبيع» وهو أساس تعلم الآلة."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nscores = np.array([[18, 15, 20], [12, 16, 14]])\nprint(scores.mean(axis=1).round(2))\nprint(scores.max(axis=0))\ntotal = scores.sum()\nprint(total, total / scores.size)",
    "out": "[17.67 14.  ]\n[18 16 20]\n95 15.833333333333334"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: هر ستون یک درس است؛ در گزارش واقعی اسم درس‌ها را در یک لیست جدا نگه می‌دار و بعد از مرتب‌سازی با argsort، اسم‌ها را هم با همان ترتیب می‌خوانی.",
     "en": "Tip: each column is one subject; in a real report keep subject names in a separate list and after sorting with argsort read the names in the same order.",
     "ar": "نصيحة: كل عمود مادة؛ في تقرير حقيقي احفظ أسماء المواد في قائمة منفصلة وبعد الترتيب بـ argsort اقرأ الأسماء بنفس الترتيب."
    }
   },
   {
    "t": "code",
    "code": "import numpy as np\nscores = np.array([[18, 15, 20], [12, 16, 14]])\navg = scores.mean(axis=1, keepdims=True)\ncurved = scores - (avg - 16)\nprint(np.round(curved, 1))",
    "out": "[[16.3 13.3 18.3]\n [14.  18.  16. ]]"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای کارنامهٔ [[17, 13], [19, 15], [10, 20]] (سه نفر، دو درس) چاپ کن: میانگین هر نفر، میانگین هر درس و نفر اول با argsort.",
    "en": "For the card [[17, 13], [19, 15], [10, 20]] (three students, two subjects) print: each person's mean, each subject's mean and the top student via argsort.",
    "ar": "لكشف [[17, 13], [19, 15], [10, 20]] (ثلاثة طلاب، مادتان) اطبع: متوسط كل شخص، متوسط كل مادة، والأفضل بـ argsort."
   },
   "starter": "import numpy as np\nscores = np.array([[17, 13], [19, 15], [10, 20]])\n# 1) mean per student (axis=1)\n# 2) mean per subject (axis=0)\n# 3) index of top student with argsort (descending)\n",
   "hint": {
    "fa": "print(scores.mean(axis=1).round(2))، بعد axis=0، آخرش np.argsort(scores.mean(axis=1))[::-1] و اولین عضو.",
    "en": "print(scores.mean(axis=1).round(2)), then axis=0, finally np.argsort(scores.mean(axis=1))[::-1] and its first member.",
    "ar": "print(scores.mean(axis=1).round(2))، ثم axis=0، أخيراً np.argsort(scores.mean(axis=1))[::-1] وأول عنصر."
   },
   "solution": "import numpy as np\nscores = np.array([[17, 13], [19, 15], [10, 20]])\nprint(scores.mean(axis=1).round(2))\nprint(scores.mean(axis=0).round(2))\norder = np.argsort(scores.mean(axis=1))[::-1]\nprint(order[0])",
   "expected": "[15. 17. 15.]\n[15.33 16.  ]\n1"
  },
  "quiz": [
   {
    "q": {
     "fa": "میانگین هر دانش‌آموز کدام axis است؟",
     "en": "Which axis gives each student's mean?",
     "ar": "أي محور يعطي متوسط كل طالب؟"
    },
    "options": [
     {
      "fa": "axis=1 (هر سطر)",
      "en": "axis=1 (each row)",
      "ar": "axis=1 (كل صف)"
     },
     {
      "fa": "axis=0",
      "en": "axis=0",
      "ar": "axis=0"
     },
     {
      "fa": "بدون axis",
      "en": "no axis",
      "ar": "بدون محور"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "keepdims=True در پروژه برای چه بود؟",
     "en": "Why did the project need keepdims=True?",
     "ar": "لماذا احتاج المشروع keepdims=True؟"
    },
    "options": [
     {
      "fa": "تا شکل ستونی برای broadcast حفظ شود",
      "en": "so the column shape survives for broadcasting",
      "ar": "ليبقى شكل العمود ليعمل broadcast"
     },
     {
      "fa": "تا سریع‌تر شود",
      "en": "to make it faster",
      "ar": "لجعله أسرع"
     },
     {
      "fa": "تا خروجی گرد شود",
      "en": "to round the output",
      "ar": "لتقريب الناتج"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "نفر اول کلاس با کدام ترکیب پیدا می‌شود؟",
     "en": "How do you find the top student?",
     "ar": "كيف تجد الأفضل في الصف؟"
    },
    "options": [
     {
      "fa": "np.argsort(means)[::-1][0]",
      "en": "np.argsort(means)[::-1][0]",
      "ar": "np.argsort(means)[::-1][0]"
     },
     {
      "fa": "np.max(means)",
      "en": "np.max(means)",
      "ar": "np.max(means)"
     },
     {
      "fa": "means.sum()",
      "en": "means.sum()",
      "ar": "means.sum()"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "curved = scores - (avg - 16)  # بدون keepdims",
    "why": {
     "fa": "بدون keepdims شکل (2,) به جای (2, 1) می‌آید و broadcast سطرها را به‌هم می‌ریزد؛ پیام «operands could not be broadcast» می‌بینی.",
     "en": "Without keepdims the shape is (2,) instead of (2, 1) and broadcasting scrambles the rows; you see 'operands could not be broadcast'.",
     "ar": "بدون keepdims يكون الشكل (2,) بدلاً من (2, 1) فيبعثر broadcast الصفوف؛ ترى «operands could not be broadcast»."
    }
   }
  ]
 }
]
