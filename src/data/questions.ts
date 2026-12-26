import type { QuestionBlock, StageDefinition } from '../types';

export const STAGES: StageDefinition[] = [
  {
    id: 's1',
    index: 0,
    title: 'المرحلة الأولى: عالم الحاسب ونظام التشغيل',
    shortTitle: 'الحاسب والنظام',
    subtitle: 'المكونات المادية والبرمجية ونظام التشغيل والخرائط المفاهيمية',
    pages: 'ص 164 – 166',
    totalItems: 22,
    questions: [
      {
        id: 'q1',
        questionNumber: 'السؤال الأول',
        pageRef: 'ص 164',
        title: 'صح أو خطأ',
        instructions: 'حددي ما إذا كانت كل جملة من الجمل التالية صحيحة أم خطأ:',
        type: 'true_false',
        items: [
          {
            id: 'q1_1',
            number: 1,
            statement: 'تحتوي الكثير من أجهزة غسيل الصحون والملابس الحديثة على جهاز الحاسب بداخلها.',
            correct: 'true',
          },
          {
            id: 'q1_2',
            number: 2,
            statement:
              'تقوم وحدة المعالجة المركزية بجميع العمليات الحسابية والمنطقية ولكنها لا تتحكم في عمليات البيانات المتعلقة بالذاكرة.',
            correct: 'false',
          },
          {
            id: 'q1_3',
            number: 3,
            statement: 'تتصل جميع الأجهزة الطرفية باللوحة الأم.',
            correct: 'true',
          },
          {
            id: 'q1_4',
            number: 4,
            statement: 'يتم تخزين جميع الملفات مثل الصور في شاشة جهاز الحاسب.',
            correct: 'false',
          },
          {
            id: 'q1_5',
            number: 5,
            statement: 'تتمتع بعض بطاقات الذاكرة ووحدة الذاكرة الفلاشية بسعة أعلى من أقراص الفيديو الرقمي.',
            correct: 'true',
          },
          {
            id: 'q1_6',
            number: 6,
            statement: 'يُعد نظام التشغيل نوعًا من أنواع المكونات المادية لجهاز الحاسب.',
            correct: 'false',
          },
          {
            id: 'q1_7',
            number: 7,
            statement: 'يقوم نظام التشغيل بإدارة ذاكرة جهاز الحاسب.',
            correct: 'true',
          },
          {
            id: 'q1_8',
            number: 8,
            statement: 'لا تسمح لك واجهة المستخدم الرسومية برؤية جميع ملفاتك ومجلداتك على شكل أيقونات وصور.',
            correct: 'false',
          },
          {
            id: 'q1_9',
            number: 9,
            statement: 'يمكنك إغلاق الجهاز الحاسب الخاص بك حتى قبل الانتهاء من عملك.',
            correct: 'false',
          },
          {
            id: 'q1_10',
            number: 10,
            statement: 'يمكنك عرض محتوى بعض الملفات دون الحاجة إلى فتحها.',
            correct: 'true',
          },
          {
            id: 'q1_11',
            number: 11,
            statement: 'لا يمكنك سحب وإفلات ملف أو مجلد من موقع إلى آخر.',
            correct: 'false',
          },
        ],
      },
      {
        id: 'q2',
        questionNumber: 'السؤال الثاني',
        pageRef: 'ص 165',
        title: 'اختر الإجابة الصحيحة',
        instructions: 'اختاري الإجابة الصحيحة لكل فقرة من الفقرات التالية:',
        type: 'mcq',
        items: [
          {
            id: 'q2_1',
            number: 1,
            prompt: 'من أنواع أجهزة الحاسب:',
            options: [
              { value: 'a', label: 'ذاكرة الوصول العشوائي وأجهزة التخزين.' },
              { value: 'b', label: 'أجهزة الألعاب.' },
              { value: 'c', label: 'الأجهزة والبرامج.' },
            ],
            correct: 'b',
          },
          {
            id: 'q2_2',
            number: 2,
            prompt: 'أيّ مما يلي لا يُعدّ نظام تشغيل؟',
            options: [
              { value: 'a', label: 'مايكروسوفت ويندوز.' },
              { value: 'b', label: 'ماك أو إس.' },
              { value: 'c', label: 'مايكروسوفت وورد.' },
            ],
            correct: 'c',
          },
          {
            id: 'q2_3',
            number: 3,
            prompt: 'تُعد إدارة الملفات سمة أساسية من سمات:',
            options: [
              { value: 'a', label: 'نظام التشغيل.' },
              { value: 'b', label: 'وحدة المعالجة المركزية.' },
              { value: 'c', label: 'ذاكرة الوصول العشوائي.' },
            ],
            correct: 'a',
          },
          {
            id: 'q2_4',
            number: 4,
            prompt: 'لكي تنقل شريط المهام إلى جانب آخر من سطح المكتب عليك:',
            options: [
              { value: 'a', label: 'سحب وإفلات شريط المهام في أي مكان تريده على سطح المكتب.' },
              { value: 'b', label: 'فتح شريط المهام ثم سحبه وإفلاته إلى أحد الجوانب الأربعة فقط لسطح المكتب.' },
              { value: 'c', label: 'قفل شريط المهام ثم سحبه وإفلاته إلى أحد الجوانب الأربعة فقط لسطح المكتب.' },
            ],
            correct: 'b',
          },
        ],
      },
      {
        id: 'q3',
        questionNumber: 'السؤال الثالث',
        pageRef: 'ص 166',
        title: 'أكمل الخرائط المفاهيمية التالية',
        instructions: 'اختاري الكلمة المناسبة من بنك الكلمات لإكمال كل فراغ في الخريطة المفاهيمية لجهاز الحاسب:',
        type: 'concept_map',
        wordBank: [
          { value: '1', text: 'تخصص' },
          { value: '2', text: 'للتفاعل مع' },
          { value: '3', text: 'البرامج' },
          { value: '4', text: 'مايكروسوفت باوربوينت' },
          { value: '5', text: 'الأجهزة' },
          { value: '6', text: 'لكل برنامج' },
          { value: '7', text: 'توفر البيئة' },
        ],
        blanks: [
          { id: 'q3_1', label: 'الفرع الأيسر (تتحكم فيها أنظمة التشغيل)', correct: '5' },
          { id: 'q3_2', label: 'الفرع الأيمن (تتضمن التطبيقات وأنظمة التشغيل)', correct: '3' },
          { id: 'q3_3', label: 'مثال على التطبيقات بجانب لعبة كرة القدم', correct: '4' },
          { id: 'q3_4', label: 'دور أنظمة التشغيل مع واجهة المستخدم الرسومية (GUI)', correct: '7' },
          { id: 'q3_5', label: 'العلاقة بين واجهة المستخدم الرسومية والمستخدم', correct: '2' },
          { id: 'q3_6', label: 'فعل أنظمة التشغيل لمقدار الذاكرة ووقت المعالج', correct: '1' },
          { id: 'q3_7', label: 'الهدف النهائي لتخصيص الذاكرة ووقت المعالج', correct: '6' },
        ],
      },
    ],
  },
  {
    id: 's2',
    index: 1,
    title: 'المرحلة الثانية: معالجة النصوص ودمج المراسلات',
    shortTitle: 'وورد والمراسلات',
    subtitle: 'تنسيق المستندات والفقرات ومعالج دمج المراسلات الإلكترونية',
    pages: 'ص 167 – 168',
    totalItems: 13,
    questions: [
      {
        id: 'q4',
        questionNumber: 'السؤال الرابع',
        pageRef: 'ص 167',
        title: 'صح أو خطأ',
        instructions: 'حددي الجمل الصحيحة والجمل الخطأ في برنامج معالجة النصوص ودمج المراسلات:',
        type: 'true_false',
        items: [
          {
            id: 'q4_1',
            number: 1,
            statement: 'لا يمكنك إنشاء حد مخصص في مايكروسوفت وورد.',
            correct: 'false',
          },
          {
            id: 'q4_2',
            number: 2,
            statement: 'تمنحك مجموعة الخطوط جميع الأدوات اللازمة لتنسيق خط النص الخاص.',
            correct: 'true',
          },
          {
            id: 'q4_3',
            number: 3,
            statement: 'يمكنك حفظ مستند مايكروسوفت وورد كملف PDF.',
            correct: 'true',
          },
          {
            id: 'q4_4',
            number: 4,
            statement: 'يمكنك تطبيق مسافة بادئة معلقة عن طريق الضغط على خيار إعدادات الفقرة.',
            correct: 'true',
          },
          {
            id: 'q4_5',
            number: 5,
            statement: 'دمج المراسلات الإلكترونية هو إحدى عمليات معالجة النصوص التي تمكنك من دمج مستند مع ملف قاعدة البيانات.',
            correct: 'true',
          },
          {
            id: 'q4_6',
            number: 6,
            statement: 'المسافة البادئة المعلقة تنشئ مسافة بادئة لنص الفقرة بالكامل باستثناء السطر الأول.',
            correct: 'true',
          },
          {
            id: 'q4_7',
            number: 7,
            statement: 'لا يمكنك إنشاء حدود وتظليل مُخصصين في المستند.',
            correct: 'false',
          },
          {
            id: 'q4_8',
            number: 8,
            statement: 'في الخطوة رقم 3 من دمج المراسلات، يمكنك إضافة حقول لبيانات المستلمين.',
            correct: 'false',
          },
          {
            id: 'q4_9',
            number: 9,
            statement: 'يمكنك إرسال رسائل متعددة باستخدام دمج المراسلات.',
            correct: 'true',
          },
          {
            id: 'q4_10',
            number: 10,
            statement: 'بعد إنشاء قائمة عناوين في دمج المراسلات، عليك حفظها يدويًا لاستخدامها مرة أخرى.',
            correct: 'true',
          },
        ],
      },
      {
        id: 'q5',
        questionNumber: 'السؤال الخامس',
        pageRef: 'ص 168',
        title: 'اختر الإجابة الصحيحة',
        instructions: 'اختاري الإجابة الصحيحة حول خاصية دمج المراسلات:',
        type: 'mcq',
        items: [
          {
            id: 'q5_1',
            number: 1,
            prompt: 'أهم ميزة في خاصية دمج المراسلات هي:',
            options: [
              { value: 'a', label: 'إرسال مجموعة من الرسائل لمستلم واحد.' },
              { value: 'b', label: 'إنشاء مجموعة من الرسائل المختلفة.' },
              { value: 'c', label: 'إرسال رسالة لمجموعة من المستلمين.' },
            ],
            correct: 'c',
          },
          {
            id: 'q5_2',
            number: 2,
            prompt: 'الخطوة الثالثة عند تشغيل معالج دمج المراسلات هي:',
            options: [
              { value: 'a', label: 'كتابة رسالتك.' },
              { value: 'b', label: 'تحديد مستند البداية.' },
              { value: 'c', label: 'تحديد المستلمين.' },
            ],
            correct: 'c',
          },
          {
            id: 'q5_3',
            number: 3,
            prompt: 'تعد قائمة المستلمين قائمة خاصة بـ:',
            options: [
              { value: 'a', label: 'الأشخاص الذين تريد إرسال رسالة لهم.' },
              { value: 'b', label: 'الرسائل التي سيستقبلها الأشخاص.' },
              { value: 'c', label: 'الأشخاص الذين يكتبون المستند المدمج.' },
            ],
            correct: 'a',
          },
        ],
      },
    ],
  },
  {
    id: 's3',
    index: 2,
    title: 'المرحلة الثالثة: الجداول الحسابية (Excel)',
    shortTitle: 'جداول إكسل',
    subtitle: 'تنسيقات الأرقام والعملة والتاريخ والدوال النصية ودوال التاريخ والوقت',
    pages: 'ص 169 – 170',
    totalItems: 17,
    questions: [
      {
        id: 'q6',
        questionNumber: 'السؤال السادس',
        pageRef: 'ص 169',
        title: 'صح أو خطأ',
        instructions: 'حددي الجملة الصحيحة والجملة الخطأ فيما يلي حول مايكروسوفت إكسل:',
        type: 'true_false',
        items: [
          {
            id: 'q6_1',
            number: 1,
            statement: 'يمكنك في إكسل تطبيق تنسيق العملة على أي قيمة تمثل قيمة المال.',
            correct: 'true',
          },
          {
            id: 'q6_2',
            number: 2,
            statement: 'يقوم تنسيق المحاسبة (Accounting) بمحاذاة الأرقام بعلاماتها العشرية.',
            correct: 'true',
          },
          {
            id: 'q6_3',
            number: 3,
            statement: 'عند تطبيق تنسيق التاريخ في إكسل، لا يمكنك تطبيق التقويم الهجري.',
            correct: 'false',
          },
          {
            id: 'q6_4',
            number: 4,
            statement: 'لا يمكنك تنسيق أو تعديل الرموز التي أدخلتها.',
            correct: 'false',
          },
          {
            id: 'q6_5',
            number: 5,
            statement: 'إذا كانت ورقة العمل المراد حذفها لا تحتوي على بيانات، عندها ستظهر دائمًا نافذة تحذير.',
            correct: 'false',
          },
          {
            id: 'q6_6',
            number: 6,
            statement: 'تُرجع الدالة COUNT عدد الخلايا التي تحتوي على بيانات رقمية في جدول البيانات.',
            correct: 'true',
          },
          {
            id: 'q6_7',
            number: 7,
            statement: 'تعدّ CONCAT و LEN دالتان نصيتان.',
            correct: 'true',
          },
          {
            id: 'q6_8',
            number: 8,
            statement: 'لا تأخذ الدالتان TODAY و NOW أي وسيطات.',
            correct: 'true',
          },
          {
            id: 'q6_9',
            number: 9,
            statement: 'ترجع الدالة TODAY الوقت الحالي جنبًا إلى جنب مع التاريخ الحالي.',
            correct: 'false',
          },
          {
            id: 'q6_10',
            number: 10,
            statement: 'بعد تطبيق الدالة NOW لا يمكنك تغيير تنسيقها.',
            correct: 'false',
          },
          {
            id: 'q6_11',
            number: 11,
            statement: 'عند استخدام الدالة CONCAT لا يمكنك إضافة مسافة بين النص المدمج.',
            correct: 'false',
          },
          {
            id: 'q6_12',
            number: 12,
            statement: 'تُعدّ المسافات الفارغة ضمن عدد الأحرف التي تحسبها الدالة LEN.',
            correct: 'true',
          },
        ],
      },
      {
        id: 'q7',
        questionNumber: 'السؤال السابع',
        pageRef: 'ص 170',
        title: 'مطابقة أزرار تنسيق الأرقام في Excel',
        instructions: 'اختاري رقم الجملة الصحيحة المناسبة لكل زر من أزرار مجموعة (رقم) في شريط أدوات Excel:',
        type: 'excel_icons',
        descriptions: [
          { value: '1', text: '1. إضافة فاصلة للأرقام بالآلاف، ونقطة للأرقام بالعشرات في محتوى الخلية.' },
          { value: '2', text: '2. تحويل محتوى الخلية إلى نسبة مئوية.' },
          { value: '3', text: '3. إنقاص عدد المنازل العشرية.' },
          { value: '4', text: '4. زيادة عدد المنازل العشرية.' },
          { value: '5', text: '5. تطبيق تنسيق العملة على خلية.' },
        ],
        items: [
          { id: 'q7_1', iconKey: 'comma', shortLabel: 'زر الفاصلة ( , )', correct: '1' },
          { id: 'q7_2', iconKey: 'percent', shortLabel: 'زر النسبة المئوية ( % )', correct: '2' },
          { id: 'q7_3', iconKey: 'currency', shortLabel: 'زر تنسيق العملة', correct: '5' },
          { id: 'q7_4', iconKey: 'increase_dec', shortLabel: 'زر زيادة المنازل العشرية', correct: '4' },
          { id: 'q7_5', iconKey: 'decrease_dec', shortLabel: 'زر إنقاص المنازل العشرية', correct: '3' },
        ],
      },
    ],
  },
  {
    id: 's4',
    index: 3,
    title: 'المرحلة الرابعة: الخوارزميات والمخططات الانسيابية',
    shortTitle: 'المخططات الانسيابية',
    subtitle: 'أشكال المخطط الانسيابي ومراحل إنشاء البرنامج بالترتيب المنطقي',
    pages: 'ص 171',
    totalItems: 8,
    questions: [
      {
        id: 'q8',
        questionNumber: 'السؤال الثامن',
        pageRef: 'ص 171',
        title: 'صل بين أشكال المخطط الانسيابي وأسمائها',
        instructions: 'اختاري العبارة الصحيحة المناسبة لكل شكل من أشكال المخطط الانسيابي:',
        type: 'flowchart_match',
        targets: [
          { value: 'start_end', text: 'البداية / النهاية' },
          { value: 'process', text: 'a=5' },
          { value: 'io', text: 'print("a")' },
          { value: 'decision', text: 'هل x رقم موجب؟' },
        ],
        items: [
          { id: 'q8_1', shape: 'parallelogram', shapeName: 'متوازي الأضلاع (إدخال / إخراج)', correct: 'io' },
          { id: 'q8_2', shape: 'diamond', shapeName: 'المعيّن (اتخاذ قرار)', correct: 'decision' },
          { id: 'q8_3', shape: 'oval', shapeName: 'الشكل البيضاوي (طرفية)', correct: 'start_end' },
          { id: 'q8_4', shape: 'rectangle', shapeName: 'المستطيل (عملية)', correct: 'process' },
        ],
      },
      {
        id: 'q9',
        questionNumber: 'السؤال التاسع',
        pageRef: 'ص 171',
        title: 'رتب مراحل إنشاء برنامج',
        instructions: 'حددي الترتيب الصحيح (من 1 إلى 4) لكل مرحلة من مراحل إنشاء البرنامج:',
        type: 'sequence_order',
        items: [
          {
            id: 'q9_1',
            stepText: 'رسم المخطط الانسيابي الذي يوضح التسلسل المنطقي للخوارزمية.',
            correctOrder: '3',
          },
          {
            id: 'q9_2',
            stepText: 'تحديد المشكلة وكتابة الخطوات اللازمة لحلها.',
            correctOrder: '1',
          },
          {
            id: 'q9_3',
            stepText: 'كتابة المقطع البرمجي بلغة بايثون.',
            correctOrder: '4',
          },
          {
            id: 'q9_4',
            stepText: 'وضع الخطوات بترتيب منطقي تسلسلي لتشكيل الخوارزمية.',
            correctOrder: '2',
          },
        ],
      },
    ],
  },
  {
    id: 's5',
    index: 4,
    title: 'المرحلة الخامسة: البرمجة بلغة بايثون والرسومات',
    shortTitle: 'لغة بايثون',
    subtitle: 'المتغيرات وأنواع البيانات وأوامر الإدخال والإخراج ومكتبة السلحفاة (Turtle)',
    pages: 'ص 172 – 175',
    totalItems: 25,
    questions: [
      {
        id: 'q10',
        questionNumber: 'السؤال العاشر',
        pageRef: 'ص 172',
        title: 'اختر الإجابة الصحيحة',
        instructions: 'اختاري الإجابة الصحيحة حول المتغيرات في لغة بايثون:',
        type: 'mcq',
        items: [
          {
            id: 'q10_1',
            number: 1,
            prompt: 'الاسم الذي يُعدّ اسمًا صحيحًا لمتغير:',
            options: [
              { value: 'a', label: 'A/2', isCode: true },
              { value: 'b', label: '234', isCode: true },
              { value: 'c', label: 'Name', isCode: true },
            ],
            correct: 'c',
          },
          {
            id: 'q10_2',
            number: 2,
            prompt: 'النص الذي يعرضه الأمر التالي:',
            code: 'name = "محمد"\nprint("اسمي:", name)',
            options: [
              { value: 'a', label: 'محمد' },
              { value: 'b', label: 'name', isCode: true },
              { value: 'c', label: 'print', isCode: true },
            ],
            correct: 'a',
          },
          {
            id: 'q10_3',
            number: 3,
            prompt: 'نوع المتغير MyVar في السطر التالي:',
            code: 'MyVar = "محمد"',
            options: [
              { value: 'a', label: 'متغير نصي.' },
              { value: 'b', label: 'متغير عددي.' },
              { value: 'c', label: 'ليس بمتغير.' },
            ],
            correct: 'a',
          },
        ],
      },
      {
        id: 'q11',
        questionNumber: 'السؤال الحادي عشر',
        pageRef: 'ص 172',
        title: 'تتبّع ناتج المقطع البرمجي',
        instructions: 'اقرئي المقطع البرمجي التالي بدقة ثم اختاري الناتج الصحيح:',
        type: 'mcq',
        items: [
          {
            id: 'q11_1',
            number: 1,
            prompt: 'ناتج المقطع البرمجي التالي هو:',
            code: 'x=20\ny=30\nx=y\ny=x\nTotal=x+y\nprint("مجموع x و y يساوي:", Total)',
            options: [
              { value: 'a', label: '50', isCode: true },
              { value: 'b', label: '60', isCode: true },
              { value: 'c', label: '70', isCode: true },
            ],
            correct: 'b',
          },
        ],
      },
      {
        id: 'q12',
        questionNumber: 'السؤال الثاني عشر',
        pageRef: 'ص 173',
        title: 'أوامر الإدخال والإخراج في بايثون',
        instructions: 'اختاري الإجابة الصحيحة عند التعامل مع لغة البرمجة بايثون:',
        type: 'mcq',
        items: [
          {
            id: 'q12_1',
            number: 1,
            prompt: 'الأمر الذي تحتاجه لعرض المجموع:',
            options: [
              { value: 'a', label: 'input("اكتب المجموع")', isCode: true },
              { value: 'b', label: 'print(x,y,n)', isCode: true },
              { value: 'c', label: 'print("مجموع x و y يساوي:", Total)', isCode: true },
            ],
            correct: 'c',
          },
          {
            id: 'q12_2',
            number: 2,
            prompt: 'الأمر الذي تحتاجه لتطلب من المستخدم إدخال قيمة متغير:',
            options: [
              { value: 'a', label: 'print("أدخل قيمة i")  →  i=int(input())', isCode: true },
              { value: 'b', label: 'print("اكتب الرقم")', isCode: true },
              { value: 'c', label: 'int(input(i))', isCode: true },
            ],
            correct: 'a',
          },
          {
            id: 'q12_3',
            number: 3,
            prompt: 'الأمر الذي تحتاجه لتطلب من المستخدم إدخال قيمة المتغير y:',
            options: [
              { value: 'a', label: 'int("أدخل قيمة y: ")', isCode: true },
              { value: 'b', label: 'y=int(input("أدخل قيمة y: "))', isCode: true },
              { value: 'c', label: 'print("أدخل قيمة y:", y)', isCode: true },
            ],
            correct: 'b',
          },
        ],
      },
      {
        id: 'q13',
        questionNumber: 'السؤال الثالث عشر',
        pageRef: 'ص 174',
        title: 'أنواع البيانات في بايثون',
        instructions: 'اختاري رقم نوع البيانات المناسب لكل قيمة من القيم المقابلة:',
        type: 'python_types',
        types: [
          { value: '1', text: '1 — integer (عدد صحيح)' },
          { value: '2', text: '2 — float (عدد عشري)' },
          { value: '3', text: '3 — string (نص)' },
        ],
        items: [
          { id: 'q13_1', valueText: '"email"', correct: '3' },
          { id: 'q13_2', valueText: '1.23', correct: '2' },
          { id: 'q13_3', valueText: '"my name"', correct: '3' },
          { id: 'q13_4', valueText: '5', correct: '1' },
          { id: 'q13_5', valueText: '"5"', correct: '3' },
        ],
      },
      {
        id: 'q14',
        questionNumber: 'السؤال الرابع عشر',
        pageRef: 'ص 175',
        title: 'أكمل برنامج السلحفاة (Turtle) لرسم الوجه المبتسم',
        instructions: 'املئي الفراغات في المقطع البرمجي التالي لتظهر صورة الوجه المبتسم الأخضر:',
        type: 'turtle_code',
        blanks: [
          { id: 'q14_1', number: 1, label: 'لون الدائرة الرئيسية', correct: 'green', options: ['green', 'black', 'red', 'blue'] },
          { id: 'q14_2', number: 2, label: 'لون التعبئة للوجه', correct: 'green', options: ['green', 'black', 'yellow', 'white'] },
          { id: 'q14_3', number: 3, label: 'لون العين اليسرى', correct: 'black', options: ['black', 'green', 'white', 'red'] },
          { id: 'q14_4', number: 4, label: 'إكمال دالة بدء التعبئة', correct: 'fill', options: ['fill', 'draw', 'circle', 'line'] },
          { id: 'q14_5', number: 5, label: 'لون إطار العين اليسرى', correct: 'black', options: ['black', 'green', 'blue', 'yellow'] },
          { id: 'q14_6', number: 6, label: 'رفع القلم قبل الانتقال', correct: 'penup', options: ['penup', 'pendown', 'clear', 'done'] },
          { id: 'q14_7', number: 7, label: 'إنزال القلم للرسم', correct: 'pendown', options: ['pendown', 'penup', 'goto', 'right'] },
          { id: 'q14_8', number: 8, label: 'لون العين اليمنى', correct: 'black', options: ['black', 'green', 'red', 'blue'] },
          { id: 'q14_9', number: 9, label: 'لون تعبئة العين اليمنى', correct: 'black', options: ['black', 'green', 'yellow', 'white'] },
          { id: 'q14_10', number: 10, label: 'إكمال دالة إنهاء التعبئة', correct: 'end_', options: ['end_', 'begin_', 'start_', 'stop_'] },
          { id: 'q14_11', number: 11, label: 'إنزال القلم لرسم الابتسامة', correct: 'pendown', options: ['pendown', 'penup', 'right', 'circle'] },
          { id: 'q14_12', number: 12, label: 'حجم سمك قلم الابتسامة', correct: '10', options: ['10', '1', '2', '100'] },
          { id: 'q14_13', number: 13, label: 'أمر إنهاء/إخفاء السلحفاة', correct: 'hideturtle()', options: ['hideturtle()', 'showturtle()', 'penup()', 'reset()'] },
        ],
      },
    ],
  },
];

