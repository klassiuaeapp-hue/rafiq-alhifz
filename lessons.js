// Tajweed and makharij lessons. Each example: [phrase, surah, ayah].
window.LESSONS = [
  {
    id: 'noon', ar: 'أحكام النون الساكنة والتنوين', en: 'Noon sakinah and tanween',
    items: [
      { id: 'izhar', ar: 'الإظهار الحلقي', en: 'Izhar (clear pronunciation)',
        tar: 'إذا جاء بعد النون الساكنة أو التنوين حرف من حروف الحلق الستة (ء هـ ع ح غ خ) تُنطق النون واضحة من مخرجها بدون غنة زائدة. تجمعها عبارة: أخي هاك علماً حازه غير خاسر.',
        ten: 'When noon sakinah or tanween is followed by one of the six throat letters (ء ه ع ح غ خ), pronounce the noon clearly from its own point, without extra nasal sound.',
        ex: [['مَنْ آمَنَ', 2, 62], ['مِنْ خَوْفٍ', 106, 4]] },
      { id: 'idgham-g', ar: 'الإدغام بغنة', en: 'Idgham with ghunnah',
        tar: 'إذا جاء بعدها حرف من حروف "ينمو" (ي ن م و) في كلمتين، تُدغم النون في الحرف التالي فيُنطقان حرفاً واحداً مشدداً مع غنة بمقدار حركتين.',
        ten: 'When followed by one of the letters ي ن م و (in a separate word), the noon merges into the next letter, which becomes doubled, with a nasal sound held for two counts.',
        ex: [['مَن يَقُولُ', 2, 8], ['هُدًى مِّن رَّبِّهِمْ', 2, 5]] },
      { id: 'idgham-n', ar: 'الإدغام بغير غنة', en: 'Idgham without ghunnah',
        tar: 'إذا جاء بعدها اللام أو الراء، تُدغم النون إدغاماً كاملاً بلا غنة.',
        ten: 'When followed by ل or ر, the noon merges completely into it with no nasal sound.',
        ex: [['مِّن رَّبِّهِمْ', 2, 5]] },
      { id: 'iqlab', ar: 'الإقلاب', en: 'Iqlab (conversion)',
        tar: 'إذا جاء بعدها حرف الباء، تُقلب النون ميماً مخفاة مع الغنة بمقدار حركتين، وتُكتب فوقها ميم صغيرة في المصحف.',
        ten: 'When followed by ب, the noon turns into a hidden meem with ghunnah for two counts. The mushaf marks it with a small meem.',
        ex: [['مِنۢ بَعْدِ', 2, 27], ['أَنۢبِئْهُم', 2, 33]] },
      { id: 'ikhfa', ar: 'الإخفاء الحقيقي', en: 'Ikhfa (hiding)',
        tar: 'إذا جاء بعدها أحد الحروف الخمسة عشر الباقية، تُنطق النون بين الإظهار والإدغام مع غنة بمقدار حركتين، ويستعد اللسان لمخرج الحرف التالي.',
        ten: 'With the remaining fifteen letters, the noon is pronounced between clear and merged, with ghunnah for two counts, while the tongue prepares for the next letter.',
        ex: [['مِن قَبْلِكَ', 2, 4], ['إِنَّا أَنزَلْنَاهُ', 97, 1]] }
    ]
  },
  {
    id: 'meem', ar: 'أحكام الميم الساكنة', en: 'Meem sakinah',
    items: [
      { id: 'ikhfa-sh', ar: 'الإخفاء الشفوي', en: 'Labial ikhfa',
        tar: 'إذا جاء بعد الميم الساكنة باء، تُخفى الميم مع الغنة بمقدار حركتين.',
        ten: 'When meem sakinah is followed by ب, the meem is hidden with ghunnah for two counts.',
        ex: [['تَرْمِيهِم بِحِجَارَةٍ', 105, 4]] },
      { id: 'idgham-sh', ar: 'إدغام المثلين الصغير', en: 'Merging two meems',
        tar: 'إذا جاء بعد الميم الساكنة ميم متحركة، تُدغم الأولى في الثانية مع غنة بمقدار حركتين.',
        ten: 'When meem sakinah is followed by another meem, they merge into one doubled meem with ghunnah for two counts.',
        ex: [['كَم مِّن فِئَةٍ', 2, 249]] },
      { id: 'izhar-sh', ar: 'الإظهار الشفوي', en: 'Labial izhar',
        tar: 'إذا جاء بعد الميم الساكنة أي حرف غير الباء والميم، تُنطق الميم واضحة، وخصوصاً قبل الواو والفاء.',
        ten: 'Before any letter other than ب and م, pronounce the meem clearly, especially before و and ف.',
        ex: [['أَلَمْ تَرَ', 105, 1], ['وَهُمْ فِيهَا خَالِدُونَ', 2, 25]] }
    ]
  },
  {
    id: 'ghunnah', ar: 'الغنة والقلقلة', en: 'Ghunnah and qalqalah',
    items: [
      { id: 'ghunnah-m', ar: 'النون والميم المشددتان', en: 'Doubled noon and meem',
        tar: 'كل نون أو ميم مشددة تُنطق بغنة كاملة بمقدار حركتين.',
        ten: 'Every doubled (shaddah) noon or meem carries a full ghunnah of two counts.',
        ex: [['مِنَ الْجِنَّةِ وَالنَّاسِ', 114, 6], ['إِنَّا أَعْطَيْنَاكَ', 108, 1]] },
      { id: 'qalqalah', ar: 'القلقلة', en: 'Qalqalah (echo)',
        tar: 'حروفها خمسة تجمعها "قطب جد". إذا كانت ساكنة يُنطق الحرف بنبرة واضحة كأنه ارتداد، وتكون أقوى عند الوقف.',
        ten: 'The five letters ق ط ب ج د. When one carries sukun, it is pronounced with a slight bounce, strongest when stopping on it.',
        ex: [['قُلْ هُوَ اللَّهُ أَحَدٌ', 112, 1], ['لَمْ يَلِدْ وَلَمْ يُولَدْ', 112, 3]] }
    ]
  },
  {
    id: 'madd', ar: 'أحكام المد', en: 'Prolongation (madd)',
    items: [
      { id: 'madd-t', ar: 'المد الطبيعي', en: 'Natural madd',
        tar: 'حروف المد ثلاثة: الألف بعد فتح، والواو الساكنة بعد ضم، والياء الساكنة بعد كسر. تُمد بمقدار حركتين.',
        ten: 'The three madd letters (ا after fatha, و after damma, ي after kasra) are held for two counts.',
        ex: [['مَالِكِ يَوْمِ الدِّينِ', 1, 4]] },
      { id: 'madd-mt', ar: 'المد المتصل', en: 'Connected madd',
        tar: 'إذا جاء بعد حرف المد همزة في نفس الكلمة، يجب المد ٤ أو ٥ حركات.',
        ten: 'When a hamza follows the madd letter in the same word, hold it for 4 or 5 counts (obligatory).',
        ex: [['إِذَا جَاءَ نَصْرُ اللَّهِ', 110, 1], ['مِّنَ السَّمَاءِ', 2, 19]] },
      { id: 'madd-mn', ar: 'المد المنفصل', en: 'Separated madd',
        tar: 'إذا كان حرف المد في آخر كلمة والهمزة في أول الكلمة التالية، يجوز المد ٤ أو ٥ حركات (لحفص من طريق الشاطبية).',
        ten: 'When the madd letter ends a word and the next word starts with hamza, hold it for 4 or 5 counts (Hafs via ash-Shatibiyyah).',
        ex: [['يَا أَيُّهَا الْكَافِرُونَ', 109, 1], ['إِنَّا أَعْطَيْنَاكَ', 108, 1]] },
      { id: 'madd-l', ar: 'المد اللازم', en: 'Necessary madd',
        tar: 'إذا جاء بعد حرف المد حرف مشدد أو ساكن سكوناً أصلياً، يُمد ٦ حركات، ومنه الحروف المقطعة في أوائل السور.',
        ten: 'When a doubled or permanently silent letter follows the madd letter, hold it for 6 counts. This includes the disjointed letters opening some surahs.',
        ex: [['وَلَا الضَّالِّينَ', 1, 7], ['الم', 2, 1]] },
      { id: 'madd-a', ar: 'المد العارض للسكون', en: 'Madd due to stopping',
        tar: 'إذا وقفت على كلمة قبل آخرها حرف مد، يجوز المد ٢ أو ٤ أو ٦ حركات.',
        ten: 'When you stop on a word whose second-to-last letter is a madd letter, you may hold it for 2, 4 or 6 counts.',
        ex: [['الرَّحْمَٰنِ الرَّحِيمِ', 1, 3], ['رَبِّ الْعَالَمِينَ', 1, 2]] },
      { id: 'madd-ln', ar: 'مد اللين', en: 'Leen madd',
        tar: 'الواو أو الياء الساكنة بعد فتح، إذا وقفت بعدها، تُمد ٢ أو ٤ أو ٦ حركات.',
        ten: 'A silent و or ي after a fatha, when you stop after it, may be held for 2, 4 or 6 counts.',
        ex: [['لِإِيلَافِ قُرَيْشٍ', 106, 1], ['مِنْ خَوْفٍ', 106, 4]] }
    ]
  },
  {
    id: 'lam', ar: 'اللامات والتفخيم', en: 'Lam rules and heaviness',
    items: [
      { id: 'lam-s', ar: 'اللام الشمسية والقمرية', en: 'Sun and moon letters',
        tar: 'لام "ال" تُدغم في الحرف التالي إذا كان من الحروف الشمسية (فلا تُنطق ويُشدد ما بعدها)، وتُظهر مع الحروف القمرية الأربعة عشر التي تجمعها "ابغ حجك وخف عقيمه".',
        ten: 'The lam of "al" is silent and the next letter doubled with sun letters; it is pronounced with the fourteen moon letters (ابغ حجك وخف عقيمه).',
        ex: [['وَالشَّمْسِ وَضُحَاهَا', 91, 1], ['وَالْقَمَرِ إِذَا تَلَاهَا', 91, 2]] },
      { id: 'jalalah', ar: 'لام لفظ الجلالة', en: 'The lam in "Allah"',
        tar: 'تُفخم لام لفظ الجلالة إذا سبقها فتح أو ضم، وتُرقق إذا سبقها كسر.',
        ten: 'The lam in "Allah" is heavy after a fatha or damma, and light after a kasra.',
        ex: [['قُلْ هُوَ اللَّهُ أَحَدٌ', 112, 1], ['بِسْمِ اللَّهِ', 1, 1]] }
    ]
  }
];

