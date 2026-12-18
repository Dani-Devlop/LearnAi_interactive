export const CHALLENGES = [
 {
  "id": "challenge-sum-squares",
  "title": {
   "fa": "مجموع مربعات اعداد ۱ تا ۱۰",
   "en": "Sum of Squares from 1 to 10",
   "ar": "مجموع مربعات الأعداد من 1 إلى 10"
  },
  "desc": {
   "fa": "با یک حلقه ساده، مربع هر عدد از یک تا ده را حساب کن، همه را با هم جمع کن و حاصل را چاپ کن.",
   "en": "Use a simple loop to square every number from 1 to 10, add them all together and print the total.",
   "ar": "استخدم حلقة بسيطة لتربيع كل عدد من 1 إلى 10 ثم اجمع النتائج واطبع المجموع."
  },
  "starter": "total = 0\n# مربع هر عدد از ۱ تا ۱۰ را با حلقه به total اضافه کن\nfor i in range(1, 11):",
  "solution": "total = 0\nfor i in range(1, 11):\n    total = total + i * i\nprint(total)",
  "expected": "385"
 },
 {
  "id": "challenge-array-mean",
  "title": {
   "fa": "میانگین یک آرایه با numpy",
   "en": "Array Mean with numpy",
   "ar": "متوسط مصفوفة بـ numpy"
  },
  "desc": {
   "fa": "آرایه‌ای با اعداد ۳ و ۷ و ۱ و ۹ و ۴ بساز و میانگین آن را با numpy حساب کن و نتیجه را تا دو رقم اعشار گرد کن.",
   "en": "Create an array with the numbers 3, 7, 1, 9 and 4, compute its mean with numpy and round the result to two decimals.",
   "ar": "أنشئ مصفوفة بالأعداد 3 و7 و1 و9 و4 ثم احسب متوسطها بـ numpy وقرّب النتيجة إلى منزلتين عشريتين."
  },
  "starter": "import numpy as np\na = np.array([3, 7, 1, 9, 4])\n# میانگین را بگیر و با round تا دو رقم اعشار گردش کن",
  "solution": "import numpy as np\na = np.array([3, 7, 1, 9, 4])\nm = round(float(a.mean()), 2)\nprint(m)",
  "expected": "4.8"
 },
 {
  "id": "challenge-max-min",
  "title": {
   "fa": "بزرگ‌ترین و کوچک‌ترین عدد",
   "en": "Largest and Smallest Number",
   "ar": "أكبر وأصغر عدد"
  },
  "desc": {
   "fa": "یک لیست عدد داشته باش و با توابع آماده پایتون بزرگ‌ترین و کوچک‌ترین عضو آن را پیدا کن و هر دو را چاپ کن.",
   "en": "Take a list of numbers and use the built-in functions of Python to find its largest and smallest members, then print both.",
   "ar": "لديك قائمة أعداد، استخدم دوال بايثون الجاهزة لإيجاد أكبر عنصر وأصغر عنصر ثم اطبعهما."
  },
  "starter": "numbers = [12, 5, 8, 21, 3, 17]\n# با توابع max و min بزرگ‌ترین و کوچک‌ترین را پیدا کن",
  "solution": "numbers = [12, 5, 8, 21, 3, 17]\nbiggest = max(numbers)\nsmallest = min(numbers)\nprint(\"max:\", biggest, \"min:\", smallest)",
  "expected": "max: 21 min: 3"
 },
 {
  "id": "challenge-count-vowels",
  "title": {
   "fa": "شمارش حروف صدادار",
   "en": "Counting Vowels",
   "ar": "عدّ الحروف الصائتة"
  },
  "desc": {
   "fa": "برنامه‌ای بنویس که در یک رشته انگلیسی، حروف صدادار یعنی a و e و i و o و u را بشمارد و تعدادشان را چاپ کند.",
   "en": "Write a program that counts the English vowels a, e, i, o and u inside a string and prints their total.",
   "ar": "اكتب برنامجا يعدّ الحروف الصائتة a و e و i و o و u في نص إنجليزي ويطبع عددها."
  },
  "starter": "text = \"python is fun\"\ncount = 0\n# روی حروف رشته بگرد و صدادارها را بشمار",
  "solution": "text = \"python is fun\"\ncount = 0\nfor ch in text:\n    if ch in \"aeiou\":\n        count = count + 1\nprint(count)",
  "expected": "3"
 },
 {
  "id": "challenge-fibonacci",
  "title": {
   "fa": "ده عدد اول فیبوناچی",
   "en": "First Ten Fibonacci Numbers",
   "ar": "أول عشرة أعداد فيبوناتشي"
  },
  "desc": {
   "fa": "دو عدد شروع‌کننده را کنار هم نگه دار و در یک حلقه، ده عدد اول دنباله فیبوناچی را یکی پس از دیگری چاپ کن.",
   "en": "Keep two starting numbers side by side and print the first ten numbers of the Fibonacci sequence one after another in a loop.",
   "ar": "احتفظ بعددي البداية واطبع في حلقة أول عشرة أعداد من متتالية فيبوناتشي واحدا تلو الآخر."
  },
  "starter": "a, b = 0, 1\n# در هر مرحله a را ذخیره کن و بعد دو عدد را یک قدم جلو ببر\nfor i in range(10):",
  "solution": "a, b = 0, 1\nresult = []\nfor i in range(10):\n    result.append(str(a))\n    a, b = b, a + b\nprint(\" \".join(result))",
  "expected": "0 1 1 2 3 5 8 13 21 34"
 },
 {
  "id": "challenge-reshape-3x4",
  "title": {
   "fa": "تبدیل آرایه ۱۲ عنصری به ماتریس ۳ در ۴",
   "en": "Reshape a 12-Element Array to 3 by 4",
   "ar": "إعادة تشكيل مصفوفة من 12 عنصرا إلى 3 في 4"
  },
  "desc": {
   "fa": "آرایه‌ای با دوازده عنصر بساز و با reshape آن را به ماتریسی سه در چهار تبدیل کن و ماتریس را چاپ کن.",
   "en": "Build an array of twelve elements, use reshape to turn it into a 3 by 4 matrix and print the matrix.",
   "ar": "أنشئ مصفوفة من اثني عشر عنصرا ثم حوّلها بـ reshape إلى مصفوفة 3 في 4 واطبعها."
  },
  "starter": "import numpy as np\na = np.arange(12)\n# آرایه را با reshape به شکل ۳ در ۴ دربیاور",
  "solution": "import numpy as np\na = np.arange(12)\nm = a.reshape(3, 4)\nprint(m)",
  "expected": "[[ 0  1  2  3]\n [ 4  5  6  7]\n [ 8  9 10 11]]"
 },
 {
  "id": "challenge-sales-mean",
  "title": {
   "fa": "میانگین فروش با pandas",
   "en": "Sales Mean with pandas",
   "ar": "متوسط المبيعات مع pandas"
  },
  "desc": {
   "fa": "داده فروش پنج روز را با StringIO از یک متن csv بخوان، سپس با pandas میانگین ستون sales را حساب کن و گرد شده چاپ کن.",
   "en": "Read five days of sales from a csv text through StringIO, then use pandas to compute the mean of the sales column and print it rounded.",
   "ar": "اقرأ مبيعات خمسة أيام من نص csv عبر StringIO ثم احسب متوسط عمود sales بـ pandas واطبعه مقربا."
  },
  "starter": "import pandas as pd\nfrom io import StringIO\n# با read_csv داده را بخوان و بعد میانگین ستون sales را حساب کن",
  "solution": "import pandas as pd\nfrom io import StringIO\ncsv = StringIO(\"day,sales\\nMon,120\\nTue,150\\nWed,90\\nThu,200\\nFri,170\")\ndf = pd.read_csv(csv)\nm = round(float(df[\"sales\"].mean()), 2)\nprint(m)",
  "expected": "146.0"
 },
 {
  "id": "challenge-reverse",
  "title": {
   "fa": "برعکس کردن یک رشته",
   "en": "Reversing a String",
   "ar": "قلب نص"
  },
  "desc": {
   "fa": "یک رشته مثل python انتخاب کن و با برش پایتون ترتیب حروفش را برعکس کن و نتیجه را چاپ کن.",
   "en": "Pick a string like python, use Python slicing to flip the order of its letters and print the result.",
   "ar": "اختر نصا مثل python ثم اعكس ترتيب حروفه بالتقطيع واطبع النتيجة."
  },
  "starter": "text = \"python\"\n# با برش رشته، حروف را از آخر به اول بچین",
  "solution": "text = \"python\"\nrev = text[::-1]\nprint(rev)",
  "expected": "nohtyp"
 },
 {
  "id": "challenge-primes",
  "title": {
   "fa": "اعداد اول تا ۲۰",
   "en": "Primes up to 20",
   "ar": "الأعداد الأولية حتى 20"
  },
  "desc": {
   "fa": "عددی که فقط بر یک و خودش بخش‌پذیر است اول است؛ با دو حلقه تو در تو همه اعداد اول تا بیست را پیدا کن و به شکل لیست چاپ کن.",
   "en": "A number divisible only by one and itself is prime; use two nested loops to find every prime up to 20 and print them as a list.",
   "ar": "العدد الذي لا يقبل القسمة إلا على الواحد ونفسه هو أولي؛ استخدم حلقتين متداخلتين لإيجاد كل الأعداد الأولية حتى 20 واطبعها قائمة."
  },
  "starter": "primes = []\n# برای هر عدد از ۲ تا ۲۰ بخش‌پذیری روی همه کوچک‌ترها را بررسی کن\nfor n in range(2, 21):",
  "solution": "primes = []\nfor n in range(2, 21):\n    is_prime = True\n    for d in range(2, n):\n        if n % d == 0:\n            is_prime = False\n    if is_prime:\n        primes.append(n)\nprint(primes)",
  "expected": "[2, 3, 5, 7, 11, 13, 17, 19]"
 },
 {
  "id": "challenge-word-count",
  "title": {
   "fa": "شمارش کلمات یک جمله",
   "en": "Counting Words in a Sentence",
   "ar": "عدّ كلمات جملة"
  },
  "desc": {
   "fa": "یک جمله انگلیسی را با split به کلمه‌هایش بشکن و تعداد کلمه‌ها را چاپ کن.",
   "en": "Break an English sentence into its words with split and print how many words it contains.",
   "ar": "قسّم جملة إنجليزية إلى كلماتها باستخدام split واطبع عدد الكلمات."
  },
  "starter": "sentence = \"learn ai with python\"\n# جمله را با split بشکن و تعداد کلمه‌ها را بشمار",
  "solution": "sentence = \"learn ai with python\"\nwords = sentence.split()\nprint(len(words))",
  "expected": "4"
 }
]
