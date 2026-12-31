import type { SessionVideoStoryboard } from './videoStoryboards';

export const SESSION_VIDEOS_PART_1: Record<number, SessionVideoStoryboard> = {
  1: {
    sessionId: 1,
    title: 'إزاي Python بتقرا الكود وتطبعه',
    accent: '#3b82f6',
    emoji: '🚀',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'إزاي نكلم الكمبيوتر بـ Python',
        narration:
          'أهلاً بيك يا بطل في Session 1! Python بتقرا الأوامر بتاعتك من فوق لتحت، سطر ورا سطر، وبتستخدم أمر print علشان تطبعلك النتيجة على الشاشة.',
        visualType: 'hook',
        durationSec: 10.5,
        audioSrc: './video-audio/s01-0.mp3',
        bullets: [
          'الكود بيتنفذ من فوق لتحت بالترتيب',
          'أمر print() بيطبع الكلام على الشاشة',
          'علامة # للتعليقات اللي Python بتتجاهلها',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'علامات التنصيص و sep و end',
        narration:
          'أي كلام بنحطه جوه علامتين تنصيص. وكمان نقدر نستخدم sep علشان نختار الفاصل بين الكلمات، و end علشان نخلي الطباعة تكمل في نفس السطر.',
        visualType: 'diagram',
        durationSec: 10.6,
        audioSrc: './video-audio/s01-1.mp3',
        bullets: [
          '"Hello" ← نص جوه علامتين تنصيص',
          'sep=" - " ← بتحط فاصل مخصص بين الكلمات',
          'end=" " ← بتخلي السطر اللي بعده يكمل جنبه',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'شوف الكود ده بيشتغل إزاي',
        narration:
          'بص على المثال ده: أول سطر تعليق فـ Python هتعديه، وبعدين السطر التاني هيطبع الكلمتين وبينهم شرطة، وآخر سطرين هيطلعوا جنب بعض في سطر واحد.',
        visualType: 'code',
        durationSec: 11.3,
        audioSrc: './video-audio/s01-2.mp3',
        code: '# Mission banner\nprint("CODING", "ADVENTURE", sep=" - ")\nprint("Status:", end=" ")\nprint("READY!")',
        output: 'CODING - ADVENTURE\nStatus: READY!',
      },
      {
        label: '٤ · نصيحة',
        headline: 'القاعدة الذهبية في Session 1',
        narration:
          'خد بالك يا بطل! Python بتفرق بين الحروف الكبيرة والصغيرة، فدايماً اكتب print بحروف صغيرة واقفل كل قوس وعلامة تنصيص. يلا بينا نبدأ!',
        visualType: 'tip',
        durationSec: 10.2,
        audioSrc: './video-audio/s01-3.mp3',
        bullets: [
          'اكتب print() دايماً بحروف صغيرة',
          'كل قوس أو علامة تنصيص تفتحها لازم تقفلها',
        ],
      },
    ],
  },
  2: {
    sessionId: 2,
    title: 'الحسابات في Python وصيد الأخطاء',
    accent: '#3b82f6',
    emoji: '🧮',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'Python آلة حاسبة خارقة',
        narration:
          'في Session 2 هنتعلم نعمل حسابات سريعة بـ Python من جمع وطرح وضرب وأسس، وكمان إزاي نكتشف الأخطاء ونصلحها بهدوء ومن غير ما نقلق.',
        visualType: 'hook',
        durationSec: 11.3,
        audioSrc: './video-audio/s02-0.mp3',
        bullets: [
          'العمليات الحسابية: + - * / // % **',
          'Python بتمشي على ترتيب العمليات الحسابية',
          'رسايل الخطأ بتساعدك تلاقي الغلط بسرعة',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'تلات أنواع للقسمة في Python',
        narration:
          'الشرطة الواحدة بتطلعلك الناتج بالكسور، والشرطتين بتطلعلك العدد الصحيح بس، وعلامة في المية بتديك الباقي اللي اتبقى من القسمة.',
        visualType: 'diagram',
        durationSec: 9.4,
        audioSrc: './video-audio/s02-1.mp3',
        bullets: [
          '15 / 4 → 3.75 ( قسمة عادية بالكسور)',
          '15 // 4 → 3 ( العدد الصحيح بس)',
          '15 % 4 → 3 ( باقي القسمة)',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'الأقواس بتغير النتيجة خالص',
        narration:
          'بص هنا: لما حطينا a زائد b جوه أقواس، Python جمعتهم الأول وبعدين قسمت على اتنين، فطلعلنا المتوسط الصح اللي هو تسعين.',
        visualType: 'code',
        durationSec: 10.1,
        audioSrc: './video-audio/s02-2.mp3',
        code: 'a = 80\nb = 100\navg = (a + b) / 2\nprint("Average:", avg)',
        output: 'Average: 90.0',
      },
      {
        label: '٤ · نصيحة',
        headline: 'نصيحة لتصليح الأخطاء',
        narration:
          'لما يظهرلك Error ، بص أول حاجة على رقم السطر والسطر اللي فوقه على طول، وأوعى تقسم أي رقم على صفر علشان البرنامج ما يقفش!',
        visualType: 'tip',
        durationSec: 9.2,
        audioSrc: './video-audio/s02-3.mp3',
        bullets: [
          'راجع السطر اللي فيه الخطأ والسطر اللي قبله',
          'استخدم الأقواس () لو مش متأكد من الترتيب',
        ],
      },
    ],
  },
  3: {
    sessionId: 3,
    title: 'قوة التكرار وحلقات Repeat Loops',
    accent: '#3b82f6',
    emoji: '🔁',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'كرر الكود من غير ما تنسخه',
        narration:
          'ليه تكتب نفس السطر عشر مرات بإيدك لما تقدر تخلي Python تكرره لوحدها؟ النهاردة هنتعرف على حلقة التكرار for ومعاها range.',
        visualType: 'hook',
        durationSec: 10,
        audioSrc: './video-audio/s03-0.mp3',
        bullets: [
          'بنكتب for step in range(...):',
          'لازم نسيب 4 مسافات جوه التكرار',
          'السطور اللي بره المسافة بتتنفذ بعد ما الـ Loop تخلص',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'إزاي range بتشتغل بالظبط',
        narration:
          'دالة range بتبدأ من رقم البداية، وتنط كل مرة بالخطوة اللي حددتها، ودايماً بتقف قبل رقم النهاية بخطوة واحدة.',
        visualType: 'diagram',
        durationSec: 8.8,
        audioSrc: './video-audio/s03-1.mp3',
        bullets: [
          'range(4) ← بتطلع 0, 1, 2, 3',
          'range(2, 9, 2) ← بتطلع 2, 4, 6, 8',
          'range(3, 0, -1) ← عد تنازلي 3, 2, 1',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'مثال العد التنازلي لإطلاق الصاروخ',
        narration:
          'بص على الكود ده: لما كتبنا خطوة سالب واحد، Python عدت تنازلي من تلاتة لحد واحد، وبعد ما الـ Loop خلصت طبعت LIFTOFF مرة واحدة.',
        visualType: 'code',
        durationSec: 9.9,
        audioSrc: './video-audio/s03-2.mp3',
        code: 'for sec in range(3, 0, -1):\n    print("T-minus", sec)\nprint("LIFTOFF!")',
        output: 'T-minus 3\nT-minus 2\nT-minus 1\nLIFTOFF!',
      },
      {
        label: '٤ · نصيحة',
        headline: 'حاجتين أوعى تنساهم في الـ Loop',
        narration:
          'دايماً افتكر تحط النقطتين فوق بعض في آخر سطر الـ for ، وتسيب أربع مسافات قبل السطور اللي عايزها تتكرر. سهل جداً صح؟',
        visualType: 'tip',
        durationSec: 8.4,
        audioSrc: './video-audio/s03-3.mp3',
        bullets: [
          'النقطتين : لازم يتحطوا في آخر سطر for',
          'رقم النهاية في range مش بيتحسب معانا',
        ],
      },
    ],
  },
  4: {
    sessionId: 4,
    title: 'المتغيرات وأنواع البيانات الأربعة',
    accent: '#3b82f6',
    emoji: '📦',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'صناديق عليها أسامي بتحفظ بياناتك',
        narration:
          'المتغيرات عاملة زي صناديق بتحط عليها اسم، وتحفظ جواها أي قيمة زي اسم اللاعب أو النقاط أو السرعة، وتقدر تغيرها في أي وقت.',
        visualType: 'hook',
        durationSec: 10.1,
        audioSrc: './video-audio/s04-0.mp3',
        bullets: [
          'بنحفظ القيمة بعلامة =',
          'نقدر نحدث قيمة المتغير في أي وقت',
          'نبدل قيمتين في سطر واحد: a, b = b, a',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'أنواع البيانات الأربعة الأساسية',
        narration:
          'كل قيمة في Python ليها نوع: str للنصوص، و int للأرقام الصحيحة، و float للأرقام العشرية، و bool لصح أو غلط يعني True أو False.',
        visualType: 'diagram',
        durationSec: 13.5,
        audioSrc: './video-audio/s04-1.mp3',
        bullets: [
          'str ← نصوص زي "Maya"',
          'int ← أرقام صحيحة زي 42',
          'float ← أرقام عشرية زي 9.5',
          'bool ← صح أو غلط True / False',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'التحويل بين الأنواع',
        narration:
          'لو جالك رقم مكتوب كنص جوه علامتين تنصيص، لازم تحوله الأول بـ float أو int قبل ما تضربه، علشان Python تحسبه صح ويطلعلك خمسين.',
        visualType: 'code',
        durationSec: 9.7,
        audioSrc: './video-audio/s04-2.mp3',
        code: 'price = "12.5"\nqty = "4"\ntotal = float(price) * int(qty)\nprint("Total:", total)',
        output: 'Total: 50.0',
      },
      {
        label: '٤ · نصيحة',
        headline: 'خد بالك من int()',
        narration:
          'دالة int بتقص الكسر العشري مش بتقربه، وأي رقم جوه علامتين تنصيص بيتحول لنص مش رقم. يلا نطبق بإيدينا!',
        visualType: 'tip',
        durationSec: 9.4,
        audioSrc: './video-audio/s04-3.mp3',
        bullets: [
          'int(7.9) بتطلع 7 ( بتشيل الكسر مش بتقرب)',
          'استخدم type(x).__name__ علشان تعرف النوع',
        ],
      },
    ],
  },
  5: {
    sessionId: 5,
    title: 'النصوص والتقطيع ودوال الـ Strings',
    accent: '#3b82f6',
    emoji: '✂️',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'النص عبارة عن حروف مرقمة',
        narration:
          'النصوص في Python بتترقم حرف حرف بداية من صفر. وده بيخليك تقدر تقص أي جزء من الكلمة، تعكسها، تقسمها، وتنضفها بسهولة أوي!',
        visualType: 'hook',
        durationSec: 10.6,
        audioSrc: './video-audio/s05-0.mp3',
        bullets: [
          'الترقيم دايماً بيبدأ من 0',
          'الرقم -1 بيجيبلك آخر حرف في النص',
          'دوال النصوص بتنضف الكلام وتغير شكله',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'التقطيع وعكس الكلمات',
        narration:
          'بنستخدم الأقواس المربعة والنقطتين علشان ناخد حتة من الكلمة، ولو كتبنا نقطتين نقطتين سالب واحد، الكلمة كلها بتتعكس في لحظة!',
        visualType: 'diagram',
        durationSec: 10.5,
        audioSrc: './video-audio/s05-1.mp3',
        bullets: [
          '"Python"[0:3] ← بتجيب "Pyt"',
          '"Python"[-2:] ← بتجيب "on"',
          '"Python"[::-1] ← بتعكسها "nohtyP"',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'تنظيف وتقسيم النص',
        narration:
          'بص إزاي ربطنا strip مع title علشان نشيل المسافات الزيادة ونكبر أول حرف، وبعدين split قسمت الجملة لقائمة فيها الكلمتين.',
        visualType: 'code',
        durationSec: 10.2,
        audioSrc: './video-audio/s05-2.mp3',
        code: 'raw = "  coding adventure  "\nclean = raw.strip().title()\nprint(clean)\nprint(clean.split())',
        output: "Coding Adventure\n['Coding', 'Adventure']",
      },
      {
        label: '٤ · نصيحة',
        headline: 'النصوص مش بتتغير في مكانها',
        narration:
          'افتكر دايماً إن دوال النصوص بترجعلك نص جديد، فلازم تحفظ النتيجة في متغير لو عايز التغيير يفضل موجود معاك!',
        visualType: 'tip',
        durationSec: 8.7,
        audioSrc: './video-audio/s05-3.mp3',
        bullets: [
          'اكتب s = s.upper() علشان تحفظ التعديل',
          'استخدم .strip() علشان تشيل المسافات من الطرفين',
        ],
      },
    ],
  },
  6: {
    sessionId: 6,
    title: 'القوائم Lists والجداول 2D',
    accent: '#3b82f6',
    emoji: '🎒',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'شنطة منظمة لكل بياناتك',
        narration:
          'القائمة أو الـ List بتحط فيها كذا عنصر ورا بعض جوه أقواس مربعة، زي شنطة أدوات أو جدول درجات، وتقدر تزود وتمسح وترتب فيها براحتك.',
        visualType: 'hook',
        durationSec: 11.1,
        audioSrc: './video-audio/s06-0.mp3',
        bullets: [
          'بنعملها بأقواس مربعة [ ]',
          'تقدر تزود وتعدل وترتب جواها',
          'تقدر تحط قوائم جوه قوائم لعمل جدول 2D',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'أهم دوال الـ List اليومية',
        narration:
          'دالة append بتزود عنصر في الآخر، و pop بتشيل آخر عنصر وترجعهولك، و sort بترتب القائمة كلها من الصغير للكبير أو بالعكس.',
        visualType: 'diagram',
        durationSec: 10.2,
        audioSrc: './video-audio/s06-1.mp3',
        bullets: [
          '.append(x) ← تضيف عنصر في الآخر',
          '.pop() ← تشيل آخر عنصر وترجعه',
          '.sort(reverse=True) ← ترتب من الكبير للصغير',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'الترتيب وجدول الصفوف والأعمدة',
        narration:
          'شوف هنا رتبنا الدرجات من الأعلى فطلعت خمسة وتسعين أول واحدة، وفي الجدول grid واحد صفر جابلنا الصف التاني العمود الأول وهو حرف C.',
        visualType: 'code',
        durationSec: 10.7,
        audioSrc: './video-audio/s06-2.mp3',
        code: 'scores = [70, 95, 82]\nscores.sort(reverse=True)\nprint("Top:", scores[0])\ngrid = [["A", "B"], ["C", "D"]]\nprint("Cell:", grid[1][0])',
        output: 'Top: 95\nCell: C',
      },
      {
        label: '٤ · نصيحة',
        headline: 'استعد لمشروع العالم الأول!',
        narration:
          'خد بالك من IndexError! لو القائمة فيها تلات عناصر، ترقيمها صفر وواحد واتنين بس. بالتوفيق في مشروع العالم الأول يا بطل!',
        visualType: 'tip',
        durationSec: 8.6,
        audioSrc: './video-audio/s06-3.mp3',
        bullets: [
          'آخر عنصر دايماً رقمه -1',
          'استخدم sum() و min() و max() مع قوائم الأرقام',
        ],
      },
    ],
  },
  7: {
    sessionId: 7,
    title: 'حلقات For والتجميع التراكمي',
    accent: '#10b981',
    emoji: '🌲',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'نلف على كل عنصر لوحدنا',
        narration:
          'أهلاً بيك في العالم التاني! حلقة for بتخليك تعدي على كل عنصر في القائمة أو كل حرف في النص بسطر واحد نضيف ومرتب.',
        visualType: 'hook',
        durationSec: 9.3,
        audioSrc: './video-audio/s07-0.mp3',
        bullets: [
          'for item in collection: بتعدي على كل عنصر',
          'طريقة التجميع التراكمي (total = 0)',
          'enumerate() بتديك الرقم والقيمة مع بعض',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'فكرة الحصالة أو المجمّع',
        narration:
          'لما تعوز تجمع أرقام في قائمة، جهز الحصالة قبل الـ Loop بـ total يساوي صفر، وجوه الـ Loop زود كل رقم عليها، وفي الآخر اطبع المجموع.',
        visualType: 'diagram',
        durationSec: 10.3,
        audioSrc: './video-audio/s07-1.mp3',
        bullets: [
          'قبل الـ Loop: total = 0',
          'جوه الـ Loop: total += item',
          'بعد الـ Loop: print(total)',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'التكرار مع الترقيم بـ enumerate',
        narration:
          'هنا enumerate رقمت الصناديق بداية من واحد، وفي نفس الوقت total جمعت كل الجواهر وطلعت في الآخر ستين.',
        visualType: 'code',
        durationSec: 8.7,
        audioSrc: './video-audio/s07-2.mp3',
        code: 'gems = [10, 20, 30]\ntotal = 0\nfor i, g in enumerate(gems, 1):\n    total += g\n    print(f"#{i}: +{g}")\nprint("Total:", total)',
        output: '#1: +10\n#2: +20\n#3: +30\nTotal: 60',
      },
      {
        label: '٤ · نصيحة',
        headline: 'أوعى تصفر الحصالة جوه الـ Loop!',
        narration:
          'لو حطيت total يساوي صفر جوه الـ Loop ، كل لفة هتمسح اللي جمعته قبلها! دايماً اكتبها قبل الـ Loop.',
        visualType: 'tip',
        durationSec: 7.1,
        audioSrc: './video-audio/s07-3.mp3',
        bullets: [
          'جهز متغير التجميع قبل بداية الـ Loop',
          'الـ Loop جوه Loop بتضرب عدد اللفات في بعض',
        ],
      },
    ],
  },
  8: {
    sessionId: 8,
    title: 'الدوال المساعدة Functions',
    accent: '#10b981',
    emoji: '🧩',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'وصفات كود جاهزة تعيد استخدامها',
        narration:
          'الدوال أو الـ Functions بتخليك تجمع خطوات كود تحت اسم واحد، وتناديها في أي مكان بدل ما تعيد كتابة نفس الكود كل شوية.',
        visualType: 'hook',
        durationSec: 8.9,
        audioSrc: './video-audio/s08-0.mp3',
        bullets: [
          'بنعرف الدالة مرة واحدة بـ def name():',
          'بنناديها في أي وقت بـ name()',
          'قاعدة DRY: ما تكررش نفسك في الكود',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'الفرق بين التعريف والاستدعاء',
        narration:
          'كتابة def معناها إنك بتعلم Python الوصفة بس. مفيش حاجة هتتنفذ فعلياً غير لما تنادي الدالة باسمها ومعاه القوسين!',
        visualType: 'diagram',
        durationSec: 9.3,
        audioSrc: './video-audio/s08-1.mp3',
        bullets: [
          'def cheer(): ← بتحفظ الوصفة بس',
          'cheer() ← بتشغل الخطوات فعلياً',
          'الدوال تقدر تنادي دوال تانية جواها',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'تنظيم البرنامج بدوال مساعدة',
        narration:
          'شوف هنا دالة briefing نادت دالة bar مرتين، وطبعت كلمة READY في النص، فطلعلنا إطار منظم ونضيف بسطر استدعاء واحد.',
        visualType: 'code',
        durationSec: 9.6,
        audioSrc: './video-audio/s08-2.mp3',
        code: 'def bar():\n    print("--------")\ndef briefing():\n    bar()\n    print("READY")\n    bar()\nbriefing()',
        output: '--------\nREADY\n--------',
      },
      {
        label: '٤ · نصيحة',
        headline: 'الترتيب مهم جداً!',
        narration:
          'دايماً عرف الدالة فوق قبل ما تناديها تحت، وجرب وضع التتبع Trace Mode علشان تشوف Python بتتنقل إزاي جوه الدوال!',
        visualType: 'tip',
        durationSec: 8.3,
        audioSrc: './video-audio/s08-3.mp3',
        bullets: [
          'عرف الدالة الأول وبعدين ناديها',
          'خلي كل دالة مسؤولة عن مهمة واحدة واضحة',
        ],
      },
    ],
  },
  9: {
    sessionId: 9,
    title: 'المعاملات Parameters والقيم الافتراضية',
    accent: '#10b981',
    emoji: '🎛️',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'خلي الدالة تشتغل على أي بيانات',
        narration:
          'المعاملات أو الـ Parameters عاملة زي خانات فاضية بتدخل فيها بياناتك للدالة، علشان نفس الدالة تشتغل مع أي اسم أو رقم أو سعر.',
        visualType: 'hook',
        durationSec: 9.4,
        audioSrc: './video-audio/s09-0.mp3',
        bullets: [
          'الـ Parameters بتتكتب جوه def f(a, b):',
          'القيم الحقيقية بنبعتها وقت النداء f(3, 5)',
          'القيم الافتراضية بتخلي بعض المدخلات اختيارية',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'النداء بالترتيب أو بالاسم',
        narration:
          'تقدر تبعت القيم بالترتيب، أو تبعتها باسمها زي role يساوي Cap ، ولو سبت القيمة الاختيارية فاضية Python هتستخدم القيمة الافتراضية.',
        visualType: 'diagram',
        durationSec: 10,
        audioSrc: './video-audio/s09-1.mp3',
        bullets: [
          'def badge(name, role="Hero"):',
          'badge("Maya") ← بتاخد "Hero" تلقائي',
          'badge(role="Cap", name="Leo") ← بالاسم',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'القيم الافتراضية في الكود',
        narration:
          'بص هنا: أول نداء power خمسة استخدم الأس الافتراضي اتنين فطلع خمسة وعشرين، والتاني بعتنا خمسة فحسب اتنين أس خمسة وطلع اتنين وتلاتين.',
        visualType: 'code',
        durationSec: 12,
        audioSrc: './video-audio/s09-2.mp3',
        code: 'def power(base, exp=2):\n    print(base ** exp)\npower(5)\npower(2, 5)',
        output: '25\n32',
      },
      {
        label: '٤ · نصيحة',
        headline: 'قاعدة ترتيب المعاملات',
        narration:
          'المعاملات اللي ليها قيمة افتراضية لازم تيجي دايماً في الآخر بعد المعاملات الأساسية في سطر الـ def!',
        visualType: 'tip',
        durationSec: 7.5,
        audioSrc: './video-audio/s09-3.mp3',
        bullets: [
          'صح: def f(a, b=1):',
          'غلط: def f(a=1, b):',
        ],
      },
    ],
  },
  10: {
    sessionId: 10,
    title: 'علامات المقارنة Comparison Operators',
    accent: '#10b981',
    emoji: '⚖️',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'اسأل أسئلة إجابتها صح أو غلط',
        narration:
          'علامات المقارنة بتخلي Python تقارن بين قيمتين وترد عليك بإجابة منطقية: يا إما True يعني صح، يا إما False يعني غلط.',
        visualType: 'hook',
        durationSec: 9.8,
        audioSrc: './video-audio/s10-0.mp3',
        bullets: [
          'العلامات: == != < > <= >=',
          'مقارنة مزدوجة: 10 <= age <= 15',
          'اختبار الوجود: in و not in',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'الفرق بين = واحدة واتنين ==',
        narration:
          'علامة يساوي واحدة بتحط قيمة جوه متغير، لكن علامتين يساوي جنب بعض بتسأل هل القيمتين قد بعض ولا لأ! ودايماً الرقم مختلف عن النص.',
        visualType: 'diagram',
        durationSec: 11.3,
        audioSrc: './video-audio/s10-1.mp3',
        bullets: [
          'x = 5 ← بتحفظ 5 جوه x',
          'x == 5 ← بتسأل هل x تساوي 5 ؟ (True)',
          '5 == "5" ← False لأن النوع مختلف!',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'مقارنة النطاق والبحث جوه نص',
        narration:
          'شوف إزاي Python بتفهم إن age بين عشرة وخمسطاشر في خطوة واحدة، وكمان بتدور على كلمة py جوه Python بعد ما حولناها لحروف صغيرة.',
        visualType: 'code',
        durationSec: 10,
        audioSrc: './video-audio/s10-2.mp3',
        code: 'age = 12\nprint(10 <= age <= 15)\nprint("py" in "Python".lower())',
        output: 'True\nTrue',
      },
      {
        label: '٤ · نصيحة',
        headline: 'خد بالك من الحروف الكبيرة',
        narration:
          'كلمة Apple بحرف كبير مش بتساوي apple بحرف صغير! دايماً وحد الحروف بـ .lower() قبل ما تقارن كلام المستخدم.',
        visualType: 'tip',
        durationSec: 10.2,
        audioSrc: './video-audio/s10-3.mp3',
        bullets: [
          'استخدم == للمقارنة، و = للتخزين',
          'حول النصوص بـ .lower() قبل المقارنة',
        ],
      },
    ],
  },
  11: {
    sessionId: 11,
    title: 'اتخاذ القرار باستخدام if',
    accent: '#10b981',
    emoji: '🚦',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'خلي الكود يفكر وياخد قرار',
        narration:
          'جملة if بتفحص شرط معين. لو الشرط طلع True ، Python بتنفذ السطور اللي جوه if ، ولو طلع False ، بتعديها وتكمل عادي.',
        visualType: 'hook',
        durationSec: 9.7,
        audioSrc: './video-audio/s11-0.mp3',
        bullets: [
          'الصيغة: if condition:',
          'سيب 4 مسافات للسطور اللي جوه if',
          'اربطها مع for علشان تفلتر القوائم!',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'Loop + شرط = فلتر ذكي',
        narration:
          'لما تحط if جوه حلقة for ، بتقدر تعدي على قائمة كاملة وتطلع بس الأرقام أو العناصر اللي حققت الشرط بتاعك.',
        visualType: 'diagram',
        durationSec: 8.4,
        audioSrc: './video-audio/s11-1.mp3',
        bullets: [
          'عدي على كل درجة في القائمة',
          'افحص هل الدرجة >= 80',
          'اطبع أو اجمع الدرجات الناجحة بس',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'فلترة الدرجات العالية',
        narration:
          'بص هنا: Python فحصت التلات درجات، فطبعت خمسة وتمانين واتنين وتسعين بس لأنهم أكبر من تمانين، وعدت الستين من غير ما تطبعها.',
        visualType: 'code',
        durationSec: 10.2,
        audioSrc: './video-audio/s11-2.mp3',
        code: 'for s in [60, 85, 92]:\n    if s >= 80:\n        print("High:", s)',
        output: 'High: 85\nHigh: 92',
      },
      {
        label: '٤ · نصيحة',
        headline: 'المسافات المتداخلة',
        narration:
          'كل ما تحط if جوه Loop أو جوه if تانية، زود أربع مسافات كمان علشان Python تبقى فاهمة إيه اللي تبع إيه!',
        visualType: 'tip',
        durationSec: 7.4,
        audioSrc: './video-audio/s11-3.mp3',
        bullets: [
          'أوعى تكتب if x = 5: الصح ==',
          'استخدم وضع التتبع علشان تشوف السطور اللي اتعدت',
        ],
      },
    ],
  },
  12: {
    sessionId: 12,
    title: 'الاختيارات المتعددة if و elif',
    accent: '#10b981',
    emoji: '🔀',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'الاختيار بين أكتر من طريق',
        narration:
          'لما يكون عندك تلات احتمالات أو أكتر، زي ميدالية دهبي وفضي وبرونزي، بنوصلهم ببعض بشكل منظم باستخدام if وبعدها elif.',
        visualType: 'hook',
        durationSec: 10.1,
        audioSrc: './video-audio/s12-0.mp3',
        bullets: [
          'elif اختصار لـ else if ( ولو لأ افحص ده)',
          'بتقف عند أول شرط يتحقق',
          'فرع واحد بس بيتنفذ في الآخر',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'الترتيب بيفرق أوي!',
        narration:
          'دايماً حط الشرط الأكبر أو الأصعب فوق الأول. لأنك لو فحصت أكبر من ستين قبل تسعين، الدرجة خمسة وتسعين هتتقفش عند ستين غلط!',
        visualType: 'diagram',
        durationSec: 10.3,
        audioSrc: './video-audio/s12-1.mp3',
        bullets: [
          'أولاً: if score >= 90 ← Gold',
          'ثانياً: elif score >= 75 ← Silver',
          'ثالثاً: elif score >= 60 ← Bronze',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'ترتيب شروط FizzBuzz',
        narration:
          'علشان الخمسطاشر بتقبل القسمة على تلاتة وخمسة مع بعض، بنفحص باقي القسمة على خمسطاشر فوق الأول علشان تطبع FizzBuzz صح.',
        visualType: 'code',
        durationSec: 9.5,
        audioSrc: './video-audio/s12-2.mp3',
        code: 'n = 15\nif n % 15 == 0:\n    print("FizzBuzz")\nelif n % 3 == 0:\n    print("Fizz")',
        output: 'FizzBuzz',
      },
      {
        label: '٤ · نصيحة',
        headline: 'فكر فيها زي الشلال',
        narration:
          'اقرا سلسلة if و elif من فوق لتحت زي الشلال، أول بوابة مفتوحة هتدخل فيها وتخرج من السلسلة على طول.',
        visualType: 'tip',
        durationSec: 7.8,
        audioSrc: './video-audio/s12-3.mp3',
        bullets: [
          'الشرط الأدق والأكبر دايماً فوق',
          'في Python بنكتب elif مش else if',
        ],
      },
    ],
  },
  13: {
    sessionId: 13,
    title: 'جملة if / else والقيم المنطقية',
    accent: '#10b981',
    emoji: '🛡️',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'الخطة البديلة المضمونة بـ else',
        narration:
          'إضافة else بتضمنلك إن البرنامج دايماً عنده رد بديل ينفذه لو كل شروط if و elif اللي فوقها طلعت غلط.',
        visualType: 'hook',
        durationSec: 8.1,
        audioSrc: './video-audio/s13-0.mp3',
        bullets: [
          'else: مش بتاخد أي شرط جنبها',
          'فرع واحد بالظبط لازم يتنفذ',
          'اختصارات القيم الـ Truthy و Falsy',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'القيم الفاضية والمليانة',
        narration:
          'في Python الصفر والنص الفاضي والقائمة الفاضية بيتعاملوا زي False ، وده بيسهل عليك تحمي الكود من البيانات الفاضية.',
        visualType: 'diagram',
        durationSec: 8.5,
        audioSrc: './video-audio/s13-1.mp3',
        bullets: [
          'Falsy: 0, "", [], None, False',
          'Truthy: "Hi", [1], 42, True',
          'سطر واحد: "Pass" if s >= 70 else "Retry"',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'حماية القائمة الفاضية',
        narration:
          'لما كتبنا if scores قبل القسمة، Python شافت القائمة فاضية فنزلت على else وطبعت No scores yet بدل ما تضرب Error قسمة على صفر!',
        visualType: 'code',
        durationSec: 9.8,
        audioSrc: './video-audio/s13-2.mp3',
        code: 'scores = []\nif scores:\n    print(sum(scores) / len(scores))\nelse:\n    print("No scores yet")',
        output: 'No scores yet',
      },
      {
        label: '٤ · نصيحة',
        headline: 'أس Loop كتابة نضيف',
        narration:
          'اكتب if is_open: على طول بدل ما تطول وتكتب يساوي True ، وأوعى تحط شرط على سطر الـ else أبداً!',
        visualType: 'tip',
        durationSec: 9.9,
        audioSrc: './video-audio/s13-3.mp3',
        bullets: [
          'else: ما بيتكتبش جنبها شرط',
          'النص "0" مليان فيعتبر Truthy!',
        ],
      },
    ],
  },
  14: {
    sessionId: 14,
    title: 'أدوات المنطق وحلقات While Loops',
    accent: '#10b981',
    emoji: '🔄',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'ربط الشروط والتكرار بشرط',
        narration:
          'اربط أكتر من شرط باستخدام and و or و not ، واستخدم حلقة while لما ما تكونش عارف من الأول هتلف كام مرة بالظبط.',
        visualType: 'hook',
        durationSec: 8.8,
        audioSrc: './video-audio/s14-0.mp3',
        bullets: [
          'and ( الاتنين صح) ، or ( واحد يكفي) ، not ( تعكس)',
          'while condition: بتكرر طول ما الشرط صح',
          'break بتخرج، و continue بتعدي اللفة',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'الأولوية وأمان حلقة while',
        narration:
          'Python بتنفذ not وبعدين and وبعدين or ، فاستخدم الأقواس علشان تريح دماغك. ودايماً غير المتغير جوه while علشان ما تلفش للأبد!',
        visualType: 'diagram',
        durationSec: 10.7,
        audioSrc: './video-audio/s14-1.mp3',
        bullets: [
          '(a or b) and not c ← الأقواس بتوضح المعنى',
          'break ← اخرج من الـ Loop فوراً',
          'continue ← نط على اللفة اللي بعدها',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'مضاعفة الرقم بـ while',
        narration:
          'بص هنا: المتغير val بيبدأ باتنين وكل لفة بيتضرب في اتنين، فيطبع اتنين وأربعة وتمانية، ولما يوصل لسطاشر الـ Loop تقف بأمان.',
        visualType: 'code',
        durationSec: 11.2,
        audioSrc: './video-audio/s14-2.mp3',
        code: 'val = 2\nwhile val <= 10:\n    print(val)\n    val *= 2',
        output: '2\n4\n8',
      },
      {
        label: '٤ · نصيحة',
        headline: 'استعد لمشروع العالم التاني!',
        narration:
          'لو حلقة while علقت معاك ولفت للأبد، راجع إنك بتحدث العداد قبل أي أمر continue. بالتوفيق في مشروع العالم التاني!',
        visualType: 'tip',
        durationSec: 8.6,
        audioSrc: './video-audio/s14-3.mp3',
        bullets: [
          'لازم تغير متغير الشرط جوه كل لفة',
          'حط أقواس لما تجمع بين and و or',
        ],
      },
    ],
  },
  15: {
    sessionId: 15,
    title: 'المجموعات Sets والقواميس Dictionaries',
    accent: '#8b5cf6',
    emoji: '🗂️',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'عناصر بدون تكرار وقواميس بمفتاح وقيمة',
        narration:
          'أهلاً بيك في العالم التالت! الـ Set بتشيل التكرار لوحدها، أما الـ Dictionary فبيربط كل مفتاح بقيمته علشان توصل للبيانات في ثانية.',
        visualType: 'hook',
        durationSec: 9.5,
        audioSrc: './video-audio/s15-0.mp3',
        bullets: [
          'Set: {1, 2, 3} ← مفيهاش تكرار',
          'Dict: {"name": "Sam", "stars": 10}',
          'بحث آمن: d.get(key, default)',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'عمليات المجموعات وعدّ التكرارات',
        narration:
          'استخدم علامة & للعناصر المشتركة، وعلامة | لدمج مجموعتين، واستخدم d.get علشان تعد الأصوات أو الحروف في سطر واحد من غير Error.',
        visualType: 'diagram',
        durationSec: 11.6,
        audioSrc: './video-audio/s15-1.mp3',
        bullets: [
          'a & b ← المشترك بين الاتنين',
          'a | b ← كل العناصر من غير تكرار',
          'counts[k] = counts.get(k, 0) + 1',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'عدّ الكلمات بأمان باستخدام .get()',
        narration:
          'شوف إزاي .get بتبدأ كل كلمة جديدة بصفر وتزود واحد، فطلعت النتيجة cat مرتين و dog مرة واحدة من غير أي KeyError.',
        visualType: 'code',
        durationSec: 10.3,
        audioSrc: './video-audio/s15-2.mp3',
        code: 'votes = ["cat", "dog", "cat"]\ncounts = {}\nfor v in votes:\n    counts[v] = counts.get(v, 0) + 1\nprint(counts)',
        output: "{'cat': 2, 'dog': 1}",
      },
      {
        label: '٤ · نصيحة',
        headline: 'القاموس الفاضي غير المجموعة الفاضية',
        narration:
          'الأقواس المعكوفة الفاضية دايماً بتعمل Dictionary ، فلو عايز تعمل Set فاضية لازم تكتب set() بالأقواس العادية!',
        visualType: 'tip',
        durationSec: 9.4,
        audioSrc: './video-audio/s15-3.mp3',
        bullets: [
          '{} ده قاموس، لكن set() دي مجموعة فاضية',
          'لف على القاموس بـ for k, v in d.items():',
        ],
      },
    ],
  },
  16: {
    sessionId: 16,
    title: 'إرجاع القيم Return Values',
    accent: '#8b5cf6',
    emoji: '📤',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'رجّع النتيجة للكود بـ return',
        narration:
          'أمر print بيعرض الكلام على الشاشة بس، لكن return بترجعلك القيمة الحقيقية علشان تحفظها في متغير أو تكمل عليها حسابات تانية!',
        visualType: 'hook',
        durationSec: 9.5,
        audioSrc: './video-audio/s16-0.mp3',
        bullets: [
          'return بتوقف الدالة وترجع النتيجة فوراً',
          'أي دالة من غير return بترجع None',
          'تقدر ترجع أكتر من قيمة مع بعض',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'تركيب الدوال جوه بعض',
        narration:
          'لما الدوال بترجع قيم بـ return ، تقدر تدخل ناتج دالة مباشرة جوه دالة تانية، زي ما تحسب الخصم الأول وبعدين تضيف الضريبة.',
        visualType: 'diagram',
        durationSec: 9.7,
        audioSrc: './video-audio/s16-1.mp3',
        bullets: [
          '55 ← apply_discount() ← 50',
          '50 ← add_tax() ← 55.0',
          'فك القيم: lo, hi = min_max(nums)',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'الإرجاع المبكر للأمان',
        narration:
          'بص على safe_div: لو الرقم التاني صفر، بترجع None بدري قبل ما تقسم، فبيطلعلك خمسة لأول نداء و None للتاني من غير ما البرنامج يقع.',
        visualType: 'code',
        durationSec: 11.6,
        audioSrc: './video-audio/s16-2.mp3',
        code: 'def safe_div(a, b):\n    if b == 0:\n        return None\n    return a / b\nprint(safe_div(10, 2), safe_div(10, 0))',
        output: '5.0 None',
      },
      {
        label: '٤ · نصيحة',
        headline: 'الفرق بين print و return',
        narration:
          'لو شفت كلمة None ظهرتلك فجأة في الطباعة، راجع الدالة بتاعتك، غالباً كتبت print بدل return!',
        visualType: 'tip',
        durationSec: 7,
        audioSrc: './video-audio/s16-3.mp3',
        bullets: [
          'return بتسلم الناتج للي نادى الدالة',
          'استخدم return بدري لحماية الحالات الخاصة',
        ],
      },
    ],
  },
  17: {
    sessionId: 17,
    title: 'نطاق المتغيرات و List Comprehensions',
    accent: '#8b5cf6',
    emoji: '🔧',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'ربط الدوال مع بعض في خط إنتاج',
        narration:
          'في Session 17 هنراجع الدوال والقوائم والقواميس مع بعض، وهنتعلم يعني إيه نطاق محلي للمتغير وإزاي نكتب List Comprehension في سطر واحد.',
        visualType: 'hook',
        durationSec: 10.6,
        audioSrc: './video-audio/s17-0.mp3',
        bullets: [
          'المتغير اللي جوه def بيعيش جواها بس',
          'انقل البيانات بالمعاملات و return',
          'List Comprehension بتبني قوائم بسطر واحد',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'تركيب الـ List Comprehension',
        narration:
          'الـ List Comprehension بتبني قائمة جديدة متفلترة في سطر واحد نضيف: العملية اللي عايزها، وبعدين حلقة for ، ولو عايز شرط if في الآخر.',
        visualType: 'diagram',
        durationSec: 10.1,
        audioSrc: './video-audio/s17-1.mp3',
        bullets: [
          '[x * 2 for x in nums if x > 0]',
          '١. فلتر الأرقام بشرط if x > 0',
          '٢. اضرب كل رقم في 2',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'تربيع الأرقام الزوجية بسطر واحد',
        narration:
          'شوف الجمال ده: دالة square_evens خدت الأرقام الزوجية بس اللي هي اتنين وأربعة وربعتهم في سطر واحد، فطلعت أربعة وسطاشر.',
        visualType: 'code',
        durationSec: 11.5,
        audioSrc: './video-audio/s17-2.mp3',
        code: 'def square_evens(nums):\n    return [n ** 2 for n in nums if n % 2 == 0]\nprint(square_evens([1, 2, 3, 4]))',
        output: '[4, 16]',
      },
      {
        label: '٤ · نصيحة',
        headline: 'احترم النطاق المحلي للدالة',
        narration:
          'المتغيرات اللي بتعملها جوه الدالة ما حدش بره يشوفها، فدايماً رجّع اللي محتاجه بـ return وخلي كل دالة صغيرة وسهلة!',
        visualType: 'tip',
        durationSec: 8.5,
        audioSrc: './video-audio/s17-3.mp3',
        bullets: [
          'القوائم ممكن تتعدل لو بعتها لدالة',
          'خلي دوالك قصيرة وسهل تختبرها',
        ],
      },
    ],
  },
  18: {
    sessionId: 18,
    title: 'البرمجة بالأحداث Events',
    accent: '#8b5cf6',
    emoji: '⚡',
    scenes: [
      {
        label: '١ · المقدمة',
        headline: 'إزاي الألعاب والبرامج بتتفاعل معاك',
        narration:
          'الألعاب والبرامج بتستنى أحداث تحصل، زي ضغطة زرار أو جمع عملة، وأول ما الحدث يحصل بتنادي الدالة المسؤولة عنه تلقائياً!',
        visualType: 'hook',
        durationSec: 9.7,
        audioSrc: './video-audio/s18-0.mp3',
        bullets: [
          'الأحداث بتشغل دوال اسمها Callbacks',
          'بنحفظ الدوال جوه Dictionary لكل حدث',
          'نبعت بيانات الحدث كـ Parameter',
        ],
      },
      {
        label: '٢ · الفكرة',
        headline: 'تسجيل الدالة من غير أقواس',
        narration:
          'لما تسجل دالة جوه القاموس، اكتب اسمها بس من غير قوسين علشان تفضل مستنية وتشتغل بس لما الحدث يحصل فعلاً!',
        visualType: 'diagram',
        durationSec: 8.5,
        audioSrc: './video-audio/s18-1.mp3',
        bullets: [
          'bus = {"coin": [add_xp, log]}',
          'لما يحصل "coin" الدالتين بيشتغلوا',
          'bus.get(ev, []) بتحمي من KeyError',
        ],
      },
      {
        label: '٣ · الكود',
        headline: 'نظام أحداث صغير في Python',
        narration:
          'بص هنا: سجلنا دالة on_coin لحدث coin ، وبعدين لما لفينا على الدوال المسجلة وبعتنا خمسة وعشرين، طبعت على طول زائد خمسة وعشرين Coins.',
        visualType: 'code',
        durationSec: 12.2,
        audioSrc: './video-audio/s18-2.mp3',
        code: 'def on_coin(n):\n    print(f"+{n} coins!")\nbus = {"coin": [on_coin]}\nfor fn in bus.get("coin", []):\n    fn(25)',
        output: '+25 coins!',
      },
      {
        label: '٤ · نصيحة',
        headline: 'أوعى تحط أقواس وقت التسجيل!',
        narration:
          'لو كتبت on_coin() بالقوسين جوه القاموس، هتشتغل فوراً وقت التسجيل بدل ما تستنى الحدث!',
        visualType: 'tip',
        durationSec: 9.8,
        audioSrc: './video-audio/s18-3.mp3',
        bullets: [
          'on_coin ← بتشاور على الدالة لبعدين',
          'on_coin() ← بتشغل الدالة دلوقتي حالاً',
        ],
      },
    ],
  },
};