// Makharij: 17 points in 5 areas (Ibn al-Jazari). zone = area on the diagram.
window.MAKHARIJ = [
  { zone: 'jawf', ar: 'الجوف', en: 'The oral and throat cavity',
    pts: [{ l: 'ا و ي (المدية)', ar: 'حروف المد تخرج من فراغ الفم والحلق، وتنتهي بانتهاء الصوت.', en: 'The three madd letters come from the open space of the mouth and throat and end when the breath ends.' }] },
  { zone: 'halq', ar: 'الحلق', en: 'The throat',
    pts: [
      { l: 'ء هـ', ar: 'أقصى الحلق (أبعده عن الفم).', en: 'Deepest part of the throat.' },
      { l: 'ع ح', ar: 'وسط الحلق.', en: 'Middle of the throat.' },
      { l: 'غ خ', ar: 'أدنى الحلق (أقربه إلى الفم).', en: 'Upper throat, nearest the mouth.' }] },
  { zone: 'lisan', ar: 'اللسان', en: 'The tongue',
    pts: [
      { l: 'ق', ar: 'أقصى اللسان مع ما يحاذيه من الحنك الأعلى (اللحمي).', en: 'Back of the tongue against the soft palate.' },
      { l: 'ك', ar: 'أقصى اللسان أسفل مخرج القاف قليلاً مع الحنك.', en: 'Back of the tongue, slightly forward of ق.' },
      { l: 'ج ش ي', ar: 'وسط اللسان مع ما يحاذيه من الحنك الأعلى.', en: 'Middle of the tongue against the hard palate.' },
      { l: 'ض', ar: 'إحدى حافتي اللسان أو كلتاهما مع الأضراس العليا.', en: 'One or both edges of the tongue against the upper molars.' },
      { l: 'ل', ar: 'حافة اللسان من أدناها إلى منتهى طرفها مع اللثة العليا.', en: 'Front edges of the tongue to its tip against the upper gum.' },
      { l: 'ن', ar: 'طرف اللسان مع اللثة العليا، تحت مخرج اللام قليلاً.', en: 'Tip of the tongue against the upper gum, just below the point of ل.' },
      { l: 'ر', ar: 'طرف اللسان مع ظهره قريباً من مخرج النون.', en: 'Tip of the tongue with a little of its top, close to the point of ن.' },
      { l: 'ط د ت', ar: 'طرف اللسان مع أصول الثنايا العليا.', en: 'Tip of the tongue against the roots of the upper front teeth.' },
      { l: 'ص ز س', ar: 'طرف اللسان مع ما بين الثنايا العليا والسفلى (حروف الصفير).', en: 'Tip of the tongue near the gap between upper and lower front teeth (whistling letters).' },
      { l: 'ظ ذ ث', ar: 'طرف اللسان مع أطراف الثنايا العليا.', en: 'Tip of the tongue against the edges of the upper front teeth.' }] },
  { zone: 'shafatan', ar: 'الشفتان', en: 'The lips',
    pts: [
      { l: 'ف', ar: 'باطن الشفة السفلى مع أطراف الثنايا العليا.', en: 'Inside of the lower lip against the edges of the upper front teeth.' },
      { l: 'ب م و', ar: 'بين الشفتين: بانطباقهما في الباء والميم، وبانفتاحهما مع الاستدارة في الواو.', en: 'Between the lips: closed for ب and م, rounded and open for و.' }] },
  { zone: 'khayshum', ar: 'الخيشوم', en: 'The nasal passage',
    pts: [{ l: 'الغنة', ar: 'تخرج الغنة من أقصى الأنف، وهي صفة النون والميم.', en: 'The ghunnah (nasal sound) of ن and م comes from the nasal passage.' }] }
];