export interface CorrectAnswerEntry {
  id: string;
  stageId: string;
  questionNumber: string;
  label: string;
  correctValue: string;
  correctLabel: string;
}

export function getAllQuestionItems(): CorrectAnswerEntry[] {
  const entries: CorrectAnswerEntry[] = [];
  for (const stage of STAGES) {
    for (const q of stage.questions) {
      if (q.type === 'true_false') {
        for (const item of q.items) {
          entries.push({
            id: item.id,
            stageId: stage.id,
            questionNumber: q.questionNumber,
            label: `${item.number}. ${item.statement}`,
            correctValue: item.correct,
            correctLabel: item.correct === 'true' ? 'صحيحة' : 'خطأ',
          });
        }
      } else if (q.type === 'mcq') {
        for (const item of q.items) {
          const opt = item.options.find((o) => o.value === item.correct);
          entries.push({
            id: item.id,
            stageId: stage.id,
            questionNumber: q.questionNumber,
            label: `${item.number}. ${item.prompt}`,
            correctValue: item.correct,
            correctLabel: opt?.label || item.correct,
          });
        }
      } else if (q.type === 'concept_map') {
        for (const blank of q.blanks) {
          const word = q.wordBank.find((w) => w.value === blank.correct);
          entries.push({
            id: blank.id,
            stageId: stage.id,
            questionNumber: q.questionNumber,
            label: blank.label,
            correctValue: blank.correct,
            correctLabel: word ? `${word.value}. ${word.text}` : blank.correct,
          });
        }
      } else if (q.type === 'excel_icons') {
        for (const item of q.items) {
          const desc = q.descriptions.find((d) => d.value === item.correct);
          entries.push({
            id: item.id,
            stageId: stage.id,
            questionNumber: q.questionNumber,
            label: item.shortLabel,
            correctValue: item.correct,
            correctLabel: desc?.text || item.correct,
          });
        }
      } else if (q.type === 'flowchart_match') {
        for (const item of q.items) {
          const target = q.targets.find((t) => t.value === item.correct);
          entries.push({
            id: item.id,
            stageId: stage.id,
            questionNumber: q.questionNumber,
            label: item.shapeName,
            correctValue: item.correct,
            correctLabel: target?.text || item.correct,
          });
        }
      } else if (q.type === 'sequence_order') {
        for (const item of q.items) {
          entries.push({
            id: item.id,
            stageId: stage.id,
            questionNumber: q.questionNumber,
            label: item.stepText,
            correctValue: item.correctOrder,
            correctLabel: `الترتيب ${item.correctOrder}`,
          });
        }
      } else if (q.type === 'python_types') {
        for (const item of q.items) {
          const t = q.types.find((x) => x.value === item.correct);
          entries.push({
            id: item.id,
            stageId: stage.id,
            questionNumber: q.questionNumber,
            label: `القيمة ${item.valueText}`,
            correctValue: item.correct,
            correctLabel: t?.text || item.correct,
          });
        }
      } else if (q.type === 'turtle_code') {
        for (const blank of q.blanks) {
          entries.push({
            id: blank.id,
            stageId: stage.id,
            questionNumber: q.questionNumber,
            label: `فراغ (${blank.number}): ${blank.label}`,
            correctValue: blank.correct,
            correctLabel: blank.correct,
          });
        }
      }
    }
  }
  return entries;
}

