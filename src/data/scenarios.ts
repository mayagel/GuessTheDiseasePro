import type { Scenario } from '../types';

export const scenarios: Scenario[] = [
  {
    id: 'chest-pain-elderly',
    title: 'כאבים בחזה - אישה מבוגרת',
    dispatch: 'נקראת לבית של אישה בת 80, מתלוננת על כאבים בחזה.',
    sceneDescription:
      'אתה מגיע לדירה בקומה 3. הדלת נפתחת על ידי נכדה. בחדר הסלון יושבת אישה מבוגרת, נראית חיוורה ומזיעה. בחדר מסודר, ריח נקי. על השולחן תרופות: אספירין, תרופות ללחץ דם ולכולסטרול.',
    patientPresentation:
      'המטופלת מתלוננת על כאב לוחץ בחזה שהתחיל לפני כ-30 דקות, מקרין לזרוע שמאל. מרגישה גם קוצר נשימה קל וחולשה. אומרת שהכאב לא חולף במנוחה.',
    environmentClues: [
      'הדירה מסודרת ונקייה',
      'תרופות קבועות על השולחן',
      'אין ריחות חריגים',
      'המטופלת יושבת בכורסה, נראית לא נוחה',
    ],
    correctDiagnosis: {
      keywords: ['תעוקת חזה', 'תעוקה', 'acs', 'אוטם', 'לבבי', 'כלילי', 'אירוע לבבי', 'כאב לב'],
      label: 'תעוקת חזה לא יציבה / חשד לאירוע לבבי חריף (ACS)',
      isCorrect: true,
    },
    alternativeDiagnoses: [
      {
        keywords: ['אסטמה', 'copd', 'ריאות'],
        label: 'מצוקה נשימתית',
        isCorrect: false,
        feedback: 'יש קוצר נשימה, אך הכאב החזה המקרין וההזעה מצביעים על מקור לבבי.',
      },
      {
        keywords: ['היפרוונטילציה', 'חרדה', 'פאניקה'],
        label: 'היפרוונטילציה / חרדה',
        isCorrect: false,
        feedback: 'אישה מבוגרת עם גורמי סיכון לבביים וכאב חזה קלאסי – יש לתעדף מקור לבבי.',
      },
    ],
    correctTreatments: [
      {
        keywords: ['אספירין', 'אקמול', 'אספרין'],
        label: 'מתן אספירין (לאחר שלילת התוויות נגד)',
        isCorrect: true,
      },
      {
        keywords: ['חמצן', 'o2', 'אוקסיגן'],
        label: 'מתן חמצן',
        isCorrect: true,
      },
      {
        keywords: ['פינוי', 'אמבולנס', 'als', 'בית חולים', 'דחוף'],
        label: 'פינוי דחוף לבית חולים',
        isCorrect: true,
      },
      {
        keywords: ['מדדים', 'לחץ דם', 'דופק', 'סטורציה', 'abcde'],
        label: 'בדיקת מדדים ו-ABCDE',
        isCorrect: true,
      },
    ],
    incorrectTreatments: [
      {
        keywords: ['ניטרו', 'ניטרוגליצרין'],
        label: 'ניטרוגליצרין',
        isCorrect: false,
        feedback: 'חובש אינו מוסמך לתת ניטרו. יש לתת אספירין ולפנות.',
      },
      {
        keywords: ['אינסולין', 'גלוק'],
        label: 'אינסולין / גלוקוג\'ל',
        isCorrect: false,
        feedback: 'אין חשד להיפוגליקמיה. נתת טיפול לסכרת במקום לטפל בחשד לאירוע לבבי.',
      },
    ],
    evacuation: 'פינוי דחוף לבית חולים עם ניטור מדדים. לשקול ALS.',
    generalQuestions: [
      {
        id: 'gen-scene',
        text: 'התרשמות מהסביבה',
        keywords: ['סביבה', 'זירה', 'בית', 'דירה', 'ריח', 'ריחות', 'מסוכן', 'בטוח'],
        category: 'general',
        answer: 'הדירה מסודרת ונקייה. אין ריחות חריגים או סכנות סביבתיות נראות לעין.',
      },
      {
        id: 'gen-meds',
        text: 'האם נוטלת תרופות?',
        keywords: ['תרופות', 'תרופה', 'כדורים', 'טיפול קבוע', 'אינסולין'],
        category: 'general',
        answer: 'כן – אספירין, תרופות ללחץ דם ולכולסטרול. אין אינסולין.',
      },
      {
        id: 'gen-history',
        text: 'רקע רפואי / מחלות רקע',
        keywords: ['רקע', 'מחלות', 'היסטוריה', 'עבר רפואי', 'סכרת', 'לחץ דם', 'לב'],
        category: 'general',
        answer: 'יתר לחץ דם, כולסטרול גבוה, עישון בעבר. אין סכרת.',
      },
      {
        id: 'gen-allergies',
        text: 'אלרגיות',
        keywords: ['אלרגיה', 'אלרגיות', 'רגישות'],
        category: 'general',
        answer: 'אין אלרגיות ידועות לתרופות.',
      },
      {
        id: 'gen-onset',
        text: 'מתי התחיל הכאב?',
        keywords: ['מתי', 'התחיל', 'זמן', 'משך', 'כמה זמן'],
        category: 'general',
        answer: 'לפני כ-30 דקות, התחיל פתאום במנוחה.',
      },
    ],
    abcdeQuestions: {
      A: [
        {
          id: 'a-airway',
          text: 'בדיקת נתיב אוויר (A)',
          keywords: ['נתיב אוויר', 'airway', 'גרון', 'חסימה', 'שאיבה', 'a -', 'a-'],
          category: 'A',
          answer: 'נתיב האוויר פתוח. המטופלת מדברת במשפטים מלאים.',
        },
      ],
      B: [
        {
          id: 'b-breathing',
          text: 'הערכת נשימה (B) - עס"ק, סטורציה',
          keywords: ['נשימה', 'עסק', 'סטורציה', 'spo2', 'קצב נשימה', 'כחלון', 'b -', 'b-'],
          category: 'B',
          answer: 'קצב נשימה 22 בדקה, מעט מוגבר. סטורציה 94%. אין כחלון. קולות נשימה תקינים.',
        },
      ],
      C: [
        {
          id: 'c-circulation',
          text: 'הערכת מחזור דם (C) - דופק, ל"ד, צט"ל',
          keywords: ['דופק', 'לחץ דם', 'לד', 'מחזור', 'צבע', 'הזעה', 'c -', 'c-'],
          category: 'C',
          answer: 'דופק 98, סדיר, חזק. לחץ דם 150/90. עור חיוור, קר ולח (הזעה קרה). מילוי קפילרי תקין.',
        },
      ],
      D: [
        {
          id: 'd-disability',
          text: 'הערכת הכרה ונוירו (D)',
          keywords: ['הכרה', 'avpu', 'גלאסגו', 'סוכר', 'גלוקוז', 'd -', 'd-'],
          category: 'D',
          answer: 'המטופלת בהכרה מלאה (A), מגיבה ומתמצאת. סוכר בדם 110 mg/dl.',
        },
      ],
      E: [
        {
          id: 'e-exposure',
          text: 'הפשטה וחשיפה (E)',
          keywords: ['הפשטה', 'חשיפה', 'בגדים', 'צניעות', 'e -', 'e-'],
          category: 'E',
          answer: 'המטופלת לבושה. אין צורך בהפשטה מלאה – ניתן לבדוק דופק וצבע עור בידיים.',
        },
      ],
    },
    diseaseQuestions: [
      {
        id: 'dis-pain-char',
        text: 'אופי הכאב בחזה',
        keywords: ['כאב', 'חזה', 'לוחץ', 'מקרין', 'קוצר נשימה'],
        category: 'disease',
        answer: 'כאב לוחץ, מקרין לזרוע שמאל. מלווה בקוצר נשימה וחולשה.',
      },
      {
        id: 'dis-effort',
        text: 'האם הכאב קשור למאמץ?',
        keywords: ['מאמץ', 'מנוחה', 'פעילות', 'עלייה במדרגות'],
        category: 'disease',
        answer: 'התחיל במנוחה – לא קשור למאמץ. לא חולף במנוחה.',
      },
      {
        id: 'dis-smoke',
        text: 'עישון',
        keywords: ['מעשנת', 'מעשן', 'מעשנים', 'עישון', 'סיגריות', 'סיגריה', 'טבק'],
        category: 'disease',
        answer: 'עישנה בעבר, הפסיקה לפני 10 שנים.',
      },
      {
        id: 'dis-nausea',
        text: 'בחילות / הקאות',
        keywords: ['בחילה', 'הקאה', 'הקאות'],
        category: 'disease',
        answer: 'מרגישה קצת בחילה, לא הקיאה.',
      },
    ],
    timeLimitMinutes: 15,
    passThreshold: 70,
  },
  {
    id: 'hypoglycemia',
    title: 'היפוגליקמיה - חולה סכרת',
    dispatch: 'נקראת לבית פרטי – גבר בן 55 נמצא מבולבל על הרצפה.',
    sceneDescription:
      'דלת הדירה פתוחה. בחדר הסלון גבר בן 55 שוכב על הרצפה, מבולבל. על השולחן מזרק אינסולין, משאבת אינסולין על הזרוע, ומד סוכר.',
    patientPresentation:
      'המטופל מבולבל, מדבר לא ברור, זיעה קרה. אומר שהוא "רעב מאוד". נראה חיוור.',
    environmentClues: [
      'מזרק אינסולין ומשאבת אינסולין על השולחן',
      'מד סוכר נמצא ליד',
      'אין ריחות חריגים',
      'המטופל שכב על הרצפה',
    ],
    correctDiagnosis: {
      keywords: ['היפוגליקמיה', 'היפו', 'סוכר נמוך', 'גלוקוז נמוך'],
      label: 'היפוגליקמיה',
      isCorrect: true,
    },
    alternativeDiagnoses: [
      {
        keywords: ['היפרגליקמיה', 'סוכר גבוה', 'קטואצידוזיס'],
        label: 'היפרגליקמיה',
        isCorrect: false,
        feedback: 'בהיפרגליקמיה העור יבש והמטופל צמא. כאן: זיעה קרה, רעב, בלבול – סימני היפו.',
      },
      {
        keywords: ['שבץ', 'cva', 'stroke'],
        label: 'שבץ מוחי',
        isCorrect: false,
        feedback: 'יש בלבול, אך ההקשר של סכרת, אינסולין ורעב מצביעים על היפוגליקמיה.',
      },
    ],
    correctTreatments: [
      {
        keywords: ['גלוקוג\'ל', 'גלוק', 'סוכר', 'גלוקוז', 'משקה מתוק'],
        label: 'מתן גלוקוג\'ל (אם בהכרה)',
        isCorrect: true,
      },
      {
        keywords: ['ניתוק', 'משאבה', 'אינסולין', 'הפסק'],
        label: 'ניתוק משאבת אינסולין',
        isCorrect: true,
      },
      {
        keywords: ['תנוחת חש"י', 'חשי', 'recovery'],
        label: 'תנוחת חש"י',
        isCorrect: true,
      },
      {
        keywords: ['פינוי', 'אמבולנס', 'als', 'בית חולים'],
        label: 'פינוי לבית חולים',
        isCorrect: true,
      },
    ],
    incorrectTreatments: [
      {
        keywords: ['אינסולין', 'הזרקת אינסולין'],
        label: 'מתן אינסולין',
        isCorrect: false,
        feedback: 'נתת אינסולין – זה מטפל בהיפרגליקמיה, לא בהיפוגליקמיה! היית צריך לזהות היפו לפי: בלבול, רעב, זיעה קרה, מזרק אינסולין בסביבה. היה עליך לתת גלוקוג\'ל (אם בהכרה), לנתק משאבה ולפנות.',
      },
      {
        keywords: ['אספירין'],
        label: 'אספירין',
        isCorrect: false,
        feedback: 'אין חשד לאירוע לבבי. הטיפול הנכון הוא גלוקוג\'ל ופינוי.',
      },
    ],
    evacuation: 'פינוי לבית חולים. לשקול ALS אם אין שיפור או יש פרכוסים.',
    generalQuestions: [
      {
        id: 'gen-scene-hypo',
        text: 'התרשמות מהסביבה',
        keywords: ['סביבה', 'זירה', 'ריח', 'מסוכן'],
        category: 'general',
        answer: 'דירה רגילה. על השולחן מזרק אינסולין, משאבת אינסולין ומד סוכר.',
      },
      {
        id: 'gen-witness',
        text: 'מה קרה לפני? (שאלת נוכחים)',
        keywords: ['מה קרה', 'לפני', 'נוכחים', 'משפחה', 'עדים'],
        category: 'general',
        answer: 'האישה אומרת שהוא חזר מהליכה, אכל מעט, והזריק אינסולין כרגיל. אחר כך נראה מבולבל ונפל.',
      },
      {
        id: 'gen-diabetes',
        text: 'האם חולה סכרת?',
        keywords: ['סכרת', 'סוכרת', 'דיאבט', 'אינסולין'],
        category: 'general',
        answer: 'כן, סכרת סוג 1. מטופל באינסולין במשאבה.',
      },
    ],
    abcdeQuestions: {
      A: [
        {
          id: 'a-hypo',
          text: 'בדיקת נתיב אוויר (A)',
          keywords: ['נתיב אוויר', 'airway', 'a -'],
          category: 'A',
          answer: 'נתיב האוויר פתוח. המטופל מדבר (בלבול).',
        },
      ],
      B: [
        {
          id: 'b-hypo',
          text: 'הערכת נשימה (B)',
          keywords: ['נשימה', 'סטורציה', 'b -'],
          category: 'B',
          answer: 'נשימה 18 בדקה, סדירה. סטורציה 97%.',
        },
      ],
      C: [
        {
          id: 'c-hypo',
          text: 'הערכת מחזור דם (C)',
          keywords: ['דופק', 'לחץ דם', 'c -'],
          category: 'C',
          answer: 'דופק 110, סדיר. לחץ דם 140/85. עור חיוור, קר ולח.',
        },
      ],
      D: [
        {
          id: 'd-hypo',
          text: 'הערכת הכרה וסוכר (D)',
          keywords: ['הכרה', 'סוכר', 'גלוקוז', 'מדידה', 'd -'],
          category: 'D',
          answer: 'מבולבל, מגיב V. סוכר בדם: 48 mg/dl (היפוגליקמיה!).',
        },
      ],
      E: [
        {
          id: 'e-hypo',
          text: 'הפשטה (E)',
          keywords: ['הפשטה', 'e -'],
          category: 'E',
          answer: 'מטופל לבוש. ניתן לראות משאבת אינסולין על הזרוע.',
        },
      ],
    },
    diseaseQuestions: [
      {
        id: 'dis-insulin',
        text: 'מתי הזריק אינסולין?',
        keywords: ['אינסולין', 'הזרקה', 'מנה', 'מתי'],
        category: 'disease',
        answer: 'לפני כשעה, מנה רגילה.',
      },
      {
        id: 'dis-food',
        text: 'האם אכל?',
        keywords: ['אכל', 'ארוחה', 'אוכל', 'רעב'],
        category: 'disease',
        answer: 'אכל מעט בלבד אחרי ההליכה – פחות מהרגיל.',
      },
      {
        id: 'dis-activity',
        text: 'פעילות גופנית',
        keywords: ['ספורט', 'הליכה', 'פעילות', 'מאמץ'],
        category: 'disease',
        answer: 'הלך 5 ק"מ לפני שעה – יותר מהרגיל.',
      },
    ],
    timeLimitMinutes: 12,
    passThreshold: 70,
  },
  {
    id: 'anaphylaxis',
    title: 'אנאפילקסיס - תגובה אלרגית',
    dispatch: 'נקראת למסעדה – אישה בת 28 עם קושי בנשימה אחרי ארוחה.',
    sceneDescription:
      'מסעדה עמוסה. אישה צעירה יושבת על כיסא, נראית מפוחדת. על השולחן שרידי ארוחה. ידידה לידה מספרת שהיא אכלה מנת חדשה.',
    patientPresentation:
      'המטופלת מתלוננת על גירוד בגוף, נפיחות בשפתיים, קושי בנשימה וסחרחורת. נראית אדומה בפנים.',
    environmentClues: [
      'מסעדה – ארוחה חדשה',
      'אין ריחות חריגים חוץ ממזון',
      'המטופלת מפוחדת',
      'תיק עם מזרק אפיפן',
    ],
    correctDiagnosis: {
      keywords: ['אנאפילקסיס', 'אלרגיה', 'תגובה אלרגית', 'ana'],
      label: 'אנאפילקסיס',
      isCorrect: true,
    },
    alternativeDiagnoses: [
      {
        keywords: ['אסטמה'],
        label: 'התקף אסטמה',
        isCorrect: false,
        feedback: 'יש קוצר נשימה, אך הנפיחות, הגירוד והאדמומיות אחרי מזון מצביעים על אנאפילקסיס.',
      },
    ],
    correctTreatments: [
      {
        keywords: ['אפיפן', 'אפינפרין', 'אדרנלין', 'מזרק'],
        label: 'מתן אפיפן בירך',
        isCorrect: true,
      },
      {
        keywords: ['חמצן'],
        label: 'מתן חמצן',
        isCorrect: true,
      },
      {
        keywords: ['השכבה', 'רגליים', 'הרמה'],
        label: 'השכבה והרמת רגליים',
        isCorrect: true,
      },
      {
        keywords: ['פינוי', 'דחוף', 'als'],
        label: 'פינוי דחוף + ALS',
        isCorrect: true,
      },
    ],
    incorrectTreatments: [
      {
        keywords: ['אספירין'],
        label: 'אספירין',
        isCorrect: false,
        feedback: 'אספירין לא מטפל באנאפילקסיס. הטיפול הוא אפיפן, חמצן, השכבה ופינוי דחוף.',
      },
      {
        keywords: ['אינסולין', 'גלוק'],
        label: 'אינסולין / גלוקוג\'ל',
        isCorrect: false,
        feedback: 'אין קשר לסכרת. זו תגובה אלרגית – יש לתת אפיפן.',
      },
    ],
    evacuation: 'פינוי דחוף עם ALS. ניטור לאחר אפיפן – מנה נוספת אם אין שיפור.',
    generalQuestions: [
      {
        id: 'gen-allergy-hist',
        text: 'היסטוריית אלרגיות',
        keywords: ['אלרגיה', 'אלרגיות', 'בעבר', 'רגישות'],
        category: 'general',
        answer: 'אלרגיה לאגוזים ולשרימפס. יש לה אפיפן אישי.',
      },
      {
        id: 'gen-exposure',
        text: 'חשיפה לאלרגן',
        keywords: ['אכל', 'אכלה', 'חשיפה', 'מזון', 'ארוחה'],
        category: 'general',
        answer: 'אכלה מנה חדשה לפני 15 דקות. ייתכן שיש בה שרימפס.',
      },
      {
        id: 'gen-epipen',
        text: 'האם יש אפיפן?',
        keywords: ['אפיפן', 'מזרק', 'אפינפרין'],
        category: 'general',
        answer: 'כן, יש לה מזרק אפיפן בתיק.',
      },
    ],
    abcdeQuestions: {
      A: [
        {
          id: 'a-ana',
          text: 'נתיב אוויר (A)',
          keywords: ['נתיב אוויר', 'a -', 'נפיחות'],
          category: 'A',
          answer: 'נפיחות בשפתיים ולשון. נשימה מציקה אך נתיב פתוח כרגע.',
        },
      ],
      B: [
        {
          id: 'b-ana',
          text: 'נשימה (B)',
          keywords: ['נשימה', 'סטורציה', 'b -', 'צפצופים'],
          category: 'B',
          answer: 'קוצר נשימה, צפצופים. סטורציה 91%. קצב 26 בדקה.',
        },
      ],
      C: [
        {
          id: 'c-ana',
          text: 'מחזור דם (C)',
          keywords: ['דופק', 'לחץ דם', 'c -'],
          category: 'C',
          answer: 'דופק 120. לחץ דם 85/50 (נמוך!). עור אדום, חם.',
        },
      ],
      D: [
        {
          id: 'd-ana',
          text: 'הכרה (D)',
          keywords: ['הכרה', 'd -'],
          category: 'D',
          answer: 'בהכרה, חרדה, מגיבה. סוכר תקין.',
        },
      ],
      E: [
        {
          id: 'e-ana',
          text: 'הפשטה (E)',
          keywords: ['הפשטה', 'e -', 'פריחה'],
          category: 'E',
          answer: 'פריחה אדומה על הגזע והזרועות. נפיחות בפנים.',
        },
      ],
    },
    diseaseQuestions: [
      {
        id: 'dis-symptoms',
        text: 'תסמינים עיקריים',
        keywords: ['גירוד', 'נפיחות', 'נשימה', 'סחרחורת'],
        category: 'disease',
        answer: 'גירוד, נפיחות שפתיים, קוצר נשימה, סחרחורת, פריחה.',
      },
      {
        id: 'dis-timing',
        text: 'זמן הופעת התסמינים',
        keywords: ['מתי', 'זמן', 'התחיל'],
        category: 'disease',
        answer: 'התחיל לפני 10-15 דקות אחרי הארוחה.',
      },
      {
        id: 'dis-asthma',
        text: 'מחלות רקע נשימתיות',
        keywords: ['אסטמה', 'ריאות', 'נשימתי'],
        category: 'disease',
        answer: 'אין אסטמה. אין מחלות רקע נשימתיות.',
      },
    ],
    timeLimitMinutes: 10,
    passThreshold: 70,
  },
  {
    id: 'stroke',
    title: 'שבץ מוחי (CVA)',
    dispatch: 'נקראת לבית – גבר בן 72 עם חולשה בצד ימין.',
    sceneDescription:
      'דירה שקטה. אשתו פותחת את הדלת בבהלה. הגבר יושב על הספה, נראה מבולבל.',
    patientPresentation:
      'המטופל מדבר לא ברור, צד ימין של הפנים נראה צנוח. חולשה ביד ימין.',
    environmentClues: [
      'אשתו נוכחת ומבוהלת',
      'המטופל יושב על הספה',
      'תרופות ללחץ דם על השולחן',
      'אין סימני טראומה',
    ],
    correctDiagnosis: {
      keywords: ['שבץ', 'cva', 'stroke', 'אירוע מוחי', 'tia'],
      label: 'שבץ מוחי (CVA) / אירוע מוחי חריף',
      isCorrect: true,
    },
    alternativeDiagnoses: [
      {
        keywords: ['היפוגליקמיה', 'היפו'],
        label: 'היפוגליקמיה',
        isCorrect: false,
        feedback: 'יש לשלול היפו (סוכר), אך צניחת פנים וחולשה בצד אחד הם FAST קלאסי לשבץ.',
      },
    ],
    correctTreatments: [
      {
        keywords: ['פינוי', 'דחוף', 'בית חולים', 'als'],
        label: 'פינוי דחוף לבית חולים ייעודי',
        isCorrect: true,
      },
      {
        keywords: ['fast', 'זמן'],
        label: 'תיעוד זמן הופעה (Time ב-FAST)',
        isCorrect: true,
      },
      {
        keywords: ['מדדים', 'abcde', 'סוכר'],
        label: 'ABCDE + מדידת סוכר (לשלול היפו)',
        isCorrect: true,
      },
      {
        keywords: ['חמצן'],
        label: 'חמצן לפי צורך',
        isCorrect: true,
      },
    ],
    incorrectTreatments: [
      {
        keywords: ['אספירין'],
        label: 'אספירין',
        isCorrect: false,
        feedback: 'בשבץ לא מאושר לתת אספירין בשטח ללא הנחיה רפואית. יש לפנות דחוף.',
      },
    ],
    evacuation: 'פינוי דחוף לבית חולים עם מכון שבץ. דיווח על זמן הופעת הסימנים.',
    generalQuestions: [
      {
        id: 'gen-stroke-time',
        text: 'מתי התחילו הסימנים?',
        keywords: ['מתי', 'זמן', 'התחיל', 'משך'],
        category: 'general',
        answer: 'לפני כ-45 דקות, התחיל פתאום.',
      },
      {
        id: 'gen-stroke-hist',
        text: 'רקע רפואי',
        keywords: ['רקע', 'לחץ דם', 'סכרת', 'עישון'],
        category: 'general',
        answer: 'יתר לחץ דם, עישון, גורמי סיכון לשבץ.',
      },
    ],
    abcdeQuestions: {
      A: [
        {
          id: 'a-stroke',
          text: 'נתיב אוויר (A)',
          keywords: ['נתיב אוויר', 'a -'],
          category: 'A',
          answer: 'פתוח. דיבור מבולבל אך נושם.',
        },
      ],
      B: [
        {
          id: 'b-stroke',
          text: 'נשימה (B)',
          keywords: ['נשימה', 'b -'],
          category: 'B',
          answer: 'סטורציה 96%, נשימה סדירה.',
        },
      ],
      C: [
        {
          id: 'c-stroke',
          text: 'מחזור דם (C)',
          keywords: ['דופק', 'לחץ דם', 'c -'],
          category: 'C',
          answer: 'דופק 88, לחץ דם 170/100.',
        },
      ],
      D: [
        {
          id: 'd-stroke',
          text: 'הכרה ו-FAST (D)',
          keywords: ['הכרה', 'fast', 'פנים', 'ידיים', 'דיבור', 'd -'],
          category: 'D',
          answer: 'FAST חיובי: Face – צניחת פנים מימין, Arms – חולשה ביד ימין, Speech – דיבור לא ברור. בהכרה מבולבלת.',
        },
      ],
      E: [
        {
          id: 'e-stroke',
          text: 'הפשטה (E)',
          keywords: ['הפשטה', 'e -'],
          category: 'E',
          answer: 'אין צורך בהפשטה. המטופל לבוש.',
        },
      ],
    },
    diseaseQuestions: [
      {
        id: 'dis-fast',
        text: 'בדיקת FAST',
        keywords: ['fast', 'פאסט', 'פנים', 'יד', 'ידיים', 'דיבור', 'חולשה', 'face', 'arms', 'speech', 'time', 'צניחת פנים', 'זמן הופעה'],
        category: 'disease',
        answer: 'צניחת פנים מימין, חולשה ביד ימין, דיבור מבולבל – FAST חיובי.',
      },
      {
        id: 'dis-headache',
        text: 'כאב ראש',
        keywords: ['כאב ראש', 'ראש'],
        category: 'disease',
        answer: 'מתלונן על כאב ראש קל.',
      },
    ],
    timeLimitMinutes: 12,
    passThreshold: 70,
  },
  {
    id: 'co-poisoning',
    title: 'הרעלת פחמן חד-חמצני (CO)',
    dispatch: 'נקראת לבית – משפחה עם כאבי ראש וסחרחורות.',
    sceneDescription:
      'בית פרטי. כולם מתלוננים על כאבי ראש. מכשיר חימום ישן פועל בחדר הסגור. החלון סגור.',
    patientPresentation:
      'אישה בת 45 ושני ילדים. כולם עם כאבי ראש, סחרחורות, בחילה. נראים ורדרדים אך "בריאים".',
    environmentClues: [
      'מכשיר חימום ישן פועל',
      'חלון סגור',
      'ריח שרוף קל מהמכשיר',
      'מספר נפגעים',
    ],
    correctDiagnosis: {
      keywords: ['co', 'פחמן', 'חד חמצני', 'הרעלה', 'monoxide'],
      label: 'הרעלת פחמן חד-חמצני (CO)',
      isCorrect: true,
    },
    alternativeDiagnoses: [
      {
        keywords: ['אנפלואנזה', 'שפעת', 'virus'],
        label: 'מחלה ויראלית',
        isCorrect: false,
        feedback: 'מספר נפגעים + מכשיר חימום + חלון סגור = חשד להרעלת CO.',
      },
    ],
    correctTreatments: [
      {
        keywords: ['אוורור', 'חשיפה', 'רענון', 'הוצאה', 'משטח'],
        label: 'הוצאה לאוויר צח',
        isCorrect: true,
      },
      {
        keywords: ['חמצן', 'מסכה', '100'],
        label: 'חמצן 100% (מסיכה, לא נזל)',
        isCorrect: true,
      },
      {
        keywords: ['כיבוי', 'מכשיר', 'חשמל'],
        label: 'ניתוק מקור ההרעלה',
        isCorrect: true,
      },
      {
        keywords: ['פינוי', 'בית חולים'],
        label: 'פינוי לבית חולים',
        isCorrect: true,
      },
    ],
    incorrectTreatments: [
      {
        keywords: ['אספירין'],
        label: 'אספירין',
        isCorrect: false,
        feedback: 'אין חשד לאירוע לבבי. הטיפול: הוצאה לאוויר צח, חמצן 100%, ניתוק מקור.',
      },
    ],
    evacuation: 'פינוי כל הנפגעים. חמצן 100% בדרך. דיווח לכיבוי על מקור CO.',
    generalQuestions: [
      {
        id: 'gen-co-scene',
        text: 'בדיקת הסביבה',
        keywords: ['סביבה', 'מכשיר', 'חימום', 'חלון', 'ריח'],
        category: 'general',
        answer: 'מכשיר חימום ישן פועל, חלון סגור, ריח שרוף קל.',
      },
      {
        id: 'gen-co-duration',
        text: 'כמה זמן בחדר?',
        keywords: ['זמן', 'כמה', 'משך', 'שעות'],
        category: 'general',
        answer: 'כ-3 שעות בחדר הסגור.',
      },
      {
        id: 'gen-co-others',
        text: 'עוד נפגעים?',
        keywords: ['משפחה', 'ילדים', 'נפגעים', 'אחרים'],
        category: 'general',
        answer: 'אישה ו-2 ילדים – כולם עם תסמינים דומים.',
      },
    ],
    abcdeQuestions: {
      A: [
        {
          id: 'a-co',
          text: 'נתיב אוויר (A)',
          keywords: ['נתיב אוויר', 'a -'],
          category: 'A',
          answer: 'פתוח בכל הנפגעים.',
        },
      ],
      B: [
        {
          id: 'b-co',
          text: 'נשימה (B)',
          keywords: ['נשימה', 'סטורציה', 'b -'],
          category: 'B',
          answer: 'סטורציה עלולה להיות מטעה (תקינה!) – בהרעלת CO. נשימה תקינה.',
        },
      ],
      C: [
        {
          id: 'c-co',
          text: 'מחזור דם (C)',
          keywords: ['דופק', 'c -'],
          category: 'C',
          answer: 'דופק מעט מוגבר. לחץ דם תקין.',
        },
      ],
      D: [
        {
          id: 'd-co',
          text: 'הכרה (D)',
          keywords: ['הכרה', 'd -'],
          category: 'D',
          answer: 'בהכרה, בלבול קל, כאבי ראש.',
        },
      ],
      E: [
        {
          id: 'e-co',
          text: 'הפשטה (E)',
          keywords: ['הפשטה', 'e -', 'צבע'],
          category: 'E',
          answer: 'צבע ורדרד – סימן אופייני להרעלת CO.',
        },
      ],
    },
    diseaseQuestions: [
      {
        id: 'dis-co-symptoms',
        text: 'תסמינים',
        keywords: ['כאב ראש', 'סחרחורת', 'בחילה'],
        category: 'disease',
        answer: 'כאבי ראש, סחרחורות, בחילה – בכל המשפחה.',
      },
      {
        id: 'dis-co-source',
        text: 'מקור חשיפה',
        keywords: ['מכשיר', 'חימום', 'רכב', 'מונע'],
        category: 'disease',
        answer: 'מכשיר חימום ישן בחדר סגור.',
      },
    ],
    timeLimitMinutes: 12,
    passThreshold: 70,
  },
  {
    id: 'asthma',
    title: 'התקף אסטמה קשה',
    dispatch: 'נקראת לבית – נער בן 16 עם קוצר נשימה.',
    sceneDescription:
      'חדר שינה. נער יושב על מיטה, נשען קדימה. משאף אסטמה ריק לידו. מד סטורציה מראה 89%.',
    patientPresentation:
      'המטופל מתקשה לדבר במשפטים שלמים, צפצופים בנשימה, נראה מותש.',
    environmentClues: [
      'משאף אסטמה ריק',
      'מד סטורציה 89%',
      'המטופל בישיבה, נשען קדימה',
      'אין ריחות חריגים',
    ],
    correctDiagnosis: {
      keywords: ['אסטמה', 'asthma', 'קוצר נשימה', 'סטטוס אסטמטיקוס'],
      label: 'התקף אסטמה קשה / סטטוס אסטמטיקוס',
      isCorrect: true,
    },
    alternativeDiagnoses: [
      {
        keywords: ['אנאפילקסיס'],
        label: 'אנאפילקסיס',
        isCorrect: false,
        feedback: 'אין פריחה או נפיחות. יש היסטוריה של אסטמה ומשאף ריק.',
      },
    ],
    correctTreatments: [
      {
        keywords: ['חמצן'],
        label: 'מתן חמצן',
        isCorrect: true,
      },
      {
        keywords: ['משאף', 'סלמט', 'בронכודילטור', 'ventolin'],
        label: 'סיוע בנטילת משאף (של המטופל)',
        isCorrect: true,
      },
      {
        keywords: ['פינוי', 'דחוף', 'als'],
        label: 'פינוי דחוף + ALS',
        isCorrect: true,
      },
      {
        keywords: ['ישיבה', 'הדק', 'עזרה'],
        label: 'עזרה לתנוחה נוחה (ישיבה הדוקה)',
        isCorrect: true,
      },
    ],
    incorrectTreatments: [
      {
        keywords: ['אפיפן'],
        label: 'אפיפן',
        isCorrect: false,
        feedback: 'אין חשד לאנאפילקסיס. זה התקף אסטמה – חמצן, משאף, פינוי דחוף.',
      },
    ],
    evacuation: 'פינוי דחוף עם ALS – סטטוס אסטמטיקוס.',
    generalQuestions: [
      {
        id: 'gen-asthma-hist',
        text: 'היסטוריית אסטמה',
        keywords: ['אסטמה', 'רקע', 'מחלות', 'משאף'],
        category: 'general',
        answer: 'אסטמה מגיל 8. משתמש במשאף קבוע.',
      },
      {
        id: 'gen-asthma-trigger',
        text: 'מה הפעיל את ההתקף?',
        keywords: ['טריגר', 'סיבה', 'מאמץ', 'אלרגיה', 'קר'],
        category: 'general',
        answer: 'שיחק כדורגל באוויר הקר לפני שעה.',
      },
    ],
    abcdeQuestions: {
      A: [
        {
          id: 'a-asthma',
          text: 'נתיב אוויר (A)',
          keywords: ['נתיב אוויר', 'a -'],
          category: 'A',
          answer: 'פתוח. דיבור במשפטים קצרים בלבד.',
        },
      ],
      B: [
        {
          id: 'b-asthma',
          text: 'נשימה (B)',
          keywords: ['נשימה', 'סטורציה', 'צפצופים', 'b -'],
          category: 'B',
          answer: 'סטורציה 89%, קצב 30 בדקה, צפצופים bilaterally, הארכת נשיפה. מותש.',
        },
      ],
      C: [
        {
          id: 'c-asthma',
          text: 'מחזור דם (C)',
          keywords: ['דופק', 'c -'],
          category: 'C',
          answer: 'דופק 120, לחץ דם 130/80.',
        },
      ],
      D: [
        {
          id: 'd-asthma',
          text: 'הכרה (D)',
          keywords: ['הכרה', 'd -'],
          category: 'D',
          answer: 'בהכרה, חרד, מתקשה לדבר.',
        },
      ],
      E: [
        {
          id: 'e-asthma',
          text: 'הפשטה (E)',
          keywords: ['הפשטה', 'e -'],
          category: 'E',
          answer: 'אין צורך. המטופל בבגדי ספורט.',
        },
      ],
    },
    diseaseQuestions: [
      {
        id: 'dis-inhaler',
        text: 'שימוש במשאף',
        keywords: ['משאף', 'שאף', 'תרסיס', 'כמה פעמים'],
        category: 'disease',
        answer: 'השתמש 10 פעמים – המשאף נגמר. אין שיפור.',
      },
      {
        id: 'dis-effort-asthma',
        text: 'מאמץ נשימתי',
        keywords: ['מאמץ', 'מותש', 'דיבור'],
        category: 'disease',
        answer: 'מאמץ נשימתי גבוה, מדבר במילים בודדות.',
      },
    ],
    timeLimitMinutes: 10,
    passThreshold: 70,
  },
];

export function getScenarioById(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id);
}
