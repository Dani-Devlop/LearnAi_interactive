export const LESSONS = [
 {
  "id": "python-01-variables",
  "library": "python",
  "level": "beginner",
  "order": 1,
  "minutes": 10,
  "tags": [
   "variables",
   "types"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "متغیرها و انواع داده",
   "en": "Variables and Data Types",
   "ar": "المتغيرات وأنواع البيانات"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی یک متغیر بسازی، نوع آن را با دستور type بفهمی و با یک f-string جمله‌ای دوست‌داشتنی چاپ کنی.",
   "en": "By the end of this lesson you will be able to create a variable, find its type with the type command, and print a friendly sentence with an f-string.",
   "ar": "بنهاية هذا الدرس ستتمكن من إنشاء متغير، ومعرفة نوعه بأمر type، وطباعة جملة لطيفة باستخدام f-string."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "به کیف دفترچه‌ات فکر کن که چند جعبهٔ کوچک با برچسب دارد: یک جعبه برای پاک‌کن، یکی برای گیره، یکی برای سیم هدفون. در پایتون، متغیر (Variable) همین جعبهٔ برچسب‌دار است؛ جایی برای نگه داشتن یک مقدار تا بعداً دوباره از آن استفاده کنیم. با علامت = مقدار را داخل جعبه می‌گذاریم و به این کار انتساب می‌گوییم.",
     "en": "Think of your pencil case with its little labelled boxes: one for the eraser, one for the clips, one for the headphone cable. In Python, a variable is exactly such a labelled box; a place to keep one value so we can use it again later. We put a value into the box with the = sign, and this is called assignment.",
     "ar": "فكر في مقلمتك وفيه صناديق صغيرة عليها ملصقات: صندوق للممحاة وصندوق للمشابك وصندوق لسلك السماعات. في بايثون المتغير هو بالضبط هذا الصندوق المُعنوَن؛ مكان لحفظ قيمة واحدة لكي نستخدمها لاحقًا. نضع القيمة في الصندوق بواسطة علامة = وتسمى هذه العملية الإسناد."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "هر مقدار یک نوع دارد: عدد کامل مثل 12 از نوع int، عدد اعشاری مثل 1.45 از نوع float، متن داخل گیومه از نوع str و جواب درست یا غلط از نوع bool. مثل چهار ظرف آشپزخانه که هر خوراکی سر ظرف خودش می‌رود. با دستور type می‌توانی بپرسی هر مقدار از کدام نوع است.",
     "en": "Every value has a type: a whole number like 12 is an int, a decimal like 1.45 is a float, text inside quotes is a str, and a True or False answer is a bool. Like four kitchen containers where every food goes to its own one. With the type command you can ask which type each value is.",
     "ar": "لكل قيمة نوع: العدد الصحيح مثل 12 من نوع int، والعدد العشري مثل 1.45 من نوع float، والنص بين علامتي التنصيص من نوع str، والإجابة صواب أو خطأ من نوع bool. مثل أربعة أوعية في المطبخ كل طعام يذهب إلى وعائه. وبالأمر type يمكنك أن تسأل عن نوع كل قيمة."
    }
   },
   {
    "t": "code",
    "code": "name = 'سارا'\nage = 12\nheight = 1.45\nis_student = True\n\nprint(name)\nprint(age)\nprint(height)\nprint(is_student)",
    "out": "سارا\n12\n1.45\nTrue"
   },
   {
    "t": "code",
    "code": "age = 12\nheight = 1.45\nname = 'سارا'\nis_student = True\n\nprint(type(age))\nprint(type(height))\nprint(type(name))\nprint(type(is_student))",
    "out": "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برای ترکیب متن و متغیر در یک جمله، قبل از گیومه حرف f بگذار و اسم متغیر را داخل آکولاد بنویس؛ به این ترفند می‌گویند f-string و پایتون مقدار را خودش سر جایش می‌گذارد.",
     "en": "Tip: to combine text and a variable in one sentence, put the letter f before the quotes and write the variable name inside curly braces; this trick is called an f-string and Python places the value in place by itself.",
     "ar": "نصيحة: للجمع بين النص والمتغير في جملة واحدة، ضع الحرف f قبل علامتي التنصيص واكتب اسم المتغير داخل الأقواس المعقوفة؛ تسمى هذه الحيلة f-string ويثبت بايثون القيمة في مكانها بنفسه."
    }
   },
   {
    "t": "code",
    "code": "name = 'علی'\ngrade = 19\nmessage = f'{name} نمره‌ات {grade} شد'\nprint(message)",
    "out": "علی نمره‌ات 19 شد"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "پول توجیبی‌ات 5000 تومان است و 1200 تومان خرج کرده‌ای. دو متغیر بساز و با یک f-string جمله‌ای چاپ کن که پول باقی‌مانده را نشان دهد.",
    "en": "Your pocket money is 5000 and you have spent 1200. Create two variables and print a sentence with an f-string that shows the money left.",
    "ar": "مصروف جيبك 5000 وأنفقت 1200. أنشئ متغيرين واطبع جملة باستخدام f-string تُظهر المبلغ المتبقي."
   },
   "hint": {
    "fa": "اول left را با تفریق حساب کن، بعد در جملهٔ f-string از {left} استفاده کن.",
    "en": "First compute left with subtraction, then use {left} inside the f-string sentence.",
    "ar": "أولًا احسب left بالطرح، ثم استخدم {left} داخل جملة f-string."
   },
   "starter": "pocket = 5000\nspent = 1200\n# متغیر left را حساب کن و با f-string چاپش کن",
   "solution": "pocket = 5000\nspent = 1200\nleft = pocket - spent\nprint(f'پول باقی‌مانده: {left} تومان')",
   "expected": "پول باقی‌مانده: 3800 تومان"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام خط یک متغیر درست می‌سازد؟",
     "en": "Which line creates a variable correctly?",
     "ar": "أي سطر ينشئ متغيرًا بشكل صحيح؟"
    },
    "options": [
     {
      "fa": "age = 12",
      "en": "age = 12",
      "ar": "age = 12"
     },
     {
      "fa": "12 = age",
      "en": "12 = age",
      "ar": "12 = age"
     },
     {
      "fa": "age == 12",
      "en": "age == 12",
      "ar": "age == 12"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "نوع مقدار 1.5 چیست؟",
     "en": "What is the type of the value 1.5?",
     "ar": "ما نوع القيمة 1.5؟"
    },
    "options": [
     {
      "fa": "str",
      "en": "str",
      "ar": "str"
     },
     {
      "fa": "float",
      "en": "float",
      "ar": "float"
     },
     {
      "fa": "int",
      "en": "int",
      "ar": "int"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در f-string، اسم متغیر را کجا می‌نویسیم؟",
     "en": "In an f-string, where do we write the variable name?",
     "ar": "في f-string أين نكتب اسم المتغير؟"
    },
    "options": [
     {
      "fa": "قبل از حرف f",
      "en": "before the letter f",
      "ar": "قبل الحرف f"
     },
     {
      "fa": "داخل گیومه بدون آکولاد",
      "en": "inside the quotes without braces",
      "ar": "داخل علامتي التنصيص بدون أقواس"
     },
     {
      "fa": "داخل آکولاد { }",
      "en": "inside curly braces { }",
      "ar": "داخل الأقواس المعقوفة { }"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "12 = age",
    "why": {
     "fa": "در انتساب، سمت چپ باید اسم متغیر باشد؛ عدد نمی‌تواند جعبه باشد، فقط محتواست. پایتون پیام SyntaxError می‌دهد.",
     "en": "In assignment the left side must be the variable name; a number cannot be a box, only content. Python gives a SyntaxError message.",
     "ar": "في الإسناد يجب أن يكون الجانب الأيسر اسم المتغير؛ العدد لا يمكن أن يكون صندوقًا بل محتوى. يعطي بايثون رسالة SyntaxError."
    }
   },
   {
    "bad": "name = علی",
    "why": {
     "fa": "متن باید داخل گیومه باشد؛ بدون گیومه پایتون دنبال متغیری به نام علی می‌گردد و NameError می‌دهد.",
     "en": "Text must be inside quotes; without quotes Python looks for a variable with that name and gives a NameError.",
     "ar": "يجب أن يكون النص بين علامتي التنصيص؛ بدونها يبحث بايثون عن متغير بهذا الاسم ويعطي NameError."
    }
   }
  ]
 },
 {
  "id": "python-02-operators",
  "library": "python",
  "level": "beginner",
  "order": 2,
  "minutes": 10,
  "tags": [
   "operators",
   "math"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "عملگرها",
   "en": "Operators",
   "ar": "المعاملات"
  },
  "goal": {
   "fa": "در پایان این درس چهار عمل اصلی، تقسیم کامل و باقیمانده، توان و مقایسهٔ اعداد را در پایتون به کار می‌ببری.",
   "en": "By the end of this lesson you will use the four basic operations, whole division and remainder, powers and number comparison in Python.",
   "ar": "بنهاية هذا الدرس ستستخدم العمليات الأربع الأساسية، والقسمة الصحيحة والباقي، والأس، ومقارنة الأعداد في بايثون."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "عملگر (Operator) یعنی علامتی که روی عدد یا متن عمل انجام می‌دهد؛ مثل + و - که از دبستان می‌شناسی. در پایتون ضرب با ستاره نوشته می‌شود و تقسیم با /. یک نکتهٔ مهم: تقسیم با / همیشه جواب اعشاری می‌دهد؛ اگر 10 را بر 2 تقسیم کنی، پایتون جواب را 2.0 نشان می‌دهد، نه 2.",
     "en": "An operator is a symbol that performs an action on numbers or text, like the plus and minus you know from primary school. In Python multiplication is written with a star and division with a slash. One important point: division with a slash always gives a decimal answer; if you divide 10 by 2, Python shows 2.0, not 2.",
     "ar": "المُعامِل هو رمز يقوم بعملية على عدد أو نص، مثل الجمع والطرح اللذين تعرفهما من الابتدائية. في بايثون تكتب الضرب بنجمة والقسمة بخط مائل. نقطة مهمة: القسمة بخط مائل تعطي دائمًا جوابًا عشريًا؛ إذا قسمت 10 على 2 سيعرض بايثون 2.0 وليس 2."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "یادت هست معلم 17 آبنبات را بین 5 دوست تقسیم می‌کرد؟ به هر کدام 3 تا می‌رسید و 2 تا بقیه می‌ماند. در پایتون این دو جواب را دو عملگر خواهر و برادر می‌دهند: // جواب کامل تقسیم است و % باقیمانده را می‌دهد. علامت توان هم دو ستاره کنار هم است؛ کد پایین را اجرا کن تا 2 به توان 10 را ببینی.",
     "en": "Remember the teacher sharing 17 candies among 5 friends? Each got 3 and 2 were left. In Python these two answers come from two sibling operators: // gives the whole part of the division and % gives the remainder. The power symbol is two stars side by side; run the code below to see 2 to the power of 10.",
     "ar": "تذكر عندما وزّع المعلم 17 قطعة حلوى على 5 أصدقاء؟ حصل كل واحد على 3 وبقيت قطعتان. في بايثون يأتي هذان الجوابان من معاملين شقيقين: // يعطي الجزء الصحيح من القسمة و % يعطي الباقي. ورمز الأس نجمتان متجاورتان؛ شغّل الكود أدناه لترى 2 مرفوعة للقوة 10."
    }
   },
   {
    "t": "code",
    "code": "print(7 + 3)\nprint(7 - 3)\nprint(7 * 3)\nprint(7 / 2)",
    "out": "10\n4\n21\n3.5"
   },
   {
    "t": "code",
    "code": "print(17 // 5)\nprint(17 % 5)\nprint(2 ** 10)",
    "out": "3\n2\n1024"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برای مقایسهٔ دو مقدار از دو مساوی پشت سر هم استفاده می‌کنیم؛ چون یک مساوی تنها یعنی بریز داخل جعبه. جواب هر مقایسه همیشه True یا False است.",
     "en": "Tip: to compare two values we use two equal signs in a row; a single equal sign means put into the box. The answer of any comparison is always True or False.",
     "ar": "نصيحة: للمقارنة بين قيمتين نستخدم علامتي يساوي متتاليتين؛ لأن علامة واحدة تعني ضع في الصندوق. ونتيجة أي مقارنة دائمًا True أو False."
    }
   },
   {
    "t": "code",
    "code": "print(10 > 3)\nprint(4 == 4)\nprint(4 != 4)\nprint(3 < 2)",
    "out": "True\nTrue\nFalse\nFalse"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "23 آبنبات داری و 4 دوست. با // حساب کن به هر دوست چند آبنبات می‌رسد و با % حساب کن چند تا برای خودت می‌ماند؛ هر دو جواب را جدا چاپ کن.",
    "en": "You have 23 candies and 4 friends. Use // to calculate how many candies each friend gets and % to calculate how many are left for you; print both answers on separate lines.",
    "ar": "لديك 23 قطعة حلوى و4 أصدقاء. استخدم // لحساب ما يحصل عليه كل صديق و % لحساب ما يبقى لك؛ واطبع الجوابين في سطرين منفصلين."
   },
   "hint": {
    "fa": "سهم هر دوست از // می‌آید و باقیمانده از %؛ دو خط print جدا بنویس.",
    "en": "Each friend's share comes from // and the remainder from %; write two separate print lines.",
    "ar": "حصة كل صديق تأتي من // والباقي من %؛ اكتب سطرَي print منفصلين."
   },
   "starter": "candies = 23\nfriends = 4\n# با // و % سهم هر نفر و باقی‌مانده را حساب و چاپ کن",
   "solution": "candies = 23\nfriends = 4\neach = candies // friends\nleft = candies % friends\nprint(each)\nprint(left)",
   "expected": "5\n3"
  },
  "quiz": [
   {
    "q": {
     "fa": "حاصل 17 // 5 چیست؟",
     "en": "What is the result of 17 // 5?",
     "ar": "ما نتيجة 17 // 5؟"
    },
    "options": [
     {
      "fa": "3.4",
      "en": "3.4",
      "ar": "3.4"
     },
     {
      "fa": "3",
      "en": "3",
      "ar": "3"
     },
     {
      "fa": "2",
      "en": "2",
      "ar": "2"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "برای گرفتن باقیماندهٔ تقسیم از کدام عملگر استفاده می‌کنیم؟",
     "en": "Which operator gives the remainder of a division?",
     "ar": "أي معامل يعطي باقي القسمة؟"
    },
    "options": [
     {
      "fa": "%",
      "en": "%",
      "ar": "%"
     },
     {
      "fa": "//",
      "en": "//",
      "ar": "//"
     },
     {
      "fa": "/",
      "en": "/",
      "ar": "/"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "علامت توان در پایتون کدام است؟",
     "en": "Which is the power symbol in Python?",
     "ar": "ما هو رمز الأس في بايثون؟"
    },
    "options": [
     {
      "fa": "یک ستاره",
      "en": "one star",
      "ar": "نجمة واحدة"
     },
     {
      "fa": "دو خط مورب",
      "en": "two slashes",
      "ar": "خطان مائلان"
     },
     {
      "fa": "دو ستاره کنار هم",
      "en": "two stars side by side",
      "ar": "نجمتان متجاورتان"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "tax = price % 20",
    "why": {
     "fa": "علامت % درصد نیست؛ باقیماندهٔ تقسیم است. برای محاسبهٔ درصد باید price را در 0.2 ضرب کنی.",
     "en": "The % sign is not percent; it is the remainder of division. To calculate a percent you must multiply price by 0.2.",
     "ar": "العلامة % ليست نسبة مئوية؛ هي باقي القسمة. ولحساب النسبة المئوية يجب ضرب price في 0.2."
    }
   },
   {
    "bad": "print(7 / 2)",
    "why": {
     "fa": "تقسیم با / همیشه جواب اعشاری می‌دهد؛ اینجا 3.5 چاپ می‌شود نه 3. اگر عدد کامل می‌خواهی از // استفاده کن.",
     "en": "Division with / always gives a decimal answer; here 3.5 is printed, not 3. If you want a whole number use //.",
     "ar": "القسمة بخط مائل تعطي دائمًا جوابًا عشريًا؛ هنا يُطبع 3.5 وليس 3. وإن أردت عددًا صحيحًا فاستخدم //."
    }
   }
  ]
 },
 {
  "id": "python-03-conditionals",
  "library": "python",
  "level": "beginner",
  "order": 3,
  "minutes": 12,
  "tags": [
   "conditionals",
   "logic"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "شرط‌ها و تصمیم‌گیری",
   "en": "Conditionals",
   "ar": "الجمل الشرطية"
  },
  "goal": {
   "fa": "در پایان این درس با if و elif و else به برنامه‌ات یاد می‌دهی که مثل خودت تصمیم بگیرد.",
   "en": "By the end of this lesson you will teach your program to make decisions like you, using if, elif and else.",
   "ar": "بنهاية هذا الدرس ستعلّم برنامجك أن يتخذ القرارات مثلك باستخدام if و elif و else."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "هر روز صبح قبل مدرسه یک تصمیم می‌گیری: اگر باران می‌بارد چتر برمی‌داری، وگرنه نه. برنامه‌ها هم دقیقاً همین‌طور فکر می‌کنند. شرط (Condition) یک سؤال با جواب True یا False است، مثل grade >= 17. اگر جواب درست باشد، پایتون دستورهای تورفتهٔ زیر if را اجرا می‌کند.",
     "en": "Every morning before school you make a decision: if it rains you take an umbrella, otherwise not. Programs think exactly the same way. A condition is a question with a True or False answer, like grade >= 17. If the answer is True, Python runs the indented lines under if.",
     "ar": "كل صباح قبل المدرسة تتخذ قرارًا: إذا أمطرت تأخذ مظلة، وإلا فلا. البرامج تفكر بنفس الطريقة تمامًا. الشرط سؤال إجابته True أو False، مثل grade >= 17. إذا كانت الإجابة صائبة ينفّذ بايثون الأسطر المنزاحة تحت if."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "تورفتگی یعنی چهار فاصله در ابتدای خط؛ پایتون از روی آن می‌فهمد کدام دستورها داخل شرط هستند. برای چند حالت پشت سر هم elif می‌آید که یعنی وگرنه اگر، و else در پایان یعنی در بقیهٔ حالت‌ها. مثل نمره‌ها: بالای 18 عالی، از 12 به بعد قبول، و کمتر از آن تلاش دوباره.",
     "en": "Indentation means four spaces at the start of the line; Python understands from it which commands are inside the condition. For several cases in a row comes elif, meaning else if, and else at the end means in the remaining cases. Like grades: above 18 excellent, from 12 up pass, and below that try again.",
     "ar": "الإزاحة تعني أربعة فراغات في بداية السطر؛ ويفهم بايثون منها أي الأوامر تقع داخل الشرط. ولعدة حالات متتالية تأتي elif أي وإلا إذا، و else في النهاية تعني في الحالات المتبقية. مثل الدرجات: فوق 18 ممتاز، ومن 12 فأعلى ناجح، وأقل من ذلك حاول مرة أخرى."
    }
   },
   {
    "t": "code",
    "code": "grade = 17\n\nif grade >= 17:\n    print('عالی')\nelse:\n    print('می‌توانی بهتر هم بشوی')",
    "out": "عالی"
   },
   {
    "t": "code",
    "code": "grade = 14\n\nif grade >= 18:\n    print('عالی')\nelif grade >= 12:\n    print('قبول')\nelse:\n    print('تلاش دوباره')",
    "out": "قبول"
   },
   {
    "t": "code",
    "code": "pocket = 5000\nif pocket >= 3000:\n    pocket = pocket - 3000\n    print('کتاب خریدم')\n\nprint(pocket)",
    "out": "کتاب خریدم\n2000"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: پرتکرارترین خطای تازه‌کارها فراموش کردن دونقطه در پایان خط if است؛ پایتون با پیام SyntaxError دقیقاً همان خط را نشان می‌دهد، پس نگران نباش و پیام را بخوان.",
     "en": "Tip: the most common beginner mistake is forgetting the colon at the end of the if line; Python shows exactly that line with a SyntaxError message, so do not worry and read the message.",
     "ar": "نصيحة: أكثر خطأ شائع بين المبتدئين هو نسيان النقطتين في نهاية سطر if؛ ويعرض بايثون هذا السطر بالضبط برسالة SyntaxError، فلا تقلق واقرأ الرسالة."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "دمای هوا 31 درجه است. برنامه‌ای بنویس که اگر دما 30 یا بیشتر بود بگوید هوا خیلی گرم است، آب زیاد بنوش؛ اگر 20 یا بیشتر بود بگوید هوا خوب است؛ وگرنه بگوید کاپشن بپوش.",
    "en": "The temperature is 31 degrees. Write a program that says it is very hot and drink plenty of water if the temperature is 30 or above, says the weather is nice if it is 20 or above, and otherwise says wear a jacket.",
    "ar": "درجة الحرارة 31. اكتب برنامجًا يقول إن الجو حار جدًا فاشرب الكثير من الماء إذا كانت الحرارة 30 فأكثر، ويقول الطقس لطيف إذا كانت 20 فأكثر، وإلا يقول البس سترة."
   },
   "hint": {
    "fa": "سه حالت داری: 30 یا بیشتر، 20 یا بیشتر، و else برای بقیه.",
    "en": "You have three cases: 30 or above, 20 or above, and else for the rest.",
    "ar": "لديك ثلاث حالات: 30 فأكثر، و20 فأكثر، و else للبقية."
   },
   "starter": "temp = 31\n# با if و elif و else سه حالت را بررسی کن",
   "solution": "temp = 31\nif temp >= 30:\n    print('هوا خیلی گرم است، آب زیاد بنوش')\nelif temp >= 20:\n    print('هوا خوب است')\nelse:\n    print('کاپشن بپوش')",
   "expected": "هوا خیلی گرم است، آب زیاد بنوش"
  },
  "quiz": [
   {
    "q": {
     "fa": "در پایان خط if چه علامتی می‌گذاریم؟",
     "en": "What sign do we put at the end of the if line?",
     "ar": "ما العلامة التي نضعها في نهاية سطر if؟"
    },
    "options": [
     {
      "fa": "دونقطه",
      "en": "a colon",
      "ar": "نقطتان"
     },
     {
      "fa": "علامت سؤال",
      "en": "a question mark",
      "ar": "علامة استفهام"
     },
     {
      "fa": "سمی‌کالن",
      "en": "a semicolon",
      "ar": "فاصلة منقوطة"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اگر grade برابر 10 باشد و شرط elif grade >= 12 نادرست باشد، کدام بخش اجرا می‌شود؟",
     "en": "If grade is 10 and the elif grade >= 12 condition is false, which part runs?",
     "ar": "إذا كانت grade تساوي 10 وشرط elif grade >= 12 خاطئًا، فأي جزء يعمل؟"
    },
    "options": [
     {
      "fa": "بخش عالی",
      "en": "the excellent part",
      "ar": "جزء ممتاز"
     },
     {
      "fa": "بخش قبول",
      "en": "the pass part",
      "ar": "جزء ناجح"
     },
     {
      "fa": "بخش else",
      "en": "the else part",
      "ar": "جزء else"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "تورفتگی استاندارد پایتون چند فاصله است؟",
     "en": "How many spaces is the standard Python indentation?",
     "ar": "كم عدد فراغات الإزاحة القياسية في بايثون؟"
    },
    "options": [
     {
      "fa": "1",
      "en": "1",
      "ar": "1"
     },
     {
      "fa": "4",
      "en": "4",
      "ar": "4"
     },
     {
      "fa": "2",
      "en": "2",
      "ar": "2"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "if grade > 17\n    print('عالی')",
    "why": {
     "fa": "دونقطه در پایان خط if فراموش شده است؛ بدون آن پیام SyntaxError می‌گیری.",
     "en": "The colon at the end of the if line is missing; without it you get a SyntaxError.",
     "ar": "النقطتان في نهاية سطر if ناقصتان؛ بدونها تحصل على SyntaxError."
    }
   },
   {
    "bad": "if grade > 17:\nprint('عالی')",
    "why": {
     "fa": "خط چاپ تورفته نیست؛ پایتون نمی‌داند این دستور داخل شرط است یا بیرون و IndentationError می‌دهد.",
     "en": "The print line is not indented; Python cannot know whether the command is inside the condition and gives an IndentationError.",
     "ar": "سطر الطباعة غير منزاح؛ لا يعرف بايثون هل الأمر داخل الشرط أم خارجه ويعطي IndentationError."
    }
   }
  ]
 },
 {
  "id": "python-04-loops",
  "library": "python",
  "level": "beginner",
  "order": 4,
  "minutes": 12,
  "tags": [
   "loops",
   "range"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "حلقه‌ها: for و while",
   "en": "Loops: for and while",
   "ar": "الحلقات: for و while"
  },
  "goal": {
   "fa": "در پایان این درس با for و range کارهای تکراری را یک‌جا انجام می‌دهی و با while تا رسیدن به هدف ادامه می‌دهی.",
   "en": "By the end of this lesson you will handle repetitive work in one place with for and range, and keep going until a goal with while.",
   "ar": "بنهاية هذا الدرس ستتعامل مع الأعمال المتكررة دفعة واحدة بـ for و range، وستواصل حتى الهدف مع while."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی معلم می‌گوید هر کس یکی‌یکی دفترش را تحویل دهد، در واقع یک حلقه اجرا می‌شود. حلقه (Loop) یعنی تکرار یک کار چند بار. پرکاربردترین حلقهٔ پایتون for است که با دستور range تعداد دورها را می‌شمارد. یک نکتهٔ طلایی: شمردن پایتون از صفر شروع می‌شود، پس range(3) یعنی سه دور با اعداد 0 و 1 و 2.",
     "en": "When the teacher says hand in your notebooks one by one, a loop is running. A loop means repeating an action several times. The most used Python loop is for, which counts the rounds with range. A golden point: Python counts from zero, so range(3) means three rounds with the numbers 0, 1 and 2.",
     "ar": "عندما يقول المعلم ليسلّم كل واحد دفتره واحدًا تلو الآخر فإن حلقة تشتغل. الحلقة تعني تكرار عمل عدة مرات. أكثر حلقات بايثون استخدامًا هي for التي تعدّ الدورات بأمر range. نقطة ذهبية: يبدأ العدّ في بايثون من الصفر، فـ range(3) تعني ثلاث دورات بالأرقام 0 و 1 و 2."
    }
   },
   {
    "t": "code",
    "code": "for i in range(3):\n    print(i)",
    "out": "0\n1\n2"
   },
   {
    "t": "p",
    "x": {
     "fa": "حلقهٔ while یعنی تا وقتی که: تا وقتی شرط درست است ادامه بده؛ مثل شمارش معکوس پرتاب موشک که از 3 به صفر می‌رسد و بعد پرتاب! فقط حواست باشد چیزی داخل حلقه تغییر کند تا بالاخره شرط False شود، وگرنه حلقه هیچ‌وقت تمام نمی‌شود.",
     "en": "The while loop means as long as: keep going while the condition is True, like a rocket countdown that goes from 3 to zero and then launch! Just be careful that something changes inside the loop so the condition finally becomes False, otherwise the loop never ends.",
     "ar": "حلقة while تعني ما دام: استمر ما دام الشرط صائبًا، مثل العد التنازلي للصاروخ من 3 إلى الصفر ثم الإطلاق! فقط احرص على أن يتغير شيء داخل الحلقة حتى يصبح الشرط False أخيرًا، وإلا لن تنتهي الحلقة أبدًا."
    }
   },
   {
    "t": "code",
    "code": "count = 3\nwhile count > 0:\n    print(count)\n    count = count - 1\n\nprint('پرتاب!')",
    "out": "3\n2\n1\nپرتاب!"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: range(1, 5) از 1 شروع می‌شود ولی هرگز به 5 نمی‌رسد؛ کران بالایی همیشه یکی کمتر حساب می‌شود، پس فقط اعداد 1 و 2 و 3 و 4 را می‌گیری.",
     "en": "Tip: range(1, 5) starts at 1 but never reaches 5; the upper bound always counts one less, so you get only 1, 2, 3 and 4.",
     "ar": "نصيحة: range(1, 5) تبدأ من 1 لكنها لا تصل إلى 5 أبدًا؛ الحد الأعلى يحسب دائمًا أقل بواحد، فتحصل فقط على 1 و 2 و 3 و 4."
    }
   },
   {
    "t": "code",
    "code": "total = 0\nfor i in range(1, 5):\n    total = total + i\n\nprint(total)",
    "out": "10"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "جدول ضرب 5 را برای اعداد 1 تا 3 با یک حلقهٔ for چاپ کن؛ خط اول باید بگوید 1 ضربدر 5 مساوی 5. از f-string استفاده کن.",
    "en": "Print the 5 times table for the numbers 1 to 3 with a for loop; the first line must say 1 times 5 equals 5. Use an f-string.",
    "ar": "اطبع جدول ضرب العدد 5 للأرقام من 1 إلى 3 بحلقة for؛ يجب أن يقول السطر الأول 1 ضرب في 5 يساوي 5. استخدم f-string."
   },
   "hint": {
    "fa": "range(1, 4) اعداد 1 و 2 و 3 می‌دهد؛ داخل f-string از {i * 5} استفاده کن.",
    "en": "range(1, 4) gives 1, 2 and 3; use {i * 5} inside the f-string.",
    "ar": "range(1, 4) تعطي 1 و 2 و 3؛ استخدم {i * 5} داخل f-string."
   },
   "starter": "for i in range(1, 4):\n    # با f-string نتیجهٔ ضرب i در 5 را چاپ کن",
   "solution": "for i in range(1, 4):\n    print(f'{i} ضربدر 5 مساوی {i * 5}')",
   "expected": "1 ضربدر 5 مساوی 5\n2 ضربدر 5 مساوی 10\n3 ضربدر 5 مساوی 15"
  },
  "quiz": [
   {
    "q": {
     "fa": "range(3) کدام اعداد را می‌دهد؟",
     "en": "Which numbers does range(3) give?",
     "ar": "ما الأرقام التي تعطيها range(3)؟"
    },
    "options": [
     {
      "fa": "1 و 2 و 3",
      "en": "1, 2 and 3",
      "ar": "1 و 2 و 3"
     },
     {
      "fa": "0 و 1 و 2",
      "en": "0, 1 and 2",
      "ar": "0 و 1 و 2"
     },
     {
      "fa": "0 و 1 و 2 و 3",
      "en": "0, 1, 2 and 3",
      "ar": "0 و 1 و 2 و 3"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "چه وقت while مناسب‌تر از for است؟",
     "en": "When is while better than for?",
     "ar": "متى تكون while أفضل من for؟"
    },
    "options": [
     {
      "fa": "وقتی می‌خواهیم تا برقراری یک شرط ادامه دهیم",
      "en": "when we want to keep going while a condition holds",
      "ar": "عندما نريد الاستمرار ما دام شرط قائمًا"
     },
     {
      "fa": "وقتی تعداد دورها از قبل معلوم است",
      "en": "when the number of rounds is known in advance",
      "ar": "عندما يكون عدد الدورات معلومًا مسبقًا"
     },
     {
      "fa": "وقتی فقط یک بار اجرا می‌خواهیم",
      "en": "when we want to run only once",
      "ar": "عندما نريد التنفيذ مرة واحدة فقط"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در range(1, 6) آخرین عدد چیست؟",
     "en": "What is the last number in range(1, 6)?",
     "ar": "ما هو آخر عدد في range(1, 6)؟"
    },
    "options": [
     {
      "fa": "4",
      "en": "4",
      "ar": "4"
     },
     {
      "fa": "6",
      "en": "6",
      "ar": "6"
     },
     {
      "fa": "5",
      "en": "5",
      "ar": "5"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "for i in range(3)\n    print(i)",
    "why": {
     "fa": "بعد از range(3) دونقطه لازم است؛ همان قانون if و def هم هست.",
     "en": "A colon is required after range(3); the same rule as for if and def.",
     "ar": "النقطتان مطلوبتان بعد range(3)؛ والقاعدة نفسها لـ if و def."
    }
   },
   {
    "bad": "count = 3\nwhile count > 0:\n    print(count)",
    "why": {
     "fa": "داخل حلقه count کم نمی‌شود، پس شرط همیشه True می‌ماند و حلقه بی‌پایان می‌شود. داخل حلقه بنویس count = count - 1.",
     "en": "Inside the loop count never decreases, so the condition stays True and the loop becomes endless. Inside the loop write count = count - 1.",
     "ar": "داخل الحلقة لا ينقص count، فيبقى الشرط True وتصبح الحلقة لا نهائية. اكتب داخل الحلقة count = count - 1."
    }
   }
  ]
 },
 {
  "id": "python-05-functions",
  "library": "python",
  "level": "beginner",
  "order": 5,
  "minutes": 12,
  "tags": [
   "functions",
   "return"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "توابع",
   "en": "Functions",
   "ar": "الدوال"
  },
  "goal": {
   "fa": "در پایان این درس تابع خودت را با def می‌سازی، به آن ورودی می‌دهی و با return جواب می‌گیری.",
   "en": "By the end of this lesson you will build your own function with def, give it inputs and get answers back with return.",
   "ar": "بنهاية هذا الدرس ستبني دالتك الخاصة بـ def، وتعطيها مدخلات وتحصل على الأجوبة بـ return."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی مادرم برای مهمانی کیک می‌پزد، هر بار از نو فکر نمی‌کند؛ دستور پخت را یک بار نوشته و بارها اجرا می‌کند. تابع (Function) در پایتون همان دستور پخت است: با def تعریفش می‌کنی و هر جا لازم شد با نوشتن اسم و پرانتز صدا می‌زنی. به ورودی‌های تابع پارامتر می‌گوییم؛ مثل تخم‌مرغ و آرد برای کیک.",
     "en": "When my mother bakes a cake for guests she does not rethink every time; she wrote the recipe once and runs it many times. A function in Python is that recipe: you define it with def and call it wherever needed by writing its name and parentheses. The inputs of a function are called parameters, like eggs and flour for a cake.",
     "ar": "عندما تَخبز أمي كعكة للضيوف لا تعيد التفكير كل مرة؛ كتبت الوصفة مرة واحدة وشغّلتها مرات كثيرة. الدالة في بايثون هي هذه الوصفة: تعرّفها بـ def وتستدعيها حيثما احتجت بكتابة اسمها وقوسين. تسمى مدخلات الدالة بالمعاملات، مثل البيض والدقيق للكعكة."
    }
   },
   {
    "t": "code",
    "code": "def greet(name):\n    print(f'سلام {name}')\n\ngreet('سارا')\ngreet('امیر')",
    "out": "سلام سارا\nسلام امیر"
   },
   {
    "t": "p",
    "x": {
     "fa": "خیلی وقت‌ها تابع لازم نیست چیزی چاپ کند؛ فقط باید یک جواب حساب کند و تحویل بدهد. اینجا return وارد می‌شود: مقدار را به بیرون تابع پس می‌دهد تا در متغیر ذخیره یا در محاسبهٔ بعدی استفاده شود. جواب return می‌تواند True یا False هم باشد؛ مثلاً برای اینکه بفهمیم عددی زوج است یا نه.",
     "en": "Often a function does not need to print anything; it only has to calculate an answer and hand it over. That is where return comes in: it gives the value back outside the function to be stored in a variable or used in the next calculation. The answer of return can be True or False too, for example to find out whether a number is even.",
     "ar": "في كثير من الأحيان لا تحتاج الدالة إلى طباعة شيء؛ عليها فقط أن تحسب جوابًا وتسلمه. هنا يأتي return: يعيد القيمة إلى خارج الدالة لتُخزَّن في متغير أو تُستخدم في حساب لاحق. ويمكن أن يكون جواب return صوابًا أو خطأ، مثل معرفة هل العدد زوجي."
    }
   },
   {
    "t": "code",
    "code": "def double(n):\n    return n * 2\n\nresult = double(4)\nprint(result)\nprint(double(10))",
    "out": "8\n20"
   },
   {
    "t": "code",
    "code": "def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(4))\nprint(is_even(7))",
    "out": "True\nFalse"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: greet فقط اسم تابع است و خودش کاری نمی‌کند؛ ولی greet('سارا') با پرانتز یعنی اجرا شو. پایتون تابع را تا وقتی صدا نزنی اجرا نمی‌کند.",
     "en": "Tip: greet is just the function name and does nothing by itself; but greet('سارا') with parentheses means run. Python does not run a function until you call it.",
     "ar": "نصيحة: greet مجرد اسم الدالة ولا تفعل شيئًا بذاتها؛ لكن greet('سارا') مع القوسين تعني نفّذي. لا يشغّل بايثون الدالة حتى تستدعيها."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "تابعی به نام area بنویس که عرض و ارتفاع مستطیل را بگیرد و مساحت را با return برگرداند. آن را برای مستطیل 3 در 4 و مستطیل 5 در 2 صدا بزن و هر دو نتیجه را چاپ کن.",
    "en": "Write a function named area that takes the width and height of a rectangle and returns the area. Call it for a 3 by 4 rectangle and a 5 by 2 rectangle and print both results.",
    "ar": "اكتب دالة اسمها area تأخذ عرض المستطيل وارتفاعه وتعيد المساحة. استدعِها لمستطيل 3 في 4 ومستطيل 5 في 2 واطبع النتيجتين."
   },
   "hint": {
    "fa": "بدنهٔ تابع یک خط است: return width * height؛ بعد دو بار با print صدا بزن.",
    "en": "The function body is one line: return width * height; then call it twice with print.",
    "ar": "جسم الدالة سطر واحد: return width * height؛ ثم استدعِها مرتين مع print."
   },
   "starter": "def area(width, height):\n    # مساحت را حساب کن و با return برگردان",
   "solution": "def area(width, height):\n    return width * height\n\nprint(area(3, 4))\nprint(area(5, 2))",
   "expected": "12\n10"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای تعریف تابع از کدام کلمه استفاده می‌کنیم؟",
     "en": "Which word do we use to define a function?",
     "ar": "أي كلمة نستخدمها لتعريف دالة؟"
    },
    "options": [
     {
      "fa": "function",
      "en": "function",
      "ar": "function"
     },
     {
      "fa": "def",
      "en": "def",
      "ar": "def"
     },
     {
      "fa": "return",
      "en": "return",
      "ar": "return"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "کار return چیست؟",
     "en": "What does return do?",
     "ar": "ماذا يفعل return؟"
    },
    "options": [
     {
      "fa": "متن را چاپ می‌کند",
      "en": "it prints text",
      "ar": "يطبع نصًا"
     },
     {
      "fa": "حلقه می‌سازد",
      "en": "it builds a loop",
      "ar": "يبني حلقة"
     },
     {
      "fa": "جواب را به بیرون تابع می‌دهد",
      "en": "it gives the answer back outside the function",
      "ar": "يعيد الجواب إلى خارج الدالة"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "به ورودی‌های تابع چه می‌گویند؟",
     "en": "What are the inputs of a function called?",
     "ar": "ماذا تسمى مدخلات الدالة؟"
    },
    "options": [
     {
      "fa": "پارامتر",
      "en": "parameter",
      "ar": "معامل"
     },
     {
      "fa": "ماژول",
      "en": "module",
      "ar": "وحدة"
     },
     {
      "fa": "اندیس",
      "en": "index",
      "ar": "فهرس"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "def double(n)\n    return n * 2",
    "why": {
     "fa": "بعد از پرانتزِ def دونقطه لازم است؛ بدون آن پیام SyntaxError می‌گیری.",
     "en": "A colon is required after the parentheses of def; without it you get a SyntaxError.",
     "ar": "النقطتان مطلوبتان بعد قوسي def؛ بدونها تحصل على SyntaxError."
    }
   },
   {
    "bad": "print(double)",
    "why": {
     "fa": "بدون پرانتز تابع اجرا نمی‌شود؛ فقط مشخصات خود تابع چاپ می‌شود. برای اجرا بنویس double(4).",
     "en": "Without parentheses the function does not run; only the function description is printed. To run it write double(4).",
     "ar": "بدون قوسين لا تعمل الدالة؛ يُطبع وصف الدالة فقط. لتنفيذها اكتب double(4)."
    }
   }
  ]
 },
 {
  "id": "python-06-lists",
  "library": "python",
  "level": "beginner",
  "order": 6,
  "minutes": 12,
  "tags": [
   "lists",
   "slicing"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "لیست‌ها",
   "en": "Lists",
   "ar": "القوائم"
  },
  "goal": {
   "fa": "در پایان این درس چند مقدار را در یک لیست نگه می‌داری، با اندیس برداری، عضو اضافه می‌کنی، برش می‌زنی و میانگین می‌گیری.",
   "en": "By the end of this lesson you will keep several values in a list, pick them by index, add members, slice and take an average.",
   "ar": "بنهاية هذا الدرس ستحفظ عدة قيم في قائمة، وتلتقطها بالفهرس، وتضيف عناصر، وتشريح القائمة، وتحسب المتوسط."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نمره‌های ترم را کجا می‌نویسی؟ در یک ستون از دفتر، یکی زیر دیگری. لیست (List) در پایتون همان ستون است: چند مقدار با کاما داخل براکت. هر خانه شماره‌ای دارد به نام اندیس (Index) که از صفر شروع می‌شود؛ پس اولین نمره با grades[0] برداشته می‌شود. اندیس 1- هم یعنی از آخر بشمار، پس همان آخرین عضو لیست است.",
     "en": "Where do you write your term grades? In a column of the notebook, one under another. A list in Python is that column: several values with commas inside brackets. Each slot has a number called an index starting from zero, so the first grade is grades[0]. The index -1 means count from the end, so it is the last member of the list.",
     "ar": "أين تكتب درجات الفصل؟ في عمود من الدفتر، واحدة تحت الأخرى. القائمة في بايثون هي هذا العمود: عدة قيم بفواصل داخل أقواس مربعة. لكل خانة رقم يسمى الفهرس ويبدأ من الصفر، فأول درجة هي grades[0]. والفهرس -1 يعني العد من النهاية، فهو آخر عنصر في القائمة."
    }
   },
   {
    "t": "code",
    "code": "grades = [18, 15, 20, 12]\nprint(grades[0])\nprint(grades[-1])\nprint(len(grades))",
    "out": "18\n12\n4"
   },
   {
    "t": "p",
    "x": {
     "fa": "لیست‌ها برخلاف ستون دفتر زنده‌اند: با append می‌توانی عضو تازه اضافه کنی، مثل دانش‌آموزی که وسط سال به کلاس می‌آید. با برش (Slicing) بخشی از لیست را جدا می‌کنی؛ friends[0:2] یعنی از اندیس 0 تا قبل از اندیس 2. دستورهای len و max و min و sum هم مثل دستیار کلاس هستند: تعداد، بهترین، ضعیف‌ترین و جمع کل را می‌گویند.",
     "en": "Unlike a notebook column, lists are alive: with append you can add a new member, like a student joining the class mid-year. With slicing you cut out part of the list; friends[0:2] means from index 0 up to before index 2. The commands len, max, min and sum are like a class assistant: they give the count, the best, the weakest and the total.",
     "ar": "على عكس عمود الدفتر، القوائم حية: بـ append يمكنك إضافة عنصر جديد، مثل طالب ينضم إلى الصف في منتصف السنة. وبالتشريح Slicing تقتطع جزءًا من القائمة؛ friends[0:2] تعني من الفهرس 0 إلى ما قبل الفهرس 2. وأوامر len و max و min و sum كمساعد الصف: تعطي العدد والأفضل والأضعف والمجموع."
    }
   },
   {
    "t": "code",
    "code": "friends = ['سارا', 'امیر']\nfriends.append('نگار')\nprint(friends)\nprint(friends[0:2])",
    "out": "['سارا', 'امیر', 'نگار']\n['سارا', 'امیر']"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: برش مثل بریدن تکه‌های کیک است؛ friends[0:2] دو تکهٔ اول را می‌دهد و خودِ اندیس 2 سر میز نمی‌آید. همین قاعده برای همهٔ برش‌ها برقرار است.",
     "en": "Tip: slicing is like cutting cake pieces; friends[0:2] gives the first two pieces while index 2 itself does not come to the table. The same rule holds for all slices.",
     "ar": "نصيحة: التشريح مثل تقطيع الكعكة؛ friends[0:2] تعطي القطعتين الأوليين بينما الفهرس 2 نفسه لا يأتي إلى المائدة. والقاعدة نفسها تنطبق على كل التشريحات."
    }
   },
   {
    "t": "code",
    "code": "grades = [18, 15, 20, 12]\nprint(max(grades))\nprint(min(grades))\nprint(sum(grades))",
    "out": "20\n12\n65"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "میانگین نمره‌های [18, 15, 20, 12] را حساب کن: مجموع را بر تعدادشان تقسیم کن و نتیجه را با round تا دو رقم اعشار چاپ کن.",
    "en": "Calculate the average of the grades [18, 15, 20, 12]: divide their sum by their count and print the result rounded to two decimals with round.",
    "ar": "احسب متوسط الدرجات [18, 15, 20, 12]: اقسم مجموعها على عددها واطبع الناتج مقربة إلى منزلتين عشريتين بـ round."
   },
   "hint": {
    "fa": "میانگین یعنی sum(grades) تقسیم بر len(grades)؛ بعد نتیجه را با round(x, 2) گرد کن.",
    "en": "The average is sum(grades) divided by len(grades); then round the result with round(x, 2).",
    "ar": "المتوسط هو sum(grades) مقسومًا على len(grades)؛ ثم قرّب الناتج بـ round(x, 2)."
   },
   "starter": "grades = [18, 15, 20, 12]\n# با sum و len میانگین را حساب کن و با round گردش کن",
   "solution": "grades = [18, 15, 20, 12]\navg = sum(grades) / len(grades)\nprint(round(avg, 2))",
   "expected": "16.25"
  },
  "quiz": [
   {
    "q": {
     "fa": "اولین عضو لیست با کدام اندیس برداشته می‌شود؟",
     "en": "Which index picks the first member of a list?",
     "ar": "أي فهرس يلتقط أول عنصر في القائمة؟"
    },
    "options": [
     {
      "fa": "1",
      "en": "1",
      "ar": "1"
     },
     {
      "fa": "0",
      "en": "0",
      "ar": "0"
     },
     {
      "fa": "-1",
      "en": "-1",
      "ar": "-1"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "grades[-1] کدام عضو است؟",
     "en": "Which member is grades[-1]?",
     "ar": "أي عنصر هو grades[-1]؟"
    },
    "options": [
     {
      "fa": "اولین عضو",
      "en": "the first member",
      "ar": "العنصر الأول"
     },
     {
      "fa": "عضو وسط",
      "en": "the middle member",
      "ar": "العنصر الأوسط"
     },
     {
      "fa": "آخرین عضو",
      "en": "the last member",
      "ar": "العنصر الأخير"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "friends[0:2] چند عضو می‌دهد؟",
     "en": "How many members does friends[0:2] give?",
     "ar": "كم عدد العناصر التي تعطيها friends[0:2]؟"
    },
    "options": [
     {
      "fa": "2",
      "en": "2",
      "ar": "2"
     },
     {
      "fa": "3",
      "en": "3",
      "ar": "3"
     },
     {
      "fa": "1",
      "en": "1",
      "ar": "1"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "grades = [18, 15, 20, 12]\nprint(grades[4])",
    "why": {
     "fa": "اندیس از صفر شروع می‌شود، پس بزرگ‌ترین اندیس مجاز 3 است؛ grades[4] خانهٔ پنجم را می‌خواهد که وجود ندارد و IndexError می‌دهد.",
     "en": "Indexes start from zero, so the largest allowed index is 3; grades[4] asks for a fifth slot that does not exist and gives an IndexError.",
     "ar": "الفهارس تبدأ من الصفر فأكبر فهرس مسموح هو 3؛ grades[4] تطلب خانة خامسة غير موجودة وتعطي IndexError."
    }
   },
   {
    "bad": "friends.append('نگار', 'رضا')",
    "why": {
     "fa": "append هر بار فقط یک عضو می‌گیرد؛ دو آرگومان یعنی TypeError. برای دو عضو، دو بار append صدا بزن.",
     "en": "append takes only one member at a time; two arguments mean a TypeError. For two members call append twice.",
     "ar": "تأخذ append عنصرًا واحدًا فقط في كل مرة؛ وسيطان يعنيان TypeError. لعنصرين استدعِ append مرتين."
    }
   }
  ]
 },
 {
  "id": "python-07-dictionaries",
  "library": "python",
  "level": "beginner",
  "order": 7,
  "minutes": 12,
  "tags": [
   "dictionaries",
   "keys"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "دیکشنری‌ها",
   "en": "Dictionaries",
   "ar": "القواميس"
  },
  "goal": {
   "fa": "در پایان این درس داده‌ها را با کلید ذخیره و بازیابی می‌کنی، عضو تازه اضافه می‌کنی و با get از خطا جلوگیری می‌کنی.",
   "en": "By the end of this lesson you will store and retrieve data by key, add new members and use get to stay safe from errors.",
   "ar": "بنهاية هذا الدرس ستحفظ البيانات وتسترجعها بالمفتاح، وتضيف عناصر جديدة، وتستخدم get للوقاية من الأخطاء."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "در دفترچهٔ تلفن، اسم را نگاه می‌کنی و شماره را پیدا می‌کنی؛ نه اینکه از شمارهٔ اول تا آخر یکی‌یکی امتحان کنی. دیکشنری (Dictionary) هم همین کار را می‌کند: هر عضو یک جفت کلید (Key) و مقدار (Value) است و به جای اندیس عددی، با کلید به داده می‌رسیم. هر جا داده‌ها اسم دارند، مثل مشخصات دانش‌آموز یا قیمت میوه‌ها، دیکشنری بهترین انتخاب است.",
     "en": "In a phone book you look at a name and find the number; you do not try every number from first to last. A dictionary does the same: each member is a pair of key and value, and instead of a numeric index we reach the data by its key. Wherever data has names, like student details or fruit prices, a dictionary is the best choice.",
     "ar": "في دفتر الهاتف تنظر إلى الاسم وتجد الرقم؛ لا تجرب كل رقم من الأول إلى الأخير. القاموس يفعل الشيء نفسه: كل عنصر زوج من مفتاح وقيمة، وبدل الفهرس الرقمي نصل إلى البيانات بمفتاحها. أينما كانت البيانات لها أسماء، مثل بيانات الطالب أو أسعار الفواكه، فالقاموس هو الخيار الأفضل."
    }
   },
   {
    "t": "code",
    "code": "student = {'name': 'سارا', 'grade': 19}\nprint(student['name'])\nprint(student['grade'])\nprint(len(student))",
    "out": "سارا\n19\n2"
   },
   {
    "t": "p",
    "x": {
     "fa": "وقتی با براکت کلیدی را بخوانی که وجود ندارد، پایتون KeyError می‌دهد؛ ولی راه مطمئن‌تری هم هست: متد get. اگر کلید پیدا نشود، get مقدار None برمی‌گرداند و می‌توانی پیش‌فرض هم تعیین کنی؛ get('bread', 0) یعنی اگر نان نبود، صفر بده. اضافه کردن عضو تازه هم مثل جا انداختن برگهٔ تازه در دفتر است: فقط کلید را با = بنویس.",
     "en": "If you read a key with brackets that does not exist, Python gives a KeyError; but there is a safer way: the get method. If the key is not found, get returns None, and you can set a default; get('bread', 0) means if there is no bread, give zero. Adding a new member is like slipping a new page into the notebook: just write the key with =.",
     "ar": "إذا قرأت بمفتاح عبر الأقواس وهو غير موجود أعطاك بايثون KeyError؛ لكن هناك طريقة أكثر أمانًا: الأسلوب get. إذا لم يوجد المفتاح يعيد get القيمة None، ويمكنك تحديد قيمة افتراضية؛ get('bread', 0) تعني إذا لم يكن هناك خبز أعطِ صفرًا. وإضافة عنصر جديد مثل إدخال صفحة جديدة في الدفتر: اكتب المفتاح فقط مع =."
    }
   },
   {
    "t": "code",
    "code": "prices = {'apple': 2, 'milk': 5}\nprint(prices.get('apple'))\nprint(prices.get('bread'))\nprint(prices.get('bread', 0))",
    "out": "2\nNone\n0"
   },
   {
    "t": "code",
    "code": "savings = {'فروردین': 50, 'اردیبهشت': 70}\nsavings['خرداد'] = 90\nprint(savings)\nprint(sum(savings.values()))",
    "out": "{'فروردین': 50, 'اردیبهشت': 70, 'خرداد': 90}\n210"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: values همهٔ مقدارها را یکجا می‌دهد و keys همهٔ کلیدها را؛ بعد می‌توانی با sum روی آنها جمع بزنی، مثل جمع کل پس‌انداز چند ماه در یک خط.",
     "en": "Tip: values gives all the values at once and keys gives all the keys; then you can add them up with sum, like the total of several months of savings in one line.",
     "ar": "نصيحة: values تعطي كل القيم دفعة واحدة و keys تعطي كل المفاتيح؛ ثم يمكنك جمعها بـ sum، مثل مجموع مدخرات عدة أشهر في سطر واحد."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "سبد میوه داری: سه سیب و دو موز. پنج پرتقال اضافه کن و بعد دو چیز را چاپ کن: تعداد کل میوه‌های سبد و تعداد kiwi با get و پیش‌فرض صفر.",
    "en": "You have a fruit basket with three apples and two bananas. Add five oranges, then print two things: the total number of fruits and the number of kiwis using get with a default of zero.",
    "ar": "لديك سلة فواكه فيها ثلاث تفاحات وموزتان. أضف خمس برتقالات ثم اطبع شيئين: العدد الكلي للفواكه وعدد الكيوي بـ get مع القيمة الافتراضية صفر."
   },
   "hint": {
    "fa": "با basket['orange'] = 5 عضو تازه بساز؛ کل میوه‌ها جمع سه مقدار است.",
    "en": "Create the new member with basket['orange'] = 5; the total is the sum of the three values.",
    "ar": "أنشئ العنصر الجديد بـ basket['orange'] = 5؛ والمجموع هو جمع القيم الثلاث."
   },
   "starter": "basket = {'apple': 3, 'banana': 2}\n# پرتقال را اضافه کن، بعد کل میوه‌ها و kiwi با get را چاپ کن",
   "solution": "basket = {'apple': 3, 'banana': 2}\nbasket['orange'] = 5\nprint(basket['apple'] + basket['banana'] + basket['orange'])\nprint(basket.get('kiwi', 0))",
   "expected": "10\n0"
  },
  "quiz": [
   {
    "q": {
     "fa": "در دیکشنری با چه چیزی به مقدار می‌رسیم؟",
     "en": "In a dictionary, what do we use to reach a value?",
     "ar": "في القاموس بماذا نصل إلى القيمة؟"
    },
    "options": [
     {
      "fa": "با اندیس عددی از 0",
      "en": "a numeric index from 0",
      "ar": "فهرس رقمي من 0"
     },
     {
      "fa": "با کلید",
      "en": "a key",
      "ar": "مفتاح"
     },
     {
      "fa": "با ترتیب حروف الفبا",
      "en": "alphabetical order",
      "ar": "الترتيب الأبجدي"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "prices.get(\"bread\", 0) وقتی کلید bread وجود ندارد چه برمی‌گرداند؟",
     "en": "What does prices.get(\"bread\", 0) return when the key bread does not exist?",
     "ar": "ماذا تعيد prices.get(\"bread\", 0) عندما لا يوجد المفتاح bread؟"
    },
    "options": [
     {
      "fa": "خطا می‌دهد",
      "en": "it raises an error",
      "ar": "تُحدث خطأ"
     },
     {
      "fa": "None",
      "en": "None",
      "ar": "None"
     },
     {
      "fa": "0",
      "en": "0",
      "ar": "0"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اگر با براکت کلید ناموجود را بخوانیم چه می‌شود؟",
     "en": "What happens if we read a missing key with brackets?",
     "ar": "ماذا يحدث إذا قرأنا مفتاحًا غير موجود بالأقواس؟"
    },
    "options": [
     {
      "fa": "خطای KeyError",
      "en": "a KeyError error",
      "ar": "خطأ KeyError"
     },
     {
      "fa": "None برمی‌گردد",
      "en": "it returns None",
      "ar": "تعيد None"
     },
     {
      "fa": "عضو تازه ساخته می‌شود",
      "en": "a new member is created",
      "ar": "يُنشأ عنصر جديد"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "print(student['age'])",
    "why": {
     "fa": "کلید age در دیکشنری تعریف نشده؛ با براکت KeyError می‌گیری. یا کلید را اضافه کن یا با get و پیش‌فرض بخوان.",
     "en": "The key age is not defined in the dictionary; with brackets you get a KeyError. Either add the key or read with get and a default.",
     "ar": "المفتاح age غير معرف في القاموس؛ بالأقواس تحصل على KeyError. فإما أضف المفتاح أو اقرأ بـ get مع قيمة افتراضية."
    }
   },
   {
    "bad": "print(student[name])",
    "why": {
     "fa": "کلید باید متن باشد؛ name بدون گیومه یعنی اسم یک متغیر دیگر و پایتون NameError می‌دهد. بنویس student[\"name\"].",
     "en": "The key must be text; name without quotes means the name of another variable and Python gives a NameError. Write student[\"name\"].",
     "ar": "يجب أن يكون المفتاح نصًا؛ name بدون تنصيص تعني اسم متغير آخر ويعطي بايثون NameError. اكتب student[\"name\"]."
    }
   }
  ]
 },
 {
  "id": "python-08-files",
  "library": "python",
  "level": "beginner",
  "order": 8,
  "minutes": 15,
  "tags": [
   "files",
   "io"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "کار با فایل",
   "en": "Working with Files",
   "ar": "العمل مع الملفات"
  },
  "goal": {
   "fa": "در پایان این درس یک فایل متنی می‌سازی، در آن می‌نویسی و بعد محتوایش را خط به خط می‌خوانی.",
   "en": "By the end of this lesson you will create a text file, write into it and then read its content back.",
   "ar": "بنهاية هذا الدرس ستنشئ ملفًا نصيًا، وتكتب فيه، ثم تقرأ محتواه."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "یادداشت‌هایی که در دفتر می‌نویسی، فردا هم همان‌جا هستند؛ ولی متغیرهای پایتون با بسته شدن برنامه پاک می‌شوند. برای ماندگار کردن داده‌ها آن را در فایل (File) ذخیره می‌کنیم؛ مثل بردن لیست خرید از حافظه روی کاغذ. دستور open دو چیز می‌گیرد: اسم فایل و حالت کار؛ w برای نوشتن و r برای خواندن.",
     "en": "Notes you write in a notebook stay there tomorrow; but Python variables are wiped when the program closes. To make data last we store it in a file, like moving the shopping list from memory onto paper. The open command takes two things: the file name and the mode; w for writing and r for reading.",
     "ar": "الملاحظات التي تكتبها في الدفتر تبقى في مكانها غدًا؛ لكن متغيرات بايثون تُمسح عند إغلاق البرنامج. لجعل البيانات دائمة نخزنها في ملف، مثل نقل قائمة المشتريات من الذاكرة إلى الورق. يأخذ أمر open شيئين: اسم الملف ووضع العمل؛ w للكتابة و r للقراءة."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "بهترین شکل کار با فایل، هم‌راهی با with است: وقتی بلوک with تمام شود پایتون خودش فایل را می‌بندد، مثل اینکه بعد از خواندن کتاب را سر جای قفسه بگذاری. اسم f فقط یک اسم قراردادی برای فایل بازشده است. در متن، ترکیب بک‌اسلش و حرف n یعنی برو به خط بعد؛ مثل زدن دکمهٔ Enter.",
     "en": "The best way to work with files is together with with: when the with block ends, Python closes the file itself, like putting a book back on the shelf after reading. The name f is just a conventional name for the opened file. In text, the backslash with the letter n means go to the next line, like pressing Enter.",
     "ar": "أفضل طريقة للعمل مع الملفات هي مع with: عند انتهاء كتلة with يغلق بايثون الملف بنفسه، مثل إعادة الكتاب إلى رفه بعد قراءته. واسم f مجرد اسم متفق عليه للملف المفتوح. وفي النص يعني المائل مع الحرف n اذهب إلى السطر التالي، مثل ضغط Enter."
    }
   },
   {
    "t": "code",
    "code": "with open('notes.txt', 'w', encoding='utf-8') as f:\n    f.write('لیست خرید')\n    f.write('\\nنان')\n    f.write('\\nشیر')\n\nwith open('notes.txt', 'r', encoding='utf-8') as f:\n    content = f.read()\n\nprint(content)",
    "out": "لیست خرید\nنان\nشیر"
   },
   {
    "t": "code",
    "code": "with open('notes.txt', 'w', encoding='utf-8') as f:\n    f.write('یادداشت اول\\n')\n    f.write('یادداشت دوم\\n')\n    f.write('یادداشت سوم\\n')\n\nwith open('notes.txt', 'r', encoding='utf-8') as f:\n    lines = f.readlines()\n\nprint(len(lines))\nprint(lines[1].strip())",
    "out": "3\nیادداشت دوم"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: حالت w هر بار فایل را از نو می‌سازد و محتوای قبلی را پاک می‌کند؛ برای اضافه کردن به انتهای فایل بدون پاک کردن، حالت a وجود دارد.",
     "en": "Tip: mode w rebuilds the file each time and wipes the old content; to add to the end of a file without wiping, there is mode a.",
     "ar": "نصيحة: الوضع w يعيد بناء الملف كل مرة ويمسح المحتوى القديم؛ ولإضافة شيء إلى نهاية الملف دون مسح يوجد الوضع a."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "فایلی به نام diary.txt بساز، جملهٔ امروز روز خوبی بود را در آن بنویس، بعد همان جمله را از فایل بخوان و چاپ کن.",
    "en": "Create a file named diary.txt, write the sentence today was a good day in it, then read the sentence from the file and print it.",
    "ar": "أنشئ ملفًا اسمه diary.txt، واكتب فيه جملة اليوم كان يومًا جميلًا، ثم اقرأ الجملة من الملف واطبعها."
   },
   "hint": {
    "fa": "اول با w بنویس و فایل را ببند، بعد با r بخوان؛ برای چاپ تمیز از strip استفاده کن.",
    "en": "First write with w and close the file, then read with r; use strip for a clean print.",
    "ar": "أولًا اكتب بـ w وأغلق الملف، ثم اقرأ بـ r؛ واستخدم strip لطباعة نظيفة."
   },
   "starter": "with open('diary.txt', 'w', encoding='utf-8') as f:\n    # جمله را بنویس، بعد فایل را با r بخوان و چاپ کن",
   "solution": "with open('diary.txt', 'w', encoding='utf-8') as f:\n    f.write('امروز روز خوبی بود\\n')\n\nwith open('diary.txt', 'r', encoding='utf-8') as f:\n    print(f.read().strip())",
   "expected": "امروز روز خوبی بود"
  },
  "quiz": [
   {
    "q": {
     "fa": "حالت w در open چه کاری می‌کند؟",
     "en": "What does mode w do in open?",
     "ar": "ماذا يفعل الوضع w في open؟"
    },
    "options": [
     {
      "fa": "فایل را برای خواندن باز می‌کند",
      "en": "it opens the file for reading",
      "ar": "يفتح الملف للقراءة"
     },
     {
      "fa": "فایل را برای نوشتن باز می‌کند",
      "en": "it opens the file for writing",
      "ar": "يفتح الملف للكتابة"
     },
     {
      "fa": "فایل را قفل می‌کند",
      "en": "it locks the file",
      "ar": "يقفل الملف"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "فایدهٔ with هنگام کار با فایل چیست؟",
     "en": "What is the benefit of with when working with files?",
     "ar": "ما فائدة with عند العمل مع الملفات؟"
    },
    "options": [
     {
      "fa": "فایل را خودش می‌بندد",
      "en": "it closes the file by itself",
      "ar": "يغلق الملف بنفسه"
     },
     {
      "fa": "فایل را سریع‌تر می‌کند",
      "en": "it makes the file faster",
      "ar": "يجعل الملف أسرع"
     },
     {
      "fa": "فایل را رمز می‌کند",
      "en": "it encrypts the file",
      "ar": "يشفّر الملف"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چرا encoding=\"utf-8\" را می‌نویسیم؟",
     "en": "Why do we write encoding=\"utf-8\"?",
     "ar": "لماذا نكتب encoding=\"utf-8\"؟"
    },
    "options": [
     {
      "fa": "تا فایل کوچک‌تر شود",
      "en": "so the file becomes smaller",
      "ar": "كي يصبح الملف أصغر"
     },
     {
      "fa": "تا فایل سریع‌تر باز شود",
      "en": "so the file opens faster",
      "ar": "كي يُفتح الملف أسرع"
     },
     {
      "fa": "تا متن فارسی درست ذخیره شود",
      "en": "so Persian text is stored correctly",
      "ar": "كي يُخزَّن النص العربي بشكل صحيح"
     }
    ],
    "answer": 2
   }
  ],
  "errors": [
   {
    "bad": "f = open('notes.txt', 'w')\nf.write('سلام')",
    "why": {
     "fa": "بدون close یا with، داده‌ها ممکن است هرگز در فایل ننشینند و فایل باز بماند. همیشه با with کار کن تا پایتون خودش ببندد.",
     "en": "Without close or with, the data may never settle into the file and the file stays open. Always work with with so Python closes it itself.",
     "ar": "بدون close أو with قد لا تستقر البيانات في الملف أبدًا ويبقى الملف مفتوحًا. اعمل دائمًا مع with لكي يغلقه بايثون بنفسه."
    }
   },
   {
    "bad": "f = open('diary.txt', 'r')",
    "why": {
     "fa": "خواندن فایلی که هنوز ساخته نشده پیام FileNotFoundError می‌دهد؛ اول با حالت w بسازش، بعد با r بخوان.",
     "en": "Reading a file that does not exist yet gives a FileNotFoundError; first create it with mode w, then read with r.",
     "ar": "قراءة ملف غير موجود تعطي FileNotFoundError؛ أنشئه أولًا بالوضع w ثم اقرأه بـ r."
    }
   }
  ]
 },
 {
  "id": "python-09-modules",
  "library": "python",
  "level": "beginner",
  "order": 9,
  "minutes": 12,
  "tags": [
   "modules",
   "math",
   "random"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "ماژول‌ها",
   "en": "Modules",
   "ar": "الوحدات"
  },
  "goal": {
   "fa": "در پایان این درس با import جعبه‌ابزارهای آمادهٔ math و random را باز می‌کنی و از ریشهٔ دوم، عدد پی و تاس تصادفی استفاده می‌کنی.",
   "en": "By the end of this lesson you will open the ready toolboxes math and random with import, and use square roots, pi and a random dice.",
   "ar": "بنهاية هذا الدرس ستفتح صندوقي الأدوات الجاهزين math و random بأمر import، وتستخدم الجذر التربيعي وعدد بي ونردًا عشوائيًا."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی به کتابخانهٔ مدرسه می‌روی، کتاب را نمی‌خری؛ امانت می‌گیری. ماژول (Module) هم جعبه‌ابزار آماده‌ای است که پایتون از قبل دارد و با دستور import بازش می‌کنیم. ماژول math ریاضیِ حرفه‌ای دارد: ریشهٔ دوم با sqrt، عدد پی با pi، و گرد کردن به پایین و بالا با floor و ceil.",
     "en": "When you go to the school library you do not buy a book; you borrow it. A module is a ready toolbox that Python already has and we open it with the import command. The math module has professional maths: square root with sqrt, the number pi with pi, and rounding down and up with floor and ceil.",
     "ar": "عندما تذهب إلى مكتبة المدرسة لا تشتري الكتاب بل تستعيره. الوحدة صندوق أدوات جاهز لدى بايثون مسبقًا ونفتحه بأمر import. وحدة math فيها رياضيات متقدمة: الجذر التربيعي بـ sqrt، والعدد بي بـ pi، والتقريب للأسفل وللأعلى بـ floor و ceil."
    }
   },
   {
    "t": "code",
    "code": "import math\n\nprint(math.sqrt(16))\nprint(round(math.pi, 2))\nprint(math.floor(7.9))\nprint(math.ceil(7.1))",
    "out": "4.0\n3.14\n7\n8"
   },
   {
    "t": "p",
    "x": {
     "fa": "عدد تصادفی یعنی هر بار عددی تازه و غیرقابل پیش‌بینی، مثل پرتاب تاس. ولی وقتی داری یاد می‌گیری، این بی‌نظمی آزمودن کد را سخت می‌کند؛ امروز و فردا باید یک جواب بگیری. راه‌حل random.seed است: می‌گوییم از یک نقطهٔ شروع معلوم شروع کن؛ بعد از آن دنبالهٔ اعداد همیشه یکی می‌شود و هم‌کلاسی‌ات با همین کد دقیقاً همین اعداد را می‌گیرد.",
     "en": "A random number means a fresh unpredictable number each time, like throwing a dice. But while you are learning, this disorder makes testing code hard; today and tomorrow must give the same answer. The solution is random.seed: we say start from a known starting point; after that the sequence of numbers always becomes the same, and your classmate with the same code gets exactly these numbers.",
     "ar": "العدد العشوائي يعني عددًا جديدًا غير متوقع في كل مرة، مثل رمي النرد. لكن أثناء التعلم يجعل هذا الاضطراب اختبار الكود صعبًا؛ فاليوم وغدًا يجب أن يعطيا الجواب نفسه. الحل هو random.seed: نقول ابدأ من نقطة بداية معلومة؛ بعدها يصبح تسلسل الأرقام واحدًا دائمًا، وزميلك بالكود نفسه يحصل على هذه الأرقام بالضبط."
    }
   },
   {
    "t": "code",
    "code": "import random\n\nrandom.seed(42)\nprint(random.randint(1, 6))\nprint(random.randint(1, 6))\nprint(random.randint(1, 6))",
    "out": "6\n1\n1"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: randint(1, 6) عددی از 1 تا 6 می‌دهد و خودِ 6 هم جزو حالت‌هاست؛ مثل تاس واقعی که شش رو دارد. اگر seed را نگذاری، هر بار اجرا اعداد تازه می‌گیری.",
     "en": "Tip: randint(1, 6) gives a number from 1 to 6 and 6 itself is included, like a real dice with six faces. If you do not set the seed, every run gives fresh numbers.",
     "ar": "نصيحة: randint(1, 6) تعطي عددًا من 1 إلى 6 ويشمل الرقم 6 نفسه، مثل نرد حقيقي بستة أوجه. وإن لم تضبط seed فكل تشغيل يعطي أرقامًا جديدة."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با random یک تاس بینداز: اول seed را روی 42 بگذار، بعد با randint(1, 6) عدد بگیر و با f-string جمله‌ای شبیه تاس: و عدد چاپ کن.",
    "en": "Throw a dice with random: first set the seed to 42, then get a number with randint(1, 6) and print a sentence like dice: followed by the number, using an f-string.",
    "ar": "ارمِ النرد بـ random: أولًا اجعل seed يساوي 42، ثم احصل على عدد بـ randint(1, 6) واطبع جملة مثل نرد: يتبعها العدد باستخدام f-string."
   },
   "hint": {
    "fa": "دو خط: اول random.seed(42)، بعد dice = random.randint(1, 6).",
    "en": "Two lines: first random.seed(42), then dice = random.randint(1, 6).",
    "ar": "سطران: أولًا random.seed(42)، ثم dice = random.randint(1, 6)."
   },
   "starter": "import random\n\n# seed را 42 کن، یک تاس بینداز و با f-string چاپش کن",
   "solution": "import random\n\nrandom.seed(42)\ndice = random.randint(1, 6)\nprint(f'تاس: {dice}')",
   "expected": "تاس: 6"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای استفاده از ماژول math اول چه می‌کنیم؟",
     "en": "What do we do first to use the math module?",
     "ar": "ماذا نفعل أولًا لاستخدام وحدة math؟"
    },
    "options": [
     {
      "fa": "فایلش را می‌خریم",
      "en": "we buy its file",
      "ar": "نشتري ملفه"
     },
     {
      "fa": "با import بازش می‌کنیم",
      "en": "we open it with import",
      "ar": "نفتحه بـ import"
     },
     {
      "fa": "با def تعریفش می‌کنیم",
      "en": "we define it with def",
      "ar": "نعرفه بـ def"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "math.sqrt(16) چه می‌دهد؟",
     "en": "What does math.sqrt(16) give?",
     "ar": "ماذا تعطي math.sqrt(16)؟"
    },
    "options": [
     {
      "fa": "16",
      "en": "16",
      "ar": "16"
     },
     {
      "fa": "8.0",
      "en": "8.0",
      "ar": "8.0"
     },
     {
      "fa": "4.0",
      "en": "4.0",
      "ar": "4.0"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "کار random.seed چیست؟",
     "en": "What does random.seed do?",
     "ar": "ماذا يفعل random.seed؟"
    },
    "options": [
     {
      "fa": "دنبالهٔ اعداد را از نقطهٔ معلوم شروع می‌کند",
      "en": "it starts the number sequence from a known point",
      "ar": "يبدأ تسلسل الأرقام من نقطة معلومة"
     },
     {
      "fa": "اعداد را بزرگ‌تر می‌کند",
      "en": "it makes the numbers bigger",
      "ar": "يجعل الأعداد أكبر"
     },
     {
      "fa": "اعداد را منفی می‌کند",
      "en": "it makes the numbers negative",
      "ar": "يجعل الأعداد سالبة"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "print(sqrt(16))",
    "why": {
     "fa": "قبل از استفاده باید ماژول را باز کنی: import math؛ سپس math.sqrt(16). بدون import پایتون نمی‌داند sqrt چیست و NameError می‌دهد.",
     "en": "You must open the module first: import math; then math.sqrt(16). Without import Python does not know sqrt and gives a NameError.",
     "ar": "يجب فتح الوحدة أولًا: import math؛ ثم math.sqrt(16). بدون import لا يعرف بايثون sqrt ويعطي NameError."
    }
   },
   {
    "bad": "random.randint(6, 1)",
    "why": {
     "fa": "randint اول کران پایین را می‌خواهد بعد کران بالا؛ وقتی شروع از پایان بزرگ‌تر است ValueError می‌گیری. بنویس randint(1, 6).",
     "en": "randint wants the lower bound first then the upper one; when the start is bigger than the end you get a ValueError. Write randint(1, 6).",
     "ar": "تريد randint الحد الأدنى أولًا ثم الأعلى؛ وعندما تكون البداية أكبر من النهاية تحصل على ValueError. اكتب randint(1, 6)."
    }
   }
  ]
 },
 {
  "id": "python-10-project-calculator",
  "library": "python",
  "level": "beginner",
  "order": 10,
  "minutes": 20,
  "tags": [
   "project",
   "calculator"
  ],
  "points": 10,
  "animation": null,
  "title": {
   "fa": "پروژه: ماشین‌حساب ساده",
   "en": "Project: Simple Calculator",
   "ar": "مشروع: آلة حاسبة بسيطة"
  },
  "goal": {
   "fa": "در پایان این درس همهٔ آموخته‌ها را کنار هم می‌گذاری و تابع calc می‌سازی که چهار عمل اصلی را انجام می‌دهد.",
   "en": "By the end of this lesson you will put everything together and build a calc function that performs the four basic operations.",
   "ar": "بنهاية هذا الدرس ستجمع كل ما تعلمته وتبني دالة calc تؤدي العمليات الأربع الأساسية."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "زمانش رسیده که همهٔ چیزهایی که یاد گرفتی را در یک پروژهٔ واقعی کنار هم بگذاری. می‌خواهیم ماشین‌حسابی بسازیم که مثل ماشین‌حساب جیبی‌ات چهار عمل اصلی را بلد باشد. تابع calc سه ورودی می‌گیرد: دو عدد و علامت عمل. داخل آن با if و elif می‌پرسیم کدام عملگر است و جواب را با return پس می‌دهیم.",
     "en": "The time has come to put everything you have learned together in one real project. We want a calculator that knows the four basic operations like your pocket calculator. The calc function takes three inputs: two numbers and the operation sign. Inside, with if and elif we ask which operator it is and give the answer back with return.",
     "ar": "حان الوقت لجمع كل ما تعلمته في مشروع حقيقي واحد. نريد آلة حاسبة تعرف العمليات الأربع الأساسية مثل آلتك الجيبية. تأخذ الدالة calc ثلاثة مدخلات: عددين وعلامة العملية. وداخلها نسأل بـ if و elif أي معامل هو ونعيد الجواب بـ return."
    }
   },
   {
    "t": "code",
    "code": "def calc(a, op, b):\n    if op == '+':\n        return a + b\n    elif op == '-':\n        return a - b\n    elif op == '*':\n        return a * b\n    elif op == '/':\n        return a / b\n    return None\n\nprint(calc(10, '+', 5))\nprint(calc(10, '-', 5))\nprint(calc(10, '*', 5))\nprint(calc(10, '/', 5))",
    "out": "15\n5\n50\n2.0"
   },
   {
    "t": "p",
    "x": {
     "fa": "حالا قدرت واقعی این تابع را ببین: با یک حلقهٔ for می‌توانیم هر چهار عملگر را پشت سر هم روی همان دو عدد امتحان کنیم؛ مثل اینکه روی کاغذ کوچکی همهٔ جواب‌های ممکن را فهرست کنی. در پروژه‌های بزرگ هم همین الگو تکرار می‌شود: یک تابع که کار اصلی را انجام می‌دهد و یک حلقه که آن را بارها صدا می‌زند.",
     "en": "Now see the real power of this function: with a for loop we can test all four operators one after another on the same two numbers, like listing all possible answers on a small piece of paper. Big projects repeat the same pattern: one function doing the main job and a loop calling it many times.",
     "ar": "الآن انظر إلى القوة الحقيقية لهذه الدالة: بحلقة for يمكننا اختبار المعاملات الأربعة واحدًا تلو الآخر على العددين نفسهما، مثل إدراج كل الأجوبة الممكنة على ورقة صغيرة. والمشاريع الكبيرة تكرر النمط نفسه: دالة تقوم بالعمل الأساسي وحلقة تستدعيها مرات عديدة."
    }
   },
   {
    "t": "code",
    "code": "def calc(a, op, b):\n    if op == '+':\n        return a + b\n    elif op == '-':\n        return a - b\n    elif op == '*':\n        return a * b\n    elif op == '/':\n        return a / b\n    return None\n\nfor op in ['+', '-', '*', '/']:\n    print(calc(8, op, 4))",
    "out": "12\n4\n32\n2.0"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: در نسخهٔ نهایی اگر عملگر ناشناخته باشد None برمی‌گردانیم تا برنامه نبند و بعد بتوانی پیام خطای دوستانه نشان بدهی. مهار تقسیم بر صفر هم با یک if تازه، تمرین خوبی برای تو است.",
     "en": "Tip: in the final version we return None for an unknown operator so the program does not close and you can later show a friendly error message. Taming division by zero with a new if is a good exercise for you.",
     "ar": "نصيحة: في النسخة النهائية نعيد None للعملية غير المعروفة كي لا يُغلق البرنامج ويمكنك لاحقًا إظهار رسالة خطأ ودية. وضبط القسمة على الصفر بـ if جديدة تمرين جيد لك."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "تابع calc درس را کامل کن و سه صدا زدن اضافه کن: 12 ضرب در 3، تقسیم 9 بر 2 و جمع 7 با 8. هر سه نتیجه را چاپ کن.",
    "en": "Complete the calc function from the lesson and add three calls: 12 times 3, 9 divided by 2, and 7 plus 8. Print all three results.",
    "ar": "أكمل دالة calc من الدرس وأضف ثلاثة استدعاءات: 12 في 3، و9 مقسومة على 2، و7 زائد 8. اطبع النتائج الثلاث."
   },
   "hint": {
    "fa": "الگوی درس را نگه دار و فقط سه خط print پایانی را با اعداد تازه بنویس.",
    "en": "Keep the pattern from the lesson and write only the three final print lines with the new numbers.",
    "ar": "احتفظ بنمط الدرس واكتب فقط أسطر print الثلاثة الأخيرة بالأرقام الجديدة."
   },
   "starter": "def calc(a, op, b):\n    # چهار عمل را با if و elif بنویس و سه بار صدا بزن و چاپ کن",
   "solution": "def calc(a, op, b):\n    if op == '+':\n        return a + b\n    elif op == '-':\n        return a - b\n    elif op == '*':\n        return a * b\n    elif op == '/':\n        return a / b\n    return None\n\nprint(calc(12, '*', 3))\nprint(calc(9, '/', 2))\nprint(calc(7, '+', 8))",
   "expected": "36\n4.5\n15"
  },
  "quiz": [
   {
    "q": {
     "fa": "تابع calc چند ورودی دارد؟",
     "en": "How many inputs does the calc function take?",
     "ar": "كم عدد مدخلات الدالة calc؟"
    },
    "options": [
     {
      "fa": "2",
      "en": "2",
      "ar": "2"
     },
     {
      "fa": "3",
      "en": "3",
      "ar": "3"
     },
     {
      "fa": "4",
      "en": "4",
      "ar": "4"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در تابع calc، جواب calc(10, \"/\", 5) چیست؟",
     "en": "In the calc function, what is the result of calc(10, \"/\", 5)?",
     "ar": "في الدالة calc، ما نتيجة calc(10, \"/\", 5)؟"
    },
    "options": [
     {
      "fa": "2",
      "en": "2",
      "ar": "2"
     },
     {
      "fa": "5",
      "en": "5",
      "ar": "5"
     },
     {
      "fa": "2.0",
      "en": "2.0",
      "ar": "2.0"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اگر op هیچ‌کدام از چهار علامت نباشد چه برگردانده می‌شود؟",
     "en": "If op is none of the four signs, what is returned?",
     "ar": "إذا لم يكن op أياً من العلامات الأربع، ماذا يُعاد؟"
    },
    "options": [
     {
      "fa": "None",
      "en": "None",
      "ar": "None"
     },
     {
      "fa": "صفر",
      "en": "zero",
      "ar": "صفر"
     },
     {
      "fa": "برنامه خطا می‌دهد",
      "en": "the program errors",
      "ar": "البرنامج يُحدث خطأ"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "print(calc(10, '+', 5))",
    "why": {
     "fa": "قبل از صدا زدن، تابع باید با def تعریف شده باشد؛ وگرنه NameError می‌گیری که می‌گوید calc تعریف نشده است.",
     "en": "Before calling, the function must be defined with def; otherwise you get a NameError saying calc is not defined.",
     "ar": "قبل الاستدعاء يجب تعريف الدالة بـ def؛ وإلا حصلت على NameError يقول إن calc غير معرفة."
    }
   },
   {
    "bad": "calc(10, /, 5)",
    "why": {
     "fa": "علامت عمل باید متن باشد و داخل گیومه بیاید؛ بدون گیومه پایتون آن را کد می‌داند و SyntaxError می‌دهد. بنویس calc(10, \"/\", 5).",
     "en": "The operation sign must be text inside quotes; without quotes Python takes it as code and gives a SyntaxError. Write calc(10, \"/\", 5).",
     "ar": "يجب أن تكون علامة العملية نصًا بين علامتي تنصيص؛ بدونها يعتبرها بايثون كودًا ويعطي SyntaxError. اكتب calc(10, \"/\", 5)."
    }
   }
  ]
 }
]
