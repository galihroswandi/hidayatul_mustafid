export interface WordItem {
  ar: string;
  tr: string;
}

export interface QAItem {
  id: string;
  questionArabic: string;
  questionLatin: string;
  questionWords?: WordItem[];
  answerArabic: string;
  answerExplanation: string;
  answerWords?: WordItem[];
  transliteration?: string;
}

export interface Chapter {
  id: number;
  number: string;
  titleLatin: string;
  titleArabic: string;
  subtitle: string;
  progressPercent: number;
  questions: QAItem[];
}

export const chaptersData: Chapter[] = [
  {
    id: 1,
    number: "Pasal Kahiji",
    titleLatin: "Hukum Nun Paeh jeung Tanwin",
    titleArabic: "أَحْكَامُ النُّوْنِ السَّاكِنَةِ وَالتَّنْوِيْنِ",
    subtitle: "Idzhar, Idgom, Iqlab, & Ikhfa",
    progressPercent: 60,
    questions: [
      {
        id: "ch1_q1",
        questionArabic: "كَمْ أَحْكَامُ النُّوْنِ السَّاكِنَةِ وَالتَّنْوِيْنِ؟",
        questionLatin: "Sabaraha ahkam (hukum-hukum) nun sakina (nun paeh) sareng tanwin?",
        questionWords: [
          { ar: "كَمْ", tr: "sabaraha" },
          { ar: "أَحْكَامُ", tr: "ahkam (hukum-hukum)" },
          { ar: "النُّوْنِ", tr: "nun" },
          { ar: "السَّاكِنَةِ", tr: "sakina (nun paeh)" },
          { ar: "وَالتَّنْوِيْنِ؟", tr: "sareng tanwin?" }
        ],
        answerArabic: "أَحْكَامُهَا أَرْبَعَةٌ: اَلْإِظْهَارُ، وَالْإِدْغَامُ، وَالْإِقْلَابُ، وَالْإِخْفَاءُ.",
        answerWords: [
          { ar: "أَحْكَامُهَا", tr: "ahkamna (hukum-hukumna)" },
          { ar: "أَرْبَعَةٌ", tr: "opat" },
          { ar: "اَلْإِظْهَارُ", tr: "idzhar" },
          { ar: "وَالْإِدْغَامُ", tr: "idgom" },
          { ar: "وَالْإِقْلَابُ", tr: "iqlab" },
          { ar: "وَالْإِخْفَاءُ", tr: "ikhfa" }
        ],
        answerExplanation: "Nun paeh jeung tanwin dimana-mana mayunan huruf hijaiyah, hukumna kabagi opat nyaeta:\n1. Idzhar (dibaca jelas)\n2. Idgom (ngasupkeun)\n3. Iqlab (nukeurkeun sora)\n4. Ikhfa (disamarkeun bari make gunnah)",
        transliteration: "Kam ahkaamun-nuunis-saakinati wat-tanwiin? Ahkaamuhā arba'atun: al-izhhaaru, wal-idghaamu, wal-iqlaabu, wal-ikhfaau."
      },
      {
        id: "ch1_q2",
        questionArabic: "مَا هُوَ الْإِظْهَارُ وَكَمْ حُرُوفُهُ؟",
        questionLatin: "Naon ari idzhar jeung sabaraha hurufna?",
        questionWords: [
          { ar: "مَا هُوَ", tr: "naon ari" },
          { ar: "الْإِظْهَارُ", tr: "idzhar" },
          { ar: "وَكَمْ", tr: "jeung sabaraha" },
          { ar: "حُرُوفُهُ؟", tr: "hurufna?" }
        ],
        answerArabic: "هُوَ أَنْ تُخْرِجَ كُلَّ حَرْفٍ مِنْ مَخْرَجِهِ مِنْ غَيْرِ غُنَّةٍ، وَحُرُوفُهُ سِتَّةٌ: اَلْهَمْزَةُ وَالْهَاءُ وَالْعَيْنُ وَالْحَاءُ وَالْغَيْنُ وَالْخَاءُ.",
        answerWords: [
          { ar: "هُوَ", tr: "ari idzhar nyaeta" },
          { ar: "أَنْ تُخْرِجَ", tr: "ngaluarkeun" },
          { ar: "كُلَّ", tr: "saban-saban" },
          { ar: "حَرْفٍ", tr: "huruf" },
          { ar: "مِنْ مَخْرَجِهِ", tr: "tina makhrojna" },
          { ar: "مِنْ غَيْرِ", tr: "tanpa" },
          { ar: "غُنَّةٍ", tr: "gunnah (dengung)" },
          { ar: "وَحُرُوفُهُ", tr: "jeung hurufna" },
          { ar: "سِتَّةٌ", tr: "genep" },
          { ar: "اَلْهَمْزَةُ", tr: "hamzah (ء)" },
          { ar: "وَالْهَاءُ", tr: "ha (ه)" },
          { ar: "وَالْعَيْنُ", tr: "'ain (ع)" },
          { ar: "وَالْحَاءُ", tr: "ha (ح)" },
          { ar: "وَالْغَيْنُ", tr: "ghain (غ)" },
          { ar: "وَالْخَاءُ", tr: "kha (خ)" }
        ],
        answerExplanation: "Idzhar ceuk lugot nyaeta al-bayan, hartosna kadar-kadar jelas. Anapon idzhar ceuk istilah nyaeta ngaluarkeun saban-saban huruf tina makhrojna tanpa make gunnah.\n\nHuruf idzhar aya 6 (genep): Hamzah (ء), Ha (ه), 'Ain (ع), Ha (ح), Ghain (غ), jeung Kha (خ).\n\nPatokanana: dimana-mana nun paeh atawa tanwin mayunan salah sahiji huruf idzhar anu 6, macana kudu diéceskeun (diidharkeun).",
        transliteration: "Ma huwal-izhhaaru wa kam huruufuh?"
      },
      {
        id: "ch1_q3",
        questionArabic: "مَا هُوَ الْإِدْغَامُ وَمَا أَقْسَامُهُ؟",
        questionLatin: "Naon ari idgom jeung naon pembagianna?",
        questionWords: [
          { ar: "مَا هُوَ", tr: "naon ari" },
          { ar: "الْإِدْغَامُ", tr: "idgom" },
          { ar: "وَمَا", tr: "jeung naon" },
          { ar: "أَقْسَامُهُ؟", tr: "pembagianna?" }
        ],
        answerArabic: "هُوَ إِدْخَالُ حَرْفٍ سَاكِنٍ فِي حَرْفٍ مُتَحَرِّكٍ، وَهُوَ قِسْمَانِ: بِغُنَّةٍ وَبِغَيْرِ غُنَّةٍ.",
        answerWords: [
          { ar: "هُوَ", tr: "ari idgom nyaeta" },
          { ar: "إِدْخَالُ", tr: "ngasupkeun" },
          { ar: "حَرْفٍ", tr: "huruf" },
          { ar: "سَاكِنٍ", tr: "anu paeh" },
          { ar: "فِي", tr: "kana" },
          { ar: "حَرْفٍ", tr: "huruf" },
          { ar: "مُتَحَرِّكٍ", tr: "anu hirup" },
          { ar: "وَهُوَ", tr: "jeung ari idgom" },
          { ar: "قِسْمَانِ", tr: "kabagi dua" },
          { ar: "بِغُنَّةٍ", tr: "maal gunnah (make dengung)" },
          { ar: "وَبِغَيْرِ", tr: "jeung bila gunnah (tanpa" },
          { ar: "غُنَّةٍ", tr: "dengung)" }
        ],
        answerExplanation: "Idgom ceuk lugot nyaeta adkhaalusy-syai'i fis-syai'i, hartosna ngasupkeun hiji perkara kana perkara sejen. Anapon idgom ceuk istilah nyaeta patepungna huruf anu paeh jeung anu hirup sahingga ngajadi huruf anu ditasdidan.\n\nIdgom kabagi 2 (dua):\n1. Idgom maal gunnah (make dengung) — huruf ي ن م و (yanmu)\n2. Idgom bila gunnah (tanpa dengung) — huruf ل ر (lam jeung ra)",
        transliteration: "Ma huwal-idghaamu wa ma aqsaamuh?"
      },
      {
        id: "ch1_q4",
        questionArabic: "كَمْ حُرُوفُ الْإِدْغَامِ بِغُنَّةٍ وَمَا هِيَ؟",
        questionLatin: "Sabaraha huruf idgom maal gunnah jeung naon waé?",
        questionWords: [
          { ar: "كَمْ", tr: "sabaraha" },
          { ar: "حُرُوفُ", tr: "huruf" },
          { ar: "الْإِدْغَامِ", tr: "idgom" },
          { ar: "بِغُنَّةٍ", tr: "maal gunnah" },
          { ar: "وَمَا هِيَ؟", tr: "jeung naon waé?" }
        ],
        answerArabic: "حُرُوفُهُ أَرْبَعَةٌ يَجْمَعُهَا لَفْظُ: يَنْمُو.",
        answerWords: [
          { ar: "حُرُوفُهُ", tr: "hurufna" },
          { ar: "أَرْبَعَةٌ", tr: "opat" },
          { ar: "يَجْمَعُهَا", tr: "anu dikumpulkeun" },
          { ar: "لَفْظُ", tr: "dina lafad" },
          { ar: "يَنْمُو", tr: "yanmu (ي ن م و)" }
        ],
        answerExplanation: "Huruf idgom maal gunnah aya 4 (opat), nyaeta: Ya (ي), Nun (ن), Mim (م), jeung Wawu (و). Dikumpulkeun dina lafad يَنْمُو.\n\nPatokanana: dimana-mana aya nun paeh atawa tanwin mayunan salah sahijina huruf idgom maal gunnah anu 4, macana kudu diidgomkeun sarta make gunnah.",
        transliteration: "Kam huruful-idghaami bighunnatin wa ma hiya?"
      },
      {
        id: "ch1_q5",
        questionArabic: "مَا هُوَ الْإِقْلَابُ وَمَا حُرُوفُهُ؟",
        questionLatin: "Naon ari iqlab jeung naon hurufna?",
        questionWords: [
          { ar: "مَا هُوَ", tr: "naon ari" },
          { ar: "الْإِقْلَابُ", tr: "iqlab" },
          { ar: "وَمَا", tr: "jeung naon" },
          { ar: "حُرُوفُهُ؟", tr: "hurufna?" }
        ],
        answerArabic: "هُوَ جَعْلُ حَرْفٍ مَكَانَ آخَرَ مَعَ الْغُنَّةِ وَالْإِخْفَاءِ، وَحَرْفُهُ الْبَاءُ فَقَطْ.",
        answerWords: [
          { ar: "هُوَ", tr: "ari iqlab nyaeta" },
          { ar: "جَعْلُ", tr: "ngajadikeun" },
          { ar: "حَرْفٍ", tr: "huruf" },
          { ar: "مَكَانَ", tr: "dina tempat" },
          { ar: "آخَرَ", tr: "huruf sejen" },
          { ar: "مَعَ", tr: "sarta" },
          { ar: "الْغُنَّةِ", tr: "ngariksa gunnah" },
          { ar: "وَحَرْفُهُ", tr: "jeung hurufna" },
          { ar: "الْبَاءُ", tr: "ba (ب)" },
          { ar: "فَقَطْ", tr: "wungkul hiji" }
        ],
        answerExplanation: "Iqlab ceuk lugot nyaeta tahwiilusy-syai'i 'an wajhihi, hartosna mindahkeun hiji perkara tina jalana. Anapon iqlab ceuk istilah nyaeta ngajadikeun hiji huruf dina tempat huruf sejen sarta ngariksa gunnah.\n\nHuruf iqlab aya 1 (hiji) nyaeta Ba (ب).\n\nPatokanana: dimana-mana nun paeh atawa tanwin mayunan ب, gantikeun nun paeh atawa tanwin kana م sarta kudu make gunnah.",
        transliteration: "Ma huwal-iqlaabu wa ma huruufuh?"
      }
    ]
  },
  {
    id: 2,
    number: "Pasal Kadua",
    titleLatin: "Hukum Mim Paeh",
    titleArabic: "أَحْكَامُ الْمِيْمِ السَّاكِنَةِ",
    subtitle: "Ikhfa Syafawi, Idgham Mimi, & Izhhar Syafawi",
    progressPercent: 40,
    questions: [
      {
        id: "ch2_q1",
        questionArabic: "كَمْ أَحْكَامُ الْمِيْمِ السَّاكِنَةِ؟",
        questionLatin: "Sabaraha ahkam (hukum-hukum) mim sakina (mim paeh)?",
        questionWords: [
          { ar: "كَمْ", tr: "sabaraha" },
          { ar: "أَحْكَامُ", tr: "ahkam (hukum-hukum)" },
          { ar: "الْمِيْمِ", tr: "mim" },
          { ar: "السَّاكِنَةِ؟", tr: "sakina (mim paeh)?" }
        ],
        answerArabic: "أَحْكَامُهَا ثَلَاثَةٌ: إِخْفَاءٌ شَفَوِيٌّ، وَإِدْغَامُ مِثْلَيْنِ صَغِيْرٌ، وَإِظْهَارٌ شَفَوِيٌّ.",
        answerWords: [
          { ar: "أَحْكَامُهَا", tr: "ahkamna (hukum-hukumna)" },
          { ar: "ثَلَاثَةٌ", tr: "tilu" },
          { ar: "إِخْفَاءٌ", tr: "ikhfa" },
          { ar: "شَفَوِيٌّ", tr: "syafawi (dina biwir)" },
          { ar: "وَإِدْغَامُ", tr: "idgom" },
          { ar: "مِثْلَيْنِ", tr: "mithlain (dua sarua)" },
          { ar: "صَغِيْرٌ", tr: "shaghir (anu leutik)" },
          { ar: "وَإِظْهَارٌ", tr: "idzhar" },
          { ar: "شَفَوِيٌّ", tr: "syafawi (dina biwir)" }
        ],
        answerExplanation: "Hukum mim paeh nalika mayunan huruf hijaiyah kabagi tilu (3) rupa:\n1. Ikhfa syafawi (disamarkeun dina biwir)\n2. Idgom mithlain shaghir (ngalebur sareng mim)\n3. Idzhar syafawi (dibaca jelas dina biwir)",
        transliteration: "Kam ahkaamul-miimis-saakinah?"
      },
      {
        id: "ch2_q2",
        questionArabic: "مَا هُوَ الْإِخْفَاءُ الشَّفَوِيُّ وَمَا حَرْفُهُ؟",
        questionLatin: "Naon ari ikhfa syafawi jeung naon hurufna?",
        questionWords: [
          { ar: "مَا هُوَ", tr: "naon ari" },
          { ar: "الْإِخْفَاءُ", tr: "ikhfa" },
          { ar: "الشَّفَوِيُّ", tr: "syafawi" },
          { ar: "وَمَا", tr: "jeung naon" },
          { ar: "حَرْفُهُ؟", tr: "hurufna?" }
        ],
        answerArabic: "هُوَ أَنْ تَنْطِقَ بِالْمِيْمِ مُخْفَاةً مَعَ الْغُنَّةِ عِنْدَ الْبَاءِ، وَحَرْفُهُ الْبَاءُ فَقَطْ.",
        answerWords: [
          { ar: "هُوَ", tr: "ari ikhfa syafawi nyaeta" },
          { ar: "أَنْ تَنْطِقَ", tr: "ngucapkeun" },
          { ar: "بِالْمِيْمِ", tr: "kana mim" },
          { ar: "مُخْفَاةً", tr: "sacara samar" },
          { ar: "مَعَ", tr: "sarta" },
          { ar: "الْغُنَّةِ", tr: "make gunnah" },
          { ar: "عِنْدَ", tr: "nalika mayunan" },
          { ar: "الْبَاءِ", tr: "ba (ب)" },
          { ar: "وَحَرْفُهُ", tr: "jeung hurufna" },
          { ar: "الْبَاءُ", tr: "ba (ب)" },
          { ar: "فَقَطْ", tr: "wungkul hiji" }
        ],
        answerExplanation: "Ikhfa syafawi nyaeta ngucapkeun mim paeh sacara samar dina biwir sarta make gunnah nalika mayunan huruf Ba (ب).\n\nHurufna wungkul hiji nyaeta Ba (ب). Contona: تَرْمِيْهِمْ بِحِجَارَةٍ",
        transliteration: "Ma huwal-ikhfaausy-syafawiyyu wa ma harfuh?"
      },
      {
        id: "ch2_q3",
        questionArabic: "مَا هُوَ إِدْغَامُ الْمِثْلَيْنِ الصَّغِيْرِ؟",
        questionLatin: "Naon ari idgom mithlain shaghir (idgom mimi)?",
        questionWords: [
          { ar: "مَا هُوَ", tr: "naon ari" },
          { ar: "إِدْغَامُ", tr: "idgom" },
          { ar: "الْمِثْلَيْنِ", tr: "mithlain (dua sarua)" },
          { ar: "الصَّغِيْرِ؟", tr: "shaghir (anu leutik)?" }
        ],
        answerArabic: "هُوَ أَنْ تَقَعَ الْمِيْمُ السَّاكِنَةُ قَبْلَ مِيْمٍ مُتَحَرِّكَةٍ فَتُدْغَمُ فِيْهَا مَعَ الْغُنَّةِ.",
        answerWords: [
          { ar: "هُوَ", tr: "ari idgom mimi nyaeta" },
          { ar: "أَنْ تَقَعَ", tr: "yen aya" },
          { ar: "الْمِيْمُ", tr: "mim" },
          { ar: "السَّاكِنَةُ", tr: "anu paeh" },
          { ar: "قَبْلَ", tr: "saméméh" },
          { ar: "مِيْمٍ", tr: "mim" },
          { ar: "مُتَحَرِّكَةٍ", tr: "anu hirup" },
          { ar: "فَتُدْغَمُ", tr: "laju diidgomkeun" },
          { ar: "فِيْهَا", tr: "kana eta mim" },
          { ar: "مَعَ", tr: "sarta" },
          { ar: "الْغُنَّةِ", tr: "make gunnah" }
        ],
        answerExplanation: "Idgom mithlain shaghir nyaeta ngaleburkeun mim paeh kana mim hirup saenggeusna sahingga janten mim ditasdidan sarta make gunnah.\n\nContona: مِمَّنْ — mim paeh diidgomkeun kana mim hirup.",
        transliteration: "Ma huwa idghaamul-mithlainis-shaghiir?"
      }
    ]
  },
  {
    id: 3,
    number: "Pasal Katilu",
    titleLatin: "Idgom Mutamatsilain, Mutajanisain, & Mutaqaribain",
    titleArabic: "الْإِدْغَامُ الْمُتَمَاثِلَيْنِ وَالْمُتَجَانِسَيْنِ وَالْمُتَقَارِبَيْنِ",
    subtitle: "Idgom Dua Huruf",
    progressPercent: 20,
    questions: [
      {
        id: "ch3_q1",
        questionArabic: "مَا هُوَ الْإِدْغَامُ الْمُتَمَاثِلَيْنِ؟",
        questionLatin: "Naon ari idgom mutamatsilain?",
        questionWords: [
          { ar: "مَا هُوَ", tr: "naon ari" },
          { ar: "الْإِدْغَامُ", tr: "idgom" },
          { ar: "الْمُتَمَاثِلَيْنِ؟", tr: "mutamatsilain?" }
        ],
        answerArabic: "هُوَ أَنْ يَتَّفِقَ الْحَرْفَانِ صِفَةً وَمَخْرَجًا، كَالْبَاءِ فِي الْبَاءِ وَالتَّاءِ فِي التَّاءِ.",
        answerWords: [
          { ar: "هُوَ", tr: "ari mutamatsilain nyaeta" },
          { ar: "أَنْ يَتَّفِقَ", tr: "yen akur" },
          { ar: "الْحَرْفَانِ", tr: "dua huruf" },
          { ar: "صِفَةً", tr: "dina sifatna" },
          { ar: "وَمَخْرَجًا", tr: "jeung makhrojna" },
          { ar: "كَالْبَاءِ", tr: "saperti ba" },
          { ar: "فِي", tr: "mayunan" },
          { ar: "الْبَاءِ", tr: "ba" },
          { ar: "وَالتَّاءِ", tr: "jeung ta" },
          { ar: "فِي", tr: "mayunan" },
          { ar: "التَّاءِ", tr: "ta" }
        ],
        answerExplanation: "Idgom mutamatsilain kajantenan nalika mayunan dua huruf anu sami makhroj sareng sifatna, huruf kahiji paeh (sukun) sareng huruf kadua hirup.\n\nContona: بَ بْ — ba paeh mayunan ba hirup.",
        transliteration: "Ma huwal-idghaamul-mutamatsilain?"
      },
      {
        id: "ch3_q2",
        questionArabic: "مَا هُوَ الْإِدْغَامُ الْمُتَجَانِسَيْنِ؟",
        questionLatin: "Naon ari idgom mutajanisain?",
        questionWords: [
          { ar: "مَا هُوَ", tr: "naon ari" },
          { ar: "الْإِدْغَامُ", tr: "idgom" },
          { ar: "الْمُتَجَانِسَيْنِ؟", tr: "mutajanisain?" }
        ],
        answerArabic: "هُوَ أَنْ يَتَّفِقَ الْحَرْفَانِ مَخْرَجًا وَيَخْتَلِفَا صِفَةً، كَالدَّالِ فِي التَّاءِ.",
        answerWords: [
          { ar: "هُوَ", tr: "ari mutajanisain nyaeta" },
          { ar: "أَنْ يَتَّفِقَ", tr: "yen akur" },
          { ar: "الْحَرْفَانِ", tr: "dua huruf" },
          { ar: "مَخْرَجًا", tr: "dina makhrojna" },
          { ar: "وَيَخْتَلِفَا", tr: "tapi béda" },
          { ar: "صِفَةً", tr: "dina sifatna" },
          { ar: "كَالدَّالِ", tr: "saperti dal" },
          { ar: "فِي", tr: "mayunan" },
          { ar: "التَّاءِ", tr: "ta" }
        ],
        answerExplanation: "Idgom mutajanisain nyaeta ngasupkeun huruf anu sami makhrojna tapi béda sifatna, sapertos Dal (د) paeh mayunan Ta (ت).\n\nContona: أَدْتُمْ — dal paeh diidgomkeun kana ta.",
        transliteration: "Ma huwal-idghaamul-mutajanisain?"
      }
    ]
  },
  {
    id: 4,
    number: "Pasal Kaopat",
    titleLatin: "Hukum Ghunnah (Tasydid Mim & Nun)",
    titleArabic: "حُكْمُ الْغُنَّةِ فِي النُّوْنِ وَالْمِيْمِ الْمُشَدَّدَتَيْنِ",
    subtitle: "Mim jeung Nun Tasydid",
    progressPercent: 0,
    questions: [
      {
        id: "ch4_q1",
        questionArabic: "مَا هُوَ حُكْمُ النُّوْنِ وَالْمِيْمِ الْمُشَدَّدَتَيْنِ؟",
        questionLatin: "Naon ari hukum nun jeung mim anu ditasdidan?",
        questionWords: [
          { ar: "مَا هُوَ", tr: "naon ari" },
          { ar: "حُكْمُ", tr: "hukum" },
          { ar: "النُّوْنِ", tr: "nun" },
          { ar: "وَالْمِيْمِ", tr: "jeung mim" },
          { ar: "الْمُشَدَّدَتَيْنِ؟", tr: "anu ditasdidan?" }
        ],
        answerArabic: "وُجُوْبُ الْغُنَّةِ الظَّاهِرَةِ فِيْهِمَا، وَتُسَمَّى كُلٌّ مِنْهُمَا حَرْفَ غُنَّةٍ مُشَدَّدًا.",
        answerWords: [
          { ar: "وُجُوْبُ", tr: "wajib" },
          { ar: "الْغُنَّةِ", tr: "ngadengungkeun" },
          { ar: "الظَّاهِرَةِ", tr: "anu pertela" },
          { ar: "فِيْهِمَا", tr: "dina duanana" },
          { ar: "وَتُسَمَّى", tr: "jeung dingaranan" },
          { ar: "كُلٌّ", tr: "saban-saban" },
          { ar: "مِنْهُمَا", tr: "hiji tina duanana" },
          { ar: "حَرْفَ", tr: "huruf" },
          { ar: "غُنَّةٍ", tr: "gunnah (dengung)" },
          { ar: "مُشَدَّدًا", tr: "anu ditasdidan" }
        ],
        answerExplanation: "Saban nun sareng mim anu ditasdidan (نّ sareng مّ) wajib dibaca make gunnah (dengung) anu pertela sapanjang 2 harakat.\n\nSaban-saban tina duanana dingaranan huruf gunnah anu ditasdidan.",
        transliteration: "Ma huwa hukmun-nuuni wal-miimil-musyaddadatain?"
      }
    ]
  }
];