export const ALL_ITEMS: CorrectAnswerEntry[] = getAllQuestionItems();

export function getStageItemIds(stage: StageDefinition): string[] {
  const ids: string[] = [];
  for (const q of stage.questions) {
    if (q.type === 'concept_map' || q.type === 'turtle_code') {
      ids.push(...q.blanks.map((b) => b.id));
    } else {
      ids.push(...q.items.map((i) => i.id));
    }
  }
  return ids;
}

export function getAnswerDisplayLabel(question: QuestionBlock, itemId: string, val: string): string {
  if (!val) return 'لم تُجب';
  if (question.type === 'true_false') {
    return val === 'true' ? 'صحيحة' : 'خطأ';
  }
  if (question.type === 'mcq') {
    const item = question.items.find((i) => i.id === itemId);
    return item?.options.find((o) => o.value === val)?.label || val;
  }
  if (question.type === 'concept_map') {
    const word = question.wordBank.find((w) => w.value === val);
    return word ? `${word.value}. ${word.text}` : val;
  }
  if (question.type === 'excel_icons') {
    return question.descriptions.find((d) => d.value === val)?.text || val;
  }
  if (question.type === 'flowchart_match') {
    return question.targets.find((t) => t.value === val)?.text || val;
  }
  if (question.type === 'sequence_order') {
    return `الترتيب ${val}`;
  }
  if (question.type === 'python_types') {
    return question.types.find((t) => t.value === val)?.text || val;
  }
  return val;
}

export function evaluateAnswers(answers: Record<string, string>) {
  let score = 0;
  let correctCount = 0;
  let answeredCount = 0;
  const stageScores: Record<string, number> = {};
  let completedStages = 0;

  for (const stage of STAGES) {
    const ids = getStageItemIds(stage);
    let stageEarned = 0;
    let stageAnswered = 0;

    for (const id of ids) {
      const entry = ALL_ITEMS.find((e) => e.id === id);
      const val = answers[id];
      if (val !== undefined && val !== '') {
        answeredCount += 1;
        stageAnswered += 1;
        if (entry && val === entry.correctValue) {
          score += 1;
          correctCount += 1;
          stageEarned += 1;
        }
      }
    }

    stageScores[stage.id] = stageEarned;
    if (stageAnswered === ids.length && ids.length > 0) {
      completedStages += 1;
    }
  }

  return {
    score,
    correctCount,
    answeredCount,
    stageScores,
    completedStages,
    percentage: Math.round((correctCount / ALL_ITEMS.length) * 100),
  };
}
