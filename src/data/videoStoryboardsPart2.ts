import type { SessionVideoStoryboard } from './videoStoryboards';

export const SESSION_VIDEOS_PART_2: Record<number, SessionVideoStoryboard> = {
  19: {
    sessionId: 19,
    title: 'باقي القسمة والوقت ومكتبة datetime',
    accent: '#8b5cf6',
    emoji: '🕒',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'الساعات والدورات والتواريخ الحقيقية',
        narration:
          'علامة باقي القسمة بتلف الأرقام بنعومة زي عقارب الساعة وأدوار اللاعبين، ومكتبة datetime في Python بتخليك تتعامل مع التواريخ والمواعيد الحقيقية.',
        visualType: 'hook',
        durationSec: 10.8,
        audioSrc: './video-audio/s19-0.mp3',
        bullets: [
          'علامة % بتلف الساعات وأدوار اللعب',
          'استخدم // و % لتقسيم الساعات والدقائق',
          'datetime و timedelta لحساب التواريخ',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'سحر اللف بعامل الباقي',
        narration:
          'على ساعة أربعة وعشرين، واحد وعشرين زائد سبعة باقي قسمتها على أربعة وعشرين تديك الساعة أربعة الفجر، وتقدر تلف أدوار اللاعبين بنفس الطريقة!',
        visualType: 'diagram',
        durationSec: 10,
        audioSrc: './video-audio/s19-1.mp3',
        bullets: [
          '(21 + 7) % 24 ← الساعة 4:00',
          'players[turn % 3] ← بتلف 0 و 1 و 2',
          '(d2 - d1).days ← الفرق بالأيام',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'إضافة أيام وتنسيق التاريخ',
        narration:
          'بص هنا: عملنا تاريخ أول مارس ألفين ستة وعشرين، وزودنا عليه أربعتاشر يوم بـ timedelta ، وبعدين طبعناه منسق فطلع خمستاشر مارس!',
        visualType: 'code',
        durationSec: 10.5,
        audioSrc: './video-audio/s19-2.mp3',
        code: 'import datetime\nd1 = datetime.date(2026, 3, 1)\nd2 = d1 + datetime.timedelta(days=14)\nprint(d2.strftime("%Y-%m-%d"))',
        output: '2026-03-15',
      },
      {
        label: '٤ · نصيحة',
        headline: 'استعد لمشروع العالم التالت!',
        narration:
          'استخدم تنسيق السنة بعدين الشهر بعدين اليوم علشان التواريخ تترتب صح، واجمع بين // و % في أي تحويل وقت!',
        visualType: 'tip',
        durationSec: 10.7,
        audioSrc: './video-audio/s19-3.mp3',
        bullets: [
          'f"{m:02d}" بتخلي رقم 5 يطبع "05"',
          'timedelta(days=N) بتزود أو تنقص أيام',
        ],
      },
    ],
  },
  20: {
    sessionId: 20,
    title: 'الـ Classes والـ Objects و self',
    accent: '#f59e0b',
    emoji: '🏰',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'القالب والنسخ الحقيقية منه',
        narration:
          'أهلاً بيك في العالم الرابع! الـ Class عامل زي قالب تصميم، وكل Object بتطلعه منه بيكون ليه بياناته وحركاته الخاصة بيه.',
        visualType: 'hook',
        durationSec: 8.7,
        audioSrc: './video-audio/s20-0.mp3',
        bullets: [
          'class Hero: بتعمل القالب',
          '__init__(self) بتجهز خصائص كل Object',
          '__str__(self) بتحدد شكله وقت الطباعة',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'يعني إيه self ؟',
        narration:
          'كلمة self بتشاور على الـ Object نفسه اللي بينادي الدالة دلوقتي، علشان طاقة آريا تفضل منفصلة تماماً عن طاقة ليو!',
        visualType: 'diagram',
        durationSec: 8.3,
        audioSrc: './video-audio/s20-1.mp3',
        bullets: [
          'p1 = Hero("Aria", 40)',
          'p2 = Hero("Leo", 80)',
          'كل بطل ليه بياناته المستقلة جوه self',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'Class بيحمي الطاقة من السالب',
        narration:
          'شوف هنا: لما آريا خدت ضربة بخمسة وتلاتين وطاقتها كانت عشرين، max صفر حمت الطاقة إنها تنزل تحت الصفر فطبعت صفر!',
        visualType: 'code',
        durationSec: 9.7,
        audioSrc: './video-audio/s20-2.mp3',
        code: 'class Hero:\n    def __init__(self, name, hp):\n        self.name, self.hp = name, hp\n    def hit(self, d):\n        self.hp = max(0, self.hp - d)\nh = Hero("Aria", 20)\nh.hit(35)\nprint(h.name, h.hp)',
        output: 'Aria 0',
      },
      {
        label: '٤ · نصيحة',
        headline: 'أوعى تنسى self!',
        narration:
          'كل دالة بتكتبها جوه الـ Class لازم يكون أول معامل فيها هو self ، حتى لو مش هتبعتلها أي قيم وقت النداء!',
        visualType: 'tip',
        durationSec: 7.7,
        audioSrc: './video-audio/s20-3.mp3',
        bullets: [
          'def method(self): أساسية جوه أي Class',
          'تقدر تحط الـ Objects جوه قائمة عادي جداً',
        ],
      },
    ],
  },
  21: {
    sessionId: 21,
    title: 'قواعد البيانات SQLite وعمليات CRUD',
    accent: '#f59e0b',
    emoji: '🗄️',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'تخزين البيانات المنظمة في جداول',
        narration:
          'Python جاي معاها مكتبة sqlite3 جاهزة! قواعد البيانات بترتب معلوماتك في جداول ليها أعمدة وصفوف زي الجداول الاحترافية بالظبط.',
        visualType: 'hook',
        durationSec: 9.6,
        audioSrc: './video-audio/s21-0.mp3',
        bullets: [
          'CREATE TABLE بتعمل جدول بأعمدته',
          'CRUD: إضافة وقراءة وتعديل ومسح',
          'استخدم علامة ? دايماً للأمان',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'أوامر CRUD الأربعة الأساسية',
        narration:
          'INSERT بتضيف صف جديد، و SELECT بتقرا البيانات، و UPDATE بتعدل صفوف معينة، و DELETE بتمسح الصفوف اللي بتحقق الشرط.',
        visualType: 'diagram',
        durationSec: 9.7,
        audioSrc: './video-audio/s21-1.mp3',
        bullets: [
          'INSERT INTO t VALUES (?, ?)',
          'SELECT * FROM t',
          'UPDATE t SET col=? WHERE ...',
          'DELETE FROM t WHERE ...',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'تجربة SQLite جوه Python مباشرة',
        narration:
          'بص إزاي اتصلنا بقاعدة بيانات في الذاكرة، عملنا جدول، ضفنا مايا بأربع وعشرين نجمة بعلامات استفهام آمنة، ورجعنا قريناه بـ fetchall!',
        visualType: 'code',
        durationSec: 10.1,
        audioSrc: './video-audio/s21-2.mp3',
        code: 'import sqlite3\nc = sqlite3.connect(":memory:").cursor()\nc.execute("CREATE TABLE t (n TEXT, s INT)")\nc.execute("INSERT INTO t VALUES (?, ?)", ("Maya", 24))\nc.execute("SELECT * FROM t")\nprint(c.fetchall())',
        output: "[('Maya', 24)]",
      },
      {
        label: '٤ · نصيحة',
        headline: 'أوعى تنسى WHERE!',
        narration:
          'لو عملت UPDATE أو DELETE من غير شرط WHERE ، هتعدل أو تمسح كل الصفوف في الجدول كله مرة واحدة! خد بالك أوي!',
        visualType: 'tip',
        durationSec: 8.1,
        audioSrc: './video-audio/s21-3.mp3',
        bullets: [
          'حط WHERE دايماً مع UPDATE و DELETE',
          'الـ Tuple بعنصر واحد محتاج فاصلة: ("Maya",)',
        ],
      },
    ],
  },
  22: {
    sessionId: 22,
    title: 'استعلامات SQL و GROUP BY و LIMIT',
    accent: '#f59e0b',
    emoji: '🔍',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'اسأل أسئلة ذكية لقواعد البيانات',
        narration:
          'دلوقتي هنتعلم نفلتر بشروط مركبة مع WHERE و LIKE ، ونرتب النتائج بـ ORDER BY ، ونحدد عددها بـ LIMIT ، ونجمع المجموعات بـ GROUP BY!',
        visualType: 'hook',
        durationSec: 10.6,
        audioSrc: './video-audio/s22-0.mp3',
        bullets: [
          'WHERE a AND b و LIKE "Py%"',
          'GROUP BY مع COUNT و SUM و AVG',
          'ORDER BY col DESC LIMIT 3',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'الترتيب الصح لأوامر SQL',
        narration:
          'في SQL الترتيب ثابت: SELECT الأعمدة، FROM الجدول، WHERE الشرط، GROUP BY التجميع، ORDER BY الترتيب، وفي الآخر LIMIT للعدد.',
        visualType: 'diagram',
        durationSec: 11.9,
        audioSrc: './video-audio/s22-1.mp3',
        bullets: [
          'SELECT team, SUM(pts)',
          'FROM scores GROUP BY team',
          'ORDER BY SUM(pts) DESC LIMIT 2',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'جدول ترتيب الفرق في استعلام واحد',
        narration:
          'بص إزاي استعلام واحد جمع نقط كل فريق لوحده ورتبهم من الكبير للصغير، و print fetchall طبعت الفريق الأحمر الأول وبعده الأزرق!',
        visualType: 'code',
        durationSec: 10.3,
        audioSrc: './video-audio/s22-2.mp3',
        code: 'cur.execute("""\n  SELECT team, SUM(pts) FROM scores\n  GROUP BY team\n  ORDER BY SUM(pts) DESC\n""")\nprint(cur.fetchall())',
        output: "[('Red', 35), ('Blue', 25)]",
      },
      {
        label: '٤ · نصيحة',
        headline: 'استعد لمشروع العالم الرابع!',
        narration:
          'حط اتصال SQLite جوه Class Python منظم علشان تبني تطبيق قواعد بيانات نضيف وسهل الاستخدام!',
        visualType: 'tip',
        durationSec: 7.4,
        audioSrc: './video-audio/s22-3.mp3',
        bullets: [
          'LIKE "Ma%" بتدور على اللي بيبدأ بـ Ma',
          'DESC من الكبير للصغير، و ASC بالعكس',
        ],
      },
    ],
  },
  23: {
    sessionId: 23,
    title: 'الـ Tuples وفك القيم والثبات',
    accent: '#0ea5e9',
    emoji: '🔒',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'بيانات محمية من التعديل الغلط',
        narration:
          'أهلاً بيك في العالم الخامس! الـ Tuple شبه القائمة بس ما بتتعدلش، فبتحمي بياناتك الثابتة وتنفع تبقى مفتاح في Dictionary كمان!',
        visualType: 'hook',
        durationSec: 9.4,
        audioSrc: './video-audio/s23-0.mp3',
        bullets: [
          'بتتكتب بأقواس عادية (a, b)',
          'لو عنصر واحد لازم فاصلة: (5,)',
          'ثابتة وتنفع مفتاح جوه Dictionary',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'فك القيم بالنجمة ودالة zip()',
        narration:
          'تقدر تاخد أول عنصر والباقي كله في قائمة باستخدام النجمة، وتستخدم zip علشان تربط قائمتين قصاد بعض وتلف عليهم سوا.',
        visualType: 'diagram',
        durationSec: 9,
        audioSrc: './video-audio/s23-1.mp3',
        bullets: [
          'a, *mid, b = (1, 2, 3, 4, 5)',
          'zip(names, pts) بتربط كل اسم بدرجته',
          'coords = {(2, 3): "Gold"}',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'النجمة و zip في مثال واحد',
        narration:
          'شوف هنا: top خدت تمانية وتسعين، و rest لمّت الباقي في قائمة، وبعدها zip طبعت كل اسم ومعاه درجته في نفس السطر.',
        visualType: 'code',
        durationSec: 9.3,
        audioSrc: './video-audio/s23-2.mp3',
        code: 'top, *rest = (98, 85, 72)\nprint("Top:", top, "| Rest:", rest)\nfor n, p in zip(["Maya", "Leo"], [95, 88]):\n    print(n, p)',
        output: 'Top: 98 | Rest: [85, 72]\nMaya 95\nLeo 88',
      },
      {
        label: '٤ · نصيحة',
        headline: 'أوعى تنسى الفاصلة!',
        narration:
          'لو كتبت اتنين وأربعين جوه أقواس من غير فاصلة، Python هتشوفه رقم عادي! حط فاصلة بعدها علشان يبقى Tuple فعلاً.',
        visualType: 'tip',
        durationSec: 7.8,
        audioSrc: './video-audio/s23-3.mp3',
        bullets: [
          '(42,) ده Tuple ، لكن (42) ده مجرد int',
          'zip() بتقف عند أقصر قائمة في الاتنين',
        ],
      },
    ],
  },
  24: {
    sessionId: 24,
    title: 'المعاملات المرنة *args و **kwargs و Lambda',
    accent: '#0ea5e9',
    emoji: '✨',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'دوال بتقبل أي عدد من المدخلات',
        narration:
          'بـ *args و **kwargs الدالة بتاعتك تقدر تستقبل أي عدد من القيم، ودالة lambda بتخليك تكتب دالة سريعة في سطر واحد!',
        visualType: 'hook',
        durationSec: 9.9,
        audioSrc: './video-audio/s24-0.mp3',
        bullets: [
          '*args ← بتجمع القيم الزيادة في Tuple',
          '**kwargs ← بتجمع القيم المسماة في Dict',
          'lambda x: x * 2 ← دالة سريعة في سطر',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'ترتيب المعاملات الصح',
        narration:
          'دايماً رتب المعاملات كده: العادية الأول، وبعدين نجمة واحدة للـ args ، وفي الآخر نجمتين للـ kwargs.',
        visualType: 'diagram',
        durationSec: 7.6,
        audioSrc: './video-audio/s24-1.mp3',
        bullets: [
          'def f(a, *args, **kwargs):',
          '*args بتجمع القيم بالترتيب',
          '**kwargs بتجمع القيم اللي ليها اسم',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'دالة sum_all مع lambda',
        narration:
          'بص على المثال ده: sum_all جمعت اتنين وأربعة وستة وطلعت اتناشر، و lambda اسمها sq ربعت الخمسة فطلعت خمسة وعشرين في سطر واحد!',
        visualType: 'code',
        durationSec: 13.2,
        audioSrc: './video-audio/s24-2.mp3',
        code: 'def sum_all(*args):\n    return sum(args)\nsq = lambda x: x * x\nprint(sum_all(2, 4, 6), sq(5))',
        output: '12 25',
      },
      {
        label: '٤ · نصيحة',
        headline: 'خلي الـ lambda بسيطة دايماً',
        narration:
          'استخدم lambda بس للحسابات القصيرة اللي في سطر واحد، ولو الدالة فيها كذا خطوة اكتبها بـ def عادية علشان تبقى واضحة!',
        visualType: 'tip',
        durationSec: 8,
        audioSrc: './video-audio/s24-3.mp3',
        bullets: [
          '*args نوعها Tuple و **kwargs نوعها Dict',
          'lambda بترجع النتيجة تلقائي من غير return',
        ],
      },
    ],
  },
  25: {
    sessionId: 25,
    title: 'دوال map() و filter() والترتيب بـ sorted()',
    accent: '#0ea5e9',
    emoji: '🎯',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'دوال بتاخد دوال تانية جواها',
        narration:
          'في Python تقدر تبعت دالة كمعامل لدوال قوية زي map للتحويل، و filter للفلترة، و sorted لترتيب البيانات المعقدة بسهولة!',
        visualType: 'hook',
        durationSec: 9.6,
        audioSrc: './video-audio/s25-0.mp3',
        bullets: [
          'map(fn, seq) بتطبق الدالة على كل عنصر',
          'filter(fn, seq) بتسيب اللي يحقق الشرط',
          'sorted(seq, key=lambda ...) ترتيب مخصص',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'الترتيب حسب أي خانة بـ key',
        narration:
          'دالة sorted مش بتبوظ القائمة الأصلية، ولما تبعتلها key مع lambda تقدر ترتب اللاعبين أو المنتجات حسب السعر أو الدرجة!',
        visualType: 'diagram',
        durationSec: 9.2,
        audioSrc: './video-audio/s25-1.mp3',
        bullets: [
          'list(map(int, ["1", "2"]))',
          'list(filter(lambda x: x > 0, nums))',
          'sorted(items, key=lambda x: x["price"])',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'ترتيب اللاعبين حسب النقط',
        narration:
          'شوف هنا: sorted استخدمت key للخانة رقم واحد اللي هي الدرجة، ومع reverse يساوي True طلعت مايا الأولى وبعدها ليو!',
        visualType: 'code',
        durationSec: 9.2,
        audioSrc: './video-audio/s25-2.mp3',
        code: 'players = [("Leo", 75), ("Maya", 95)]\nranked = sorted(players, key=lambda p: p[1], reverse=True)\nprint(ranked)',
        output: "[('Maya', 95), ('Leo', 75)]",
      },
      {
        label: '٤ · نصيحة',
        headline: 'حول الناتج لـ list قبل الطباعة',
        narration:
          'دايماً حط map و filter جوه list() لو عايز تطبع النتيجة، وافتكر إن sorted بترجع قائمة جديدة غير list.sort.',
        visualType: 'tip',
        durationSec: 10.1,
        audioSrc: './video-audio/s25-3.mp3',
        bullets: [
          'sorted() بترجع قائمة جديدة',
          'list.sort() بتعدل القائمة في مكانها',
        ],
      },
    ],
  },
  26: {
    sessionId: 26,
    title: 'الاستدعاء الذاتي Recursion ومكدس الاستدعاء',
    accent: '#0ea5e9',
    emoji: '🪆',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'دالة بتنادي نفسها بنفسها',
        narration:
          'الـ Recursion معناه إن الدالة تقسم المشكلة الكبيرة لنسخة أصغر من نفس المشكلة وتنادي نفسها، عاملة بالظبط زي العرايس الروسية اللي جوه بعض!',
        visualType: 'hook',
        durationSec: 10,
        audioSrc: './video-audio/s26-0.mp3',
        bullets: [
          'لازم يكون فيه شرط توقف (Base Case)',
          'كل نداء بيصغر الرقم ويقرب من التوقف',
          'Python بتسجل النداءات على الـ Call Stack',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'إزاي مضروب الأربعة بيتحسب',
        narration:
          'دالة fact أربعة بتستنى تلاتة، وتلاتة تستنى اتنين، ولما توصل لشرط التوقف عند واحد، بترجع تضربهم في بعض وتطلعلك أربعة وعشرين!',
        visualType: 'diagram',
        durationSec: 10.5,
        audioSrc: './video-audio/s26-1.mp3',
        bullets: [
          '4 * fact(3)',
          '3 * fact(2)',
          '2 * fact(1) ← بترجع 1',
          'الناتج النهائي: 24!',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'كود المضروب بالـ Recursion',
        narration:
          'بص قد إيه الكود قصير وذكي: السطر التاني هو شرط التوقف لما n توصل لواحد، والسطر الرابع بيضرب n في مضروب الرقم اللي قبله.',
        visualType: 'code',
        durationSec: 9.6,
        audioSrc: './video-audio/s26-2.mp3',
        code: 'def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(4))',
        output: '24',
      },
      {
        label: '٤ · نصيحة',
        headline: 'احذر من RecursionError',
        narration:
          'دايماً اتأكد إن عندك شرط توقف واضح وإن كل نداء بيقرب منه فعلاً، وجرب تشوفه خطوة بخطوة في وضع التتبع!',
        visualType: 'tip',
        durationSec: 8.3,
        audioSrc: './video-audio/s26-3.mp3',
        bullets: [
          'من غير شرط توقف هيحصل RecursionError',
          'استخدم Trace Mode علشان تشوف الـ Stack',
        ],
      },
    ],
  },
  27: {
    sessionId: 27,
    title: 'التعامل مع الأخطاء Exception Handling',
    accent: '#0ea5e9',
    emoji: '🦺',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'امسك الأخطاء من غير ما البرنامج يقع',
        narration:
          'بدل ما البرنامج يقفل فجأة لو المستخدم كتب كلام غلط، استخدم try و except علشان تمسك الخطأ وتتعامل معاه بشياكة!',
        visualType: 'hook',
        durationSec: 8.6,
        audioSrc: './video-audio/s27-0.mp3',
        bullets: [
          'try: حط فيها الكود اللي ممكن يغلط',
          'except ValueError: تعالج الخطأ',
          'else: لو نجح · finally: بتتنفذ دايماً',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'ترتيب الأربع أجزاء',
        narration:
          'أولاً try بتشتغل، لو حصل خطأ بننزل على except ، لو ما حصلش بنروح لـ else ، وفي كل الحالات finally بتتنفذ في الآخر.',
        visualType: 'diagram',
        durationSec: 10.2,
        audioSrc: './video-audio/s27-1.mp3',
        bullets: [
          'except ZeroDivisionError: للقسمة على صفر',
          'raise ValueError("Invalid") لرمي خطأ',
          'finally: بتقفل وتنظف دايماً في الآخر',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'تحويل آمن للأرقام الصحيحة',
        narration:
          'بص هنا: safe_int حولت اتنين وأربعين بنجاح، ولما دخلها حروف abc مسكت الـ ValueError ورجعت صفر بدل ما البرنامج يضرب Error!',
        visualType: 'code',
        durationSec: 12.1,
        audioSrc: './video-audio/s27-2.mp3',
        code: 'def safe_int(s):\n    try:\n        return int(s)\n    except ValueError:\n        return 0\nprint(safe_int("42"), safe_int("abc"))',
        output: '42 0',
      },
      {
        label: '٤ · نصيحة',
        headline: 'امسك نوع الخطأ بالاسم',
        narration:
          'دايماً اكتب اسم الخطأ المحدد زي ValueError أو KeyError ، وما تسيبش except فاضية علشان ما تخبيش أخطاء تانية!',
        visualType: 'tip',
        durationSec: 7.5,
        audioSrc: './video-audio/s27-3.mp3',
        bullets: [
          'استخدم except ValueError as e:',
          'finally بتتنفذ حتى لو فيه return!',
        ],
      },
    ],
  },
  28: {
    sessionId: 28,
    title: 'التعامل مع الملفات و CSV و JSON',
    accent: '#0ea5e9',
    emoji: '📁',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'احفظ واقرا ملفات بيانات حقيقية',
        narration:
          'استخدم with open علشان تقرا وتكتب ملفات بأمان، ومكتبتي json و csv الجاهزين في Python علشان تحفظ بيانات منظمة بسهولة!',
        visualType: 'hook',
        durationSec: 9.9,
        audioSrc: './video-audio/s28-0.mp3',
        bullets: [
          'with open(path, mode) as f:',
          '"r" قراءة، "w" كتابة، "a" إضافة في الآخر',
          'مكتبتي json و csv مدمجين في Python',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'خطوات الشغل مع JSON و CSV',
        narration:
          'دالة json.dump بتحفظ القاموس جوه ملف، و json.load بتقراه وترجعه تاني، و csv.DictReader بتحول صفوف الجداول لقواميس جاهزة!',
        visualType: 'diagram',
        durationSec: 11.9,
        audioSrc: './video-audio/s28-1.mp3',
        bullets: [
          'json.dumps() ↔ json.loads() للنصوص',
          'json.dump() ↔ json.load() للملفات',
          'csv.DictReader(f) ← صفوف على شكل Dict',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'حفظ وقراءة JSON بأمان',
        narration:
          'شوف هنا: كلمة with بتقفل الملف لوحدها أول ما نخلص، فحفظنا القاموس في ملف a.json وبعدين قريناه وطبعناه زي ما هو!',
        visualType: 'code',
        durationSec: 11.9,
        audioSrc: './video-audio/s28-2.mp3',
        code: 'import json\nwith open("a.json", "w") as f:\n    json.dump({"ok": True}, f)\nwith open("a.json") as f:\n    print(json.load(f))',
        output: "{'ok': True}",
      },
      {
        label: '٤ · نصيحة',
        headline: 'استعد لمشروع العالم الخامس!',
        narration:
          'افتكر دايماً: وضع "w" بيمسح اللي كان في الملف ويكتب من جديد، أما "a" فبيزود في آخر الملف من غير ما يمسح القديم!',
        visualType: 'tip',
        durationSec: 9.1,
        audioSrc: './video-audio/s28-3.mp3',
        bullets: [
          'استخدم with open(...) دايماً',
          'امسك FileNotFoundError لو الملف مش موجود',
        ],
      },
    ],
  },
  29: {
    sessionId: 29,
    title: 'الوراثة وتعدد الأشكال في الـ OOP',
    accent: '#6366f1',
    emoji: '🧬',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'Classes بتورث من Classes تانية',
        narration:
          'أهلاً بيك في العالم السادس! الوراثة بتخلي Class الابن ياخد كل كود الأب، ويزود عليه بـ super ، ويعدل الدوال على طريقته الخاصة.',
        visualType: 'hook',
        durationSec: 9.7,
        audioSrc: './video-audio/s29-0.mp3',
        bullets: [
          'class Dog(Animal): بتورث من Animal',
          'super().__init__() بتعيد استخدام تجهيز الأب',
          'Polymorphism: نفس اسم الدالة بأداء مختلف',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'شجرة الأب والأبناء',
        narration:
          'الكلب والقطة الاتنين وارثين من Animal ، بس كل واحد عمل نسخته من دالة speak ، فتقدر تلف عليهم وتنادي pet.speak وكل واحد يرد بصوته!',
        visualType: 'diagram',
        durationSec: 11,
        audioSrc: './video-audio/s29-1.mp3',
        bullets: [
          'Animal ( الـ Class الأب)',
          '↳ Dog(Animal) ← Woof!',
          '↳ Cat(Animal) ← Meow!',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'الوراثة في مثال بسيط',
        narration:
          'بص هنا: Dog ورثت __init__ من Animal فما احتجناش نكتبها تاني، وضفنا بس دالة speak فطبعت Milo: Woof! بكل بساطة.',
        visualType: 'code',
        durationSec: 15.9,
        audioSrc: './video-audio/s29-2.mp3',
        code: 'class Animal:\n    def __init__(self, n): self.n = n\nclass Dog(Animal):\n    def speak(self): return f"{self.n}: Woof!"\nprint(Dog("Milo").speak())',
        output: 'Milo: Woof!',
      },
      {
        label: '٤ · نصيحة',
        headline: 'اتأكد من النوع بـ isinstance()',
        narration:
          'لو سألت isinstance هل الكلب يعتبر Animal ؟ هتطلع True ، لأن كل Class ابن هو نوع من Class الأب!',
        visualType: 'tip',
        durationSec: 7.8,
        audioSrc: './video-audio/s29-3.mp3',
        bullets: [
          'ما تكررش كود الأب في الابن',
          'عدل بس الدوال اللي مختلفة عند الابن',
        ],
      },
    ],
  },
  30: {
    sessionId: 30,
    title: 'التغليف Encapsulation و @property',
    accent: '#6366f1',
    emoji: '🔐',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'احمي بيانات الـ Object بـ @property',
        narration:
          'الـ Encapsulation بيحمي المتغيرات الداخلية لل Object باستخدام @property للقراءة والتعديل بأمان، وكمان هنتعرف على classmethod و staticmethod!',
        visualType: 'hook',
        durationSec: 10.7,
        audioSrc: './video-audio/s30-0.mp3',
        bullets: [
          '@property لقراءة القيمة بشكل نضيف',
          '@score.setter لفحص القيمة قبل ما تتعدل',
          '@classmethod و @staticmethod',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'تلات أنواع للدوال جوه الـ Class',
        narration:
          'الدالة العادية بتاخد self لل Object ، والـ classmethod بتاخد cls لل Class كله، أما staticmethod فدالة مساعدة عادية محطوطة جوه الـ Class للتنظيم.',
        visualType: 'diagram',
        durationSec: 10.4,
        audioSrc: './video-audio/s30-1.mp3',
        bullets: [
          'def m(self): ← خاصة بالـ Object',
          '@classmethod def m(cls): ← خاصة بالـ Class',
          '@staticmethod def m(): ← دالة مساعدة',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'حارس بيمنع الدرجات السالبة',
        narration:
          'شوف هنا: لما حطينا p.score بخمسين اتقبلت، ولما جربنا نحط سالب عشرة الحارس اللي في الـ setter رفضها، ففضلت خمسين زي ما هي!',
        visualType: 'code',
        durationSec: 10.6,
        audioSrc: './video-audio/s30-2.mp3',
        code: 'class Player:\n    def __init__(self): self._score = 0\n    @property\n    def score(self): return self._score\n    @score.setter\n    def score(self, v):\n        if v >= 0: self._score = v\np = Player(); p.score = 50; p.score = -10\nprint(p.score)',
        output: '50',
      },
      {
        label: '٤ · نصيحة',
        headline: 'خصائص للقراءة فقط',
        narration:
          'لو عملت @property من غير ما تكتب معاها setter ، Python بتخلي الخاصية دي للقراءة بس ومحدش يقدر يغيرها من بره!',
        visualType: 'tip',
        durationSec: 7.7,
        audioSrc: './video-audio/s30-3.mp3',
        bullets: [
          'الشرطة التحتية _attr معناها متغير داخلي',
          'متغيرات الـ Class مشتركة بين كل الـ Objects',
        ],
      },
    ],
  },
  31: {
    sessionId: 31,
    title: 'المولدات Generators وكلمة yield',
    accent: '#6366f1',
    emoji: '⚙️',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'طلع قيمة واحدة بس وقت الحاجة',
        narration:
          'الـ Generators بتحسب وتطلع قيمة واحدة في المرة باستخدام yield ، وده بيوفر ذاكرة ضخمة بدل ما تبني قائمة عملاقة مرة واحدة!',
        visualType: 'hook',
        durationSec: 9.1,
        audioSrc: './video-audio/s31-0.mp3',
        bullets: [
          'yield بتوقف الدالة وتكمل من نفس المكان',
          'اسحب القيمة اللي بعدها بـ next(gen)',
          'اختصارات القواميس والمولدات',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'الفرق بين القائمة والـ Generator',
        narration:
          'الأقواس المربعة بتحجز القائمة كلها في RAM مرة واحدة، لكن الأقواس العادية بتعمل Generator ذكي يطلعلك الأرقام واحد واحد وقت ما تطلبها.',
        visualType: 'diagram',
        durationSec: 10.5,
        audioSrc: './video-audio/s31-1.mp3',
        bullets: [
          '[x*x for x in range(N)] ← قائمة كاملة',
          '(x*x for x in range(N)) ← Generator خفيف',
          '{k: v for ...} ← اختصار قاموس',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'مولد أرقام زوجية بـ yield',
        narration:
          'شوف هنا: دالة evens بتطلع رقم زوجي وتقف لحد ما تطلب اللي بعده، ولما حطيناها جوه list طلعتلنا اتنين وأربعة وستة وتمانية.',
        visualType: 'code',
        durationSec: 10.4,
        audioSrc: './video-audio/s31-2.mp3',
        code: 'def evens(n):\n    for x in range(2, n + 1, 2):\n        yield x\nprint(list(evens(8)))',
        output: '[2, 4, 6, 8]',
      },
      {
        label: '٤ · نصيحة',
        headline: 'المولد بيتقرأ مرة واحدة بس',
        narration:
          'افتكر إن الـ Generator لما يخلص مش بيرجع من الأول، لو عايز تلف عليه تاني نادي الدالة من جديد!',
        visualType: 'tip',
        durationSec: 6.4,
        audioSrc: './video-audio/s31-3.mp3',
        bullets: [
          'لو خلص وناديت next() هيطلع StopIteration',
          'ممتاز جداً للملفات الكبيرة والبيانات الضخمة',
        ],
      },
    ],
  },
  32: {
    sessionId: 32,
    title: 'المغلفات Decorators والـ Closures',
    accent: '#6366f1',
    emoji: '🎀',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'تغليف الدوال وتزويدها بمميزات جديدة',
        narration:
          'الـ Closure بتفتكر المتغيرات اللي حواليها، والـ Decorator بيستخدمها علشان يزود أي دالة بميزة جديدة بعلامة @ من غير ما تعدل كودها!',
        visualType: 'hook',
        durationSec: 9.7,
        audioSrc: './video-audio/s32-0.mp3',
        bullets: [
          'Closure بتحتفظ بقيم الدالة الخارجية',
          '@dec بتغلف أي دالة بشكل نضيف',
          'wrapper(*args, **kwargs) بتقبل أي مدخلات',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'معنى علامة @ بالظبط',
        narration:
          'لما تكتب @shout فوق دالة greet ، دي مجرد طريقة شيك ومختصرة لإنك تقول greet بتساوي shout جواها greet!',
        visualType: 'diagram',
        durationSec: 8.9,
        audioSrc: './video-audio/s32-1.mp3',
        bullets: [
          '@shout فوق def greet():',
          'هي بالظبط: greet = shout(greet)',
          'لازم ترجع الدالة الداخلية wrap!',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'بناء Decorator اسمه @shout',
        narration:
          'بص هنا: @shout غلفت دالة hi ، فخلتها تحول الرد لحروف كبيرة automatically ، ولما نادينا hi مايا طبعت HI MAYA بحروف كبيرة!',
        visualType: 'code',
        durationSec: 11.2,
        audioSrc: './video-audio/s32-2.mp3',
        code: 'def shout(fn):\n    def wrap(*a, **k): return fn(*a, **k).upper()\n    return wrap\n@shout\ndef hi(n): return f"hi {n}"\nprint(hi("maya"))',
        output: 'HI MAYA',
      },
      {
        label: '٤ · نصيحة',
        headline: 'أوعى تنسى return جوه الغلاف!',
        narration:
          'دايماً رجّع ناتج الدالة الأصلية جوه wrap بـ return ، وإلا الدالة بتاعتك بعد التغليف هترجع None!',
        visualType: 'tip',
        durationSec: 6.9,
        audioSrc: './video-audio/s32-3.mp3',
        bullets: [
          'استخدم (*args, **kwargs) جوه الدالة المغلفة',
          'تقدر تحط أكتر من Decorator فوق بعض',
        ],
      },
    ],
  },
  33: {
    sessionId: 33,
    title: 'التعبيرات النمطية Regular Expressions',
    accent: '#6366f1',
    emoji: '🔎',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'قوة البحث الذكي في النصوص',
        narration:
          'مكتبة re في Python بتخليك تدور على أنماط في الكلام، وتطلع الأرقام أو الـ Hashtags أو تتأكد من صحة إيميل أو رقم في سطر واحد!',
        visualType: 'hook',
        durationSec: 9.6,
        audioSrc: './video-audio/s33-0.mp3',
        bullets: [
          'r"\\d+" بتطلع أي أرقام في النص',
          're.findall() بتجيب كل النتايج في قائمة',
          're.sub() بتستبدل أي نمط بكلام تاني',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'أهم رموز الـ Regex',
        narration:
          'رمز Backslash d معناه رقم، و w معناه حرف أو رقم، وعلامة الزائد معناها واحد أو أكتر، والأقواس المعكوفة بتحدد العدد بالظبط.',
        visualType: 'diagram',
        durationSec: 11.1,
        audioSrc: './video-audio/s33-1.mp3',
        bullets: [
          '\\d+ ← أرقام زي 95 و 2026',
          '#\\w+ ← Hashtags زي #Python',
          're.fullmatch(r"\\d{4}", pin) ← 4 أرقام بالظبط',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'استخراج الأرقام والـ Hashtags',
        narration:
          'بص هنا: حطينا حرف r قبل النص علشان ال Backslash تتقري صح، فطلعلنا findall رقم خمسة وتسعين في أول سطر و Hashtag Python في التاني!',
        visualType: 'code',
        durationSec: 10.3,
        audioSrc: './video-audio/s33-2.mp3',
        code: 'import re\ntxt = "Score 95 on #Python!"\nprint(re.findall(r"\\d+", txt))\nprint(re.findall(r"#\\w+", txt))',
        output: "['95']\n['#Python']",
      },
      {
        label: '٤ · نصيحة',
        headline: 'الفرق بين search و fullmatch',
        narration:
          'استخدم re.search لو بتدور على جزء جوه النص، واستخدم re.fullmatch لو عايز النص كله من أوله لآخره يطابق النمط!',
        visualType: 'tip',
        durationSec: 9.8,
        audioSrc: './video-audio/s33-3.mp3',
        bullets: [
          'دايماً ابدأ النمط بحرف r زي r"\\d+"',
          're.search بترجع None لو ما لقتش حاجة',
        ],
      },
    ],
  },
  34: {
    sessionId: 34,
    title: 'أدوات المكتبة القياسية في Python',
    accent: '#6366f1',
    emoji: '🧰',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'Python جاية بشنطة عدة كاملة',
        narration:
          'النهاردة هنتعرف على أربع أدوات جاهزة جوه Python هتسهل حياتك: Counter للعد، و statistics للإحصاء، و math للحسابات، و random للعشوائية!',
        visualType: 'hook',
        durationSec: 10.8,
        audioSrc: './video-audio/s34-0.mp3',
        bullets: [
          'Counter().most_common(k) للأكثر تكراراً',
          'statistics.mean و median للمتوسط والوسيط',
          'math.sqrt/ceil و random.seed',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'تحليل بيانات في سطر واحد',
        narration:
          'أداة Counter بتعد العناصر في ثانية، و median بتجيب الرقم اللي في النص ومش بتتأثر بالأرقام الشاذة، و random.seed بتخلي التجارب ثابتة.',
        visualType: 'diagram',
        durationSec: 10.1,
        audioSrc: './video-audio/s34-1.mp3',
        bullets: [
          'Counter(words).most_common(2)',
          'random.randint(1, 6) بتشمل 1 و 6',
          'math.ceil(4.2) ← بتقرب لفوق وتدي 5',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'تجربة Counter و statistics',
        narration:
          'شوف هنا: Counter لقت إن حرف a اتكرر مرتين في سطر واحد، و statistics.median جابت الوسيط اتنين حتى وفيه رقم مية كبير في الآخر!',
        visualType: 'code',
        durationSec: 10.7,
        audioSrc: './video-audio/s34-2.mp3',
        code: 'import statistics\nfrom collections import Counter\nprint(Counter(["a", "b", "a"]).most_common(1))\nprint("Median:", statistics.median([1, 2, 100]))',
        output: "[('a', 2)]\nMedian: 2",
      },
      {
        label: '٤ · نصيحة',
        headline: 'استعد لمشروع العالم السادس!',
        narration:
          'دايماً دور في مكتبات Python الجاهزة الأول بدل ما تعيد اختراع العجلة، وثبّت random.seed لما تختبر الكود بتاعك!',
        visualType: 'tip',
        durationSec: 7.5,
        audioSrc: './video-audio/s34-3.mp3',
        bullets: [
          'randint(a, b) بتشمل البداية والنهاية',
          'random.seed() بتطلع نفس النتايج وقت الاختبار',
        ],
      },
    ],
  },
  35: {
    sessionId: 35,
    title: 'مراجعة وربط كل مهارات Python',
    accent: '#ec4899',
    emoji: '🏔️',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'بنجمع كل قطع البازل مع بعض',
        narration:
          'أهلاً بيك في العالم السابع! النهاردة بنربط النصوص والقوائم والدوال والأخطاء والملفات والـ Classes والـ Regex و SQLite مع بعض في تطبيقات حقيقية.',
        visualType: 'hook',
        durationSec: 11.7,
        audioSrc: './video-audio/s35-0.mp3',
        bullets: [
          'تنظيف المدخلات ← Strings و Regex',
          'تنظيم البيانات ← OOP Classes',
          'التخزين والبحث ← JSON و SQLite',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'إزاي تصمم مشروعك صح',
        narration:
          'فكر في تلات خطوات: حدد بياناتك وجداولك الأول، بعدين قسم الشغل لدوال صغيرة منظمة، وجرب كل جزء صغير أول بأول.',
        visualType: 'diagram',
        durationSec: 10.5,
        audioSrc: './video-audio/s35-1.mp3',
        bullets: [
          '١. حدد البيانات والجداول بتاعتك',
          '٢. اعمل دوال مساعدة صغيرة وبترجع قيم',
          '٣. اختبر وتتبع الكود خطوة بخطوة',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'قوة دمج كذا مهارة في سطرين',
        narration:
          'بص إزاي شلنا المسافات وظبطنا الحروف وشلنا التكرار بالـ Set ورتبنا الأسامي أبجدياً بـ sorted في سطر واحد بس فطلعت Leo و Maya!',
        visualType: 'code',
        durationSec: 10.7,
        audioSrc: './video-audio/s35-2.mp3',
        code: 'names = [" maya ", "LEO", "maya"]\nclean = sorted({n.strip().title() for n in names})\nprint(clean)',
        output: "['Leo', 'Maya']",
      },
      {
        label: '٤ · نصيحة',
        headline: 'جهز فكرة مشروع التخرج!',
        narration:
          'اختار فكرة مشروع متحمس ليها، زي متابع عادات أو تطبيق اختبارات، وراجع كراسة الأخطاء بتاعتك علشان تبقى جاهز تماماً لل Session الأخيرة!',
        visualType: 'tip',
        durationSec: 9.7,
        audioSrc: './video-audio/s35-3.mp3',
        bullets: [
          'ادمج 6 مواضيع أو أكتر من الكورس',
          'راجع Mistake Notebook قبل الامتحان النهائي',
        ],
      },
    ],
  },
  36: {
    sessionId: 36,
    title: 'قمة المغامرة: المشروع والامتحان النهائي',
    accent: '#ec4899',
    emoji: '🏆',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'ألف مبروك وصلت لـ Session 36!',
        narration:
          'عاش يا بطل! وصلت لقمة Coding Adventure 1! النهاردة هتخلص تمارين التخرج، وتسلم المشروع النهائي، وتحل الامتحان النهائي من خمستاشر سؤال.',
        visualType: 'hook',
        durationSec: 10.6,
        audioSrc: './video-audio/s36-0.mp3',
        bullets: [
          '3 تمارين برمجة شاملة للتخرج',
          'مشروع التخرج النهائي',
          'الامتحان النهائي (15 سؤال)',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'إنجازك في السبع عوالم',
        narration:
          'من أول print والحلقات في العالم الأول والتاني، لحد الـ Classes وقواعد البيانات والملفات والوراثة والـ Generators والـ Decorators والـ Regex!',
        visualType: 'diagram',
        durationSec: 10,
        audioSrc: './video-audio/s36-1.mp3',
        bullets: [
          'العالم 1 و 2: الأساسيات، الـ Loops ، الدوال، المنطق',
          'العالم 3 و 4: البيانات، الأحداث، الـ Classes ، SQLite',
          'العالم 5 و 6: الأخطاء، الملفات، الوراثة، Regex',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'عقلية المبرمج المحترف',
        narration:
          'اكتب كود Python نضيف مع تعليقات واضحة، واحسب حساب الحالات الخاصة، وقدم مشروعك بفخر للمدرس بتاعك!',
        visualType: 'code',
        durationSec: 8.3,
        audioSrc: './video-audio/s36-2.mp3',
        code: 'sessions = 36\nprint("Coding Adventure 1 — Graduate!")\nprint("Completed Sessions:", sessions)',
        output: 'Coding Adventure 1 — Graduate!\nCompleted Sessions: 36',
      },
      {
        label: '٤ · نصيحة',
        headline: 'أنت جاهز للامتحان النهائي!',
        narration:
          'مبروك يا بطل! خلصت كورس Python بنجاح في Session 36.',
        visualType: 'tip',
        durationSec: 4.1,
        audioSrc: './video-audio/s36-3.mp3',
        bullets: [
          'اقرا كل كود في الامتحان بتركيز',
          'تقدر تحاول تاني في أي وقت لحد ما تقفله',
        ],
      },
    ],
  },
};
