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
 },
 {
  "id": "python-00-think",
  "library": "python",
  "level": "beginner",
  "order": 0,
  "minutes": 8,
  "tags": [
   "thinking",
   "algorithms"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://docs.python.org/3/tutorial/index.html",
  "title": {
   "fa": "مثل یک کامپیوتر فکر کن",
   "en": "Think Like a Computer",
   "ar": "فكر مثل الحاسوب"
  },
  "goal": {
   "fa": "در پایان این درس می‌فهمی برنامه‌نویسی یعنی شکستن یک کار بزرگ به قدم‌های کوچک و ترتیب‌دار، و می‌توانی یک الگوریتم چهار قدمی ساده را بنویسی و اجرا کنی.",
   "en": "By the end of this lesson you will understand that programming means breaking a big task into small ordered steps, and you will write and run a simple four-step algorithm.",
   "ar": "بنهاية هذا الدرس ستفهم أن البرمجة تعني تقسيم مهمة كبيرة إلى خطوات صغيرة مرتبة، وستكتب وتنفذ خوارزمية بسيطة من أربع خطوات."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "کامپیوتر مثل یک ربات آشپز است: بسیار سریع است، اما فقط دستورهای دقیق را اجرا می‌کند. اگر بگویی «یک خوراک خوشمزه درست کن» گیج می‌شود؛ اگر بگویی «۱. نان را بردار ۲. پنیر بگذار ۳. تکه کن» دقیقاً همان را انجام می‌دهد. به این فهرست قدم‌های مرتب، الگوریتم می‌گوییم. برنامه‌نویسی یعنی نوشتن الگوریتم به زبانی که کامپیوتر می‌فهمد.",
     "en": "A computer is like a cooking robot: very fast, but it only follows exact instructions. If you say 'make me something tasty' it gets confused; if you say '1. take the bread 2. add the cheese 3. cut it' it does exactly that. Such an ordered list of steps is called an algorithm. Programming means writing an algorithm in a language the computer understands.",
     "ar": "الحاسوب مثل روبوت طبخ: سريع جدًا لكنه ينفذ التعليمات الدقيقة فقط. إذا قلت له «اصنع لي شيئًا لذيذًا» يشوش؛ لكن إذا قلت «١. خذ الخبز ٢. أضف الجبن ٣. قطّعه» فهو يفعل ذلك بالضبط. تسمى قائمة الخطوات المرتبة هذه خوارزمية. والبرمجة تعني كتابة الخوارزمية بلغة يفهمها الحاسوب."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "در این دوره با زبان پایتون آشنا می‌شویم؛ زبانی که متنش شبیه انگلیسی ساده است و برای شروع عالی است. مسیر ما چهار ایستگاه دارد: اول پایتون پایه، بعد NumPy برای محاسبه‌های سریع، بعد Pandas برای کار با جدول‌ها و در آخر Matplotlib برای رسم نمودار. همین امروز اولین قدم را برمی‌داریم.",
     "en": "In this course we get to know Python, a language whose text looks like simple English and is perfect for starting out. Our journey has four stations: first Python basics, then NumPy for fast calculation, then Pandas for working with tables and finally Matplotlib for drawing charts. Today we take the first step.",
     "ar": "في هذه الدورة سنتعرف على لغة بايثون؛ لغة نصها يشبه الإنجليزية البسيطة وهي مثالية للبداية. رحلتنا لها أربع محطات: أولاً أساسيات بايثون، ثم NumPy للحساب السريع، ثم Pandas للعمل مع الجداول وأخيرًا Matplotlib لرسم البيانات. اليوم نأخذ الخطوة الأولى."
    }
   },
   {
    "t": "code",
    "code": "steps = ['read the problem', 'break it into pieces', 'solve each piece', 'check the answer']\nfor i, s in enumerate(steps, 1):\n    print(i, s)",
    "out": "1 read the problem\n2 break it into pieces\n3 solve each piece\n4 check the answer"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: ترتیب قدم‌ها مهم است! اگر در آشپزی «تکه کن» را قبل از «نان را بردار» اجرا کنی، دست خالی‌ات را تکه‌تکه می‌کنی. کامپیوتر قدم‌ها را دقیقاً به همان ترتیبی که نوشته شده اجرا می‌کند.",
     "en": "Tip: the order of steps matters! If in cooking you run 'cut it' before 'take the bread', you chop your empty hands. The computer executes the steps exactly in the order they are written.",
     "ar": "نصيحة: ترتيب الخطوات مهم! إذا نفذت «قطّعه» قبل «خذ الخبز» في الطبخ فستقطع يديك الفارغة. الحاسوب ينفذ الخطوات بالترتيب المكتوب تمامًا."
    }
   },
   {
    "t": "code",
    "code": "n = 3\nprint('before doubling:', n)\nn = n * 2\nprint('after doubling:', n)",
    "out": "before doubling: 3\nafter doubling: 6"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "الگوریتم ساندویچ‌سازی را کامل کن: فهرست steps در کد هست؛ با یک حلقه هر قدم را شماره‌دار چاپ کن. خروجی باید سه خط با شماره باشد.",
    "en": "Complete the sandwich algorithm: the steps list is in the code; print each step numbered with a loop. The output must be three numbered lines.",
    "ar": "أكمل خوارزمية إعداد الساندويش: قائمة steps موجودة في الكود؛ اطبع كل خطوة مرقمة بحلقة. يجب أن يكون الناتج ثلاثة أسطر مرقمة."
   },
   "starter": "steps = ['get the bread', 'add the cheese', 'enjoy!']\n# print each step with its number: 1, 2, 3\n",
   "hint": {
    "fa": "از enumerate(steps, 1) استفاده کن تا شماره کنار اسم بیاید و با print بچاپش.",
    "en": "Use enumerate(steps, 1) to pair each number with the name, then print them.",
    "ar": "استخدم enumerate(steps, 1) لربط الرقم بالاسم ثم اطبعهما."
   },
   "solution": "steps = ['get the bread', 'add the cheese', 'enjoy!']\nfor i, s in enumerate(steps, 1):\n    print(i, s)",
   "expected": "1 get the bread\n2 add the cheese\n3 enjoy!"
  },
  "quiz": [
   {
    "q": {
     "fa": "الگوریتم چیست؟",
     "en": "What is an algorithm?",
     "ar": "ما هي الخوارزمية؟"
    },
    "options": [
     {
      "fa": "فهرستی از قدم‌های مرتب برای انجام یک کار",
      "en": "an ordered list of steps to do a task",
      "ar": "قائمة خطوات مرتبة لإنجاز مهمة"
     },
     {
      "fa": "یک نوع کامپیوتر گران‌قیمت",
      "en": "an expensive type of computer",
      "ar": "نوع مكلف من الحواسيب"
     },
     {
      "fa": "نام زبان برنامه‌نویسی پایتون",
      "en": "the name of the Python language",
      "ar": "اسم لغة بايثون"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اگر دستورهای مبهم به کامپیوتر بدهیم چه می‌شود؟",
     "en": "What happens if we give the computer vague instructions?",
     "ar": "ماذا يحدث إذا أعطينا الحاسوب تعليمات غامضة؟"
    },
    "options": [
     {
      "fa": "خودش حدس می‌زند و کار را درست انجام می‌دهد",
      "en": "it guesses and does the task right by itself",
      "ar": "يخمن وينجز المهمة بنفسه"
     },
     {
      "fa": "نمی‌تواند درست اجرا کند؛ باید قدم‌ها دقیق و مرتب باشند",
      "en": "it cannot run properly; steps must be exact and ordered",
      "ar": "لا يستطيع التنفيذ؛ يجب أن تكون الخطوات دقيقة ومرتبة"
     },
     {
      "fa": "کامپیوتر خاموش می‌شود",
      "en": "the computer shuts down",
      "ar": "يُغلق الحاسوب"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در کد بالا بعد از اجرای n = n * 2 مقدار n چند است اگر اول 3 بود؟",
     "en": "In the code above, after running n = n * 2, what is n if it started as 3?",
     "ar": "في الكود أعلاه، بعد تنفيذ n = n * 2، كم تصبح n إذا كانت 3؟"
    },
    "options": [
     {
      "fa": "3",
      "en": "3",
      "ar": "3"
     },
     {
      "fa": "6",
      "en": "6",
      "ar": "6"
     },
     {
      "fa": "9",
      "en": "9",
      "ar": "9"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "گفتن هدف کلی به جای قدم‌های دقیق",
    "why": {
     "fa": "کامپیوتر از جملاتی مثل «یک بازی بساز» سر درنمی‌آورد؛ باید قدم‌ها را کوچک، دقیق و مرتب بنویسی تا کامپیوتر بتواند اجرا کند.",
     "en": "The computer cannot understand sentences like 'build a game'; write small, exact, ordered steps it can execute.",
     "ar": "لا يفهم الحاسوب جملاً مثل «اصنع لعبة»؛ اكتب خطوات صغيرة دقيقة مرتبة ليستطيع تنفيذها."
    }
   }
  ]
 },
 {
  "id": "python-11-while",
  "library": "python",
  "level": "beginner",
  "order": 11,
  "minutes": 12,
  "tags": [
   "loops",
   "while"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://docs.python.org/3/reference/compound_stmts.html#while",
  "title": {
   "fa": "حلقهٔ while: تا وقتی که…",
   "en": "while Loops: As Long As...",
   "ar": "حلقة while: طالما..."
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی با while کاری را چند بار تکرار کنی، شرط توقف بگذاری و حلقهٔ بی‌نهایت را بشناسی تا برنامه‌ات قفل نکند.",
   "en": "By the end of this lesson you can repeat work with while, set a stopping condition and recognize infinite loops before they freeze your program.",
   "ar": "بنهاية هذا الدرس ستستطيع التكرار باستخدام while، ووضع شرط التوقف، والتعرف على الحلقة اللانهائية قبل أن تجمد برنامجك."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "while یعنی «تا وقتی که شرط درست است، ادامه بده». مثل شستن ظرف‌ها: تا وقتی که ظرفی در سینک مانده، بشور؛ وقتی سینک خالی شد، بایست. شرطِ حلقه یک عبارت درست/غلط است و هر بار قبل از هر دور، دوباره چک می‌شود.",
     "en": "while means 'as long as the condition is True, keep going'. Like washing dishes: as long as there is a dish in the sink, keep washing; when the sink is empty, stop. The loop condition is a True/False expression checked again before every turn.",
     "ar": "while تعني «طالما الشرط صحيح، استمر». مثل غسل الأطباق: طالما هناك طبق في الحوض، اغسل؛ وعندما يفرغ الحوض، توقف. شرط الحلقة تعبير صحيح/خطأ يُفحص قبل كل دورة."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "خطر بزرگ while این است که اگر شرط هیچ‌وقت غلط نشود، حلقه برای همیشه می‌چرخد و برنامه قفل می‌کند؛ به این می‌گویند حلقهٔ بی‌نهایت. برای جلوگیری، همیشه داخل حلقه چیزی باید تغییر کند که به شرط نزدیک شود؛ مثل count = count - 1 که شمارنده را کم می‌کند.",
     "en": "The big danger of while is that if the condition never becomes False, the loop spins forever and the program freezes; that is an infinite loop. To avoid it, something inside the loop must change toward the condition — like count = count - 1, which lowers the counter.",
     "ar": "الخطر الكبير لـ while هو أنه إذا لم يصبح الشرط خاطئًا أبدًا فستدور الحلقة للأبد ويتجمد البرنامج؛ هذه هي الحلقة اللانهائية. لتجنبها يجب أن يتغير شيء داخل الحلقة نحو الشرط، مثل count = count - 1 التي تخفض العداد."
    }
   },
   {
    "t": "code",
    "code": "count = 3\nwhile count > 0:\n    print(count)\n    count = count - 1\nprint('Liftoff!')",
    "out": "3\n2\n1\nLiftoff!"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: خط بعد از while با چهار فاصله تورفتگی دارد؛ این تورفتگی به پایتون می‌گوید کدام خط‌ها «داخل حلقه» هستند. اگر تورفتگی را فراموش کنی، IndentationError می‌گیری.",
     "en": "Tip: the line after while is indented by four spaces; the indentation tells Python which lines are 'inside' the loop. Forget it and you get an IndentationError.",
     "ar": "نصيحة: السطر بعد while مزاح بأربع مسافات؛ الإزاحة تخبر بايثون أي الأسطر داخل الحلقة. إذا نسيتها حصلت على IndentationError."
    }
   },
   {
    "t": "code",
    "code": "total = 0\nnum = 1\nwhile total < 20:\n    total = total + num\n    num = num + 1\nprint('total:', total)\nprint('last added:', num - 1)",
    "out": "total: 21\nlast added: 6"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با while شمارش معکوس از ۵ تا ۱ بساز و بعد از حلقه بنویس Go! — هر عدد در یک خط.",
    "en": "Build a countdown from 5 to 1 with while, then print Go! after the loop — one number per line.",
    "ar": "ابنِ عدًا تنازليًا من 5 إلى 1 باستخدام while، ثم اطبع Go! بعد الحلقة — كل رقم في سطر."
   },
   "starter": "n = 5\n# while n is greater than 0: print it and decrease it\n# after the loop print 'Go!'\n",
   "hint": {
    "fa": "شرط while n > 0 است؛ داخل حلقه n را چاپ کن و بعد n = n - 1 بنویس.",
    "en": "The condition is while n > 0; inside the loop print n and then write n = n - 1.",
    "ar": "الشرط هو while n > 0؛ داخل الحلقة اطبع n ثم اكتب n = n - 1."
   },
   "solution": "n = 5\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint('Go!')",
   "expected": "5\n4\n3\n2\n1\nGo!"
  },
  "quiz": [
   {
    "q": {
     "fa": "حلقهٔ while چه زمانی متوقف می‌شود؟",
     "en": "When does a while loop stop?",
     "ar": "متى تتوقف حلقة while؟"
    },
    "options": [
     {
      "fa": "وقتی شرط آن False شود",
      "en": "when its condition becomes False",
      "ar": "عندما يصبح شرطها خطأ"
     },
     {
      "fa": "وقتی دقیقاً ده بار بچرخد",
      "en": "after exactly ten turns",
      "ar": "بعد عشر دورات بالضبط"
     },
     {
      "fa": "هرگز متوقف نمی‌شود",
      "en": "it never stops",
      "ar": "لا تتوقف أبدًا"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "حلقهٔ بی‌نهایت از کجا می‌آید؟",
     "en": "Where does an infinite loop come from?",
     "ar": "من أين تأتي الحلقة اللانهائية؟"
    },
    "options": [
     {
      "fa": "وقتی شرط هیچ‌وقت غلط نشود",
      "en": "when the condition never becomes False",
      "ar": "عندما لا يصبح الشرط خاطئًا أبدًا"
     },
     {
      "fa": "وقتی از print استفاده کنیم",
      "en": "when we use print",
      "ar": "عندما نستخدم print"
     },
     {
      "fa": "وقتی متغیر عدد اعشاری باشد",
      "en": "when a variable is a decimal number",
      "ar": "عندما يكون المتغير عددًا عشريًا"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در کد دوم درس، آخرین عددی که به total اضافه شد چه بود؟",
     "en": "In the second code block of this lesson, which number was added to total last?",
     "ar": "في الكتلة الثانية من هذا الدرس، ما هو آخر رقم أضيف إلى total؟"
    },
    "options": [
     {
      "fa": "5",
      "en": "5",
      "ar": "5"
     },
     {
      "fa": "6",
      "en": "6",
      "ar": "6"
     },
     {
      "fa": "21",
      "en": "21",
      "ar": "21"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "while count > 0:\n    print(count)",
    "why": {
     "fa": "count هیچ‌وقت کم نمی‌شود، پس شرط همیشه درست می‌ماند و برنامه قفل می‌کند؛ داخل حلقه باید count = count - 1 بنویسی.",
     "en": "count is never decreased so the condition stays True forever and the program freezes; you must write count = count - 1 inside the loop.",
     "ar": "لا ينقص count أبدًا فيبقى الشرط صحيحًا للأبد ويتجمد البرنامج؛ يجب أن تكتب count = count - 1 داخل الحلقة."
    }
   },
   {
    "bad": "while count > 0:\nprint(count)",
    "why": {
     "fa": "خطوط داخل حلقه باید تورفتگی داشته باشند؛ بدون تورفتگی پایتون نمی‌فهمد چه چیزی داخل حلقه است و IndentationError می‌دهد.",
     "en": "Lines inside a loop must be indented; without indentation Python cannot tell what is inside the loop and raises IndentationError.",
     "ar": "يجب إزاحة الأسطر داخل الحلقة؛ بدون إزاحة لا يفهم بايثون ما داخل الحلقة ويعطي IndentationError."
    }
   }
  ]
 },
 {
  "id": "python-12-for-range",
  "library": "python",
  "level": "beginner",
  "order": 12,
  "minutes": 12,
  "tags": [
   "loops",
   "for",
   "range"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://docs.python.org/3/library/stdtypes.html#range",
  "title": {
   "fa": "حلقهٔ for و range",
   "en": "for Loops and range",
   "ar": "حلقة for والدالة range"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی با for و range روی دنباله‌ای از اعداد حرکت کنی، جدول ضرب بسازی و جمع ۱ تا ۱۰۰ را در دو خط حساب کنی.",
   "en": "By the end of this lesson you can walk through a sequence of numbers with for and range, build a multiplication table and sum 1 to 100 in two lines.",
   "ar": "بنهاية هذا الدرس ستستطيع المرور على سلسلة أرقام باستخدام for و range، وبناء جدول ضرب، وجمع الأرقام من 1 إلى 100 في سطرين."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی از قبل می‌دانی چند بار می‌خواهی تکرار کنی، for با range دوست توست. range(1, 6) یعنی اعداد ۱ تا ۵؛ عدد دوم هرگز شامل نمی‌شود، مثل دروازه‌ای که قبل از رسیدن به عدد دوم بسته می‌شود. for مثل معلمی است که هر عدد را یکی‌یکی به دست می‌دهد.",
     "en": "When you already know how many times to repeat, for with range is your friend. range(1, 6) means the numbers 1 to 5; the second number is never included, like a gate that closes right before reaching it. for is like a teacher handing out the numbers one by one.",
     "ar": "عندما تعرف مسبقًا عدد المرات المطلوب تكرارها فأن for مع range صديقك. range(1, 6) تعني الأرقام من 1 إلى 5؛ الرقم الثاني غير مشمول أبدًا، مثل بوابة تغلق قبل الوصول إليه. و for مثل معلم يوزع الأرقام واحدًا تلو الآخر."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "range سه حالت دارد: range(5) از صفر شروع می‌کند، range(3, 12) از ۳ تا ۱۱ می‌رود و پارامتر سوم قدم است؛ range(3, 12, 3) یعنی ۳، ۶، ۹. با for می‌توانی روی هر چیز قابل‌شماری حرکت کنی: رشته‌ها، فهرست‌ها و range.",
     "en": "range has three forms: range(5) starts from zero, range(3, 12) goes from 3 to 11 and the third parameter is the step; range(3, 12, 3) gives 3, 6, 9. With for you can walk over anything countable: strings, lists and range.",
     "ar": "لـ range ثلاث حالات: range(5) تبدأ من الصفر، و range(3, 12) تمضي من 3 إلى 11، والمعامل الثالث هو الخطوة؛ range(3, 12, 3) تعطي 3 و6 و9. وباستخدام for يمكنك المرور على كل ما يمكن عده: النصوص والقوائم وrange."
    }
   },
   {
    "t": "code",
    "code": "for i in range(1, 6):\n    print(i, i * i)",
    "out": "1 1\n2 4\n3 9\n4 16\n5 25"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: جمع همهٔ اعداد ۱ تا ۱۰۰ برابر ۵۰۵۰ است — همان حکایتی که گاوسی در مدرسه حل کرد. کامپیوتر این را در یک چشم به هم زدن حساب می‌کند.",
     "en": "Tip: the sum of all numbers 1 to 100 equals 5050 — the famous school problem Gauss solved. A computer computes it in a blink.",
     "ar": "نصيحة: مجموع الأرقام من 1 إلى 100 يساوي 5050 — المسألة المدرسية الشهيرة التي حلها غاوس. الحاسوب يحسبها في لمح البصر."
    }
   },
   {
    "t": "code",
    "code": "print(list(range(3, 12, 3)))\ntotal = 0\nfor x in range(1, 101):\n    total = total + x\nprint(total)",
    "out": "[3, 6, 9]\n5050"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "جمع مربع‌های اعداد ۱ تا ۵ را با for و range حساب کن (۱+۴+۹+۱۶+۲۵) و نتیجه را چاپ کن.",
    "en": "Compute the sum of squares from 1 to 5 with for and range (1+4+9+16+25) and print the result.",
    "ar": "احسب مجموع مربعات الأرقام من 1 إلى 5 باستخدام for و range (1+4+9+16+25) واطبع النتيجة."
   },
   "starter": "total = 0\n# loop over range(1, 6) and add each square to total\n# then print total\n",
   "hint": {
    "fa": "داخل حلقه بنویس total = total + i * i و بعد از حلقه print(total) کن.",
    "en": "Inside the loop write total = total + i * i, then print(total) after the loop.",
    "ar": "داخل الحلقة اكتب total = total + i * i ثم اطبع print(total) بعدها."
   },
   "solution": "total = 0\nfor i in range(1, 6):\n    total = total + i * i\nprint(total)",
   "expected": "55"
  },
  "quiz": [
   {
    "q": {
     "fa": "range(1, 6) کدام اعداد را می‌دهد؟",
     "en": "Which numbers does range(1, 6) give?",
     "ar": "ما الأرقام التي تعطيها range(1, 6)؟"
    },
    "options": [
     {
      "fa": "۱ تا ۶ شامل هر دو",
      "en": "1 to 6 including both ends",
      "ar": "من 1 إلى 6 شامل الطرفين"
     },
     {
      "fa": "۱ تا ۵ (عدد دوم شامل نیست)",
      "en": "1 to 5 (second number not included)",
      "ar": "من 1 إلى 5 (الرقم الثاني غير مشمول)"
     },
     {
      "fa": "۰ تا ۵",
      "en": "0 to 5",
      "ar": "من 0 إلى 5"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "range(3, 12, 3) چه دنباله‌ای می‌سازد؟",
     "en": "What sequence does range(3, 12, 3) build?",
     "ar": "ما هي السلسلة التي تبنيها range(3, 12, 3)؟"
    },
    "options": [
     {
      "fa": "۳، ۶، ۹",
      "en": "3, 6, 9",
      "ar": "3 و6 و9"
     },
     {
      "fa": "۳ تا ۱۲ تک‌به‌تک",
      "en": "3 to 12 one by one",
      "ar": "من 3 إلى 12 واحدًا تلو الآخر"
     },
     {
      "fa": "۱۲ بار عدد ۳",
      "en": "the number 3 twelve times",
      "ar": "الرقم 3 اثنتي عشرة مرة"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "جمع ۱ تا ۱۰۰ چند می‌شود؟",
     "en": "What is the sum of 1 to 100?",
     "ar": "ما هو مجموع الأرقام من 1 إلى 100؟"
    },
    "options": [
     {
      "fa": "1000",
      "en": "1000",
      "ar": "1000"
     },
     {
      "fa": "5050",
      "en": "5050",
      "ar": "5050"
     },
     {
      "fa": "500",
      "en": "500",
      "ar": "500"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "for i in range(1, 6)\nprint(i)",
    "why": {
     "fa": "بعد از for باید دونقطه : بگذاری و خط بعد تورفتگی داشته باشد؛ وگرنه SyntaxError می‌گیری.",
     "en": "A for line needs a colon at the end and the next line must be indented; otherwise you get a SyntaxError.",
     "ar": "سطر for يحتاج نقطتين رأسيتين في النهاية والسطر التالي يجب أن يكون مزاحًا؛ وإلا حصلت على SyntaxError."
    }
   },
   {
    "bad": "for i in range(1, 6, 0):\n    print(i)",
    "why": {
     "fa": "قدم صفر یعنی هیچ پیشرفتی نیست؛ پایتون با ValueError توقف می‌کند چون حلقه هیچ‌وقت جلو نمی‌رود.",
     "en": "A step of zero means no progress; Python raises ValueError because the loop can never advance.",
     "ar": "الخطوة الصفرية تعني لا تقدم؛ يرفع بايثون ValueError لأن الحلقة لا يمكن أن تتقدم أبدًا."
    }
   }
  ]
 },
 {
  "id": "python-13-strings",
  "library": "python",
  "level": "beginner",
  "order": 13,
  "minutes": 12,
  "tags": [
   "strings",
   "text"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://docs.python.org/3/library/string.html",
  "title": {
   "fa": "رشته‌ها: کار با متن",
   "en": "Strings: Working with Text",
   "ar": "النصوص: العمل مع السلاسل"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی حرف‌های یک رشته را با اندیس برداری کنی، طولش را بگیری، بزرگش کنی و با f-string جمله بسازی.",
   "en": "By the end of this lesson you can pick letters of a string by index, measure its length, uppercase it and build sentences with f-strings.",
   "ar": "بنهاية هذا الدرس ستستطيع أخذ حروف النص بالفهرس، وقياس طوله، وكبيرته، وبناء جملاً بـ f-string."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "رشته یعنی زنجیره‌ای از حرف‌ها که با گیومه نوشته می‌شود. هر حرف یک شماره دارد: اندیس. نکتهٔ جالب: شمردن از صفر شروع می‌شود، پس word[0] حرف اول است؛ و اندیس منفی از آخر می‌شمارد، پس word[-1] حرف آخر است. مثل پلاک ماشین که هر خانه جای خودش را دارد.",
     "en": "A string is a chain of letters written inside quotes. Every letter has a number: the index. Fun fact: counting starts at zero, so word[0] is the first letter; and a negative index counts from the end, so word[-1] is the last letter. Like a license plate where every slot has its place.",
     "ar": "السلسلة هي صف من الحروف تُكتب بين علامتي تنصيص. لكل حرف رقم: الفهرس. معلومة ممتعة: العد يبدأ من الصفر، لذا word[0] هي الحرف الأول؛ والفهرس السالب يعد من النهاية، فـ word[-1] هي الحرف الأخير. مثل لوحة سيارة كل خانة منها لها مكانها."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "رشته‌ها خودشان تغییر نمی‌کنند؛ متدها مثل upper() یک نسخهٔ بزرگ‌شده برمی‌گردانند. با len() طول را می‌گیری و با count() دنبال تعداد یک حرف می‌گردی. برای ترکیب متن و عدد، f-string بهترین دوست توست: داخل آکولاد متغیر می‌گذاری و پایتون خودش متن و عدد را قشنگ کنار هم می‌چیند.",
     "en": "Strings never change themselves; methods like upper() return a new uppercased copy. len() gives the length and count() searches how many times a letter appears. To combine text and numbers, f-strings are your best friend: put variables inside braces and Python lays text and numbers together nicely.",
     "ar": "السلاسل لا تغير نفسها أبدًا؛ الدوال مثل upper() تعيد نسخة كبيرة جديدة. len() تعطيك الطول و count() تبحث كم مرة يظهر الحرف. ولدمج النص والأرقام، f-string هي صديقك الأفضل: ضع المتغيرات بين الأقواس المعقوفة وسيصف بايثون النص والأرقام معًا بشكل جميل."
    }
   },
   {
    "t": "code",
    "code": "word = 'python'\nprint(word[0])\nprint(word[-1])\nprint(len(word))\nprint(word.upper())",
    "out": "p\nn\n6\nPYTHON"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: رشته‌ها غیرقابل‌تغییرند (immutable). اگر بنویسی word[0] = 'P' پایتون TypeError می‌دهد؛ باید یک رشتهٔ جدید بسازی.",
     "en": "Tip: strings are immutable. Writing word[0] = 'P' raises TypeError in Python; you must build a new string instead.",
     "ar": "نصيحة: السلاسل غير قابلة للتغيير. كتابة word[0] = 'P' ترفع TypeError في بايثون؛ يجب أن تبني سلسلة جديدة بدلًا من ذلك."
    }
   },
   {
    "t": "code",
    "code": "name = 'Sara'\nage = 12\nprint(f'{name} is {age} years old')\nprint('ka' * 3)\nprint('python'.count('t'))",
    "out": "Sara is 12 years old\nkakaka\n1"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "برای رشتهٔ programming سه چیز چاپ کن: طول آن، حرف اول و حرف آخر — هر کدام در یک خط.",
    "en": "For the string programming print three things: its length, the first letter and the last letter — one per line.",
    "ar": "للسلسلة programming اطبع ثلاثة أشياء: طولها، أول حرف وآخر حرف — كل واحد في سطر."
   },
   "starter": "word = 'programming'\n# print: len(word), word[0], word[-1]\n",
   "hint": {
    "fa": "سه بار print بنویس: print(len(word))، بعد word[0] و در آخر word[-1].",
    "en": "Write three prints: print(len(word)), then word[0] and finally word[-1].",
    "ar": "اكتب ثلاث مرات print: أولاً print(len(word))، ثم word[0] وأخيرًا word[-1]."
   },
   "solution": "word = 'programming'\nprint(len(word))\nprint(word[0])\nprint(word[-1])",
   "expected": "11\np\ng"
  },
  "quiz": [
   {
    "q": {
     "fa": "word = 'python'؛ خروجی word[1] چیست؟",
     "en": "With word = 'python', what is word[1]?",
     "ar": "مع word = 'python'، ما هي word[1]؟"
    },
    "options": [
     {
      "fa": "p",
      "en": "p",
      "ar": "p"
     },
     {
      "fa": "y",
      "en": "y",
      "ar": "y"
     },
     {
      "fa": "t",
      "en": "t",
      "ar": "t"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "اندیس -1 در رشته به چه معناست؟",
     "en": "What does index -1 mean in a string?",
     "ar": "ماذا يعني الفهرس -1 في السلسلة؟"
    },
    "options": [
     {
      "fa": "حرف اول",
      "en": "the first letter",
      "ar": "الحرف الأول"
     },
     {
      "fa": "حرف آخر",
      "en": "the last letter",
      "ar": "الحرف الأخير"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "it raises an error",
      "ar": "يرفع خطأ"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "چگونه یک عدد را وسط متن چاپ کنیم؟",
     "en": "How do we print a number in the middle of text?",
     "ar": "كيف نطبع رقمًا في وسط النص؟"
    },
    "options": [
     {
      "fa": "با f-string و آکولاد",
      "en": "with an f-string and braces",
      "ar": "بـ f-string والأقواس المعقوفة"
     },
     {
      "fa": "با ضرب رشته در عدد",
      "en": "by multiplying the string by the number",
      "ar": "بضرب السلسلة في الرقم"
     },
     {
      "fa": "نمی‌شود؛ متن و عدد قاطعند",
      "en": "it is impossible; text and numbers never mix",
      "ar": "مستحيل؛ النص والأرقام لا تختلط"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "word = 'python'\nprint(word[10])",
    "why": {
     "fa": "اندیس از ۰ تا ۵ مجاز است (طول ۶)؛ اندیس ۱۰ بیرون از رشته است و IndexError می‌دهد.",
     "en": "Valid indexes are 0 to 5 (length 6); index 10 is outside the string and raises IndexError.",
     "ar": "الفهارس الصحيحة من 0 إلى 5 (الطول 6)؛ الفهرس 10 خارج السلسلة ويرفع IndexError."
    }
   },
   {
    "bad": "age = 12\nprint('age: ' + age)",
    "why": {
     "fa": "متن و عدد با + جمع نمی‌شوند؛ TypeError می‌گیری. یا age = str(age) کن یا از f-string استفاده کن: print(f'age: {age}').",
     "en": "Text and numbers cannot be added with +; you get TypeError. Either convert with str(age) or use an f-string: print(f'age: {age}').",
     "ar": "لا يمكن جمع النص والأرقام بـ +؛ ستحصل على TypeError. إما حوّل بـ str(age) أو استخدم f-string: print(f'age: {age}')."
    }
   }
  ]
 },
 {
  "id": "python-14-print-input",
  "library": "python",
  "level": "beginner",
  "order": 14,
  "minutes": 10,
  "tags": [
   "print",
   "input",
   "conversion"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://docs.python.org/3/library/functions.html#print",
  "title": {
   "fa": "print و input: حرف زدن با برنامه",
   "en": "print and input: Talking to Your Program",
   "ar": "print و input: الحديث مع برنامجك"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی خروجی را با print قشنگ‌سازی کنی، ورودی کاربر را با input بگیری و متن را به عدد تبدیل کنی.",
   "en": "By the end of this lesson you can beautify output with print, take user input with input and convert text to numbers.",
   "ar": "بنهاية هذا الدرس ستستطيع تجميل المخرجات بـ print، وأخذ مدخلات المستخدم بـ input، وتحويل النص إلى أرقام."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "print چند کارت بازی دارد: با کاما چند چیز را کنار هم می‌چاپد و خودش فاصله می‌گذارد؛ با sep فاصلهٔ بین اجزا را عوض می‌کنی و با end کاری می‌کنی که خط تمام نشود. در همین سایت دکمهٔ Run از Pyodide استفاده می‌کند و ورودی کیبورد ندارد؛ در دفترچه‌های محلی، input('سؤال') یک متن از کاربر می‌گیرد.",
     "en": "print has several cards up its sleeve: with a comma it prints several things side by side and adds spaces itself; sep changes the separator between parts and end stops the line break. On this site the Run button uses Pyodide which has no keyboard input; in local notebooks, input('question') reads text from the user.",
     "ar": "لـ print أكثر من ورقة: بالفاصلة يطبع عدة أشياء جنبًا إلى جنب ويضع المسافات بنفسه؛ و sep يغير الفاصل بين الأجزاء، و end يمنع كسر السطر. في هذا الموقع زر التنفيذ يستخدم Pyodide ولا يوجد إدخال لوحة مفاتيح؛ في الدفاتر المحلية تقرأ input('سؤال') نصًا من المستخدم."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "نکتهٔ طلایی: input همیشه متن می‌دهد، حتی اگر کاربر عدد بنویسد! پس اگر بخواهی با آن حساب کنی، اول باید با int() یا float() تبدیلش کنی. این تبدیل را casting می‌گویند و سر سفر هر برنامهٔ واقعی گذاشته شده است.",
     "en": "Golden rule: input always gives text, even if the user typed a number! So to do math with it you must first convert it with int() or float(). This conversion is called casting and appears in almost every real program.",
     "ar": "القاعدة الذهبية: input تعطي نصًا دائمًا، حتى إذا كتب المستخدم رقمًا! لذا للقيام بالحساب عليها يجب أولاً تحويلها بـ int() أو float(). يسمى هذا التحويل casting وهو موجود في كل برنامج حقيقي تقريبًا."
    }
   },
   {
    "t": "code",
    "code": "name = 'Ali'\nprint('Hello', name)\nprint('score:', 18, 'level:', 2, sep=' | ')",
    "out": "Hello Ali\nscore: | 18 | level: | 2"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: در playground این سایت اگر input لازم داری، مقدار را در یک متغیر از پیش بگذار — مثل name = 'Ali' — و در اپ واقعی خودت آن را با input() عوض کن.",
     "en": "Tip: in this site's playground, if you need input, put the value into a variable beforehand — like name = 'Ali' — and swap it for input() in your own real app.",
     "ar": "نصيحة: في ملعب هذا الموقع إذا احتجت إدخالًا، ضع القيمة في متغير مسبقًا — مثل name = 'Ali' — واستبدلها بـ input() في تطبيقك الحقيقي."
    }
   },
   {
    "t": "code",
    "code": "text = '25'\nnumber = int(text)\nprint(number + 5)\nprint(type(text), type(number))",
    "out": "30\n<class 'str'> <class 'int'>"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "اسم «Dara» و سن متنی «12» داده شده؛ سن را به عدد تبدیل کن و با یک f-string چاپ کن: Dara is 12 years old",
    "en": "Given the name 'Dara' and the textual age '12', convert the age to a number and print with one f-string: Dara is 12 years old",
    "ar": "بالنظر إلى الاسم 'Dara' والعمر النصي '12'، حوّل العمر إلى رقم واطبع بـ f-string واحدة: Dara is 12 years old"
   },
   "starter": "name = 'Dara'\nage_text = '12'\n# 1) convert age_text to an int named age\n# 2) print f'{name} is {age} years old'\n",
   "hint": {
    "fa": "age = int(age_text) و بعد print(f'{name} is {age} years old').",
    "en": "age = int(age_text) and then print(f'{name} is {age} years old').",
    "ar": "age = int(age_text) ثم print(f'{name} is {age} years old')."
   },
   "solution": "name = 'Dara'\nage_text = '12'\nage = int(age_text)\nprint(f'{name} is {age} years old')",
   "expected": "Dara is 12 years old"
  },
  "quiz": [
   {
    "q": {
     "fa": "خروجی input() همیشه از چه نوعی است؟",
     "en": "What type does input() always return?",
     "ar": "ما نوع مخرج input() دائمًا؟"
    },
    "options": [
     {
      "fa": "int",
      "en": "int",
      "ar": "int"
     },
     {
      "fa": "str",
      "en": "str",
      "ar": "str"
     },
     {
      "fa": "float",
      "en": "float",
      "ar": "float"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "print('a', 'b', sep='-') چه چاپ می‌کند؟",
     "en": "What does print('a', 'b', sep='-') print?",
     "ar": "ماذا تطبع print('a', 'b', sep='-')؟"
    },
    "options": [
     {
      "fa": "a b",
      "en": "a b",
      "ar": "a b"
     },
     {
      "fa": "a-b",
      "en": "a-b",
      "ar": "a-b"
     },
     {
      "fa": "ab",
      "en": "ab",
      "ar": "ab"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "کدام خط عدد متنی '25' را به عدد تبدیل می‌کند؟",
     "en": "Which line converts the textual number '25' to a number?",
     "ar": "أي سطر يحول الرقم النصي '25' إلى رقم؟"
    },
    "options": [
     {
      "fa": "n = str('25')",
      "en": "n = str('25')",
      "ar": "n = str('25')"
     },
     {
      "fa": "n = int('25')",
      "en": "n = int('25')",
      "ar": "n = int('25')"
     },
     {
      "fa": "n = '25' + 0",
      "en": "n = '25' + 0",
      "ar": "n = '25' + 0"
     }
    ],
    "answer": 1
   }
  ],
  "errors": [
   {
    "bad": "age = input()\nprint(age + 1)",
    "why": {
     "fa": "age یک متن است؛ متن + عدد TypeError می‌دهد. اول age = int(age) کن بعد جمع کن.",
     "en": "age is text; text + number raises TypeError. First do age = int(age), then add.",
     "ar": "age نص؛ نص + رقم يرفع TypeError. أولاً اجعل age = int(age) ثم اجمع."
    }
   },
   {
    "bad": "n = int('12.5')",
    "why": {
     "fa": "int فقط از متن عدد کامل می‌سازد؛ برای اعشار از float('12.5') استفاده کن.",
     "en": "int only builds whole numbers from text; for decimals use float('12.5').",
     "ar": "int تبني أرقامًا صحيحة فقط من النص؛ للعشرية استخدم float('12.5')."
    }
   }
  ]
 },
 {
  "id": "python-15-tuples-sets",
  "library": "python",
  "level": "beginner",
  "order": 15,
  "minutes": 12,
  "tags": [
   "tuples",
   "sets"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset",
  "title": {
   "fa": "تاپل و مجموعه",
   "en": "Tuples and Sets",
   "ar": "المجموعات الثابتة والمجموعات"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی تاپل بسازی و باز کنید، بفهمی کجا تاپل بهتر از لیست است و با set تکراری‌ها را حذف کنی.",
   "en": "By the end of this lesson you can build and unpack tuples, know when a tuple beats a list and remove duplicates with set.",
   "ar": "بنهاية هذا الدرس ستستطيع بناء المجموعات الثابتة وفكها، ومعرفة متى تتقدم على القوائم، وحذف المكررات باستخدام set."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "تاپل مثل لیست است اما با پرانتز و قفل‌شده: بعد از ساختن، هیچ‌وقت عوض نمی‌شود. برای مختل Sections مثل مختصات نقطه (۳, ۴) یا تاریخ تولد عالی است چون قدم‌هایش را کسی نمی‌تواند جابه‌جا کند. با x, y = point می‌توانی اجزایش را در یک خط باز کنی.",
     "en": "A tuple is like a list but with parentheses and a lock: once built it never changes. It is perfect for fixed things like a point (3, 4) or a birthday, because nobody can shuffle its pieces. With x, y = point you unpack the parts in one line.",
     "ar": "المجموعة الثابتة تشبه القائمة لكن بأقواس دائرية وبقفل: بمجرد بنائها لا تتغير أبدًا. مثالية للأشياء الثابتة مثل نقطة (3, 4) أو تاريخ الميلاد، لأن لا أحد يستطيع تبديل قطعها. وباستخدام x, y = point تفكك أجزاءها في سطر واحد."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "مجموعه (set) مثل سبدی است که از هر میوه فقط یکی می‌پذیرد؛ تکراری‌ها خودکار حذف می‌شوند. این برای «چه زبان‌هایی در کلاس صحبت می‌شود؟» یا «اسامی یکتا از یک فهرست» بی‌نظیر است. سرجست‌وجوی عضویت هم سریع است: in.",
     "en": "A set is like a basket that accepts only one of each fruit; duplicates vanish automatically. It is unbeatable for 'which languages are spoken in class?' or 'unique names from a list'. Membership checks are fast too: in.",
     "ar": "المجموعة سلة تقبل من كل فاكهة واحدة فقط؛ تتلاشى المكررات تلقائيًا. لا تُغلب في أسئلة مثل «ما اللغات المتحدثة في الصف؟» أو «الأسماء الفريدة من قائمة». والتحقق من العضوية سريع أيضًا: in."
    }
   },
   {
    "t": "code",
    "code": "point = (3, 4)\nprint(point[0], point[1])\nx, y = point\nprint(x + y)",
    "out": "3 4\n7"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: اگر بنویسی point[0] = 9 پایتون TypeError می‌دهد؛ تاپل غیرقابل‌تغییر است. اگر نسخهٔ تغییرپذیر می‌خواهی، از لیست استفاده کن: point = [3, 4].",
     "en": "Tip: writing point[0] = 9 raises TypeError; a tuple is immutable. If you want a changeable version, use a list: point = [3, 4].",
     "ar": "نصيحة: كتابة point[0] = 9 ترفع TypeError؛ المجموعة الثابتة لا تتغير. إذا أردت نسخة قابلة للتغيير استخدم قائمة: point = [3, 4]."
    }
   },
   {
    "t": "code",
    "code": "letters = set('banana')\nprint(sorted(letters))\nnums = {1, 2, 2, 3, 3, 3}\nprint(len(nums))\nprint(2 in nums)",
    "out": "['a', 'b', 'n']\n3\nTrue"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با تاپل rgb = (255, 128, 0) جمع اجزا را چاپ کن؛ سپس طول مجموعهٔ {1, 3, 3, 5, 5, 5} را چاپ کن (تعداد عدد یکتا).",
    "en": "With the tuple rgb = (255, 128, 0) print the sum of its parts; then print the length of the set {1, 3, 3, 5, 5, 5} (count of unique numbers).",
    "ar": "مع المجموعة الثابتة rgb = (255, 128, 0) اطبع مجموع أجزائها؛ ثم اطبع طول المجموعة {1, 3, 3, 5, 5, 5} (عدد الأرقام الفريدة)."
   },
   "starter": "rgb = (255, 128, 0)\nnums = {1, 3, 3, 5, 5, 5}\n# print sum(rgb) then len(nums)\n",
   "hint": {
    "fa": "دو خط: print(sum(rgb)) و بعد print(len(nums)).",
    "en": "Two lines: print(sum(rgb)) then print(len(nums)).",
    "ar": "سطران: print(sum(rgb)) ثم print(len(nums))."
   },
   "solution": "rgb = (255, 128, 0)\nnums = {1, 3, 3, 5, 5, 5}\nprint(sum(rgb))\nprint(len(nums))",
   "expected": "383\n3"
  },
  "quiz": [
   {
    "q": {
     "fa": "فرق اصلی تاپل و لیست چیست؟",
     "en": "What is the main difference between a tuple and a list?",
     "ar": "ما الفرق الرئيسي بين المجموعة الثابتة والقائمة؟"
    },
    "options": [
     {
      "fa": "تاپل تغییر نمی‌کند، لیست تغییر می‌کند",
      "en": "a tuple never changes, a list does",
      "ar": "الثابتة لا تتغير والقائمة تتغير"
     },
     {
      "fa": "تاپل فقط عدد نگه می‌دارد",
      "en": "tuples only hold numbers",
      "ar": "الثابتة تحفظ أرقامًا فقط"
     },
     {
      "fa": "لیست همیشه سریع‌تر است",
      "en": "lists are always faster",
      "ar": "القوائم دائمًا أسرع"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "set({2, 2, 2, 3}) چند عضو دارد؟",
     "en": "How many members does set({2, 2, 2, 3}) have?",
     "ar": "كم عدد أعضاء set({2, 2, 2, 3})؟"
    },
    "options": [
     {
      "fa": "2",
      "en": "2",
      "ar": "2"
     },
     {
      "fa": "4",
      "en": "4",
      "ar": "4"
     },
     {
      "fa": "3",
      "en": "3",
      "ar": "3"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "x, y = (10, 20) بعد از اجرا x چیست؟",
     "en": "After x, y = (10, 20), what is x?",
     "ar": "بعد x, y = (10, 20)، ما هي x؟"
    },
    "options": [
     {
      "fa": "10",
      "en": "10",
      "ar": "10"
     },
     {
      "fa": "20",
      "en": "20",
      "ar": "20"
     },
     {
      "fa": "(10, 20)",
      "en": "(10, 20)",
      "ar": "(10, 20)"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "point = (3, 4)\npoint[0] = 9",
    "why": {
     "fa": "تاپل قفل است؛ تغییر عضو TypeError می‌دهد. لیست بساز یا تاپل جدید بساز.",
     "en": "A tuple is locked; changing a member raises TypeError. Build a list or a brand-new tuple instead.",
     "ar": "المجموعة الثابتة مقفلة؛ تغيير عضو يرفع TypeError. ابنِ قائمة أو مجموعة ثابتة جديدة."
    }
   },
   {
    "bad": "my_set = {}\nprint(type(my_set))",
    "why": {
     "fa": "آکولاد خالی یک دیکشنری می‌سازد، نه مجموعه! برای مجموعه خالی بنویس my_set = set().",
     "en": "Empty braces build a dictionary, not a set! For an empty set write my_set = set().",
     "ar": "الأقواس المعقوفة الفارغة تبني قاموسًا وليس مجموعة! للمجموعة الفارغة اكتب my_set = set()."
    }
   }
  ]
 },
 {
  "id": "python-16-project-game",
  "library": "python",
  "level": "beginner",
  "order": 16,
  "minutes": 20,
  "tags": [
   "project",
   "game",
   "capstone"
  ],
  "points": 10,
  "animation": null,
  "docs": "https://docs.python.org/3/tutorial/controlflow.html",
  "title": {
   "fa": "پروژه: بازی حدس عدد",
   "en": "Project: Number Guessing Game",
   "ar": "مشروع: لعبة تخمين الرقم"
  },
  "goal": {
   "fa": "در پایان این درس یک بازی حدس عدد کامل می‌سازی که همهٔ چیزهای آموخته‌شده — شرط، حلقه، لیست، تبدیل نوع — را با هم به کار می‌برد و امتیاز بازیکن را حساب می‌کند.",
   "en": "By the end of this lesson you build a complete number guessing game that uses everything learned — conditions, loops, lists, type conversion — together and computes the player's score.",
   "ar": "بنهاية هذا الدرس ستبني لعبة كاملة لتخمين الرقم تستخدم كل ما تعلمته — الشروط والحلقات والقوائم وتحويل الأنواع — معًا وتحسب نقاط اللاعب."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "زمان فارسی: یک بازی حدس عدد واقعی! کامپیوتر یک عدد مخفی دارد (اینجا ۷) و بازیکن چند حدس می‌زند. برای هر حدس بازی به بازیکن می‌گوید بالاتر برو یا پایین‌تر، و اگر حدس درست باشد برنده می‌شود. چون در مرورگر input نداریم، حدس‌ها را در یک لیست می‌گذاریم — در کامپیوتر خودت فقط یک input() جایگزین کن و بازی زنده می‌شود!",
     "en": "Play time: a real number guessing game! The computer holds a secret number (here 7) and the player makes guesses. For each guess the game says go higher or go lower, and a correct guess wins. Because the browser has no input, we put the guesses in a list — on your own computer just replace it with a single input() call and the game comes alive!",
     "ar": "وقت اللعب: لعبة حقيقية لتخمين الرقم! الحاسوب يحتفظ برقم سري (هنا 7) واللاعب يقدم تخمينات. لكل تخمين تقول اللعبة اذهب أعلى أو أقل، وعند التخمين الصحيح يفوز. لأن المتصفح لا يوجد فيه إدخال، نضع التخمينات في قائمة — على حاسوبك استبدلها فقط بـ input() واحدة وتحيا اللعبة!"
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "همان منطق را با امتیازدهی گسترش می‌دهیم: به ازای هر شانس درست یک امتیاز. این الگو — حلقه روی ورودی‌ها + شرط + شمارنده — ستون فقرات صدها بازی و برنامهٔ واقعی است. با تغییر secret و guesses می‌توانی همین حالا بازی خودت را بسازی.",
     "en": "We extend the same logic with scoring: one point per correct hit. This pattern — loop over inputs + condition + counter — is the backbone of hundreds of real games and programs. Change secret and guesses and you are already building your own game.",
     "ar": "نوسع نفس المنطق بالتنقيط: نقطة لكل إصابة صحيحة. هذا النمط — حلقة على المدخلات + شرط + عداد — هو العمود الفقري لمئات الألعاب والبرامج الحقيقية. غيّر secret و guesses وتبني لعبتك الخاصة الآن."
    }
   },
   {
    "t": "code",
    "code": "secret = 7\nguesses = [3, 9, 7]\nfor g in guesses:\n    if g < secret:\n        print(g, '-> go higher')\n    elif g > secret:\n        print(g, '-> go lower')\n    else:\n        print(g, '-> you win!')\n        break",
    "out": "3 -> go higher\n9 -> go lower\n7 -> you win!"
   },
   {
    "t": "note",
    "x": {
     "fa": "نکته: break وسط حلقه یعنی «بسه، از حلقه خارج شو». اگر حدس درست را پیدا کردی، ادامهٔ چرخیدن بی‌فایده است.",
     "en": "Tip: break in the middle of a loop means 'enough, leave the loop now'. Once the correct guess is found, spinning further is pointless.",
     "ar": "نصيحة: break في وسط الحلقة تعني «كفى، اخرج من الحلقة الآن». بمجرد العثور على التخمين الصحيح فالدوران بلا فائدة."
    }
   },
   {
    "t": "code",
    "code": "wins = 0\nrounds = 4\nsecret = 5\nattempted = [2, 5, 3, 5]\nfor g in attempted:\n    if g == secret:\n        wins = wins + 1\nprint('score:', wins, 'of', rounds)",
    "out": "score: 2 of 4"
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "بازی را برای secret = 8 و حدس‌های [4, 10, 8] اجرا کن و بعد از حلقه «score: 1» چاپ کن (تعداد حدس‌های درست).",
    "en": "Run the game for secret = 8 with guesses [4, 10, 8] and print 'score: 1' after the loop (count of correct guesses).",
    "ar": "شغّل اللعبة لـ secret = 8 مع التخمينات [4, 10, 8] واطبع 'score: 1' بعد الحلقة (عدد التخمينات الصحيحة)."
   },
   "starter": "secret = 8\nguesses = [4, 10, 8]\n# 1) for each guess print '<g> -> go higher/lower/you win!'\n# 2) count correct guesses in wins\n# 3) after the loop print('score:', wins)\n",
   "hint": {
    "fa": "همان دو بلوک درس را ترکیب کن: if/elif/else برای راهنما و یک شمارندهٔ wins که فقط روی حدس درست +1 می‌شود.",
    "en": "Combine the two blocks of the lesson: if/elif/else for hints plus a wins counter that goes +1 only on the correct guess.",
    "ar": "ادمج الكتلتين في الدرس: if/elif/else للإرشاد وعداد wins يزيد +1 فقط عند التخمين الصحيح."
   },
   "solution": "secret = 8\nguesses = [4, 10, 8]\nwins = 0\nfor g in guesses:\n    if g < secret:\n        print(g, '-> go higher')\n    elif g > secret:\n        print(g, '-> go lower')\n    else:\n        print(g, '-> you win!')\n        wins = wins + 1\nprint('score:', wins)",
   "expected": "4 -> go higher\n10 -> go lower\n8 -> you win!\nscore: 1"
  },
  "quiz": [
   {
    "q": {
     "fa": "break در حلقه چه می‌کند؟",
     "en": "What does break do in a loop?",
     "ar": "ماذا تفعل break في الحلقة؟"
    },
    "options": [
     {
      "fa": "برنامه را کلاً می‌بندد",
      "en": "closes the whole program",
      "ar": "يغلق البرنامج بالكامل"
     },
     {
      "fa": "فقط از حلقه خارج می‌شود",
      "en": "exits only the loop",
      "ar": "يخرج من الحلقة فقط"
     },
     {
      "fa": "دور بعدی را رد می‌کند",
      "en": "skips the next turn",
      "ar": "يتخطى الدورة التالية"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در کد اول، برای حدس ۹ بازی چه می‌گوید؟",
     "en": "In the first code block, what does the game say for guess 9?",
     "ar": "في الكتلة الأولى، ماذا تقول اللعبة عن التخمين 9؟"
    },
    "options": [
     {
      "fa": "go higher",
      "en": "go higher",
      "ar": "اذهب أعلى"
     },
     {
      "fa": "go lower",
      "en": "go lower",
      "ar": "اذهب أقل"
     },
     {
      "fa": "you win!",
      "en": "you win!",
      "ar": "لقد فزت!"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "چرا حدس‌ها را در لیست گذاشتیم؟",
     "en": "Why did we put the guesses in a list?",
     "ar": "لماذا وضعنا التخمينات في قائمة؟"
    },
    "options": [
     {
      "fa": "چون مرورگر input ندارد و این راه قابل‌اجرا است",
      "en": "because the browser has no input and this way stays runnable",
      "ar": "لأن المتصفح لا يملك إدخالًا وهذه طريقة قابلة للتنفيذ"
     },
     {
      "fa": "چون لیست سریع‌تر از عدد است",
      "en": "because a list is faster than a number",
      "ar": "لأن القائمة أسرع من الرقم"
     },
     {
      "fa": "چون پایتون input را ممنوع کرده",
      "en": "because Python forbids input",
      "ar": "لأن بايثون تحظر input"
     }
    ],
    "answer": 0
   }
  ],
  "errors": [
   {
    "bad": "if g = secret:\n    print('win')",
    "why": {
     "fa": "یک مساوی یعنی انتساب؛ مقایسه با دو مساوی است: if g == secret. وگرنه SyntaxError می‌گیری.",
     "en": "A single equal sign is assignment; comparison uses two: if g == secret. Otherwise you get a SyntaxError.",
     "ar": "علامة يساوي واحدة إسناد؛ المقارنة تستخدم اثنتين: if g == secret. وإلا حصلت على SyntaxError."
    }
   },
   {
    "bad": "for g in guesses:\nif g == secret:\n    print('win')",
    "why": {
     "fa": "بدنهٔ for باید تورفتگی داشته باشد؛ بدون تورفتگی پایتون شرط را بیرون از حلقه می‌بیند و SyntaxError می‌دهد.",
     "en": "The body of for must be indented; without indentation Python sees the condition outside the loop and raises SyntaxError.",
     "ar": "جسم for يجب أن يكون مزاحًا؛ بدون الإزاحة يرى بايثون الشرط خارج الحلقة ويرفع SyntaxError."
    }
   }
  ]
 }
]
