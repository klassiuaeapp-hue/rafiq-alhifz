// Detailed lessons, added after the basics. Each example: [phrase, surah, ayah].
(function () {
  const find = id => window.LESSONS.find(g => g.id === id);
  // more madd types
  find('madd').items.push(
    { id: 'madd-badal', ar: 'مد البدل', en: 'Badal madd',
      tar: 'إذا تقدمت الهمزة على حرف المد في كلمة واحدة، مثل "آمنوا" و"إيماناً" و"أوتوا"، يُمد حركتين فقط لحفص. وسُمي بدلاً لأن حرف المد فيه أصله همزة ساكنة أُبدلت.',
      ten: 'When a hamza comes before the madd letter in the same word, as in آمنوا, إيمانا, أوتوا, it is held for two counts in Hafs. It is called "substitute" because the madd letter replaced an original silent hamza.',
      ex: [['وَالَّذِينَ آمَنُوا', 2, 9], ['فَزَادَهُمْ إِيمَانًا', 3, 173]] },
    { id: 'madd-iwad', ar: 'مد العوض', en: 'Iwad madd (stopping on tanween)',
      tar: 'عند الوقف على تنوين الفتح يُبدل ألفاً ويُمد حركتين، مثل "عليماً حكيماً" فتقف: حكيما. ولا يدخل فيه تنوين الضم والكسر، ولا التاء المربوطة المنونة (يوقف عليها بالهاء).',
      ten: 'When you stop on a word ending in fathatan, it becomes an alif held for two counts (حكيماً becomes "hakeemaa"). This does not apply to dammatan, kasratan, or a ta marbuta with tanween, which is stopped on as a ha.',
      ex: [['إِنَّ اللَّهَ كَانَ عَلِيمًا حَكِيمًا', 4, 11]] },
    { id: 'madd-sila', ar: 'مد الصلة', en: 'Sila madd (connecting ha)',
      tar: 'هاء الضمير للمفرد الغائب إذا وقعت بين متحركين تُوصل بواو أو ياء صغيرة. فإن لم يأتِ بعدها همز فهي الصلة الصغرى وتُمد حركتين، وإن جاء بعدها همز فهي الصلة الكبرى وتُمد ٤ أو ٥ حركات مثل المنفصل. وعند الوقف لا صلة.',
      ten: 'The pronoun ha ("his/him") between two voweled letters is extended with a small waw or ya. Without a following hamza it is the minor sila, two counts; before a hamza it is the major sila, 4 or 5 counts like the separated madd. There is no sila when stopping.',
      ex: [['إِنَّهُ هُوَ السَّمِيعُ الْبَصِيرُ', 17, 1], ['يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ', 104, 3]] },
    { id: 'madd-farq', ar: 'مد الفرق', en: 'Farq madd',
      tar: 'إذا دخلت همزة الاستفهام على "ال" تُبدل همزة الوصل ألفاً وتُمد ست حركات، للتفريق بين الاستفهام والخبر. وقع في ستة مواضع، منها "آلذكرين" و"آلله أذن لكم".',
      ten: 'When the question hamza enters on "al-", the connecting hamza becomes an alif held for six counts, to separate a question from a statement. It occurs in six places, such as آلذكرين and آلله أذن لكم.',
      ex: [['قُلْ آلذَّكَرَيْنِ حَرَّمَ', 6, 143], ['قُلْ آللَّهُ أَذِنَ لَكُمْ', 10, 59]] },
    { id: 'madd-levels', ar: 'مقادير المدود ومراتبها', en: 'How long each madd is',
      tar: 'الحركة هي زمن قبض الإصبع أو بسطه بسرعة معتدلة. الطبيعي والبدل والعوض والصلة الصغرى: حركتان. المتصل: ٤ أو ٥ وجوباً. المنفصل والصلة الكبرى: ٤ أو ٥ جوازاً (ويجوز القصر حركتين من طريق الطيبة). العارض للسكون واللين: ٢ أو ٤ أو ٦. اللازم والفرق: ٦. وأقوى المدود اللازم ثم المتصل ثم العارض ثم المنفصل ثم البدل. والتزم مقداراً واحداً للنوع الواحد في التلاوة كلها.',
      ten: 'A count is the time to fold or unfold a finger at a steady pace. Natural, badal, iwad and minor sila: 2. Connected: 4 or 5 (required). Separated and major sila: 4 or 5 (2 is also narrated via at-Tayyibah). Stopping and leen: 2, 4 or 6. Necessary and farq: 6. Strength order: necessary, connected, stopping, separated, badal. Keep one length for each type through your whole recitation.',
      ex: [['إِذَا جَاءَ نَصْرُ اللَّهِ', 110, 1], ['وَلَا الضَّالِّينَ', 1, 7]] }
  );
  find('ghunnah').items.push(
    { id: 'ghunnah-levels', ar: 'مراتب الغنة', en: 'Levels of ghunnah',
      tar: 'الغنة صوت يخرج من الخيشوم، وهي صفة لازمة للنون والميم. أكملها في المشدد (إنّ، ثمّ)، ثم المدغم بغنة (من يقول)، ثم المخفى (من قبل) والمقلوب (من بعد)، ثم الساكن المظهر (أنعمت)، ثم المتحرك. ومقدارها في المشدد والمدغم والمخفى حركتان. وتتبع الغنة ما بعدها تفخيماً وترقيقاً: تُفخم قبل حروف الاستعلاء مثل "ينطقون" وتُرقق قبل غيرها مثل "أنزلنا".',
      ten: 'Ghunnah is a sound from the nasal passage and belongs to ن and م. It is fullest when doubled (إنّ), then when merged (من يقول), then when hidden or converted (من قبل, من بعد), then when silent and clear (أنعمت), then when voweled. In the first three it lasts two counts. Ghunnah takes the heaviness of the next letter: heavy before raised letters (ينطقون), thin otherwise (أنزلنا).',
      ex: [['مِنَ الْجِنَّةِ وَالنَّاسِ', 114, 6], ['مِن قَبْلِكَ', 2, 4]] }
  );
  find('lam').items.push(
    { id: 'tafkhim', ar: 'التفخيم والترقيق ومراتبه', en: 'Heavy and light letters',
      tar: 'التفخيم تسمين صوت الحرف بارتفاع أقصى اللسان، والترقيق نحافته. تُفخم دائماً حروف الاستعلاء السبعة "خص ضغط قظ"، وأقواها حروف الإطباق (ص ض ط ظ). ومراتب التفخيم خمس: المفتوح بعده ألف (طائفة)، ثم المفتوح (طبع)، ثم المضموم (طوبى)، ثم الساكن (أطوار)، ثم المكسور (طين) وهو أضعفها لكنه لا يُرقق. وتُرقق حروف الاستفال إلا الراء واللام في لفظ الجلالة والألف. والألف تتبع ما قبلها: "قال" مفخمة و"كان" مرققة.',
      ten: 'Heavy letters are pronounced with the back of the tongue raised; light ones are not. The seven raised letters (خ ص ض غ ط ق ظ) are always heavy, and ص ض ط ظ most of all. There are five levels: with fatha followed by alif (طائفة), with fatha (طبع), with damma (طوبى), silent (أطوار), with kasra (طين), which is the weakest but still not light. All other letters are light, except ر, the lam of "Allah", and alif, which follows the letter before it: قال is heavy, كان is light.',
      ex: [['قَالَ', 2, 30], ['وَلَا الضَّالِّينَ', 1, 7]] },
    { id: 'ra', ar: 'أحكام الراء', en: 'Rules of ra',
      tar: 'تُفخم الراء إذا كانت مفتوحة أو مضمومة (رَبِّ، رُزقوا)، أو ساكنة بعد فتح أو ضم (مريم بالوقف، القُرْآن)، أو ساكنة بعد كسر عارض (ارْجعي) أو بعد كسر أصلي وبعدها حرف استعلاء غير مكسور (قِرْطاس، مِرْصاداً). وتُرقق إذا كانت مكسورة (رِجال)، أو ساكنة بعد كسر أصلي وليس بعدها حرف استعلاء (فِرْعون)، أو ساكنة للوقف بعد ياء ساكنة (خيْر، قديْر) أو بعد كسر (منهمِر). ويجوز الوجهان في "فِرْق" و"مصر" و"القطر" و"يسر" و"نذر" عند الوقف. واحذر تكرير الراء خصوصاً المشددة.',
      ten: 'Ra is heavy with fatha or damma (رَبِّ), when silent after fatha or damma (القُرْآن), when silent after a temporary kasra (ارْجعي), or after an original kasra if a raised letter without kasra follows (قِرْطاس). It is light with kasra (رِجال), when silent after an original kasra with no raised letter after it (فِرْعون), or when stopped on after a silent ya or a kasra (خير, منهمر). Both are allowed in فرق, مصر, القطر, يسر, نذر when stopping. Do not roll the ra, especially when doubled.',
      ex: [['رَبِّ الْعَالَمِينَ', 1, 2], ['إِنَّ رَبَّكَ لَبِالْمِرْصَادِ', 89, 14], ['اذْهَبْ إِلَىٰ فِرْعَوْنَ', 20, 24]] }
  );
  window.LESSONS.push(
    { id: 'meeting', ar: 'التقاء الحروف', en: 'When letters meet',
      items: [
        { id: 'mithlayn', ar: 'المثلان', en: 'Identical letters',
          tar: 'حرفان اتحدا مخرجاً وصفة. إذا سكن الأول وتحرك الثاني (المثلين الصغير) وجب الإدغام، مثل "اضرب بعصاك" و"بل لا". إلا إذا كان الأول حرف مد فيُمد ولا يُدغم، مثل "قالوا وهم" و"في يوم".',
          ten: 'Two letters with the same point and qualities. When the first is silent and the second voweled, merge them, as in اضرب بعصاك and بل لا. The exception is a madd letter, which is lengthened and not merged, as in قالوا وهم and في يوم.',
          ex: [['اضْرِب بِّعَصَاكَ', 2, 60], ['بَل لَّا تُكْرِمُونَ', 89, 17]] },
        { id: 'mutajanisayn', ar: 'المتجانسان', en: 'Related letters',
          tar: 'حرفان اتحدا مخرجاً واختلفا صفة. يُدغم الأول الساكن في الثاني في مواضع محددة: الدال في التاء (قد تبين)، والتاء في الدال (أثقلت دعوا) وفي الطاء (قالت طائفة)، والطاء في التاء مع بقاء الإطباق (بسطت)، والذال في الظاء (إذ ظلموا)، والثاء في الذال (يلهث ذلك)، والباء في الميم (اركب معنا).',
          ten: 'Two letters from the same point with different qualities. The silent first one merges into the second in set cases: د into ت (قد تبين), ت into د and ط (أثقلت دعوا, قالت طائفة), ط into ت keeping its heaviness (بسطت), ذ into ظ (إذ ظلموا), ث into ذ (يلهث ذلك), and ب into م (اركب معنا).',
          ex: [['قَد تَّبَيَّنَ الرُّشْدُ', 2, 256], ['إِذ ظَّلَمُوا', 4, 64], ['يَلْهَث ذَّٰلِكَ', 7, 176]] },
        { id: 'mutaqaribayn', ar: 'المتقاربان', en: 'Near letters',
          tar: 'حرفان تقاربا مخرجاً أو صفة. يُدغم لحفص: اللام في الراء (قل رب)، والقاف في الكاف في "ألم نخلقكم" (إدغاماً كاملاً على المقدَّم، أو ناقصاً). وكذلك أحكام النون الساكنة ولام "ال" الشمسية من هذا الباب.',
          ten: 'Two letters close in point or quality. In Hafs, ل merges into ر (قل رب), and ق into ك in ألم نخلقكم (fully, which is preferred, or partly). The rules of noon sakinah and the sun lam also belong here.',
          ex: [['وَقُل رَّبِّ ارْحَمْهُمَا', 17, 24], ['أَلَمْ نَخْلُقكُّم', 77, 20]] }
      ] },
    { id: 'waqf', ar: 'الوقف والابتداء', en: 'Stopping and starting',
      items: [
        { id: 'waqf-types', ar: 'أنواع الوقف', en: 'Kinds of stop',
          tar: 'الوقف قطع الصوت زمناً يُتنفس فيه بنية استئناف القراءة. أنواعه: اضطراري (لضيق نفس أو عطاس) ثم يُعاد من موضع مناسب، واختباري (لسؤال تعليمي)، وانتظاري (لجمع الروايات)، واختياري وهو المقصود. والاختياري أربعة: تام (لا تعلق لما بعده به لفظاً ولا معنى)، وكافٍ (له تعلق في المعنى فقط)، وحسن (له تعلق في اللفظ، فيُوقف عليه ويُبتدأ بما بعده إلا في رؤوس الآي)، وقبيح (يُفسد المعنى مثل الوقف على "إن الله لا يستحيي").',
          ten: 'A stop is pausing for a breath, meaning to continue. A forced stop (out of breath) is followed by restarting from a sensible place. The chosen stop has four kinds: complete (nothing after it is linked in wording or meaning), sufficient (linked in meaning only), good (linked in wording; restart a little back, except at verse ends), and bad (it spoils the meaning).',
          ex: [['ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ', 2, 2]] },
        { id: 'waqf-signs', ar: 'علامات الوقف في المصحف', en: 'Stop signs in the mushaf',
          tar: 'مـ: وقف لازم، يجب الوقف لأن الوصل يوهم معنى غير مراد. لا: وقف ممنوع. ج: وقف جائز يستوي فيه الوقف والوصل. صلى: الوصل أولى. قلى: الوقف أولى. ∴ (ثلاث نقاط في موضعين): تعانق الوقف، فإذا وقفت على أحدهما لا تقف على الآخر.',
          ten: 'م: required stop, because joining would suggest a wrong meaning. لا: do not stop. ج: stopping and joining are equal. صلى: joining is better. قلى: stopping is better. Three dots in two places: stop at one of them, not both.',
          ex: [['إِنَّمَا يَسْتَجِيبُ الَّذِينَ يَسْمَعُونَ ۘ وَالْمَوْتَىٰ يَبْعَثُهُمُ اللَّهُ', 6, 36], ['لَا رَيْبَ ۛ فِيهِ ۛ', 2, 2]] },
        { id: 'waqf-how', ar: 'كيفية الوقف على آخر الكلمة', en: 'How to stop on a word',
          tar: 'يُوقف بالسكون في الأصل. وتنوين الفتح يُبدل ألفاً (حكيما). والتاء المربوطة تُقلب هاءً (الجنّه). ويجوز الروم: النطق ببعض الحركة بصوت خفي، في المكسور والمضموم فقط. ويجوز الإشمام: ضم الشفتين بعد الإسكان بلا صوت، في المضموم فقط. وما رُسم بالتاء المفتوحة مثل "رحمت" يُوقف عليه بالتاء.',
          ten: 'Stop with sukun by default. Fathatan becomes an alif (حكيما). Ta marbuta becomes ha. Rawm (saying part of the vowel quietly) is allowed only on kasra and damma. Ishmam (rounding the lips silently after the sukun) is allowed only on damma. Words written with an open ta, like رحمت, are stopped on with ta.',
          ex: [['إِنَّ اللَّهَ كَانَ عَلِيمًا حَكِيمًا', 4, 11], ['نَسْتَعِينُ', 1, 5]] },
        { id: 'saktat', ar: 'السكتات عند حفص', en: 'Hafs\'s brief pauses (sakt)',
          tar: 'السكت قطع الصوت زمناً يسيراً دون تنفس. لحفص من طريق الشاطبية أربع سكتات واجبة: على ألف "عوجا" ثم "قيما" (الكهف)، وعلى "مرقدنا" ثم "هذا" (يس)، وعلى نون "من" في "من راق" (القيامة)، وعلى لام "بل" في "بل ران" (المطففين). ويُشار إليها في المصحف بسين صغيرة.',
          ten: 'A sakt is a very short pause without taking a breath. Hafs (via ash-Shatibiyyah) has four required ones, marked with a small س: after عوجا (al-Kahf), after مرقدنا (Ya-Sin), on من in من راق (al-Qiyamah), and on بل in بل ران (al-Mutaffifin).',
          ex: [['وَلَمْ يَجْعَل لَّهُ عِوَجًا ۜ', 18, 1], ['وَقِيلَ مَنْ ۜ رَاقٍ', 75, 27], ['كَلَّا ۖ بَلْ ۜ رَانَ', 83, 14]] },
        { id: 'hamzat-wasl', ar: 'همزة الوصل', en: 'The connecting hamza',
          tar: 'همزة تثبت في الابتداء وتسقط في الوصل. في الأفعال: يُبدأ بها مضمومة إذا كان ثالث الفعل مضموماً ضماً أصلياً (انظُروا)، ومكسورة إذا كان ثالثه مكسوراً أو مفتوحاً (اهدِنا، اذهَب). وفي الأسماء العشرة مثل "ابن، امرأة، اسم، اثنين" تُكسر. وفي "ال" تُفتح.',
          ten: 'A hamza pronounced when starting and dropped when joining. In verbs, start with damma if the third letter has an original damma (انظُروا), otherwise with kasra (اهدِنا, اذهَب). In the ten nouns such as ابن, امرأة, اسم, اثنين it takes kasra. In "al-" it takes fatha.',
          ex: [['اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', 1, 6], ['ثُمَّ انظُرُوا', 6, 11], ['اذْهَبْ إِلَىٰ فِرْعَوْنَ', 20, 24]] }
      ] }
  );

  // Letter qualities: pairs with opposites, then single qualities.
  window.SIFAT = [
    { k: 'jahr', ar: 'الجهر', en: 'Voiced (jahr)', d: ['انحباس النفس عند النطق بالحرف لقوة الاعتماد على المخرج. ضده الهمس.', 'The breath is held back because the letter presses firmly on its point. Opposite: whispered.'] },
    { k: 'hams', ar: 'الهمس', en: 'Whispered (hams)', d: ['جريان النفس مع الحرف. حروفه عشرة: "فحثه شخص سكت". تأكد من خروج النفس مع الكاف والتاء.', 'Breath flows out with the letter. Ten letters: فحثه شخص سكت. Let the breath come out with ك and ت.'] },
    { k: 'shidda', ar: 'الشدة', en: 'Strong (shiddah)', d: ['انحباس الصوت عند النطق بالحرف. حروفه: "أجد قط بكت".', 'The sound is fully blocked. Letters: أجد قط بكت.'] },
    { k: 'tawassut', ar: 'التوسط', en: 'In-between (tawassut)', d: ['بين الشدة والرخاوة، فلا ينحبس الصوت كله ولا يجري كله. حروفه: "لن عمر".', 'Between strong and soft: the sound is neither fully blocked nor free. Letters: لن عمر.'] },
    { k: 'rakhawa', ar: 'الرخاوة', en: 'Soft (rakhawah)', d: ['جريان الصوت مع الحرف. وهي باقي الحروف.', 'The sound flows freely. All remaining letters.'] },
    { k: 'istila', ar: 'الاستعلاء', en: 'Raised (isti\'la)', d: ['ارتفاع أقصى اللسان إلى الحنك فيفخم الحرف. حروفه: "خص ضغط قظ". ضده الاستفال.', 'The back of the tongue rises, making the letter heavy. Letters: خص ضغط قظ. Opposite: lowered.'] },
    { k: 'istifal', ar: 'الاستفال', en: 'Lowered (istifal)', d: ['انخفاض اللسان عن الحنك فيرقق الحرف. وهي باقي الحروف.', 'The tongue stays low, making the letter light. All remaining letters.'] },
    { k: 'itbaq', ar: 'الإطباق', en: 'Closed (itbaq)', d: ['انطباق اللسان على الحنك الأعلى. حروفه: ص ض ط ظ، وهي أقوى الحروف تفخيماً.', 'The tongue presses flat against the palate. Letters: ص ض ط ظ, the heaviest of all.'] },
    { k: 'infitah', ar: 'الانفتاح', en: 'Open (infitah)', d: ['انفتاح ما بين اللسان والحنك. وهي باقي الحروف.', 'A gap stays between tongue and palate. All remaining letters.'] },
    { k: 'idhlaq', ar: 'الإذلاق', en: 'Fluent (idhlaq)', d: ['خفة الحرف وسرعة النطق به لخروجه من طرف اللسان أو الشفة. حروفه: "فر من لب".', 'Light, quick letters from the tip of the tongue or the lips. Letters: فر من لب.'] },
    { k: 'ismat', ar: 'الإصمات', en: 'Restrained (ismat)', d: ['ثقل الحرف نسبياً. وهي باقي الحروف.', 'Heavier to produce. All remaining letters.'] },
    { k: 'safir', ar: 'الصفير', en: 'Whistling (safir)', d: ['صوت زائد يشبه صوت الطائر. حروفه: ص ز س.', 'An extra whistle-like sound. Letters: ص ز س.'] },
    { k: 'qalqala', ar: 'القلقلة', en: 'Echo (qalqalah)', d: ['اضطراب الحرف الساكن حتى يُسمع له نبرة قوية. حروفها: "قطب جد". أقواها عند الوقف على المشدد.', 'A silent letter bounces audibly. Letters: قطب جد. Strongest when stopping on a doubled one.'] },
    { k: 'leen', ar: 'اللين', en: 'Softness (leen)', d: ['خروج الحرف بسهولة. وهو الواو والياء الساكنتان بعد فتح، مثل: خوف، بيت.', 'Easy flow. Silent و and ي after a fatha, as in خوف, بيت.'] },
    { k: 'inhiraf', ar: 'الانحراف', en: 'Deviation (inhiraf)', d: ['ميل الحرف عن مخرجه إلى غيره. في اللام والراء.', 'The letter leans away from its point toward another. In ل and ر.'] },
    { k: 'takrir', ar: 'التكرير', en: 'Repetition (takrir)', d: ['ارتعاد طرف اللسان بالراء. تُعرف لتُتجنب، فلا تكرر الراء خصوصاً المشددة.', 'The tongue tip trembles on ر. Learn it to avoid it: never roll the ra.'] },
    { k: 'tafashi', ar: 'التفشي', en: 'Spreading (tafashi)', d: ['انتشار الهواء في الفم. في الشين.', 'Air spreads through the mouth. In ش.'] },
    { k: 'istitala', ar: 'الاستطالة', en: 'Elongation (istitalah)', d: ['امتداد الصوت من أول حافة اللسان إلى آخرها. في الضاد.', 'The sound stretches along the edge of the tongue. In ض.'] },
    { k: 'ghunna', ar: 'الغنة', en: 'Nasal sound (ghunnah)', d: ['صوت يخرج من الخيشوم. في النون والميم.', 'A sound from the nose. In ن and م.'] }
  ];
  const base = { 'ء': 'jahr shidda istifal infitah ismat', 'ب': 'jahr shidda istifal infitah idhlaq qalqala', 'ت': 'hams shidda istifal infitah ismat', 'ث': 'hams rakhawa istifal infitah ismat',
    'ج': 'jahr shidda istifal infitah ismat qalqala', 'ح': 'hams rakhawa istifal infitah ismat', 'خ': 'hams rakhawa istila infitah ismat', 'د': 'jahr shidda istifal infitah ismat qalqala',
    'ذ': 'jahr rakhawa istifal infitah ismat', 'ر': 'jahr tawassut istifal infitah idhlaq inhiraf takrir', 'ز': 'jahr rakhawa istifal infitah ismat safir', 'س': 'hams rakhawa istifal infitah ismat safir',
    'ش': 'hams rakhawa istifal infitah ismat tafashi', 'ص': 'hams rakhawa istila itbaq ismat safir', 'ض': 'jahr rakhawa istila itbaq ismat istitala', 'ط': 'jahr shidda istila itbaq ismat qalqala',
    'ظ': 'jahr rakhawa istila itbaq ismat', 'ع': 'jahr tawassut istifal infitah ismat', 'غ': 'jahr rakhawa istila infitah ismat', 'ف': 'hams rakhawa istifal infitah idhlaq',
    'ق': 'jahr shidda istila infitah ismat qalqala', 'ك': 'hams shidda istifal infitah ismat', 'ل': 'jahr tawassut istifal infitah idhlaq inhiraf', 'م': 'jahr tawassut istifal infitah idhlaq ghunna',
    'ن': 'jahr tawassut istifal infitah idhlaq ghunna', 'ه': 'hams rakhawa istifal infitah ismat', 'و': 'jahr rakhawa istifal infitah ismat leen', 'ي': 'jahr rakhawa istifal infitah ismat leen' };
  // [letter, makhraj (index into MAKHARIJ flattened points), common mistake ar, en]
  const tips = {
    'ء': ['تُنطق من أقصى الحلق بوضوح دون تسهيل، خصوصاً في أول الكلمة وبعد المد.', 'A clear catch in the deepest throat. Do not soften it, especially at the start of a word or after a madd.'],
    'ب': ['أطبق الشفتين جيداً، ولا تجعلها "P"، وقلقلها إذا سكنت.', 'Close the lips fully; never make it a "p". Add the echo when silent.'],
    'ت': ['طرف اللسان على أصول الثنايا العليا، مع خروج النفس. لا تفخمها، ولا تجعلها طاءً.', 'Tongue tip on the roots of the upper teeth, with a puff of breath. Keep it light; not ط.'],
    'ث': ['أخرج طرف اللسان قليلاً بين الأسنان مثل "th" في think. لا تنطقها سيناً.', 'Tongue tip slightly between the teeth, like "th" in think. Not "s".'],
    'ج': ['جيم شديدة مقلقلة كـ "dj"، لا تُنطق "ژ" رخوة ولا "g".', 'A firm "dj" with echo when silent; not a soft "zh" or a "g".'],
    'ح': ['من وسط الحلق بنفَس أجش بلا خشونة. لا تنطقها هاءً ولا خاءً. جرّب نفخ الهواء على زجاج بارد مع تضييق الحلق.', 'From the mid-throat: a breathy, tight "h" with no scrape. Not ه and not خ. Try fogging a cold mirror while tightening the throat.'],
    'خ': ['من أدنى الحلق، مفخمة، مثل "ch" في Bach الألمانية.', 'From the upper throat, heavy, like "ch" in German Bach.'],
    'د': ['طرف اللسان على أصول الثنايا العليا، شديدة مقلقلة. لا تفخمها.', 'Tongue tip on the roots of the upper teeth, firm, with echo when silent. Keep it light.'],
    'ذ': ['مثل "th" في this، طرف اللسان بين الأسنان. لا تنطقها زاياً ولا دالاً.', 'Like "th" in this, tongue tip between the teeth. Not "z" or "d".'],
    'ر': ['طرقة واحدة بطرف اللسان دون تكرير. تُفخم وتُرقق حسب أحكامها.', 'A single tap of the tongue tip, never a trill. Heavy or light by its rules.'],
    'ز': ['صفير مجهور مثل "z". لا تنطقها ذالاً ولا ظاءً.', 'A voiced whistle like "z". Not ذ or ظ.'],
    'س': ['صفير مهموس خفيف مثل "s". لا تفخمها فتصير صاداً.', 'A light whispered whistle like "s". Do not make it heavy like ص.'],
    'ش': ['مثل "sh"، مع انتشار الهواء في الفم.', 'Like "sh", with the air spreading in the mouth.'],
    'ص': ['سين مفخمة مطبقة: ارفع مؤخر اللسان. لا تنطقها سيناً.', 'A heavy, closed "s": raise the back of the tongue. Not a plain س.'],
    'ض': ['من حافة اللسان مع الأضراس، مجهورة مطبقة مستطيلة. ليست دالاً مفخمة ولا ظاءً.', 'From the side of the tongue against the molars: voiced, heavy, stretched. Not a heavy "d" and not ظ.'],
    'ط': ['تاء مفخمة مطبقة مقلقلة. لا تنطقها تاءً.', 'A heavy, closed "t" with echo. Not a plain ت.'],
    'ظ': ['ذال مفخمة مطبقة، طرف اللسان بين الأسنان. لا تنطقها زاياً مفخمة.', 'A heavy, closed "th" (as in this), tongue between the teeth. Not a heavy "z".'],
    'ع': ['من وسط الحلق بتضييقه مع صوت، ليست همزة ولا "a". افتح الفم وضيّق الحلق كأنك تختنق قليلاً.', 'From the mid-throat, squeezed and voiced; not a hamza and not a plain "a". Tighten the throat as if gently gagging.'],
    'غ': ['من أدنى الحلق مفخمة، مثل الراء الفرنسية. ليست "g".', 'From the upper throat, heavy, like the French "r". Not "g".'],
    'ف': ['باطن الشفة السفلى مع أطراف الثنايا العليا، مهموسة. ليست "v".', 'Inside of the lower lip on the upper teeth, whispered. Not "v".'],
    'ق': ['من أقصى اللسان مع اللهاة، مفخمة مقلقلة. لا تنطقها كافاً ولا همزة.', 'From the very back of the tongue at the uvula, heavy, with echo. Not ك and not a hamza.'],
    'ك': ['أقرب من القاف قليلاً، مرققة، مع خروج النفس.', 'Slightly forward of ق, light, with a puff of breath.'],
    'ل': ['مرققة إلا في لفظ الجلالة بعد فتح أو ضم. لا تفخمها في "ولا الضالين".', 'Light, except in "Allah" after fatha or damma. Keep it light in ولا الضالين.'],
    'م': ['بإطباق الشفتين، مع الغنة في المشدد والمدغم والمخفى.', 'Lips closed, with ghunnah when doubled, merged or hidden.'],
    'ن': ['طرف اللسان على اللثة، مع أحكامها الأربعة والغنة.', 'Tongue tip on the gum, with its four rules and ghunnah.'],
    'ه': ['من أقصى الحلق، نفَس خفيف واضح. أظهرها في آخر الكلمة ولا تخفها.', 'From the deepest throat, a light clear breath. Pronounce it at word ends; do not drop it.'],
    'و': ['بضم الشفتين دون إطباق. ميّز الواو المدية من المتحركة.', 'Round the lips without closing them. Tell the madd waw from the voweled one.'],
    'ي': ['من وسط اللسان مع الحنك. ميّز الياء المدية من المتحركة.', 'From the middle of the tongue at the palate. Tell the madd ya from the voweled one.']
  };
  const mkh = { 'ء': [1, 0], 'ه': [1, 0], 'ع': [1, 1], 'ح': [1, 1], 'غ': [1, 2], 'خ': [1, 2], 'ق': [2, 0], 'ك': [2, 1], 'ج': [2, 2], 'ش': [2, 2], 'ي': [2, 2], 'ض': [2, 3], 'ل': [2, 4], 'ن': [2, 5], 'ر': [2, 6],
    'ط': [2, 7], 'د': [2, 7], 'ت': [2, 7], 'ص': [2, 8], 'ز': [2, 8], 'س': [2, 8], 'ظ': [2, 9], 'ذ': [2, 9], 'ث': [2, 9], 'ف': [3, 0], 'ب': [3, 1], 'م': [3, 1], 'و': [3, 1] };
  window.LETTERS = 'ء ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ').map(l => ({ l, s: base[l].split(' '), m: mkh[l], tip: tips[l] }));
})();
