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
   "en": "Variables and Data Types"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی یک متغیر بسازی، نوع آن را با دستور type بفهمی و با یک f-string جمله‌ای دوست‌داشتنی چاپ کنی.",
   "en": "By the end of this lesson you will be able to create a variable, find its type with the type command, and print a friendly sentence with an f-string."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "به کیف دفترچه‌ات فکر کن که چند جعبهٔ کوچک با برچسب دارد: یک جعبه برای پاک‌کن، یکی برای گیره، یکی برای سیم هدفون. در پایتون، متغیر (Variable) همین جعبهٔ برچسب‌دار است؛ جایی برای نگه داشتن یک مقدار تا بعداً دوباره از آن استفاده کنیم. با علامت = مقدار را داخل جعبه می‌گذاریم و به این کار انتساب می‌گوییم.",
     "en": "Think of your pencil case with its little labelled boxes: one for the eraser, one for the clips, one for the headphone cable. In Python, a variable is exactly such a labelled box; a place to keep one value so we can use it again later. We put a value into the box with the = sign, and this is called assignment."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "هر مقدار یک نوع دارد: عدد کامل مثل 12 از نوع int، عدد اعشاری مثل 1.45 از نوع float، متن داخل گیومه از نوع str و جواب درست یا غلط از نوع bool. مثل چهار ظرف آشپزخانه که هر خوراکی سر ظرف خودش می‌رود. با دستور type می‌توانی بپرسی هر مقدار از کدام نوع است.",
     "en": "Every value has a type: a whole number like 12 is an int, a decimal like 1.45 is a float, text inside quotes is a str, and a True or False answer is a bool. Like four kitchen containers where every food goes to its own one. With the type command you can ask which type each value is."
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
     "en": "Tip: to combine text and a variable in one sentence, put the letter f before the quotes and write the variable name inside curly braces; this trick is called an f-string and Python places the value in place by itself."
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
    "en": "Your pocket money is 5000 and you have spent 1200. Create two variables and print a sentence with an f-string that shows the money left."
   },
   "hint": {
    "fa": "اول left را با تفریق حساب کن، بعد در جملهٔ f-string از {left} استفاده کن.",
    "en": "First compute left with subtraction, then use {left} inside the f-string sentence."
   },
   "starter": "pocket = 5000\nspent = 1200\n# متغیر left را حساب کن و با f-string چاپش کن",
   "solution": "pocket = 5000\nspent = 1200\nleft = pocket - spent\nprint(f'پول باقی‌مانده: {left} تومان')",
   "expected": "پول باقی‌مانده: 3800 تومان"
  },
  "quiz": [
   {
    "q": {
     "fa": "کدام خط یک متغیر درست می‌سازد؟",
     "en": "Which line creates a variable correctly?"
    },
    "options": [
     {
      "fa": "age = 12",
      "en": "age = 12"
     },
     {
      "fa": "12 = age",
      "en": "12 = age"
     },
     {
      "fa": "age == 12",
      "en": "age == 12"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "نوع مقدار 1.5 چیست؟",
     "en": "What is the type of the value 1.5?"
    },
    "options": [
     {
      "fa": "str",
      "en": "str"
     },
     {
      "fa": "float",
      "en": "float"
     },
     {
      "fa": "int",
      "en": "int"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در f-string، اسم متغیر را کجا می‌نویسیم؟",
     "en": "In an f-string, where do we write the variable name?"
    },
    "options": [
     {
      "fa": "قبل از حرف f",
      "en": "before the letter f"
     },
     {
      "fa": "داخل گیومه بدون آکولاد",
      "en": "inside the quotes without braces"
     },
     {
      "fa": "داخل آکولاد { }",
      "en": "inside curly braces { }"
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
     "en": "In assignment the left side must be the variable name; a number cannot be a box, only content. Python gives a SyntaxError message."
    }
   },
   {
    "bad": "name = علی",
    "why": {
     "fa": "متن باید داخل گیومه باشد؛ بدون گیومه پایتون دنبال متغیری به نام علی می‌گردد و NameError می‌دهد.",
     "en": "Text must be inside quotes; without quotes Python looks for a variable with that name and gives a NameError."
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
   "en": "Operators"
  },
  "goal": {
   "fa": "در پایان این درس چهار عمل اصلی، تقسیم کامل و باقیمانده، توان و مقایسهٔ اعداد را در پایتون به کار می‌ببری.",
   "en": "By the end of this lesson you will use the four basic operations, whole division and remainder, powers and number comparison in Python."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "عملگر (Operator) یعنی علامتی که روی عدد یا متن عمل انجام می‌دهد؛ مثل + و - که از دبستان می‌شناسی. در پایتون ضرب با ستاره نوشته می‌شود و تقسیم با /. یک نکتهٔ مهم: تقسیم با / همیشه جواب اعشاری می‌دهد؛ اگر 10 را بر 2 تقسیم کنی، پایتون جواب را 2.0 نشان می‌دهد، نه 2.",
     "en": "An operator is a symbol that performs an action on numbers or text, like the plus and minus you know from primary school. In Python multiplication is written with a star and division with a slash. One important point: division with a slash always gives a decimal answer; if you divide 10 by 2, Python shows 2.0, not 2."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "یادت هست معلم 17 آبنبات را بین 5 دوست تقسیم می‌کرد؟ به هر کدام 3 تا می‌رسید و 2 تا بقیه می‌ماند. در پایتون این دو جواب را دو عملگر خواهر و برادر می‌دهند: // جواب کامل تقسیم است و % باقیمانده را می‌دهد. علامت توان هم دو ستاره کنار هم است؛ کد پایین را اجرا کن تا 2 به توان 10 را ببینی.",
     "en": "Remember the teacher sharing 17 candies among 5 friends? Each got 3 and 2 were left. In Python these two answers come from two sibling operators: // gives the whole part of the division and % gives the remainder. The power symbol is two stars side by side; run the code below to see 2 to the power of 10."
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
     "en": "Tip: to compare two values we use two equal signs in a row; a single equal sign means put into the box. The answer of any comparison is always True or False."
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
    "en": "You have 23 candies and 4 friends. Use // to calculate how many candies each friend gets and % to calculate how many are left for you; print both answers on separate lines."
   },
   "hint": {
    "fa": "سهم هر دوست از // می‌آید و باقیمانده از %؛ دو خط print جدا بنویس.",
    "en": "Each friend's share comes from // and the remainder from %; write two separate print lines."
   },
   "starter": "candies = 23\nfriends = 4\n# با // و % سهم هر نفر و باقی‌مانده را حساب و چاپ کن",
   "solution": "candies = 23\nfriends = 4\neach = candies // friends\nleft = candies % friends\nprint(each)\nprint(left)",
   "expected": "5\n3"
  },
  "quiz": [
   {
    "q": {
     "fa": "حاصل 17 // 5 چیست؟",
     "en": "What is the result of 17 // 5?"
    },
    "options": [
     {
      "fa": "3.4",
      "en": "3.4"
     },
     {
      "fa": "3",
      "en": "3"
     },
     {
      "fa": "2",
      "en": "2"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "برای گرفتن باقیماندهٔ تقسیم از کدام عملگر استفاده می‌کنیم؟",
     "en": "Which operator gives the remainder of a division?"
    },
    "options": [
     {
      "fa": "%",
      "en": "%"
     },
     {
      "fa": "//",
      "en": "//"
     },
     {
      "fa": "/",
      "en": "/"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "علامت توان در پایتون کدام است؟",
     "en": "Which is the power symbol in Python?"
    },
    "options": [
     {
      "fa": "یک ستاره",
      "en": "one star"
     },
     {
      "fa": "دو خط مورب",
      "en": "two slashes"
     },
     {
      "fa": "دو ستاره کنار هم",
      "en": "two stars side by side"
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
     "en": "The % sign is not percent; it is the remainder of division. To calculate a percent you must multiply price by 0.2."
    }
   },
   {
    "bad": "print(7 / 2)",
    "why": {
     "fa": "تقسیم با / همیشه جواب اعشاری می‌دهد؛ اینجا 3.5 چاپ می‌شود نه 3. اگر عدد کامل می‌خواهی از // استفاده کن.",
     "en": "Division with / always gives a decimal answer; here 3.5 is printed, not 3. If you want a whole number use //."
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
   "en": "Conditionals"
  },
  "goal": {
   "fa": "در پایان این درس با if و elif و else به برنامه‌ات یاد می‌دهی که مثل خودت تصمیم بگیرد.",
   "en": "By the end of this lesson you will teach your program to make decisions like you, using if, elif and else."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "هر روز صبح قبل مدرسه یک تصمیم می‌گیری: اگر باران می‌بارد چتر برمی‌داری، وگرنه نه. برنامه‌ها هم دقیقاً همین‌طور فکر می‌کنند. شرط (Condition) یک سؤال با جواب True یا False است، مثل grade >= 17. اگر جواب درست باشد، پایتون دستورهای تورفتهٔ زیر if را اجرا می‌کند.",
     "en": "Every morning before school you make a decision: if it rains you take an umbrella, otherwise not. Programs think exactly the same way. A condition is a question with a True or False answer, like grade >= 17. If the answer is True, Python runs the indented lines under if."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "تورفتگی یعنی چهار فاصله در ابتدای خط؛ پایتون از روی آن می‌فهمد کدام دستورها داخل شرط هستند. برای چند حالت پشت سر هم elif می‌آید که یعنی وگرنه اگر، و else در پایان یعنی در بقیهٔ حالت‌ها. مثل نمره‌ها: بالای 18 عالی، از 12 به بعد قبول، و کمتر از آن تلاش دوباره.",
     "en": "Indentation means four spaces at the start of the line; Python understands from it which commands are inside the condition. For several cases in a row comes elif, meaning else if, and else at the end means in the remaining cases. Like grades: above 18 excellent, from 12 up pass, and below that try again."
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
     "en": "Tip: the most common beginner mistake is forgetting the colon at the end of the if line; Python shows exactly that line with a SyntaxError message, so do not worry and read the message."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "دمای هوا 31 درجه است. برنامه‌ای بنویس که اگر دما 30 یا بیشتر بود بگوید هوا خیلی گرم است، آب زیاد بنوش؛ اگر 20 یا بیشتر بود بگوید هوا خوب است؛ وگرنه بگوید کاپشن بپوش.",
    "en": "The temperature is 31 degrees. Write a program that says it is very hot and drink plenty of water if the temperature is 30 or above, says the weather is nice if it is 20 or above, and otherwise says wear a jacket."
   },
   "hint": {
    "fa": "سه حالت داری: 30 یا بیشتر، 20 یا بیشتر، و else برای بقیه.",
    "en": "You have three cases: 30 or above, 20 or above, and else for the rest."
   },
   "starter": "temp = 31\n# با if و elif و else سه حالت را بررسی کن",
   "solution": "temp = 31\nif temp >= 30:\n    print('هوا خیلی گرم است، آب زیاد بنوش')\nelif temp >= 20:\n    print('هوا خوب است')\nelse:\n    print('کاپشن بپوش')",
   "expected": "هوا خیلی گرم است، آب زیاد بنوش"
  },
  "quiz": [
   {
    "q": {
     "fa": "در پایان خط if چه علامتی می‌گذاریم؟",
     "en": "What sign do we put at the end of the if line?"
    },
    "options": [
     {
      "fa": "دونقطه",
      "en": "a colon"
     },
     {
      "fa": "علامت سؤال",
      "en": "a question mark"
     },
     {
      "fa": "سمی‌کالن",
      "en": "a semicolon"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اگر grade برابر 10 باشد و شرط elif grade >= 12 نادرست باشد، کدام بخش اجرا می‌شود؟",
     "en": "If grade is 10 and the elif grade >= 12 condition is false, which part runs?"
    },
    "options": [
     {
      "fa": "بخش عالی",
      "en": "the excellent part"
     },
     {
      "fa": "بخش قبول",
      "en": "the pass part"
     },
     {
      "fa": "بخش else",
      "en": "the else part"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "تورفتگی استاندارد پایتون چند فاصله است؟",
     "en": "How many spaces is the standard Python indentation?"
    },
    "options": [
     {
      "fa": "1",
      "en": "1"
     },
     {
      "fa": "4",
      "en": "4"
     },
     {
      "fa": "2",
      "en": "2"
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
     "en": "The colon at the end of the if line is missing; without it you get a SyntaxError."
    }
   },
   {
    "bad": "if grade > 17:\nprint('عالی')",
    "why": {
     "fa": "خط چاپ تورفته نیست؛ پایتون نمی‌داند این دستور داخل شرط است یا بیرون و IndentationError می‌دهد.",
     "en": "The print line is not indented; Python cannot know whether the command is inside the condition and gives an IndentationError."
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
   "en": "Loops: for and while"
  },
  "goal": {
   "fa": "در پایان این درس با for و range کارهای تکراری را یک‌جا انجام می‌دهی و با while تا رسیدن به هدف ادامه می‌دهی.",
   "en": "By the end of this lesson you will handle repetitive work in one place with for and range, and keep going until a goal with while."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی معلم می‌گوید هر کس یکی‌یکی دفترش را تحویل دهد، در واقع یک حلقه اجرا می‌شود. حلقه (Loop) یعنی تکرار یک کار چند بار. پرکاربردترین حلقهٔ پایتون for است که با دستور range تعداد دورها را می‌شمارد. یک نکتهٔ طلایی: شمردن پایتون از صفر شروع می‌شود، پس range(3) یعنی سه دور با اعداد 0 و 1 و 2.",
     "en": "When the teacher says hand in your notebooks one by one, a loop is running. A loop means repeating an action several times. The most used Python loop is for, which counts the rounds with range. A golden point: Python counts from zero, so range(3) means three rounds with the numbers 0, 1 and 2."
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
     "en": "The while loop means as long as: keep going while the condition is True, like a rocket countdown that goes from 3 to zero and then launch! Just be careful that something changes inside the loop so the condition finally becomes False, otherwise the loop never ends."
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
     "en": "Tip: range(1, 5) starts at 1 but never reaches 5; the upper bound always counts one less, so you get only 1, 2, 3 and 4."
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
    "en": "Print the 5 times table for the numbers 1 to 3 with a for loop; the first line must say 1 times 5 equals 5. Use an f-string."
   },
   "hint": {
    "fa": "range(1, 4) اعداد 1 و 2 و 3 می‌دهد؛ داخل f-string از {i * 5} استفاده کن.",
    "en": "range(1, 4) gives 1, 2 and 3; use {i * 5} inside the f-string."
   },
   "starter": "for i in range(1, 4):\n    # با f-string نتیجهٔ ضرب i در 5 را چاپ کن",
   "solution": "for i in range(1, 4):\n    print(f'{i} ضربدر 5 مساوی {i * 5}')",
   "expected": "1 ضربدر 5 مساوی 5\n2 ضربدر 5 مساوی 10\n3 ضربدر 5 مساوی 15"
  },
  "quiz": [
   {
    "q": {
     "fa": "range(3) کدام اعداد را می‌دهد؟",
     "en": "Which numbers does range(3) give?"
    },
    "options": [
     {
      "fa": "1 و 2 و 3",
      "en": "1, 2 and 3"
     },
     {
      "fa": "0 و 1 و 2",
      "en": "0, 1 and 2"
     },
     {
      "fa": "0 و 1 و 2 و 3",
      "en": "0, 1, 2 and 3"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "چه وقت while مناسب‌تر از for است؟",
     "en": "When is while better than for?"
    },
    "options": [
     {
      "fa": "وقتی می‌خواهیم تا برقراری یک شرط ادامه دهیم",
      "en": "when we want to keep going while a condition holds"
     },
     {
      "fa": "وقتی تعداد دورها از قبل معلوم است",
      "en": "when the number of rounds is known in advance"
     },
     {
      "fa": "وقتی فقط یک بار اجرا می‌خواهیم",
      "en": "when we want to run only once"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در range(1, 6) آخرین عدد چیست؟",
     "en": "What is the last number in range(1, 6)?"
    },
    "options": [
     {
      "fa": "4",
      "en": "4"
     },
     {
      "fa": "6",
      "en": "6"
     },
     {
      "fa": "5",
      "en": "5"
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
     "en": "A colon is required after range(3); the same rule as for if and def."
    }
   },
   {
    "bad": "count = 3\nwhile count > 0:\n    print(count)",
    "why": {
     "fa": "داخل حلقه count کم نمی‌شود، پس شرط همیشه True می‌ماند و حلقه بی‌پایان می‌شود. داخل حلقه بنویس count = count - 1.",
     "en": "Inside the loop count never decreases, so the condition stays True and the loop becomes endless. Inside the loop write count = count - 1."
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
   "en": "Functions"
  },
  "goal": {
   "fa": "در پایان این درس تابع خودت را با def می‌سازی، به آن ورودی می‌دهی و با return جواب می‌گیری.",
   "en": "By the end of this lesson you will build your own function with def, give it inputs and get answers back with return."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی مادرم برای مهمانی کیک می‌پزد، هر بار از نو فکر نمی‌کند؛ دستور پخت را یک بار نوشته و بارها اجرا می‌کند. تابع (Function) در پایتون همان دستور پخت است: با def تعریفش می‌کنی و هر جا لازم شد با نوشتن اسم و پرانتز صدا می‌زنی. به ورودی‌های تابع پارامتر می‌گوییم؛ مثل تخم‌مرغ و آرد برای کیک.",
     "en": "When my mother bakes a cake for guests she does not rethink every time; she wrote the recipe once and runs it many times. A function in Python is that recipe: you define it with def and call it wherever needed by writing its name and parentheses. The inputs of a function are called parameters, like eggs and flour for a cake."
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
     "en": "Often a function does not need to print anything; it only has to calculate an answer and hand it over. That is where return comes in: it gives the value back outside the function to be stored in a variable or used in the next calculation. The answer of return can be True or False too, for example to find out whether a number is even."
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
     "en": "Tip: greet is just the function name and does nothing by itself; but greet('سارا') with parentheses means run. Python does not run a function until you call it."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "تابعی به نام area بنویس که عرض و ارتفاع مستطیل را بگیرد و مساحت را با return برگرداند. آن را برای مستطیل 3 در 4 و مستطیل 5 در 2 صدا بزن و هر دو نتیجه را چاپ کن.",
    "en": "Write a function named area that takes the width and height of a rectangle and returns the area. Call it for a 3 by 4 rectangle and a 5 by 2 rectangle and print both results."
   },
   "hint": {
    "fa": "بدنهٔ تابع یک خط است: return width * height؛ بعد دو بار با print صدا بزن.",
    "en": "The function body is one line: return width * height; then call it twice with print."
   },
   "starter": "def area(width, height):\n    # مساحت را حساب کن و با return برگردان",
   "solution": "def area(width, height):\n    return width * height\n\nprint(area(3, 4))\nprint(area(5, 2))",
   "expected": "12\n10"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای تعریف تابع از کدام کلمه استفاده می‌کنیم؟",
     "en": "Which word do we use to define a function?"
    },
    "options": [
     {
      "fa": "function",
      "en": "function"
     },
     {
      "fa": "def",
      "en": "def"
     },
     {
      "fa": "return",
      "en": "return"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "کار return چیست؟",
     "en": "What does return do?"
    },
    "options": [
     {
      "fa": "متن را چاپ می‌کند",
      "en": "it prints text"
     },
     {
      "fa": "حلقه می‌سازد",
      "en": "it builds a loop"
     },
     {
      "fa": "جواب را به بیرون تابع می‌دهد",
      "en": "it gives the answer back outside the function"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "به ورودی‌های تابع چه می‌گویند؟",
     "en": "What are the inputs of a function called?"
    },
    "options": [
     {
      "fa": "پارامتر",
      "en": "parameter"
     },
     {
      "fa": "ماژول",
      "en": "module"
     },
     {
      "fa": "اندیس",
      "en": "index"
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
     "en": "A colon is required after the parentheses of def; without it you get a SyntaxError."
    }
   },
   {
    "bad": "print(double)",
    "why": {
     "fa": "بدون پرانتز تابع اجرا نمی‌شود؛ فقط مشخصات خود تابع چاپ می‌شود. برای اجرا بنویس double(4).",
     "en": "Without parentheses the function does not run; only the function description is printed. To run it write double(4)."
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
   "en": "Lists"
  },
  "goal": {
   "fa": "در پایان این درس چند مقدار را در یک لیست نگه می‌داری، با اندیس برداری، عضو اضافه می‌کنی، برش می‌زنی و میانگین می‌گیری.",
   "en": "By the end of this lesson you will keep several values in a list, pick them by index, add members, slice and take an average."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "نمره‌های ترم را کجا می‌نویسی؟ در یک ستون از دفتر، یکی زیر دیگری. لیست (List) در پایتون همان ستون است: چند مقدار با کاما داخل براکت. هر خانه شماره‌ای دارد به نام اندیس (Index) که از صفر شروع می‌شود؛ پس اولین نمره با grades[0] برداشته می‌شود. اندیس 1- هم یعنی از آخر بشمار، پس همان آخرین عضو لیست است.",
     "en": "Where do you write your term grades? In a column of the notebook, one under another. A list in Python is that column: several values with commas inside brackets. Each slot has a number called an index starting from zero, so the first grade is grades[0]. The index -1 means count from the end, so it is the last member of the list."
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
     "en": "Unlike a notebook column, lists are alive: with append you can add a new member, like a student joining the class mid-year. With slicing you cut out part of the list; friends[0:2] means from index 0 up to before index 2. The commands len, max, min and sum are like a class assistant: they give the count, the best, the weakest and the total."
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
     "en": "Tip: slicing is like cutting cake pieces; friends[0:2] gives the first two pieces while index 2 itself does not come to the table. The same rule holds for all slices."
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
    "en": "Calculate the average of the grades [18, 15, 20, 12]: divide their sum by their count and print the result rounded to two decimals with round."
   },
   "hint": {
    "fa": "میانگین یعنی sum(grades) تقسیم بر len(grades)؛ بعد نتیجه را با round(x, 2) گرد کن.",
    "en": "The average is sum(grades) divided by len(grades); then round the result with round(x, 2)."
   },
   "starter": "grades = [18, 15, 20, 12]\n# با sum و len میانگین را حساب کن و با round گردش کن",
   "solution": "grades = [18, 15, 20, 12]\navg = sum(grades) / len(grades)\nprint(round(avg, 2))",
   "expected": "16.25"
  },
  "quiz": [
   {
    "q": {
     "fa": "اولین عضو لیست با کدام اندیس برداشته می‌شود؟",
     "en": "Which index picks the first member of a list?"
    },
    "options": [
     {
      "fa": "1",
      "en": "1"
     },
     {
      "fa": "0",
      "en": "0"
     },
     {
      "fa": "-1",
      "en": "-1"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "grades[-1] کدام عضو است؟",
     "en": "Which member is grades[-1]?"
    },
    "options": [
     {
      "fa": "اولین عضو",
      "en": "the first member"
     },
     {
      "fa": "عضو وسط",
      "en": "the middle member"
     },
     {
      "fa": "آخرین عضو",
      "en": "the last member"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "friends[0:2] چند عضو می‌دهد؟",
     "en": "How many members does friends[0:2] give?"
    },
    "options": [
     {
      "fa": "2",
      "en": "2"
     },
     {
      "fa": "3",
      "en": "3"
     },
     {
      "fa": "1",
      "en": "1"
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
     "en": "Indexes start from zero, so the largest allowed index is 3; grades[4] asks for a fifth slot that does not exist and gives an IndexError."
    }
   },
   {
    "bad": "friends.append('نگار', 'رضا')",
    "why": {
     "fa": "append هر بار فقط یک عضو می‌گیرد؛ دو آرگومان یعنی TypeError. برای دو عضو، دو بار append صدا بزن.",
     "en": "append takes only one member at a time; two arguments mean a TypeError. For two members call append twice."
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
   "en": "Dictionaries"
  },
  "goal": {
   "fa": "در پایان این درس داده‌ها را با کلید ذخیره و بازیابی می‌کنی، عضو تازه اضافه می‌کنی و با get از خطا جلوگیری می‌کنی.",
   "en": "By the end of this lesson you will store and retrieve data by key, add new members and use get to stay safe from errors."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "در دفترچهٔ تلفن، اسم را نگاه می‌کنی و شماره را پیدا می‌کنی؛ نه اینکه از شمارهٔ اول تا آخر یکی‌یکی امتحان کنی. دیکشنری (Dictionary) هم همین کار را می‌کند: هر عضو یک جفت کلید (Key) و مقدار (Value) است و به جای اندیس عددی، با کلید به داده می‌رسیم. هر جا داده‌ها اسم دارند، مثل مشخصات دانش‌آموز یا قیمت میوه‌ها، دیکشنری بهترین انتخاب است.",
     "en": "In a phone book you look at a name and find the number; you do not try every number from first to last. A dictionary does the same: each member is a pair of key and value, and instead of a numeric index we reach the data by its key. Wherever data has names, like student details or fruit prices, a dictionary is the best choice."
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
     "en": "If you read a key with brackets that does not exist, Python gives a KeyError; but there is a safer way: the get method. If the key is not found, get returns None, and you can set a default; get('bread', 0) means if there is no bread, give zero. Adding a new member is like slipping a new page into the notebook: just write the key with =."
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
     "en": "Tip: values gives all the values at once and keys gives all the keys; then you can add them up with sum, like the total of several months of savings in one line."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "سبد میوه داری: سه سیب و دو موز. پنج پرتقال اضافه کن و بعد دو چیز را چاپ کن: تعداد کل میوه‌های سبد و تعداد kiwi با get و پیش‌فرض صفر.",
    "en": "You have a fruit basket with three apples and two bananas. Add five oranges, then print two things: the total number of fruits and the number of kiwis using get with a default of zero."
   },
   "hint": {
    "fa": "با basket['orange'] = 5 عضو تازه بساز؛ کل میوه‌ها جمع سه مقدار است.",
    "en": "Create the new member with basket['orange'] = 5; the total is the sum of the three values."
   },
   "starter": "basket = {'apple': 3, 'banana': 2}\n# پرتقال را اضافه کن، بعد کل میوه‌ها و kiwi با get را چاپ کن",
   "solution": "basket = {'apple': 3, 'banana': 2}\nbasket['orange'] = 5\nprint(basket['apple'] + basket['banana'] + basket['orange'])\nprint(basket.get('kiwi', 0))",
   "expected": "10\n0"
  },
  "quiz": [
   {
    "q": {
     "fa": "در دیکشنری با چه چیزی به مقدار می‌رسیم؟",
     "en": "In a dictionary, what do we use to reach a value?"
    },
    "options": [
     {
      "fa": "با اندیس عددی از 0",
      "en": "a numeric index from 0"
     },
     {
      "fa": "با کلید",
      "en": "a key"
     },
     {
      "fa": "با ترتیب حروف الفبا",
      "en": "alphabetical order"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "prices.get(\"bread\", 0) وقتی کلید bread وجود ندارد چه برمی‌گرداند؟",
     "en": "What does prices.get(\"bread\", 0) return when the key bread does not exist?"
    },
    "options": [
     {
      "fa": "خطا می‌دهد",
      "en": "it raises an error"
     },
     {
      "fa": "None",
      "en": "None"
     },
     {
      "fa": "0",
      "en": "0"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اگر با براکت کلید ناموجود را بخوانیم چه می‌شود؟",
     "en": "What happens if we read a missing key with brackets?"
    },
    "options": [
     {
      "fa": "خطای KeyError",
      "en": "a KeyError error"
     },
     {
      "fa": "None برمی‌گردد",
      "en": "it returns None"
     },
     {
      "fa": "عضو تازه ساخته می‌شود",
      "en": "a new member is created"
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
     "en": "The key age is not defined in the dictionary; with brackets you get a KeyError. Either add the key or read with get and a default."
    }
   },
   {
    "bad": "print(student[name])",
    "why": {
     "fa": "کلید باید متن باشد؛ name بدون گیومه یعنی اسم یک متغیر دیگر و پایتون NameError می‌دهد. بنویس student[\"name\"].",
     "en": "The key must be text; name without quotes means the name of another variable and Python gives a NameError. Write student[\"name\"]."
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
   "en": "Working with Files"
  },
  "goal": {
   "fa": "در پایان این درس یک فایل متنی می‌سازی، در آن می‌نویسی و بعد محتوایش را خط به خط می‌خوانی.",
   "en": "By the end of this lesson you will create a text file, write into it and then read its content back."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "یادداشت‌هایی که در دفتر می‌نویسی، فردا هم همان‌جا هستند؛ ولی متغیرهای پایتون با بسته شدن برنامه پاک می‌شوند. برای ماندگار کردن داده‌ها آن را در فایل (File) ذخیره می‌کنیم؛ مثل بردن لیست خرید از حافظه روی کاغذ. دستور open دو چیز می‌گیرد: اسم فایل و حالت کار؛ w برای نوشتن و r برای خواندن.",
     "en": "Notes you write in a notebook stay there tomorrow; but Python variables are wiped when the program closes. To make data last we store it in a file, like moving the shopping list from memory onto paper. The open command takes two things: the file name and the mode; w for writing and r for reading."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "بهترین شکل کار با فایل، هم‌راهی با with است: وقتی بلوک with تمام شود پایتون خودش فایل را می‌بندد، مثل اینکه بعد از خواندن کتاب را سر جای قفسه بگذاری. اسم f فقط یک اسم قراردادی برای فایل بازشده است. در متن، ترکیب بک‌اسلش و حرف n یعنی برو به خط بعد؛ مثل زدن دکمهٔ Enter.",
     "en": "The best way to work with files is together with with: when the with block ends, Python closes the file itself, like putting a book back on the shelf after reading. The name f is just a conventional name for the opened file. In text, the backslash with the letter n means go to the next line, like pressing Enter."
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
     "en": "Tip: mode w rebuilds the file each time and wipes the old content; to add to the end of a file without wiping, there is mode a."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "فایلی به نام diary.txt بساز، جملهٔ امروز روز خوبی بود را در آن بنویس، بعد همان جمله را از فایل بخوان و چاپ کن.",
    "en": "Create a file named diary.txt, write the sentence today was a good day in it, then read the sentence from the file and print it."
   },
   "hint": {
    "fa": "اول با w بنویس و فایل را ببند، بعد با r بخوان؛ برای چاپ تمیز از strip استفاده کن.",
    "en": "First write with w and close the file, then read with r; use strip for a clean print."
   },
   "starter": "with open('diary.txt', 'w', encoding='utf-8') as f:\n    # جمله را بنویس، بعد فایل را با r بخوان و چاپ کن",
   "solution": "with open('diary.txt', 'w', encoding='utf-8') as f:\n    f.write('امروز روز خوبی بود\\n')\n\nwith open('diary.txt', 'r', encoding='utf-8') as f:\n    print(f.read().strip())",
   "expected": "امروز روز خوبی بود"
  },
  "quiz": [
   {
    "q": {
     "fa": "حالت w در open چه کاری می‌کند؟",
     "en": "What does mode w do in open?"
    },
    "options": [
     {
      "fa": "فایل را برای خواندن باز می‌کند",
      "en": "it opens the file for reading"
     },
     {
      "fa": "فایل را برای نوشتن باز می‌کند",
      "en": "it opens the file for writing"
     },
     {
      "fa": "فایل را قفل می‌کند",
      "en": "it locks the file"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "فایدهٔ with هنگام کار با فایل چیست؟",
     "en": "What is the benefit of with when working with files?"
    },
    "options": [
     {
      "fa": "فایل را خودش می‌بندد",
      "en": "it closes the file by itself"
     },
     {
      "fa": "فایل را سریع‌تر می‌کند",
      "en": "it makes the file faster"
     },
     {
      "fa": "فایل را رمز می‌کند",
      "en": "it encrypts the file"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "چرا encoding=\"utf-8\" را می‌نویسیم؟",
     "en": "Why do we write encoding=\"utf-8\"?"
    },
    "options": [
     {
      "fa": "تا فایل کوچک‌تر شود",
      "en": "so the file becomes smaller"
     },
     {
      "fa": "تا فایل سریع‌تر باز شود",
      "en": "so the file opens faster"
     },
     {
      "fa": "تا متن فارسی درست ذخیره شود",
      "en": "so Persian text is stored correctly"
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
     "en": "Without close or with, the data may never settle into the file and the file stays open. Always work with with so Python closes it itself."
    }
   },
   {
    "bad": "f = open('diary.txt', 'r')",
    "why": {
     "fa": "خواندن فایلی که هنوز ساخته نشده پیام FileNotFoundError می‌دهد؛ اول با حالت w بسازش، بعد با r بخوان.",
     "en": "Reading a file that does not exist yet gives a FileNotFoundError; first create it with mode w, then read with r."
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
   "en": "Modules"
  },
  "goal": {
   "fa": "در پایان این درس با import جعبه‌ابزارهای آمادهٔ math و random را باز می‌کنی و از ریشهٔ دوم، عدد پی و تاس تصادفی استفاده می‌کنی.",
   "en": "By the end of this lesson you will open the ready toolboxes math and random with import, and use square roots, pi and a random dice."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی به کتابخانهٔ مدرسه می‌روی، کتاب را نمی‌خری؛ امانت می‌گیری. ماژول (Module) هم جعبه‌ابزار آماده‌ای است که پایتون از قبل دارد و با دستور import بازش می‌کنیم. ماژول math ریاضیِ حرفه‌ای دارد: ریشهٔ دوم با sqrt، عدد پی با pi، و گرد کردن به پایین و بالا با floor و ceil.",
     "en": "When you go to the school library you do not buy a book; you borrow it. A module is a ready toolbox that Python already has and we open it with the import command. The math module has professional maths: square root with sqrt, the number pi with pi, and rounding down and up with floor and ceil."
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
     "en": "A random number means a fresh unpredictable number each time, like throwing a dice. But while you are learning, this disorder makes testing code hard; today and tomorrow must give the same answer. The solution is random.seed: we say start from a known starting point; after that the sequence of numbers always becomes the same, and your classmate with the same code gets exactly these numbers."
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
     "en": "Tip: randint(1, 6) gives a number from 1 to 6 and 6 itself is included, like a real dice with six faces. If you do not set the seed, every run gives fresh numbers."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "با random یک تاس بینداز: اول seed را روی 42 بگذار، بعد با randint(1, 6) عدد بگیر و با f-string جمله‌ای شبیه تاس: و عدد چاپ کن.",
    "en": "Throw a dice with random: first set the seed to 42, then get a number with randint(1, 6) and print a sentence like dice: followed by the number, using an f-string."
   },
   "hint": {
    "fa": "دو خط: اول random.seed(42)، بعد dice = random.randint(1, 6).",
    "en": "Two lines: first random.seed(42), then dice = random.randint(1, 6)."
   },
   "starter": "import random\n\n# seed را 42 کن، یک تاس بینداز و با f-string چاپش کن",
   "solution": "import random\n\nrandom.seed(42)\ndice = random.randint(1, 6)\nprint(f'تاس: {dice}')",
   "expected": "تاس: 6"
  },
  "quiz": [
   {
    "q": {
     "fa": "برای استفاده از ماژول math اول چه می‌کنیم؟",
     "en": "What do we do first to use the math module?"
    },
    "options": [
     {
      "fa": "فایلش را می‌خریم",
      "en": "we buy its file"
     },
     {
      "fa": "با import بازش می‌کنیم",
      "en": "we open it with import"
     },
     {
      "fa": "با def تعریفش می‌کنیم",
      "en": "we define it with def"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "math.sqrt(16) چه می‌دهد؟",
     "en": "What does math.sqrt(16) give?"
    },
    "options": [
     {
      "fa": "16",
      "en": "16"
     },
     {
      "fa": "8.0",
      "en": "8.0"
     },
     {
      "fa": "4.0",
      "en": "4.0"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "کار random.seed چیست؟",
     "en": "What does random.seed do?"
    },
    "options": [
     {
      "fa": "دنبالهٔ اعداد را از نقطهٔ معلوم شروع می‌کند",
      "en": "it starts the number sequence from a known point"
     },
     {
      "fa": "اعداد را بزرگ‌تر می‌کند",
      "en": "it makes the numbers bigger"
     },
     {
      "fa": "اعداد را منفی می‌کند",
      "en": "it makes the numbers negative"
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
     "en": "You must open the module first: import math; then math.sqrt(16). Without import Python does not know sqrt and gives a NameError."
    }
   },
   {
    "bad": "random.randint(6, 1)",
    "why": {
     "fa": "randint اول کران پایین را می‌خواهد بعد کران بالا؛ وقتی شروع از پایان بزرگ‌تر است ValueError می‌گیری. بنویس randint(1, 6).",
     "en": "randint wants the lower bound first then the upper one; when the start is bigger than the end you get a ValueError. Write randint(1, 6)."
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
   "en": "Project: Simple Calculator"
  },
  "goal": {
   "fa": "در پایان این درس همهٔ آموخته‌ها را کنار هم می‌گذاری و تابع calc می‌سازی که چهار عمل اصلی را انجام می‌دهد.",
   "en": "By the end of this lesson you will put everything together and build a calc function that performs the four basic operations."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "زمانش رسیده که همهٔ چیزهایی که یاد گرفتی را در یک پروژهٔ واقعی کنار هم بگذاری. می‌خواهیم ماشین‌حسابی بسازیم که مثل ماشین‌حساب جیبی‌ات چهار عمل اصلی را بلد باشد. تابع calc سه ورودی می‌گیرد: دو عدد و علامت عمل. داخل آن با if و elif می‌پرسیم کدام عملگر است و جواب را با return پس می‌دهیم.",
     "en": "The time has come to put everything you have learned together in one real project. We want a calculator that knows the four basic operations like your pocket calculator. The calc function takes three inputs: two numbers and the operation sign. Inside, with if and elif we ask which operator it is and give the answer back with return."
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
     "en": "Now see the real power of this function: with a for loop we can test all four operators one after another on the same two numbers, like listing all possible answers on a small piece of paper. Big projects repeat the same pattern: one function doing the main job and a loop calling it many times."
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
     "en": "Tip: in the final version we return None for an unknown operator so the program does not close and you can later show a friendly error message. Taming division by zero with a new if is a good exercise for you."
    }
   }
  ],
  "exercise": {
   "prompt": {
    "fa": "تابع calc درس را کامل کن و سه صدا زدن اضافه کن: 12 ضرب در 3، تقسیم 9 بر 2 و جمع 7 با 8. هر سه نتیجه را چاپ کن.",
    "en": "Complete the calc function from the lesson and add three calls: 12 times 3, 9 divided by 2, and 7 plus 8. Print all three results."
   },
   "hint": {
    "fa": "الگوی درس را نگه دار و فقط سه خط print پایانی را با اعداد تازه بنویس.",
    "en": "Keep the pattern from the lesson and write only the three final print lines with the new numbers."
   },
   "starter": "def calc(a, op, b):\n    # چهار عمل را با if و elif بنویس و سه بار صدا بزن و چاپ کن",
   "solution": "def calc(a, op, b):\n    if op == '+':\n        return a + b\n    elif op == '-':\n        return a - b\n    elif op == '*':\n        return a * b\n    elif op == '/':\n        return a / b\n    return None\n\nprint(calc(12, '*', 3))\nprint(calc(9, '/', 2))\nprint(calc(7, '+', 8))",
   "expected": "36\n4.5\n15"
  },
  "quiz": [
   {
    "q": {
     "fa": "تابع calc چند ورودی دارد؟",
     "en": "How many inputs does the calc function take?"
    },
    "options": [
     {
      "fa": "2",
      "en": "2"
     },
     {
      "fa": "3",
      "en": "3"
     },
     {
      "fa": "4",
      "en": "4"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در تابع calc، جواب calc(10, \"/\", 5) چیست؟",
     "en": "In the calc function, what is the result of calc(10, \"/\", 5)?"
    },
    "options": [
     {
      "fa": "2",
      "en": "2"
     },
     {
      "fa": "5",
      "en": "5"
     },
     {
      "fa": "2.0",
      "en": "2.0"
     }
    ],
    "answer": 2
   },
   {
    "q": {
     "fa": "اگر op هیچ‌کدام از چهار علامت نباشد چه برگردانده می‌شود؟",
     "en": "If op is none of the four signs, what is returned?"
    },
    "options": [
     {
      "fa": "None",
      "en": "None"
     },
     {
      "fa": "صفر",
      "en": "zero"
     },
     {
      "fa": "برنامه خطا می‌دهد",
      "en": "the program errors"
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
     "en": "Before calling, the function must be defined with def; otherwise you get a NameError saying calc is not defined."
    }
   },
   {
    "bad": "calc(10, /, 5)",
    "why": {
     "fa": "علامت عمل باید متن باشد و داخل گیومه بیاید؛ بدون گیومه پایتون آن را کد می‌داند و SyntaxError می‌دهد. بنویس calc(10, \"/\", 5).",
     "en": "The operation sign must be text inside quotes; without quotes Python takes it as code and gives a SyntaxError. Write calc(10, \"/\", 5)."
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
   "en": "Think Like a Computer"
  },
  "goal": {
   "fa": "در پایان این درس می‌فهمی برنامه‌نویسی یعنی شکستن یک کار بزرگ به قدم‌های کوچک و ترتیب‌دار، و می‌توانی یک الگوریتم چهار قدمی ساده را بنویسی و اجرا کنی.",
   "en": "By the end of this lesson you will understand that programming means breaking a big task into small ordered steps, and you will write and run a simple four-step algorithm."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "کامپیوتر مثل یک ربات آشپز است: بسیار سریع است، اما فقط دستورهای دقیق را اجرا می‌کند. اگر بگویی «یک خوراک خوشمزه درست کن» گیج می‌شود؛ اگر بگویی «۱. نان را بردار ۲. پنیر بگذار ۳. تکه کن» دقیقاً همان را انجام می‌دهد. به این فهرست قدم‌های مرتب، الگوریتم می‌گوییم. برنامه‌نویسی یعنی نوشتن الگوریتم به زبانی که کامپیوتر می‌فهمد.",
     "en": "A computer is like a cooking robot: very fast, but it only follows exact instructions. If you say 'make me something tasty' it gets confused; if you say '1. take the bread 2. add the cheese 3. cut it' it does exactly that. Such an ordered list of steps is called an algorithm. Programming means writing an algorithm in a language the computer understands."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "در این دوره با زبان پایتون آشنا می‌شویم؛ زبانی که متنش شبیه انگلیسی ساده است و برای شروع عالی است. مسیر ما چهار ایستگاه دارد: اول پایتون پایه، بعد NumPy برای محاسبه‌های سریع، بعد Pandas برای کار با جدول‌ها و در آخر Matplotlib برای رسم نمودار. همین امروز اولین قدم را برمی‌داریم.",
     "en": "In this course we get to know Python, a language whose text looks like simple English and is perfect for starting out. Our journey has four stations: first Python basics, then NumPy for fast calculation, then Pandas for working with tables and finally Matplotlib for drawing charts. Today we take the first step."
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
     "en": "Tip: the order of steps matters! If in cooking you run 'cut it' before 'take the bread', you chop your empty hands. The computer executes the steps exactly in the order they are written."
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
    "en": "Complete the sandwich algorithm: the steps list is in the code; print each step numbered with a loop. The output must be three numbered lines."
   },
   "starter": "steps = ['get the bread', 'add the cheese', 'enjoy!']\n# print each step with its number: 1, 2, 3\n",
   "hint": {
    "fa": "از enumerate(steps, 1) استفاده کن تا شماره کنار اسم بیاید و با print بچاپش.",
    "en": "Use enumerate(steps, 1) to pair each number with the name, then print them."
   },
   "solution": "steps = ['get the bread', 'add the cheese', 'enjoy!']\nfor i, s in enumerate(steps, 1):\n    print(i, s)",
   "expected": "1 get the bread\n2 add the cheese\n3 enjoy!"
  },
  "quiz": [
   {
    "q": {
     "fa": "الگوریتم چیست؟",
     "en": "What is an algorithm?"
    },
    "options": [
     {
      "fa": "فهرستی از قدم‌های مرتب برای انجام یک کار",
      "en": "an ordered list of steps to do a task"
     },
     {
      "fa": "یک نوع کامپیوتر گران‌قیمت",
      "en": "an expensive type of computer"
     },
     {
      "fa": "نام زبان برنامه‌نویسی پایتون",
      "en": "the name of the Python language"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "اگر دستورهای مبهم به کامپیوتر بدهیم چه می‌شود؟",
     "en": "What happens if we give the computer vague instructions?"
    },
    "options": [
     {
      "fa": "خودش حدس می‌زند و کار را درست انجام می‌دهد",
      "en": "it guesses and does the task right by itself"
     },
     {
      "fa": "نمی‌تواند درست اجرا کند؛ باید قدم‌ها دقیق و مرتب باشند",
      "en": "it cannot run properly; steps must be exact and ordered"
     },
     {
      "fa": "کامپیوتر خاموش می‌شود",
      "en": "the computer shuts down"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در کد بالا بعد از اجرای n = n * 2 مقدار n چند است اگر اول 3 بود؟",
     "en": "In the code above, after running n = n * 2, what is n if it started as 3?"
    },
    "options": [
     {
      "fa": "3",
      "en": "3"
     },
     {
      "fa": "6",
      "en": "6"
     },
     {
      "fa": "9",
      "en": "9"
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
     "en": "The computer cannot understand sentences like 'build a game'; write small, exact, ordered steps it can execute."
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
   "en": "while Loops: As Long As..."
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی با while کاری را چند بار تکرار کنی، شرط توقف بگذاری و حلقهٔ بی‌نهایت را بشناسی تا برنامه‌ات قفل نکند.",
   "en": "By the end of this lesson you can repeat work with while, set a stopping condition and recognize infinite loops before they freeze your program."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "while یعنی «تا وقتی که شرط درست است، ادامه بده». مثل شستن ظرف‌ها: تا وقتی که ظرفی در سینک مانده، بشور؛ وقتی سینک خالی شد، بایست. شرطِ حلقه یک عبارت درست/غلط است و هر بار قبل از هر دور، دوباره چک می‌شود.",
     "en": "while means 'as long as the condition is True, keep going'. Like washing dishes: as long as there is a dish in the sink, keep washing; when the sink is empty, stop. The loop condition is a True/False expression checked again before every turn."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "خطر بزرگ while این است که اگر شرط هیچ‌وقت غلط نشود، حلقه برای همیشه می‌چرخد و برنامه قفل می‌کند؛ به این می‌گویند حلقهٔ بی‌نهایت. برای جلوگیری، همیشه داخل حلقه چیزی باید تغییر کند که به شرط نزدیک شود؛ مثل count = count - 1 که شمارنده را کم می‌کند.",
     "en": "The big danger of while is that if the condition never becomes False, the loop spins forever and the program freezes; that is an infinite loop. To avoid it, something inside the loop must change toward the condition — like count = count - 1, which lowers the counter."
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
     "en": "Tip: the line after while is indented by four spaces; the indentation tells Python which lines are 'inside' the loop. Forget it and you get an IndentationError."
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
    "en": "Build a countdown from 5 to 1 with while, then print Go! after the loop — one number per line."
   },
   "starter": "n = 5\n# while n is greater than 0: print it and decrease it\n# after the loop print 'Go!'\n",
   "hint": {
    "fa": "شرط while n > 0 است؛ داخل حلقه n را چاپ کن و بعد n = n - 1 بنویس.",
    "en": "The condition is while n > 0; inside the loop print n and then write n = n - 1."
   },
   "solution": "n = 5\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint('Go!')",
   "expected": "5\n4\n3\n2\n1\nGo!"
  },
  "quiz": [
   {
    "q": {
     "fa": "حلقهٔ while چه زمانی متوقف می‌شود؟",
     "en": "When does a while loop stop?"
    },
    "options": [
     {
      "fa": "وقتی شرط آن False شود",
      "en": "when its condition becomes False"
     },
     {
      "fa": "وقتی دقیقاً ده بار بچرخد",
      "en": "after exactly ten turns"
     },
     {
      "fa": "هرگز متوقف نمی‌شود",
      "en": "it never stops"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "حلقهٔ بی‌نهایت از کجا می‌آید؟",
     "en": "Where does an infinite loop come from?"
    },
    "options": [
     {
      "fa": "وقتی شرط هیچ‌وقت غلط نشود",
      "en": "when the condition never becomes False"
     },
     {
      "fa": "وقتی از print استفاده کنیم",
      "en": "when we use print"
     },
     {
      "fa": "وقتی متغیر عدد اعشاری باشد",
      "en": "when a variable is a decimal number"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "در کد دوم درس، آخرین عددی که به total اضافه شد چه بود؟",
     "en": "In the second code block of this lesson, which number was added to total last?"
    },
    "options": [
     {
      "fa": "5",
      "en": "5"
     },
     {
      "fa": "6",
      "en": "6"
     },
     {
      "fa": "21",
      "en": "21"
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
     "en": "count is never decreased so the condition stays True forever and the program freezes; you must write count = count - 1 inside the loop."
    }
   },
   {
    "bad": "while count > 0:\nprint(count)",
    "why": {
     "fa": "خطوط داخل حلقه باید تورفتگی داشته باشند؛ بدون تورفتگی پایتون نمی‌فهمد چه چیزی داخل حلقه است و IndentationError می‌دهد.",
     "en": "Lines inside a loop must be indented; without indentation Python cannot tell what is inside the loop and raises IndentationError."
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
   "en": "for Loops and range"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی با for و range روی دنباله‌ای از اعداد حرکت کنی، جدول ضرب بسازی و جمع ۱ تا ۱۰۰ را در دو خط حساب کنی.",
   "en": "By the end of this lesson you can walk through a sequence of numbers with for and range, build a multiplication table and sum 1 to 100 in two lines."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "وقتی از قبل می‌دانی چند بار می‌خواهی تکرار کنی، for با range دوست توست. range(1, 6) یعنی اعداد ۱ تا ۵؛ عدد دوم هرگز شامل نمی‌شود، مثل دروازه‌ای که قبل از رسیدن به عدد دوم بسته می‌شود. for مثل معلمی است که هر عدد را یکی‌یکی به دست می‌دهد.",
     "en": "When you already know how many times to repeat, for with range is your friend. range(1, 6) means the numbers 1 to 5; the second number is never included, like a gate that closes right before reaching it. for is like a teacher handing out the numbers one by one."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "range سه حالت دارد: range(5) از صفر شروع می‌کند، range(3, 12) از ۳ تا ۱۱ می‌رود و پارامتر سوم قدم است؛ range(3, 12, 3) یعنی ۳، ۶، ۹. با for می‌توانی روی هر چیز قابل‌شماری حرکت کنی: رشته‌ها، فهرست‌ها و range.",
     "en": "range has three forms: range(5) starts from zero, range(3, 12) goes from 3 to 11 and the third parameter is the step; range(3, 12, 3) gives 3, 6, 9. With for you can walk over anything countable: strings, lists and range."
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
     "en": "Tip: the sum of all numbers 1 to 100 equals 5050 — the famous school problem Gauss solved. A computer computes it in a blink."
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
    "en": "Compute the sum of squares from 1 to 5 with for and range (1+4+9+16+25) and print the result."
   },
   "starter": "total = 0\n# loop over range(1, 6) and add each square to total\n# then print total\n",
   "hint": {
    "fa": "داخل حلقه بنویس total = total + i * i و بعد از حلقه print(total) کن.",
    "en": "Inside the loop write total = total + i * i, then print(total) after the loop."
   },
   "solution": "total = 0\nfor i in range(1, 6):\n    total = total + i * i\nprint(total)",
   "expected": "55"
  },
  "quiz": [
   {
    "q": {
     "fa": "range(1, 6) کدام اعداد را می‌دهد؟",
     "en": "Which numbers does range(1, 6) give?"
    },
    "options": [
     {
      "fa": "۱ تا ۶ شامل هر دو",
      "en": "1 to 6 including both ends"
     },
     {
      "fa": "۱ تا ۵ (عدد دوم شامل نیست)",
      "en": "1 to 5 (second number not included)"
     },
     {
      "fa": "۰ تا ۵",
      "en": "0 to 5"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "range(3, 12, 3) چه دنباله‌ای می‌سازد؟",
     "en": "What sequence does range(3, 12, 3) build?"
    },
    "options": [
     {
      "fa": "۳، ۶، ۹",
      "en": "3, 6, 9"
     },
     {
      "fa": "۳ تا ۱۲ تک‌به‌تک",
      "en": "3 to 12 one by one"
     },
     {
      "fa": "۱۲ بار عدد ۳",
      "en": "the number 3 twelve times"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "جمع ۱ تا ۱۰۰ چند می‌شود؟",
     "en": "What is the sum of 1 to 100?"
    },
    "options": [
     {
      "fa": "1000",
      "en": "1000"
     },
     {
      "fa": "5050",
      "en": "5050"
     },
     {
      "fa": "500",
      "en": "500"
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
     "en": "A for line needs a colon at the end and the next line must be indented; otherwise you get a SyntaxError."
    }
   },
   {
    "bad": "for i in range(1, 6, 0):\n    print(i)",
    "why": {
     "fa": "قدم صفر یعنی هیچ پیشرفتی نیست؛ پایتون با ValueError توقف می‌کند چون حلقه هیچ‌وقت جلو نمی‌رود.",
     "en": "A step of zero means no progress; Python raises ValueError because the loop can never advance."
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
   "en": "Strings: Working with Text"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی حرف‌های یک رشته را با اندیس برداری کنی، طولش را بگیری، بزرگش کنی و با f-string جمله بسازی.",
   "en": "By the end of this lesson you can pick letters of a string by index, measure its length, uppercase it and build sentences with f-strings."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "رشته یعنی زنجیره‌ای از حرف‌ها که با گیومه نوشته می‌شود. هر حرف یک شماره دارد: اندیس. نکتهٔ جالب: شمردن از صفر شروع می‌شود، پس word[0] حرف اول است؛ و اندیس منفی از آخر می‌شمارد، پس word[-1] حرف آخر است. مثل پلاک ماشین که هر خانه جای خودش را دارد.",
     "en": "A string is a chain of letters written inside quotes. Every letter has a number: the index. Fun fact: counting starts at zero, so word[0] is the first letter; and a negative index counts from the end, so word[-1] is the last letter. Like a license plate where every slot has its place."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "رشته‌ها خودشان تغییر نمی‌کنند؛ متدها مثل upper() یک نسخهٔ بزرگ‌شده برمی‌گردانند. با len() طول را می‌گیری و با count() دنبال تعداد یک حرف می‌گردی. برای ترکیب متن و عدد، f-string بهترین دوست توست: داخل آکولاد متغیر می‌گذاری و پایتون خودش متن و عدد را قشنگ کنار هم می‌چیند.",
     "en": "Strings never change themselves; methods like upper() return a new uppercased copy. len() gives the length and count() searches how many times a letter appears. To combine text and numbers, f-strings are your best friend: put variables inside braces and Python lays text and numbers together nicely."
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
     "en": "Tip: strings are immutable. Writing word[0] = 'P' raises TypeError in Python; you must build a new string instead."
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
    "en": "For the string programming print three things: its length, the first letter and the last letter — one per line."
   },
   "starter": "word = 'programming'\n# print: len(word), word[0], word[-1]\n",
   "hint": {
    "fa": "سه بار print بنویس: print(len(word))، بعد word[0] و در آخر word[-1].",
    "en": "Write three prints: print(len(word)), then word[0] and finally word[-1]."
   },
   "solution": "word = 'programming'\nprint(len(word))\nprint(word[0])\nprint(word[-1])",
   "expected": "11\np\ng"
  },
  "quiz": [
   {
    "q": {
     "fa": "word = 'python'؛ خروجی word[1] چیست؟",
     "en": "With word = 'python', what is word[1]?"
    },
    "options": [
     {
      "fa": "p",
      "en": "p"
     },
     {
      "fa": "y",
      "en": "y"
     },
     {
      "fa": "t",
      "en": "t"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "اندیس -1 در رشته به چه معناست؟",
     "en": "What does index -1 mean in a string?"
    },
    "options": [
     {
      "fa": "حرف اول",
      "en": "the first letter"
     },
     {
      "fa": "حرف آخر",
      "en": "the last letter"
     },
     {
      "fa": "خطا می‌دهد",
      "en": "it raises an error"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "چگونه یک عدد را وسط متن چاپ کنیم؟",
     "en": "How do we print a number in the middle of text?"
    },
    "options": [
     {
      "fa": "با f-string و آکولاد",
      "en": "with an f-string and braces"
     },
     {
      "fa": "با ضرب رشته در عدد",
      "en": "by multiplying the string by the number"
     },
     {
      "fa": "نمی‌شود؛ متن و عدد قاطعند",
      "en": "it is impossible; text and numbers never mix"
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
     "en": "Valid indexes are 0 to 5 (length 6); index 10 is outside the string and raises IndexError."
    }
   },
   {
    "bad": "age = 12\nprint('age: ' + age)",
    "why": {
     "fa": "متن و عدد با + جمع نمی‌شوند؛ TypeError می‌گیری. یا age = str(age) کن یا از f-string استفاده کن: print(f'age: {age}').",
     "en": "Text and numbers cannot be added with +; you get TypeError. Either convert with str(age) or use an f-string: print(f'age: {age}')."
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
   "en": "print and input: Talking to Your Program"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی خروجی را با print قشنگ‌سازی کنی، ورودی کاربر را با input بگیری و متن را به عدد تبدیل کنی.",
   "en": "By the end of this lesson you can beautify output with print, take user input with input and convert text to numbers."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "print چند کارت بازی دارد: با کاما چند چیز را کنار هم می‌چاپد و خودش فاصله می‌گذارد؛ با sep فاصلهٔ بین اجزا را عوض می‌کنی و با end کاری می‌کنی که خط تمام نشود. در همین سایت دکمهٔ Run از Pyodide استفاده می‌کند و ورودی کیبورد ندارد؛ در دفترچه‌های محلی، input('سؤال') یک متن از کاربر می‌گیرد.",
     "en": "print has several cards up its sleeve: with a comma it prints several things side by side and adds spaces itself; sep changes the separator between parts and end stops the line break. On this site the Run button uses Pyodide which has no keyboard input; in local notebooks, input('question') reads text from the user."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "نکتهٔ طلایی: input همیشه متن می‌دهد، حتی اگر کاربر عدد بنویسد! پس اگر بخواهی با آن حساب کنی، اول باید با int() یا float() تبدیلش کنی. این تبدیل را casting می‌گویند و سر سفر هر برنامهٔ واقعی گذاشته شده است.",
     "en": "Golden rule: input always gives text, even if the user typed a number! So to do math with it you must first convert it with int() or float(). This conversion is called casting and appears in almost every real program."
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
     "en": "Tip: in this site's playground, if you need input, put the value into a variable beforehand — like name = 'Ali' — and swap it for input() in your own real app."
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
    "en": "Given the name 'Dara' and the textual age '12', convert the age to a number and print with one f-string: Dara is 12 years old"
   },
   "starter": "name = 'Dara'\nage_text = '12'\n# 1) convert age_text to an int named age\n# 2) print f'{name} is {age} years old'\n",
   "hint": {
    "fa": "age = int(age_text) و بعد print(f'{name} is {age} years old').",
    "en": "age = int(age_text) and then print(f'{name} is {age} years old')."
   },
   "solution": "name = 'Dara'\nage_text = '12'\nage = int(age_text)\nprint(f'{name} is {age} years old')",
   "expected": "Dara is 12 years old"
  },
  "quiz": [
   {
    "q": {
     "fa": "خروجی input() همیشه از چه نوعی است؟",
     "en": "What type does input() always return?"
    },
    "options": [
     {
      "fa": "int",
      "en": "int"
     },
     {
      "fa": "str",
      "en": "str"
     },
     {
      "fa": "float",
      "en": "float"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "print('a', 'b', sep='-') چه چاپ می‌کند؟",
     "en": "What does print('a', 'b', sep='-') print?"
    },
    "options": [
     {
      "fa": "a b",
      "en": "a b"
     },
     {
      "fa": "a-b",
      "en": "a-b"
     },
     {
      "fa": "ab",
      "en": "ab"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "کدام خط عدد متنی '25' را به عدد تبدیل می‌کند؟",
     "en": "Which line converts the textual number '25' to a number?"
    },
    "options": [
     {
      "fa": "n = str('25')",
      "en": "n = str('25')"
     },
     {
      "fa": "n = int('25')",
      "en": "n = int('25')"
     },
     {
      "fa": "n = '25' + 0",
      "en": "n = '25' + 0"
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
     "en": "age is text; text + number raises TypeError. First do age = int(age), then add."
    }
   },
   {
    "bad": "n = int('12.5')",
    "why": {
     "fa": "int فقط از متن عدد کامل می‌سازد؛ برای اعشار از float('12.5') استفاده کن.",
     "en": "int only builds whole numbers from text; for decimals use float('12.5')."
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
   "en": "Tuples and Sets"
  },
  "goal": {
   "fa": "در پایان این درس می‌توانی تاپل بسازی و باز کنید، بفهمی کجا تاپل بهتر از لیست است و با set تکراری‌ها را حذف کنی.",
   "en": "By the end of this lesson you can build and unpack tuples, know when a tuple beats a list and remove duplicates with set."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "تاپل مثل لیست است اما با پرانتز و قفل‌شده: بعد از ساختن، هیچ‌وقت عوض نمی‌شود. برای مختل Sections مثل مختصات نقطه (۳, ۴) یا تاریخ تولد عالی است چون قدم‌هایش را کسی نمی‌تواند جابه‌جا کند. با x, y = point می‌توانی اجزایش را در یک خط باز کنی.",
     "en": "A tuple is like a list but with parentheses and a lock: once built it never changes. It is perfect for fixed things like a point (3, 4) or a birthday, because nobody can shuffle its pieces. With x, y = point you unpack the parts in one line."
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "مجموعه (set) مثل سبدی است که از هر میوه فقط یکی می‌پذیرد؛ تکراری‌ها خودکار حذف می‌شوند. این برای «چه زبان‌هایی در کلاس صحبت می‌شود؟» یا «اسامی یکتا از یک فهرست» بی‌نظیر است. سرجست‌وجوی عضویت هم سریع است: in.",
     "en": "A set is like a basket that accepts only one of each fruit; duplicates vanish automatically. It is unbeatable for 'which languages are spoken in class?' or 'unique names from a list'. Membership checks are fast too: in."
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
     "en": "Tip: writing point[0] = 9 raises TypeError; a tuple is immutable. If you want a changeable version, use a list: point = [3, 4]."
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
    "en": "With the tuple rgb = (255, 128, 0) print the sum of its parts; then print the length of the set {1, 3, 3, 5, 5, 5} (count of unique numbers)."
   },
   "starter": "rgb = (255, 128, 0)\nnums = {1, 3, 3, 5, 5, 5}\n# print sum(rgb) then len(nums)\n",
   "hint": {
    "fa": "دو خط: print(sum(rgb)) و بعد print(len(nums)).",
    "en": "Two lines: print(sum(rgb)) then print(len(nums))."
   },
   "solution": "rgb = (255, 128, 0)\nnums = {1, 3, 3, 5, 5, 5}\nprint(sum(rgb))\nprint(len(nums))",
   "expected": "383\n3"
  },
  "quiz": [
   {
    "q": {
     "fa": "فرق اصلی تاپل و لیست چیست؟",
     "en": "What is the main difference between a tuple and a list?"
    },
    "options": [
     {
      "fa": "تاپل تغییر نمی‌کند، لیست تغییر می‌کند",
      "en": "a tuple never changes, a list does"
     },
     {
      "fa": "تاپل فقط عدد نگه می‌دارد",
      "en": "tuples only hold numbers"
     },
     {
      "fa": "لیست همیشه سریع‌تر است",
      "en": "lists are always faster"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "set({2, 2, 2, 3}) چند عضو دارد؟",
     "en": "How many members does set({2, 2, 2, 3}) have?"
    },
    "options": [
     {
      "fa": "2",
      "en": "2"
     },
     {
      "fa": "4",
      "en": "4"
     },
     {
      "fa": "3",
      "en": "3"
     }
    ],
    "answer": 0
   },
   {
    "q": {
     "fa": "x, y = (10, 20) بعد از اجرا x چیست؟",
     "en": "After x, y = (10, 20), what is x?"
    },
    "options": [
     {
      "fa": "10",
      "en": "10"
     },
     {
      "fa": "20",
      "en": "20"
     },
     {
      "fa": "(10, 20)",
      "en": "(10, 20)"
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
     "en": "A tuple is locked; changing a member raises TypeError. Build a list or a brand-new tuple instead."
    }
   },
   {
    "bad": "my_set = {}\nprint(type(my_set))",
    "why": {
     "fa": "آکولاد خالی یک دیکشنری می‌سازد، نه مجموعه! برای مجموعه خالی بنویس my_set = set().",
     "en": "Empty braces build a dictionary, not a set! For an empty set write my_set = set()."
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
   "en": "Project: Number Guessing Game"
  },
  "goal": {
   "fa": "در پایان این درس یک بازی حدس عدد کامل می‌سازی که همهٔ چیزهای آموخته‌شده — شرط، حلقه، لیست، تبدیل نوع — را با هم به کار می‌برد و امتیاز بازیکن را حساب می‌کند.",
   "en": "By the end of this lesson you build a complete number guessing game that uses everything learned — conditions, loops, lists, type conversion — together and computes the player's score."
  },
  "sections": [
   {
    "t": "p",
    "x": {
     "fa": "زمان فارسی: یک بازی حدس عدد واقعی! کامپیوتر یک عدد مخفی دارد (اینجا ۷) و بازیکن چند حدس می‌زند. برای هر حدس بازی به بازیکن می‌گوید بالاتر برو یا پایین‌تر، و اگر حدس درست باشد برنده می‌شود. چون در مرورگر input نداریم، حدس‌ها را در یک لیست می‌گذاریم — در کامپیوتر خودت فقط یک input() جایگزین کن و بازی زنده می‌شود!",
     "en": "Play time: a real number guessing game! The computer holds a secret number (here 7) and the player makes guesses. For each guess the game says go higher or go lower, and a correct guess wins. Because the browser has no input, we put the guesses in a list — on your own computer just replace it with a single input() call and the game comes alive!"
    }
   },
   {
    "t": "p",
    "x": {
     "fa": "همان منطق را با امتیازدهی گسترش می‌دهیم: به ازای هر شانس درست یک امتیاز. این الگو — حلقه روی ورودی‌ها + شرط + شمارنده — ستون فقرات صدها بازی و برنامهٔ واقعی است. با تغییر secret و guesses می‌توانی همین حالا بازی خودت را بسازی.",
     "en": "We extend the same logic with scoring: one point per correct hit. This pattern — loop over inputs + condition + counter — is the backbone of hundreds of real games and programs. Change secret and guesses and you are already building your own game."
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
     "en": "Tip: break in the middle of a loop means 'enough, leave the loop now'. Once the correct guess is found, spinning further is pointless."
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
    "en": "Run the game for secret = 8 with guesses [4, 10, 8] and print 'score: 1' after the loop (count of correct guesses)."
   },
   "starter": "secret = 8\nguesses = [4, 10, 8]\n# 1) for each guess print '<g> -> go higher/lower/you win!'\n# 2) count correct guesses in wins\n# 3) after the loop print('score:', wins)\n",
   "hint": {
    "fa": "همان دو بلوک درس را ترکیب کن: if/elif/else برای راهنما و یک شمارندهٔ wins که فقط روی حدس درست +1 می‌شود.",
    "en": "Combine the two blocks of the lesson: if/elif/else for hints plus a wins counter that goes +1 only on the correct guess."
   },
   "solution": "secret = 8\nguesses = [4, 10, 8]\nwins = 0\nfor g in guesses:\n    if g < secret:\n        print(g, '-> go higher')\n    elif g > secret:\n        print(g, '-> go lower')\n    else:\n        print(g, '-> you win!')\n        wins = wins + 1\nprint('score:', wins)",
   "expected": "4 -> go higher\n10 -> go lower\n8 -> you win!\nscore: 1"
  },
  "quiz": [
   {
    "q": {
     "fa": "break در حلقه چه می‌کند؟",
     "en": "What does break do in a loop?"
    },
    "options": [
     {
      "fa": "برنامه را کلاً می‌بندد",
      "en": "closes the whole program"
     },
     {
      "fa": "فقط از حلقه خارج می‌شود",
      "en": "exits only the loop"
     },
     {
      "fa": "دور بعدی را رد می‌کند",
      "en": "skips the next turn"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "در کد اول، برای حدس ۹ بازی چه می‌گوید؟",
     "en": "In the first code block, what does the game say for guess 9?"
    },
    "options": [
     {
      "fa": "go higher",
      "en": "go higher"
     },
     {
      "fa": "go lower",
      "en": "go lower"
     },
     {
      "fa": "you win!",
      "en": "you win!"
     }
    ],
    "answer": 1
   },
   {
    "q": {
     "fa": "چرا حدس‌ها را در لیست گذاشتیم؟",
     "en": "Why did we put the guesses in a list?"
    },
    "options": [
     {
      "fa": "چون مرورگر input ندارد و این راه قابل‌اجرا است",
      "en": "because the browser has no input and this way stays runnable"
     },
     {
      "fa": "چون لیست سریع‌تر از عدد است",
      "en": "because a list is faster than a number"
     },
     {
      "fa": "چون پایتون input را ممنوع کرده",
      "en": "because Python forbids input"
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
     "en": "A single equal sign is assignment; comparison uses two: if g == secret. Otherwise you get a SyntaxError."
    }
   },
   {
    "bad": "for g in guesses:\nif g == secret:\n    print('win')",
    "why": {
     "fa": "بدنهٔ for باید تورفتگی داشته باشد؛ بدون تورفتگی پایتون شرط را بیرون از حلقه می‌بیند و SyntaxError می‌دهد.",
     "en": "The body of for must be indented; without indentation Python sees the condition outside the loop and raises SyntaxError."
    }
   }
  ]
 }
]
