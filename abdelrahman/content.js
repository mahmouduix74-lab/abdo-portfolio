/*
 * كل محتوى الموقع المتغير هنا.
 * لإضافة فيديو: انسخ سطر، وغيّر id (الجزء اللي بعد v= في لينك يوتيوب)، وحط صورة
 * الغلاف في assets/covers باسم الـ id نفسه.webp
 */
window.CONTENT = {
  // ترتيب الكليبات في التايم لاين. seconds = طول الكليب على الشاشة.
  timeline: [
    { id: "nVSbhB9mR6c", seconds: 4 },
    { id: "037lza_9u7k", seconds: 2 },
    { id: "RTgnkee-d3U", seconds: 4 },
    { id: "oMChe1pI_VA", seconds: 2 },
    { id: "G0j8ztRTxdQ", seconds: 4 },
    { id: "KAI-azp9XtY", seconds: 2 },
    { id: "b0H9mR5T3lY", seconds: 2 },
    { id: "Wkvmh7QHsGs", seconds: 4 },
    { id: "_LamsT4asMA", seconds: 4 },
  ],

  tracks: { ad: "إعلان", reel: "ريلز", youtube: "يوتيوب", podcast: "بودكاست" },

  categories: {
    ads: "إعلاني",
    rest: "مطاعم",
    cafe: "كافيه",
    sport: "رياضة",
    estate: "عقارات",
    doc: "وثائقي",
    tech: "تقنية",
    other: "منوعات",
  },

  videos: [
    { id: "nVSbhB9mR6c", track: "ad", title: "Dubai with Cinematic Editing", note: "مونتاج إعلاني احترافي" },

    { id: "RTgnkee-d3U", track: "youtube", title: "لماذا عاد جينسن هوانج؟ أسرار إنفيديا المخفية", note: "مونتاج" },
    { id: "Wkvmh7QHsGs", track: "youtube", title: "الملياردير المحتال.. كيف خدع إيلون ماسك العالم؟", note: "مونتاج" },
    { id: "voXN3fWCQ8o", track: "youtube", title: "تجنيس اللاعبين في كأس العالم 2026", note: "تحليل" },
    { id: "_pcvqvpJU4g", track: "youtube", title: "أفضل موبايلات 2026", note: "تقنية" },
    { id: "G0j8ztRTxdQ", track: "youtube", title: "iPhone 17 Pro Max ضد S26 Ultra", note: "مقارنة" },
    { id: "I-20HZDdsRM", track: "youtube", title: "درس للشيخ أمجد سمير", note: "مونتاج" },

    { id: "_LamsT4asMA", track: "podcast", title: "الشيخ علاء جابر: استغلال وقتك", note: "بودكاست" },

    // أول 6 ريلز بيظهروا في الأول، والباقي مع "اعرض كل الريلز".
    { id: "037lza_9u7k", track: "reel", category: "rest", title: "مطعم بوتشرز", note: "مطعم" },
    { id: "oMChe1pI_VA", track: "reel", category: "estate", title: "مونتاج عقاري: أرض العقيق بالرياض", note: "3D Map وموشن جرافيك" },
    { id: "KAI-azp9XtY", track: "reel", category: "other", title: "أزمة إعلان بيبسي الشهير", note: "ستوري تيلينج وتسويق" },
    { id: "b0H9mR5T3lY", track: "reel", category: "sport", title: "Boxing", note: "رياضة وحماس" },
    { id: "QIBih8BbMNs", track: "reel", category: "other", title: "مذنب هالي في روما القديمة", note: "تلوين تاريخي وبصري" },
    { id: "ct_P3wsMxHQ", track: "reel", category: "other", title: "صناعة ريلز فيرال بأسلوب 2025", note: "قبل وبعد وموشن" },
    { id: "852qIwZ9-mk", track: "reel", category: "cafe", title: "Coffee", note: "كوفي" },
    { id: "tBplptdPtm0", track: "reel", category: "sport", title: "معايير الاحتراف في الرياضة السعودية", note: "مونتاج رياضي وديناميكي" },
    { id: "F_PsX-USjWc", track: "reel", category: "sport", title: "Alami GYM", note: "مونتاج جيم حماسي" },
    { id: "PQHfwmNhtN0", track: "reel", category: "other", title: "كيف خسرت ياهو صفقة جوجل؟", note: "قصة تسويقية ومونتاج" },
    { id: "8zLAMsY-WAY", track: "reel", category: "ads", title: "فيديو إعلاني لنيو ميديا", note: "فيديو إعلاني" },
    { id: "2ov20ZllZPg", track: "reel", category: "ads", title: "Commercial Ads", note: "إعلان" },
    { id: "xHQ_tvBpb8M", track: "reel", category: "ads", title: "كم إيجينسي بالعراق؟", note: "مونتاج على ساوند أوفر" },
    { id: "iQQ2u1qJ72c", track: "reel", category: "tech", title: "6 عيوب ظهرت في S26 Ultra بعد الاستخدام", note: "Shorts" },
    { id: "NfPiQN1w9yg", track: "reel", category: "doc", title: "إيلون ماسك بيبيع الهوا في أزايز.. قصة شقلباظ تكساس!", note: "Shorts" },
    { id: "0uTt9NOYsR0", track: "reel", category: "other", title: "الخلاصة في 30 ثانية: الكرياتين", note: "إيقاع سريع ونصوص حركية" },
    { id: "aK-dBlnhwNs", track: "reel", category: "other", title: "البزنس الأونلاين للموظفين", note: "تقطيع حاد ومؤثرات" },
    { id: "YKeYPGjFaw0", track: "reel", category: "other", title: "أدرينالين السرعة: Speed Ramp Edit", note: "VFX وانتقالات ناعمة" },
    { id: "5conciELqk4", track: "reel", category: "other", title: "توعية طبية: أمراض الدم (د. غادة مخدوم)", note: "مونتاج طبي ونصوص توضيحية" },
    { id: "jgm2xAp4V8M", track: "reel", category: "other", title: "مؤسسة سما التعليمية", note: "مونتاج تعليمي" },
    { id: "BZRawa8849A", track: "reel", category: "other", title: "Tried recreating this editing style", note: "UI Style" },
    { id: "R3CPFcRB_UU", track: "reel", category: "other", title: "Events IRAQ", note: "فعاليات" },
  ],

  // آراء حقيقية بس، وبعد إذن أصحابها. القسم بيختفي لو القائمة فاضية.
  reviews: [
    {
      name: "زياد فؤاد",
      type: "مونتاج يوتيوب",
      stars: 5,
      comment: "الشغل كان منظم جدا، والإيقاع سريع من غير زحمة مؤثرات. النتيجة طلعت مناسبة لهوية القناة وجذبت الانتباه من أول ثانية.",
    },
    {
      name: "م. طارق المنصور",
      type: "فيديو إعلاني",
      stars: 5,
      comment: "فهم الفكرة بسرعة واقترح معالجة بصرية أحسن من التصور الأول. التسليم كان بجودة ممتازة والتعديلات تمت بسلاسة.",
    },
    {
      name: "كريم حلمي",
      type: "بودكاست",
      stars: 5,
      comment: "التقطيع ممتاز، والصوت والألوان متظبطين. أهم حاجة إن الفيديو حافظ على أسلوب المحتوى وفي نفس الوقت بقى أكثر احترافية.",
    },
    {
      name: "سارة العتيبي",
      type: "تصوير ومونتاج",
      stars: 4,
      comment: "التواصل واضح والاهتمام بالتفاصيل ظاهر في كل لقطة. النتيجة النهائية طلعت متناسقة وجاهزة للنشر على المنصات.",
    },
  ],
};
