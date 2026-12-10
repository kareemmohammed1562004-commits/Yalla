/* ============================================================
   ⚙️ إعدادات Firebase — الصق هنا إعدادات مشروعك (YALLA)
   من Firebase Console ← Project settings ← General ← Your apps ← SDK setup and configuration ← Config
   سيب apiKey فاضي لو مش عايز Firebase: الموقع هيشتغل محلي على المتصفح زي الأول، من غير أي طلب شبكة.
   ============================================================ */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCwZNiHfUUQxkGP87zaIvn0lR7t0blgTZE",
  authDomain: "yalla-feac1.firebaseapp.com",
  projectId: "yalla-feac1",
  storageBucket: "yalla-feac1.firebasestorage.app",
  messagingSenderId: "509158819701",
  appId: "1:509158819701:web:d4948c55423377d9c6753c",
};
/* ============================================================
   0) اللغة — Language (عربي / English)
   كل نص في الواجهة بيتجاب من القاموس ده عن طريق t('key').
   عربي هو الافتراضي، والاختيار محفوظ في localStorage (ype_lang).
   ============================================================ */
const I18N = {
  ar: {
    "ad.approveBody1": "هتقبل دفع ",
    "ad.approveBody2": " للطالب ",
    "ad.approveBody3": " بمبلغ ",
    "ad.approveBtn": "تأكيد القبول",
    "ad.approveBtn2": "موافقة",
    "ad.approveTitle": "تأكيد قبول الدفع",
    "ad.approvedToast": "تم قبول الدفع، والكود جاهز",
    "ad.approveBodyCode": "، وهيتولّد كود للطالب على إيميله جاهز للنسخ.",
    "ad.codeFor": "كود الطالب",
    "ad.codeIssued": "الكود جاهز، ابعته للطالب:",
    "ad.codeCopied": "الكود اتنسخ: ",
    "ad.instapayNo": "رقم إنستاباي",
    "ad.latestStudents": "أحدث الطلاب",
    "ad.studentsList": "قائمة الطلاب",
    "ad.studentsHint": "امسح أي طالب متسجّل بالغلط.",
    "ad.noStudents": "لا يوجد طلاب",
    "ad.build": "إصدار",
    "ad.diagUsers": "مستخدمين",
    "ad.diagStudents": "طلاب",
    "ad.diagPayments": "دفعات",
    "ad.diagBookings": "حجوزات",
    "ad.guest": "زائر",
    "ad.guestsNote": "منهم {n} دفعوا أو حجزوا من غير حساب — ظاهرين بعلامة زائر.",
    "ad.bkCount": "حجز",
    "ad.purgeBody1": "هيتم حذف كل حاجة تخص ",
    "ad.purgeBody2": " نهائيًا، ومش هيفضل له أي أثر في المنصة:",
    "ad.purgePayments": "{n} دفعة",
    "ad.purgeBookings": "{n} حجز",
    "ad.purgeResults": "{n} نتيجة",
    "ad.purgeAccount": "حساب الطالب نفسه",
    "ad.purgeNothing": "مفيش سجلات مرتبطة بيه غير السطر اللي في القايمة.",
    "ad.purgeNote": "مش هيقدر يدخل تاني، والحذف مينفعش يترجع.",
    "ad.purgeBtn": "احذف كل حاجة",
    "ad.purgeDone": "اتحذف كل حاجة تخص الطالب",
    "ad.purgeProtected": "مش مسموح تحذف حسابك أو حساب مدرس",
    "ad.purgeRefs": "{n} مفتاح دخول (رقم عملية)",
    "ad.purgeRefsFailTitle": "اتحذف من القايمة، بس مفتاح الدخول لسه موجود",
    "ad.purgeRefsFail": "مقدرتش أحذف {n} مفتاح دخول من السيرفر، فالطالب ممكن يدخل تاني برقم العملية. جرّب تحذفه تاني، ولو المشكلة فضلت يبقى صلاحية الحذف على مفاتيح الدخول ناقصة.",
    "ad.delStudent": "حذف",
    "ad.delStudentTitle": "حذف الطالب",
    "ad.delStudentBody1": "هيتم حذف ",
    "ad.delStudentBody2": " نهائيًا من المنصة، ومش هيقدر يدخل تاني.",
    "ad.delStudentBtn": "حذف الطالب",
    "ad.delStudentDone": "تم حذف الطالب",
    "ad.monthlyRevenue": "الإيرادات الشهرية (ج.م)",
    "ad.noPayments": "لا توجد طلبات دفع",
    "ad.noReceipt": "لا يوجد إيصال",
    "ad.numbersSaved": "تم حفظ أرقام الدفع",
    "ad.payNumbers": "أرقام استلام التحويلات",
    "ad.payNumbersHint":
      "الأرقام دي بتظهر للطالب في صفحة الدفع عند اختيار إنستاباي أو فودافون كاش.",
    "ad.payments": "طلبات الدفع",
    "ad.pendingOne": "طلب قيد المراجعة",
    "ad.receiptTitle": "إيصال التحويل — ",
    "ad.rejectBody1": "هيتم رفض طلب ",
    "ad.rejectBody2": " لدورة ",
    "ad.rejectBtn": "رفض الطلب",
    "ad.rejectBtn2": "رفض",
    "ad.rejectTitle": "رفض طلب الدفع",
    "ad.rejectedToast": "تم رفض الطلب",
    "ad.revenueAria": "إيرادات المنصة",
    "ad.saveNumbers": "حفظ الأرقام",
    "ad.statCourses": "الدورات",
    "ad.statPending": "طلبات دفع معلقة",
    "ad.statRevenue": "إجمالي الإيرادات",
    "ad.statStudents": "الطلاب المسجلين",
    "ad.subtitle": "نظرة عامة على المنصة",
    "ad.title": "لوحة التحكم",
    "ad.totals": "إجماليات المنصة",
    "ad.vodafoneNo": "رقم فودافون كاش",
    "ad.paypalAcc": "حساب باي بال",
    "auth.adDesc": "إدارة المنصة والتقارير",
    "auth.adTitle": "دخول الإدارة",
    "auth.backChoose": "رجوع لاختيار طريقة الدخول",
    "auth.choose": "اختر طريقة الدخول",
    "auth.demoAdmin": "إدارة:",
    "auth.demoStudent": "طالب:",
    "auth.demoTeacher": "مدرس:",
    "auth.demoTitle": "حسابات تجريبية للتجربة السريعة:",
    "auth.email": "البريد الإلكتروني",
    "auth.forgot": "نسيت كلمة المرور؟",
    "auth.formSub": "منصة يلا إنجلش لتعليم اللغة الإنجليزية",
    "auth.noAccount": "ليس لديك حساب؟ سجل الآن",
    "auth.pass": "كلمة المرور",
    "auth.passPh": "أدخل كلمة المرور",
    "auth.remember": "تذكرني",
    "auth.signIn": "دخول",
    "auth.signupNow": "سجل الآن",
    "auth.stDesc": "متابعة دروسك ومراجعة مستواك",
    "auth.stTitle": "دخول طالب",
    "auth.teDesc": "إدارة الفصول والمحتوى",
    "auth.teTitle": "دخول المدرس",
    "auth.welcome": "أهلًا بك في منصة يلا إنجلش",
    "bk.availableTimes": "الأوقات المتاحة",
    "bk.bookNow": "احجز الآن",
    "bk.duration": "المدة",
    "bk.english": "إنجليزي",
    "bk.experience": "الخبرة",
    "bk.goPay": "الذهاب للدفع",
    "bk.intermediate": "متوسط",
    "bk.language": "اللغة",
    "bk.min60": "٦٠ دقيقة",
    "bk.myLessons": "مواعيدي",
    "bk.nextMonth": "الشهر التالي",
    "bk.note": "الحجز بيتأكد بعد الدفع. تقدر تلغي قبل الموعد بـ ٢٤ ساعة.",
    "bk.pickDayErr": "اختر يوم الحجز الأول",
    "bk.pickDayFirst": "اختر يومًا أولًا",
    "bk.pickDayTime": "اختر يوم ووقت",
    "bk.pickSlotErr": "اختر وقت الحصة",
    "bk.prevMonth": "الشهر السابق",
    "bk.price": "سعر الحصة",
    "bk.reviews42": "٤٢ تقييم",
    "bk.selected": "تم اختيار ",
    "bk.sent": "تم إرسال طلب الحجز",
    "bk.sentBody":
      'الحجز بيظهر في "مواعيدي القادمة". لإتمام الحجز ادفع سعر الحصة ',
    "bk.subtitle": "اختر اليوم والوقت المناسب ليك",
    "bk.teacherLabel": "المدرس ",
    "bk.title": "احجز موعد مع المدرس",
    "brand.full": "يلا Yalla",
    "brand.short": "يلا Yalla ",
    "c.content": "محتوى الدورة",
    "c.demoToast":
      "دي نسخة تجريبية — رابط الفيديو الحقيقي هيتضاف من لوحة التحكم",
    "c.enroll": "اشترك الآن",
    "c.freeFirst": "الدرس الأول مجاني للتجربة.",
    "c.hw1": "واجب الوحدة الأولى",
    "c.hw1Due": "ينتهي بعد ٣ أيام",
    "c.hw2": "تمرين الأزمنة",
    "c.lessonRating": "تقييم الدرس",
    "c.liExercises": "تمارين وواجبات بعد كل درس.",
    "c.liFollow": "متابعة مباشرة من المدرس.",
    "c.liHours": "ساعة.",
    "c.liLessons": "دروس فيديو بإجمالي ",
    "c.locked": "الدروس المقفولة متاحة بعد الاشتراك.",
    "c.notSubmitted": "لم يُسلَّم",
    "c.noteSaved": "تم حفظ الملاحظة",
    "c.notesHint": "اكتب ملاحظاتك أثناء الدرس، هتتحفظ معاك.",
    "c.notesPh": "ملاحظاتي على الدرس...",
    "c.pageTitle": "صفحة الدرس",
    "c.play": "تشغيل",
    "c.price": "سعر الدورة",
    "c.quizSoon": "الاختبار قيد الإنشاء في هذه النسخة",
    "c.review1": "شرح واضح جدًا، استفدت كتير.",
    "c.review2": "التمارين بعد كل درس فرقت معايا.",
    "c.saveNote": "حفظ الملاحظة",
    "c.start": "ابدأ الدرس",
    "c.submitted": "تم التسليم",
    "c.tabHomework": "الواجبات",
    "c.tabNotes": "الملاحظات",
    "c.tabOverview": "نظرة عامة",
    "c.tabReviews": "التقييمات",
    "c.viewQuiz": "عرض الاختبار",
    "common.bookLesson": "احجز حصة",
    "common.cancel": "إلغاء",
    "common.close": "إغلاق",
    "common.confirmed": "مؤكد",
    "common.done": "تمام",
    "common.edit": "تعديل",
    "common.emailLabel": "البريد",
    "common.joinLesson": "انضم للمحاضرة",
    "common.lesson1": "درس",
    "common.lessons": "دروس",
    "common.linkNotAdded": "الرابط لم يُضف بعد",
    "common.linkNotAddedHint": "المدرس لسه مضافش رابط المحاضرة",
    "common.minutes": "دقيقة",
    "common.noCourses": "لا توجد دورات",
    "common.remove": "حذف",
    "common.studentFallback": "طالب",
    "common.upcoming": "قادم",
    "common.view": "عرض",
    "common.viewAll": "عرض الكل",
    "common.watch": "مشاهدة",
    "f.course": "الدورة",
    "f.date": "التاريخ",
    "f.email": "الإيميل",
    "f.student": "الطالب",
    "f.time": "الوقت",
    "guard.noAccess": "هذه الصفحة غير متاحة لحسابك",
    "land.aboutBody":
      "يلا إنجلش منصة مصرية هدفها تبسيط تعلّم اللغة الإنجليزية: دروس قصيرة، تدريب عملي على المحادثة، ومتابعة حقيقية لمستوى كل طالب مع مدرس مسؤول عنه.",
    "land.aboutTitle": "من نحن",
    "land.badge": "منصة تعليمية متكاملة",
    "land.coursesSub": "دورات مرتبة من المبتدئ إلى المتقدم، مع مدرسين معتمدين",
    "land.coursesTitle": "أحدث الدورات",
    "land.cta": "ابدأ الآن",
    "land.exam1d": "٢٠ سؤالًا سريعًا يحدد مستواك من A1 إلى C1.",
    "land.exam1t": "اختبار تحديد المستوى",
    "land.exam2d": "اختبار قصير بعد كل وحدة مع تصحيح فوري وشرح.",
    "land.exam2t": "اختبارات الوحدات",
    "land.exam3d": "اختبار نهائي تحصل بعده على شهادة إتمام معتمدة.",
    "land.exam3t": "اختبار معتمد",
    "land.examsSub": "اعرف مستواك الحقيقي في دقائق",
    "land.examsTitle": "اختبارات تحديد المستوى",
    "land.f.cert": "شهادة معتمدة",
    "land.f.exams": "اختبارات",
    "land.f.live": "محاضرات مباشرة",
    "land.f.reports": "تقارير",
    "land.f.video": "دروس فيديو",
    "land.h1a": "تعلم الإنجليزية",
    "land.h1b": "بطريقة احترافية",
    "land.heroSub":
      "منصة تعليمية متكاملة لتطوير مهاراتك في اللغة الإنجليزية، واستعد لمستقبلك بثقة مع نخبة من المدرسين المعتمدين.",
    "land.join": "انضم للمنصة",
    "land.rep1d": "ساعات المشاهدة، الدروس المكتملة، ونسبة التحسن.",
    "land.rep1t": "تقرير أسبوعي",
    "land.rep2d": "تحليل مهارات الاستماع والمحادثة والقواعد.",
    "land.rep2t": "نقاط القوة والضعف",
    "land.rep3d": "يشارك تلقائيًا مع مدرسك لمتابعة الخطة.",
    "land.rep3t": "تقرير للمدرس",
    "land.reportsSub": "تابع مستواك أسبوعًا بأسبوع",
    "land.reportsTitle": "تقارير تقدمك",
    "land.rights": "جميع الحقوق محفوظة",
    "land.stat.courses": "دورة تدريبية",
    "land.stat.rating": "تقييم المنصة",
    "land.stat.students": "طالب مسجل",
    "land.stat.teachers": "مدرس معتمد",
    "land.tagline": "معًا نحو مستقبل أفضل",
    "land.teachersSub": "نخبة من المدرسين المعتمدين في اللغة الإنجليزية",
    "land.teachersTitle": "مدرسونا",
    "land.watch": "شاهد فيديو تعريفي",
    "login.badCreds": "البريد الإلكتروني أو كلمة المرور غير صحيحة",
    "login.noRecord":
      "تم تسجيل الدخول، بس سجل حسابك مش موجود. جرّب تاني بعد شويّة.",
    "login.forgotBody": "كلمة المرور بتتعيّن من رابط بيتبعت على إيميلك من Firebase. ابعت إيميلك للدعم وإحنا نبعتلك رابط تعيين كلمة المرور.",
    "login.forgotTitle": "استعادة كلمة المرور",
    "login.signupBody":
      "التسجيل الذاتي غير مفعّل في هذه النسخة. تواصل مع الإدارة لإنشاء حسابك، وبعد التفعيل يمكنك الدخول ببريدك وكلمة المرور.",
    "login.signupTitle": "إنشاء حساب جديد",
    "login.welcome": "أهلًا ",
    "login.wrongRolePrefix": "هذا الحساب مسجل كـ ",
    "nav.about": "من نحن",
    "nav.content": "المحتوى التعليمي",
    "nav.courses": "الدورات",
    "nav.exams": "الاختبارات",
    "nav.home": "الرئيسية",
    "nav.lessons": "الدروس",
    "nav.login": "سجل الدخول",
    "nav.myCourses": "دوراتي",
    "nav.myProfile": "ملفي الشخصي",
    "nav.myStudents": "طلابي",
    "nav.payments": "المدفوعات",
    "nav.reports": "التقارير",
    "nav.settings": "الإعدادات",
    "nav.students": "الطلاب",
    "nav.teachers": "المدرسون",
    "pay.alreadyPending": "عندك طلب دفع معلق لنفس الدورة",
    "pay.backDash": "رجوع للوحة",
    "pay.cards": "بطاقات الدفع",
    "pay.chooseMethod": "اختر طريقة الدفع",
    "pay.complete": "إتمام الدفع",
    "pay.copied": "تم نسخ الرقم",
    "pay.copy": "نسخ",
    "pay.copyManual": "انسخ الرقم يدويًا",
    "pay.coursePrice": "سعر الدورة",
    "pay.details": "تفاصيل الدفع",
    "pay.directOff":
      "الدفع الإلكتروني المباشر غير مفعّل — استخدم التحويل اليدوي",
    "pay.gatewayOff1": "بوابة الدفع المباشر (",
    "pay.gatewayOff2": ") لسه مش مفعّلة في هذه النسخة.",
    "pay.gatewayOff3":
      "استخدم التحويل اليدوي على إنستاباي أو فودافون كاش، والإدارة بتفعّل الدورة بعد المراجعة.",
    "pay.needReceipt": "ارفع صورة التحويل الأول",
    "pay.noNumber": "رقم الدفع غير محدد، كلّم الإدارة",
    "pay.notSet": "— غير محدد —",
    "pay.numberOf": "رقم ",
    "pay.pageTitle": "المدفوعات",
    "pay.receiptAlt": "الإيصال",
    "pay.receiptAttached": "تم إرفاق الإيصال",
    "pay.receiptHint": "PNG أو JPG — أقصى حجم ٥ ميجا",
    "pay.receiptName": "صورة التحويل",
    "pay.requestNo": "رقم الطلب: ",
    "pay.reviewNote":
      'طلبك بيراجع من الإدارة خلال ٢٤ ساعة. بعد القبول، ادخل بـ رقم العملية ده من صفحة "عندك رقم عملية؟" وهيفتحلك الكورس.',
    "pay.haveCode": "عندك كود؟ افتح كورسك",
    "pay.buyer": "الطالب",
    "pay.sent": "تم إرسال طلب الدفع",
    "pay.sentBody":
      'طلبك وصل للإدارة وهيتراجع خلال ٢٤ ساعة. بعد القبول، ادخل بـ رقم العملية ده من صفحة "عندك رقم عملية؟" وهيفتحلك الكورس.',
    "pay.sentBody2": "",
    "pay.serviceFee": "رسوم الخدمة",
    "pay.step1a": "حوّل مبلغ ",
    "pay.step1b": " على الرقم التالي.",
    "pay.step2a": "خُد لقطة شاشة للتحويل من تطبيق ",
    "pay.step3": 'ارفع الصورة هنا واضغط "تم التحويل".',
    "pay.subtitle": "إتمام الاشتراك في ",
    "pay.tooBig": "حجم الصورة أكبر من ٥ ميجا",
    "pay.total": "الإجمالي",
    "pay.transferTitle": "تعليمات التحويل",
    "pay.uploadReceipt": "ارفع صورة التحويل",
    "pay.wallet": "المحفظة الإلكترونية",
    "pf.active": "نشط",
    "pf.city": "المدينة",
    "pf.currentPw": "كلمة المرور الحالية",
    "pf.devices": "الأجهزة المسجلة",
    "pf.email": "البريد الإلكتروني",
    "pf.emailTaken": "البريد مستخدم بحساب تاني",
    "pf.enable": "تفعيل",
    "pf.fullName": "الاسم الكامل",
    "pf.grade": "المستوى الدراسي",
    "pf.jobTitle": "المسمى الوظيفي",
    "pf.memberSince": "عضو من ",
    "pf.nameRequired": "الاسم مطلوب",
    "pf.newPw": "كلمة المرور الجديدة",
    "pf.notifSoon": "إعدادات الإشعارات قيد الإنشاء في هذه النسخة",
    "pf.notifications": "الإشعارات",
    "pf.personalInfo": "المعلومات الشخصية",
    "pf.phone": "رقم الهاتف",
    "pf.pwHint": "٦ أحرف على الأقل",
    "pf.pwFail": "مش قادرين نغيّر كلمة المرور",
    "pf.pwOffline": "تغيير كلمة المرور محتاج اتصال Firebase Auth.",
    "pf.pwSignIn": "سجّل دخولك تاني وبعدين غيّر كلمة المرور.",
    "pf.pwStudent": "دخول الطالب برقم العملية، فمفيش كلمة مرور على الحساب.",
    "pf.pwUpdated": "تم تحديث كلمة المرور",
    "pf.saveChanges": "حفظ التغييرات",
    "pf.saved": "تم حفظ التغييرات",
    "pf.security": "الأمان",
    "pf.shortPw": "كلمة المرور الجديدة قصيرة",
    "pf.signOut": "خروج",
    "pf.signOutAll": "تسجيل الخروج من كل الأجهزة",
    "pf.signOutAllHint": "هيخرجك من أي جهاز تاني",
    "pf.subtitle": "بياناتك وحسابك",
    "pf.thisBrowser": "المتصفح الحالي فقط",
    "pf.twoStep": "التحقق بخطوتين",
    "pf.twoStepOff": "مش مفعّل — قريبًا",
    "pf.twoStepSoon": "التحقق بخطوتين قريبًا",
    "pf.updatePw": "تحديث كلمة المرور",
    "pf.wrongPw": "كلمة المرور الحالية غير صحيحة",
    "pm.bankCard": "بطاقة بنكية",
    "pm.instant": "تحويل فوري",
    "pm.instapay": "إنستاباي",
    "pm.paypal": "باي بال",
    "pm.paypalHint": "تحويل على حساب باي بال",
    "pm.visa": "فيزا / ماستركارد",
    "pm.vodafone": "فودافون كاش",
    "pm.wallet": "محفظة موبايل",
    "role.admin": "إدارة",
    "role.adminLong": "مدير المنصة",
    "role.adminTitle": "تسجيل دخول الإدارة",
    "role.student": "طالب",
    "role.studentTitle": "تسجيل دخول الطلاب",
    "role.teacher": "مدرس",
    "role.teacherTitle": "تسجيل دخول المدرسين",
    "shell.menu": "القائمة",
    "shell.noNotifications": "لا توجد إشعارات جديدة",
    "shell.notifications": "الإشعارات",
    "shell.profile": "الملف الشخصي",
    "shell.sectionPrefix": "قسم ",
    "shell.signOut": "تسجيل الخروج",
    "shell.signedOut": "تم تسجيل الخروج",
    "shell.soonToast": "قيد الإنشاء في هذه النسخة",
    "st.approved": "مقبول",
    "st.bannerFoot": "هيتفعل الكورس أول ما الإدارة توافق.",
    "st.bannerMethod": "طريقة ",
    "st.bannerTitle": "طلب دفعك قيد المراجعة.",
    "st.complete": "% مكتمل",
    "st.enrollToStart": "اشترك في دورة عشان تبدأ",
    "st.hi": "مرحبًا ",
    "st.latestLessons": "أحدث الدروس",
    "st.myCourses": "دوراتي",
    "st.newBooking": "حجز جديد",
    "st.pendingConfirm": "في انتظار تأكيد المدرس",
    "bk.phoneLabel": "رقم الواتساب",
    "bk.phoneHint": "بنبعت عليه رابط الجلسة",
    "bk.phoneBad": "اكتب رقم صحيح (أرقام بس)",
    "td.waSend": "واتساب",
    "td.waNoPhone": "مفيش رقم محفوظ — واتساب هيسألك تختار الرقم",
    "td.waNoPhoneHint": "واتساب هيفتح وتختار جهة الاتصال",
    "td.phoneAdd": "ضيف رقم",
    "td.phoneEdit": "رقم الطالب",
    "td.phoneTitle": "رقم واتساب الطالب",
    "td.phoneBody": "الرقم ده هو اللي زرار واتساب هيبعت عليه الجلسة.",
    "td.phoneLabel": "رقم الموبايل",
    "td.phoneSave": "حفظ الرقم",
    "td.phoneBad": "الرقم لازم يكون بين ٨ و١٥ رقم",
    "td.phoneSaved": "الرقم اتسجل",
    "td.phoneCleared": "الرقم اتشال",
    "q.phone": "رقم الواتساب",
    "q.phoneHint": "عشان رابط الجلسة يوصلك على واتساب (اختياري)",
    "q.phoneBad": "الرقم لازم يكون بين ٨ و١٥ رقم",
    "wa.intro": "جلسة إنجليزي مع يلا — ",
    "wa.link": "رابط الجلسة:",
    "st.noUpcoming": "مفيش مواعيد قادمة",
    "st.notActive": "غير مفعل",
    "st.rejected": "مرفوض",
    "st.statCourses": "الدورات",
    "st.statExams": "الاختبارات",
    "st.statLessonsDone": "الدروس المكتملة",
    "st.statTasks": "المهام المنجزة",
    "st.subtitle": "نتمنى لك يومًا مليئًا بالتعلم والنجاح",
    "st.underReview": "قيد المراجعة",
    "st.upcoming": "مواعيدي القادمة",
    "st.viewAll": "عرض كل الدورات ",
    "sync.connecting": "جاري الاتصال بـ Firebase…",
    "sync.connectingSub": "بنجهّز البيانات المشتركة",
    "sync.errLoad": "تعذر تحميل Firebase SDK",
    "sync.errSdk": "SDK مش محمّل",
    "sync.error": "تعذر الاتصال بـ Firebase",
    "sync.errorSub": "شغال محليًا لحد ما الاتصال يرجع",
    "sync.local": "بيانات محلية",
    "sync.localSub": "البيانات محفوظة على الجهاز ده بس",
    "sync.denied": "مجموعات مقفولة",
    "sync.online": "متصل بـ Firebase",
    "sync.onlineSub": "البيانات مشتركة بين كل الأجهزة",
    "t.cancelEdit": "إلغاء التعديل",
    "t.createSession": "إنشاء الجلسة",
    "t.extVideo": "الفيديو محفوظ على رابط خارجي",
    "t.fileTooBig": "الملف كبير — أقصى حجم ٢ ميجا",
    "t.introTitle": "فيديو تعريفي",
    "t.linkHttp": "الرابط لازم يبدأ بـ http",
    "t.linkReady": "الرابط متاح",
    "t.linkSaved": "تم حفظ رابط الفيديو",
    "t.meetLinkHttp": "رابط المحاضرة لازم يبدأ بـ http",
    "t.meetLinkLabel": "رابط المحاضرة (Meet / Zoom)",
    "t.myPublicPage": "شوف صفحتي العامة",
    "t.needLink": "حط رابط الفيديو الأول",
    "t.noLink": "مفيش رابط",
    "t.noSessions": "مفيش جلسات لسه",
    "t.noVideoYet": "لسه مضفتش فيديو تعريف",
    "t.openVideo": "فتح الفيديو",
    "t.pickDateTime": "اختار التاريخ والوقت",
    "t.removeVideo": "حذف الفيديو",
    "t.saveEdit": "حفظ التعديل",
    "t.saveLink": "حفظ الرابط",
    "t.sessionCreated": "تم إنشاء الجلسة",
    "t.sessionUpdated": "تم تحديث الجلسة",
    "t.storageFull": "مساحة التخزين في المتصفح اتملّت — استخدم رابط بدل الرفع",
    "t.teacherNotFound": "المدرس غير موجود",
    "t.videoFileLabel": "أو ارفع فيديو من جهازك (MP4 — أقصى حجم ٢ ميجا)",
    "t.videoLinkLabel": "رابط الفيديو (YouTube / Vimeo / MP4)",
    "t.videoLive": "الفيديو منشور على صفحتك",
    "t.videoRemoved": "تم حذف الفيديو",
    "t.videoUploaded": "تم رفع الفيديو",
    "td.hi": "مرحبًا أ. ",
    "td.myCourses": "دوراتي",
    "td.noBookings": "لا توجد حجوزات",
    "td.recentBookings": "آخر الحجوزات",
    "td.sessionsCard": "جلسات المحاضرات المباشرة",
    "td.statCourses": "دوراتي",
    "td.statEarnings": "إجمالي الأرباح",
    "td.statStudents": "طلابي",
    "td.statWeek": "حصص هذا الأسبوع",
    "td.subtitle": "استمر في تقديم تجربة تعليمية مميزة لطلابك",
    "td.videoCard": "فيديو التعريف",
    "td.week": "جدول هذا الأسبوع",
    "teacher.defaultTitle": "مدرس اللغة الإنجليزية",
    "teacher.done": "مكتمل",
    "th.action": "إجراء",
    "th.amount": "المبلغ",
    "th.course": "الدورة",
    "th.level": "المستوى",
    "th.method": "الطريقة",
    "th.price": "السعر",
    "th.rating": "التقييم",
    "th.receipt": "الإيصال",
    "th.status": "الحالة",
    "th.students": "الطلاب",
    "tp.about": "نبذة عن المدرس",
    "tp.backHome": "العودة للرئيسية",
    "tp.courses": "دورات المدرس",
    "tp.defaultBio": "مدرس معتمد على منصة يلا إنجلش.",
    "tp.editPage": "تعديل صفحتي",
    "tp.noCourses": "مفيش دورات منشورة",
    "tp.noVideo": "لم يرفع المدرس فيديو تعريفي بعد.",
    "tp.reviews": "تقييم",
    "tp.statCoursesWord": "دورة",
    "tp.statStudentsWord": "طالب",
    "tp.uploadFromDash": "ارفع الفيديو من لوحتك",
    "unit.egp": "ج.م",
    "lang.toEn": "التبديل إلى الإنجليزية",
    "lang.toAr": "التبديل إلى العربية",
    "common.demo": "تجريبي",
    "common.notAvailable": "المحتوى ده مش متاح",
    "exam.title": "اختبار تحديد المستوى",
    "exam.q": "السؤال {n} من {total}",
    "exam.choose": "اختر الإجابة الصحيحة",
    "exam.next": "التالي",
    "exam.finish": "اعرض نتيجتي",
    "exam.correct": "إجابة صحيحة",
    "exam.wrong": "الإجابة الصح موضحة فوق",
    "exam.resultTitle": "مستواك في اللغة الإنجليزية",
    "exam.score": "جاوبت {s} من {t} صح",
    "exam.level.A1": "مبتدئ: بتفهم الكلمات والجمل الأساسية.",
    "exam.level.A2": "أساسي: بتتعامل في مواقف يومية بسيطة.",
    "exam.level.B1": "متوسط: بتتكلم في مواضيع مألوفة وتفهم النصوص البسيطة.",
    "exam.level.B2": "متقدم: بتتكلم بطلاقة نسبية وتفهم نصوص معقدة.",
    "exam.level.C1": "متقن: بتستخدم اللغة بمرونة في العمل والدراسة.",
    "exam.retake": "أعد الاختبار",
    "exam.saved": "النتيجة اتحفظت في حسابك",
    "exam.signupCta": "سجل حسابك وابدأ من مستواك",
    "exam.toDash": "افتح لوحتي",
    "exam.backHome": "الرئيسية",
    "exam.lastResult": "آخر نتيجة اختبار",
    "exam.take": "اختبار جديد",
    "exam.none": "لسه معملتش الاختبار",
    "auth.backHome": "رجوع للرئيسية",
    "q.title": "عندك رقم عملية؟",
    "q.sub": "اكتب إيميلك ورقم العملية اللي في التحويل، وهيفتحلك الكورس.",
    "q.email": "البريد الإلكتروني",
    "q.code": "رقم العملية",
    "q.codePh": "الرقم اللي في التحويل",
    "q.submit": "افتح الكورس",
    "q.fillAll": "اكتب الإيميل ورقم العملية",
    "q.badEmail": "الإيميل مش صحيح",
    "js.title": "الجلسة",
    "js.join": "ادخل الجلسة",
    "js.notYet": "الجلسة لسه مفتحتش",
    "js.opensAt": "الجلسة تفتح قبل الموعد بـ ١٥ دقيقة",
    "js.ended": "الجلسة دي خلصت",
    "js.notFound": "الحجز مش موجود",
    "js.guestTitle": "ادخل جلستك",
    "js.guestBody": "اكتب إيميلك ورقم العملية اللي حجزت بيه، وهتفتح لك الجلسة.",
    "js.guestEnter": "افتح الجلسة",
    "js.waitStudent": "في انتظار الطالب",
    "js.waitNone": "الطالب مجاش لحد دلوقتي",
    "js.waitEnd": "اقفل الجلسة",
    "js.waitMore": "استنى ٥ دقايق كمان",
    "js.waitClosed": "الجلسة اتقفلت",
    "js.studentIn": "الطالب دخل",
    "js.teacherOpened": "المدرس فتح الجلسة",
    "js.openNow": "افتح الجلسة",
    "js.refLabel": "رقم العملية",
    "js.with": "مع",
    "js.teacherLink": "لينك المدرس (لو موجود)",
    "js.note": "الجلسة بتشتغل من المتصفح على طول — مش محتاج تنزّل أي برنامج.",
    "js.openedTitle": "المدرس فتح جلستك",
    "js.subtitle": "مكالمة فيديو من المتصفح، من غير تنزيل أي برنامج",
    "q.welcome": "أهلًا ",
    "q.refMissing": "الرقم ده مش موجود، اتأكد من الإدارة",
    "q.refEmail": "الرقم ده مش متسجل على الإيميل ده",
    "q.refPending": "الدفع لسه قيد المراجعة، استنى موافقة الإدارة",
    "q.refRejected": "الدفع ده اترفض، كلّم الإدارة",
    "nav.haveCode": "عندك رقم عملية؟",
    "buy.title": "بيانات الاشتراك",
    "buy.sub":
      "اكتب اسمك وإيميلك وهنكمّل الدفع. مفيش كلمة مرور: رقم العملية هو اللي بيفتح الكورس.",
    "buy.name": "الاسم",
    "buy.namePh": "اسمك بالكامل",
    "buy.email": "الإيميل",
    "buy.continue": "كمّل للدفع",
    "buy.fillAll": "اكتب الاسم والإيميل",
    "buy.badEmail": "الإيميل مش صحيح",
    "buy.youAreBuying": "هتشترك في",
    "buy.session": "حصة مع ",
    "buy.note":
      "بعد ما تحوّل وترفع الإيصال، الإدارة بتراجع الدفع، ورقم العملية هو اللي بيفتحلك الكورس.",
    "sl.pickTitle": "اختار ميعاد",
    "sl.pickSub": "اختار اليوم والساعة اللي تناسبك، والمحجوز بيبان مقفول.",
    "sl.free": "متاح",
    "sl.taken": "محجوز",
    "sl.noHours": "المدرس لسه محددش مواعيده",
    "sl.continue": "كمّل للحجز",
    "sl.pickFirst": "اختار ميعاد الأول",
    "sl.chosen": "الميعاد اللي اخترته",
    "sl.change": "تغيير الميعاد",
    "sl.noSlots": "مفيش مواعيد متاحة في اليوم ده",
    "sl.needSlot": "اختار الميعاد من صفحة المدرس الأول",
    "pay.reference": "رقم العملية / رقم التحويل",
    "pay.referencePh": "الرقم اللي في رسالة التحويل",
    "pay.referenceHint":
      "هو ده اللي هيفتحلك الكورس بعد ما الإدارة تراجع الدفع.",
    "pay.needReference": "اكتب رقم العملية الأول",
    "pay.refTaken": "الرقم ده متسجل قبل كده، اتأكد من التحويل",
    "ad.reference": "رقم العملية",
    "ad.refDup": "الرقم ده متسجل لطالب تاني",
    "ad.addManual": "تسجيل دفعة يدوي",
    "ad.manualHint":
      "لو الطالب حوّل بره المنصة وبعتلك رقم العملية، سجّلها هنا وهتفتحله الكورس على طول.",
    "ad.manualName": "اسم الطالب",
    "ad.manualEmail": "إيميل الطالب",
    "ad.manualRef": "رقم العملية",
    "ad.manualAmount": "المبلغ",
    "ad.manualMethod": "الطريقة",
    "ad.manualCourse": "الكورس",
    "ad.manualSave": "تسجيل الدفعة",
    "ad.manualDone": "الدفعة اتسجلت والكورس اتفتح",
    "tc.title": "المدرسون",
    "tc.sub":
      "أي مدرس تضيفه هنا بيظهر على المنصة على طول، ومواعيده هي اللي بتحدد الحجز.",
    "tc.add": "إضافة مدرس",
    "tc.edit": "تعديل",
    "tc.save": "حفظ",
    "tc.cancel": "إلغاء",
    "tc.name": "الاسم",
    "tc.specialty": "التخصص",
    "tc.price": "سعر الحصة",
    "tc.video": "فيديو التعريف",
    "tc.videoLink": "لينك فيديو (يوتيوب / فيميو)",
    "tc.videoFile": "أو ارفع فيديو صغير (٢ ميجا)",
    "tc.videoDrive": "لينك جوجل درايف",
    "tc.videoDriveHint": "الصق لينك المشاركة من درايف (file/d/…/view أو open?id=…)",
    "tc.badDrive": "اللينك ده مش ملف على جوجل درايف",
    "tc.hours": "المواعيد المتاحة أسبوعيًا",
    "tc.hoursHint": "علّم الساعات اللي بتدرّس فيها، وهي اللي هتظهر للطالب.",
    "tc.loginHint": "دخول المدرس بإيميله وكلمة مرور من Firebase Auth — مفيش كلمة مرور بتتخزن في التطبيق.",
    "tc.loginManual": "الإعدادات مش متصلة بـ Firebase — اعمل حساب دخول المدرس من Firebase console",
    "tc.empty": "لسه مفيش مدرسين",
    "tc.saved": "تم حفظ المدرس",
    "tc.authCreated": "اتعمل حساب دخول للمدرس على نفس الإيميل",
    "tc.authExists":
      "فيه حساب دخول بالإيميل ده بالفعل — استخدم «تغيير كلمة المرور»",
    "tc.authWeak": "كلمة المرور ضعيفة، ٦ حروف على الأقل",
    "tc.authFail": "مش قادرين نعمل حساب الدخول",
    "tc.changePass": "تغيير كلمة المرور",
    "tc.passChanged": "كلمة مرور المدرس اتغيرت",
    "tc.resetPass": "إعادة تعيين كلمة المرور",
    "tc.resetSent": "بعتنا إيميل تعيين كلمة المرور على إيميل المدرس",
    "tc.passFail":
      "مش قادرين نغيّر كلمة المرور — الحساب مش موجود في Firebase Auth أو كلمة المرور القديمة اتغيرت",
    "tc.passSame": "كلمة المرور الجديدة زي القديمة",
    "tc.needName": "اكتب اسم المدرس",
    "tc.needPrice": "اكتب سعر الحصة",
    "tc.needHours": "علّم ساعة واحدة على الأقل",
    "tc.videoLive": "فيديو التعريف موجود",
    "tc.noVideo": "لسه مفيش فيديو",
    "tc.days": "أيام متاحة",
    "tc.email": "إيميل المدرس",
    "tc.password": "كلمة المرور",
    "tc.passwordKeep": "سيبها زي ما هي",
    "tc.needEmail": "اكتب إيميل المدرس",
    "tc.needPassword": "اكتب كلمة مرور للمدرس",
    "tc.emailTaken": "الإيميل ده مستخدم لحساب تاني",
    "tc.passwordHint":
      "انسخ الإيميل وكلمة المرور وابعتهم للمدرس بنفسك، مفيش إرسال تلقائي.",
    "auth.staffTitle": "دخول الإدارة والمدرسين",
    "login.studentsNoLogin":
      'الشاشة دي للإدارة والمدرسين بس. الطلاب بيدخلوا من "عندك رقم عملية؟".',
    "td.hoursCard": "مواعيدي الأسبوعية",
    "td.saveHours": "حفظ المواعيد",
    "td.hoursSaved": "المواعيد اتحدثت",
    "td.bookSession": "احجز جلسة",
    "td.myStudentsHint": "الطلاب اللي حجزوا معاك. من هنا تحجز معاهم جلسة أو تمسح حساب اتسجل بالغلط.",
    "td.scheduledPending": "اتحجزت. هتلاقيها «قيد المراجعة» لحد ما تفتح الجلسة في ميعادها.",
    "td.myStudentsList": "طلابي",
    "td.noStudentsYet": "لسه مفيش طالب حجز معاك",
    "td.scheduleBadTime": "اختار تاريخ ووقت الأول",
    "td.scheduleBtn": "تأكيد الحجز",
    "td.scheduleDone": "تم حجز الجلسة",
    "td.scheduleHint": "الجلسة بتفتح من المنصة قبل الموعد بـ ١٥ دقيقة، والطالب بيلاقيها في حجوزاته.",
    "td.schedulePast": "الوقت ده عدّى، اختار وقت جاي",
    "td.scheduleTaken": "عندك حجز تاني في الوقت ده",
    "td.scheduleTitle": "احجز جلسة مع",
    "td.sessionTitle": "جلسة",
    "td.studentSessions": "الجلسات",
    "td.openSessionBtn": "إنشاء جلسة",
    "td.sessionOpened": "الجلسة اتفتحت، والطالب هيشوف إشعار في المنصة",
    "td.notYetShort": "لسه مفتحش",
    "td.endedShort": "الموعد عدّى",
  },
  en: {
    "ad.approveBody1": "This approves payment for ",
    "ad.approveBody2": " for ",
    "ad.approveBody3": " for ",
    "ad.approveBtn": "Approve",
    "ad.approveBtn2": "Approve",
    "ad.approveTitle": "Confirm payment approval",
    "ad.approvedToast": "Payment approved, code is ready",
    "ad.approveBodyCode":
      ", and issues a code to the student's email, ready to copy.",
    "ad.codeFor": "Student code",
    "ad.codeIssued": "Code ready, send it to the student:",
    "ad.codeCopied": "Code copied: ",
    "ad.instapayNo": "InstaPay number",
    "ad.latestStudents": "Newest students",
    "ad.studentsList": "Students",
    "ad.studentsHint": "Remove any student registered by mistake.",
    "ad.noStudents": "No students",
    "ad.build": "Build",
    "ad.diagUsers": "users",
    "ad.diagStudents": "students",
    "ad.diagPayments": "payments",
    "ad.diagBookings": "bookings",
    "ad.guest": "guest",
    "ad.guestsNote": "{n} of them paid or booked without an account. They are marked guest.",
    "ad.bkCount": "booking",
    "ad.purgeBody1": "This permanently removes everything belonging to ",
    "ad.purgeBody2": " from the platform:",
    "ad.purgePayments": "{n} payment(s)",
    "ad.purgeBookings": "{n} booking(s)",
    "ad.purgeResults": "{n} result(s)",
    "ad.purgeAccount": "the student account itself",
    "ad.purgeNothing": "No records are linked to them apart from this row in the list.",
    "ad.purgeNote": "They will not be able to sign in again, and this cannot be undone.",
    "ad.purgeBtn": "Delete everything",
    "ad.purgeDone": "Everything for this student was deleted",
    "ad.purgeProtected": "You cannot delete your own account or a teacher account",
    "ad.purgeRefs": "{n} sign-in key(s) (payment reference)",
    "ad.purgeRefsFailTitle": "Removed from the list, but the sign-in key is still there",
    "ad.purgeRefsFail": "I could not delete {n} sign-in key(s) on the server, so the student may still sign in with the payment reference. Try deleting again; if it keeps failing, the delete permission on refs is missing.",
    "ad.delStudent": "Delete",
    "ad.delStudentTitle": "Delete student",
    "ad.delStudentBody1": "This permanently removes ",
    "ad.delStudentBody2": " from the platform.",
    "ad.delStudentBtn": "Delete student",
    "ad.delStudentDone": "Student deleted",
    "ad.monthlyRevenue": "Monthly revenue (EGP)",
    "ad.noPayments": "No payment requests",
    "ad.noReceipt": "No receipt",
    "ad.numbersSaved": "Payment numbers saved",
    "ad.payNumbers": "Transfer receiving numbers",
    "ad.payNumbersHint":
      "These numbers appear on the payment page when a student picks InstaPay or Vodafone Cash.",
    "ad.payments": "Payment requests",
    "ad.pendingOne": "pending",
    "ad.receiptTitle": "Transfer receipt — ",
    "ad.rejectBody1": "This rejects ",
    "ad.rejectBody2": " for the course ",
    "ad.rejectBtn": "Reject",
    "ad.rejectBtn2": "Reject",
    "ad.rejectTitle": "Reject payment request",
    "ad.rejectedToast": "Request rejected",
    "ad.revenueAria": "Platform revenue",
    "ad.saveNumbers": "Save numbers",
    "ad.statCourses": "Courses",
    "ad.statPending": "Pending payments",
    "ad.statRevenue": "Total revenue",
    "ad.statStudents": "Registered students",
    "ad.subtitle": "Platform overview",
    "ad.title": "Dashboard",
    "ad.totals": "Platform totals",
    "ad.vodafoneNo": "Vodafone Cash number",
    "ad.paypalAcc": "PayPal account",
    "auth.adDesc": "Manage the platform and reports",
    "auth.adTitle": "Admin",
    "auth.backChoose": "Back to sign-in options",
    "auth.choose": "Choose how to sign in",
    "auth.demoAdmin": "Admin:",
    "auth.demoStudent": "Student:",
    "auth.demoTeacher": "Teacher:",
    "auth.demoTitle": "Demo accounts for a quick try:",
    "auth.email": "Email",
    "auth.forgot": "Forgot password?",
    "auth.formSub": "Yalla Practice English, learning platform",
    "auth.noAccount": "No account yet? Sign up",
    "auth.pass": "Password",
    "auth.passPh": "Enter your password",
    "auth.remember": "Remember me",
    "auth.signIn": "Sign in",
    "auth.signupNow": "Sign up",
    "auth.stDesc": "Follow your lessons and track your level",
    "auth.stTitle": "Student",
    "auth.teDesc": "Manage classes and content",
    "auth.teTitle": "Teacher",
    "auth.welcome": "Welcome to Yalla Practice English",
    "bk.availableTimes": "Available times",
    "bk.bookNow": "Book now",
    "bk.duration": "Duration",
    "bk.english": "English",
    "bk.experience": "Experience",
    "bk.goPay": "Go to payment",
    "bk.intermediate": "Intermediate",
    "bk.language": "Language",
    "bk.min60": "60 minutes",
    "bk.myLessons": "My lessons",
    "bk.nextMonth": "Next month",
    "bk.note":
      "The booking is confirmed after payment. You can cancel up to 24 hours before.",
    "bk.pickDayErr": "Pick a booking day first",
    "bk.pickDayFirst": "Pick a day first",
    "bk.pickDayTime": "Pick a day and time",
    "bk.pickSlotErr": "Pick a lesson time",
    "bk.prevMonth": "Previous month",
    "bk.price": "Lesson price",
    "bk.reviews42": "42 reviews",
    "bk.selected": "Selected ",
    "bk.sent": "Booking request sent",
    "bk.sentBody":
      'The booking appears in "Upcoming lessons". To complete it, pay the lesson price ',
    "bk.subtitle": "Pick the day and time that suits you",
    "bk.teacherLabel": "Teacher: ",
    "bk.title": "Book a lesson with the teacher",
    "brand.full": "Practice English",
    "brand.short": "Yalla Practice",
    "c.content": "Course content",
    "c.demoToast":
      "Demo version, the real video link will be added from the dashboard",
    "c.enroll": "Enroll now",
    "c.freeFirst": "The first lesson is free to try.",
    "c.hw1": "Unit 1 homework",
    "c.hw1Due": "Due in 3 days",
    "c.hw2": "Tenses exercise",
    "c.lessonRating": "Lesson rating",
    "c.liExercises": "Exercises and homework after every lesson.",
    "c.liFollow": "Direct follow-up from the teacher.",
    "c.liHours": "hours in total.",
    "c.liLessons": "video lessons, ",
    "c.locked": "Locked lessons unlock after you enroll.",
    "c.notSubmitted": "Not submitted",
    "c.noteSaved": "Note saved",
    "c.notesHint":
      "Write your notes during the lesson, they are saved for you.",
    "c.notesPh": "My notes on this lesson...",
    "c.pageTitle": "Lesson page",
    "c.play": "Play",
    "c.price": "Course price",
    "c.quizSoon": "The quiz is coming in this version",
    "c.review1": "Very clear explanation, I learned a lot.",
    "c.review2": "The exercises after each lesson made a difference.",
    "c.saveNote": "Save note",
    "c.start": "Start lesson",
    "c.submitted": "Submitted",
    "c.tabHomework": "Homework",
    "c.tabNotes": "Notes",
    "c.tabOverview": "Overview",
    "c.tabReviews": "Reviews",
    "c.viewQuiz": "View quiz",
    "common.bookLesson": "Book a lesson",
    "common.cancel": "Cancel",
    "common.close": "Close",
    "common.confirmed": "Confirmed",
    "common.done": "Done",
    "common.edit": "Edit",
    "common.emailLabel": "Email",
    "common.joinLesson": "Join lesson",
    "common.lesson1": "lesson",
    "common.lessons": "lessons",
    "common.linkNotAdded": "Link not added yet",
    "common.linkNotAddedHint": "The teacher has not added the lesson link yet",
    "common.minutes": "min",
    "common.noCourses": "No courses",
    "common.remove": "Remove",
    "common.studentFallback": "Student",
    "common.upcoming": "Upcoming",
    "common.view": "View",
    "common.viewAll": "View all",
    "common.watch": "Watch",
    "f.course": "Course",
    "f.date": "Date",
    "f.email": "Email",
    "f.student": "Student",
    "f.time": "Time",
    "guard.noAccess": "This page is not available for your account",
    "land.aboutBody":
      "Practice English is an Egyptian platform that makes learning English simple: short lessons, real speaking practice, and a teacher who actually follows your progress.",
    "land.aboutTitle": "About us",
    "land.badge": "A complete learning platform",
    "land.coursesSub":
      "Courses from beginner to advanced, taught by certified teachers",
    "land.coursesTitle": "Latest courses",
    "land.cta": "Get started",
    "land.exam1d": "20 quick questions that place you from A1 to C1.",
    "land.exam1t": "Placement test",
    "land.exam2d":
      "A short quiz after every unit with instant marking and explanations.",
    "land.exam2t": "Unit quizzes",
    "land.exam3d":
      "A final exam that earns you a certified completion certificate.",
    "land.exam3t": "Certified exam",
    "land.examsSub": "Find your real level in minutes",
    "land.examsTitle": "Level tests",
    "land.f.cert": "Certificate",
    "land.f.exams": "Quizzes",
    "land.f.live": "Live lessons",
    "land.f.reports": "Reports",
    "land.f.video": "Video lessons",
    "land.h1a": "Learn English",
    "land.h1b": "the professional way",
    "land.heroSub":
      "A complete platform to build your English skills, and get ready for your future with a team of certified teachers.",
    "land.join": "Join the platform",
    "land.rep1d": "Watch hours, lessons completed, and how much you improved.",
    "land.rep1t": "Weekly report",
    "land.rep2d": "An analysis of listening, speaking and grammar.",
    "land.rep2t": "Strengths and weaknesses",
    "land.rep3d": "Shared automatically with your teacher to follow the plan.",
    "land.rep3t": "Teacher report",
    "land.reportsSub": "Track your level week by week",
    "land.reportsTitle": "Your progress reports",
    "land.rights": "All rights reserved",
    "land.stat.courses": "courses",
    "land.stat.rating": "platform rating",
    "land.stat.students": "students",
    "land.stat.teachers": "teachers",
    "land.tagline": "Together toward a better future",
    "land.teachersSub": "A team of certified English teachers",
    "land.teachersTitle": "Our teachers",
    "land.watch": "Watch intro",
    "login.badCreds": "Wrong email or password",
    "login.noRecord":
      "Signed in, but your account record was not found. Try again in a moment.",
    "login.forgotBody": "Passwords are set from a link Firebase sends to your email. Send your email to support and we will send you a reset link.",
    "login.forgotTitle": "Reset your password",
    "login.signupBody":
      "Self sign-up is not enabled in this version. Contact the admin to create your account, then sign in with your email and password.",
    "login.signupTitle": "Create a new account",
    "login.welcome": "Welcome, ",
    "login.wrongRolePrefix": "This account is registered as ",
    "nav.about": "About us",
    "nav.content": "Content",
    "nav.courses": "Courses",
    "nav.exams": "Exams",
    "nav.home": "Home",
    "nav.lessons": "Lessons",
    "nav.login": "Sign in",
    "nav.myCourses": "My courses",
    "nav.myProfile": "My profile",
    "nav.myStudents": "My students",
    "nav.payments": "Payments",
    "nav.reports": "Reports",
    "nav.settings": "Settings",
    "nav.students": "Students",
    "nav.teachers": "Teachers",
    "pay.alreadyPending": "You already have a pending request for this course",
    "pay.backDash": "Back to dashboard",
    "pay.cards": "Cards",
    "pay.chooseMethod": "Choose a payment method",
    "pay.complete": "Complete payment",
    "pay.copied": "Number copied",
    "pay.copy": "Copy",
    "pay.copyManual": "Copy the number manually",
    "pay.coursePrice": "Course price",
    "pay.details": "Payment details",
    "pay.directOff":
      "Direct online payment is not enabled, use the manual transfer",
    "pay.gatewayOff1": "The direct payment gateway (",
    "pay.gatewayOff2": ") is not enabled in this version.",
    "pay.gatewayOff3":
      "Use the manual transfer with InstaPay or Vodafone Cash, and admin activates the course after review.",
    "pay.needReceipt": "Upload the transfer receipt first",
    "pay.noNumber": "Payment number is not set, contact the admin",
    "pay.notSet": "— not set —",
    "pay.numberOf": "Number ",
    "pay.pageTitle": "Payments",
    "pay.receiptAlt": "Receipt",
    "pay.receiptAttached": "Receipt attached",
    "pay.receiptHint": "PNG or JPG, max 5 MB",
    "pay.receiptName": "Transfer receipt",
    "pay.requestNo": "Request number: ",
    "pay.reviewNote":
      'Your request is reviewed by admin within 24 hours. Once approved, enter this reference on the "Have a reference?" page to unlock your course.',
    "pay.haveCode": "Have a code? Open your course",
    "pay.buyer": "Student",
    "pay.sent": "Payment request sent",
    "pay.sentBody":
      'Your request reached admin and is reviewed within 24 hours. Once approved, enter this reference on the "Have a reference?" page to unlock your course.',
    "pay.sentBody2": "",
    "pay.serviceFee": "Service fee",
    "pay.step1a": "Transfer ",
    "pay.step1b": " to the number below.",
    "pay.step2a": "Take a screenshot of the transfer from ",
    "pay.step3": 'Upload it here and tap "I transferred".',
    "pay.subtitle": "Enrolling in ",
    "pay.tooBig": "Image is larger than 5 MB",
    "pay.total": "Total",
    "pay.transferTitle": "Transfer instructions",
    "pay.uploadReceipt": "Upload the transfer receipt",
    "pay.wallet": "Wallet",
    "pf.active": "Active",
    "pf.city": "City",
    "pf.currentPw": "Current password",
    "pf.devices": "Signed-in devices",
    "pf.email": "Email",
    "pf.emailTaken": "That email belongs to another account",
    "pf.enable": "Enable",
    "pf.fullName": "Full name",
    "pf.grade": "Grade level",
    "pf.jobTitle": "Job title",
    "pf.memberSince": "Member since ",
    "pf.nameRequired": "Name is required",
    "pf.newPw": "New password",
    "pf.notifSoon": "Notification settings are coming in this version",
    "pf.notifications": "Notifications",
    "pf.personalInfo": "Personal info",
    "pf.phone": "Phone number",
    "pf.pwHint": "At least 6 characters",
    "pf.pwFail": "Could not change the password",
    "pf.pwOffline": "Changing a password needs the Firebase Auth connection.",
    "pf.pwSignIn": "Sign in again, then change the password.",
    "pf.pwStudent": "Students sign in with a payment reference, so the account has no password.",
    "pf.pwUpdated": "Password updated",
    "pf.saveChanges": "Save changes",
    "pf.saved": "Changes saved",
    "pf.security": "Security",
    "pf.shortPw": "New password is too short",
    "pf.signOut": "Sign out",
    "pf.signOutAll": "Sign out of all devices",
    "pf.signOutAllHint": "Signs you out everywhere else",
    "pf.subtitle": "Your details and account",
    "pf.thisBrowser": "This browser only",
    "pf.twoStep": "Two-step verification",
    "pf.twoStepOff": "Not enabled, coming soon",
    "pf.twoStepSoon": "Two-step verification is coming soon",
    "pf.updatePw": "Update password",
    "pf.wrongPw": "Current password is wrong",
    "pm.bankCard": "Bank card",
    "pm.instant": "Instant transfer",
    "pm.instapay": "InstaPay",
    "pm.paypal": "PayPal",
    "pm.paypalHint": "Send to our PayPal account",
    "pm.visa": "Visa / Mastercard",
    "pm.vodafone": "Vodafone Cash",
    "pm.wallet": "Mobile wallet",
    "role.admin": "Admin",
    "role.adminLong": "Platform admin",
    "role.adminTitle": "Admin sign in",
    "role.student": "Student",
    "role.studentTitle": "Student sign in",
    "role.teacher": "Teacher",
    "role.teacherTitle": "Teacher sign in",
    "shell.menu": "Menu",
    "shell.noNotifications": "No new notifications",
    "shell.notifications": "Notifications",
    "shell.profile": "Profile",
    "shell.sectionPrefix": "The ",
    "shell.signOut": "Sign out",
    "shell.signedOut": "Signed out",
    "shell.soonToast": "is coming in this version",
    "st.approved": "Approved",
    "st.bannerFoot": "The course activates once the admin approves.",
    "st.bannerMethod": "via ",
    "st.bannerTitle": "Your payment is under review.",
    "st.complete": "% complete",
    "st.enrollToStart": "Enroll in a course to get started",
    "st.hi": "Hi ",
    "st.latestLessons": "Latest lessons",
    "st.myCourses": "My courses",
    "st.newBooking": "New booking",
    "st.pendingConfirm": "Waiting for the teacher",
    "bk.phoneLabel": "WhatsApp number",
    "bk.phoneHint": "The session link goes there",
    "bk.phoneBad": "Enter a valid number (digits only)",
    "td.waSend": "WhatsApp",
    "td.waNoPhone": "No number saved, WhatsApp will ask you to pick a contact",
    "td.waNoPhoneHint": "WhatsApp opens and you pick the contact",
    "td.phoneAdd": "Add number",
    "td.phoneEdit": "Student number",
    "td.phoneTitle": "Student WhatsApp number",
    "td.phoneBody": "The WhatsApp button sends the session to this number.",
    "td.phoneLabel": "Phone number",
    "td.phoneSave": "Save number",
    "td.phoneBad": "The number must be 8 to 15 digits",
    "td.phoneSaved": "Number saved",
    "td.phoneCleared": "Number removed",
    "q.phone": "WhatsApp number",
    "q.phoneHint": "So the session link reaches you on WhatsApp (optional)",
    "q.phoneBad": "The number must be 8 to 15 digits",
    "wa.intro": "English session with Yalla — ",
    "wa.link": "Session link:",
    "st.noUpcoming": "No upcoming lessons",
    "st.notActive": "Not active",
    "st.rejected": "Rejected",
    "st.statCourses": "Courses",
    "st.statExams": "Exams",
    "st.statLessonsDone": "Lessons completed",
    "st.statTasks": "Tasks done",
    "st.subtitle": "Have a productive day of learning",
    "st.underReview": "Under review",
    "st.upcoming": "Upcoming lessons",
    "st.viewAll": "View all courses ",
    "sync.connecting": "Connecting to Firebase…",
    "sync.connectingSub": "Preparing shared data",
    "sync.errLoad": "Could not load the Firebase SDK",
    "sync.errSdk": "Firebase SDK not loaded",
    "sync.error": "Could not connect to Firebase",
    "sync.errorSub": "Running locally until the connection is back",
    "sync.local": "Local data",
    "sync.localSub": "Data is saved on this device only",
    "sync.denied": "Blocked collections",
    "sync.online": "Connected to Firebase",
    "sync.onlineSub": "Data is shared across all devices",
    "t.cancelEdit": "Cancel edit",
    "t.createSession": "Create session",
    "t.extVideo": "This video is hosted on an external link",
    "t.fileTooBig": "File is too large, max 2 MB",
    "t.introTitle": "Intro video",
    "t.linkHttp": "The link must start with http",
    "t.linkReady": "Link ready",
    "t.linkSaved": "Video link saved",
    "t.meetLinkHttp": "The lesson link must start with http",
    "t.meetLinkLabel": "Lesson link (Meet / Zoom)",
    "t.myPublicPage": "View my public page",
    "t.needLink": "Add a video link first",
    "t.noLink": "No link",
    "t.noSessions": "No sessions yet",
    "t.noVideoYet": "You have not added an intro video yet",
    "t.openVideo": "Open video",
    "t.pickDateTime": "Pick a date and time",
    "t.removeVideo": "Remove video",
    "t.saveEdit": "Save changes",
    "t.saveLink": "Save link",
    "t.sessionCreated": "Session created",
    "t.sessionUpdated": "Session updated",
    "t.storageFull": "Browser storage is full, use a link instead",
    "t.teacherNotFound": "Teacher not found",
    "t.videoFileLabel": "Or upload a video from your device (MP4, max 2 MB)",
    "t.videoLinkLabel": "Video link (YouTube / Vimeo / MP4)",
    "t.videoLive": "Your video is live on your profile",
    "t.videoRemoved": "Video removed",
    "t.videoUploaded": "Video uploaded",
    "td.hi": "Hi ",
    "td.myCourses": "My courses",
    "td.noBookings": "No bookings yet",
    "td.recentBookings": "Recent bookings",
    "td.sessionsCard": "Live lesson sessions",
    "td.statCourses": "My courses",
    "td.statEarnings": "Total earnings",
    "td.statStudents": "My students",
    "td.statWeek": "Lessons this week",
    "td.subtitle": "Keep delivering a great learning experience",
    "td.videoCard": "Intro video",
    "td.week": "This week",
    "teacher.defaultTitle": "English teacher",
    "teacher.done": "Done",
    "th.action": "Action",
    "th.amount": "Amount",
    "th.course": "Course",
    "th.level": "Level",
    "th.method": "Method",
    "th.price": "Price",
    "th.rating": "Rating",
    "th.receipt": "Receipt",
    "th.status": "Status",
    "th.students": "Students",
    "tp.about": "About the teacher",
    "tp.backHome": "Back to home",
    "tp.courses": "Courses by this teacher",
    "tp.defaultBio": "A certified teacher on Practice English.",
    "tp.editPage": "Edit my page",
    "tp.noCourses": "No published courses",
    "tp.noVideo": "The teacher has not uploaded an intro video yet.",
    "tp.reviews": "reviews",
    "tp.statCoursesWord": "courses",
    "tp.statStudentsWord": "students",
    "tp.uploadFromDash": "Upload the video from your dashboard",
    "unit.egp": "EGP",
    "lang.toEn": "Switch to English",
    "lang.toAr": "Switch to Arabic",
    "common.demo": "Demo",
    "common.notAvailable": "This content isn't available",
    "exam.title": "Placement test",
    "exam.q": "Question {n} of {total}",
    "exam.choose": "Choose the correct answer",
    "exam.next": "Next",
    "exam.finish": "See my result",
    "exam.correct": "Correct",
    "exam.wrong": "The right answer is highlighted",
    "exam.resultTitle": "Your English level",
    "exam.score": "You got {s} out of {t} right",
    "exam.level.A1": "Beginner: you understand basic words and sentences.",
    "exam.level.A2": "Elementary: you handle simple everyday situations.",
    "exam.level.B1":
      "Intermediate: you talk about familiar topics and follow simple texts.",
    "exam.level.B2":
      "Upper intermediate: you speak fairly fluently and follow complex texts.",
    "exam.level.C1": "Advanced: you use English flexibly for work and study.",
    "exam.retake": "Retake the test",
    "exam.saved": "Result saved to your account",
    "exam.signupCta": "Create an account and start at your level",
    "exam.toDash": "Go to my dashboard",
    "exam.backHome": "Home",
    "exam.lastResult": "Last test result",
    "exam.take": "New test",
    "exam.none": "You haven't taken the test yet",
    "auth.backHome": "Back to home",
    "q.title": "Have a payment reference?",
    "q.sub":
      "Enter your email and the reference number from your transfer, and your course opens.",
    "q.email": "Email",
    "q.code": "Payment reference",
    "q.codePh": "The number from your transfer",
    "q.submit": "Open my course",
    "q.fillAll": "Enter your email and reference",
    "q.badEmail": "That email doesn't look right",
    "js.title": "Session",
    "js.join": "Join session",
    "js.notYet": "Room not open yet",
    "js.opensAt": "The room opens 15 minutes before the session",
    "js.ended": "This session has ended",
    "js.notFound": "Booking not found",
    "js.guestTitle": "Join your session",
    "js.guestBody": "Enter your email and the payment reference you booked with, and the room opens.",
    "js.guestEnter": "Open the room",
    "js.waitStudent": "Waiting for the student",
    "js.waitNone": "The student has not joined yet",
    "js.waitEnd": "Close the session",
    "js.waitMore": "Wait 5 more minutes",
    "js.waitClosed": "The session is closed",
    "js.studentIn": "The student joined",
    "js.teacherOpened": "The teacher opened the session",
    "js.openNow": "Open the session",
    "js.refLabel": "Payment reference",
    "js.with": "with",
    "js.teacherLink": "Teacher's link (if any)",
    "js.note": "The room runs in your browser. Nothing to install.",
    "js.openedTitle": "Your teacher opened the session",
    "js.subtitle": "A video call in your browser, nothing to install",
    "q.welcome": "Welcome ",
    "q.refMissing": "That reference isn't found, check with admin",
    "q.refEmail": "That reference isn't registered to this email",
    "q.refPending":
      "This payment is still under review, wait for admin approval",
    "q.refRejected": "This payment was rejected, contact admin",
    "nav.haveCode": "Have a reference?",
    "buy.title": "Your details",
    "buy.sub":
      "Enter your name and email and we continue to payment. No password: the payment reference unlocks the course.",
    "buy.name": "Name",
    "buy.namePh": "Your full name",
    "buy.email": "Email",
    "buy.continue": "Continue to payment",
    "buy.fillAll": "Enter your name and email",
    "buy.badEmail": "That email doesn't look right",
    "buy.youAreBuying": "You are enrolling in",
    "buy.session": "Session with ",
    "buy.note":
      "After you transfer and upload the receipt, admin reviews the payment. The payment reference unlocks your course.",
    "sl.pickTitle": "Pick a time",
    "sl.pickSub": "Pick a day and an hour. Taken slots show as closed.",
    "sl.free": "Free",
    "sl.taken": "Taken",
    "sl.noHours": "This teacher hasn't set their hours yet",
    "sl.continue": "Continue to booking",
    "sl.pickFirst": "Pick a time first",
    "sl.chosen": "Your chosen time",
    "sl.change": "Change time",
    "sl.noSlots": "No free times on that day",
    "sl.needSlot": "Pick a time on the teacher page first",
    "pay.reference": "Payment / transfer reference",
    "pay.referencePh": "The number from your transfer message",
    "pay.referenceHint":
      "This is what unlocks your course after admin reviews the payment.",
    "pay.needReference": "Enter the payment reference first",
    "pay.refTaken": "That reference is already registered, check the transfer",
    "ad.reference": "Reference",
    "ad.refDup": "That reference is already registered to another student",
    "ad.addManual": "Record a payment manually",
    "ad.manualHint":
      "If a student paid outside the platform and sent you the reference, record it here and the course opens right away.",
    "ad.manualName": "Student name",
    "ad.manualEmail": "Student email",
    "ad.manualRef": "Reference",
    "ad.manualAmount": "Amount",
    "ad.manualMethod": "Method",
    "ad.manualCourse": "Course",
    "ad.manualSave": "Record payment",
    "ad.manualDone": "Payment recorded, course unlocked",
    "tc.title": "Teachers",
    "tc.sub":
      "Any teacher you add here appears on the site right away, and their hours drive the booking slots.",
    "tc.add": "Add teacher",
    "tc.edit": "Edit",
    "tc.save": "Save",
    "tc.cancel": "Cancel",
    "tc.name": "Name",
    "tc.specialty": "Specialty",
    "tc.price": "Session price",
    "tc.video": "Intro video",
    "tc.videoLink": "Video link (YouTube / Vimeo)",
    "tc.videoFile": "Or upload a small video (2 MB)",
    "tc.videoDrive": "Google Drive link",
    "tc.videoDriveHint": "Paste the Drive share link (file/d/…/view or open?id=…)",
    "tc.badDrive": "That link is not a Google Drive file",
    "tc.hours": "Weekly available hours",
    "tc.hoursHint": "Tick the hours you teach. These are what students see.",
    "tc.loginHint": "Teacher sign-in uses the email and a password held in Firebase Auth. No password is stored in the app.",
    "tc.loginManual": "Firebase is not connected — create the teacher's login in the Firebase console",
    "tc.empty": "No teachers yet",
    "tc.saved": "Teacher saved",
    "tc.authCreated": "Teacher sign-in account created",
    "tc.authExists":
      "A sign-in account already uses this email — use Change password instead",
    "tc.authWeak": "Password is too weak, use at least 6 characters",
    "tc.authFail": "Could not create the sign-in account",
    "tc.changePass": "Change password",
    "tc.passChanged": "Teacher password changed",
    "tc.resetPass": "Reset password",
    "tc.resetSent": "We sent a password reset email to the teacher's address",
    "tc.passFail":
      "Could not change the password — the account is missing in Firebase Auth or the old password changed",
    "tc.passSame": "The new password is the same as the old one",
    "tc.needName": "Enter the teacher's name",
    "tc.needPrice": "Enter the session price",
    "tc.needHours": "Tick at least one hour",
    "tc.videoLive": "Intro video is live",
    "tc.noVideo": "No video yet",
    "tc.days": "days available",
    "tc.email": "Teacher email",
    "tc.password": "Password",
    "tc.passwordKeep": "Leave as is",
    "tc.needEmail": "Enter the teacher's email",
    "tc.needPassword": "Enter a password for the teacher",
    "tc.emailTaken": "That email is already used by another account",
    "tc.passwordHint":
      "Copy the email and password and send them to the teacher yourself. Nothing is sent automatically.",
    "auth.staffTitle": "Admin & teacher sign in",
    "login.studentsNoLogin":
      'This screen is for admin and teachers only. Students sign in from "Have a reference?".',
    "td.hoursCard": "My weekly hours",
    "td.saveHours": "Save hours",
    "td.hoursSaved": "Hours updated",
    "td.bookSession": "Schedule a session",
    "td.myStudentsHint": "Students who booked with you. Schedule a session with them, or remove an account created by mistake.",
    "td.scheduledPending": "Booked. It stays pending until you open the session at its time.",
    "td.myStudentsList": "My students",
    "td.noStudentsYet": "No student has booked with you yet",
    "td.scheduleBadTime": "Pick a date and time first",
    "td.scheduleBtn": "Confirm booking",
    "td.scheduleDone": "Session booked",
    "td.scheduleHint": "The session opens in the platform 15 minutes before it starts, and the student finds it in their bookings.",
    "td.schedulePast": "That time has passed, pick a future one",
    "td.scheduleTaken": "You already have a booking at that time",
    "td.scheduleTitle": "Schedule a session with",
    "td.sessionTitle": "Session",
    "td.studentSessions": "Sessions",
    "td.openSessionBtn": "Create session",
    "td.sessionOpened": "Session opened. The student sees a notice in the platform.",
    "td.notYetShort": "Not open yet",
    "td.endedShort": "Time passed",
  },
};

const LANG_KEY = "ype_lang";
let LANG = (function () {
  try {
    return localStorage.getItem(LANG_KEY) === "en" ? "en" : "ar";
  } catch (e) {
    return "ar";
  }
})();

// t('key') أو t('key', { x: value }) لاستبدال {x} داخل النص
function t(key, vars) {
  const pack = I18N[LANG] || I18N.ar;
  let s = pack[key];
  if (s == null) s = I18N.ar[key];
  if (s == null) return key;
  if (vars)
    s = s.replace(/\{(\w+)\}/g, (m, g) => (vars[g] == null ? m : vars[g]));
  return s;
}

// اتجاه الصفحة ولغتها
function applyDir() {
  const html = document.documentElement;
  html.lang = LANG;
  html.dir = LANG === "ar" ? "rtl" : "ltr";
  document.title =
    LANG === "ar"
      ? "يلا Yalla | Practice English"
      : "Practice English | Learn English Online";
}

// النصوص الثابتة في index.html: data-i18n / data-i18n-ph / data-i18n-aria
function applyStaticI18n() {
  $$("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  $$("[data-i18n-ph]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
  });
  $$("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
  });
  $$("[data-i18n-title]").forEach((el) => {
    el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
  });
}

// زر التبديل: بيعرض اللغة التانية
function langButtonHTML() {
  const other = LANG === "ar" ? "EN" : "ع";
  const label = t(LANG === "ar" ? "lang.toEn" : "lang.toAr");
  return (
    '<button class="lang-btn" type="button" onclick="toggleLang()" title="' +
    label +
    '" aria-label="' +
    label +
    '">' +
    other +
    "</button>"
  );
}
function renderLangButtons() {
  $$("[data-lang-btn]").forEach((el) => {
    el.innerHTML = langButtonHTML();
  });
}

function setLang(lang) {
  LANG = lang === "en" ? "en" : "ar";
  try {
    localStorage.setItem(LANG_KEY, LANG);
  } catch (e) {}
  applyDir();
  applyStaticI18n();
  renderLangButtons();
  router();
}

function toggleLang() {
  setLang(LANG === "ar" ? "en" : "ar");
}

/* ============================================================
   YALLA PRACTICE ENGLISH — منطق الموقع
   ملف واحد، بدون أي أدوات بناء. الترتيب:
   1) أدوات مساعدة        2) طبقة البيانات (localStorage)
   3) بيانات تجريبية      4) التوجيه (router)
   5) الصفحة الرئيسية     6) تسجيل الدخول
   7) لوحة الطالب         8) لوحة المدرس       9) لوحة الإدارة
   10) صفحة الدرس         11) الحجز            12) الدفع
   13) الملف الشخصي       14) الإقلاع
   ============================================================ */

/* ============================================================
   1) أدوات مساعدة — Helpers
   ============================================================ */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// حماية من إدخال HTML في النصوص
function esc(s) {
  return String(s == null ? "" : s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}

// أيقونة SVG من المخزن (بمقاس افتراضي 18)
// أيقونات معناها اتجاه (بتنعكس في الإنجليزية)
const DIR_ICONS = [
  "arrow-left",
  "arrow-right",
  "chevron-left",
  "chevron-right",
  "logout",
];
function icon(name, cls = "") {
  const flip = DIR_ICONS.indexOf(name) > -1 ? " icon-dir" : "";
  return `<svg class="${cls}${flip}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-${name}"/></svg>`;
}

const AR_MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];
const EN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const AR_DAYS = [
  "الأحد",
  "الإثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
  "السبت",
];
const EN_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const AR_DAYS_SHORT = [
  "أحد",
  "إثنين",
  "ثلاثاء",
  "أربعاء",
  "خميس",
  "جمعة",
  "سبت",
];
const EN_DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// الشهور والأيام حسب اللغة الحالية
const months = () => (LANG === "en" ? EN_MONTHS : AR_MONTHS);
const days = () => (LANG === "en" ? EN_DAYS : AR_DAYS);
const daysShort = () => (LANG === "en" ? EN_DAYS_SHORT : AR_DAYS_SHORT);

const fmtNum = (n) => Number(n || 0).toLocaleString("en-US");
const money = (n) => fmtNum(n) + (LANG === "en" ? " EGP" : " ج.م");

function fmtDate(iso) {
  const d = new Date(iso);
  if (LANG === "en")
    return `${EN_MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  return `${d.getDate()} ${AR_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
function fmtTime(iso) {
  let h = new Date(iso).getHours();
  const m = String(new Date(iso).getMinutes()).padStart(2, "0");
  const suffix =
    h >= 12 ? (LANG === "en" ? "PM" : "م") : LANG === "en" ? "AM" : "ص";
  h = h % 12 || 12;
  return `${h}:${m} ${suffix}`;
}
// '17:30' → '05:30 م' / '5:30 PM'
function timeLabel(hhmm) {
  const p = String(hhmm || "").split(":");
  const H = Number(p[0] || 0),
    M = Number(p[1] || 0);
  const suffix =
    H >= 12 ? (LANG === "en" ? "PM" : "م") : LANG === "en" ? "AM" : "ص";
  const h12 = H % 12 || 12;
  return `${h12}:${String(M).padStart(2, "0")} ${suffix}`;
}
const uid = (p = "id") =>
  p +
  "-" +
  Math.random().toString(36).slice(2, 9) +
  Date.now().toString(36).slice(-3);

// توست
function toast(msg, type = "") {
  const wrap = $("#toastWrap");
  const el = document.createElement("div");
  el.className = "toast" + (type ? " toast--" + type : "");
  el.innerHTML =
    icon(type === "err" ? "alert" : "check-circle") +
    `<span>${esc(msg)}</span>`;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(8px)";
  }, 2600);
  setTimeout(() => el.remove(), 3000);
}

// مودال
function openModal(html) {
  $("#modalBox").innerHTML = html;
  $("#modal").classList.add("open");
}
function closeModal() {
  $("#modal").classList.remove("open");
}
$("#modal").addEventListener("click", (e) => {
  if (e.target.id === "modal") closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

/* ============================================================
   2) طبقة البيانات — Data layer (localStorage)
   كل الوصول للبيانات يمر من هنا فقط.
   للترحيل إلى Firebase لاحقًا: استبدل جسم كل دالة بنداء Firestore
   (وأضف async/await)، والواجهة لن تحتاج أي تعديل.
   ============================================================ */
const DB_KEY = "ype_db_v1";

const Data = {
  _db: null,

  _load() {
    if (this._db) return this._db;
    try {
      const raw = localStorage.getItem(DB_KEY);
      this._db = raw ? JSON.parse(raw) : null;
    } catch (e) {
      this._db = null;
    }
    if (!this._db) {
      let fbOn = false;
      try {
        fbOn = !!(typeof Sync !== "undefined" && Sync.enabled);
      } catch (e) {
        fbOn = false;
      }
      // مع Firebase: نبدأ فاضي، من غير Firebase: البيانات التجريبية زي الأول
      this._db = fbOn
        ? {
            version: 2,
            users: [],
            courses: [],
            bookings: [],
            payments: [],
            results: [],
            settings: {},
          }
        : seedData();
      this._save();
    } else {
      // ترقية بيانات قديمة: فيديو المدرس + رابط المحاضرة
      this._db.users.forEach((u) => {
        if (u.role === "teacher" && u.video === undefined) u.video = null;
      });
      this._db.bookings.forEach((b) => {
        if (b.meetLink === undefined) b.meetLink = "";
      });
      this._db.results = this._db.results || [];
      // رقم العملية بقى هو مفتاح الدخول
      (this._db.payments || []).forEach((p) => {
        if (p.reference === undefined) p.reference = "";
        if (p.userEmail === undefined) p.userEmail = "";
      });
      // ترقية v1 → v2: بيانات النسخة القديمة كلها تجريبية، نثبّت العلم على السجلات
      if (!this._db.version || this._db.version < 2) {
        ["users", "courses", "bookings", "payments"].forEach((k) => {
          (this._db[k] || []).forEach((r) => {
            if (r.demo === undefined) r.demo = true;
          });
        });
        this._db.version = 2;
        this._saveLocal();
      }
    }
    return this._db;
  },
  _save() {
    this._saveLocal();
    _pushSoon(); // لو Firebase متفعّل: نرفع التغيير في الخلفية
  },
  _saveLocal() {
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(this._db));
    } catch (e) {
      console.warn("تعذر الحفظ في المتصفح", e);
    }
  },
  reset() {
    this._db = seedData();
    this._save();
  },

  /* --- المستخدمون --- */
  getUsers() {
    return this._load().users.slice();
  },
  getUser(id) {
    return this._load().users.find((u) => u.id === id) || null;
  },
  getUserByEmail(mail) {
    const m = String(mail || "")
      .trim()
      .toLowerCase();
    return (
      this._load().users.find(
        (u) => String(u.email || "").toLowerCase() === m,
      ) || null
    );
  },
  saveUser(user) {
    const db = this._load();
    // مفيش كلمة مرور بتتخزن في سجل المستخدم — Firebase Auth هو المكان الوحيد
    const rec = Object.assign({}, user);
    delete rec.password;
    delete rec.pass;
    const i = db.users.findIndex((u) => u.id === rec.id);
    if (i > -1) db.users[i] = rec;
    else db.users.push(rec);
    this._save();
    return rec;
  },
  updateUser(id, patch) {
    const db = this._load();
    const u = db.users.find((x) => x.id === id);
    if (!u) return null;
    // حتى لو حد نادى updateUser بكلمة مرور، مبتوصلش للسجل
    const clean = Object.assign({}, patch);
    delete clean.password;
    delete clean.pass;
    Object.assign(u, clean);
    this._save();
    return u;
  },
  deleteUser(id) {
    const db = this._load();
    db.users = db.users.filter((u) => u.id !== id);
    this._save();
  },
  // كل السجلات اللي بتخص الطالب ده: الدفعات بمفاتيحه، والحجوزات، والنتائج، وحسابه
  studentFootprint(row) {
    const db = this._load();
    const uid = row && row.userId ? String(row.userId) : "";
    const mail = String((row && row.email) || "").trim().toLowerCase();
    const tel = String((row && row.phone) || "").replace(/\D+/g, "");
    const isMe = (x) => {
      if (!x) return false;
      if (uid && (x.userId === uid || x.id === uid)) return true;
      if (mail && String(x.userEmail || x.email || "").trim().toLowerCase() === mail)
        return true;
      if (tel && String(x.phone || "").replace(/\D+/g, "") === tel) return true;
      return false;
    };
    const payments = (db.payments || []).filter(isMe);
    const bookingIds = {};
    payments.forEach((p) => {
      if (p && p.bookingId) bookingIds[p.bookingId] = true;
    });
    const bookings = (db.bookings || []).filter(
      (b) => isMe(b) || (b && b.id && bookingIds[b.id]),
    );
    const results = (db.results || []).filter(isMe);
    // سجل الحساب بيتشال بس لو طالب، ومش لو حساب محمي (أدمن/مدرس/اللي داخل)
    const prot = protectedAccounts();
    const users = (db.users || []).filter((u) => {
      if (!isMe(u)) return false;
      if (u.role !== "student") return false;
      if (u.id && prot.ids[String(u.id)]) return false;
      const m = String(u.email || "").trim().toLowerCase();
      if (m && prot.mails[m]) return false;
      return true;
    });
    return { payments: payments, bookings: bookings, results: results, users: users };
  },
  // حذف كامل: مش إخفاء. مفيش أي سجل بيفضل للطالب ده
  purgeStudent(row) {
    if (isProtectedRow(row)) {
      return { refused: true, payments: 0, bookings: 0, results: 0, users: 0 };
    }
    const f = this.studentFootprint(row);
    const db = this._load();
    const idMap = (list) => {
      const m = {};
      list.forEach((x) => {
        if (x && x.id) m[x.id] = true;
      });
      return m;
    };
    const pIds = idMap(f.payments);
    const bIds = idMap(f.bookings);
    const rIds = idMap(f.results);
    const uIds = idMap(f.users);
    db.payments = (db.payments || []).filter((x) => !pIds[x.id]);
    db.bookings = (db.bookings || []).filter((x) => !bIds[x.id]);
    db.results = (db.results || []).filter((x) => !rIds[x.id]);
    db.users = (db.users || []).filter((x) => !uIds[x.id]);
    const keys = studentRowKeys(row || {});
    const hidden = (db.settings && db.settings.hiddenStudents) || [];
    if (hidden.length) {
      db.settings.hiddenStudents = hidden.filter((k) => keys.indexOf(k) === -1);
    }
    this._save();
    return {
      payments: f.payments.length,
      bookings: f.bookings.length,
      results: f.results.length,
      users: f.users.length,
    };
  },

  /* --- الدورات --- */
  getCourses() {
    return this._load().courses.slice();
  },
  getCourse(id) {
    return this._load().courses.find((c) => c.id === id) || null;
  },
  saveCourse(c) {
    const db = this._load();
    const i = db.courses.findIndex((x) => x.id === c.id);
    if (i > -1) db.courses[i] = c;
    else db.courses.push(c);
    this._save();
    return c;
  },

  /* --- طلبات الدفع --- */
  getPayments() {
    return this._load().payments.slice();
  },
  addPaymentRequest(req) {
    const db = this._load();
    const row = Object.assign(
      {
        id: uid("pay"),
        status: "pending",
        createdAt: new Date().toISOString(),
        reviewedAt: null,
      },
      req,
    );
    db.payments.unshift(row);
    this._save();
    return row;
  },
  // موافقة الإدارة = الدفع يتقبل، والكورس يتفتح لصاحب الإيميل، ورقم العملية يبقى مفتاح الدخول
  approvePayment(id) {
    const db = this._load();
    const p = db.payments.find((x) => x.id === id);
    if (!p) return { error: "missing" };
    // الرقم الواحد مينفعش يفتح لكذا طالب
    const dup = db.payments.find(
      (x) =>
        x.id !== p.id &&
        x.status === "approved" &&
        this.normRef(x.reference) === this.normRef(p.reference),
    );
    if (
      dup &&
      String(dup.userEmail || "").toLowerCase() !==
        String(p.userEmail || "").toLowerCase()
    ) {
      return { error: "duplicate", dup: dup };
    }
    p.status = "approved";
    p.reviewedAt = new Date().toISOString();

    let u = p.userId ? db.users.find((x) => x.id === p.userId) : null;
    if (!u && p.userEmail)
      u = db.users.find(
        (x) =>
          String(x.email || "").toLowerCase() ===
          String(p.userEmail).toLowerCase(),
      );
    if (u) {
      u.status = "active";
      p.userId = u.id;
      if (!p.userEmail) p.userEmail = u.email;
      if (p.courseId) {
        u.courses = u.courses || [];
        if (!u.courses.includes(p.courseId)) u.courses.push(p.courseId);
        u.progress = u.progress || {};
        if (u.progress[p.courseId] == null) u.progress[p.courseId] = 0;
      }
    }
    if (p.bookingId) {
      const b = db.bookings.find((x) => x.id === p.bookingId);
      if (b) {
        b.status = "upcoming";
        if (u) b.userId = u.id;
      }
    }
    this._save();
    return { payment: p, user: u };
  },
  rejectPayment(id) {
    const db = this._load();
    const p = db.payments.find((x) => x.id === id);
    if (!p) return null;
    p.status = "rejected";
    p.reviewedAt = new Date().toISOString();
    if (p.bookingId) {
      const b = db.bookings.find((x) => x.id === p.bookingId);
      if (b) b.status = "cancelled";
    }
    this._save();
    return p;
  },
  hasPendingPayment(userId, email) {
    const mail = String(email || "")
      .trim()
      .toLowerCase();
    return this._load().payments.some(
      (p) =>
        p.status === "pending" &&
        (p.userId === userId ||
          (mail && String(p.userEmail || "").toLowerCase() === mail)),
    );
  },

  /* --- الحجوزات --- */
  getBookings(userId) {
    const all = this._load().bookings.slice();
    return userId ? all.filter((b) => b.userId === userId) : all;
  },
  // رقم العملية اللي بيفتح المحتوى لصاحب الحجز (مفتاح نسخة الجلسات)
  studentRef(userId, email) {
    const db = this._load();
    const uid = String(userId || "");
    const mail = String(email || "").trim().toLowerCase();
    const ok = (p) => p && p.status === "approved" && p.reference;
    const byId = uid
      ? (db.payments || []).find((p) => ok(p) && p.userId === uid)
      : null;
    if (byId) return this.normRef(byId.reference);
    const u = uid ? (db.users || []).find((x) => x.id === uid) : null;
    const m = String((u && u.email) || mail || "").trim().toLowerCase();
    const byMail = m
      ? (db.payments || []).find(
          (p) => ok(p) && String(p.userEmail || "").trim().toLowerCase() === m,
        )
      : null;
    return byMail ? this.normRef(byMail.reference) : "";
  },
  // كاش جلسات الطالب (بتتقرأ من studentSessions/<رقم العملية>)
  sessionsKey(ref) {
    return "ype_sessions_" + String(ref || "");
  },
  getSessions(ref) {
    if (!ref) return [];
    try {
      const list = JSON.parse(localStorage.getItem(this.sessionsKey(ref)) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  },
  saveSessions(ref, list) {
    if (!ref) return;
    try {
      localStorage.setItem(this.sessionsKey(ref), JSON.stringify(list || []));
    } catch (e) {
      /* مفيش مساحة */
    }
  },
  addBooking(b) {
    const db = this._load();
    const row = Object.assign(
      {
        id: uid("bk"),
        status: "upcoming",
        createdAt: new Date().toISOString(),
      },
      b,
    );
    db.bookings.push(row);
    this._save();
    return row;
  },
  updateBooking(id, patch) {
    const db = this._load();
    const b = db.bookings.find((x) => x.id === id);
    if (!b) return null;
    Object.assign(b, patch);
    this._save();
    return b;
  },
  /* --- الدخول برقم العملية --- */
  normRef(r) {
    return String(r || "")
      .trim()
      .toUpperCase()
      .replace(/[\s\-]+/g, "");
  },
  findPaymentByRef(ref) {
    const r = this.normRef(ref);
    if (!r) return null;
    return (
      this._load().payments.find((p) => this.normRef(p.reference) === r) || null
    );
  },
  // الرقم مستخدم في دفعة تانية؟
  refTaken(ref, exceptId) {
    const p = this.findPaymentByRef(ref);
    return !!(p && p.id !== exceptId);
  },
  // دخول الطالب: إيميل + رقم عملية متقبل
  useReference(email, ref) {
    const mail = String(email || "")
      .trim()
      .toLowerCase();
    const r = this.normRef(ref);
    if (!r) return { ok: false, reason: "missing" };
    const p = this._load().payments.find(
      (x) => this.normRef(x.reference) === r,
    );
    if (!p) return { ok: false, reason: "missing" };
    const pMail = String(p.userEmail || "").toLowerCase();
    if (pMail && pMail !== mail) return { ok: false, reason: "email" };
    if (p.status === "rejected") return { ok: false, reason: "rejected" };
    if (p.status === "pending") return { ok: false, reason: "pending" };
    const u = this._load().users.find(
      (x) => String(x.email || "").toLowerCase() === mail,
    );
    if (!u) return { ok: false, reason: "email" };
    return { ok: true, user: u, course: p.courseId || "" };
  },
  // الطالب بيتعمل عند الدفع (اسم + إيميل) من غير كلمة مرور
  ensureStudent(name, email) {
    const mail = String(email || "").trim();
    const found = this.getUserByEmail(mail);
    if (found) {
      if (name && found.name !== name) {
        found.name = name;
        this._save();
      }
      return found;
    }
    return this.saveUser({
      id: uid("u"),
      name: name,
      email: mail,
      role: "student",
      status: "pending",
      courses: [],
      progress: {},
      phone: "",
      city: "",
      grade: "",
      joined: new Date().toISOString(),
      demo: false,
    });
  },
  // دفعة يدوية: الطالب حوّل بره المنصة وبعت رقم العملية
  addManualPayment(o) {
    const p = this.addPaymentRequest({
      userId: o.userId || null,
      userName: o.userName,
      userEmail: o.userEmail,
      courseId: o.courseId || "",
      courseTitle: o.courseTitle || "",
      teacherId: o.teacherId || "",
      method: o.method || "instapay",
      amount: Number(o.amount) || 0,
      reference: o.reference,
      receipt: null,
      manual: true,
    });
    return this.approvePayment(p.id);
  },

  /* --- نتائج اختبار تحديد المستوى --- */
  getResults(userId) {
    const all = (this._load().results || [])
      .slice()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return userId ? all.filter((r) => r.userId === userId) : all;
  },
  addResult(r) {
    const db = this._load();
    db.results = db.results || [];
    const row = Object.assign({ id: uid("res") }, r);
    db.results.push(row);
    this._save();
    return row;
  },

  /* --- المدرسون --- */
  getTeachers() {
    return this._load().users.filter((u) => u.role === "teacher");
  },
  updateTeacher(id, patch) {
    const db = this._load();
    const u = db.users.find((x) => x.id === id);
    if (!u) return null;
    Object.assign(u, patch);
    this._save();
    return u;
  },

  /* --- الإعدادات (أرقام الدفع وغيرها) --- */
  getSettings() {
    return Object.assign({}, this._load().settings);
  },
  saveSettings(patch) {
    const db = this._load();
    db.settings = Object.assign(db.settings || {}, patch);
    this._save();
    return db.settings;
  },

  /* --- الجلسة --- */
  getSession() {
    try {
      return JSON.parse(localStorage.getItem("ype_session") || "null");
    } catch (e) {
      return null;
    }
  },
  setSession(user, remember) {
    const s = {
      id: user.id,
      role: user.role,
      name: user.name,
      email: user.email,
      at: Date.now(),
    };
    localStorage.setItem("ype_session", JSON.stringify(s));
    if (remember) localStorage.setItem("ype_remember", user.email);
    return s;
  },
  clearSession() {
    localStorage.removeItem("ype_session");
  },
  currentUser() {
    const s = this.getSession();
    if (!s) return null;
    const u = this.getUser(s.id);
    if (u) return u;
    // سجل الحساب مش موجود (اتشال بالغلط، أو طالب داخل برقم عملية على جهاز تاني).
    // بنكمل ببيانات الجلسة عشان الصفحة تفتح، من غير رسالة خطأ ومن غير سجل جديد.
    const refStudent = String(s.id || "").indexOf("ref-") === 0;
    if (s.role === "admin" || s.role === "teacher" || refStudent) {
      return {
        id: s.id,
        role: s.role,
        name: s.name || "",
        email: s.email || "",
        status: "active",
        sessionOnly: true,
      };
    }
    return null;
  },
};

/* ============================================================
   2ج) البيانات التجريبية — علم demo
   - كل سجل جاي من seedData عليه demo: true (العلم على السجل نفسه)
   - اللاندنج والكتالوج والحجز وصفحات المدرس بتستثني التجريبي
   - الأدمن والمدرس صاحب الحساب لسه شايفينه
   ============================================================ */
const isDemo = (r) => !!(r && r.demo);

function publicTeachers() {
  return Data.getTeachers().filter((u) => !isDemo(u));
}

function publicCourses() {
  const demoTeacher = {};
  Data.getTeachers().forEach((u) => {
    if (isDemo(u)) demoTeacher[u.id] = true;
  });
  return Data.getCourses().filter(
    (c) => !isDemo(c) && !demoTeacher[c.teacherId],
  );
}

// الدورة متاحة: عامة، أو المستخدم أدمن/مدرسها/مشترك فيها
function canSeeCourse(c, user) {
  if (!c) return false;
  if (!isDemo(c) && !isDemo(Data.getUser(c.teacherId))) return true;
  if (!user) return false;
  if (user.role === "admin") return true;
  if (user.role === "teacher" && c.teacherId === user.id) return true;
  return (user.courses || []).indexOf(c.id) > -1;
}

// المدرس متاح: عام، أو المستخدم أدمن/هو نفسه
function canSeeTeacher(tch, user) {
  if (!tch) return false;
  if (!isDemo(tch)) return true;
  if (!user) return false;
  if (user.role === "admin") return true;
  return user.id === tch.id;
}

/* ============================================================
   2ب) المزامنة مع Firebase — Sync layer (اختياري)
   - apiKey فاضي  ⇒ مفيش أي طلب شبكة، شغل محلي على localStorage.
   - apiKey مليان ⇒ بنقرأ ونكتب في Firestore ونستمع للتغييرات،
     والواجهة بتكلّم Data زي ما هي (نفس الدوال المتزامنة).
   الفكرة: نسخة كاملة في الذاكرة + localStorage (بتقلع فورًا وبلا نت)،
   والكتابة بتطلع لـ Firestore في الخلفية، والاستماع بيحدّث النسخة المحلية.
   ============================================================ */
const FB_VERSION = "10.12.2";
const FB_SDK = [
  "https://www.gstatic.com/firebasejs/" +
    FB_VERSION +
    "/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/" +
    FB_VERSION +
    "/firebase-firestore-compat.js",
];
const FB_COLLECTIONS = ["users", "courses", "bookings", "payments", "results"];

// Firestore بيرفض قيم undefined — ننضّف الكائن قبل الكتابة
function cleanForFS(v) {
  if (Array.isArray(v)) return v.map(cleanForFS);
  if (v && typeof v === "object") {
    const out = {};
    Object.keys(v).forEach((k) => {
      // كلمة المرور مش بتتكتب في Firestore أبدًا
      if (k === "password" || k === "pass") return;
      if (v[k] !== undefined) out[k] = cleanForFS(v[k]);
    });
    return out;
  }
  return v;
}

// مسح أي كلمة مرور قديمة كانت متخزنة في سجلات المستخدمين (نسخ قديمة من التطبيق).
// بيشيل الحقل من Firestore لو فيه جلسة مسجّلة، ودايمًا من النسخة المحلية.
// بيرجّع عدد السجلات اللي كان فيها الحقل، ومش بيطبع أي قيمة.
async function stripStoredPasswords() {
  const db = Data._load();
  const hits = (db.users || []).filter(
    (u) => u && u.id && (u.password !== undefined || u.pass !== undefined),
  );
  if (!hits.length) return 0;
  const fs = Sync._fs;
  if (
    fs &&
    Sync._auth &&
    Sync._auth.currentUser &&
    typeof firebase !== "undefined" &&
    firebase.firestore
  ) {
    const del = firebase.firestore.FieldValue.delete();
    for (let i = 0; i < hits.length; i++) {
      try {
        await fs.collection("users").doc(hits[i].id).update({
          password: del,
          pass: del,
        });
      } catch (e) {
        console.warn("strip password", hits[i].id, (e && e.code) || e);
      }
    }
  }
  hits.forEach((u) => {
    delete u.password;
    delete u.pass;
  });
  Data._saveLocal();
  Sync._snapshotLast(Data._load());
  return hits.length;
}

// بنستخدم try/catch عشان Data بيتنادى قبل ما Sync يتعرّف في بعض الحالات
function _pushSoon() {
  try {
    if (!Sync._silent) Sync.queuePush();
  } catch (e) {
    /* لسه بيقلع */
  }
}

let _renderTimer = null;
function scheduleRender() {
  clearTimeout(_renderTimer);
  _renderTimer = setTimeout(() => {
    try {
      router();
      refreshSyncStatus();
    } catch (e) {
      console.warn(e);
    }
  }, 150);
}

const Sync = {
  state: "local", // local | connecting | online | error
  detail: "",
  _fs: null,
  _last: {},
  _silent: false, // بنكتب محلي من غير ما نرفع تاني
  _timer: null,
  _busy: false,
  _again: false,
  _unsubs: [],
  _denied: {}, // مجموعات Firestore رفضت القراءة — بنسجّلها بدل ما نوقف المزامنة كلها

  get enabled() {
    return !!String(FIREBASE_CONFIG.apiKey || "").trim();
  },

  async start() {
    if (!this.enabled) {
      this.state = "local";
      refreshSyncStatus();
      return;
    }
    this.state = "connecting";
    refreshSyncStatus();
    try {
      await this._loadSDK();
      if (!window.firebase) throw new Error(t("sync.errSdk"));
      const app =
        firebase.apps && firebase.apps.length
          ? firebase.app()
          : firebase.initializeApp(FIREBASE_CONFIG);
      this._fs = firebase.firestore(app);
      await this._bootstrap();
      this.state = "online";
      this.detail = "";
    } catch (err) {
      console.warn("Firebase:", err);
      this.state = "error";
      this.detail = (err && (err.code || err.message)) || "";
    }
    refreshSyncStatus();
  },

  // تحميل SDK نسخة compat بـ <script> عادي (بدون modules، وبتشتغل من file://)
  _loadSDK() {
    return FB_SDK.reduce(
      (p, src) =>
        p.then(
          () =>
            new Promise((res, rej) => {
              if (document.querySelector('script[data-fb="' + src + '"]'))
                return res();
              const s = document.createElement("script");
              s.src = src;
              s.async = false;
              s.dataset.fb = src;
              s.onload = () => res();
              s.onerror = () => rej(new Error(t("sync.errLoad")));
              document.head.appendChild(s);
            }),
        ),
      Promise.resolve(),
    );
  },

  async _bootstrap() {
    const fs = this._fs;
    const flag = await fs.doc("settings/meta").get();
    const local = Data._load();

    if (flag.exists) {
      const remote = await this._readAll();
      // بنطبّق لو أي مجموعة رجعت ببيانات — مش شرط users (ممكن تكون مقفولة)
      const gotAny = FB_COLLECTIONS.some(
        (col) => (remote[col] || []).length > 0,
      );
      if (gotAny) {
        this._apply(remote);
        this._snapshotLast(Data._load());
        this._listen();
        stripStoredPasswords();
        return;
      }
    }
    // أول تشغيل: نرفع البيانات الموجودة عندنا (التجريبية) ونعلّم إننا زرعنا
    //await this._seed(local);
    this._snapshotLast(local);
    this._listen();
    stripStoredPasswords();
  },

  async _seed(local) {
    const fs = this._fs;
    const batch = fs.batch();
    FB_COLLECTIONS.forEach((col) =>
      (local[col] || []).forEach((it) => {
        if (it && it.id)
          batch.set(fs.collection(col).doc(it.id), cleanForFS(it));
      }),
    );
    batch.set(fs.doc("settings/site"), cleanForFS(local.settings || {}), {
      merge: true,
    });
    batch.set(
      fs.doc("settings/meta"),
      { seeded: true, seededAt: new Date().toISOString() },
      { merge: true },
    );
    await batch.commit();
  },

  async _readAll() {
    const fs = this._fs;
    const out = {};
    this._denied = {};
    for (const col of FB_COLLECTIONS) {
      try {
        const snap = await fs.collection(col).get();
        out[col] = snap.docs.map((d) => Object.assign({ id: d.id }, d.data()));
      } catch (err) {
        // مجموعة واحدة مرفوضة مايوقفش الباقي: بنسجّل اسمها وبنكمّل
        this._denied[col] = (err && (err.code || err.message)) || "denied";
        out[col] = [];
        console.warn("Firebase read:", col, this._denied[col]);
      }
    }
    try {
      const s = await fs.doc("settings/site").get();
      out.settings = s.exists ? s.data() || {} : {};
    } catch (err) {
      this._denied.settings = (err && (err.code || err.message)) || "denied";
      out.settings = {};
      console.warn("Firebase read: settings", this._denied.settings);
    }
    return out;
  },

  _apply(remote) {
    const local = Data._load();
    this._silent = true;
    Data._db = {
      users: this._denied.users ? local.users || [] : remote.users || [],
      courses: remote.courses || [],
      bookings: (remote.bookings || [])
        .slice()
        .sort((a, b) =>
          String(a.createdAt || "").localeCompare(String(b.createdAt || "")),
        ),
      payments: (remote.payments || [])
        .slice()
        .sort((a, b) =>
          String(b.createdAt || "").localeCompare(String(a.createdAt || "")),
        ),
      settings: remote.settings || {},
    };
    Data._saveLocal();
    this._silent = false;
    scheduleRender();
  },

  _listen() {
    const fs = this._fs;
    FB_COLLECTIONS.forEach((col) => {
      let unsub = null;
      try {
        unsub = fs.collection(col).onSnapshot(
        (snap) => {
          if (snap.metadata && snap.metadata.hasPendingWrites) return; // كتابتنا إحنا، الواجهة محدّثة أصلًا
          const db = Data._load();
          let items = snap.docs.map((d) =>
            Object.assign({ id: d.id }, d.data()),
          );
          if (col === "bookings")
            items = items.sort((a, b) =>
              String(a.createdAt || "").localeCompare(
                String(b.createdAt || ""),
              ),
            );
          if (col === "payments")
            items = items.sort((a, b) =>
              String(b.createdAt || "").localeCompare(
                String(a.createdAt || ""),
              ),
            );

          // أي سجل محلي لسه ماوصلش للسيرفر مينفعش تتمسحه لقطة قديمة
          const sent = this._last[col] || {};
          const have = {};
          items.forEach((x) => {
            have[x.id] = true;
          });
          const kept = [];
          (db[col] || []).forEach((x) => {
            if (x && x.id && !have[x.id] && !sent[x.id]) {
              items.push(x);
              kept.push(x.id);
            }
          });
          this._silent = true;
          db[col] = items;
          Data._saveLocal();
          this._silent = false;
          this._snapshotLast(db, col);
          kept.forEach((id) => {
            delete this._last[col][id];
          });
          scheduleRender();
        },
        (err) => {
          console.warn("Firebase listener:", err);
          this._denied[col] = (err && (err.code || err.message)) || "denied";
          refreshSyncStatus();
        },
        );
      } catch (err) {
        this._denied[col] = (err && (err.code || err.message)) || "denied";
        console.warn("Firebase listen:", col, this._denied[col]);
        return;
      }
      this._unsubs.push(unsub);
    });

    const unsubS = fs.doc("settings/site").onSnapshot(
      (snap) => {
        if (!snap.exists) return;
        if (snap.metadata && snap.metadata.hasPendingWrites) return;
        const db = Data._load();
        this._silent = true;
        db.settings = snap.data() || {};
        Data._saveLocal();
        this._silent = false;
        this._last.settings = JSON.stringify(db.settings);
        scheduleRender();
      },
      (err) => console.warn("Firebase settings:", err),
    );
    this._unsubs.push(unsubS);
  },

  // آخر نسخة رفعناها (أو استلمناها) لكل مستند — عشان نرفع المتغيّر بس
  _snapshotLast(db, only) {
    (only ? [only] : FB_COLLECTIONS).forEach((col) => {
      const map = {};
      (db[col] || []).forEach((it) => {
        if (it && it.id) map[it.id] = JSON.stringify(it);
      });
      this._last[col] = map;
    });
    if (!only) this._last.settings = JSON.stringify(db.settings || {});
  },

  queuePush() {
    if (!this._fs) return;
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this.push(), 250);
  },

  async push() {
    if (!this._fs) return;
    if (this._busy) {
      this._again = true;
      return;
    }
    this._busy = true;
    try {
      const db = Data._load();
      const fs = this._fs;
      const jobs = [];
      FB_COLLECTIONS.forEach((col) => {
        const prev = this._last[col] || {};
        const now = {};
        (db[col] || []).forEach((it) => {
          if (it && it.id) now[it.id] = JSON.stringify(it);
        });
        (db[col] || []).forEach((it) => {
          if (!it || !it.id) return;
          if (prev[it.id] !== now[it.id])
            jobs.push(fs.collection(col).doc(it.id).set(cleanForFS(it)));
        });
        Object.keys(prev).forEach((id) => {
          if (!now[id]) jobs.push(fs.collection(col).doc(id).delete());
        });
        this._last[col] = now;
      });
      const sJson = JSON.stringify(db.settings || {});
      if (sJson !== this._last.settings) {
        jobs.push(
          fs
            .doc("settings/site")
            .set(cleanForFS(db.settings || {}), { merge: true }),
        );
        this._last.settings = sJson;
      }
      if (jobs.length) await Promise.all(jobs);
      if (this.state !== "online") {
        this.state = "online";
        this.detail = "";
        refreshSyncStatus();
      }
    } catch (err) {
      console.warn("Firebase push:", err);
      this.state = "error";
      this.detail = (err && (err.code || err.message)) || "";
      this._last = {}; // نحاول نرفع الكل تاني في المرة الجاية
      refreshSyncStatus();
    } finally {
      this._busy = false;
      if (this._again) {
        this._again = false;
        this.push();
      }
    }
  },
};

// شريط حالة صغير (بيظهر في لوحة الإدارة)
function refreshSyncStatus() {
  const el = $("#syncStatus");
  if (!el) return;
  const map = {
    local: ["badge--grey", t("sync.local"), t("sync.localSub")],
    connecting: [
      "badge--orange",
      t("sync.connecting"),
      t("sync.connectingSub"),
    ],
    online: ["badge--green", t("sync.online"), t("sync.onlineSub")],
    error: ["badge--red", t("sync.error"), t("sync.errorSub")],
  };
  const row = map[Sync.state] || map.local;
  const blocked = Object.keys(Sync._denied || {});
  const extra = blocked.length ? t("sync.denied") + ": " + blocked.join(", ") : "";
  const line = [Sync.detail, extra].filter(Boolean).join(" • ");
  el.innerHTML = `<span class="sync-dot sync-dot--${Sync.state}"></span>
    <div class="sync-text"><b>${esc(row[1])}</b><span>${esc(row[2])}${line ? " • " + esc(line) : ""}</span></div>`;
}

/* ============================================================
   3) بيانات تجريبية — Seed data
   (تُستخدم أول مرة فقط. لإعادة التهيئة: Data.reset() من الـ console)
   ============================================================ */
function seedData() {
  const now = Date.now();
  const day = 86400000;
  const iso = (d) => new Date(d).toISOString();

  const users = [
    {
      id: "u-admin",
      name: "محمد عبد الرحمن",
      email: "admin@yalla.com",
      role: "admin",
      phone: "01000000000",
      city: "القاهرة",
      joined: iso(now - 300 * day),
    },
    {
      id: "u-teacher",
      name: "محمد علي",
      email: "teacher@yalla.com",
      role: "teacher",
      title: "مدرس اللغة الإنجليزية",
      phone: "01111111111",
      city: "الجيزة",
      rating: 4.5,
      reviews: 42,
      price: 200,
      bio: "خبرة ٨ سنوات في تدريس اللغة الإنجليزية للمرحلة الثانوية والجامعة.",
      video: {
        kind: "file",
        url: "data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAyTbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAH0AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAC710cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAH0AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAA8AAAAIcAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAB9AAAAEAAABAAAAAAs1bWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAAyAAABkABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAAK4G1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAACqBzdGJsAAAAwHN0c2QAAAAAAAAAAQAAALBhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAA8ACHABIAAAASAAAAAAAAAABFUxhdmM2Mi4yOC4xMDMgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAANmF2Y0MBZAAf/+EAGmdkAB+s2UDwEX7wEQAAAwABAAADADIPGDGWAQAFaO+EcsD9+PgAAAAAEHBhc3AAAAABAAAAAQAAABRidHJ0AAAAAAAAJ74AAAAAAAAAGHN0dHMAAAAAAAAAAQAAAMgAAAIAAAAAFHN0c3MAAAAAAAAAAQAAAAEAAAZIY3R0cwAAAAAAAADHAAAAAQAABAAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAoAAAAAAQAABAAAAAABAAAAAAAAAAEAAAIAAAAAAQAACgAAAAABAAAEAAAAAAEAAAAAAAAAAQAAAgAAAAABAAAKAAAAAAEAAAQAAAAAAQAAAAAAAAABAAACAAAAAAEAAAgAAAAAAgAAAgAAAAAcc3RzYwAAAAAAAAABAAAAAQAAAMgAAAABAAADNHN0c3oAAAAAAAAAAAAAAMgAABMGAAAAbQAAABkAAAAZAAAAGQAAABwAAAAbAAAAGQAAABkAAAAcAAAAGwAAABkAAAAZAAAAHAAAABsAAAAZAAAAGQAAABwAAAAbAAAAGQAAABkAAAAcAAAAGwAAABkAAAAZAAAAHAAAABsAAAAZAAAAGQAAABwAAAAbAAAAGQAAABkAAAAcAAAAGwAAABkAAAAZAAAAHAAAABsAAAAZAAAAGQAAABwAAAAbAAAAGQAAABkAAAAcAAAAGwAAABkAAAAZAAAAHAAAABsAAAAZAAAAGQAAABwAAAAbAAAAGQAAABkAAAAcAAAAGwAAABkAAAAZAAAAHAAAABsAAAAZAAAAGQAAABwAAAAbAAAAGQAAABkAAAAcAAAAGwAAABkAAAAZAAAAHAAAABsAAAAZAAAAGQAAABwAAAAbAAAAGQAAABkAAAAcAAAAGwAAABkAAAAZAAAAHAAAABsAAAAZAAAAGQAAABwAAAAbAAAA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AAMAAAMAAAMAAAMAAAMAAAMAAAMAAAMAAAMAAAMAAAMAAAMBpwAAAGlBmiQYhv/6WAAAAwAAVvaDAECutTE52lgqcJxj9vcgDStv8AoZ2oiacHXiwItMy+UpUo16SYfC1ZWZTww2H7VeXOoq2N/3GbP7C6Flt5PLApDC21LvsssSiqiGQZKApdWo3cwAAAMAGpAAAAAVQZ5CQhf/AAADAAADAAADAAADAAJHAAAAFQGeYUQr/wAAAwAAAwAAAwAAAwACygAAABUBnmNEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZpoNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GehkURLC//AAADAAADAAADAAADAAJHAAAAFQGepUQr/wAAAwAAAwAAAwAAAwACywAAABUBnqdEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZqsNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeykUVLC//AAADAAADAAADAAADAAJHAAAAFQGe6UQr/wAAAwAAAwAAAwAAAwACygAAABUBnutEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZrwNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfDkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfLUQr/wAAAwAAAwAAAwAAAwACywAAABUBny9EK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZs0NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfUkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfcUQr/wAAAwAAAwAAAwAAAwACygAAABUBn3NEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZt4NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GflkUVLC//AAADAAADAAADAAADAAJGAAAAFQGftUQr/wAAAwAAAwAAAwAAAwACywAAABUBn7dEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZu8NExDf/pYAAADAAADAAADAAADAAEjAAAAF0Gf2kUVLC//AAADAAADAAADAAADAAJHAAAAFQGf+UQr/wAAAwAAAwAAAwAAAwACygAAABUBn/tEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZvgNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeHkUVLC//AAADAAADAAADAAADAAJGAAAAFQGePUQr/wAAAwAAAwAAAwAAAwACygAAABUBnj9EK/8AAAMAAAMAAAMAAAMAAssAAAAYQZokNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeQkUVLC//AAADAAADAAADAAADAAJHAAAAFQGeYUQr/wAAAwAAAwAAAwAAAwACygAAABUBnmNEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZpoNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GehkUVLC//AAADAAADAAADAAADAAJHAAAAFQGepUQr/wAAAwAAAwAAAwAAAwACywAAABUBnqdEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZqsNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeykUVLC//AAADAAADAAADAAADAAJHAAAAFQGe6UQr/wAAAwAAAwAAAwAAAwACygAAABUBnutEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZrwNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfDkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfLUQr/wAAAwAAAwAAAwAAAwACywAAABUBny9EK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZs0NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfUkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfcUQr/wAAAwAAAwAAAwAAAwACygAAABUBn3NEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZt4NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GflkUVLC//AAADAAADAAADAAADAAJGAAAAFQGftUQr/wAAAwAAAwAAAwAAAwACywAAABUBn7dEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZu8NExDf/pYAAADAAADAAADAAADAAEjAAAAF0Gf2kUVLC//AAADAAADAAADAAADAAJHAAAAFQGf+UQr/wAAAwAAAwAAAwAAAwACygAAABUBn/tEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZvgNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeHkUVLC//AAADAAADAAADAAADAAJGAAAAFQGePUQr/wAAAwAAAwAAAwAAAwACygAAABUBnj9EK/8AAAMAAAMAAAMAAAMAAssAAAAYQZokNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeQkUVLC//AAADAAADAAADAAADAAJHAAAAFQGeYUQr/wAAAwAAAwAAAwAAAwACygAAABUBnmNEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZpoNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GehkUVLC//AAADAAADAAADAAADAAJHAAAAFQGepUQr/wAAAwAAAwAAAwAAAwACywAAABUBnqdEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZqsNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeykUVLC//AAADAAADAAADAAADAAJHAAAAFQGe6UQr/wAAAwAAAwAAAwAAAwACygAAABUBnutEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZrwNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfDkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfLUQr/wAAAwAAAwAAAwAAAwACywAAABUBny9EK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZs0NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfUkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfcUQr/wAAAwAAAwAAAwAAAwACygAAABUBn3NEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZt4NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GflkUVLC//AAADAAADAAADAAADAAJGAAAAFQGftUQr/wAAAwAAAwAAAwAAAwACywAAABUBn7dEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZu8NExDf/pYAAADAAADAAADAAADAAEjAAAAF0Gf2kUVLC//AAADAAADAAADAAADAAJHAAAAFQGf+UQr/wAAAwAAAwAAAwAAAwACygAAABUBn/tEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZvgNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeHkUVLC//AAADAAADAAADAAADAAJGAAAAFQGePUQr/wAAAwAAAwAAAwAAAwACygAAABUBnj9EK/8AAAMAAAMAAAMAAAMAAssAAAAYQZokNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeQkUVLC//AAADAAADAAADAAADAAJHAAAAFQGeYUQr/wAAAwAAAwAAAwAAAwACygAAABUBnmNEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZpoNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GehkUVLC//AAADAAADAAADAAADAAJHAAAAFQGepUQr/wAAAwAAAwAAAwAAAwACywAAABUBnqdEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZqsNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeykUVLC//AAADAAADAAADAAADAAJHAAAAFQGe6UQr/wAAAwAAAwAAAwAAAwACygAAABUBnutEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZrwNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfDkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfLUQr/wAAAwAAAwAAAwAAAwACywAAABUBny9EK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZs0NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfUkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfcUQr/wAAAwAAAwAAAwAAAwACygAAABUBn3NEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZt4NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GflkUVLC//AAADAAADAAADAAADAAJGAAAAFQGftUQr/wAAAwAAAwAAAwAAAwACywAAABUBn7dEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZu8NExDf/pYAAADAAADAAADAAADAAEjAAAAF0Gf2kUVLC//AAADAAADAAADAAADAAJHAAAAFQGf+UQr/wAAAwAAAwAAAwAAAwACygAAABUBn/tEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZvgNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeHkUVLC//AAADAAADAAADAAADAAJGAAAAFQGePUQr/wAAAwAAAwAAAwAAAwACygAAABUBnj9EK/8AAAMAAAMAAAMAAAMAAssAAAAYQZokNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeQkUVLC//AAADAAADAAADAAADAAJHAAAAFQGeYUQr/wAAAwAAAwAAAwAAAwACygAAABUBnmNEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZpoNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GehkUVLC//AAADAAADAAADAAADAAJHAAAAFQGepUQr/wAAAwAAAwAAAwAAAwACywAAABUBnqdEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZqsNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeykUVLC//AAADAAADAAADAAADAAJHAAAAFQGe6UQr/wAAAwAAAwAAAwAAAwACygAAABUBnutEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZrwNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfDkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfLUQr/wAAAwAAAwAAAwAAAwACywAAABUBny9EK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZs0NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfUkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfcUQr/wAAAwAAAwAAAwAAAwACygAAABUBn3NEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZt4NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GflkUVLC//AAADAAADAAADAAADAAJGAAAAFQGftUQr/wAAAwAAAwAAAwAAAwACywAAABUBn7dEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZu8NExDf/pYAAADAAADAAADAAADAAEjAAAAF0Gf2kUVLC//AAADAAADAAADAAADAAJHAAAAFQGf+UQr/wAAAwAAAwAAAwAAAwACygAAABUBn/tEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZvgNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeHkUVLC//AAADAAADAAADAAADAAJGAAAAFQGePUQr/wAAAwAAAwAAAwAAAwACygAAABUBnj9EK/8AAAMAAAMAAAMAAAMAAssAAAAYQZokNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeQkUVLC//AAADAAADAAADAAADAAJHAAAAFQGeYUQr/wAAAwAAAwAAAwAAAwACygAAABUBnmNEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZpoNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GehkUVLC//AAADAAADAAADAAADAAJHAAAAFQGepUQr/wAAAwAAAwAAAwAAAwACywAAABUBnqdEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZqsNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeykUVLC//AAADAAADAAADAAADAAJHAAAAFQGe6UQr/wAAAwAAAwAAAwAAAwACygAAABUBnutEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZrwNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfDkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfLUQr/wAAAwAAAwAAAwAAAwACywAAABUBny9EK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZs0NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GfUkUVLC//AAADAAADAAADAAADAAJHAAAAFQGfcUQr/wAAAwAAAwAAAwAAAwACygAAABUBn3NEK/8AAAMAAAMAAAMAAAMAAsoAAAAYQZt4NExDf/pYAAADAAADAAADAAADAAEjAAAAF0GflkUVLC//AAADAAADAAADAAADAAJGAAAAFQGftUQr/wAAAwAAAwAAAwAAAwACywAAABUBn7dEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZu8NExDf/pYAAADAAADAAADAAADAAEjAAAAF0Gf2kUVLC//AAADAAADAAADAAADAAJHAAAAFQGf+UQr/wAAAwAAAwAAAwAAAwACygAAABUBn/tEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZvgNExDf/pYAAADAAADAAADAAADAAEjAAAAF0GeHkUVLC//AAADAAADAAADAAADAAJGAAAAFQGePUQr/wAAAwAAAwAAAwAAAwACygAAABUBnj9EK/8AAAMAAAMAAAMAAAMAAssAAAAYQZokNExDP/pYAAADAAADAAADAAADAAEjAAAAF0GeQkUVLC//AAADAAADAAADAAADAAJHAAAAFQGeYUQr/wAAAwAAAwAAAwAAAwACygAAABUBnmNEK/8AAAMAAAMAAAMAAAMAAssAAAAYQZpnNExCv+RAAAADAAADAAADAAADAAh5AAAAF0GehUUVLCv/AAADAAADAAADAAADAALLAAAAFQGepkQr/wAAAwAAAwAAAwAAAwACyw==",
      },
      joined: iso(now - 240 * day),
    },
    {
      id: "u-teacher2",
      name: "سارة أحمد",
      email: "sara@yalla.com",
      role: "teacher",
      title: "مدرسة المحادثة والاستماع",
      phone: "01222222222",
      city: "الإسكندرية",
      rating: 4.8,
      reviews: 31,
      price: 250,
      bio: "متخصصة في مهارات المحادثة والنطق الأمريكي.",
      video: null,
      joined: iso(now - 200 * day),
    },
    {
      id: "u-teacher3",
      name: "عمر محمود",
      email: "omar@yalla.com",
      role: "teacher",
      title: "مدرس IELTS",
      phone: "01333333333",
      city: "القاهرة",
      rating: 4.7,
      reviews: 26,
      price: 300,
      bio: "مدرب معتمد لاختبارات IELTS وTOEFL.",
      video: null,
      joined: iso(now - 180 * day),
    },
    {
      id: "u-student",
      name: "أحمد محمد",
      email: "student@yalla.com",
      role: "student",
      phone: "01012345678",
      city: "القاهرة",
      grade: "المستوى الأول",
      courses: ["c1"],
      progress: { c1: 35 },
      joined: iso(now - 40 * day),
    },
    {
      id: "u-s1",
      name: "منى سيد",
      email: "mona@yalla.com",
      role: "student",
      phone: "01098765432",
      city: "المنصورة",
      grade: "المستوى الثاني",
      courses: [],
      progress: {},
      joined: iso(now - 12 * day),
    },
    {
      id: "u-s2",
      name: "خالد إبراهيم",
      email: "khaled@yalla.com",
      role: "student",
      phone: "01155556666",
      city: "طنطا",
      grade: "المستوى الأول",
      courses: ["c2"],
      progress: { c2: 60 },
      joined: iso(now - 9 * day),
    },
    {
      id: "u-s3",
      name: "ياسمين حسن",
      email: "yasmin@yalla.com",
      role: "student",
      phone: "01277778888",
      city: "القاهرة",
      grade: "المستوى الثالث",
      courses: ["c3"],
      progress: { c3: 80 },
      joined: iso(now - 6 * day),
    },
    {
      id: "u-s4",
      name: "مصطفى كامل",
      email: "mostafa@yalla.com",
      role: "student",
      phone: "01566667777",
      city: "أسيوط",
      grade: "المستوى الأول",
      courses: [],
      progress: {},
      joined: iso(now - 3 * day),
    },
    {
      id: "u-s5",
      name: "نورهان علي",
      email: "nourhan@yalla.com",
      role: "student",
      phone: "01033334444",
      city: "الإسكندرية",
      grade: "المستوى الثاني",
      courses: ["c1"],
      progress: { c1: 20 },
      joined: iso(now - 1 * day),
    },
  ];

  const courses = [
    {
      id: "c1",
      title: "قواعد اللغة الإنجليزية من الصفر",
      en: "English Grammar Basics",
      code: "A1",
      teacherId: "u-teacher",
      level: "مبتدئ",
      price: 200,
      students: 128,
      rating: 4.6,
      hours: 12,
      desc: "دورة شاملة تبدأ من أساسيات القواعد وتنتهي ببناء جمل صحيحة بثقة، مع تمارين بعد كل درس.",
      lessons: [
        { id: "l1", title: "مقدمة في الأزمنة", duration: "12:40", free: true },
        {
          id: "l2",
          title: "المضارع البسيط والمستمر",
          duration: "18:25",
          free: false,
        },
        {
          id: "l3",
          title: "الماضي البسيط والتصريفات",
          duration: "21:10",
          free: false,
        },
        {
          id: "l4",
          title: "أدوات التعريف والتنكير",
          duration: "14:05",
          free: false,
        },
        {
          id: "l5",
          title: "حروف الجر الشائعة",
          duration: "16:30",
          free: false,
        },
        {
          id: "l6",
          title: "بناء الجملة الإنجليزية",
          duration: "19:50",
          free: false,
        },
      ],
    },
    {
      id: "c2",
      title: "تدريب الاستماع — المستوى الأول",
      en: "Listening Practice Level 1",
      code: "A1",
      teacherId: "u-teacher2",
      level: "مبتدئ",
      price: 180,
      students: 96,
      rating: 4.7,
      hours: 8,
      desc: "تدريبات استماع متدرجة من محادثات قصيرة إلى حوارات أطول مع نصوص مكتوبة لكل درس.",
      lessons: [
        {
          id: "l1",
          title: "الاستماع للأرقام والأسماء",
          duration: "09:15",
          free: true,
        },
        { id: "l2", title: "محادثة في المطعم", duration: "13:40", free: false },
        {
          id: "l3",
          title: "الإعلانات والاتجاهات",
          duration: "11:20",
          free: false,
        },
        { id: "l4", title: "مقابلة عمل قصيرة", duration: "15:00", free: false },
      ],
    },
    {
      id: "c3",
      title: "مهارات المحادثة للمبتدئين",
      en: "Speaking Tips for Beginners",
      code: "A2",
      teacherId: "u-teacher2",
      level: "مبتدئ",
      price: 220,
      students: 74,
      rating: 4.8,
      hours: 10,
      desc: "عبارات جاهزة وسيناريوهات يومية تجعلك تبدأ الكلام من أول أسبوع، مع تصحيح النطق.",
      lessons: [
        { id: "l1", title: "كيف تبدأ محادثة", duration: "10:30", free: true },
        {
          id: "l2",
          title: "التعريف بنفسك باحتراف",
          duration: "12:15",
          free: false,
        },
        { id: "l3", title: "طلب المساعدة", duration: "08:45", free: false },
        { id: "l4", title: "الحديث عن يومك", duration: "14:00", free: false },
      ],
    },
    {
      id: "c4",
      title: "التحضير لاختبار IELTS",
      en: "IELTS Preparation",
      code: "B2",
      teacherId: "u-teacher3",
      level: "متقدم",
      price: 350,
      students: 52,
      rating: 4.7,
      hours: 16,
      desc: "خطة كاملة للاختبار: استراتيجيات القراءة، كتابة المهام، وتمارين محادثة مع تقييم.",
      lessons: [
        {
          id: "l1",
          title: "تكوين الاختبار وأقسامه",
          duration: "11:00",
          free: true,
        },
        {
          id: "l2",
          title: "استراتيجيات القراءة السريعة",
          duration: "22:30",
          free: false,
        },
        { id: "l3", title: "كتابة Task 1", duration: "24:10", free: false },
        { id: "l4", title: "كتابة Task 2", duration: "26:00", free: false },
        {
          id: "l5",
          title: "أسئلة المحادثة الشائعة",
          duration: "19:20",
          free: false,
        },
      ],
    },
  ];

  const bookings = [
    {
      id: "bk-1",
      userId: "u-student",
      teacherId: "u-teacher",
      courseId: "c1",
      title: "قواعد اللغة الإنجليزية من الصفر",
      at: iso(now + 1 * day + 6 * 3600000),
      duration: 60,
      status: "upcoming",
      meetLink: "https://meet.google.com/kdh-xyza-bcd",
    },
    {
      id: "bk-2",
      userId: "u-student",
      teacherId: "u-teacher2",
      courseId: "c3",
      title: "مهارات المحادثة للمبتدئين",
      at: iso(now + 3 * day + 4 * 3600000),
      duration: 60,
      status: "upcoming",
      meetLink: "https://zoom.us/j/92845173650",
    },
    {
      id: "bk-3",
      userId: "u-student",
      teacherId: "u-teacher3",
      courseId: "c4",
      title: "التحضير لاختبار IELTS",
      at: iso(now + 5 * day + 8 * 3600000),
      duration: 60,
      status: "upcoming",
      meetLink: "",
    },
  ];

  const payments = [
    {
      id: "pay-1",
      userId: "u-s1",
      userName: "منى سيد",
      courseId: "c2",
      courseTitle: "تدريب الاستماع — المستوى الأول",
      method: "instapay",
      amount: 180,
      status: "pending",
      receipt: null,
      createdAt: iso(now - 2 * 3600000),
      reviewedAt: null,
    },
    {
      id: "pay-2",
      userId: "u-s4",
      userName: "مصطفى كامل",
      courseId: "c3",
      courseTitle: "مهارات المحادثة للمبتدئين",
      method: "vodafone",
      amount: 220,
      status: "pending",
      receipt: null,
      createdAt: iso(now - 26 * 3600000),
      reviewedAt: null,
    },
    {
      id: "pay-3",
      userId: "u-s2",
      userName: "خالد إبراهيم",
      courseId: "c2",
      courseTitle: "تدريب الاستماع — المستوى الأول",
      method: "instapay",
      amount: 180,
      status: "approved",
      receipt: null,
      createdAt: iso(now - 8 * day),
      reviewedAt: iso(now - 8 * day),
    },
  ];

  const settings = {
    instapay: "01001234567", // رقم تجريبي — يُعدّل من لوحة الإدارة
    vodafone: "01007654321", // رقم تجريبي — يُعدّل من لوحة الإدارة
    paypal: "pay@yalla.com", // حساب باي بال — يُعدّل من لوحة الإدارة
    supportEmail: "support@yalla.com",
  };

  // علم «تجريبي» على كل سجل جاي من البيانات المزروعة
  [users, courses, bookings, payments].forEach((list) =>
    list.forEach((r) => {
      r.demo = true;
    }),
  );

  return {
    users,
    courses,
    bookings,
    payments,
    results: [],
    settings,
    version: 2,
  };
}

/* ============================================================
   4) التوجيه — Router
   ============================================================ */
const SCREENS = [
  "home",
  "login-form",
  "student",
  "teacher",
  "admin",
  "course",
  "booking",
  "payment",
  "profile",
  "teacher-profile",
  "exam",
  "code",
  "buy",
];

function showScreen(name) {
  SCREENS.forEach((s) => {
    const el = $("#screen-" + s);
    if (el) el.classList.toggle("active", s === name);
  });
  window.scrollTo(0, 0);
  syncPageTick();
}

/* ============================================================
   تحديث الصفحة كل ٣٠ ثانية (من غير ما نعيد تحميل الجلسة وهي شغالة)
   - صفحة الجلسة: بترسم من جديد لما الغرفة تفتح ولما الجلسة تخلص
   - صفحة الطالب: بترسم من جديد لو ظهرت جلسة أو اتغيّر حالتها
   ============================================================ */
let _pageTickTimer = null;
let _pageTickSig = "";

function pageTickSig() {
  const hash = String(location.hash || "");
  const user = Data.currentUser();
  if (!user) return "";
  if (hash.indexOf("#/session/") === 0) {
    const id = hash.slice("#/session/".length);
    const ref = studentRefOf(user);
    const b =
      Data.getBookings().find((x) => x.id === id) ||
      (ref ? Data.getSessions(ref).find((x) => x.id === id) : null);
    if (!b) return "s:" + id + ":none";
    return "s:" + id + ":" + (sessionOpen(b) ? "open" : "closed");
  }
  if (hash === "#/student") {
    const list = studentSessions(user);
    return "h:" + list.map((r) => r.id + ":" + (r.status || "")).join(",");
  }
  return "";
}

// نسخة الجلسة على السيرفر: بنقراها كل ٣٠ ثانية، ولو فيها حاجة جديدة نرسم من جديد
function refreshSessionDoc(bookingId) {
  if (!bookingId) return;
  if (!Sync.enabled || typeof Sync.readSession !== "function") return;
  const key = (x) =>
    x
      ? [
          x.at || "",
          Number(x.duration) || 0,
          x.meetLink || "",
          x.status || "",
          x.studentJoinedAt || "",
        ].join("|")
      : "";
  Sync.readSession(bookingId)
    .then((doc) => {
      if (!doc) return;
      if (doc.studentJoinedAt) _joinedAt[bookingId] = doc.studentJoinedAt;
      const user = Data.currentUser();
      const ref = studentRefOf(user);
      const cached = ref
        ? Data.getSessions(ref).find((x) => x.id === bookingId)
        : null;
      const local = Data.getBookings().find((x) => x.id === bookingId);
      const onScreen = local || cached;
      if (onScreen && key(onScreen) === key(doc)) return;
      if (ref) {
        const list = Data.getSessions(ref)
          .filter((x) => x.id !== bookingId)
          .concat([doc]);
        Data.saveSessions(ref, list);
      }
      try {
        renderSession(bookingId);
      } catch (e) {
        /* مش مشكلة */
      }
    })
    .catch(() => {});
}

function stopPageTick() {
  stopWaitCountdown();
  if (_pageTickTimer) {
    clearInterval(_pageTickTimer);
    _pageTickTimer = null;
  }
  _pageTickSig = "";
}

function syncPageTick() {
  const sig = pageTickSig();
  if (!sig) {
    stopPageTick();
    return;
  }
  if (_pageTickTimer) {
    _pageTickSig = sig;
    return;
  }
  _pageTickSig = sig;
  _pageTickTimer = setInterval(() => {
    // كل ٣٠ ثانية: نقرا نسخة الجلسة من السيرفر، ولو اتغيّرت نرسم من جديد
    const _h = String(location.hash || "");
    if (_h.indexOf("#/session/") === 0)
      refreshSessionDoc(_h.slice("#/session/".length));
    const now = pageTickSig();
    if (!now) {
      stopPageTick();
      return;
    }
    if (now === _pageTickSig) return;
    _pageTickSig = now;
    try {
      router();
    } catch (e) {
      /* مش مشكلة */
    }
  }, 30000);
}

window.addEventListener("hashchange", () => {
  // الصفحة اتغيّرت: لو الصفحة الجديدة مش محتاجة التحديث الدوري بنوقفه
  setTimeout(syncPageTick, 0);
});

function parseHash() {
  const h = (location.hash || "#/").replace(/^#/, "");
  const parts = h.split("/").filter(Boolean); // ['login','student']
  return parts;
}

function router() {
  const p = parseHash();
  const root = p[0] || "";

  // روابط داخل الصفحة الرئيسية (#exams, #about ...) — نترك المتصفح يمررها
  if (!root) {
    renderHome();
    showScreen("home");
    return;
  }

  switch (root) {
    case "login": {
      // تسجيل الدخول بقى للإدارة بس (إيميل + كلمة مرور)
      renderLoginForm();
      showScreen("login-form");
      return;
    }
    case "code":
      renderCodeEntry();
      showScreen("code");
      return;
    case "buy":
      renderBuy(p[1] || "c", p[2] || "");
      showScreen("buy");
      return;
    case "student":
      if (guard("student")) {
        renderStudent();
        showScreen("student");
      }
      return;
    case "teacher":
      if (guard("teacher")) {
        renderTeacher();
        showScreen("teacher");
      }
      return;
    case "admin":
      if (guard("admin")) {
        renderAdmin();
        showScreen("admin");
      }
      return;
    case "course":
      if (guard()) {
        renderCourse(p[1] || "c1");
        showScreen("course");
      }
      return;
    case "session": {
      // جلسة أونلاين على Jitsi — الغرفة بتتبني من رقم الحجز نفسه
      renderSession(p[1] || "");
      showScreen("booking");
      return;
    }
    case "booking": {
      // الحجز بالوقت للطالب اللي داخل بحسابه
      if (!Data.currentUser()) {
        location.hash = "#/";
        return;
      }
      renderBooking(p[1] || "u-teacher");
      showScreen("booking");
      return;
    }
    case "payment": {
      // #/payment/c/<courseId> أو #/payment/t/<teacherId> أو #/payment/<courseId>
      const isTyped = p[1] === "c" || p[1] === "t";
      const ptype = isTyped ? p[1] : "c";
      const pid = isTyped ? p[2] || "" : p[1] || "";
      const buyer =
        buyState.name &&
        buyState.email &&
        buyState.type === ptype &&
        buyState.id === pid;
      if (!Data.currentUser() && !buyer) {
        location.hash = "#/buy/" + ptype + "/" + pid;
        return;
      }
      renderPayment(ptype, pid);
      showScreen("payment");
      return;
    }
    case "profile":
      if (guard()) {
        renderProfile();
        showScreen("profile");
      }
      return;
    case "teacher-profile":
      renderTeacherProfile(p[1] || "");
      showScreen("teacher-profile");
      return;
    case "exam":
      renderExam();
      showScreen("exam");
      return;
    default:
      renderHome();
      showScreen("home");
  }
}

// حماية الشاشات: لازم تسجيل دخول + الدور الصحيح
function guard(role) {
  const user = Data.currentUser();
  if (!user) {
    location.hash = "#/login";
    return false;
  }
  if (role && user.role !== role) {
    toast(t("guard.noAccess"), "err");
    location.hash = "#/" + user.role;
    return false;
  }
  return true;
}

window.addEventListener("hashchange", router);

/* ============================================================
   5) الصفحة الرئيسية — Landing
   ============================================================ */
function courseCardHTML(c) {
  const tch = Data.getUser(c.teacherId);
  return `
  <div class="course-card">
    <a href="#/course/${c.id}" style="display:block;text-decoration:none">${coverHTML(c)}</a>
    <div class="course-card__body">
      <span class="badge badge--blue">${esc(c.level)}</span>
      <a class="course-card__title" href="#/course/${c.id}"><h3 class="course-card__title">${esc(c.title)}</h3></a>
      <div class="course-card__meta">
        <span class="stars">${icon("star")} ${c.rating}</span>
        <span class="course-card__price">${money(c.price)}</span>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <a class="course-card__teacher" href="#/teacher-profile/${c.teacherId}">${icon("user")} ${esc(tch ? tch.name : "")}</a>
        <span style="font-size:12px;color:var(--muted)">${c.lessons.length} ${t("common.lessons")}</span>
      </div>
    </div>
  </div>`;
}

// غلاف الدورة: بديل صورة الفيديو (بدون صور مكررة)
function coverHTML(c, opts) {
  opts = opts || {};
  return `<div class="cover">
    <span class="cover__code">${esc(c.code || "EN")}</span>
    <span class="cover__en">${esc(c.en || "")}</span>
    ${opts.locked ? `<div class="cover__lock">${icon("lock")}</div>` : `<span class="cover__play">${icon("play")}</span>`}
  </div>`;
}

/* أسماء التخصصات بالإنجليزي — للبيانات التجريبية القديمة */
const TEACHER_TITLE_EN = {
  "مدرس اللغة الإنجليزية": "English Language Teacher",
  "مدرسة المحادثة والاستماع": "Conversation & Listening Teacher",
  "مدرس IELTS": "IELTS Instructor",
};
function teacherTitle(tch) {
  if (LANG !== "en") return tch.title || t("teacher.defaultTitle");
  return (
    tch.titleEn ||
    TEACHER_TITLE_EN[tch.title] ||
    tch.title ||
    t("teacher.defaultTitle")
  );
}

function teacherCardHTML(tch) {
  return `
  <div class="teacher-card">
    <a class="teacher-card__link" href="#/teacher-profile/${tch.id}">
      ${tch.photo ? `<img class="avatar avatar--lg" src="${esc(tch.photo)}" alt="${esc(tch.name)}">` : `<div class="avatar avatar--lg">${initials(tch.name)}</div>`}
      <h4>${esc(tch.name)}</h4>
      <p>${esc(teacherTitle(tch))}</p>
      <div class="stars" style="justify-content:center;margin-top:8px">${icon("star")} ${tch.rating || 4.5}</div>
    </a>
    <a class="btn btn--soft btn--sm" style="margin-top:12px;width:100%" href="#/teacher-profile/${tch.id}">${t("common.bookLesson")}</a>
  </div>`;
}

function initials(name) {
  return String(name || "؟")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

// عدد الطلاب المسجلين: نفس الحساب في الرئيسية وفي لوحة الإدارة، عشان الرقمين ما يختلفوش
function registeredStudents() {
  return Data.getUsers().filter(
    (u) =>
      u.role === "student" && u.status !== "pending" && u.status !== "rejected",
  );
}

function renderHome() {
  const courses = publicCourses();
  const _hc = $("#homeCourses");
  if (_hc) _hc.innerHTML = courses.slice(0, 4).map(courseCardHTML).join("");
  const teachers = publicTeachers();
  $("#homeTeachers").innerHTML = teachers
    .slice(0, 4)
    .map(teacherCardHTML)
    .join("");
  // مفيش مدرسين ظاهرين ⇒ نخفي السكشن ورابطه في النافبار بدل عنوان فاضي
  const teachersSection = document.getElementById("teachers");
  if (teachersSection)
    teachersSection.style.display = teachers.length ? "" : "none";
  $$('a[href="#teachers"]').forEach((a) => {
    a.style.display = teachers.length ? "" : "none";
  });
  // زر الهيرو الأساسي: يودّي للمدرسين، ولو مفيش مدرسين ظاهرين يودّي للكورسات
  const heroCta = document.getElementById("heroCta");
  if (heroCta) {
    const target = teachers.length ? "#teachers" : "#exams";
    heroCta.style.display = target ? "" : "none";
    if (target) heroCta.setAttribute("href", target);
  }
  $("#year").textContent = new Date().getFullYear();
  const students = registeredStudents().length;
  $("#stripStudents").textContent = students;
  $("#stripCourses").textContent = courses.length;
}

/* ============================================================
   5ب) اختبار تحديد المستوى — Placement test
   - ٢٠ سؤال اختيار من متعدد، تصحيح فوري، والنتيجة من A1 لـ C1
   - بيشتغل من غير حساب، ولو الطالب مسجل بنحفظ النتيجة في سجله
   ============================================================ */
const EXAM_QUESTIONS = [
  { lvl: "A1", q: "I ___ a student.", o: ["am", "is", "are", "be"], a: 0 },
  {
    lvl: "A1",
    q: "She ___ to school every day.",
    o: ["go", "goes", "going", "gone"],
    a: 1,
  },
  { lvl: "A1", q: "This is ___ apple.", o: ["a", "an", "the", "some"], a: 1 },
  {
    lvl: "A1",
    q: "They ___ playing football now.",
    o: ["is", "am", "are", "be"],
    a: 2,
  },
  {
    lvl: "A1",
    q: "___ you like coffee?",
    o: ["Do", "Does", "Is", "Are"],
    a: 0,
  },
  {
    lvl: "A2",
    q: "I ___ to London last year.",
    o: ["go", "went", "gone", "going"],
    a: 1,
  },
  {
    lvl: "A2",
    q: "She has lived here ___ 2015.",
    o: ["for", "since", "from", "at"],
    a: 1,
  },
  {
    lvl: "A2",
    q: "If it rains, we ___ at home.",
    o: ["stay", "stayed", "will stay", "staying"],
    a: 2,
  },
  {
    lvl: "A2",
    q: "He is taller ___ his brother.",
    o: ["then", "than", "that", "as"],
    a: 1,
  },
  {
    lvl: "A2",
    q: "I'm looking forward to ___ you.",
    o: ["see", "seeing", "saw", "seen"],
    a: 1,
  },
  {
    lvl: "B1",
    q: "By the time we arrived, the film ___.",
    o: ["started", "had started", "has started", "was starting"],
    a: 1,
  },
  {
    lvl: "B1",
    q: "She asked me where I ___.",
    o: ["live", "lived", "do live", "am living"],
    a: 1,
  },
  {
    lvl: "B1",
    q: "The book ___ by millions of people.",
    o: ["read", "is read", "was read", "reads"],
    a: 2,
  },
  {
    lvl: "B1",
    q: "I wish I ___ more time.",
    o: ["have", "had", "will have", "having"],
    a: 1,
  },
  {
    lvl: "B1",
    q: "He's used to ___ up early.",
    o: ["get", "getting", "got", "gets"],
    a: 1,
  },
  {
    lvl: "B2",
    q: "Had I known, I ___ differently.",
    o: ["would act", "would have acted", "had acted", "will act"],
    a: 1,
  },
  {
    lvl: "B2",
    q: "The proposal, ___ was rejected, needs revision.",
    o: ["that", "which", "what", "who"],
    a: 1,
  },
  {
    lvl: "B2",
    q: "She'd rather you ___ tell her.",
    o: ["don't", "didn't", "not", "doesn't"],
    a: 1,
  },
  {
    lvl: "C1",
    q: "Not until he left ___ how much he mattered.",
    o: ["I realized", "did I realize", "I did realize", "I realize"],
    a: 1,
  },
  {
    lvl: "C1",
    q: "The findings ___ further investigation.",
    o: ["call for", "calls for", "calling for", "called for"],
    a: 0,
  },
];

const EXAM_TOTAL = EXAM_QUESTIONS.length;

function examLevel(score) {
  if (score >= 16) return "C1";
  if (score >= 12) return "B2";
  if (score >= 8) return "B1";
  if (score >= 4) return "A2";
  return "A1";
}

let examState = {
  i: 0,
  answers: [],
  done: false,
  score: 0,
  level: "",
  saved: false,
};

function startExam() {
  examState = {
    i: 0,
    answers: [],
    done: false,
    score: 0,
    level: "",
    saved: false,
  };
  if (location.hash === "#/exam") renderExam();
  else location.hash = "#/exam";
}

function answerExam(idx) {
  if (examState.answers[examState.i] != null) return;
  examState.answers[examState.i] = idx;
  renderExam();
}

function examNext() {
  if (examState.i < EXAM_TOTAL - 1) {
    examState.i++;
    renderExam();
    return;
  }
  const score = examState.answers.reduce(
    (a, ans, i) => a + (ans === EXAM_QUESTIONS[i].a ? 1 : 0),
    0,
  );
  examState.score = score;
  examState.level = examLevel(score);
  examState.done = true;
  const user = Data.currentUser();
  if (user && user.role === "student") {
    Data.addResult({
      userId: user.id,
      level: examState.level,
      score: score,
      answers: examState.answers.slice(),
      createdAt: new Date().toISOString(),
      demo: false,
    });
    examState.saved = true;
  }
  renderExam();
}

function examShell(inner) {
  return `<div class="exam">
    <div class="exam__top">
      <a class="brand brand--dark" href="#/"><span class="brand__text"><span class="brand__name">${t("brand.short")}</span><span class="brand__sub">PRACTICE ENGLISH</span></span></a>
      <a class="btn btn--outline btn--sm" href="#/">${icon("arrow-right")} ${t("exam.backHome")}</a>
    </div>
    <div class="exam__card">${inner}</div>
  </div>`;
}

function renderExam() {
  const el = $("#app-exam");
  if (!el) return;
  el.innerHTML = examState.done ? examResultHTML() : examQuestionHTML();
}

function examQuestionHTML() {
  const q = EXAM_QUESTIONS[examState.i];
  const ans = examState.answers[examState.i];
  const shown = ans != null;
  const opts = q.o
    .map((o, idx) => {
      let cls = "exam__opt";
      if (shown) {
        if (idx === q.a) cls += " exam__opt--right";
        else if (idx === ans) cls += " exam__opt--wrong";
        else cls += " exam__opt--dim";
      }
      const mark =
        shown && idx === q.a ? icon("check") : shown && idx === ans ? "✕" : "";
      return `<button type="button" dir="ltr" class="${cls}" ${shown ? "disabled" : ""} onclick="answerExam(${idx})"><span>${esc(o)}</span><span class="exam__mark">${mark}</span></button>`;
    })
    .join("");
  const inner = `
    <div class="exam__bar">
      <span>${t("exam.q", { n: examState.i + 1, total: EXAM_TOTAL })}</span>
      <div class="exam__prog"><i style="width:${Math.round(((examState.i + (shown ? 1 : 0)) / EXAM_TOTAL) * 100)}%"></i></div>
    </div>
    <h2 class="exam__q" dir="ltr">${esc(q.q)}</h2>
    <p class="exam__hint">${t("exam.choose")}</p>
    <div class="exam__opts">${opts}</div>
    ${
      shown
        ? `<div class="exam__fb ${ans === q.a ? "exam__fb--ok" : "exam__fb--no"}">${ans === q.a ? t("exam.correct") : t("exam.wrong")}</div>
      <button class="btn btn--blue btn--block" onclick="examNext()">${examState.i === EXAM_TOTAL - 1 ? t("exam.finish") : t("exam.next")}</button>`
        : ""
    }`;
  return examShell(inner);
}

function examResultHTML() {
  const user = Data.currentUser();
  const lvl = examState.level;
  const inner = `
    <div class="exam__result">
      <div class="exam__lvl">${esc(lvl)}</div>
      <h2>${t("exam.resultTitle")}</h2>
      <p class="exam__score">${t("exam.score", { s: examState.score, t: EXAM_TOTAL })}</p>
      <p class="exam__desc">${t("exam.level." + lvl)}</p>
      ${examState.saved ? `<div class="exam__saved">${icon("check")} ${t("exam.saved")}</div>` : ""}
      <div class="exam__actions">
        <button class="btn btn--blue" onclick="startExam()">${t("exam.retake")}</button>
        ${
          user
            ? `<a class="btn btn--outline" href="#/${user.role}">${t("exam.toDash")}</a>`
            : `<a class="btn btn--outline" href="#/code">${t("nav.haveCode")}</a>`
        }
      </div>
    </div>`;
  return examShell(inner);
}

/* ============================================================
   5ج) المواعيد — جدول المدرس هو اللي بيحدد الساعات
   ============================================================ */
const dateKey = (d) =>
  d.getFullYear() +
  "-" +
  String(d.getMonth() + 1).padStart(2, "0") +
  "-" +
  String(d.getDate()).padStart(2, "0");
const isoToDate = (iso) => {
  const p = String(iso || "")
    .split("-")
    .map(Number);
  return new Date(p[0], (p[1] || 1) - 1, p[2] || 1);
};
const dayLabel = (d) =>
  days()[d.getDay()] + " " + d.getDate() + " " + months()[d.getMonth()];

// ساعات المدرس في يوم معيّن (مفيش ساعات = اليوم مقفول)
function teacherHours(tch, date) {
  const av = tch && tch.availability;
  const dow = String(date.getDay());
  if (av && av[dow]) return av[dow].slice().sort();
  if (av) return [];
  return TIME_SLOTS.slice(); // مدرس من غير جدول ⇒ المواعيد الافتراضية
}

function hasAvailability(tch) {
  const av = tch && tch.availability;
  if (!av) return false;
  return Object.keys(av).some((k) => (av[k] || []).length);
}

// الساعات المحجوزة عند المدرس في يوم معيّن
function takenSlots(teacherId, date) {
  const key = dateKey(date);
  return Data.getBookings()
    .filter(
      (b) =>
        b.teacherId === teacherId &&
        b.slot &&
        b.status !== "cancelled" &&
        b.status !== "rejected",
    )
    .filter((b) => dateKey(new Date(b.at)) === key)
    .map((b) => b.slot);
}

function slotTaken(teacherId, at, slot, exceptId) {
  const key = dateKey(new Date(at));
  return Data.getBookings().some(
    (b) =>
      b.id !== exceptId &&
      b.teacherId === teacherId &&
      b.slot === slot &&
      b.status !== "cancelled" &&
      b.status !== "rejected" &&
      dateKey(new Date(b.at)) === key,
  );
}

// ١٤ يوم جاي
function nextDays(n) {
  const out = [];
  const base = new Date();
  for (let i = 0; i < n; i++)
    out.push(new Date(base.getFullYear(), base.getMonth(), base.getDate() + i));
  return out;
}

const pickState = { teacherId: null, day: null, slot: null };

function profilePickDay(iso) {
  pickState.day = iso;
  pickState.slot = null;
  renderTeacherProfile(pickState.teacherId);
}
function profilePickSlot(slot) {
  pickState.slot = slot;
  renderTeacherProfile(pickState.teacherId);
}
function profileContinue() {
  if (!pickState.slot) {
    toast(t("sl.pickFirst"), "err");
    return;
  }
  location.hash = "#/buy/t/" + pickState.teacherId;
}

// ============================================================
//    5د) عندك رقم عملية؟ — الدخول برقم العملية
// ============================================================
function codeEntryHTML() {
  return `<div class="exam">
    <div class="exam__top">
      <a class="brand brand--dark" href="#/"><span class="brand__text"><span class="brand__name">${t("brand.short")}</span><span class="brand__sub">
       PRACTICE ENGLISH</span></span></a>
      <div style="display:flex;gap:8px;align-items:center">${langButtonHTML()}<a class="btn btn--outline btn--sm" href="#/">${icon("arrow-right")} ${t("exam.backHome")}</a></div>
    </div>
    <div class="exam__card">
      <h2 class="exam__q" style="text-align:start">${t("q.title")}</h2>
      <p class="exam__hint">${t("q.sub")}</p>
      <div class="field">
        <label for="cEmail">${t("q.email")}</label>
        <input class="input" id="cEmail" type="email" placeholder="example@email.com" dir="ltr" style="text-align:left">
      </div>
      <div class="field">
        <label for="cRef">${t("q.code")}</label>
        <input class="input" id="cRef" type="text" placeholder="${t("q.codePh")}" dir="ltr" style="text-align:left">
      </div>
      <div class="field">
        <label for="cPhone">${t("q.phone")}</label>
        <input class="input" id="cPhone" type="tel" inputmode="numeric" placeholder="01xxxxxxxxx" dir="ltr" style="text-align:left">
        <p style="font-size:11.5px;color:var(--muted);margin-top:6px">${t("q.phoneHint")}</p>
      </div>
      <button class="btn btn--blue btn--block" onclick="codeSubmit()">${t("q.submit")}</button>
    </div>
  </div>`;
}

function renderCodeEntry() {
  const el = $("#app-code");
  if (el) el.innerHTML = codeEntryHTML();
}

function codeSubmit() {
  const email = ($("#cEmail").value || "").trim();
  const ref = ($("#cRef").value || "").trim();
  if (!email || !ref) {
    toast(t("q.fillAll"), "err");
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    toast(t("q.badEmail"), "err");
    return;
  }
  const phoneEl = $("#cPhone");
  const digits = String((phoneEl && phoneEl.value) || "").replace(/\D+/g, "");
  if (digits && (digits.length < 8 || digits.length > 15)) {
    toast(t("q.phoneBad"), "err");
    return;
  }
  const r = Data.useReference(email, ref);
  if (!r.ok) {
    const key =
      {
        missing: "q.refMissing",
        email: "q.refEmail",
        pending: "q.refPending",
        rejected: "q.refRejected",
      }[r.reason] || "q.refMissing";
    toast(t(key), "err");
    return;
  }
  if (digits) {
    r.user.phone = digits;
    saveStudentPhone(r.user, ref, digits);
  }
  Data.setSession(r.user, true);
  toast(t("q.welcome") + r.user.name, "ok");
  location.hash = r.course ? "#/course/" + r.course : "#/student";
}

/* ============================================================
   5هـ) بيانات الاشتراك — name + email ثم الدفع
   ============================================================ */
const buyState = { type: "c", id: "", name: "", email: "" };

// الهدف: كورس أو حصة مدرس
function resolveTarget(type, id) {
  const user = Data.currentUser();
  if (type === "t") {
    const tch = Data.getUser(id);
    if (!tch || tch.role !== "teacher" || !canSeeTeacher(tch, user))
      return null;
    const c = Data.getCourses().find(
      (x) => x.teacherId === tch.id && canSeeCourse(x, user),
    );
    return {
      type: "t",
      id: tch.id,
      teacherId: tch.id,
      teacherName: tch.name,
      courseId: c ? c.id : "",
      title: c ? c.title : t("buy.session") + tch.name,
      amount: c ? c.price : tch.price || 200,
      lessons: c ? (c.lessons || []).length : 0,
      level: c ? c.level : "",
      code: c ? c.code : "",
    };
  }
  const c = Data.getCourse(id) || publicCourses()[0];
  if (!c || !canSeeCourse(c, user)) return null;
  const tch = Data.getUser(c.teacherId);
  return {
    type: "c",
    id: c.id,
    teacherId: c.teacherId,
    teacherName: tch ? tch.name : "",
    courseId: c.id,
    title: c.title,
    amount: c.price,
    lessons: (c.lessons || []).length,
    level: c.level,
    code: c.code,
  };
}

function renderBuy(type, id) {
  const user = Data.currentUser();
  const target = resolveTarget(type || "c", id || "");
  if (!target) {
    toast(t("common.notAvailable"), "err");
    location.hash = "#/";
    return;
  }

  // حصة مدرس: لازم ميعاد مختار الأول
  if (target.type === "t") {
    const tch = Data.getUser(target.teacherId);
    if (
      hasAvailability(tch) &&
      !(pickState.teacherId === tch.id && pickState.slot)
    ) {
      toast(t("sl.needSlot"), "err");
      location.hash = "#/teacher-profile/" + tch.id;
      return;
    }
  }

  buyState.type = target.type;
  buyState.id = target.id;
  if (user) {
    buyState.name = user.name || "";
    buyState.email = user.email || "";
  }

  const slotTxt =
    target.type === "t" && pickState.slot && pickState.day
      ? dayLabel(isoToDate(pickState.day)) + " — " + timeLabel(pickState.slot)
      : "";

  const el = $("#app-buy");
  if (!el) return;
  el.innerHTML = `<div class="exam">
    <div class="exam__top">
      <a class="brand brand--dark" href="#/"><span class="brand__text"><span class="brand__name">${t("brand.short")}</span><span class="brand__sub">PRACTICE ENGLISH</span></span></a>
      <div style="display:flex;gap:8px;align-items:center">${langButtonHTML()}<a class="btn btn--outline btn--sm" href="#/">${icon("arrow-right")} ${t("exam.backHome")}</a></div>
    </div>
    <div class="exam__card">
      <h2 class="exam__q" style="text-align:start">${t("buy.title")}</h2>
      <p class="exam__hint">${t("buy.sub")}</p>
      <div class="sum-course" style="margin-bottom:16px">
        <span class="sum-course__thumb">${esc(target.code || "EN")}</span>
        <div>
          <b>${esc(target.title)}</b>
          <span>${target.type === "t" ? money(target.amount) : target.lessons + " " + t("common.lessons") + " • " + money(target.amount)}</span>
        </div>
      </div>
      ${slotTxt ? `<div class="note" style="margin-bottom:14px">${icon("calendar")}<span>${t("sl.chosen")}: <b>${esc(slotTxt)}</b> · <a href="#/teacher-profile/${esc(target.teacherId)}" style="color:var(--blue);font-weight:700">${t("sl.change")}</a></span></div>` : ""}
      <div class="field">
        <label for="bName">${t("buy.name")}</label>
        <input class="input" id="bName" type="text" placeholder="${t("buy.namePh")}" value="${esc(buyState.name)}">
      </div>
      <div class="field">
        <label for="bEmail">${t("buy.email")}</label>
        <input class="input" id="bEmail" type="email" placeholder="example@email.com" dir="ltr" style="text-align:left" value="${esc(buyState.email)}">
      </div>
      <button class="btn btn--blue btn--block" onclick="buyContinue()">${t("buy.continue")}</button>
      <p class="exam__hint" style="margin-top:12px">${t("buy.note")}</p>
    </div>
  </div>`;
}

function buyContinue() {
  const name = ($("#bName").value || "").trim();
  const email = ($("#bEmail").value || "").trim();
  if (!name || !email) {
    toast(t("buy.fillAll"), "err");
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    toast(t("buy.badEmail"), "err");
    return;
  }
  buyState.name = name;
  buyState.email = email;
  location.hash = "#/payment/" + buyState.type + "/" + buyState.id;
}

/* ============================================================
   6) تسجيل الدخول — Login
   ============================================================ */
const ROLE_META = {
  student: { title: t("role.studentTitle"), chip: "graduation", color: "blue" },
  teacher: { title: t("role.teacherTitle"), chip: "briefcase", color: "green" },
  admin: { title: t("role.adminTitle"), chip: "shield", color: "purple" },
};

function renderLoginForm() {
  $("#loginTitle").textContent = t("auth.staffTitle");
  const chip = $("#loginChip");
  chip.className = "auth-card__chip auth-card__chip--blue";
  chip.innerHTML = icon("shield");
  $("#loginEmail").value = localStorage.getItem("ype_remember") || "";
  $("#loginPass").value = "";
  $("#loginEmail").focus();
}

// بعد الدخول بنستنى سجل الحساب يجي من السيرفر (لقطة أو قراءة مباشرة)
async function waitForAccount(email) {
  const mail = String(email || "").trim().toLowerCase();
  for (let i = 0; i < 20; i++) {
    if (Data.getUserByEmail(mail)) return true;
    try {
      if (Sync._fs) {
        const q = await Sync._fs
          .collection("users")
          .where("email", "==", mail)
          .limit(1)
          .get();
        if (!q.empty) {
          const d = q.docs[0];
          const me = Object.assign({ id: d.id }, d.data());
          const db = Data._load();
          db.users = (db.users || [])
            .filter((u) => u.id !== me.id)
            .concat([me]);
          Data._saveLocal();
          if (Data.getUserByEmail(mail)) return true;
        }
      }
    } catch (err) {
      console.warn("login account", err);
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  return false;
}

// كلمة مرور تجريبية لحسابات العرض (demo) في الوضع المحلي بس.
// مش بتتخزن في أي سجل ومش بتتبعت للسيرفر — الحسابات الحقيقية بتدخل من Firebase Auth.
const DEMO_PASS = "123456";

$("#loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("#loginEmail").value.trim();
  const pass = $("#loginPass").value;

  // Firebase مفعّل، كلمة المرور بتتقارن عند Firebase مش هنا
  if (Sync.enabled) {
    try {
      await Sync.authSignIn(email, pass);
    } catch (err) {
      toast(t("login.badCreds"), "err");
      return;
    }
    // بنستنى سجل الحساب نفسه يوصل قبل ما نقرر الدور
    try {
      await waitForAccount(email);
    } catch (err) {
      console.warn("login account", err);
    }
  }
  let user = Data.getUserByEmail(email);
  if (!user && Sync.enabled) {
    // مفيش سجل في users، بس ممكن صلاحيته في staff لسه موجودة:
    // بندخله بجلسة من غير ما نعمل سجل جديد، بدل ما نطلعه برسالة خطأ
    const role = await Sync.staffRole();
    if (role === "admin" || role === "teacher") {
      const uid = (Sync._auth && Sync._auth.currentUser && Sync._auth.currentUser.uid) || "";
      user = {
        id: uid ? "auth-" + uid : "auth-" + email,
        name: email.split("@")[0],
        email: email,
        role: role,
        status: "active",
        sessionOnly: true,
      };
    }
  }
  if (!user) {
    toast(Sync.enabled ? t("login.noRecord") : t("login.badCreds"), "err");
    return;
  }
  // من غير Firebase: حسابات العرض بس هي اللي بتدخل، ومفيش كلمة مرور متخزنة في أي سجل
  if (!Sync.enabled && !(isDemo(user) && pass === DEMO_PASS)) {
    toast(t("login.badCreds"), "err");
    return;
  }
// الشاشة دي للإدارة والمدرسين بس، الطلاب بيدخلوا برقم العملية
  if (user.role !== "admin" && user.role !== "teacher") {
    toast(t("login.studentsNoLogin"), "err");
    return;
  }
  Data.setSession(user, $("#rememberMe").checked);
  toast(t("login.welcome") + user.name, "ok");
  location.hash = "#/" + user.role;
});
$("#forgotLink").addEventListener("click", (e) => {
  e.preventDefault();
  openModal(`<h3>${t("login.forgotTitle")}</h3>
    <p>${t("login.forgotBody")}</p>
    <p style="margin-top:8px">${t("common.emailLabel")}: <b>${esc(Data.getSettings().supportEmail || "support@yalla.com")}</b></p>
    <div class="modal__actions"><button class="btn btn--blue" onclick="closeModal()">${t("common.done")}</button></div>`);
});

// فتح/غلق قائمة الموبايل في الصفحة الرئيسية
$("#navToggle").addEventListener("click", () =>
  $("#navLinks").classList.toggle("open"),
);
$$("#navLinks a").forEach((a) =>
  a.addEventListener("click", () => $("#navLinks").classList.remove("open")),
);

/* ============================================================
   7) هيكل اللوحات — App shell (سايدبار + محتوى)
   ============================================================ */
function navFor(role) {
  const common = [
    { k: "profile", i: "user", l: t("nav.myProfile"), href: "#/profile" },
    { k: "settings", i: "settings", l: t("nav.settings"), href: "#/profile" },
  ];
  if (role === "student")
    return [
      { k: "home", i: "home", l: t("nav.home"), href: "#/student" },
      {
        k: "courses",
        i: "book",
        l: t("nav.myCourses"),
        href: "#/student",
        scroll: "myCourses",
      },
      { k: "lessons", i: "video", l: t("nav.lessons"), href: "#/course/c1" },
      { k: "exams", i: "clipboard", l: t("nav.exams"), href: "#/exam" },
      { k: "payment", i: "card", l: "الدفع", href: "#/payment/" },
      ...common,
    ];
  if (role === "teacher")
    return [
      { k: "home", i: "home", l: t("nav.home"), href: "#/teacher" },
      {
        k: "courses",
        i: "book",
        l: t("nav.myCourses"),
        href: "#/teacher",
        scroll: "teacherCourses",
      },
      {
        k: "students",
        i: "users",
        l: t("nav.myStudents"),
        href: "#/teacher",
        scroll: "teacherSessionsCard",
      },
      {
        k: "hours",
        i: "calendar",
        l: t("td.hoursCard"),
        href: "#/teacher",
        scroll: "teacherHoursCard",
      },
      {
        k: "content",
        i: "video",
        l: t("nav.content"),
        href: "#/teacher",
        scroll: "teacherVideoCard",
      },
      ...common,
    ];
  return [
    { k: "home", i: "home", l: t("nav.home"), href: "#/admin" },
    {
      k: "students",
      i: "users",
      l: t("nav.students"),
      href: "#/admin",
      scroll: "latestStudents",
    },
    {
      k: "teachers",
      i: "briefcase",
      l: t("nav.teachers"),
      href: "#/admin",
      scroll: "teachersCard",
    },
    { k: "courses", i: "book", l: t("nav.courses"), soon: true },
    {
      k: "payments",
      i: "card",
      l: t("nav.payments"),
      href: "#/admin",
      scroll: "paymentsCard",
    },
    {
      k: "settings",
      i: "settings",
      l: t("nav.settings"),
      href: "#/admin",
      scroll: "paySettings",
    },
  ];
}

const ROLE_LABEL = {
  student: t("role.student"),
  teacher: t("role.teacher"),
  admin: t("role.adminLong"),
};

function sidebarHTML(role, user, activeKey) {
  const items = navFor(role)
    .map((it) => {
      const cls = "nav-item" + (it.k === activeKey ? " active" : "");
      const inner = `${icon(it.i)}<span>${it.l}</span>`;
      if (it.soon) {
        return `<button class="${cls}" onclick="toast('${t("shell.sectionPrefix")}${it.l} ${t("shell.soonToast")}')">${inner}</button>`;
      }
      if (it.scroll) {
        return `<a class="${cls}" href="${it.href}" onclick="scrollToId('${it.scroll}',event)">${inner}</a>`;
      }
      return `<a class="${cls}" href="${it.href}">${inner}</a>`;
    })
    .join("");

  return `
  <aside class="sidebar" id="sidebar">
    <a class="sidebar__brand" href="#/">
      <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAADkCAYAAAB30PpGAABaUElEQVR42u19d4BU1fX/59x7Z2YrS+9FELGAFTSJjV2xxZLYdkETNcWALTHR5BvzS5kZk5jEFKNGBRILNmA2NqyosIu9IJYA0gSkd9g+M+/de35/vDezs8suu8u22eUd87LL7uzMK/d8zuecewqhmwgzEwAKhUpFaWkpFi0KawCc+hoCYJgFgN4ZAbVLSQUhJSoqqwEAkgClJBgMrQ2Ynb8Rgpy/FwQhRL0PBizbrvdJdX6NgN8HIQSYGYYNCARtNGzbAACUEhBCJk+XQDDGIG5pAIAg5xw49UMYcP8cgoDMjADAgGEDdk88HrfBXPua/e9Z7WlnZPggSEBrG7G4BgPIyvSjqjom3VuXeAdBRLH9361QTgweQ/nIx9ix+VxYCENEDE/SWqiLajvBXVyRSETef/8yWrQobKe+JDOgUB21sgBkr99TPnrvvuiQd97/VGUGAvkaPNS24hUgypJEWVkBtZ3BpDX7DbMPACspYoKIDRsQCcNswAyV+H1CUQFACmEZGCb3F1QPAJghwZzQBgEwAaSFIFuSgKW1IkAywAQCwxBA2q9UFGD3c40voa+SBBgMJYRFRGxrLWzNShCBwcQMYjD8SkWlIGMbQ8YYiZTzIwgCsRZEhkiQbds5hlkIIi0lWYKEqYnbeTHNmRJcSaAK25BhoyulsN89bMTh1SMO67/j6EG9lgDoB2BdfYWfODGobrppLBcVFWlP1TwAaDNLT0RJg57y8ywAY+a9u3Toxq07zrdsMe6nk/NHA8gBkOc96naT3QCsx+a981ZldeWGfv0GvHPRmSdsz/ThcyKqRBL0CikSKYQHBh4AHJTSFxcXi6LiYqC4WBOAQMCHmmj8sNc/XHPymrUbz83LFBOv+vbEYQAyGmHipoGfUcr39e8Jt+Ce8UHcc27ifbkNnisf5FrgZv5MNLaGZj236MuqqP3G2KOGLpx4wpGfEtGqxN88UlLiX1+aHw+HyXgq6MkBFb+wsFDW+1mfBYtX/e2B2a+/ysw7eH+xUw7NzIY9aU8x7mG5h93APd923+w3Zn+ybtslzJwK0CLoxGQ88RhAPZpfVCRQXKwlAbbhIW98tOroNWs3XnX95EkXABiQ8vJEsE/UC1Z50rli3IMAJEH8yXmLlpIv5+Wrvjl+uiBal4iLsOPbeUFDz+JHZAKZmHlYpOSzXzz09MKV9SxKY5bGk/RlCZbLyBJSec+TCyMx5pOSiF1YKOHs5nhyqEkwGBQpQDDmPy8vvoOZd6UsGO0uIk/pu7ZoF7yTYH7/7Df+xcxDEs8/EolITyMOEYvvPmxy/z30ociCPzLzvnrWXnt60y1ZQSoQ7H74mUX/YOZBCfeUPTbQvZU/RfF7vbZk3e/nvvjOznrBPM/aHxqSBILHny9d/8Z7K6cklL/QYwPdl+4zs3/NtppJ/4m89pan+B4jSAWCux979bkEG5gYDCpPa7qH1RcTJwYVM+cy88S7n3j+v57ie9JYjODx50s3fb65/FIpAKBQei5BV7b6Kfu9S9Zuv/bRZ0p3pzxwz8f3pFG34KW3VtzLzDLFdfSkCwb6wMz975ldck+Kpbe8de5JE2xAMzPfP/uNp5g5MxIM+tetW5fhaVbXkYS/P+HBOa8sS3mwHt33pLmxgTgz84Oz5y9g5p733HNPgL0Mwi4Q5S8slMzsW7Jiyw3MXOU+0Li3pj05CLGYmafPnv8xu+nEQQ8E0lMiEcdfC/gUnn932f31KJ0nnhysxJmZ75/72tPMnA0nhdiLCaSX8if9/cH3zF74uBfh96Q9mMC9s197iZkDnsalnxAzj7pv9usveIE+T9qTCcx85r15zJz1/vsv9/DAIA22+d59991MZh50/+w3lnrK70lHgMBTL77/MDOPfPuLL3I9d6Dzaf+I6XNe+8RTfk860h2Yt3D5TVJQMvbkSQfK4sWLfa7yHzd9zsJPPeX3pB3EpByJ3IBE6nCcmXlzlC8FgGBJiWJmasujO5cot2obJcIR+cILL0hmHvzgnNLHpk0uOB6ADcDL3fakVbvI9eNKKYdAbfMXCcAHAK+8+NrD25lzwgUFNhFxWx4gYgSDIlhSokqYkwczy66+FXnQyMbMRBSi7Ky7zF8feu6jG6acO8FTfk/aCQz2wOn8ZEdeXLSlojqWUWOhV67yb1AZ/i+ze2T29Blrx4WTTrkTwF53DSYUM9GZqL6olPfXKd8nXpv4mZ2jfNXV2j5gg8Ugs8oHkA8Yoq7T65AOXvkJfp/kv816ZcaPrzxnqqf8nrSBxAHomcULqoQ/I3PUyMHct0+PjwO98t4SWWqsAQZUAqiAnVsDnVcDTVFtlLZMXtyyY+VVVdrWBkIQCRICYJJEht3pCMyMRC9YYhIAiAFmsGEAisACYCZiMBkGIMEmI+Ark0KsyyDfln4+f02vzEBFP6h1g4DtCvg8Q8ivYlxX50scQGAgvecjtBgAiABmkBSC/7vw8wcvmTj2ek/5PTlY+c/TJYj7AzzmyJGU3T9vWzTHF9+iq/O26Hhga1V5YEt1lGNSiipi7KiqRjVrVNg2qplhAn6w3wfbNmADQGtorUFEkFKCiJz16tpuNrXfG3ZggQRBkEMWKAkQgIMfABHD7yPkqgB6SR/ySCBHSPQxBoOVHwONKB/o868ZmJX7/uhA5prhwJuZUn0cNTrFVXaCk4VpCAYtBoDCSERGCgv9n2/YO/W44b3+CcBK+GGeeNIcueu/b2Dk0SMhBvbGriyFNTX7sLJiH9ZZFvZEa7DP2KiGAXwSUBJgYkA481JsDQJDKiJWCvApEASxYcDWzMa4iu+MbWES0Mkm6Vw77clpOuk2n6xVByJyhrkYk7B4DBYwzAy22dEYA2ibwEx+KUV/5cfQnB4Y4gvgCCNxdCBn6dFZOfNPVOptBbxPRNtSwSCdgKBFABAMBsXYsecFCgu/cTKAlwBk4gC94T3xJLl2XnwbvceOQGXPAJZHK7G6fC/WVVVgDwFGKUAJgDRDSEgoEClSJGGEhmEDYzg5yYFAIBKOohI7QXpmwDDgKn/qEm9U1YjrTYSg5D+Zaz/PLWdLLnICQ7LzepuNQyw0G2ibAFsOzMjC2OweOEllYSxl7hmbkzVnQiDzRQAfEtHuFCDgzo4XNFtxXb+fMjMC5l+PvfjODwrPPtUNlHh7r540KDc/9yb6nTAMu7IlltZU4ouqcmy344B0AvkkBBQJSAgwARY0QAJsCCAJQQqADYYBp/rYgsCCIDhh1TlFYQmUMgiR2FHY+mIcJHEwIPmVwSlsoVZJJFJnrRAI7OqtMIn3JwgikGbEhDGANojZ1I8D8sRevXBcZg6+HsjedkpOj2eHAX8goi1u8FCEAHQWEDQbAAoLC+W855/T/3j81Z/fWHTWX91oqVeN5Ukd+W1xCXYM7ofqIbn4giuwMlaFKmaw3w8ww+caa3LdbQOGSQxcdYYaOr9wLT3DVe7U1UrkzmV0lD41uJf4uzrGi7jOgudGlz43+C05vkQqpwBDuMMoGMQMQwYsCGByhjwCIAForZlJaMRiYqCEyO8zAKfJ3J1f6zPgjZOBvxHREgAoZJaRTmAEzQUAYgZ2VPG5/bPxMuoO4vDEE1w7ZwGqjhiIXbkSX1jl2IEYoCRIBKCkAJhhXEVmPrTmfxCcCHkMNsOuMblGyfw+g3CWyrTP7DvopZMg7iSiDxOuwTKAwx0EBE0qMDNTKBSiUCjknz2v9IMrv5V/nEf9PUnIFXNew9ajh2Nbb2BzbB9itgX4/U4Qjgmkawl4wjc/1ABAsgAxoIlAiqCNZtZxE7AseVrP/rg4qyfn9x74xAnAn4loeQIIioh0pwNAMFiiwuEC+75Zr4Ruvub8oKf8ngDA5Lmv4fORfbGvj8J2XQkmhlABZ0kxQxgCMaOhFVw3SNeg0elW90owYATBgOAz7vaiE6fguB01SlfLC/sNQmHWgOj5ub3+0Ad4goi+6ogdAzqw8gdFOBw22yr4uAE5WIy6aZieHIJyyzML8NzgXFT0zcBeRAGjISEghExJt6tdIsz6kAcAaQhGMLRwYh+CHVYkDeCDQFQYGKvG7q2N+u7Q0bg8t/8XZyr1AyJ6v73ZgGgSvJjFiy+//i/U7vV7yn+IytBXSvD4yUOwYaDCXo5CakCyghEKtiAYIs8+NCBGEMACUpO788hgYtgSiEoNEOD3Z6sKfzbfu2mtvn7tx0f/s2Lne+uY/8nM2UVEuoS5XRLtqHHrzyIUAr/z6dqrTjth1BMe9T90pWDOi1h6/HCUZROseNxR8cTWW8KapyTUpFr4ltTRtYTotpYl1DnHTmQcTEjmFhERIBS0XW0CsWpMGTJK/LDXsI/OEGoaEX2S6HfQli6BaOTmEhACgKw1a9eGUZsS4ckhJgMXlGLJ10ZiV0BDxyxIEkldr7MKvcHeBwdEKTuYDAZpQIkMYeX0FLO2rNM/Wb/k5BnVu9/ax3wzQiFyp2a32fZ7g0pdGInI4qIi/di8RZdfffGZ//Ws/6EnZ895EZ+MPwwVPg3bsuEzBBDBEgDB1EmUOaB1pVoL25TvfygygP0ZgQCxcRKihADHoqa3XSNuO/IkXOXP+89hwPVEpIPMoi22ClVD1p+IDDPnPPXCm3/wrP+hJ/3mvQzzjZEoj0eBOMFHArZkMBhKA0YiSf2bozz1X9MUENR/bSLTryXBQyFEWip4MyIGIGgIAxhDECog9knFv1u2RK8ddNh10/qPGM3MVxLRtrYIDu4HAMXFxYKZzbyFn1191cVnHuVZ/0NLBn/0ASqPH4JoTQWy4IMWhJhyzIAwcCLZaXruqUrfVUUYJ83ZFsZtVMBQIJK5eerhbRv0Jh3Lv23I4Z8y8xlEtLqEWRUQ2W0EAEzLloELCzFyV9m+Wz3rf+jIrc+/gTlH9MP2vj6IaAw+qRAXAuzU4YG0k2CrBZy62hSK7/iSjQf+EpY7+fUgqH5969/apKLW/l1LWEzzvW9yi5tE8hUEctKlWcOf1UPO37fL3qmrB0T7H1XMzJcS0bpVvCowhsbEDgpwUql/MBiiUAh4f9XGU35w6cTRqE359aQbyyWRF/DEcYOwPUu7OezSqYxLLHbjBqnIAYNE3Irrr2dqeF3TfhV6nux/01KLjdwipsRNNgQDgI2G35elllRX6PC25ce/aFcvYubjx9CY2MFuE6p6vhZnBPx872Pzrv/6mGH7PWNPup9cPPdlvHfq4dhj1QCG4YNTP29cZfckHWCCIA3DltopqPLlyo9rqu3fbVo9zB5y5PPMfAURLWZmSS2MCSQBIBhMBv8OA3ByfYbgSfeT8+a+hM9OHom9sSpIN4FHg6Gla4GMU61Xn/KmgzVvOyp+cO5C6s9aGtSsfY/m/Y0WTj2BgIEtCCpOCIg89UlVlf7z5pUjegw7+hVmnpBIH25JYDCp4OFwCABw97/nXQwgC065r8fbui3tfxlLvjES200lBBOMAGyJpPJL0zJf3ZP2ZABO5qCTTShgCYE42fAF/PKDsj36T5tW9X0X5nlmHlrkbhG2CACYmdat+56fmQcMH9L7ux71797yk2cX4r2TR2KXroYkCUO1Fl9q53Bdzy4niQAkuy620zXIyWFgcnxtTrT9ogZiGc3y1Rs72keUcTIvbSncXggGIBvaxODLzpVv7Nuh/75j/fGfGj2LnWakzR6aSi4ACADqf5vLxx87pMc78IJ/3VoGLf8cOzI0hAaMqA3s7adMMMkmmm1JtQ+WWRARnAZcbnycHcvIyTelAy3z/a5uP3eC928m0ijQpFpRcpHEvWOtu1+ikU9rwA0Bg2EgyAdTUWH/fORodWPPIXePIrq1uduDAgDyQyFBRPH33vrwm+7dMp6adE8Z8ua72JMFsHGizYa6lqVPtPEzwjk4xfi6rUMbOLiBY//XUR1lO/BB7pFQw0Q7MSFEx+UjsJOWTdqCyParBzYs18+W7fxpjHlyAZHN3PSoNOVm/ml33vo3DwBDnnRxGRB5CRWnjIAVi0KScHLPQRCmLn3uAk5xnfNN7FZwkq/Ut/rcvPerb3UTpKKBr5Sw+pRwJTi5b99RItjNziSGJoXqjB5038YvaaQv61FmfpeINjKzOFCbMRUKOYagHDi+B3ASukevv8S0l/Z1zlp2Ps6ciU46n+uefh3xU0aixq5JNuF0knrcsRli/9z4dAOERPUhwYlXJGeFsfMzm5oBHEkl3v96iThlN75p5UuwkUQsoaPFCAYTIQ5AGkYAGWK9jOkHd67PGD7sqBnMXAigxjXyDZ6iAkoFAPPsy++ffO0FXxdwhnx0ZQBIAFi6DirR6ISi+ReO6ItyaUPYbqQfTmqvzwCauk7UN2FlGQSttYZtOe3ADRMoJXOhzqQe9/tUap7wHZhT9uNSfO0mfHiT2qhUEOBT8AX80iRalHeATSEYCE3Qyo3laA2/zJSv79lmnz54yDcPFz2v70X0dzdJqMF4gAqHS42SAmXllRccIGLS1ZS/+uE5rzw6YPjhL5947Jjy3Aznl7bdMSdhA1A2oBQQBbB0xYbeK5av+HbfPP/5hRflD6p3ru0ufSPPofzUw8HRKAQLkHAaUxDV+tGcyhIp9UvrlkNTAb+m9tOdIB8B8EGwgEacOVZp/IbouF795HBfAP2VRA4RlPCD3FvKdSAtYeFFYrKVSwLqKyu704HqAkBD10Buup4mxs5oDZZb1fh09w62MjJA/gySFqChIdjBe27mfWy4SrEhIlt7no4Lx9DCQJg4VGYv+a/Vy80RI47+JTM/RURbG6seTOwCKACrAIzswi6AASCmz31j+fWTz/6hT4n3bZ1edo2Zhy34+MtfTBp/+M2oDba2+73uu/JT7JFxCAinzDQ1bz+5tNon7tt6ADBOCy3hh45GzQAYcV6/ATgntw+GUeDVQYHArOHAjgzA2M6gGjoA9VIH+n0AqAIabGMo9gN454b5bUCUAVmrrei1n1eWXTx9+3p8quNMGTnErCHZJFuINw8AZIP3pvElX/9+ARIKdrzCXJHXV/xxyNHzxwAXhwB9BznzDuu5AACAwQD6dWEGYADg4WcWbr9+8tlXv/de8RennX6muumm0jRBgGIsW7aM3KDMXftsPDPv5Xceu+Zbpw1rbxAYOG8+qo4fCF+UoKXTtitVKdP/YQtoBXDVPvvsnL7qml4DKyf26P3ocGAhgOfSaNbe08x8/ZCcvD/f/uWyHkutGAufImaZmEzYYT6S4TgoOyBe3LVNT+o37Lwx/pzzw0QvNJQqrADgjcWr8s+eMCa7iwcAxbgTTriLiJYEgyVq0aJF9qJF6bW83WDMFgCb3ADNqwBy2/O+W+MGI2piCBCBKbFvxs093wNa5zZZr9RQMM45RzYMhg+iutL+4cgx6gc5A9/9GnAjEX2W+JtIylZXYadAO9CvtJRK8/NBRNOZecua4Uc8d/uaTzkmFQlyhpt0mP4zoAxDa0I0kEmPfbWaTxx+9B+YeUFDAUFBAJatXH8iuu7+f0J51p4yqvdjQFDkh/LTM4BFxMzMMxYv9hHRB/9bu+O3cHYG2qXj66BnXkZlBqBsZ/oOd6WGnewE7URlhb5h0Cj1i5yBs78GXEBEn5UwK2aWYKYiIp04qBOOIiJdUFBgh4nsxcw+Ipo3QfoePaVPP8FMmhNDSDvwvjEEyCZIX4ZYXF3Gr9eUHQfgaCLi4nqGRgBAdsA/pAsH/hgAnpr35goi2gUsp9Y0SOgIELj+5AlWMFiijh3V/+HnFn7wBJyOy21+zvqYIYjHYlBMMMkx2Y0dnXxf3ICWkc6yFOSDqanRhYMHyx/2HfzMGKKriKiMmWUBkU1EGmk2ans8wEFmcWwg89kxgSwk5hq2LPWxkefTzMxjJsAWTndmYTSszAx+rnwn3q6p/CUz+5bVe9jCMPuvuyJ/REPBjq4kMduuTeZKd8RiIBwusImo5pKzvnbN9Dnz57juWJsxgfy5z6MiV4JsRlw6NFRAg6CbDQDJMdttTP85ZaBn4jBuLoLPCIAkrFiNLujTT97Yf+jiE4DvMLOIHES5a0c/2jCRyQIoR0hAx8mnHbVq7n1kNsmjVvkbPhp6PolfG2JoMITwiSVlZfxBPFoIYGyYyKS6TQJO5HR0Fw4AAgC+f9lZuQ7VOoa7BggwuUEZXD/lvL/MjCxc5z6PNnHDlg/oCcu2u0wjDiOcFN0MW0Lb1eboDBK/Gjyq4gwRmEpEUQaoKL2VH6UAMbPYA/Quc9IFmUXnul3EIFbSlFTs5s9t61cEIJUFCNfqWF3YBUiwlpMBjJux+GK54d0NmV3hvJctWyaYGatXv/LF1KKzJgOoca+n1SDGw3pDaycZsr61TcubwQQWEhXK4sE247fDj9Vnwnel2w8/3S2/iwClICKzLhr75vpoFFCKbYHkhOP2vPeNMwwGfEq8tW8nfVK572LDPDJMZBIlw2Lr3prxAHp1YQZALoj5//nUgtunjh9vhp96WzztT5pIjxs3Lk5E/OSTmZqIPvroy50/dMFYtwYELom8jGhAOEktXeSJSiawZTgnWm1+MfRwusyXdUkG0UslzKorKD8zy4KCApuZz1xcU3nhZzt2sQ8+CTa1yUWdFCCTJKichH4PscwtwJUAkO8aTlFeGT0TgB9duweAAKB/etWkK9/9ZNmlSj2jg8ES1VVOPhwusIPBEnXK6P5zZr/20d/deMBBBwXflhoWmS7T0IPgpCNTdbX+5chj5dV5/W9LKH86B3RTlF+4BXX9l0A//lTZpuw9mT42gojToK+a1AxSfrxdtQ/LairOFo67YgBAfLVlT6KbaFcuAU4MpeNTTxz7nyWrthaGwwV2SUkXAoFQvg4Gg+rKc0/+3QNz3ihBK3YG7P65YK0hQA3Gj5qio6m9+BvxK5t9NIzWGkYAgIQPBCkETGWFvuHwI9SV2b0e6kd0d1dS/iIUEzP3WmLw6N927xj+bmyfrXwkmAGyFKidqqqY9j8aCgxqYihJYmVFBX8crzlVM48OO+3/hGI23aXtVyLDJe/Ykf3uqmbelEX03oEqodLMJ+AQs3aV7/sz577+xtTJ54zGQSQJUW4mbK3TdkvHiMSQTIJWEnZFmf5234Hyusw+Tx0OTPsds8hvp9yINlZ+CgEopiL9GfOjD+7Z/M0529baKidbwTIwUoDIdDq3ZmYQQJax9SpYgY1APoA1pYAQsbgdQ/eRRFDzsKeeXvAMM48hIg4GuUtsbxIRL1261EdEX02dfM75ADbjIBK0RHYGjElf/ZFaQhkAimFXV+mJmT3kLQOHrzpeqauJSIfQtgMw20v5AeAPJMwXzHPu27bxW//Ztt5GZqZy9iwISjsVe51eVp1gA8qPz6r2YWVN5cVw3QCxZceOLeheIgHYP7x80sCZc+fPZuah4bBDd7rCyR977LHxwsJCSURfvrd83a0HAwC2XwJCgAU1yJOa2pNOjOFq6jXGmIOKbEsWYEngWJU5EiRuGTamokBlXuRmSh6wgUWaaD8VAz4i4jVs7ngyumfyrF1f2SojW0ktYPsItnAnKAvq0EBsQzsOiTkDipRYVV6GldVVZzLzgDCREdQ9JzYoAHrq5PNOmjlnQTEzB9yW55Se66n2vJgZxcXFOhKJyFPHjoq8+MGy6WhBktDNz74BZPicJO80fbJaCtja8MAaRnD08XRORvYNRLQ6MZcy3RdXCSCLiOLbmUNPxvb+9k9ffGZRIFsJHQcSFp8BW0iAZVoEY20YCENUaRuzWtg9ARwFAEJ237F/EoA9dcqkr0+f+8Z/mLn3vffe63cTcNKeDRQVFelIJCIv+trYn8yc99azaGbNwC7bApQEGDCmiSKUOomALe9y2+SwTiT67RkY6U4WAsHWmrOicfPz0WNxfiD76lyiJ93tvvRXfjc4Wc5842N7Nv72jyuXaJPbUxlmt9oSIO3M+AMYwrQRDrciezvRtcgQAz5pVmoLSzVOdHzm7t3+UwGwr5989nfnvvLur3/yk5/Yrm+ZVv5lY/7ussJCJiJr6rfOuG7m3IVfNAcEYokWXwYgU9slL1lpl7IzkOyGw9wgABBTo5H9+tHmhtJ74X7VxCDN8BsFFgIiVq1vGzZaXpPbO9Sb6ImIm9+f7ospcZ4W87dnV+29/+9b11FNRo6QzGSEQYLIJZqLOl2LTRtkddV7Vu7R4M4LGkrfdno/GsGAlLS+pgo7YtHLJdEh0fxTArAmf/PUW+e/v3IqM2cTFYmu4PkktmqIaM/UyWdNe2re24l2bY2uqQwSYFsD2nRog8rG6T5giODT0rH+5WX21JFHqGt7Dfh7f6LfR5j9RV0k0afI2es/88nKfU+H1i032wKZLKWPhLEd7ztttcnpA+EQPRLbqyqwMVYxxjaml+gCuy2tv3qHCfB5Xz/y7g27K37CHBk4d+7cLuH7EJEpjEQkgA9PPvHY76E287FBEJhdeD58Njt98lJeIoRocMJuWxX7NPReiWaZfltA+wSqa3bpwr5D1LTcAW8eDvymkFkWdoE09EQqMjMf83xN9fO/37hSblUCPgihbBsOfhGa0YW7rc/rgEeqCCOc1ucMlGkbG6IVOQD6HyrtvxM5Av7hfXJvLQdOSvjYXeHki4uKNBHFxx3e78mnSz75Z1NBQVltd1j6aZNJRWAnGFNZrk/N7SNvGTry8+OBy4goGgG4C2z3JbL8Br5kxebesWVNzy+NbXw+JTRrWJJgCQXhjlNL1+XPECAmSCYygnmb5EwAww6l/v+JSru+r7383j3MPMIBAe4SIMDM+PYll8jLC0786wNzXnv2QCDAVdWAaP8+FHUtDvYLIBI7Of41JmZGsU/cPuToqtMgf0BEu12rarqA8htmzllgR1+5c/uX45bEq3XAnyFYO92KDPndHosMI9KXTbNw0q0hCFDS7JFMu4CBQpPxHUIgIAGYKy74xsh75rxRwszjjznmw37uzkBaBwWIiCORiCkqKtp+45Rzb7l/zqtrEtez32trqgAfJafV1D8afH82+x2NhRpSrX6C9jMIzM4BViCWkGBwXHMeNIJHjsPFfv/lRPRxVyjwYXZ7BjOLD6Bn/X3P1hPeLSu3RaZf2mTAJJy23MZOZjU2J826kyIAEGyBBUMLBphQXWOw2zYTFA49EQDsW6acPXL6nNf/dv2Uc84jNwOlC8QD2E3S2cjMV/3nmdL5112W3wP10oV5xz6oIb1hw+qwfgAE7UywdabZQxqCEYJVPKZ/N3qsuiAj5yYimu9afjvdlb/InRb2GfDve3avv+y13TtsmZmjtImBKLEb0nXq59hlZKQdd6CSbVRqq8+hOgLM2R6cck7+v+a8+W9mRlFRyJfuLMAN5ulgMCgE0UcTz5gQbogFHBcVyFKZjpXqIAAQTJDsTLIVIGhFsCsr7Z8fc7yanNP7L/2IHkh3y59gggTgv0R6BfDE9LJt35u9ZbNNGZkKOgZhNCRzl6qbZ3c/SJrEDAGJSmhUkckTUkocwiBg3TzlzGueXrjk3uee/UM8FCqV6b49yMwIh8PmzGBQHTMo756X31/zEOqVDy+c8m0EDADByZTdlvnz+9PYphqKaAFokjDwwUgJXVNmf3/kaN/V/twZQ4BfR5hlfhfYcioFJANyC3N41s4tk6dvXKf9WbkK2nbnOQnXtTpwG7VWsLx2acPmwLI7It04jeEsAh3qQ0B9APTlZ5100wsLl/8oHC6wma/oEohYGgrp037zW3V5/rjr7n7khcfqBwVFdQ2ElB3WkZbcESNEPphotb6wz0B1Q+6Ap44EbiDAFAIm3SP+xcuW+QqI7N3A9U9YZb/7x5ZVli8zWxo2MOQAHHEABj5wV+udwwQDAUPkbBGz6zfaTt+oQ1kEAPu8M8bM/HxD2feleLpLNBMhIi4NhXQ0FhO/nHbZtY89vWCR6w7YAKA3bodSwklNJUJiJlbqyKymrHrje8pOpRvgBBmJJQB2aEi8Sh+bmSVv6D3sfycLdX3tMN30Vv4SZlU0blzcYj7v8T1b77pj1ae2nZulAAvG7esvNANsnMGk7XQ1jd3z1rICJnYnqprkjHWnDysJc4gDACX86GOH9fh3pdYFoVCBLixM/xwBt9QZlmXTNZdP+uF/nlm4O3Et5+2zkWE7Sq+Sk+zbRgwImgAj2d1VYAgoWNo2IzTTrwaO3HFhIOtyIqpwlT/dt/tkAZHNzGc9XL7jmbt2rM2s8mdJn5akE5rCzpUzLHTF3jnOczLO0FRRawYOdRcgFQQAQD7z4luzAB5fXFyk0QU66oXDZCIRFkT05QWTzvpO4nk/fsUFrHZUghIZgImBn9wWi8lAC2e6sGCAhYFmcG7Upl+NPFpcmZn7bbe6ryvs9Sey/CbNrq6Y98etX2ZtFX4jRIBikhro5tO9imc9AKh7L8xVF50xbPrc+c8z80A4bZ7TngkUFZGeOmOGb0hPmv/Gx1/+1GUBWny1E/6MDFiC3XxocrrvHsRedR1qKhxKqrQAsQGTBVlRZn424ki6JLfHrUT0fhfZ608o/7iX41UvhDf8L3sDk1EiIJg1BIxTQNOMe5Og6S0J7LVPsK9J1phy4h4ANAQC+vrJ5w1+cM6C553CIdJdYXtwxtSpdmFhRJ49/vAHHn3mzScAqJ1XfMvOE36wlJAagGGYtnAECAC5I0YEwOXV9s3Dx8hrevZ5eCDR3cGSkrTv5xepVf6hpbCf/s2GVZkrmXWGzy+0sEDQCNgEYtHdF7z01L6uSAD2DVMmnXL3rIUzmbl3fn5+l4gHFBcX6Z/85F75vcvO/NHDxaWvAlBm4y4tlQAbGxqM1naAJAKEYQgNkFQw1TH7sgGj1Hd6D3nxcGBakFndUXBWWit/kFkUAYaZM96HeeTP21aO+SRao1UgR1qsobTjKllEINN99IMbcGSEp/4NigJg/ezas6Y8HFkUeuvNRfbUqTO6RMp0794/sYgo+oPC/GkPP7dw7Znrd4gcCGMj7mwJmqYtWmo9f+IQRBDk5PmzAEgBdjSqT8/orX7ab9CKCQLTiMgOAYbTOEOOmQmlpYIBWgo8dc/ODWfP31Vmy5wMaXMczAQNhgZg3KBfU3vzqT0RmnSfGrrPB6DryVTrhl4rKHkk07xTflbnSO1NSHCv03MBDiQ+APYPiiZOK37to5/NnDnN6go7A25QUBLRhnO/dtrNxwsJ+39r2U8BJttJB2kVZWRAGAkbWh8dkPJXQ0etPcOXcS4RbUn3fn7MTKHSUhkuKLC/BP794K4Nl87Z9pWtcrIUxXWj1XzGmOTRHX1eTw7sDvguO3vCPz5ft+vS4uKuUUJcNJl0JBKRQwcFXhuckXPbifui0q6OsQm0fv4LCQHbNty30qL/N+So2AWZmT8koo1doaVXKSDDBQX2Rub/99DezT+YvnWdTXm9lbG128ePDo1VncJkPABoOtzFAMyxh/V5Yks5n9klSojZ6SlIoRBfd2H+P6ccfeSHY2wjWFumtTMCDWvO0lF92/AjUZiVeykRlXaFIR6Jc9zOfM3DVTv++Leta2z0yJWqxoLSgCZqvFKy3dJzm//+qa9pzY4Cs9Oy3PXmPABoAUvKGpSLCDMfWVREOhgMpv2941AIRMQ3HXf8j28cNqamR9RiFuLg7RwJ6HjMvnXkUerKnn1/lkH0Cnch5Y8yf/vxsp0P/2nNam2pHCl0nFjEoAVAh6gqeADQ/PukAQyY9fTCBcx8xPLly7tCDwHjbnd9eGn/gX+4afRRUkSrtZQKirSTH8jkpAenNptEbWNLhnG2wigAXVOprx08wve97L6hw4judWl/upf2+txGnufOjlVH/rJpjYgGMoQiQUYLGJJgsNv/oFnvdwD2lJhQV/9o7KV1A3j1g3gN9XJoqq9Dg+dMDngTCYf+a2dorHTOTnvq3fx4gH3t5WcN+ffcVx+LRCKKiJDuTMBtZClHEN35nezer1w9cKiyasq0VhKGCeYAlW3JPH/hh64u0+f17COn9hj4wlFE4cJIJO2r+9xEH4uZD59TU/FIeMMy/85MxdLHZBIxcD5EbCDV7VjsMYCDEwXA/tHk878+c878p7IyMzncBZgAAHN5JCLHApdP6z3ovXN69pUmHrchCcQGohElkIag4IeOxcxxmX75s4GH7ThV+m60mSnitCxP2/2+lESfI+bFa+b9cfvaweuhtd9AGOLultHbqgXtyUGAwNQp510G69k7bvjeN383bdpMH9K4u63bSYiJqIaZp9zQZ0Tp2ujykV/aUaOkT2hjINzK8ET/ACEEIATidg0PYot+PvTYyvN82ZcXFRdv5cJCSvPtvkQjzwGvxWOv/mXn+lErYlU6UwakZTQILSuTbojy1xm91YLgYJ2uya2/zgOeQ+L3btWf4+oQAcLtLM/s8xjAwbsD1tSrz/vtrOfe+vXMmdOsicFgWoMpERnXZ99wUWbu1T8bMGpvv6jtVAhTbZkwETnKzwzDzLmxav2rw482F2fm3UJEbxcWFiKdlT9Y28hz4Idav/2nLWtHvVu+T2eqLKmNgO1XkGwfcgSAU79LiWN4AHCQ+uQyAfPdi08LP/vGpxcvCoftYJqDQAGRvXjxYp+f6J0puf2u+9HQUUKX77UJwq0SlEjGw0kAFXvt2448Xl2a1edPvYgeXszsK0rzll7LnQKuHp8Dz/xp58bRpVV7tN+fJW0D2EKBtDO+q2OzFVs+dq1NP90tZ07OxOJEp6i0bmTcJUCAAOCSScfPW721ojAcDtszZqR3yvCECROsEmbVl+iZ7/YZPO+7o8b4THXMFlK6nW4JJAmmusz+/mGjfFdm9nxyKPC7EmY1PqXtWDoqfykgi4n0F8CDD1bv+sZzu7bY/oDT0UfDAGw549LY16ASNtWMo7Hj4ACADvY6k0dD59DguDBX6anOxGACw2iPAbQNCJjRA3NmVjCPnTZtmlWY5tmC+YApjETk0ZC3XN9r5BcTe+Yp24pqCQNlDCwrqr/Zp5+6vteIN8dA/ICcv9HpHPT7GFAFRPZG5p88vG/zVdPXL7NVpl+hbeofu3VAy5PWSWLgSM85T5e+xsxnEdHKDRs2ZA4fPrwmXeMBbpR8PTN/9/9GHFm6deVnuWuMZSzYfEpGT/nT/qOXTRDqEiKKu2O701KPCMBcZjmByCpj/um95Vvv/tfmL7XMyJXCOPX8DW3xNxTY64ja/OTnUgtem3JuTU9kPtBEaAK7N4PhpHV7DKDtQEBfd3n+4JlzSl9k5hHDhw+PpfMY8iIi7QYFl0yCf/LPh42JZcereJiCvK3/iB3nBjIuI6K9bkQ9bY3oQmZVRKR3Md/8eKzq7r+uW6mjGZnCEJMmcsfheOIxgPYXCcCeOiV/9Iw58x9k5osTzUTSVYHcPniKiF7ZwvyT7YOOnNFX+uKXZOX+mIhWpXumXyLFt5z5sjlVu+797eoVujKzh/CDSNsxaPJBND1R/dAGAEEeCLQxoNrTppz3zZnPffQ4M//4e6FHqwBE0zaIQWQHmcVgopl7mRdTFOUBojWu5U/noJ8kB8DGPF5V/vAdX63G3kw/SQHSRgMkIcAA2WjujntjKb6tdw0a8kHQ4Ph2TunUX/uxbdHS1dTxO4iE2+PBkMeR2h4ErKmXnHzlMws+/umjoe9xMBjxp/MJh919/V5ES3pm0hqXtaTtXn9Klt/gZ2NVr/9p84q8TQBLKUWi6Vlt334vBHhA37UrzMTrguIDYF82afyv3/nflqnhcFE8GIn4N2/enJXOJ83MIpjmPj8ziyKQYeYRr2t7wZ2b1w3/whjt92cKeEu55dbKpPHebjeICeC0Ywffu3p3bMeYPoG5U774IpDOJ9wFWngThULgEONdq+buu8s2HrU4Wm4HfNnK5jhYiDptzxMdfBqi8HVSctsZODhlkGh77TQkOxO7joVh0/hnJX7OXhCwXfXJfepmdG//nK1Rjg/MoGcTrai929Ny5Q+VlkoOhcRio2ffs2Pzpa/s22yrjF7KNja0ZAhmpGOVjxApBdZpxlK8bcD2BwEA4NdeKX2Emc/0lP+gmAmKAREuKLCXA49Mr9p+WaRsp+3P6qVIGxgBCCPQMfyFcODMPm7gaNpyp/ykRX9f/6waYjh1lyLqxEa8TICOAVlz9SX5eY89u+hPzNw/UlKS0xVmDaSJ6ae5xsgiIr2O7V/dt2ndVQ9t2mj7MjKkcRN9BCdSWxtOlU1VtqamIDdyCsnjYADgQJ9V/+fkpuzuf+DAR/I/51QaBgBK+iTMTrjUU/+Oiwfoay6deOoDcxbMKczPF26Jrnf/m5AZgCoi0puZf/+f8l13ztyzWUt/poIHoG0iypsL0KEgYN84ZVLBjMjCGcx8TbonCqWB3y+JyNrLfN2/y/f85q6v1trIyZFKW7ASte1t5GJ0ln8uhGjCJWj6vJv/d4k0ZGfOAIy3DdjhgAvAnlZ01pTHnn37D5kZAVNUVCw8U9ao8utq5itnVeye8fuvVmiTkSGVMRQnA2/ZthEAKSW9nYBOAIFrLj39/yIvv3nbM89M0SdNnerzbksd5VcuOxrxcPnuB/60aY2oyAiQJCYNhmBvybYZAPTpk53n3YZOcQesiwpO+duHS7+atnjGDA4GWXiBwWSWn83Mo5+oLnvrj9vX99wuhfELEiaR30emzris5gbzDr6/v2nmcfATl1s9sflA1w2AEqPB3M1pJ2BqfCoWs/d4+tjhkuwodNJRQ/+yvRJrQ6Fd7xP1qzyUYwIp47oHzq4un/fHbV8O22ps7Vc+aTzK30Y3uTb2IKSA6N+3b17KovSkY0EAAPIG5OCxGPrmb9iwISMUCtGhyARSGnn2ftmKL/jbtvVHr4hGtU/5ZHecydfZq044xUBGDB7Ud5AHAJ3ngrncceAjkYWPDBs27NRwOGxchaBDSvkBZuZRC7V+9a7N645ZUlOlVcAntbb3299vi5z/5kz8Pbj2X+mr+exel9MJlsGAFn175a6B09Ka4JVOdRYI2NcXndXnoeKF9zHzKCLiQ6VGk5mJiouJAXpXx2b9fceGkxft3WH7MwJSa4DI26hu18XXy481AMq9W9GpogDYPyw86+gH5ix6mpl7Ll78cR/moOjuyh8qLZWiqEh/Bsz65/bNp7+8fa3t75GtbK1BpGoDVmg8k6+1wbTmsoLWsA33elvB252D3BFfRM1fGpxK8N1yCWKGca3PZ08+/+b2uiECTzoLBG6cMvGEB+cufHT8+PE1VLS828YDmB2SEy4osJdp/vdDe7Z8t3jPJi165ipjx6EgnOIeqtPRvk1aY3Rd553qpSWjhSBQ19lnFwDiVVF7ufsrL9qSBiBww+Szvv3ka5/8GcXFmloC9V1ISgHJAK1hvu+BPduuu2/Dl7bICkhhAyQULMHQklMae3jiAKdJHm3lf5LfL9fXxQZPOhsEvnPuiTe/9NbnN/uU1Cgs7FaO8GJ3Yu924PYn7b0337d1pSVyeiplCwhDsCgxs9OZTtwaWp8mbKeOK9Bad6K5bsr+QcyUdmNuCrIgIj14QK8XUBsI9KTzRQIwF5x+7H0frd71e45EEAx2j8KhEmY1gcjaynzz/ds2he9a9onty8xUki0YCGgSgACUDfjsOh6AJ23kSDi1AAaG3WrAc089bg2AuMsIvFueLg4foI8/rOdvVm+tuDQcJjNjxmJfV1d+t4vvFbN3b7/vH1vXyVhmHyltIkvabqcaSq5AWwDGM0ltx0TAzj0mSu6kCnehVcx6rnRtQ/ECTzoVBAQAfcSg3Id3V/Op06ZNsCIR7pLuQIRZFhDZUeaLnyjb89SdXy0zVZl+liwopiSEIRgYMAxIM7RbR98RDCDRO6DridjvYCIwAUxw76ZzJPInjPtVkDMDUgSDQUlEFdEoz3Pf1QsEph8TyH3h1UURZj6mqIhMVwOBEnd4R5T5oqeqyub9Yf1StSs3QMIvBXPcaejhtUboLAgJGRDhxKNHv50CK56kF8zray+dOGTW068/wcyiqKjrtBVL0H6L+dz/WjUv3L7ic7MjkM0+yiRlMVgYaGKYQzD8lA7BTREKgcGMU44fthrAetSmp3qSPiIB2Ndefs6J0+e+8TQz9/pXJJLTBRa4cKcPTXghWjPr92uW8Y5MP4QUgo3Ty89KRJ1amcTTKpqVaJDRQZ/Vnu4GAQdMYSbU3mu4bkDCyuyaPmf+y54bkLaiAOjrJ5/97bvnlM6+qbDQAIUyXROF3OIew8x9X67Z98Lvvlo2cLU2nOGXIi5qYISBJifM4fj5h9aSIyKnIk90LuEWRMRBB/3K8wtOmY/aBCFP0pMJWD+bkn/e9KcXzZDyv7qouDjt+ggwswg5Xwe8HYtF/rxx7cClVlyLzExhM5yGHoYAY0DGtIvyN5QWzJ3IMg50ns14FZrbk4DRjGt0GU9yGzAEMBHhqAG93n70mQUrXKbgta9OT/EBsK6/fOJ3i19d/IPioiIdKi1Nq6BgMUBhIvOxse+aXrO94K3YPltmZUpt4mAQiGWC9R/y0llglHALhPsPDgZLJBHtUVl5/4GXENQl3IFLzz7p7zXMI5c/8AAHg+lROBRhlkVEei/zFc/u233NkxvW2ConT0mtIWBgyNtn7nQRoi4AAEAolK+Zmb57/oR/A9gOLxiY1i6k+7XnY3NeeyASiQx0rUmnAjczU6FT1++bX7Yv/PjurRCZPYW0lLMxDQNKSYvtKP+3M2h/Yym79asW27zyELWf26jLY0wShEX9EwZQ/c9Z896A1x+gK8QD7KlTzj1/+YayU8PhsCku7tzYTbETUzKbgBtfj+87ZkO0SkMJYQmCLQQIBAHtLat0IgN1Iw3Og5l67bf+Ba9JSFdhAvzO+x//gAgoKi7qVOtf5LT06vthTcXtr+zaztIXIDIa5BJJBjkugJfg384PY3+trXPLU9KARf2XEZHp6VPvPzBn/rOeG9A1APxHRWflG8NHoLhYd2LRUOJzj/ufrhm4xTJMPr8gBphtgLVT2ssSMB1Ly9uytVfzx4m17Y5Ds8870TItZZyYSJ2Z6owOBoMhU/IAaoM4kYiwfv0b8aMp5/0NQBReQDDdGYAGkPH6O0snAgDySzsFAEIoJQD4xMTP+6hsByPDZ4Qb8CPyllBXcAEAAIWFhWbGxRdLH7DkwTmvz3BfY3u3Kq1BACu/2noeM1P4gQc6nl8zUxgFmplpTWXFeUuj1QRBAlonR9HXyUZrpOFmV2i82ZHnmHpP2osxqQY+lIPM2s3i+g+AG9zXpefwdU8AAJkBlevMEyjsFJeTCAxGn/XV0eFbDEGRJIaBMZ6/3xp3o8MZgEPnwG5Dyq+eeOGtmV4sIP0ZwA8vLxjKzD2CwWM6Q+MS6+iYvYp6WixYkSQNwKRh9l1XAoD2vneiEerBRCEOFRfHvnvxGX978vnSDR4IpDcAADgSQM9QKNxpSUFbgGFbhSGQMRZZgNEQHUjtO8ulaEpRD7ZzcVtdAwOgRA9Bl5EJpmRX4EZOGggXFcUBbDvuhHG/hrclmO5iAFhEHf+MSl0QqgF6VFpxgJ05eeRVlKS9iAOgDzMzFRUV2eNHD3ziwTmvToeTfOLVCHTB59kRUmNZPaLaAoyz/UQeAnTtBUNEHIlEjGVrccOU828HsNoFAc8VSEOX0X02CIVCncLUNCBsMCCoVTnJLaHyHb170BB9b6rrbzrscDipASlxfG6mxXAiy8xEVLZmV/X/4WBnIXtyCEQjONcIcr/1Fki3oYzMQGFhoRzdN6vkiVfe/x3cajTv9qWfCnby5/sc2u/Yh0MFADrPslOzDqdRqHB6L6KWv/tA++cBHCAeYIioPOD3/bHmsXnH/Wjy+UUuCHjTG9PHBRC1rK3jxYkqO1V/jLanAOmQJNTQOXQuADT/pTLxSBhQJJAhZPODRi4IIBa3xI8mn3/LrGdKl8MLCnriSRfwzACR3AVkQAJ+RfAZ6BaFaZ3GIUEQ0bZrL8svmvX8m1F4QcF0ov9u2V3n9AUgwDaG3fnzCfexa7Tm6kgG0dEBQWIAbKDBAAnAaOQQIVvK9aqlbxYOh00kEpFEtGzN7srLATzvgoCXKpwebsCh/PmeHODRMMhhAsagr1LoI8TWg9qoLSoq0hODQTW6T87L73y+7go4vQO8nQFPPEl3u+AEAUQgbpuBwKqDztRYFA7bkaVL/acfP+r5D77YcluKK+CBwKFqhoX7f4kZ9vUcw8b20Jt7tIZyd093o5mdgsnACAOCgIGPJST5Ne8D8FarUrWKxo2LFxZG5NePGfKvNz5ceaMHAoc88HjPPR3jDgCUm50JAnKEwMjsnGoA1a3O1YxECk1hYaE852tHPfju8i0/dUGgNiDlySHjgxNEgLwwUFpCQHJoKIzpl5mJQf7sNQBqVKvfmoiJSBcWRuQZ44bes3pb2eZR/XMfA5AJL0+go4FeA0AoFOqUwi2C6EHu+GmHervjqFPoflN0/UCvS/15c6PoTaXpNuc1zT3vxl7b2fkLDMBIAWICtM0DMvNwWEb2SqI2GsnKzCguLtKGfycOH9Djv1U2iopffGudq/xeNyFPPOlMAHDHhStDgG2onwpgkD9QkgzbtNkHcYiDJSUqW+GNwovOuOihyMKPUZs27LkE3VwMTHWy4y+33PKl9spvaK+8LffQW5Kf0OCQzWacY3PmAnRYY1RmGMEgbYsjNfNIYC0AqDb9ECcF1Q47Vv8LZj79/tmv/+umK8/5ofsSzyXo1ghg4t5NSE8RhmETm7wMnzhcqA0AlrY5AKSgnDulmKLMfPNbHy1fdMbJx9wJYKgLAgJe0lB3jUN4knY+ACAhoLVtjuzZk0b27PMmEdVEmGW7dGxwA4OGmWnCtGn6zFPGPg7g5Jlz5y9C7S6BV0PQ3bRfCMmJapODWzetpv3MDGNMk1S7KVrfWC5CU7S+tdfbXqjMwgdYcToxM5PG+TI+AIB+AKl2/WDHJbCCwaAgoh3M/M1nFi65/bKzTvo5gCw3LkCe5eg25t9rAZSutIwU5yi/HB03lQOBZwAgHzAd8sDC4bBZvHix/Mm995rLJ40PWsDZD855bVGKK+ANjOsGFFwDOrUMqZNnlXoCdyYrEWzbMiNyevC43D4fCKItrlE2HYbYEyZMsO675ZYYCguln+i9G6acO+mDZV9eP+uZkk2eW9BWnl7ntgSLGZCz5yvAxE5KaEdHu92pw63tDtxeUfyOGPZBcMaBsTuHkaUA21U4PTuXxgdy5zEz5YdCAminIOABpbhYM7MgIi2lmGHb+tVHnls0JVOJX0256Iw81KYSe4HCLiI7XfZWGY/3L7csQEiAAXEIdQVKVxFMYM2mF5Q8mdX2fsBTIOJ8Zg10ks+WCBBqbejee+/d9oNL8/8y5aIzjnvo2XcSo8ikp/xdxAWonQosyrV13C4rDggSTM7esyedQPkBsHDZEAMcj5sTe/XhCT36Pk1EuyLMMtE1qtOCNu4J8C233BKD449smFZ4xvUAJj4w+7XHAZSlUFtPmucCdHhLsGAt6IzYrGNHbI/WgJAYC5rGN6sNXZPWuhkH+1kN7mTAScUGkdPM0wD+aFyc1yOPjleqmJkpdXhcekRtw2FTwqxO/83vFBG9eev3LroGQP5/it9c5b7CyyJMU8l311ANcPI20pk1VkxLCHKKETzs7iwWwIAzn5VZjx0wSHxdZrwA4K2Qk5+TjLWpdDnpAnLiRyUlJerLsrJMANuuKzyzl+cKNN/dg9OYBcFgUITD4Q4BzYT//xVwxhfRakAp1mxBGIAlQKZhqtIWVjdhyVti9Q/0Xq1hEwd6r5b8vqnzaup6GQxhNDRJAH6oeJQuzMqxzszIvZ1cVy2cdgwgRR7YuZOvu+SSiveWbzgTQD/U5gp40rR06C4KO/6/YWaxpGzXhR+W7QH5lABrxwwZLy2gw62AG/33GQFj2/rkPn3EpMweLwqi5W7w3SCdAWDHsmUEAO++/+lE11h49L/5DEB1wmdyOXD121Z05JaauFYMIdg4WUGeB9DhQsxgkiCSHLBr6KLsvIr8jOz/Y4BCjTzAdArM0KJw2GbmwQN6553lWn7PjDRD/vvyW2WOK96heQDMzGpBxb5fzN+3ExTIgtSJybPtuwnYkgBec1OBD+RutCZttyXjzVodUJQCJBTisWozqW9fkZ/V8wEiWhMsKZFh2t8hSyvlKi4uTpzPqO9eMnEEvE7DzREDgPdU1CwRRLuAQtkRuwAlzIqIzG7gpjdqqsaurazUSrK0BcNAuUkoHnlrDIzaLgGo3vuwAduGezGJSwM9933Dn3FvMBgUyM83SHcGkJCH5r09CE5HIc//bx4A0MmnfP1JBlBScmO7368gsygFDDP3erliz4/n7d7GIjOTNGvYBBgSIGYIbxegVcylGXYfTAoM4YRciMGQ4OpqfeVhh9OkXv3vJqItY0Mhasj6px0A3O/6/7GoPrthePMk5b4YOFF/3z8ee3nm18b0nhUMsigoKGj3Dkxji4vpDiLzP62LI+W7Dt9EtiEpBcDOWHAYEAy4GcurIwZltGUFX1Pn3VTn47a8VmIBsIRkBWaAiKFtm0/MyFZTMnJ3jQT+5e77m8YhJI3iF65P6QewHMDhSIybS18l7KzahWSwb8bslx+dduUFPyIKGeYQtzf9X8zsm0BkbWGedk/Ftul/Xf+FLbJ7K7ZtMLS7EKnZpLUj++W1xTZgQ/0Dm+oD2F7bj8TOLEZhCJZkEAT3rKrmO48Yp6dm532LiF5tKPKflgwgEokIANi8xxrvKj+nsfInXBPVSYf17+KFHyxYsuFbN1/9re87+7sdp/wW87nPlu+aPv3LVTZn5kkYkwzX1K+l73ifuHnv25bZew29V0NWv6VBvqaugQVghIHl04AimOoK/f3DRouLsvPuIqJX3ZRf0yxL0tmyrF8/AkAL3//8wqsvGA/Xuqo0U3xOANMjxYu29BzY7yFQfEe8UkcdWEgQAu0UxDQIHbpxKE59VEJCSFn7fq707tWLJ004YtGt379oTWVVDQAIIjLtbUlLmJWr/OfPjVU/9ucNK02lzy8DmikuvFEQncWZnWCrBFdU2Zf27acu69m3ZBjRb0qYVX4zGGraKFi4IF9nBPwcrdp7ahq6JwktlADo/rmLim+aPPFWItrUyaxJFhUV6fYstWVmKgVkAZHNzBOLq/f89471a7M3+v1GKUnGjoMgXH/fA4EO8JJrbQQDBAkrbvRxmXlqav8RX34DcophpnxAN4cRpoWSJVJXmXkggFUActIMBGwXLPe9+t7nvzj/G8c9TEQ0MRik/mPH8jEOe+k4Kc034TDYnfXSnsovCCGAwoaZr3iscu/j4a+WZawV0qhAhjDG7ePC1GZFNe3h17ekr39Tn9HcVN+2jDcwARIKYAEjNIgNCBICApZtmcEmhj8ffmzV1Rk9Cojo46b8/rRjAGPHhggI461PNp1+xolDc5E+3YMTlF899N+FSydfcdaPLz7jxNLTTj9DAbAXhcPd1ta4+/y2BLCL+acPVO2++4/rl2OLChjpU8LYtjv0w9ulbW8RDAgYGDIgJECBYMFwjlXD/+/wcbIwo8cVRPRx4rk1+73T4QKLi4sBZvp0+YoLUhQvHSg/AIj75iya/sMrzjp9cWnp27b+rVi0aFG3HXbCzBLM5FL+Y5YwL/zjnq13/7/VK3irL4d9vgzBxtSZ+ONJOz8TErCFs72qNCAgwaw5UFVuQqOPk1Oye/0mk+i1EmZV0ALlTyeKTRkZAf7P3Nc/+c63zjgBnb/9pwHIp1582xo4bOj1k04Y+XC3XmDMIgQgDDCIOECE9caEF9Tsu3nOnm29X9y1zVB2bxGwGYYs2KJpCt7WVL+l9Ly1Lklj73Uw1X6tvx4JJoY0BiAfbGFzoGKfCY86Vl7do/8vhxDddTDKnxYAEAyyCIfJMPNYAB8ByOjEc0sk2MgH5y74+IbJk24lojcLCwtlJBIxHdlooyOUvhigopTa8AAIe9hcVmLFbnqpeu9Zszetwj4ptF9lSNtp8eMUm4A8AOhAACA4vf0EK9hQ7K/aq0NHHKOuy+77s/5E/9zAGzKH0/Cag/m8To8B9P7aKz4AsecWfT7xkonHdeZA0UTQRD44790nb5g86XYi2jRjxmLftGkTrLbeZktE1zviwhI1+8UoBoqB4qIikwgS+QDEmU9cB/z8w4p9427f9tVxC+JVWL5vr6bMTCHA0hgDIuHeII/6t7PHD+fRGBAIhgTADALDNhZnV1VzcNwEdbU/687+RP9cxasCwzDsoCcydToAPPOXDzQzy3/PXVDQif5/AnT4vaXrf3ZbUcE/b4zFEQwGxbRpE6x28XncMWqdZf0BfGM9MHl1LHraP3ZuHr8YNXi3bBe+isYM/Fnsy8mQzoANAePqfHLsXyvSZ9vKYjZn6m97MIvWMpom751w/CsWBoYI0hYQ8MOKR03vaBT/b/RYcbU/684BRL+OMMsxRLHWXGenAgAzkxOxDPXNy/UXJB2ejqX8ACAfmPva0msmn3vrqceOfB2AZGbT3K2Ug7hmZuYeu4DvaiDTANxE0EOwC1DcCGiIejTG7ay61wD9bGBYOZBREYtl7bBiQ+/dvaPPDqtm7DpB+KymHCsry2BDaEgiX0aWgGbYWgMkPHvf0cEwaBgChFFQRgBSwrJiehSTDB51Ai7JyvtZHtE/I8yysA16ZXQqABQXFwsi0iu27f1G0QVn9Ong4F/ys2YWL5h54+Rz/4+IyhAMCrrjDt1eliVUWioB2O/s3RVe5Nc//SIWh08FAEkgQZAkXFhiGNZgNkgYDWfCi9MtnRPWhAAB4faArNevPhYHS4moIOyzbeyLRbEnZmGPtrCnupLhkxrKJ0RmNgmwhLHAxgJBQBi/29DHtNjqp6tVbkm8oCUxgBZZ+KaukQjCyOTWX6yqXJ/cM0/ePvDwbZf5c35ERC8mlL8tYlKdCgD337+MmBkffrz8vKMuPA0dCADJxJ53Vm/+1U1Tzpk+rYiRSKBoTx8kH0AYwKBefaP/27gcc7Z/FUV2roJPwmmmS4AxzgG3s6uz8hIrrJa3OJU3Dm0kdrvAcu3fwBCEZCjl5owygQHFIJkVECyFIhYgw9Bkg1jDBgOCQOxU9nkUoKNZMRAwhDhbbMf26qsHHa6m9T1syWlCXk5E64PMIjVw2/qIQyfKokUwzJxJVs0ooEMiTIkKPvXI04s+AjDltCOGPGabKyQ3o3CiLaQ0P9+AmUYB912Q039rP58/IP1+kenPUv5ApvL7Aiog/EqRT/nIr/wqU/lVhvIJv/IJv/KrgPL73MOfoQL+DBVQfhWQAeWTAaWkXylfhvIHMpXyZ0vly1I+8imfUMonlJRSSa2USE7tgQbBBjEBrEDsA4jA0gILb1BT29L7ugs8hWM4v2OGYiBqVek+sRiFR49Xv+t/+JOnCXkWEa0vYVbhNl6j1HlIl/SFRwD4DEAe2rcDUJJd3PP4K7NvufqbNxBRGfYvw2l3SezZfsX8y9/uWvfnx3ZutLKz+/pqyAJbFnwWwxIimfV1IJp7oHZXCYti2CnWIRLuKnTf2zh/KxyukGQWLQnWNUWf2zuwlw4BxTrn0DCv38/aGgJAxuma7Da+09pmxC1zal4feX2f4Xu+nd3jjp5E97junmgPA9VpDCAUChEAfPDJuomu8ut2VH7bvdZ9r7+/4qe3XP3N24moIjEgsaOvPd/ppkPDgdlXZvUvOzqQ66uimBFxA6EZcWXgTm5qE9JDLvchdi1NnZ38ZMjBk/ayPMQwgqGJna49xGDh5FMolgBJaCuq+9o23TbscPn34eP+e3V2j+PziO5hZnKNZbus004DgFL3sz9fufqU1HXYXv7+A3NLVgA449xvHH1PKFS8DYBxC5A6ngo6D5OIaMP5WdkX3tBzaDQnWsOsDPttp5e+aOPzIi91t9NEwu2QTIABO72SjIAyfsRgtKnYx9/O7iPvO+yEvaGeQ686laiQiDaVMCsQtWufh04JArqIppk588nnF53bTmCULOR5MFL6/I2TC35CRBuAoAiHi+KdvSjc+YiSiN7ZyvzLLwP2Pfes/lxzoJcUmmBESgCwHuVvzBVoCX3nFMrKiWDiQYBGWwJLOnQHao+/l4bBVEtxFQNxEzfaqsJJmT3kd0Ycgwv6DFpwFPADItoAZgcvDiK1t0vEAFL8/14ANsAp/21L/z+ZTfjaB8t/+e2JJ9z14PSZGdnZ2dbkyUU6XWZWJrIB8wHzoWVF7tzw5eXP791i+3r0UE54DgcEgIa2qprTjivRrlu4uwz1AaArsYWDjQG0NnbRaLlvY+Encub2meoYc0ybI3J7yML+/XFOj/4L833+P6EYJVREmltYzdfVASAPwFoAvdsIAJK5/DMjr5efd845N4/ohafcz+J0zOVnZqJQiDgU4nfi+oPfbvvi5JJdO+xAdh8VpzhYEIQRyUvjJqxns+rj6z/8egDQVN87z51oDAzcabzCBgwgDaD9js03tjaIRsVIknTp4JE4Pbf3+5cGMv4MYF5iXS5dutQ/duxYTW24zXcoMYBklP8fj89/+9arz7uOiFaifhuV9FxA0nWJTnoH5tX/W/lxv3drKmxfdk9lC+PMeGeT3Ktgah0ANHdBewDQsvvFRO52ng1JAlZcM6y4Dgio43N6oiCrN07v2WvT6Rk5j/UEwkQUBzNFAFEEGHSCgaJOumMEh876n5r35sdXfevMsWhdElAisaf6pbeW3nnhGeMeJKI9kQjLyUWku0KAO8gswk5c4LB3jbXoXzvXDp+9batFeblKakGw2cnxId3gU/MAoPMBwFF+wEgC1VSjLwmc0W84TiNf9Gs9e799qj9wJ4CPiag8Ffg789w7JxOQiCcGg4qIYtNnv14KYKzrt7cUABKUX816pnT7pLNOv+qiM49dCEC4+6ZdJpMlTGTcLq7rmfmcngOO/PWgrF7XTP9yKaqz8owSPsEmhtT0vIMtf23JSK3ODsB1JNg0llfRnPNhN3NSQMBE43xBTl/64YCh28dl9XhqNPBvACsSVN8txuJ0WJ+dtg2Yj5ABgGlTzv6Xa8FbStWT5bt/f/SlV669LP/sYb18CycGgwpOnnSXm0tV5I5vJqJVY4muvSW3/x13Dj86Pi5WI+yqnRqCnVoBT9JSDDE0GGzZZnTPnjg3q8cjRxDdSkRfEBFHmGViTz9d4lGdzeWImTOeXrT8wcsnHnOtCwSyGeeVoPz89Jurfn35mWP+QUR2MMgcDnf9gXTJDj2OSzD+tXjlk4/t3Xrksxs3merMAJPfJyQLYmawaCiRZ78wH4iEUy7g/tcwmWoPq8wNXB8O8rO40WXr9ivpFAaQ7P/PDKUJFrF9Zs8e6s/9Rz0xXwWuHQzIaURWOq416uSFTsXFxaKwsDB7xpOvPjDtO+d/x/1VY1mBiTiBeOSZBZvPPX/SjUOzaV7ivbpTxx6gNmWYmXtsB372RlVZ6Mny7Xh7+xZUKKmRkS0UBJGxoWFcJXAm8rFIyT13HSUCOepPDa+E/TCE6nyDhuK0dRTC/XWqT1z37xJfE7sZ9RX6wLkIdXztxGuFc00wXPuzDvT761ozQDLD9inTn4X4R/9hX13Vo89RRBRN1/XZqdWA7g0xEycGq0tLQ9NeenfZVxeeOvYGAL0O5LLcN3fBoh9PnnQbEX38yCMlGd/7Xn6suyk/ABQQ2W5coAJAmJnfOzE7b2qJzJ70uq7s+da+PdgTtzWUH8IHkiyEZIYBYLMzMAJOQARMDC3cnj6GGlrRdf1Bcs1qnZ8mlLi2Ppnq67HLMtz/gd3y5VQFJ3e7zKlhbhB1km/qlEC7+QrueTIoOYVAJ3AgDSoXmQAtBIhI7KjYZzb1GzQCwPkAnnNvZNrFpNImnDt//vzsc889Nwqg/6yXFl8Try7/zo8Kz0q0CAsA2Pfvua+/euYZX3/xyMG5i4kolhiM0d19S2YmBy8d94aZh68Fbv6gbM/VS+yagW9W7MGKeAzlsSqGFBpSEqQiIh9JFhCGiVlDkzNKIGkpU6yYqGdpHV2utbV1LB45yuj8CSWtXx0j7+qwSS0wolQfgPf3EBwfpXZHI/mWnPwHwc2ShLPPbkuCkQAMoyMHFDXoJlDizkqYqr32dwYOV6GBo+86guj2EmZZ0IEJPl0OAOqZGDBzNoAj4CQK2XAmncRSlaI7Wv0DSYRZLgM4XAsE/aqByz+3oud/Xr533PLKfYev80mstyxsjcVQwTai0ShgjIHfV+v6C2JHCanh0GudxV1LtZMvpgY1om6fgsSLkkFLrv156mNLdSEooehU733dQ5DzfgQSfr8UIEA75XT13ZqWNPJsW2AgZyswXq2Py+4h/zx4zEsXZGZdlNjm9VyAJoGViShERFQF4NPUX04MBtVNY8dyYWGhOdSUH3B2CZKxE2cm4E4A0wFMZ2Yf+gw6ZSXwza+qqsZusWpO3FBdESjLsvtHAz6xF4yobWCDQFI5djUZ8CKnAqkWfeuah3pYYRpw7UUiiFbPqlADiuY4G1SPADCIUqYLE7suCKeUNANKEMpswid79nJlpkOLlG2gBZL99Dp1AUOAyQBSifXVVfiqpvwUZu5JRPvS0WilGwAk4gLs0t5aVknAojDZi+CJe490opag1Nn2tAC84x5g5gz07BsAMBzAwJ1A3xggq4HeDPTjFD02AMkUZz8RaTUHa69EHf6QJOYpXEAY03L2aQBSgIkJHDE/Z8fkv65fiZ1CGmT4hZHacQ8gQcZxdZxW2k0nMzXNBkSDqp6Ar2QmoACUcVp6GZ+Pyq1qs5G4Xww4FcDL6RgHUGm+yNPST0mze2SnsoJ+ABU4gBAFEAXwP/foVlLG/EGPkb7Q3etX9Fipo1r5cyVr24UvDZADCMSqwQXULi4AA0zObgyDgUDArDC2WGHMuQBeDqXhUlaeGnUvVlAvcJjAz+TCK+0GeLoT4Dyiu5l50cAx4166f+/mga9XlFl+5feR1hBGQ5OBFgosqMH8gPZIbXbYqg1LECQxSPjEkrI9+FLlnt3RVX4eAHiAwClctduJOwRzCTOf2j/zqOlDdq0798kNazV69HDyJY2EET6nQMftrtReacWpE3zILQiQTCAjxcZoFa/uER0D5I0BsLy9WnsdrHh5pZ50SXETpCQRrfsG8K1f9h3x0M39h8uMsn2wBFgIH6Q2INNxusaAM8kHgIYGtIG2bbNSx3y7gZNBlOyE5TEATzxpveV1aieAOEhet5V55YCsnLv+uXWt3q5AUvkEGacZh3E7pydyB6C5Bb5Q80mUIQKx03WRWANK8io7ipVxezyYZ5WWlnougCeetCEIGGamUmY1iOiv1czbj+jVd9bvVn6CZVVVWuT0kNKOgwScTEgjnP4KLbbtzaTU7jwHZgGGAfx+sSpajZVV+y5k5tuIyHLL4dPCNfNcAE+6RbyjgMhevHixL4vosQvJd+k/Rp/w1YX9+kpTvc+GkvDHCcoWsHyANLpDIqFEBCmE2FVdYTaRHhUHJgNASecMv/UAwJPuLePHj7eZWWYQPXeu8p9/56Cj3ruh3zAlKitNjTRMrCAsAU3kpO3WmZ/AbbI1WGc8G+DMXvD5zBKrEiuBi4Daac2eC+CJJ23MBOAkSEkiWiGBU9cwzxickT31rnWfmwp/LgIyQAbs1A90iDCIlPi4Yje+zO57UnI7ME3cAI8BeNIdgUAzs9DMYiTRtJ/l9f/+XSNPEoNjcYpZVdq4c5apY/QfkiRtitdgdWXZMACj3B+nRT6GBwCedFcQMAxwhFnmED36g7zek+8/5gTr5EBA6mjMhhQQtjOEldiAlAEpalaugDGmjrtQZyJziv8POJ0PmInYKHuFX2RsAy4BkDbbgZ4L4Em3dwkizDJAFGHmdb1HHnfPg2VbvzFn61bbZPik1DbZypmRoAy1S6I+gwGhsMqqwkqr+rh0igN4AOBJtxe316Iioo+Y+du9+4y4Z4TJuvL+jf/jypwMozggyDh7+O2jlwYQJJbt3YU1MvdsZu5DRLvToTrQAwBPDhU2kOiutBPAVXuY3+ljRt/9t90bfTuE1gGppG5E/+tXDooWlx0bCBJib9Q2q2EGADgSwLsoLu706kAPADw51JgAhQDZm+h+i3lN/9y8x/65dU3/T+NR7c/Mltpu+3odp5ydAQqYlTouVsCcC+Dd0sLCTg8EekFATw65uECYyF7M7PMRzb82K++CPxw2buOkrBwZr9xnC3dkN5MAE0G6KuI2qThILSMQC0CR+KxsF1bXVF3kA1BwKM8F8MSTzpQJRJabL/DxhTIw4S/Dxi7+/qBRCmXl2oZmwYBPM0xCQww3GO2v4yIwJ2uv6xxu7xApQJuiUSytKj86zjzCwRQWHgB44knnsIHEIJYd44U859d9hj33y9HHSH+0nLSOGUkCbZEtQMZAk4aCJEuz/p+OZm1Ik+1ADwA8OdRBwLggsG800aU/y+t/+5+Hj4sfZoyo0VEt4XNbk9fOS6yfK5BkBA38nI2pDSxqDfj8/EW8BisryiY4AFDaqdfvBQE98UDArSgsBkQfor8w88eDs7Nn3bN5zeB3KsttlZmhYA5ui9DpEeDgh9OWnVBjNPbE414egCeepBEIMADtdhp6g5kn9Bs+dvZDe7dMfGLbBlv4A5KSJp7dKUsJFU/9d0MgICGMceYZMCFbCORI5UuH6/ZcAE88SZGUTkNb84W6INxn+B9+MXSEklX72BibmRkSBpIZDAMjLBAZ+AxBJMayuYFCwU6GIUG4Mw18gAHyFPHQHrlrACAf+R4D8MSTNGMDieBgNYDffsVc0/sw/x/v+3IFtmf6IXwBZxKRYBgj3RFlDYcLnfiBDSZGwAhE45V0TO5AOkqodx0AgJcJ6Ikn6RoXKCouFiOI7rSYlw8aKWf+bfOKvl8IGyR8REbDxwQjAFs4Fr8hACBmGCLYOm76kZDfsDO/DACfw+nc3KkNQv8/fFA5ERSBCNoAAAAASUVORK5CYII=" alt="">
      <span>
        <b>${t("brand.short")}</b>
        <span>PRACTICE ENGLISH</span>
      </span>
    </a>
    <div class="sidebar__user">
      <div class="avatar avatar--sm">${initials(user.name)}</div>
      <div style="min-width:0">
        <b>${esc(user.name)}</b>
        <span>${ROLE_LABEL[user.role]}</span>
      </div>
    </div>
    <nav class="side-nav">${items}</nav>
    <div class="sidebar__foot">
      <button class="btn-logout" onclick="logout()">${icon("logout")} ${t("shell.signOut")}</button>
    </div>
  </aside>`;
}

function topbarHTML(title, subtitle, user) {
  return `
  <div class="topbar">
    <div class="topbar__left">
      <button class="icon-btn menu-btn" onclick="toggleSidebar()" aria-label="${t("shell.menu")}">${icon("menu")}</button>
      <div>
        <h1>${title}</h1>
        <p>${subtitle}</p>
      </div>
    </div>
    <div class="topbar__actions">
      ${langButtonHTML()}
      <button class="icon-btn" style="position:relative" onclick="openNotices()" aria-label="${t("shell.notifications")}">${icon("bell")}${
        sessionNotices(user).length
          ? '<span style="position:absolute;top:7px;inset-inline-end:9px;width:8px;height:8px;border-radius:50%;background:#ef4444"></span>'
          : ""
      }</button>
      <a class="icon-btn" href="#/profile" aria-label="${t("shell.profile")}">${icon("user")}</a>
    </div>
  </div>`;
}

// هيكل بسيط للصفحات العامة (من غير تسجيل دخول)
function guestShell(title, subtitle, content) {
  return `<div class="exam">
    <div class="exam__top">
      <a class="brand brand--dark" href="#/"><span class="brand__text"><span class="brand__name">${t("brand.short")}</span><span class="brand__sub">PRACTICE ENGLISH</span></span></a>
      <div style="display:flex;gap:8px;align-items:center">${langButtonHTML()}<a class="btn btn--outline btn--sm" href="#/">${icon("arrow-right")} ${t("exam.backHome")}</a></div>
    </div>
    <div class="exam__card" style="max-width:1000px">
      <h2 class="exam__q" style="text-align:start">${title}</h2>
      ${subtitle ? `<p class="exam__hint">${subtitle}</p>` : ""}
      ${content}
    </div>
  </div>`;
}

function shell(role, user, activeKey, title, subtitle, content) {
  return (
    sidebarHTML(role, user, activeKey) +
    `<main class="main">${topbarHTML(title, subtitle, user)}${content}</main>`
  );
}

function toggleSidebar() {
  $("#sidebar").classList.toggle("open");
}
function scrollToId(id, ev) {
  if (ev) ev.preventDefault();
  $("#sidebar").classList.remove("open");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}
function logout() {
  Data.clearSession();
  toast(t("shell.signedOut"));
  location.hash = "#/";
}

/* ============================================================
   8) لوحة الطالب — Student dashboard
   ============================================================ */
function statHTML(kind, ic, label, value) {
  return `<div class="stat stat--${kind}">
    <div class="stat__label"><span class="stat__icon">${icon(ic)}</span>${label}</div>
    <div class="stat__value">${value}</div>
  </div>`;
}

function miniCourseHTML(c, enrolled, progress) {
  const tch = Data.getUser(c.teacherId);
  return `
  <a class="mini-course" href="#/${enrolled ? "course/" : "payment/"}${c.id}">
    ${coverHTML(c, { locked: !enrolled })}
    <div class="mini-course__body">
      <b>${esc(c.title)}</b>
      <div class="mini-course__meta">
        <span>${esc(tch ? tch.name : "")}</span>
        <span>${c.lessons.length} ${t("common.lessons")}</span>
      </div>
      ${
        enrolled
          ? `<div class="progress"><i style="width:${progress || 0}%"></i></div>
           <div class="mini-course__meta"><span>${progress || 0}${t("st.complete")}</span><span>${icon("play")}</span></div>`
          : `<div class="mini-course__meta" style="margin-top:8px"><span class="badge badge--orange">${t("st.notActive")}</span><span>${money(c.price)}</span></div>`
      }
    </div>
  </a>`;
}

// رقم العملية بتاع الطالب: من الجلسة نفسها لو داخل بالكود، أو من دفعاته
function studentRefOf(user) {
  if (!user) return "";
  const id = String(user.id || "");
  if (id.indexOf("ref-") === 0) return id.slice(4);
  return Data.studentRef(user.id, user.email);
}

// بنقرأ نسخة الجلسات مرة واحدة كل ما نفتح الصفحة
const _sessionsFetched = {};
function refreshStudentSessions(user) {
  const ref = studentRefOf(user);
  if (
    !ref ||
    !Sync.enabled ||
    typeof Sync.readSessions !== "function" ||
    _sessionsFetched[ref]
  )
    return;
  _sessionsFetched[ref] = true;
  Sync.readSessions(ref).then((list) => {
    if (!list || !list.length) return;
    Data.saveSessions(ref, list);
    try {
      router();
    } catch (e) {
      /* مش مشكلة */
    }
  });
}

// مواعيد الطالب: من الحجوزات لو البيانات متاحة، ومن نسخة الجلسات لو الدخول برقم العملية
function studentSessions(user) {
  const now = Date.now();
  const seen = {};
  const rows = [];
  const add = (r) => {
    if (!r || !r.id || seen[r.id]) return;
    if (r.status === "cancelled" || r.status === "rejected") return;
    const at = new Date(r.at || 0).getTime();
    if (!at) return;
    if (now > at + (Number(r.duration) || 60) * 60000 + 30 * 60000) return;
    seen[r.id] = true;
    rows.push(r);
  };
  Data.getBookings(user.id)
    .filter((b) => b.status === "upcoming" || b.status === "pending")
    .forEach(add);
  const ref = studentRefOf(user);
  if (ref) Data.getSessions(ref).forEach(add);
  return rows.sort((a, b) => new Date(a.at) - new Date(b.at));
}

function studentApptHTML(r, user) {
  const d = new Date(r.at);
  const tch = r.teacherName || (Data.getUser(r.teacherId) || {}).name || "";
  const course = r.courseId ? Data.getCourse(r.courseId) : null;
  const titleHTML =
    course && canSeeCourse(course, user)
      ? '<a href="#/course/' + course.id + '" style="color:inherit;text-decoration:none">' + esc(r.title) + "</a>"
      : esc(r.title || t("td.sessionTitle"));
  const pending =
    r.status === "pending"
      ? `<span class="badge badge--orange" style="margin-inline-start:6px">${t("st.pendingConfirm")}</span>`
      : "";
  return `
    <div class="appt">
      <div class="appt__date"><b>${d.getDate()}</b><span>${months()[d.getMonth()]}</span></div>
      <div class="appt__body">
        <b>${titleHTML}${pending}</b>
        <span>${icon("clock")} ${fmtTime(r.at)} • ${Number(r.duration) || 60} ${t("common.minutes")}${tch ? " • " + esc(tch) : ""}</span>
      </div>
      ${bookingJoinHTML(r, true)}
    </div>`;
}

function renderStudent() {
  const user = Data.currentUser();
  if (!user) return;
  const myIds = user.courses || [];
  // كتالوج الطالب: الدورات العامة + اللي هو مشترك فيها
  const courses = Data.getCourses().filter(
    (c) => myIds.includes(c.id) || canSeeCourse(c, null),
  );
  const bookings = studentSessions(user);
  refreshStudentSessions(user);

  const lessonsDone = Object.values(user.progress || {}).reduce(
    (a, p) => a + Math.round(p / 25),
    0,
  );

  const pending = Data.getPayments().find(
    (p) => p.userId === user.id && p.status === "pending",
  );
  const banner = pending
    ? `
    <div class="banner">
      ${icon("clock")}
      <div><b>${t("st.bannerTitle")}</b> ${t("st.bannerMethod")}${methodLabel(pending.method)} — ${esc(pending.courseTitle)}.
      ${t("st.bannerFoot")}</div>
    </div>`
    : "";

  const coursesHTML = courses
    .map((c) => {
      const enrolled = myIds.includes(c.id);
      return miniCourseHTML(c, enrolled, (user.progress || {})[c.id] || 0);
    })
    .join("");

  // كارت الدورات يختفي لو مفيش دورات ظاهرة (بدل عنوان فاضي)
  const myCoursesCard = courses.length
    ? `      <div class="card" id="myCourses">
        <div class="card__head">
          <span class="card__title">${t("nav.myCourses")}</span>
          <a class="card__link" href="#/student">${t("st.viewAll")}${icon("chevron-left")}</a>
        </div>
        <div class="mycourses">${coursesHTML}</div>
      </div>`
    : "";

  // رابط حجز جديد: أول مدرس ظاهر، ويختفي لو مفيش مدرسين ظاهرين
  const bTeachers = publicTeachers();
  const newBookingLink = bTeachers.length
    ? '<a class="card__link" href="#/booking/' +
      bTeachers[0].id +
      '">' +
      t("st.newBooking") +
      "</a>"
    : "";

  const appts = bookings.length
    ? bookings.map((r) => studentApptHTML(r, user)).join("")
    : `<div class="empty">${icon("calendar")} ${t("st.noUpcoming")}</div>`;

  // أحدث الدروس من الدورات المفعّلة
  const recentLessons = myIds
    .flatMap((id) => {
      const c = Data.getCourse(id);
      if (!c) return [];
      return c.lessons.slice(0, 2).map((l) => ({ course: c, lesson: l }));
    })
    .slice(0, 4);

  const lastRes = Data.getResults(user.id)[0];
  const examCard = `
      <div class="card">
        <div class="card__head">
          <span class="card__title">${t("exam.lastResult")}</span>
          <a class="card__link" href="#/exam">${t("exam.take")}${icon("chevron-left")}</a>
        </div>
        ${
          lastRes
            ? `<div class="exam-last"><b class="exam-last__lvl">${esc(lastRes.level)}</b><span>${t("exam.score", { s: lastRes.score, t: EXAM_TOTAL })}</span><span class="exam-last__date">${fmtDate(lastRes.createdAt)}</span></div>`
            : `<div class="empty">${icon("clipboard")} ${t("exam.none")}</div>`
        }
      </div>`;

  const lessonsHTML = recentLessons.length
    ? recentLessons
        .map(
          (x) => `
    <div class="list-row">
      <div class="avatar avatar--sm" style="background:var(--tint-blue);color:var(--blue)">${icon("play")}</div>
      <div class="list-row__main">
        <b>${esc(x.lesson.title)}</b>
        <span>${esc(x.course.title)}</span>
      </div>
      <div class="list-row__side">
        <span style="font-size:11.5px;color:var(--muted)">${x.lesson.duration}</span>
        <a class="btn btn--soft btn--sm" href="#/course/${x.course.id}">${t("common.watch")}</a>
      </div>
    </div>`,
        )
        .join("")
    : `<div class="empty">${icon("video")} ${t("st.enrollToStart")}</div>`;

  const content = `
  ${sessionNoticeHTML(user)}
  ${banner}
  <div class="stat-grid">
    ${statHTML("blue", "book", t("nav.courses"), myIds.length)}
    ${statHTML("blue", "video", t("st.statLessonsDone"), lessonsDone)}
    ${statHTML("green", "check-circle", t("st.statTasks"), 3)}
    ${statHTML("purple", "clipboard", t("nav.exams"), 1)}
  </div>

  <div class="dash-grid">
    <div style="display:flex;flex-direction:column;gap:18px;min-width:0">
      ${myCoursesCard}

      <div class="card">
        <div class="card__head"><span class="card__title">${t("st.latestLessons")}</span></div>
        <div class="list">${lessonsHTML}</div>
      </div>

      ${examCard}
    </div>

    <div class="card">
      <div class="card__head">
        <span class="card__title">${t("st.upcoming")}</span>
        ${newBookingLink}
      </div>
      ${appts}
    </div>
  </div>`;

  $("#app-student").innerHTML = shell(
    "student",
    user,
    "home",
    `${t("st.hi")}${esc(user.name.split(" ")[0])}`,
    t("st.subtitle"),
    content,
  );
}

/* ============================================================
   9) لوحة المدرس — Teacher dashboard
   ============================================================ */

/* ============================================================
   8.5) فيديو التعريف والجلسات المباشرة + صفحة المدرس
   ============================================================ */

// عرض الفيديو: ملف مرفوع، يوتيوب، فيميو، أو رابط خارجي
/* ============================================================
   جلسات أونلاين — Jitsi Meet (iframe، من غير API key ولا حساب)
   ============================================================ */
const SESSION_LEAD_MS = 15 * 60 * 1000;

// لينك درايف: بنطلع منه الـ id ونحوّله لصيغة معاينة تشتغل في iframe
function driveId(url) {
  const s = String(url || "");
  const m =
    s.match(/drive\.google\.com\/file\/d\/([\w-]{10,})/) ||
    s.match(/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([\w-]{10,})/) ||
    s.match(/docs\.google\.com\/file\/d\/([\w-]{10,})/);
  return m ? m[1] : "";
}
function drivePreview(url) {
  const id = driveId(url);
  return id ? "https://drive.google.com/file/d/" + id + "/preview" : "";
}

// اسم الغرفة بيتبني من رقم الحجز — الطرفين بيوصلوا لنفس الغرفة من غير أي لينك
// اسم وإيميل الطالب: من حسابه لو موجود، وإلا من دفعاته (الزوار)
function studentContact(userId, fallbackEmail) {
  const u = userId ? Data.getUser(userId) : null;
  if (u && (u.name || u.email))
    return { name: u.name || "", email: u.email || "" };
  const mail = String(fallbackEmail || "").trim().toLowerCase();
  const p = Data.getPayments().find(
    (x) =>
      (userId && x.userId === userId) ||
      (mail && String(x.userEmail || "").toLowerCase() === mail),
  );
  if (p) return { name: p.userName || "", email: p.userEmail || "" };
  return { name: "", email: "" };
}
// اسم يتعرف بيه الطالب دايمًا: الحساب، ثم الدفعة، وإلا رقم مختصر من الحجز أو المستخدم
function studentLabel(userId, fallbackEmail, fallbackId) {
  const c = studentContact(userId, fallbackEmail);
  if (c.name) return c.name;
  const short = String(userId || fallbackId || "")
    .replace(/^u-/, "")
    .replace(/^bk-/, "")
    .slice(0, 7);
  return short ? t("ad.guest") + " · " + short : t("ad.guest");
}

function bookingRoom(b) {
  if (!b) return "";
  if (b.room) return b.room;
  const raw = String(b.id || "").toLowerCase();
  const id = raw.replace(/[^a-z0-9]/g, "");
  let h = 5381;
  for (let i = 0; i < raw.length; i++)
    h = ((h << 5) + h + raw.charCodeAt(i)) >>> 0;
  return "yalla-" + id + "-" + h.toString(36);
}
function ensureRoom(b) {
  if (!b || !b.id) return "";
  // الغرفة بتتاشتق من رقم الحجز، فمفيش داعي نكتبها في قاعدة البيانات
  return bookingRoom(b);
}
// لينك غرفة الجلسة اللي بنكتبه في meetLink
function sessionLink(b) {
  if (!b || !b.id) return "";
  return "https://meet.jit.si/" + encodeURIComponent(bookingRoom(b));
}
function isSessionLink(link) {
  return /^https:\/\/meet\.jit\.si\//i.test(String(link || ""));
}
// الجلسة اتفتحت؟ (العلامة القديمة أو لينك الغرفة)
function sessionStarted(b) {
  return !!(b && (b.sessionOpenedAt || isSessionLink(b.meetLink)));
}

function sessionStart(b) {
  return new Date(b && b.at ? b.at : 0).getTime();
}
function sessionEnd(b) {
  return sessionStart(b) + (Number(b && b.duration) || 60) * 60000;
}
// الجلسة بتفتح قبل الموعد بـ ١٥ دقيقة وتقفل بعد آخرها
function sessionOpen(b) {
  if (!b) return false;
  // الجلسة المقفولة أو الملغية مبتفتحش لحد
  if (b.status === "done" || b.status === "cancelled" || b.status === "rejected")
    return false;
  const now = Date.now();
  if (sessionStarted(b)) return now <= sessionEnd(b) + 30 * 60000;
  return now >= sessionStart(b) - SESSION_LEAD_MS && now <= sessionEnd(b);
}

// وقت فتح الجلسة: من ١٥ دقيقة قبل الموعد لحد آخرها، وبس للحجوزات المؤكدة
function sessionGate(b, teacherScheduled) {
  if (!b) return "none";
  if (
    (b.status === "pending" && !teacherScheduled) ||
    b.status === "cancelled" ||
    b.status === "rejected"
  )
    return "none";
  const now = Date.now();
  if (now < sessionStart(b) - SESSION_LEAD_MS) return "early";
  if (now > sessionEnd(b)) return "late";
  return "ok";
}
// حجز عمله المدرس بنفسه (من غير دفعة) بيبدأ «قيد المراجعة» حسب القواعد،
// ولسه مسموح يفتح جلسته في ميعادها.
function teacherScheduledBooking(b) {
  const me = Data.currentUser();
  if (!b || !me || b.teacherId !== me.id) return false;
  if (b.status !== "pending") return false;
  return !Data.getPayments().some((p) => p.bookingId === b.id);
}
function sessionGateFor(b) {
  return sessionGate(b, teacherScheduledBooking(b));
}

function sessionHint(b) {
  if (!b) return "";
  if (b.status === "done" || b.status === "cancelled") return t("js.waitClosed");
  return Date.now() > sessionEnd(b) ? t("js.ended") : t("js.opensAt");
}
function sessionEmbedURL(b, name) {
  const room = ensureRoom(b);
  const params =
    "config.startWithAudioMuted=true" +
    "&config.prejoinPageEnabled=true" +
    "&userInfo.displayName=" +
    encodeURIComponent(JSON.stringify(name || ""));
  return "https://meet.jit.si/" + encodeURIComponent(room) + "#" + params;
}
// زرار الجلسة: الغرفة أولًا، ولينك المدرس كخطة بديلة
function bookingJoinHTML(b, small) {
  if (!b) return "";
  const cls = small ? "btn btn--teal btn--sm" : "btn btn--teal";
  if (sessionOpen(b))
    return `<a class="${cls}" href="#/session/${esc(b.id)}">${icon("video")} ${t("js.join")}</a>`;
  if (b.meetLink)
    return `<a class="${cls}" href="${esc(b.meetLink)}" target="_blank" rel="noopener">${icon("video")} ${t("common.joinLesson")}</a>`;
  return `<button class="btn btn--outline btn--sm" disabled title="${esc(sessionHint(b))}">${icon("video")} ${t("js.notYet")}</button>`;
}

// زرار "إنشاء جلسة" جنب حجز الطالب — بيشتغل في وقته بس
function teacherSessionButtonsHTML(b) {
  const gate = sessionGateFor(b);
  if (gate === "none") return "";
  if (gate === "early")
    return `<button class="btn btn--outline btn--sm" style="white-space:nowrap" disabled title="${esc(t("js.opensAt"))}">${icon("video")} ${t("td.notYetShort")}</button>`;
  if (gate === "late")
    return `<button class="btn btn--outline btn--sm" style="white-space:nowrap" disabled title="${esc(t("js.ended"))}">${icon("video")} ${t("td.endedShort")}</button>`;
  if (sessionStarted(b)) return bookingJoinHTML(b, true);
  return `<button class="btn btn--teal btn--sm" onclick="openSession('${esc(b.id)}')">${icon("video")} ${t("td.openSessionBtn")}</button>`;
}

// رقم واتساب بصيغة دولية (مصر 20) لو مكتوب محلي
function waNumber(phone) {
  let d = String(phone || "").replace(/\D+/g, "");
  if (!d) return "";
  if (d.indexOf("00") === 0) d = d.slice(2);
  if (d.length === 11 && d.charAt(0) === "0") d = "20" + d.slice(1);
  else if (d.length === 10 && d.charAt(0) === "1") d = "20" + d;
  return d.length >= 10 ? d : "";
}

// صفحة الجلسة نفسها (بتفتح بالمعرّف، والطالب بيدخل بإيميله ورقم عمليته)
function sessionPageURL(b) {
  if (!b || !b.id) return "";
  return location.origin + location.pathname + "#/session/" + b.id;
}

function sessionShareText(b) {
  if (!b) return "";
  const link = b.meetLink || sessionPageURL(b);
  const when = b.at ? fmtDate(b.at) + " • " + fmtTime(b.at) : "";
  return (
    t("wa.intro") +
    (b.title || t("td.sessionTitle")) +
    "\n" +
    when +
    "\n" +
    t("wa.link") +
    " " +
    link
  );
}

// زرار واتساب: بيروح للرقم لو موجود، وإلا بيفتح واتساب تختار الرقم بنفسك
function sessionShareBtnHTML(b) {
  if (!b || !b.id) return "";
  const num = waNumber(b.phone);
  const text = sessionShareText(b);
  const href = num
    ? "https://wa.me/" + num + "?text=" + encodeURIComponent(text)
    : "https://wa.me/?text=" + encodeURIComponent(text);
  const me = Data.currentUser();
  const canEdit = !!(me && (me.role === "teacher" || me.role === "admin"));
  const phoneLink = canEdit
    ? `<a href="javascript:void(0)" onclick="askBookingPhone('${esc(b.id)}')" title="${esc(t("td.phoneEdit"))}" style="font-size:11.5px;font-weight:700;color:var(--blue);text-decoration:underline;white-space:nowrap;direction:ltr">${num ? esc(b.phone) : t("td.phoneAdd")}</a>`
    : "";
  const hint = num
    ? ""
    : `<div style="font-size:11px;color:var(--muted);margin-top:4px;line-height:1.6">${t("td.waNoPhoneHint")}</div>`;
  return `<span style="display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap"><a class="btn btn--soft btn--sm" style="white-space:nowrap" href="${esc(href)}" target="_blank" rel="noopener" title="${esc(num ? t("td.waSend") : t("td.waNoPhone"))}">${t("td.waSend")}</a>${phoneLink}</span>${hint}`;
}

// رقم الطالب على الحجز: المدرس بيكتبه أو بيعدّله، والزرار بيبعت عليه
function askBookingPhone(id) {
  const b = Data.getBookings().find((x) => x.id === id);
  if (!b) return;
  openModal(`<h3>${t("td.phoneTitle")}</h3>
    <p style="font-size:12.5px;color:var(--muted)">${t("td.phoneBody")}</p>
    <div class="field" style="margin-top:14px">
      <label for="bkPhone">${t("td.phoneLabel")}</label>
      <input class="input" id="bkPhone" type="tel" inputmode="numeric" dir="ltr" style="text-align:left" value="${esc(b.phone || "")}" placeholder="01xxxxxxxxx">
    </div>
    <div class="modal__actions">
      <button class="btn btn--blue" onclick="saveBookingPhone('${esc(id)}')">${t("td.phoneSave")}</button>
      <button class="btn btn--outline" onclick="closeModal()">${t("common.cancel")}</button>
    </div>`);
}

function saveBookingPhone(id) {
  const el = $("#bkPhone");
  const digits = String((el && el.value) || "").replace(/\D+/g, "");
  if (digits && (digits.length < 8 || digits.length > 15)) {
    toast(t("td.phoneBad"), "err");
    return;
  }
  const b = Data.getBookings().find((x) => x.id === id);
  if (!b) return;
  Data.updateBooking(id, { phone: digits });
  closeModal();
  toast(digits ? t("td.phoneSaved") : t("td.phoneCleared"), "ok");
  const me = Data.currentUser();
  if (me && me.role === "teacher") renderTeacher();
  else renderAdmin();
}

// رقم الطالب اللي بيدخله بنفسه: بيتحفظ في سجله (refs/<رقم العملية>) وكمان محليًا
async function saveStudentPhone(user, ref, digits) {
  const num = String(digits || "").replace(/\D+/g, "");
  if (!user || !num) return;
  user.phone = num;
  const db = Data._load();
  const hit = (db.users || []).find((x) => x.id === user.id);
  if (hit) {
    hit.phone = num;
    Data._saveLocal();
  }
  const key = Data.normRef(ref || studentRefOf(user));
  if (!key || !Sync.enabled || !Sync._fs) return;
  try {
    await Sync._fs.doc("refs/" + key).update({ phone: num });
  } catch (e) {
    try {
      await Sync._fs.doc("refs/" + key).set({ phone: num }, { merge: true });
    } catch (e2) {
      console.warn("student phone", e2);
    }
  }
}

// حجز من غير رقم: بنجيب الرقم من سجل الطالب ونحطه على الحجز مرة واحدة
const _phoneTried = {};
function bookingRefOf(b) {
  const u = Data.getUser(b.userId);
  if (u) return studentRefOf(u);
  const id = String(b.userId || "");
  return id.indexOf("ref-") === 0 ? id.slice(4) : "";
}
async function backfillBookingPhones() {
  if (!Sync.enabled || !Sync._fs) return 0;
  const me = Data.currentUser();
  if (!me || (me.role !== "teacher" && me.role !== "admin")) return 0;
  const mine = Data.getBookings().filter(
    (b) => me.role === "admin" || b.teacherId === me.id,
  );
  let n = 0;
  for (const b of mine) {
    if (waNumber(b.phone) || _phoneTried[b.id]) continue;
    _phoneTried[b.id] = true;
    const u = Data.getUser(b.userId);
    let num = u ? waNumber(u.phone) : "";
    if (!num) {
      const ref = bookingRefOf(b);
      if (ref) {
        try {
          const snap = await Sync._fs.doc("refs/" + ref).get();
          if (snap && snap.exists) num = waNumber((snap.data() || {}).phone);
        } catch (e) {
          /* مفيش صلاحية قراءة، بنكمل */
        }
      }
    }
    if (num) {
      Data.updateBooking(b.id, { phone: num });
      n++;
    }
  }
  if (n && location.hash.indexOf("/teacher") > -1) renderTeacher();
  return n;
}

// المدرس بيفتح الجلسة على نفس ميعاد حجز الطالب
function openSession(id) {
  const me = Data.currentUser();
  const b = Data.getBookings().find((x) => x.id === id);
  if (!me || !b) return;
  if (b.status === "cancelled" || b.status === "rejected")
    return toast(t("js.notYet"), "err");
  // القواعد بتسمح للمدرس بتعديل meetLink و status بس، فمش بنكتب أي حقل تاني
  const patch = { meetLink: sessionLink(b) };
  if (b.status === "pending") patch.status = "upcoming";
  Data.updateBooking(id, patch);
  const opened = Data.getBookings().find((x) => x.id === id);
  if (opened) Sync.pushSession(opened);
  toast(t("td.sessionOpened"), "ok");
  renderTeacher();
}

// إشعار الطالب إن المدرس فتح الجلسة (من نفس الحجز، مش من جدول جديد)
function sessionNotices(user) {
  if (!user || user.role !== "student") return [];
  return Data.getBookings(user.id)
    .filter(
      (b) =>
        sessionStarted(b) &&
        b.status !== "cancelled" &&
        b.status !== "rejected" &&
        Date.now() <= sessionEnd(b) + 30 * 60000,
    )
    .sort((a, b) => new Date(b.at) - new Date(a.at));
}

function sessionNoticeHTML(user) {
  const list = sessionNotices(user);
  if (!list.length) return "";
  const b = list[0];
  const tch = Data.getUser(b.teacherId);
  return `<div class="banner" id="sessionNotice" style="background:var(--tint-blue);border-color:#cfe0ff;color:#123a7a">
      ${icon("video")}
      <div style="flex:1"><b>${t("js.openedTitle")}</b> ${esc(tch ? tch.name : "")} — ${esc(b.title || t("td.sessionTitle"))}
      <div style="margin-top:2px;font-size:12.5px">${fmtDate(b.at)} • ${fmtTime(b.at)} • ${b.duration || 60} ${t("common.minutes")}</div></div>
      ${bookingJoinHTML(b, true)}
    </div>`;
}

function openNotices() {
  const list = sessionNotices(Data.currentUser());
  if (!list.length) return toast(t("shell.noNotifications"));
  openModal(`<h3>${t("shell.notifications")}</h3>
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px">
      ${list
        .map((b) => {
          const tch = Data.getUser(b.teacherId);
          return `<div class="list-row" style="margin:0">
        <div class="avatar avatar--sm" style="background:var(--tint-blue);color:var(--blue)">${icon("video")}</div>
        <div class="list-row__main"><b>${esc(b.title || t("td.sessionTitle"))}</b>
        <span>${esc(tch ? tch.name : "")} • ${fmtDate(b.at)} • ${fmtTime(b.at)}</span></div>
        <div class="list-row__side">${bookingJoinHTML(b, true)}</div>
      </div>`;
        })
        .join("")}
    </div>
    <div class="modal__actions"><button class="btn btn--outline" onclick="closeModal()">${t("common.done")}</button></div>`);
}

function sessionGuestCard(bookingId) {
  return `<div class="card" style="max-width:460px;margin:0 auto">
    <div class="card__head"><span class="card__title">${t("js.guestTitle")}</span></div>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px">${t("js.guestBody")}</p>
    <div class="field">
      <label for="sgEmail">${t("buy.email")}</label>
      <input class="input" id="sgEmail" type="email" dir="ltr" style="text-align:left" placeholder="example@email.com">
    </div>
    <div class="field">
      <label for="sgRef">${t("js.refLabel")}</label>
      <input class="input" id="sgRef" dir="ltr" style="text-align:left">
    </div>
    <div class="field">
      <label for="sgPhone">${t("q.phone")}</label>
      <input class="input" id="sgPhone" type="tel" inputmode="numeric" dir="ltr" style="text-align:left" placeholder="01xxxxxxxxx">
      <p style="font-size:11.5px;color:var(--muted);margin-top:6px">${t("q.phoneHint")}</p>
    </div>
    <button class="btn btn--blue btn--block" onclick="sessionGuestLogin('${esc(bookingId)}')">${t("js.guestEnter")}</button>
    <p class="exam__hint" style="margin-top:12px"><a href="#/code" style="color:var(--blue);font-weight:700">${t("nav.haveCode")}</a></p>
  </div>`;
}

// الزائر اللي حجز من غير حساب: بيدخل بإيميله ورقم العملية زي صفحة الكود
async function sessionGuestLogin(bookingId) {
  const email = ($("#sgEmail").value || "").trim();
  const ref = ($("#sgRef").value || "").trim();
  const pEl = $("#sgPhone");
  const digits = String((pEl && pEl.value) || "").replace(/\D+/g, "");
  if (digits && (digits.length < 8 || digits.length > 15)) {
    toast(t("q.phoneBad"), "err");
    return;
  }
  if (!email || !ref) {
    toast(t("q.fillAll"), "err");
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    toast(t("q.badEmail"), "err");
    return;
  }
  let me = null;
  if (Sync.enabled && Sync._fs) {
    try {
      const snap = await Sync._fs.doc("refs/" + Data.normRef(ref)).get();
      if (snap.exists) {
        const d = snap.data() || {};
        const mail = String(d.email || "").toLowerCase();
        if (mail && mail !== email.toLowerCase()) {
          toast(t("q.refEmail"), "err");
          return;
        }
        me = {
          id: "ref-" + Data.normRef(ref),
          name: d.name || email.split("@")[0],
          email: email,
          role: "student",
          status: "active",
          demo: false,
          phone: "",
          city: "",
          grade: "",
          courses: d.courseId ? [d.courseId] : [],
          progress: {},
        };
      }
    } catch (e) {
      console.warn("refs", e);
    }
  }
  if (!me) {
    const loc = Data.useReference(email, ref);
    if (!loc.ok) {
      const key =
        {
          missing: "q.refMissing",
          email: "q.refEmail",
          pending: "q.refPending",
          rejected: "q.refRejected",
        }[loc.reason] || "q.refMissing";
      toast(t(key), "err");
      return;
    }
    me = loc.user;
  }
  if (digits) me.phone = digits;
  const db = Data._load();
  db.users = (db.users || []).filter((x) => x.id !== me.id).concat([me]);
  Data._saveLocal();
  if (digits) saveStudentPhone(me, ref, digits);
  Data.setSession(me, true);
  toast(t("q.welcome") + me.name, "ok");
  renderSession(bookingId);
  showScreen("booking");
}

// الطالب اللي داخل برقم عملية مش بيقدر يقرا bookings، فبنقرا نسخة الجلسة
const _sessionReadTried = {};
function sessionFallback(bookingId, user) {
  const ref = studentRefOf(user);
  const cached = ref
    ? Data.getSessions(ref).find((x) => x.id === bookingId)
    : null;
  if (cached) return Object.assign({}, cached, { id: bookingId, sessionOnly: true });
  if (
    Sync.enabled &&
    typeof Sync.readSession === "function" &&
    !_sessionReadTried[bookingId]
  ) {
    _sessionReadTried[bookingId] = true;
    Sync.readSession(bookingId).then((doc) => {
      if (!doc) return;
      if (ref) {
        const list = Data.getSessions(ref)
          .filter((x) => x.id !== bookingId)
          .concat([doc]);
        Data.saveSessions(ref, list);
      }
      try {
        renderSession(bookingId);
      } catch (e) {
        /* مش مشكلة */
      }
    });
  }
  return null;
}

function renderSession(bookingId) {
  const el = $("#app-booking");
  if (!el) return;
  const user = Data.currentUser();
  const b =
    Data.getBookings().find((x) => x.id === bookingId) ||
    sessionFallback(bookingId, user);
  if (!b) {
    el.innerHTML = guestShell(
      t("js.title"),
      "",
      `<div class="empty">${icon("alert")} ${t("js.notFound")}</div>`,
    );
    return;
  }
  const owner = b.userId ? Data.getUser(b.userId) : null;
  const mail = String((user && user.email) || "").toLowerCase();
  const ownerMail = String((owner && owner.email) || "").toLowerCase();
  const allowed =
    !!user &&
    (user.role === "admin" ||
      user.id === b.teacherId ||
      user.id === b.userId ||
      (!!mail && mail === ownerMail) ||
      (b.sessionOnly === true && user.role === "student"));
  if (!allowed) {
    el.innerHTML = guestShell(
      t("js.title"),
      t("js.subtitle"),
      sessionGuestCard(b.id),
    );
    return;
  }
  const tch = Data.getUser(b.teacherId);
  const who = (user && user.name) || (owner && owner.name) || "";
  const head = `<div class="card" style="margin-bottom:14px">
    <div class="card__head">
      <span class="card__title">${esc(b.title || t("js.title"))}</span>
      <span class="badge badge--blue">${fmtDate(b.at)} • ${fmtTime(b.at)}</span>
    </div>
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:12.5px;color:var(--muted)">
      <span>${t("js.with")} <b>${esc(tch ? tch.name : "")}</b></span>
    </div>
    ${
      b.meetLink
        ? `<div style="margin-top:10px"><a class="btn btn--outline btn--sm" href="${esc(b.meetLink)}" target="_blank" rel="noopener">${icon("video")} ${t("js.teacherLink")}</a></div>`
        : ""
    }
  </div>`;
  const isTeacherView = !!(user && b.teacherId === user.id);
  const joinedAt = b.studentJoinedAt || _joinedAt[b.id] || "";
  const waitLine = !isTeacherView
    ? ""
    : joinedAt
      ? `<div id="waitLine" style="margin-bottom:10px"><div class="banner" style="margin:0">${icon("check-circle")}<div style="font-weight:700">${t("js.studentIn")}</div></div></div>`
      : `<div id="waitLine" style="margin-bottom:10px"></div>`;
  const body = sessionOpen(b)
    ? `${waitLine}<iframe src="${esc(sessionEmbedURL(b, who))}"
        allow="camera; microphone; fullscreen; display-capture; autoplay; clipboard-write"
        allowfullscreen
        style="width:100%;height:min(72vh,720px);min-height:420px;border:0;border-radius:16px;background:#0b1220"></iframe>
      <p style="font-size:11.5px;color:var(--muted);margin-top:10px">${t("js.note")}</p>`
    : `<div class="card"><div class="empty">${icon("clock")} ${esc(sessionHint(b))}</div></div>`;
  el.innerHTML = shell(
    user.role,
    user,
    "home",
    t("js.title"),
    t("js.subtitle"),
    `<div style="max-width:1040px;margin:0 auto">${head}${body}</div>`,
  );
  if (isTeacherView && sessionOpen(b) && !joinedAt) startWaitCountdown(b);
  else stopWaitCountdown();
  // الطالب: لما الغرفة تفتح عنده، بنبلّغ السيرفر إنه دخل
  if (!isTeacherView && user && user.role === "student" && sessionOpen(b))
    markStudentJoined(b.id);
}

/* ============================================================
   انتظار الطالب ٥ دقايق بعد ما المدرس يفتح الجلسة
   - العدّاد بيتحدّث في سطر صغير لوحده، من غير ما يعيد رسم الغرفة
   - مفيش أي قطع تلقائي لأي حد
   ============================================================ */
const _joinedAt = {};
const _joinedSent = {};
function markStudentJoined(id) {
  if (!id || _joinedSent[id]) return;
  _joinedSent[id] = true;
  if (typeof Sync.markStudentJoined === "function") Sync.markStudentJoined(id);
}

/* ============================================================
   تنبيه الطالب: المدرس فتح الجلسة — سطر واحد فوق أي صفحة
   ============================================================ */
let _sessionBannerEl = null;
let _sessionBannerId = "";

function hideSessionBanner() {
  if (_sessionBannerEl && _sessionBannerEl.parentNode)
    _sessionBannerEl.parentNode.removeChild(_sessionBannerEl);
  _sessionBannerEl = null;
  _sessionBannerId = "";
}

function showSessionBanner(id) {
  if (!id) return;
  if (_sessionBannerEl && _sessionBannerId === id) return;
  hideSessionBanner();
  const el = document.createElement("div");
  el.id = "sessionBanner";
  el.style.cssText =
    "position:fixed;top:0;left:0;right:0;z-index:9999;display:flex;gap:8px;align-items:center;" +
    "justify-content:space-between;padding:8px 12px;background:#0b6b3a;color:#fff;font-size:13px;" +
    "font-weight:700;box-shadow:0 2px 10px rgba(0,0,0,.25)";
  el.innerHTML =
    `<span>${t("js.teacherOpened")}</span>` +
    `<button class="btn btn--soft btn--sm" style="white-space:nowrap" onclick="goToSession('${esc(id)}')">${t("js.openNow")}</button>`;
  document.body.appendChild(el);
  _sessionBannerEl = el;
  _sessionBannerId = id;
}

function goToSession(id) {
  hideSessionBanner();
  location.hash = "#/session/" + id;
}

function checkSessionBanner() {
  const user = Data.currentUser();
  const hash = String(location.hash || "");
  if (!user || user.role !== "student") return hideSessionBanner();
  if (hash.indexOf("#/session/") === 0) return hideSessionBanner();
  const list = studentSessions(user) || [];
  const live = list.find(
    (b) =>
      sessionStarted(b) &&
      sessionOpen(b) &&
      b.status !== "cancelled" &&
      b.status !== "rejected",
  );
  if (!live) return hideSessionBanner();
  showSessionBanner(live.id);
}

// كل ٣٠ ثانية: نسأل السيرفر عن جلسات الطالب، ولو فيه جلسة اتفتحت نطلّع السطر
function refreshSessionsTick() {
  const user = Data.currentUser();
  if (!user || user.role !== "student") return hideSessionBanner();
  const ref = studentRefOf(user);
  if (!ref) return;
  if (!Sync.enabled || typeof Sync.readSessions !== "function")
    return checkSessionBanner();
  Sync.readSessions(ref)
    .then((list) => {
      if (list && list.length) {
        const cur = Data.getSessions(ref);
        const map = {};
        cur.forEach((x) => {
          if (x && x.id) map[x.id] = x;
        });
        list.forEach((x) => {
          if (x && x.id)
            map[x.id] = Object.assign({}, map[x.id] || {}, x);
        });
        Data.saveSessions(
          ref,
          Object.keys(map).map((k) => map[k]),
        );
      }
      checkSessionBanner();
    })
    .catch(() => {
      checkSessionBanner();
    });
}

const WAIT_MS = 5 * 60 * 1000;
let _waitTimer = null;
const _waitStart = {};

function stopWaitCountdown() {
  if (_waitTimer) {
    clearInterval(_waitTimer);
    _waitTimer = null;
  }
}

function waitLeft(b) {
  if (!b || !b.id) return 0;
  if (!_waitStart[b.id]) _waitStart[b.id] = Date.now();
  return Math.max(0, Math.round((_waitStart[b.id] + WAIT_MS - Date.now()) / 1000));
}

function waitLineHTML(b) {
  const left = waitLeft(b);
  const m = Math.floor(left / 60);
  const s = left % 60;
  return `<div class="banner" style="margin:0;align-items:center">
      ${icon("clock")}
      <div style="font-weight:700">${t("js.waitStudent")} — ${m}:${String(s).padStart(2, "0")}</div>
    </div>`;
}

function waitDoneHTML(b) {
  return `<div class="banner" style="margin:0;display:block">
      <div style="font-weight:700;margin-bottom:8px">${t("js.waitNone")}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn--danger btn--sm" onclick="endWaitSession('${esc(b.id)}')">${t("js.waitEnd")}</button>
        <button class="btn btn--outline btn--sm" onclick="keepWaiting('${esc(b.id)}')">${t("js.waitMore")}</button>
      </div>
    </div>`;
}

function startWaitCountdown(b, restart) {
  stopWaitCountdown();
  if (!b || !b.id) return;
  if (!$("#waitLine")) return;
  if (restart || !_waitStart[b.id]) _waitStart[b.id] = Date.now();
  const tick = () => {
    const box = $("#waitLine");
    if (!box) {
      stopWaitCountdown();
      return;
    }
    if (waitLeft(b) > 0) {
      box.innerHTML = waitLineHTML(b);
      return;
    }
    stopWaitCountdown();
    box.innerHTML = waitDoneHTML(b);
  };
  tick();
  _waitTimer = setInterval(tick, 1000);
}

function keepWaiting(id) {
  const b = Data.getBookings().find((x) => x.id === id);
  if (!b) return;
  _waitStart[id] = Date.now();
  startWaitCountdown(b, true);
}

// المدرس بيقفل الجلسة بنفسه: مفيش قطع تلقائي لحد
function endWaitSession(id) {
  const b = Data.getBookings().find((x) => x.id === id);
  if (!b) return;
  stopWaitCountdown();
  _waitStart[id] = 0;
  Data.updateBooking(id, { status: "done" });
  toast(t("js.waitClosed"), "ok");
  renderSession(id);
}

function videoEmbedHTML(v) {
  const url = (v && v.url) || "";
  if (!url) return "";
  if (v.kind === "file" || /\.(mp4|webm|ogg)(\?|$)/i.test(url)) {
    return `<div class="tp-video"><video src="${esc(url)}" controls playsinline preload="metadata"></video></div>`;
  }
  const drv = driveId(url);
  if (v.kind === "drive" || drv) {
    if (drv)
      return `<div class="tp-video"><iframe src="https://drive.google.com/file/d/${drv}/preview" allow="autoplay; fullscreen" allowfullscreen title="${t("t.introTitle")}"></iframe></div>`;
  }
  const yt = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/,
  );
  if (yt)
    return `<div class="tp-video"><iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen title="${t("t.introTitle")}"></iframe></div>`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm)
    return `<div class="tp-video"><iframe src="https://player.vimeo.com/video/${vm[1]}" allowfullscreen title="${t("t.introTitle")}"></iframe></div>`;
  return `<div class="tp-video"><div class="tp-video__empty">${icon("video")}
    <div>${t("t.extVideo")}</div>
    <a class="btn btn--teal btn--sm" style="margin-top:12px" href="${esc(url)}" target="_blank" rel="noopener">${t("t.openVideo")}</a></div></div>`;
}

// كارت الفيديو في لوحة المدرس (رفع ملف أو رابط)
function videoCardHTML(user) {
  const v = user.video || {};
  return `
  <div class="session-form">
    <div class="field field--full">
      <label for="vidLink">${t("t.videoLinkLabel")}</label>
      <input class="input" id="vidLink" dir="ltr" placeholder="https://www.youtube.com/watch?v=..."
             value="${esc(v.kind === "link" ? v.url || "" : "")}">
    </div>
    <div class="field field--full">
      <label for="vidDrive">${t("tc.videoDrive")}</label>
      <input class="input" id="vidDrive" dir="ltr" style="text-align:left" placeholder="https://drive.google.com/file/d/…/view" value="${esc(v.kind === "drive" ? v.url || "" : "")}">
      <p style="font-size:11.5px;color:var(--muted);margin-top:6px">${t("tc.videoDriveHint")}</p>
    </div>
    <div class="field field--full">
      <label for="vidFile">${t("t.videoFileLabel")}</label>
      <input class="input" type="file" id="vidFile" accept="video/*" onchange="onTeacherVideoFile(event)">
    </div>
    <div class="field--full" style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn--teal btn--sm" onclick="saveTeacherVideo()">${icon("check")} ${t("t.saveLink")}</button>
      ${v.url ? `<button class="btn btn--danger btn--sm" onclick="removeTeacherVideo()">${t("t.removeVideo")}</button>` : ""}
    </div>
  </div>
  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px;margin-bottom:12px">
    ${
      v.url
        ? `<span class="link-state link-state--on">${icon("check-circle")} ${t("t.videoLive")}</span>`
        : `<span class="link-state link-state--off">${icon("alert")} ${t("t.noVideoYet")}</span>`
    }
    <a href="#/teacher-profile/${user.id}" style="margin-inline-start:auto;color:var(--blue);font-weight:700">${t("t.myPublicPage")} ${icon("chevron-left")}</a>
  </div>
  ${v.url ? videoEmbedHTML(v) : ""}`;
}

function saveTeacherVideo() {
  const user = Data.currentUser();
  const url = ($("#vidLink").value || "").trim();
  const drv = ($("#vidDrive").value || "").trim();
  if (!url && !drv) return toast(t("t.needLink"), "err");
  if (drv) {
    const id = driveId(drv);
    if (!id) return toast(t("tc.badDrive"), "err");
    Data.updateTeacher(user.id, {
      video: { kind: "drive", url: drivePreview(drv) },
    });
    toast(t("t.linkSaved"));
    renderTeacher();
    return;
  }
  if (!/^https?:\/\//i.test(url)) return toast(t("t.linkHttp"), "err");
  const did = driveId(url);
  Data.updateTeacher(user.id, {
    video: did
      ? { kind: "drive", url: drivePreview(url) }
      : { kind: "link", url: url },
  });
  toast(t("t.linkSaved"));
  renderTeacher();
}

function onTeacherVideoFile(e) {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  if (f.size > 2 * 1024 * 1024) return toast(t("t.fileTooBig"), "err");
  const reader = new FileReader();
  reader.onload = () => {
    const user = Data.currentUser();
    try {
      Data.updateTeacher(user.id, {
        video: { kind: "file", url: reader.result, name: f.name },
      });
      toast(t("t.videoUploaded"));
      renderTeacher();
    } catch (err) {
      toast(t("t.storageFull"), "err");
    }
  };
  reader.readAsDataURL(f);
}

function removeTeacherVideo() {
  const user = Data.currentUser();
  Data.updateTeacher(user.id, { video: null });
  toast(t("t.videoRemoved"));
  renderTeacher();
}

// جدول المواعيد الأسبوعي (نفس الشكل في الإدارة ولوحة المدرس)
const HOUR_LIST = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
];

function availabilityGridHTML(av) {
  return `<div class="av-grid">${days()
    .map(
      (dn, i) => `
    <div class="av-row">
      <b>${dn}</b>
      <div class="av-hours">
        ${HOUR_LIST.map((h) => `<label class="av-chip"><input type="checkbox" data-dow="${i}" value="${h}" ${((av && av[i]) || []).indexOf(h) > -1 ? "checked" : ""}><span>${h}</span></label>`).join("")}
      </div>
    </div>`,
    )
    .join("")}</div>`;
}

function readAvailabilityGrid() {
  const av = {};
  $$(".av-chip input:checked").forEach((inp) => {
    const d = inp.getAttribute("data-dow");
    (av[d] = av[d] || []).push(inp.value);
  });
  Object.keys(av).forEach((k) => av[k].sort());
  return av;
}

function saveTeacherAvailability() {
  const user = Data.currentUser();
  if (!user) return;
  const av = readAvailabilityGrid();
  if (!Object.keys(av).length) {
    toast(t("tc.needHours"), "err");
    return;
  }
  Data.updateUser(user.id, { availability: av });
  toast(t("td.hoursSaved"), "ok");
  renderTeacher();
}

// جلسات المحاضرات المباشرة (Meet / Zoom)
let sessionEditing = null;

function sessionsCardHTML(user) {
  const rows = Data.getBookings()
    .filter((b) => b.teacherId === user.id)
    .sort((a, b) => new Date(a.at) - new Date(b.at));
  const students = Data.getUsers().filter((u) => u.role === "student");
  const myCourses = Data.getCourses().filter((c) => c.teacherId === user.id);
  const e = sessionEditing
    ? Data.getBookings().find((b) => b.id === sessionEditing)
    : null;
  const d = e ? new Date(e.at) : null;
  const dateVal = d
    ? d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    : "";
  const timeVal = d
    ? String(d.getHours()).padStart(2, "0") +
      ":" +
      String(d.getMinutes()).padStart(2, "0")
    : "";

  return `
  <div class="session-form">
    <div class="field">
      <label for="ssStudent">${t("f.student")}</label>
      <select class="input" id="ssStudent">
        ${students.map((u) => `<option value="${u.id}" ${e && e.userId === u.id ? "selected" : ""}>${esc(u.name)}</option>`).join("")}
      </select>
    </div>
    <div class="field">
      <label for="ssCourse">${t("f.course")}</label>
      <select class="input" id="ssCourse">
        ${myCourses.map((c) => `<option value="${c.id}" ${e && e.courseId === c.id ? "selected" : ""}>${esc(c.title)}</option>`).join("")}
      </select>
    </div>
    <div class="field"><label for="ssDate">${t("f.date")}</label><input class="input" type="date" id="ssDate" value="${dateVal}"></div>
    <div class="field"><label for="ssTime">${t("f.time")}</label><input class="input" type="time" id="ssTime" value="${timeVal}"></div>
    <div class="field">
      <label for="ssPhone">${t("bk.phoneLabel")}</label>
      <input class="input" id="ssPhone" type="tel" inputmode="numeric" dir="ltr" style="text-align:left" placeholder="01xxxxxxxxx" value="${esc(e && e.phone ? e.phone : "")}">
    </div>
    <div class="field field--full">
      <label for="ssLink">${t("t.meetLinkLabel")}</label>
      <input class="input" id="ssLink" dir="ltr" placeholder="https://meet.google.com/xxx-xxxx-xxx" value="${esc(e && e.meetLink ? e.meetLink : "")}">
    </div>
    <div class="field--full" style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn--teal btn--sm" onclick="saveSession()">${icon("check")} ${e ? t("t.saveEdit") : t("t.createSession")}</button>
      ${e ? `<button class="btn btn--outline btn--sm" onclick="resetSessionForm()">${t("t.cancelEdit")}</button>` : ""}
    </div>
  </div>
  <div class="list">
    ${
      rows.length
        ? rows
            .map((b) => {
              const who = studentLabel(b.userId, "", b.id);
              return `<div class="list-row">
        <div class="avatar avatar--sm" style="background:var(--tint-blue);color:var(--blue)">${icon("video")}</div>
        <div class="list-row__main">
          <b>${esc(who)} — ${esc(b.title)}</b>
          <span>${fmtDate(b.at)} • ${fmtTime(b.at)}</span>
        </div>
        <div class="list-row__side" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end">
          ${
            b.meetLink
              ? `<a class="btn btn--soft btn--sm" href="${esc(b.meetLink)}" target="_blank" rel="noopener">${icon("video")} ${t("common.joinLesson")}</a>`
              : `<span class="link-state link-state--off">${icon("alert")} ${t("t.noLink")}</span>`
          }
          <button class="btn btn--soft btn--sm" onclick="editSession('${b.id}')">${t("common.edit")}</button>
        </div>
      </div>`;
            })
            .join("")
        : `<div class="empty">${icon("calendar")} ${t("t.noSessions")}</div>`
    }
  </div>`;
}

function saveSession() {
  const user = Data.currentUser();
  const date = $("#ssDate").value,
    time = $("#ssTime").value;
  if (!date || !time) return toast(t("t.pickDateTime"), "err");
  const link = ($("#ssLink").value || "").trim();
  if (link && !/^https?:\/\//i.test(link))
    return toast(t("t.meetLinkHttp"), "err");
  const studentId = $("#ssStudent").value;
  const courseId = $("#ssCourse").value;
  const phoneEl = $("#ssPhone");
  const phone = phoneEl ? String(phoneEl.value || "").trim() : "";
  const course = Data.getCourse(courseId);
  const at = new Date(date + "T" + time).toISOString();
  if (sessionEditing) {
    Data.updateBooking(sessionEditing, {
      userId: studentId,
      courseId,
      title: course ? course.title : "",
      at,
      meetLink: link,
    });
    const edited = Data.getBookings().find((x) => x.id === sessionEditing);
    if (edited) Sync.pushSession(edited);
    sessionEditing = null;
    toast(t("t.sessionUpdated"));
  } else {
    const made = Data.addBooking({
      userId: studentId,
      teacherId: user.id,
      courseId,
      title: course ? course.title : "",
      at,
      duration: 60,
      meetLink: link,
      // القواعد بتطلب إنشاء الحجز بحالة pending
      status: "pending",
      phone: phone,
    });
    if (made) Sync.pushSession(made);
    toast(t("t.sessionCreated"));
  }
  renderTeacher();
}
function editSession(id) {
  sessionEditing = id;
  renderTeacher();
}
function resetSessionForm() {
  sessionEditing = null;
  renderTeacher();
}

/* ---------- صفحة المدرس العامة ---------- */
// أول يوم فيه مواعيد فعلية (بنتخطى النهارده لو كل مواعيده عدّت)
function firstAvailableDay(tch) {
  const now = new Date();
  const daysList = nextDays(14);
  for (let i = 0; i < daysList.length; i++) {
    const d = daysList[i];
    const hours = teacherHours(tch, d);
    if (!hours.length) continue;
    const isToday = dateKey(d) === dateKey(now);
    const usable = hours.filter((h) => {
      if (!isToday) return true;
      const parts = h.split(":").map(Number);
      return (
        new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          parts[0],
          parts[1],
        ) > now
      );
    });
    if (usable.length) return dateKey(d);
  }
  return null;
}

// منتقي المواعيد في صفحة المدرس: يوم + ساعة، والمحجوز مقفول
function slotPickerHTML(tch) {
  const daysList = nextDays(14);
  const now = new Date();
  const dayChips = daysList
    .map((d) => {
      const iso = dateKey(d);
      const sel = pickState.day === iso ? " sel" : "";
      // اليوم اللي مفيش فيه ساعات مينفعش يبان قابل للاختيار
      const has = teacherHours(tch, d).length > 0;
      const dot = has
        ? `<i style="display:block;width:5px;height:5px;border-radius:50%;background:#16C2B4;margin:4px auto 0"></i>`
        : "";
      return `<button class="slot-day${sel}" ${has ? "" : "disabled"} style="${has ? "" : "opacity:.4"}" onclick="profilePickDay('${iso}')">
      <span>${daysShort()[d.getDay()]}</span><b>${d.getDate()}</b>${dot}</button>`;
    })
    .join("");

  const selDay = pickState.day
    ? daysList.find((d) => dateKey(d) === pickState.day)
    : null;
  let hoursHTML = `<div class="empty" style="grid-column:1/-1">${icon("calendar")} ${t("sl.pickFirst")}</div>`;
  if (selDay) {
    const all = teacherHours(tch, selDay);
    const taken = takenSlots(tch.id, selDay);
    const isToday = dateKey(selDay) === dateKey(now);
    const rows = all
      .map((h) => {
        const isTaken = taken.indexOf(h) > -1;
        let past = false;
        if (isToday) {
          const parts = h.split(":").map(Number);
          past =
            new Date(
              now.getFullYear(),
              now.getMonth(),
              now.getDate(),
              parts[0],
              parts[1],
            ) <= now;
        }
        const off = isTaken || past;
        const sel = pickState.slot === h && !off ? " sel" : "";
        return `<button class="slot${off ? " off" : ""}${sel}" ${off ? "disabled" : `onclick="profilePickSlot('${h}')"`}>
        ${timeLabel(h)}${isTaken ? `<small>${t("sl.taken")}</small>` : ""}</button>`;
      })
      .join("");
    hoursHTML =
      rows ||
      `<div class="empty" style="grid-column:1/-1">${icon("calendar")} ${t("sl.noSlots")}</div>`;
  }

  const chosen =
    pickState.slot && pickState.day
      ? `<div class="note" style="margin-top:14px">${icon("check-circle")}
        <span>${t("sl.chosen")}: <b>${esc(dayLabel(isoToDate(pickState.day)))} — ${timeLabel(pickState.slot)}</b></span></div>`
      : "";

  return `<div class="slot-days">${dayChips}</div>
    <div class="slots" style="margin-top:14px">${hoursHTML}</div>
    ${chosen}`;
}

function renderTeacherProfile(id, attempt = 0) {
  const tch = Data.getUser(id);
  // رابط مباشر أو ريفريش: الداتا العامة ممكن تكون لسه بتوصل، بنستنى بدل ما نحول للرئيسية
  if (!tch && Sync.enabled && attempt < 15) {
    setTimeout(() => renderTeacherProfile(id, attempt + 1), 400);
    return;
  }
  if (
    !tch ||
    tch.role !== "teacher" ||
    !canSeeTeacher(tch, Data.currentUser())
  ) {
    toast(t("tch.teacherNotFound"), "err");
    location.hash = "#/";
    return;
  }
  const courses = Data.getCourses().filter((c) => c.teacherId === tch.id);
  const me = Data.currentUser();
  const isOwner = me && me.id === tch.id;
  const v = tch.video || {};
  const studentsCount = courses.reduce((a, c) => a + (c.students || 0), 0);
  if (pickState.teacherId !== tch.id) {
    pickState.teacherId = tch.id;
    pickState.day = firstAvailableDay(tch);
    pickState.slot = null;
  }

  const html = `
  <div class="tp-wrap">
    <div class="tp-top">
      <a href="#/" class="brand brand--dark">
        <img class="brand__mark" src="data:image/png;base64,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" alt="Yalla Practice English">
        <span class="brand__text"><span class="brand__name">${t("brand.short")}</span><span class="brand__sub">PRACTICE ENGLISH</span></span>
      </a>
      <a class="btn btn--outline btn--sm" href="#/">${icon("arrow-right")} ${t("tp.backHome")}</a>
    </div>

    <div class="tp-hero">
      <div class="tp-card">
        ${tch.photo ? `<img class="tp-photo" src="${esc(tch.photo)}" alt="${esc(tch.name)}">` : `<div class="tp-photo">${initials(tch.name)}</div>`}
        <h1>${esc(tch.name)}</h1>
        <div class="tp-role">${esc(tch.title || t("teacher.defaultTitle"))}</div>
        <div class="tp-stars">${icon("star")} ${tch.rating || 4.5}
          <span style="color:var(--muted);font-weight:600">(${tch.reviews || 0} ${t("tp.reviews")})</span></div>
        <div class="tp-stats">
          <div><b>${courses.length}</b> ${t("tp.statCoursesWord")}</div>
          <div><b>${studentsCount}</b> ${t("tp.statStudentsWord")}</div>
          <div><b>${money(tch.price || 200)}</b>${t("bk.price")}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn--teal" style="flex:1" onclick="document.getElementById('slotsSec').scrollIntoView({behavior:'smooth',block:'start'})">${icon("calendar")} ${t("sl.pickTitle")}</button>
        </div>
      </div>

      <div>
        ${
          v.url
            ? videoEmbedHTML(v)
            : `<div class="tp-video"><div class="tp-video__empty">
          ${icon("video")}
          <div>${t("tp.noVideo")}</div>
          ${isOwner ? `<a href="#/teacher">${t("tp.uploadFromDash")}</a>` : ""}
        </div></div>`
        }

        <div class="tp-sec">
          <h2>${t("tp.about")}</h2>
          <div class="card" style="padding:18px">
            <p style="font-size:13.5px;line-height:1.95;color:#41536B">${esc(tch.bio || t("tp.defaultBio"))}</p>
            <div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:12px;font-size:12.5px;color:var(--muted)">
              <span>${icon("mail")} ${esc(tch.email || "")}</span>
              ${tch.city ? `<span>${icon("user")} ${esc(tch.city)}</span>` : ""}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="tp-sec" id="slotsSec">
      <h2>${t("sl.pickTitle")}</h2>
      <div class="card" style="padding:18px">
        <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px">${t("sl.pickSub")}</p>
        ${
          hasAvailability(tch)
            ? slotPickerHTML(tch)
            : `<div class="empty">${icon("calendar")} ${t("sl.noHours")}</div>`
        }
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">
          <button class="btn btn--blue" onclick="profileContinue()" ${pickState.slot ? "" : 'disabled style="opacity:.5"'}>${t("sl.continue")} ${money(courses.length ? courses[0].price : tch.price || 200)}</button>
        </div>
      </div>
    </div>

    <div class="tp-sec">
      <h2>${t("tp.courses")}</h2>
      ${
        courses.length
          ? `<div class="grid-4">${courses.map(courseCardHTML).join("")}</div>`
          : `<div class="card"><div class="empty">${icon("book")} ${t("tp.noCourses")}</div></div>`
      }
    </div>
  </div>`;

  $("#app-teacher-profile").innerHTML = html;
  // اليوم المختار يبان في الشريط الأفقي
  const selChip = document.querySelector(".slot-day.sel");
  if (selChip && selChip.scrollIntoView)
    selChip.scrollIntoView({ block: "nearest", inline: "center" });
}

// طلاب المدرس = كل اللي ليهم حجز معاه، سواء عندهم حساب أو دفعوا كزوار
function teacherStudents(user) {
  if (!user) return [];
  const seen = {};
  const order = [];
  Data.getBookings()
    .filter(
      (b) =>
        b.teacherId === user.id &&
        b.status !== "cancelled" &&
        b.status !== "rejected" &&
        b.userId,
    )
    .forEach((b) => {
      if (!seen[b.userId]) {
        seen[b.userId] = 0;
        order.push(b.userId);
      }
      seen[b.userId] += 1;
    });
  return order
    .map((id) => {
      const acc = Data.getUser(id);
      const c = studentContact(id, "");
      return {
        id: id,
        name: studentLabel(id, ""),
        email: c.email || "",
        guest: !acc,
        anon: !c.name,
        status: acc ? acc.status || "active" : "guest",
        sessions: seen[id],
      };
    })
    .filter((row) => {
      if (isProtectedRef(row.id, row.email)) return false;
      if (row.guest) return true;
      return row.status !== "pending" && row.status !== "rejected";
    })
    .sort((a, b) => String(a.name).localeCompare(String(b.name)));
}

function teacherStudentsCardHTML(list) {
  return `<div class="card" id="teacherStudentsCard">
    <div class="card__head"><span class="card__title">${t("td.myStudentsList")}</span><span class="badge badge--grey">${list.length}</span></div>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:14px">${t("td.myStudentsHint")}</p>
    <div class="table-wrap table-wrap--stack">
      <table class="table table--stack">
        <thead><tr><th>${t("f.student")}</th><th>${t("f.email")}</th><th>${t("td.studentSessions")}</th><th>${t("th.action")}</th></tr></thead>
        <tbody>${
          list.length
            ? list
                .map(
                  (row) => `
            <tr>
              <td data-l="${t("f.student")}"><b>${esc(row.name)}</b>${
                row.guest && !row.anon
                  ? ` <span class="badge badge--orange">${t("ad.guest")}</span>`
                  : ""
              }</td>
              <td data-l="${t("f.email")}" dir="ltr" style="text-align:start">${esc(row.email || "—")}</td>
              <td data-l="${t("td.studentSessions")}">${row.sessions}</td>
              <td data-l="${t("th.action")}"><div style="display:flex;gap:6px;flex-wrap:wrap">
                <button class="btn btn--teal btn--sm" onclick="scheduleWithStudent('${esc(row.id)}')">${icon("calendar")} ${t("td.bookSession")}</button>
              </div></td>
            </tr>`,
                )
                .join("")
            : `<tr><td colspan="4"><div class="empty">${icon("users")} ${t("td.noStudentsYet")}</div></td></tr>`
        }</tbody>
      </table>
    </div>
  </div>`;
}

// حجز جلسة لطالب من قايمة المدرس — نفس حجز المنصة وغرفة الجيتسي
let scheduleStudentId = null;

function scheduleWithStudent(id) {
  const me = Data.currentUser();
  const c = studentContact(id, "");
  if (!me || !id) return;
  const name = c.name || t("ad.guest");
  scheduleStudentId = id;
  const soon = new Date(Date.now() + 10 * 60000);
  soon.setMinutes(Math.ceil(soon.getMinutes() / 5) * 5);
  const dateVal = dateKey(soon);
  const timeVal =
    String(soon.getHours()).padStart(2, "0") +
    ":" +
    String(soon.getMinutes()).padStart(2, "0");
  const myCourses = Data.getCourses().filter((c) => c.teacherId === me.id);
  openModal(`<h3>${t("td.scheduleTitle")} ${esc(name)}</h3>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px">${t("td.scheduleHint")}</p>
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="field"><label for="scDate">${t("f.date")}</label><input class="input" type="date" id="scDate" value="${dateVal}"></div>
      <div class="field"><label for="scTime">${t("f.time")}</label><input class="input" type="time" id="scTime" value="${timeVal}"></div>
      ${
        myCourses.length
          ? `<div class="field"><label for="scCourse">${t("f.course")}</label><select class="input" id="scCourse">${myCourses.map((c) => `<option value="${esc(c.id)}">${esc(c.title)}</option>`).join("")}</select></div>`
          : ""
      }
    </div>
    <div class="modal__actions">
      <button class="btn btn--teal" onclick="doScheduleWithStudent()">${icon("check")} ${t("td.scheduleBtn")}</button>
      <button class="btn btn--outline" onclick="closeModal()">${t("common.cancel")}</button>
    </div>`);
}

function doScheduleWithStudent() {
  const me = Data.currentUser();
  if (!me || !scheduleStudentId) return;
  const date = ($("#scDate") || {}).value || "";
  const time = ($("#scTime") || {}).value || "";
  if (!date || !time) return toast(t("td.scheduleBadTime"), "err");
  const at = new Date(date + "T" + time);
  if (isNaN(at.getTime())) return toast(t("td.scheduleBadTime"), "err");
  if (at.getTime() < Date.now() - 60000)
    return toast(t("td.schedulePast"), "err");
  const clash = Data.getBookings().some(
    (b) =>
      b.teacherId === me.id &&
      b.status !== "cancelled" &&
      b.status !== "rejected" &&
      Math.abs(new Date(b.at).getTime() - at.getTime()) < 60 * 60000,
  );
  if (clash) return toast(t("td.scheduleTaken"), "err");
  const courseEl = $("#scCourse");
  const courseId = courseEl ? courseEl.value : "";
  const course = courseId ? Data.getCourse(courseId) : null;
  const made = Data.addBooking({
    userId: scheduleStudentId,
    teacherId: me.id,
    courseId: courseId,
    title: course ? course.title : t("td.sessionTitle"),
    at: at.toISOString(),
    duration: 60,
    // القواعد بتطلب إنشاء الحجز بحالة pending، وبعدها فتح الجلسة بيحوّلها upcoming
    status: "pending",
  });
  if (made) Sync.pushSession(made);
  scheduleStudentId = null;
  closeModal();
  toast(t("td.scheduledPending"), "ok");
  renderTeacher();
}

function renderTeacher() {
  const user = Data.currentUser();
  if (!user) return;
  setTimeout(backfillBookingPhones, 900);
  const myCourses = Data.getCourses().filter((c) => c.teacherId === user.id);
  const myStudents = teacherStudents(user);
  const bookings = Data.getBookings().filter((b) => b.teacherId === user.id);
  const revenue = myCourses.reduce((s, c) => s + c.price * c.students, 0);

  // حجوزات المدرس الحقيقية (الأقرب الأول)
  const week = bookings
    .filter((b) => b.status !== "cancelled" && b.status !== "rejected")
    .sort((a, b) => new Date(a.at) - new Date(b.at))
    .slice(0, 6);
  const stateLabel = {
    pending:
      '<span class="badge badge--orange">' + t("st.underReview") + "</span>",
    upcoming:
      '<span class="badge badge--green">' + t("common.upcoming") + "</span>",
  };

  const content = `
  <div class="stat-grid">
    ${statHTML("green", "users", t("nav.myStudents"), myStudents.length)}
    ${statHTML("blue", "book", t("nav.myCourses"), myCourses.length)}
    ${statHTML("purple", "calendar", t("td.statWeek"), week.length)}
    ${statHTML("orange", "cash", t("td.statEarnings"), money(revenue))}
  </div>

  ${teacherStudentsCardHTML(myStudents)}

  <div class="dash-grid">
    <div class="card">
      <div class="card__head">
        <span class="card__title">${t("td.week")}</span>
        <a class="card__link" href="#/teacher">${t("common.viewAll")} ${icon("chevron-left")}</a>
      </div>
      <div class="list">
        ${
          week.length
            ? week
                .map((b) => {
                  const who = studentLabel(b.userId, "", b.id);
                  return `<div class="list-row">
            <div class="avatar avatar--sm" style="background:var(--tint-blue);color:var(--blue)">${icon("calendar")}</div>
            <div class="list-row__main">
              <b>${esc(who)} — ${esc(b.title || "")}</b>
              <span>${fmtDate(b.at)} • ${fmtTime(b.at)}${b.slot ? " • " + timeLabel(b.slot) : ""}</span>
              <span style="margin-top:6px">${sessionShareBtnHTML(b)}</span>
            </div>
            <div class="list-row__side" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end">
              ${stateLabel[b.status] || ""}
              ${teacherSessionButtonsHTML(b)}
            </div>
          </div>`;
                })
                .join("")
            : `<div class="empty">${icon("calendar")} ${t("td.noBookings")}</div>`
        }
      </div>
    </div>

    <div class="card">
      <div class="card__head"><span class="card__title">${t("td.recentBookings")}</span></div>
      ${
        bookings.length
          ? bookings
              .slice(0, 4)
              .map((b) => {
                const who = studentLabel(b.userId, "", b.id);
                return `<div class="list-row">
          <div class="avatar avatar--sm">${initials(who.replace(t("ad.guest") + " · ", ""))}</div>
          <div class="list-row__main"><b>${esc(who)}</b><span>${fmtDate(b.at)} • ${fmtTime(b.at)}</span></div>
          <div class="list-row__side"><span class="badge badge--blue">${t("common.confirmed")}</span></div>
        </div>`;
              })
              .join("")
          : `<div class="empty">${icon("calendar")} ${t("td.noBookings")}</div>`
      }
    </div>
  </div>

  <div class="card" id="teacherCourses">
    <div class="card__head"><span class="card__title">${t("nav.myCourses")}</span></div>
    <div class="table-wrap table-wrap--stack">
      <table class="table table--stack">
        <thead><tr><th>${t("f.course")}</th><th>${t("th.level")}</th><th>${t("nav.students")}</th><th>${t("th.price")}</th><th>${t("th.rating")}</th></tr></thead>
        <tbody>
          ${
            myCourses.length
              ? myCourses
                  .map(
                    (c) => `
            <tr>
              <td data-l=""><b>${esc(c.title)}</b></td>
              <td data-l="${t("th.level")}"><span class="badge badge--blue">${esc(c.level)}</span></td>
              <td data-l="${t("nav.students")}">${c.students}</td>
              <td data-l="${t("th.price")}">${money(c.price)}</td>
              <td data-l="${t("th.rating")}"><span class="stars">${icon("star")} ${c.rating}</span></td>
            </tr>`,
                  )
                  .join("")
              : `<tr><td colspan="5"><div class="empty">${t("common.noCourses")}</div></td></tr>`
          }
        </tbody>
      </table>
    </div>
  </div>

  <div style="display:flex;flex-direction:column;gap:18px;margin-top:18px">
    <div class="card" id="teacherVideoCard">
      <div class="card__head"><span class="card__title">${t("td.videoCard")}</span></div>
      ${videoCardHTML(user)}
    </div>
    <div class="card" id="teacherHoursCard">
      <div class="card__head"><span class="card__title">${t("td.hoursCard")}</span></div>
      <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px">${t("tc.hoursHint")}</p>
      ${availabilityGridHTML(user.availability || {})}
      <button class="btn btn--blue" style="margin-top:14px" onclick="saveTeacherAvailability()">${icon("check")} ${t("td.saveHours")}</button>
    </div>
    <div class="card" id="teacherSessionsCard">
      <div class="card__head"><span class="card__title">${t("td.sessionsCard")}</span></div>
      ${sessionsCardHTML(user)}
    </div>
  </div>`;

  $("#app-teacher").innerHTML = shell(
    "teacher",
    user,
    "home",
    `${t("td.hi")}${esc(user.name)}`,
    t("td.subtitle"),
    content,
  );
}

/* ============================================================
   10) لوحة الإدارة — Admin dashboard
   ============================================================ */
function methodLabel(m) {
  return (
    {
      instapay: t("pm.instapay"),
      vodafone: t("pm.vodafone"),
      visa: t("pm.visa"),
      paypal: t("pm.paypal"),
    }[m] || m
  );
}

// رسم بياني بسيط بالـ SVG (بدون مكتبات)
function revenueChart(values, labels) {
  const W = 560,
    H = 210;
  const padTop = 14,
    padBottom = 26,
    padRight = 40,
    padLeft = 8;
  const plotW = W - padLeft - padRight;
  const plotH = H - padTop - padBottom;
  const rawMax = Math.max.apply(null, values);
  const max = Math.max(4000, Math.ceil(rawMax / 4000) * 4000);
  const n = values.length;
  const step = n > 1 ? plotW / (n - 1) : 0;

  // RTL: أول قيمة على اليمين
  const pt = (i) => {
    const x = W - padRight - i * step;
    const y = padTop + plotH * (1 - values[i] / max);
    return [x, y];
  };
  const pts = values.map((_, i) => pt(i));
  const line = pts
    .map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1))
    .join(" ");
  const area =
    line +
    ` L ${pts[n - 1][0].toFixed(1)} ${padTop + plotH} L ${pts[0][0].toFixed(1)} ${padTop + plotH} Z`;

  const grid = [0, 0.25, 0.5, 0.75, 1]
    .map((t) => {
      const y = padTop + plotH * t;
      const v = Math.round(max * (1 - t));
      return `<line x1="${padLeft}" y1="${y}" x2="${W - padRight}" y2="${y}" stroke="#EEF3FA" stroke-width="1"/>
            <text x="${W - 6}" y="${y + 3.5}" font-size="9.5" fill="#9AA9BD" text-anchor="end" direction="ltr">${fmtNum(v)}</text>`;
    })
    .join("");

  const dots = pts
    .map(
      (p) =>
        `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3" fill="#fff" stroke="#16C2B4" stroke-width="2"/>`,
    )
    .join("");
  const xLabels = labels
    .map((l, i) => {
      const p = pt(i);
      return `<text x="${p[0].toFixed(1)}" y="${H - 8}" font-size="9.5" fill="#9AA9BD" text-anchor="middle">${l}</text>`;
    })
    .join("");

  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t("ad.revenueAria")}">
    <defs>
      <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2EE6D6" stop-opacity=".35"/>
        <stop offset="100%" stop-color="#2EE6D6" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${grid}
    <path d="${area}" fill="url(#areaFill)"/>
    <path d="${line}" fill="none" stroke="#16C2B4" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${xLabels}
  </svg>`;
}

// إيرادات آخر ٧ شهور من المدفوعات المعتمدة (مفيش أرقام تجريبية)
function monthlyRevenue(approved) {
  const out = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const sum = (approved || []).reduce((s, p) => {
      const t = p.createdAt ? new Date(p.createdAt) : null;
      if (!t || isNaN(t.getTime())) return s;
      if (t.getFullYear() !== d.getFullYear() || t.getMonth() !== d.getMonth())
        return s;
      return s + (Number(p.amount) || 0);
    }, 0);
    out.push(sum);
  }
  return out;
}

const BUILD_VERSION = "31";

// شريط تشخيص صغير في لوحة الإدارة: إصدار الملف وأرقام اللي وصل للتطبيق
function adminDiagHTML(studentsCount, guestsCount) {
  const st = Sync.state || "local";
  const tone =
    st === "online" ? "badge--green" : st === "error" ? "badge--red" : "badge--grey";
  return `<div id="adminDiag" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:14px">
    <span class="badge badge--grey">${t("ad.build")} ${BUILD_VERSION}</span>
    <span class="badge badge--grey">${t("ad.diagUsers")} ${Data.getUsers().length}</span>
    <span class="badge badge--grey">${t("ad.diagStudents")} ${studentsCount}</span>
    ${guestsCount ? `<span class="badge badge--orange">${t("ad.guest")} ${guestsCount}</span>` : ""}
    <span class="badge badge--grey">${t("ad.diagPayments")} ${Data.getPayments().length}</span>
    <span class="badge badge--grey">${t("ad.diagBookings")} ${Data.getBookings().length}</span>
    <span class="badge ${tone}">${t("sync." + st)}${Sync.detail ? " • " + esc(Sync.detail) : ""}</span>
    ${
      Object.keys(Sync._denied || {}).length
        ? `<span class="badge badge--red">${t("sync.denied")}: ${esc(Object.keys(Sync._denied).join(", "))}</span>`
        : ""
    }
  </div>`;
}

// مفاتيح الطالب: الحساب، الإيميل، التليفون — للدمج وللإخفاء
function studentRowKeys(row) {
  const keys = [];
  if (row.userId) keys.push("id:" + row.userId);
  if (row.email) keys.push("mail:" + String(row.email).trim().toLowerCase());
  if (row.phone) {
    const tel = String(row.phone).replace(/\D+/g, "");
    if (tel) keys.push("tel:" + tel);
  }
  return keys;
}

// الحسابات المحمية: الأدمن والمدرسين، وحساب اللي داخل دلوقتي.
// دي مبتظهرش في قايمة الطلاب ومبتتمسحش أبدًا.
function protectedAccounts() {
  const out = { ids: {}, mails: {} };
  const add = (u) => {
    if (!u) return;
    if (u.id) out.ids[String(u.id)] = true;
    const m = String(u.email || "").trim().toLowerCase();
    if (m) out.mails[m] = true;
  };
  Data.getUsers().forEach((u) => {
    if (u.role === "admin" || u.role === "teacher") add(u);
  });
  add(Data.currentUser());
  return out;
}

function isProtectedRef(userId, email) {
  const prot = protectedAccounts();
  if (userId && prot.ids[String(userId)]) return true;
  const m = String(email || "").trim().toLowerCase();
  if (m && prot.mails[m]) return true;
  return false;
}

function isProtectedRow(row) {
  if (!row) return false;
  if (isProtectedRef(row.userId, row.email)) return true;
  return isProtectedRef(row.id, "");
}

// قايمة الطلاب في الأدمن = الحسابات المسجّلة + كل اللي دفع أو حجز من غير حساب.
// الزوار بيتجمعوا على userId أو الإيميل. الحذف بقى حذف كامل، مش إخفاء.
function adminStudentRows() {
  const norm = (v) => String(v || "").trim().toLowerCase();
  const rows = [];
  const find = (userId, email) =>
    rows.find(
      (r) =>
        (userId && r.userId && r.userId === userId) ||
        (email && r.email && norm(r.email) === norm(email)),
    );
  const add = (row) => {
    rows.push(row);
    return row;
  };

  // 1) الحسابات
  Data.getUsers()
    .filter((u) => u.role === "student" && !isProtectedRef(u.id, u.email))
    .forEach((u) =>
      add({
        kind: "account",
        id: u.id,
        userId: u.id,
        name: u.name,
        email: u.email || "",
        phone: u.phone || "",
        status: u.status || "active",
        sessions: 0,
        payments: 0,
        paid: 0,
      }),
    );

  // 2) الدفعات: هي اللي فيها اسم الزائر وإيمهيله
  Data.getPayments().forEach((p) => {
    // دفعات الأدمن أو المدرس مش بتعمل صف طالب أصلًا
    if (isProtectedRef(p.userId, p.userEmail)) return;
    let row = find(p.userId, p.userEmail);
    if (!row)
      row = add({
        kind: "guest",
        id: "",
        userId: p.userId || "",
        anon: !(p.userName || studentContact(p.userId, p.userEmail).name),
        name: p.userName || studentLabel(p.userId, p.userEmail),
        email: p.userEmail || "",
        phone: "",
        status: "guest",
        sessions: 0,
        payments: 0,
        paid: 0,
      });
    row.payments += 1;
    if (p.status === "approved") {
      row.paid += Number(p.amount) || 0;
      if (row.kind === "guest") row.status = "active";
    }
  });

  // 3) الحجوزات: عدد الجلسات، وأي حجز من غير حساب بيظهر كمان
  Data.getBookings().forEach((b) => {
    if (!b.userId) return;
    if (isProtectedRef(b.userId, "")) return;
    let row = find(b.userId, "");
    if (!row)
      row = add({
        kind: "guest",
        id: "",
        userId: b.userId,
        name: studentLabel(b.userId, "", b.id),
        anon: true,
        email: "",
        phone: "",
        status: "guest",
        sessions: 0,
        payments: 0,
        paid: 0,
      });
    if (b.status !== "cancelled" && b.status !== "rejected") row.sessions += 1;
  });

  // 4) تجهيز الصفوف وترتيبها
  const out = rows.slice();
  out.forEach((r) => {
    if (r.kind === "guest")
      r.id = "g:" + encodeURIComponent(r.userId || norm(r.email) || r.name);
    r.keys = studentRowKeys(r);
  });
  out.sort((a, b) => {
    const ag = a.kind === "guest" ? 1 : 0;
    const bg = b.kind === "guest" ? 1 : 0;
    if (ag !== bg) return ag - bg;
    return String(a.name || "").localeCompare(String(b.name || ""));
  });
  return out;
}

function renderAdmin() {
  const user = Data.currentUser();
  if (!user) return;
  const studentRows = adminStudentRows();
  const guestCount = studentRows.filter((r) => r.kind === "guest").length;
  const students = registeredStudents();
  const courses = Data.getCourses();
  const payments = Data.getPayments();
  const approved = payments.filter((p) => p.status === "approved");
  const pending = payments.filter((p) => p.status === "pending");
  const revenue = approved.reduce((s, p) => s + p.amount, 0);

  const stLabel = {
    pending:
      '<span class="badge badge--orange">' + t("st.underReview") + "</span>",
    approved:
      '<span class="badge badge--green">' + t("st.approved") + "</span>",
    rejected: '<span class="badge badge--red">' + t("st.rejected") + "</span>",
  };

  const payRows = payments
    .map(
      (p) => `
    <tr>
      <td data-l="">
        <div class="cell-user">
          <div class="avatar avatar--sm">${initials(p.userName)}</div>
          <div style="min-width:0">
            <b>${esc(p.userName)}</b><br>
            <span dir="ltr" style="font-size:11.5px;color:var(--muted)">${esc(p.userEmail || "")}</span>
          </div>
          ${isDemo(p) ? '<span class="badge badge--grey" style="margin-inline-start:6px">' + t("common.demo") + "</span>" : ""}
        </div>
      </td>
      <td data-l="${t("f.course")}">${esc(p.courseTitle)}${p.slotLabel ? `<br><span style="font-size:11.5px;color:var(--muted)">${esc(p.slotLabel)}</span>` : ""}</td>
      <td data-l="${t("th.method")}">${methodLabel(p.method)}</td>
      <td data-l="${t("th.amount")}">${money(p.amount)}</td>
      <td data-l="${t("ad.reference")}"><b dir="ltr" style="font-family:ui-monospace,monospace">${esc(p.reference || "—")}</b></td>
      <td data-l="${t("th.receipt")}">${
        p.receipt
          ? `<button class="btn btn--soft btn--sm" onclick="viewReceipt('${p.id}')">${icon("eye")} ${t("common.view")}</button>`
          : `<span style="color:var(--muted);font-size:12px">${t("ad.noReceipt")}</span>`
      }</td>
      <td data-l="${t("th.status")}">${stLabel[p.status]}</td>
      <td data-l="${t("th.action")}">
        ${
          p.status === "pending"
            ? `<div style="display:flex;gap:6px">
               <button class="btn btn--blue btn--sm" onclick="askApprove('${p.id}')">${t("ad.approveBtn2")}</button>
               <button class="btn btn--danger btn--sm" onclick="askReject('${p.id}')">${t("ad.rejectBtn2")}</button>
             </div>`
            : `<span style="color:var(--muted);font-size:12px">${p.reviewedAt ? fmtDate(p.reviewedAt) : "—"}</span>`
        }
      </td>
    </tr>`,
    )
    .join("");

  const s = Data.getSettings();

  const teachers = Data.getTeachers();
  const editT = teacherEditId ? Data.getUser(teacherEditId) : null;
  const hoursGrid = availabilityGridHTML((editT && editT.availability) || {});

  const teacherRows = teachers.length
    ? teachers
        .map((tc) => {
          const dayCount = Object.keys(tc.availability || {}).filter(
            (k) => (tc.availability[k] || []).length,
          ).length;
          return `
    <tr>
      <td data-l="">
        <div class="cell-user">
          <div class="avatar avatar--sm">${initials(tc.name)}</div>
          <div style="min-width:0"><b>${esc(tc.name)}</b><br>
            <span style="font-size:11.5px;color:var(--muted)">${esc(tc.title || "")}</span><br>
            <span dir="ltr" style="font-size:11px;color:var(--muted)">${esc(tc.email || "")}</span></div>
        </div>
      </td>
      <td data-l="${t("tc.price")}">${money(tc.price || 0)}</td>
      <td data-l="${t("tc.hours")}">${dayCount} ${t("tc.days")}</td>
      <td data-l="${t("tc.video")}">${
        tc.video && tc.video.url
          ? `<span class="badge badge--green">${t("tc.videoLive")}</span>`
          : `<span class="badge badge--grey">${t("tc.noVideo")}</span>`
      }</td>
      <td data-l="${t("th.action")}">
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn btn--soft btn--sm" onclick="editTeacherAdmin('${tc.id}')">${t("tc.edit")}</button>
          <a class="btn btn--soft btn--sm" href="#/teacher-profile/${tc.id}">${icon("eye")} ${t("common.view")}</a>
        </div>
      </td>
    </tr>`;
        })
        .join("")
    : `<tr><td colspan="5"><div class="empty">${t("tc.empty")}</div></td></tr>`;

  const teachersCard = `
  <div class="card" id="teachersCard">
    <div class="card__head">
      <span class="card__title">${t("tc.title")}</span>
      <span class="badge badge--blue">${teachers.length}</span>
    </div>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px">${t("tc.sub")}</p>
    <div class="table-wrap table-wrap--stack">
      <table class="table table--stack">
        <thead><tr><th>${t("tc.name")}</th><th>${t("tc.price")}</th><th>${t("tc.hours")}</th><th>${t("tc.video")}</th><th>${t("th.action")}</th></tr></thead>
        <tbody>${teacherRows}</tbody>
      </table>
    </div>

    <div style="margin-top:18px;padding-top:16px;border-top:1px solid #EEF3FA">
      <div class="card__head" style="margin-bottom:10px">
        <span class="card__title" style="font-size:14px">${editT ? t("tc.edit") + " — " + esc(editT.name) : t("tc.add")}</span>
      </div>
      <div class="form-grid">
        <div class="field"><label for="tName">${t("tc.name")}</label><input class="input" id="tName" value="${esc(editT ? editT.name : "")}"></div>
        <div class="field"><label for="tSpec">${t("tc.specialty")}</label><input class="input" id="tSpec" value="${esc(editT ? editT.title || "" : "")}"></div>
        <div class="field"><label for="tEmail">${t("tc.email")}</label><input class="input" id="tEmail" type="email" dir="ltr" style="text-align:left" value="${esc(editT ? editT.email || "" : "")}"></div>
        <div class="field field--full">
          <p style="font-size:11.5px;color:var(--muted)">${t("tc.loginHint")}</p>
          ${editT ? `<button class="btn btn--soft btn--sm" style="margin-top:8px" onclick="resetTeacherPassword()">${icon("lock")} ${t("tc.resetPass")}</button>` : ""}
        </div>
        <div class="field"><label for="tPrice">${t("tc.price")}</label><input class="input" id="tPrice" type="number" min="0" value="${editT ? editT.price || "" : 200}"></div>
        <div class="field"><label for="tVidLink">${t("tc.videoLink")}</label><input class="input" id="tVidLink" dir="ltr" style="text-align:left" placeholder="https://www.youtube.com/watch?v=..." value="${esc(editT && editT.video && editT.video.kind === "link" ? editT.video.url : "")}"></div>
        <div class="field"><label for="tVidDrive">${t("tc.videoDrive")}</label><input class="input" id="tVidDrive" dir="ltr" style="text-align:left" placeholder="https://drive.google.com/file/d/…/view" value="${esc(editT && editT.video && editT.video.kind === "drive" ? editT.video.url : "")}"><p style="font-size:11.5px;color:var(--muted);margin-top:6px">${t("tc.videoDriveHint")}</p></div>
        <div class="field"><label for="tVidFile">${t("tc.videoFile")}</label><input class="input" type="file" id="tVidFile" accept="video/*" onchange="onAdminTeacherVideo(event)"></div>
      </div>
      <div style="margin-top:16px">
        <b style="font-size:13px">${t("tc.hours")}</b>
        <p style="font-size:11.5px;color:var(--muted);margin:4px 0 10px">${t("tc.hoursHint")}</p>
        <div class="av-grid">${hoursGrid}</div>
      </div>
      <div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap">
        <button class="btn btn--blue" onclick="saveTeacherAdmin()">${icon("check")} ${t("tc.save")}</button>
        ${editT ? `<button class="btn btn--outline" onclick="cancelTeacherEdit()">${t("tc.cancel")}</button>` : ""}
      </div>
    </div>
  </div>`;

  const manualCard = `
  <div class="card" id="manualCard">
    <div class="card__head"><span class="card__title">${t("ad.addManual")}</span></div>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px">${t("ad.manualHint")}</p>
    <div class="form-grid">
      <div class="field"><label for="mpName">${t("ad.manualName")}</label><input class="input" id="mpName"></div>
      <div class="field"><label for="mpEmail">${t("ad.manualEmail")}</label><input class="input" id="mpEmail" type="email" dir="ltr" style="text-align:left" placeholder="student@email.com"></div>
      <div class="field"><label for="mpRef">${t("ad.manualRef")}</label><input class="input" id="mpRef" dir="ltr" style="text-align:left"></div>
      <div class="field"><label for="mpAmount">${t("ad.manualAmount")}</label><input class="input" id="mpAmount" type="number" min="0"></div>
      <div class="field"><label for="mpMethod">${t("ad.manualMethod")}</label>
        <select class="input" id="mpMethod">${METHODS.filter((m) => m.manual)
          .map((m) => `<option value="${m.k}">${m.name}</option>`)
          .join("")}</select></div>
      <div class="field"><label for="mpCourse">${t("ad.manualCourse")}</label>
        <select class="input" id="mpCourse"><option value="">—</option>${courses.map((c) => `<option value="${c.id}">${esc(c.title)}</option>`).join("")}</select></div>
    </div>
    <button class="btn btn--blue" style="margin-top:12px" onclick="saveManualPayment()">${t("ad.manualSave")}</button>
  </div>`;

  const content = `
  ${adminDiagHTML(studentRows.length, guestCount)}
  <div class="stat-grid">
    ${statHTML("green", "users", t("ad.statStudents"), students.length)}
    ${statHTML("blue", "book", t("nav.courses"), courses.length)}
    ${statHTML("orange", "cash", t("ad.statRevenue"), money(revenue))}
    ${statHTML("purple", "card", t("ad.statPending"), pending.length)}
  </div>

  <div class="dash-grid">
    <div class="card">
      <div class="card__head">
        <span class="card__title">${t("ad.totals")}</span>
      </div>
      ${revenueChart(
        monthlyRevenue(approved),
        months().slice(5).concat(months()[0]),
      )}
      <div class="chart-legend"><span><i style="background:#16C2B4"></i>${t("ad.monthlyRevenue")}</span></div>
    </div>

    <div class="card" id="latestStudents">
      <div class="card__head"><span class="card__title">${t("ad.latestStudents")}</span></div>
      <div class="list">
        ${students
          .slice(-4)
          .reverse()
          .map(
            (u) => `
          <div class="list-row">
            <div class="avatar avatar--sm">${initials(u.name)}</div>
            <div class="list-row__main"><b>${esc(u.name)}</b><span>${esc(u.email)}</span></div>
            <div class="list-row__side">${isDemo(u) ? '<span class="badge badge--grey" style="margin-inline-end:6px">' + t("common.demo") + "</span>" : ""}<span class="badge badge--grey">${esc(u.grade || t("role.student"))}</span></div>
          </div>`,
          )
          .join("")}
      </div>
    </div>
  </div>

  <div class="card" id="paymentsCard">
    <div class="card__head">
      <span class="card__title">${t("ad.payments")}</span>
      <span class="badge badge--orange">${pending.length} ${t("ad.pendingOne")}</span>
    </div>
    <div class="table-wrap table-wrap--stack">
      <table class="table table--stack">
        <thead>
          <tr><th>${t("f.student")}</th><th>${t("f.course")}</th><th>${t("th.method")}</th><th>${t("th.amount")}</th><th>${t("ad.reference")}</th><th>${t("th.receipt")}</th><th>${t("th.status")}</th><th>${t("th.action")}</th></tr>
        </thead>
        <tbody>${payRows || `<tr><td colspan="8"><div class="empty">${t("ad.noPayments")}</div></td></tr>`}</tbody>
      </table>
    </div>
  </div>

  <div class="card" id="studentsCard">
    <div class="card__head"><span class="card__title">${t("ad.studentsList")}</span><span class="badge badge--grey">${studentRows.length}</span></div>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:14px">${t("ad.studentsHint")}${guestCount ? " " + t("ad.guestsNote", { n: guestCount }) : ""}</p>
    <div class="table-wrap table-wrap--stack">
      <table class="table table--stack">
        <thead><tr><th>${t("f.student")}</th><th>${t("f.email")}</th><th>${t("th.action")}</th></tr></thead>
        <tbody>${studentRows.length ? studentRows.map((r) => `
          <tr>
            <td data-l="${t("f.student")}"><b>${esc(r.name)}</b>${
              r.kind === "guest" && !r.anon
                ? ` <span class="badge badge--orange">${t("ad.guest")}</span>`
                : ""
            }${
              r.sessions
                ? `<div style="font-size:11.5px;color:var(--muted);margin-top:2px">${r.sessions} ${t("ad.bkCount")}</div>`
                : ""
            }</td>
            <td data-l="${t("f.email")}" dir="ltr" style="text-align:start">${esc(r.email || r.phone || "—")}</td>
            <td data-l="${t("th.action")}"><button class="btn btn--danger btn--sm" onclick="askDeleteStudent('${esc(r.id)}')">${t("ad.delStudent")}</button></td>
          </tr>`).join("") : `<tr><td colspan="3"><div class="empty">${t("ad.noStudents")}</div></td></tr>`}</tbody>
      </table>
    </div>
  </div>

  ${teachersCard}

  ${manualCard}

  <div class="card" id="paySettings">
    <div class="card__head"><span class="card__title">${t("ad.payNumbers")}</span></div>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:14px">
      ${t("ad.payNumbersHint")}
    </p>
    <div class="form-grid">
      <div class="field">
        <label for="setInstapay">${t("ad.instapayNo")}</label>
        <input class="input" id="setInstapay" value="${esc(s.instapay || "")}" dir="ltr" style="text-align:right">
      </div>
      <div class="field">
        <label for="setVodafone">${t("ad.vodafoneNo")}</label>
        <input class="input" id="setVodafone" value="${esc(s.vodafone || "")}" dir="ltr" style="text-align:right">
      </div>
      <div class="field">
        <label for="setPaypal">${t("ad.paypalAcc")}</label>
        <input class="input" id="setPaypal" value="${esc(s.paypal || "")}" dir="ltr" style="text-align:right">
      </div>
    </div>
    <button class="btn btn--blue" onclick="savePaySettings()">${t("ad.saveNumbers")}</button>
  </div>

  <div class="sync-status" id="syncStatus"></div>`;

  $("#app-admin").innerHTML = shell(
    "admin",
    user,
    "home",
    t("ad.title"),
    t("ad.subtitle"),
    content,
  );
  refreshSyncStatus();
}

function savePaySettings() {
  Data.saveSettings({
    instapay: $("#setInstapay").value.trim(),
    vodafone: $("#setVodafone").value.trim(),
    paypal: $("#setPaypal").value.trim(),
  });
  toast(t("ad.numbersSaved"), "ok");
}

let teacherEditId = null;
let adminVideoPending = null;

function editTeacherAdmin(id) {
  teacherEditId = id;
  adminVideoPending = null;
  renderAdmin();
}
function cancelTeacherEdit() {
  teacherEditId = null;
  adminVideoPending = null;
  renderAdmin();
}

function onAdminTeacherVideo(ev) {
  const f = ev.target.files && ev.target.files[0];
  if (!f) return;
  if (f.size > 2 * 1024 * 1024) {
    toast(t("t.fileTooBig"), "err");
    return;
  }
  const rd = new FileReader();
  rd.onload = () => {
    adminVideoPending = { kind: "file", url: rd.result, name: f.name };
    toast(t("tc.videoLive"), "ok");
  };
  rd.readAsDataURL(f);
}

// ===== حساب دخول المدرس =====
// بنستخدم نسخة Firebase تانية عشان جلسة الأدمن ما تتأثرش
function teacherAuth() {
  const name = "yalla-admin-secondary";
  let app = null;
  try {
    app = firebase.app(name);
  } catch (e) {
    app = firebase.initializeApp(FIREBASE_CONFIG, name);
  }
  return firebase.auth(app);
}

function teacherAuthReady() {
  return (
    Sync.enabled &&
    typeof firebase !== "undefined" &&
    typeof firebase.auth === "function"
  );
}

async function createTeacherAccount(email, pass) {
  try {
    const auth = teacherAuth();
    await auth.createUserWithEmailAndPassword(email, pass);
    await auth.signOut();
    return { ok: true, code: "" };
  } catch (err) {
    return { ok: false, code: (err && err.code) || "" };
  }
}

function randomPass() {
  const bytes = new Uint8Array(18);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++)
      bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// حساب دخول المدرس بيتعمل في Firebase Auth لوحده:
// - لو الحساب موجود: بنبعت إيميل تعيين كلمة المرور.
// - لو مش موجود: بنعمله بكلمة مرور مؤقتة بتتولد هنا وبتتبعت لـ Auth بس،
//   مش بتتخزن في أي سجل ومش بتتعرض في الواجهة، وبعدها بنبعت إيميل التعيين.
async function ensureTeacherLogin(email) {
  if (!teacherAuthReady())
    return { ok: false, code: "auth/unavailable", created: false };
  const auth = teacherAuth();
  let created = false;
  try {
    await auth.sendPasswordResetEmail(email);
  } catch (err) {
    const code = (err && err.code) || "";
    if (code !== "auth/user-not-found")
      return { ok: false, code: code, created: false };
    const r = await createTeacherAccount(email, randomPass());
    if (!r.ok && r.code !== "auth/email-already-in-use")
      return { ok: false, code: r.code, created: false };
    created = r.ok;
    try {
      await auth.sendPasswordResetEmail(email);
    } catch (err2) {
      return { ok: false, code: (err2 && err2.code) || "", created: created };
    }
  }
  return { ok: true, code: "", created: created };
}

async function resetTeacherPassword() {
  const cur = teacherEditId ? Data.getUser(teacherEditId) : null;
  const email = ($("#tEmail").value || "").trim();
  if (!cur || !email) {
    toast(t("tc.needEmail"), "err");
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    toast(t("cd.badEmail"), "err");
    return;
  }
  const r = await ensureTeacherLogin(email);
  if (r.ok) toast(r.created ? t("tc.authCreated") : t("tc.resetSent"), "ok");
  else if (r.code === "auth/unavailable") toast(t("tc.loginManual"), "err");
  else toast(t("tc.authFail") + " (" + (r.code || "?") + ")", "err");
}

async function saveTeacherAdmin() {
  const name = ($("#tName").value || "").trim();
  const title = ($("#tSpec").value || "").trim();
  const price = Number(($("#tPrice").value || "").trim());
  const link = ($("#tVidLink").value || "").trim();
  const driveRaw = ($("#tVidDrive").value || "").trim();
  const email = ($("#tEmail").value || "").trim();
  if (!name) {
    toast(t("tc.needName"), "err");
    return;
  }
  if (!price) {
    toast(t("tc.needPrice"), "err");
    return;
  }
  if (!email) {
    toast(t("tc.needEmail"), "err");
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    toast(t("cd.badEmail"), "err");
    return;
  }
  const clash = Data.getUserByEmail(email);
  if (clash && clash.id !== teacherEditId) {
    toast(t("tc.emailTaken"), "err");
    return;
  }

  const availability = readAvailabilityGrid();
  if (!Object.keys(availability).length) {
    toast(t("tc.needHours"), "err");
    return;
  }

  const cur = teacherEditId ? Data.getUser(teacherEditId) : null;
  let video = cur ? cur.video || null : null;
  const driveUrl = drivePreview(driveRaw || link);
  if (adminVideoPending) video = adminVideoPending;
  else if (driveRaw) {
    if (!driveUrl) {
      toast(t("tc.badDrive"), "err");
      return;
    }
    video = { kind: "drive", url: driveUrl };
  } else if (link) {
    video = driveUrl
      ? { kind: "drive", url: driveUrl }
      : { kind: "link", url: link };
  }

  const isNew = !cur;
  Data.saveUser({
    id: cur ? cur.id : uid("u"),
    role: "teacher",
    name: name,
    title: title,
    price: price,
    bio: cur ? cur.bio || "" : "",
    email: email,
    availability: availability,
    video: video,
    rating: cur ? cur.rating || 5 : 5,
    reviews: cur ? cur.reviews || 0 : 0,
    demo: false,
  });
  toast(t("tc.saved"), "ok");
  teacherEditId = null;
  adminVideoPending = null;
  renderAdmin();
  // حساب الدخول: للمدرس الجديد بنعمله في Firebase Auth ونبعتله إيميل يعيّن كلمة المرور.
  // مفيش كلمة مرور بتتخزن في سجلات المدرسين ولا بتتقارن هنا.
  if (!isNew) return;
  const r = await ensureTeacherLogin(email);
  if (r.ok) toast(r.created ? t("tc.authCreated") : t("tc.resetSent"), "ok");
  else if (r.code === "auth/unavailable") toast(t("tc.loginManual"), "err");
  else toast(t("tc.authFail") + " (" + (r.code || "?") + ")", "err");
}

function saveManualPayment() {
  const name = ($("#mpName").value || "").trim();
  const email = ($("#mpEmail").value || "").trim();
  const ref = ($("#mpRef").value || "").trim();
  const amount = Number(($("#mpAmount").value || "").trim());
  const method = $("#mpMethod").value;
  const courseId = $("#mpCourse").value;
  if (!name || !email) {
    toast(t("buy.fillAll"), "err");
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    toast(t("buy.badEmail"), "err");
    return;
  }
  if (!ref) {
    toast(t("pay.needReference"), "err");
    return;
  }
  if (Data.refTaken(ref)) {
    toast(t("ad.refDup"), "err");
    return;
  }

  const course = courseId ? Data.getCourse(courseId) : null;
  const student = Data.ensureStudent(name, email);
  const r = Data.addManualPayment({
    userId: student.id,
    userName: name,
    userEmail: email,
    courseId: courseId,
    courseTitle: course ? course.title : "",
    teacherId: course ? course.teacherId : "",
    method: method,
    amount: amount || (course ? course.price : 0),
    reference: ref,
  });
  if (r && r.error === "duplicate") {
    toast(t("ad.refDup"), "err");
    renderAdmin();
    return;
  }
  toast(t("ad.manualDone"), "ok");
  renderAdmin();
}

function copyRef(ref) {
  try {
    if (navigator.clipboard) navigator.clipboard.writeText(ref);
    toast(ref, "ok");
  } catch (e) {
    toast(ref);
  }
}

function viewReceipt(id) {
  const p = Data.getPayments().find((x) => x.id === id);
  if (!p || !p.receipt) return;
  openModal(`<h3>${t("ad.receiptTitle")}${esc(p.userName)}</h3>
    <p>${methodLabel(p.method)} • ${money(p.amount)} • ${esc(p.courseTitle)}</p>
    <img class="receipt" src="${p.receipt}" alt="${t("pay.receiptAlt")}">
    <div class="modal__actions"><button class="btn btn--blue" onclick="closeModal()">${t("common.close")}</button></div>`);
}

function askApprove(id) {
  const p = Data.getPayments().find((x) => x.id === id);
  if (!p) return;
  openModal(`<h3>${t("ad.approveTitle")}</h3>
    <p>${t("ad.approveBody1")}<b>${esc(p.courseTitle)}</b>${t("ad.approveBody2")}<b>${esc(p.userName)}</b>${t("ad.approveBody3")}<b>${money(p.amount)}</b>.</p>
    <p style="margin-top:8px;font-size:12.5px;color:var(--muted)">${t("pay.reference")}: <b dir="ltr">${esc(p.reference || "—")}</b></p>
    <div class="modal__actions">
      <button class="btn btn--blue" onclick="doApprove('${id}')">${t("ad.approveBtn")}</button>
      <button class="btn btn--outline" onclick="closeModal()">${t("common.cancel")}</button>
    </div>`);
}
function doApprove(id) {
  const r = Data.approvePayment(id);
  closeModal();
  if (r && r.error === "duplicate") {
    toast(t("ad.refDup"), "err");
    renderAdmin();
    return;
  }
  toast(t("ad.approvedToast"), "ok");
  renderAdmin();
}

function askReject(id) {
  const p = Data.getPayments().find((x) => x.id === id);
  if (!p) return;
  openModal(`<h3>${t("ad.rejectTitle")}</h3>
    <p>${t("ad.rejectBody1")}<b>${esc(p.userName)}</b>${t("ad.rejectBody2")}<b>${esc(p.courseTitle)}</b>.</p>
    <div class="modal__actions">
      <button class="btn btn--danger" onclick="doReject('${id}')">${t("ad.rejectBtn")}</button>
      <button class="btn btn--outline" onclick="closeModal()">${t("common.cancel")}</button>
    </div>`);
}
function doReject(id) {
  Data.rejectPayment(id);
  closeModal();
  toast(t("ad.rejectedToast"));
  renderAdmin();
}

function askDeleteStudent(id) {
  const row = adminStudentRows().find((r) => r.id === id);
  if (!row) return;
  if (isProtectedRow(row)) {
    toast(t("ad.purgeProtected"), "err");
    return;
  }
  // بنعدّ اللي هيتحذف قبل ما نسأل، عشان الشاشة تقول بالظبط إيه اللي هيروح
  const f = Data.studentFootprint(row);
  const lines = [];
  if (f.payments.length)
    lines.push(t("ad.purgePayments", { n: f.payments.length }));
  if (f.bookings.length)
    lines.push(t("ad.purgeBookings", { n: f.bookings.length }));
  if (f.results.length)
    lines.push(t("ad.purgeResults", { n: f.results.length }));
  const refKeys = (f.payments || [])
    .map((p) => Data.normRef(p.reference))
    .filter((r, i, a) => r && a.indexOf(r) === i);
  if (refKeys.length) lines.push(t("ad.purgeRefs", { n: refKeys.length }));
  if (f.users.length) lines.push(t("ad.purgeAccount"));
  const list = lines.length
    ? `<ul style="margin:10px 0 0;padding:0;list-style:none;font-size:13px;line-height:1.8">${lines.map((x) => `<li>• ${esc(x)}</li>`).join("")}</ul>`
    : `<p style="margin:10px 0 0;font-size:12.5px;color:var(--muted)">${t("ad.purgeNothing")}</p>`;
  openModal(`<h3>${t("ad.delStudentTitle")}</h3>
    <p>${t("ad.purgeBody1")}<b>${esc(row.name)}</b>${t("ad.purgeBody2")}</p>
    ${list}
    <p style="margin-top:10px;font-size:12.5px;font-weight:700;color:#b42318">${t("ad.purgeNote")}</p>
    <p style="margin-top:6px;font-size:12px;color:var(--muted)" dir="ltr">${esc(row.email || row.phone || "")}</p>
    <div class="modal__actions">
      <button class="btn btn--danger" onclick="doDeleteStudent('${esc(id)}')">${t("ad.purgeBtn")}</button>
      <button class="btn btn--outline" onclick="closeModal()">${t("common.cancel")}</button>
    </div>`);
}
async function doDeleteStudent(id) {
  const row = adminStudentRows().find((r) => r.id === id);
  if (!row) return;
  if (isProtectedRow(row)) {
    closeModal();
    toast(t("ad.purgeProtected"), "err");
    return;
  }
  // مفاتيح الدخول لازم تتقري قبل الحذف، لأن الدفعات نفسها بتتشال
  const f = Data.studentFootprint(row);
  const refs = (f.payments || []).map((p) => p.reference).filter(Boolean);
  const gone = Data.purgeStudent(row);
  if (gone && gone.refused) {
    closeModal();
    toast(t("ad.purgeProtected"), "err");
    return;
  }
  closeModal();
  // refs/<رقم العملية> هو اللي بيفتح للطالب، وبيتشال من السيرفر هنا
  let res = { skipped: true, deleted: 0, failed: [], error: "" };
  try {
    res = await Sync.purgeRefs(refs);
  } catch (e) {
    res = {
      skipped: false,
      deleted: 0,
      failed: refs,
      error: (e && (e.code || e.message)) || "error",
    };
  }
  const me = Data.currentUser();
  if (me && me.role === "teacher") renderTeacher();
  else renderAdmin();
  if (res && !res.skipped && res.failed && res.failed.length) {
    openModal(`<h3>${t("ad.purgeRefsFailTitle")}</h3>
      <p>${t("ad.purgeRefsFail", { n: res.failed.length })}</p>
      <p style="margin-top:8px;font-size:12px;color:var(--muted)" dir="ltr">${esc(res.error || "")}</p>
      <div class="modal__actions"><button class="btn btn--outline" onclick="closeModal()">${t("common.done")}</button></div>`);
    return;
  }
  toast(t("ad.purgeDone"));
}

/* ============================================================
   11) صفحة الدرس — Course / lesson
   ============================================================ */
function renderCourse(id) {
  const user = Data.currentUser();
  if (!user) return;
  const _c = Data.getCourse(id);
  if (!canSeeCourse(_c, user)) {
    toast(t("common.notAvailable"), "err");
    location.hash = "#/";
    return;
  }
  const c = _c || publicCourses()[0];
  const enrolled = (user.courses || []).includes(c.id);
  const tch = Data.getUser(c.teacherId);

  const lessonRows = c.lessons
    .map((l, i) => {
      const locked = !enrolled && !l.free;
      const done = enrolled && i < 1;
      return `<button class="lesson-item ${i === 0 ? "active" : ""}" onclick="pickLesson(${i})">
      <span class="lesson-item__dur">${l.duration}</span>
      <span class="lesson-item__title">${esc(l.title)}</span>
      ${
        locked
          ? `<span class="locked">${icon("lock")}</span>`
          : done
            ? `<span class="done">${icon("check-circle")}</span>`
            : `<span style="color:var(--blue)">${icon("play")}</span>`
      }
    </button>`;
    })
    .join("");

  const lockNote = enrolled
    ? ""
    : `
    <div class="banner" style="margin-bottom:0">
      ${icon("lock")}
      <div><b>${t("c.locked")}</b> ${t("c.freeFirst")}
        <a href="#/buy/c/${c.id}" style="color:var(--blue);font-weight:800;margin-inline-start:6px">${t("c.enroll")}</a></div>
    </div>`;

  const mySession = Data.getBookings(user.id)
    .filter((b) => b.courseId === c.id && b.status === "upcoming")
    .sort((a, b) => new Date(a.at) - new Date(b.at))[0];
  const joinBtn = mySession ? bookingJoinHTML(mySession, false) : "";

  const content = `
  <div class="course-head">
    <div class="course-head__title">
      <span class="badge badge--blue">${esc(c.level)}</span>
      <h2>${esc(c.title)}</h2>
      <span class="stars">${icon("star")} ${c.rating}</span>
    </div>
    <div class="course-teacher">
      <div class="avatar avatar--sm">${initials(tch ? tch.name : "")}</div>
      <div>
        <a href="#/teacher-profile/${c.teacherId}" style="color:inherit;text-decoration:none"><b>${esc(tch ? tch.name : "")}</b></a>
        <span>${esc(tch ? tch.title || "" : "")}</span>
      </div>
      <a class="btn btn--outline btn--sm" href="${user ? "#/booking/" + c.teacherId : "#/buy/c/" + c.id}">${t("common.bookLesson")}</a>
    </div>
  </div>

  ${lockNote}

  <div class="player-layout">
    <div class="card" style="padding:14px">
      <div class="player">
        <img src="data:image/jpeg;base64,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DbM6hrCMYQ7HOQJAuntjbl9WWIhwJ0ofb/L/AIf9iOV3jzeuJvVjCIm1vVpYzEZ1K0ISBNjCVdiYgawLIDuF0/8AGZIfUAQelj0w2BsrwQusPAJ5L6cbLLJeECdDCzQJokJY2U7gLtpru1/cvid0oHkY2WktnME1lJlDdZHHSLeQtPS2G/7X4N15vd3g0baJIOEU7tumE7JS0NixIJRdAxg2R0JSUobKaSPv/kNmXUL3dPwQBZItWTX3aZyU9oXO7brgHGHO2zPq0YSYTF0sOhBGwzask8zbTyaGPGBLC2mIuou0ekZlgm23cf5svU73rze4ajjgQ7dt9nYtknDji5aU9lhPV/mZfIA2S9FqdyezAZB7Dp+W87xv4bbbL+KbH7g8wBbKcJYA8jG2rfkoSE2FQzzD4ltj9yNlsynCY+cMIuhIGQc0kGFvdl0XhvmFq75PS6cRRiWey0h3x4f549yqjze5NOB5cYSL5KGEYZb3S6dMPiBAeoPwiAdGUiSDuZz8tttttt5238N/DbZbHdvgXYLBbLPdvwkFpsMTJ1MOHq0aynZ+BLeQJjjSGnuOzBIDMsOcnsSI6SHqOO4LqJ9Tioz3PCjIS0f5/HjxeuCeX5brYYSnYvqT2kDr2am8L9kMaMdPZ96kW6OMONtttttttttttt438Nt52fw2WXh0uyCwF0cLAnTJT5Jvtn9QfihgznbZTTceF9F37nPYTUjTV2R1PeEf/wAy/wDZ+Pnm9RfLy/NDAJmXoSJZO0lGwbEL0sE6csRHIbbbbbbeNttttt422222222238tnjrnZgju2nW6GnUVtx/0Nt5wkIDjFvPjInb1ZO226OXD42GLe+PnwPHJ8vC22222223lC7H7sjCQsQSccJTV8El6w44s8Ntttl/0tttt/Bedtlt4Wc20nZA3Z4IAZAD1Bn57bbbxsA1msxYWBsA6Rx4SmBSvAlwiHZl6jr8sXu8p9LxyfIwqQ9bdttttt423jfxw5auroRn2EgW22/wCjttvG222y222222285YWBJshuyCeWWMfw2222222222QfeALyxYfgvRK6zMsIzLuJur2N8Y9w6X/tl65h6ZgT+MvkF1FzJ3bW222222228bbwvGLEfl2222222222222222222223nf8AQWC22222222222222222/ip7L2gBhMWhkYbME9kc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" alt="">
        <div class="player__overlay"></div>
        <div class="player__center">
          <button class="play-big" onclick="playDemo()" aria-label="${t("c.play")}">${icon("play")}</button>
          <p>${esc(c.lessons[0].title)} • ${c.lessons[0].duration}</p>
        </div>
        <div class="player__bar">
          ${icon("play")}
          <span dir="ltr">00:00 / ${c.lessons[0].duration}</span>
          <div class="player__track"><i></i></div>
          <span>1080p</span>
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
        ${joinBtn}
        <button class="btn btn--teal" onclick="playDemo()">${icon("play")} ${t("c.start")}</button>
        <button class="btn btn--outline" onclick="toast('${t("c.quizSoon")}')">${icon("clipboard")} ${t("c.viewQuiz")}</button>
        <div style="margin-inline-start:auto;display:flex;align-items:center;gap:8px">
          <span style="font-size:12px;color:var(--muted)">${t("c.lessonRating")}</span>
          <span class="stars">${icon("star")}${icon("star")}${icon("star")}${icon("star")}${icon("star")}</span>
        </div>
      </div>

      <div class="card" style="box-shadow:none;padding:0;margin-top:18px">
        <div class="tabs">
          <button class="tab active" onclick="switchTab(this,'ov')">${t("c.tabOverview")}</button>
          <button class="tab" onclick="switchTab(this,'hw')">${t("c.tabHomework")}</button>
          <button class="tab" onclick="switchTab(this,'nt')">${t("c.tabNotes")}</button>
          <button class="tab" onclick="switchTab(this,'rv')">${t("c.tabReviews")}</button>
        </div>
        <div class="tab-pane active" id="tab-ov">
          <p>${esc(c.desc)}</p>
          <ul style="margin-top:10px;display:flex;flex-direction:column;gap:6px">
            <li>${icon("check")} ${c.lessons.length} ${t("c.liLessons")}${c.hours} ${t("c.liHours")}</li>
            <li>${icon("check")} ${t("c.liExercises")}</li>
            <li>${icon("check")} ${t("c.liFollow")}</li>
          </ul>
        </div>
        <div class="tab-pane" id="tab-hw">
          <div class="list">
            <div class="list-row"><div class="list-row__main"><b>${t("c.hw1")}</b><span>${t("c.hw1Due")}</span></div>
              <div class="list-row__side"><span class="badge badge--orange">${t("c.notSubmitted")}</span></div></div>
            <div class="list-row"><div class="list-row__main"><b>${t("c.hw2")}</b><span>${t("c.submitted")}</span></div>
              <div class="list-row__side"><span class="badge badge--green">${t("teacher.done")}</span></div></div>
          </div>
        </div>
        <div class="tab-pane" id="tab-nt">
          <p style="color:var(--muted)">${t("c.notesHint")}</p>
          <textarea class="input" placeholder="${t("c.notesPh")}" style="margin-top:10px"></textarea>
          <button class="btn btn--soft btn--sm" style="margin-top:10px" onclick="toast('${t("c.noteSaved")}','ok')">${t("c.saveNote")}</button>
        </div>
        <div class="tab-pane" id="tab-rv">
          <div class="list-row"><div class="avatar avatar--sm">أم</div>
            <div class="list-row__main"><b>أحمد محمد</b><span>${t("c.review1")}</span></div>
            <div class="list-row__side stars">${icon("star")}5.0</div></div>
          <div class="list-row"><div class="avatar avatar--sm">نس</div>
            <div class="list-row__main"><b>نورهان علي</b><span>${t("c.review2")}</span></div>
            <div class="list-row__side stars">${icon("star")}4.5</div></div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card__head">
        <span class="card__title">${t("c.content")}</span>
        <span style="font-size:11.5px;color:var(--muted)">${c.lessons.length} ${t("common.lesson1")}</span>
      </div>
      <div class="lesson-list">${lessonRows}</div>
      ${
        enrolled
          ? ""
          : `
      <div style="margin-top:14px;padding-top:14px;border-top:1px solid #EEF3FA">
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:10px">
          <span style="color:var(--muted)">${t("c.price")}</span><b>${money(c.price)}</b>
        </div>
        <a class="btn btn--blue btn--block" href="#/buy/c/${c.id}">${t("c.enroll")}</a>
      </div>`
      }
    </div>
  </div>`;

  const activeKey = "lessons";
  $("#app-course").innerHTML = shell(
    user.role,
    user,
    activeKey,
    t("c.pageTitle"),
    esc(c.title),
    content,
  );
}

function playDemo() {
  toast(t("c.demoToast"));
}
function pickLesson(i) {
  $$(".lesson-item").forEach((el, idx) =>
    el.classList.toggle("active", idx === i),
  );
}
function switchTab(btn, name) {
  const card = btn.closest(".card");
  $$(".tab", card).forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  $$(".tab-pane", card).forEach((p) => p.classList.remove("active"));
  const pane = $("#tab-" + name, card);
  if (pane) pane.classList.add("active");
}

/* ============================================================
   12) صفحة الحجز — Booking
   ============================================================ */
const bookingState = {
  teacherId: "u-teacher",
  year: 0,
  month: 0,
  day: null,
  slot: null,
};
const TIME_SLOTS = ["10:00", "10:30", "17:00", "17:30", "18:00"];

function renderBooking(teacherId) {
  const user = Data.currentUser();
  if (!user) return;
  const teachers = publicTeachers();
  if (!teachers.length) {
    toast(t("common.notAvailable"), "err");
    location.hash = "#/student";
    return;
  }
  const tch = teachers.find((u) => u.id === teacherId) || teachers[0];
  const now = new Date();
  bookingState.teacherId = tch.id;
  if (!bookingState.year) {
    bookingState.year = now.getFullYear();
    bookingState.month = now.getMonth();
  }

  const content = `
  <div class="booking-layout">
    <div class="teacher-panel">
      <div class="avatar avatar--lg" style="margin:0 auto">${initials(tch.name)}</div>
      <h3>${esc(tch.name)}</h3>
      <div class="role">${esc(tch.title || t("teacher.defaultTitle"))}</div>
      <div class="stars" style="justify-content:center;margin-top:8px;gap:6px">
        ${icon("star")} ${tch.rating || 4.5}
        <span style="color:var(--muted);font-weight:600;font-size:11.5px">· ${t("bk.reviews42")}</span>
      </div>

      <div class="teacher-facts">
        <div>${t("bk.experience")}<b>${t("bk.intermediate")}</b></div>
        <div>${t("bk.duration")}<b>${t("bk.min60")}</b></div>
        <div>${t("bk.language")}<b>${t("bk.english")}</b></div>
      </div>

      <div style="font-size:12px;color:var(--muted)">${t("bk.price")}</div>
      <div class="price-tag">${money(tch.price || 200)}</div>

      <button class="btn btn--blue btn--block" style="margin-top:16px" onclick="confirmBooking()">${t("bk.bookNow")}</button>
      <p style="font-size:11.5px;color:var(--muted);margin-top:10px">${esc(tch.bio || "")}</p>
    </div>

    <div class="card">
      <div class="card__head">
        <span class="card__title">${t("bk.title")}</span>
        <span class="badge badge--blue">${bookingState.slot ? t("bk.selected") + timeLabel(bookingState.slot) : t("bk.pickDayTime")}</span>
      </div>
      <div id="calendarBox"></div>
      <div style="margin-top:16px">
        <div style="font-size:13px;font-weight:700;margin-bottom:8px">${t("bk.availableTimes")}</div>
        <div class="slots" id="slotsBox"></div>
      </div>
      <div class="field" style="margin-top:16px">
        <label for="bkPhone">${t("bk.phoneLabel")}</label>
        <input class="input" id="bkPhone" type="tel" inputmode="numeric" dir="ltr" style="text-align:left" placeholder="01xxxxxxxxx">
        <p style="font-size:11.5px;color:var(--muted);margin-top:6px">${t("bk.phoneHint")}</p>
      </div>
      <div class="note">${icon("info")}
        <span>${t("bk.note")}</span>
      </div>
    </div>
  </div>`;

  $("#app-booking").innerHTML = shell(
    user.role,
    user,
    "home",
    t("bk.title"),
    t("bk.subtitle"),
    content,
  );
  drawCalendar();
  drawSlots();
}

function drawCalendar() {
  const { year, month } = bookingState;
  const first = new Date(year, month, 1);
  const startDow = first.getDay(); // 0 = الأحد
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  let cells = "";
  for (let i = 0; i < startDow; i++) cells += `<div class="cal-day off"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const isPast =
      new Date(year, month, d) <
      new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const isToday =
      d === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear();
    const sel = bookingState.day === d ? " sel" : "";
    cells += `<button class="cal-day${isPast ? " off" : ""}${isToday ? " today" : ""}${sel}"
      ${isPast ? "disabled" : `onclick="pickDay(${d})"`}>${d}</button>`;
  }

  $("#calendarBox").innerHTML = `
    <div class="cal-head">
      <button class="icon-btn" onclick="shiftMonth(-1)" aria-label="${t("bk.prevMonth")}">${icon("chevron-right")}</button>
      <b>${months()[month]} ${year}</b>
      <button class="icon-btn" onclick="shiftMonth(1)" aria-label="${t("bk.nextMonth")}">${icon("chevron-left")}</button>
    </div>
    <div class="cal-grid">
      ${daysShort()
        .map((d) => `<div class="cal-dow">${d}</div>`)
        .join("")}
      ${cells}
    </div>`;
}

function drawSlots() {
  const box = $("#slotsBox");
  if (!box) return;
  if (!bookingState.day) {
    box.innerHTML = `<div class="empty" style="grid-column:1/-1">${icon("calendar")} ${t("bk.pickDayFirst")}</div>`;
    return;
  }
  box.innerHTML = TIME_SLOTS.map(
    (s) => `
    <button class="slot${bookingState.slot === s ? " sel" : ""}" onclick="pickSlot('${s}')">${timeLabel(s)}</button>`,
  ).join("");
}

function pickDay(d) {
  bookingState.day = d;
  drawCalendar();
  drawSlots();
}
function pickSlot(s) {
  bookingState.slot = s;
  drawSlots();
}
function shiftMonth(delta) {
  let m = bookingState.month + delta,
    y = bookingState.year;
  if (m < 0) {
    m = 11;
    y--;
  }
  if (m > 11) {
    m = 0;
    y++;
  }
  bookingState.month = m;
  bookingState.year = y;
  bookingState.day = null;
  drawCalendar();
  drawSlots();
}

function confirmBooking() {
  const user = Data.currentUser();
  if (!bookingState.day) {
    toast(t("bk.pickDayErr"), "err");
    return;
  }
  if (!bookingState.slot) {
    toast(t("bk.pickSlotErr"), "err");
    return;
  }
  const phoneEl = $("#bkPhone");
  const phone = phoneEl ? String(phoneEl.value || "").trim() : "";
  if (waNumber(phone).length < 10) {
    toast(t("bk.phoneBad"), "err");
    if (phoneEl) phoneEl.focus();
    return;
  }

  const tch = Data.getUser(bookingState.teacherId);
  if (!tch || !canSeeTeacher(tch, user)) {
    toast(t("common.notAvailable"), "err");
    return;
  }
  const course =
    Data.getCourses().find(
      (c) => c.teacherId === tch.id && canSeeCourse(c, user),
    ) || publicCourses()[0];
  if (!course) {
    toast(t("common.notAvailable"), "err");
    return;
  }
  // نحوّل الوقت لعربي 24 ساعة بشكل تقريبي للتخزين
  const at = new Date(
    bookingState.year,
    bookingState.month,
    bookingState.day,
    12,
    0,
  ).toISOString();

  Data.addBooking({
    userId: user.id,
    teacherId: tch.id,
    courseId: course.id,
    title: course.title,
    at,
    duration: 60,
    // القواعد بتطلب إنشاء الحجز بحالة pending
    status: "pending",
    slot: bookingState.slot,
    phone: phone,
  });

  openModal(`<h3>${t("bk.sent")}</h3>
    <p>${t("bk.teacherLabel")} <b>${esc(tch.name)}</b><br>
       ${bookingState.day} ${months()[bookingState.month]} ${bookingState.year} — ${timeLabel(bookingState.slot)}</p>
    <p style="margin-top:8px;font-size:12.5px;color:var(--muted)">${t("bk.sentBody")}${money(tch.price || 200)}.</p>
    <div class="modal__actions">
      <a class="btn btn--blue" href="#/payment/${course.id}">${t("bk.goPay")}</a>
      <button class="btn btn--outline" onclick="closeModal(); location.hash='#/student'">${t("bk.myLessons")}</button>
    </div>`);
}

/* ============================================================
   13) صفحة الدفع — Payment
   ============================================================ */
const payState = {
  target: null,
  courseId: null,
  method: "instapay",
  receipt: null,
  fileName: "",
  reference: "",
};

const METHODS = [
  { k: "visa", name: t("pm.visa"), hint: t("pm.bankCard"), manual: false },
  { k: "paypal", name: t("pm.paypal"), hint: t("pm.paypalHint"), manual: true },
  {
    k: "instapay",
    name: t("pm.instapay"),
    hint: t("pm.instant"),
    manual: true,
  },
  { k: "vodafone", name: t("pm.vodafone"), hint: t("pm.wallet"), manual: true },
];

function methodLogo(k) {
  const F = 'font-family="Arial,Helvetica,sans-serif"';
  if (k === "visa")
    return `<svg viewBox="0 0 48 32">
      <text x="24" y="18" text-anchor="middle" ${F} font-size="13" font-weight="800" font-style="italic" fill="#1A1F71">VISA</text>
      <circle cx="18" cy="26" r="3.4" fill="#EB001B" opacity=".9"/>
      <circle cx="24" cy="26" r="3.4" fill="#F79E1B" opacity=".9"/>
    </svg>`;
  if (k === "paypal")
    return `<svg viewBox="0 0 48 32">
      <text x="24" y="21" text-anchor="middle" ${F} font-size="12.5" font-weight="800" font-style="italic"><tspan fill="#003087">Pay</tspan><tspan fill="#009CDE">Pal</tspan></text>
    </svg>`;
  if (k === "instapay")
    return `<svg viewBox="0 0 48 32">
      <text x="24" y="17" text-anchor="middle" ${F} font-size="10" font-weight="800" fill="#6B3FA0">InstaPay</text>
      <rect x="11" y="21" width="26" height="2.4" rx="1.2" fill="#8B5FD1" opacity=".5"/>
    </svg>`;
  return `<svg viewBox="0 0 48 32">
      <circle cx="24" cy="16" r="12" fill="#E60000"/>
      <path d="M27.6 8.6c-3.7 1-6.4 4.3-6.4 7.9 0 2 .9 3.3 2.3 3.3 1.6 0 2.3-1.4 2.9-3.9.4-1.5.8-2.4 1.4-3" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
}

function renderPayment(type, id) {
  const user = Data.currentUser();
  const buyer = user
    ? { name: user.name, email: user.email }
    : buyState.name && buyState.email
      ? { name: buyState.name, email: buyState.email }
      : null;
  if (!buyer) {
    location.hash = "#/buy/" + (type || "c") + "/" + (id || "");
    return;
  }

  const target = resolveTarget(type || "c", id || "");
  if (!target) {
    toast(t("common.notAvailable"), "err");
    location.hash = "#/";
    return;
  }

  payState.target = target;
  payState.courseId = target.courseId;
  payState.receipt = null;
  payState.fileName = "";
  const walletTab =
    payState.method === "instapay" || payState.method === "vodafone";
  const slotTxt =
    target.type === "t" && pickState.slot && pickState.day
      ? dayLabel(isoToDate(pickState.day)) + " — " + timeLabel(pickState.slot)
      : "";

  const content = `
  <div class="pay-layout">
    <div class="card">
      <div class="card__head">
        <span class="card__title">${t("pay.chooseMethod")}</span>
        <div class="pay-tabs">
          <button class="${walletTab ? "" : "active"}" onclick="payTab(this,'cards')">${t("pay.cards")}</button>
          <button class="${walletTab ? "active" : ""}" onclick="payTab(this,'wallet')">${t("pay.wallet")}</button>
        </div>
      </div>

      <div class="methods" id="methodsBox"></div>
      <div id="methodPanel"></div>
    </div>

    <div class="summary">
      <h3>${t("pay.details")}</h3>
      <div class="sum-course">
        <span class="sum-course__thumb">${esc(target.code || "EN")}</span>
        <div>
          <b>${esc(target.title)}</b>
          <span>${
            target.type === "t"
              ? slotTxt
                ? esc(slotTxt)
                : money(target.amount)
              : target.lessons +
                " " +
                t("common.lessons") +
                " • " +
                esc(target.level || "")
          }</span>
        </div>
      </div>
      <div class="sum-row"><span>${t("pay.buyer")}</span>
        <span style="text-align:end"><b>${esc(buyer.name)}</b><br>
          <span dir="ltr" style="color:var(--muted);font-size:11.5px">${esc(buyer.email)}</span></span></div>
      <div class="sum-row"><span>${t("c.price")}</span><span>${money(target.amount)}</span></div>
      <div class="sum-row"><span>${t("pay.serviceFee")}</span><span>${money(0)}</span></div>
      <div class="sum-row total"><span>${t("pay.total")}</span><span>${money(target.amount)}</span></div>
      <button class="btn btn--blue btn--block" style="margin-top:14px" onclick="submitPayment()">${t("pay.complete")}</button>
      <div class="note">${icon("shield")}
        <span>${t("pay.reviewNote")}</span>
      </div>
    </div>
  </div>`;

  $("#app-payment").innerHTML = user
    ? shell(
        user.role,
        user,
        "home",
        t("nav.payments"),
        t("pay.subtitle") + esc(target.title),
        content,
      )
    : guestShell(
        t("pay.pageTitle"),
        t("pay.subtitle") + esc(target.title),
        content,
      );
  drawMethods();
  drawMethodPanel();
}

function drawMethods() {
  $("#methodsBox").innerHTML = METHODS.map(
    (m) => `
    <button class="method${payState.method === m.k ? " sel" : ""}" onclick="selectMethod('${m.k}')">
      <span class="method__check">${icon("check")}</span>
      <span class="method__logo">${methodLogo(m.k)}</span>
      <span>
        <b>${m.name}</b>
        <span>${m.hint}</span>
      </span>
    </button>`,
  ).join("");
}

function selectMethod(k) {
  payState.method = k;
  payState.receipt = null;
  drawMethods();
  drawMethodPanel();
}

function payTab(btn, which) {
  $$(".pay-tabs button").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  // تبويب المحفظة يبرز إنستاباي وفودافون، والبطاقات تبرز الفيزا وباي بال
  if (which === "wallet") selectMethod("instapay");
  else selectMethod("visa");
}

function drawMethodPanel() {
  const panel = $("#methodPanel");
  const m = METHODS.find((x) => x.k === payState.method);
  const s = Data.getSettings();
  const number =
    payState.method === "vodafone"
      ? s.vodafone
      : payState.method === "paypal"
        ? s.paypal
        : s.instapay;

  if (!m.manual) {
    panel.innerHTML = `
      <div class="note" style="background:var(--tint-orange);border:1px solid #FFE2B8;color:#8A5A00">
        ${icon("info")}
        <span>${t("pay.gatewayOff1")}${m.name}${t("pay.gatewayOff2")}
        ${t("pay.gatewayOff3")}</span>
      </div>`;
    return;
  }

  panel.innerHTML = `
    <div class="transfer">
      <h4>${icon("alert")} ${t("pay.transferTitle")}</h4>
      <ol>
        <li>${t("pay.step1a")}<b>${money(payState.target ? payState.target.amount : 0)}</b>${t("pay.step1b")}</li>
        <li>${t("pay.step2a")}${methodLabel(payState.method)}.</li>
        <li>${t("pay.step3")}</li>
      </ol>

      <div class="copy-box">
        <div>
          <small>${t("pay.numberOf")}${methodLabel(payState.method)}</small>
          <div class="copy-box__val">${esc(number || t("pay.notSet"))}</div>
        </div>
        <button class="btn btn--outline btn--sm" onclick="copyNumber('${esc(number || "")}')">${icon("copy")} ${t("pay.copy")}</button>
      </div>

      <div class="field" style="margin-top:14px">
        <label for="payRef">${t("pay.reference")}</label>
        <input class="input" id="payRef" dir="ltr" style="text-align:left" placeholder="${t("pay.referencePh")}" value="${esc(payState.reference || "")}">
        <p style="font-size:11.5px;color:var(--muted);margin-top:6px">${t("pay.referenceHint")}</p>
      </div>

      <label class="upload" for="receiptInput">
        ${icon("upload")}
        <b>${t("pay.uploadReceipt")}</b>
        <span>${t("pay.receiptHint")}</span>
        <input type="file" id="receiptInput" accept="image/*" onchange="onReceiptPicked(event)">
      </label>
      <div id="receiptBox"></div>
    </div>`;

  if (payState.receipt) showReceiptPreview();
}

function copyNumber(num) {
  if (!num) {
    toast(t("pay.noNumber"), "err");
    return;
  }
  const done = () => toast(t("pay.copied"), "ok");
  if (navigator.clipboard)
    navigator.clipboard
      .writeText(num)
      .then(done)
      .catch(() => fallbackCopy(num, done));
  else fallbackCopy(num, done);
}
function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    cb();
  } catch (e) {
    toast(t("pay.copyManual"), "err");
  }
  ta.remove();
}

// نضغط الصورة قبل تخزينها (localStorage محدود)
function onReceiptPicked(ev) {
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    toast(t("pay.tooBig"), "err");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxW = 700;
      const scale = Math.min(1, maxW / img.width);
      const cv = document.createElement("canvas");
      cv.width = Math.round(img.width * scale);
      cv.height = Math.round(img.height * scale);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      payState.receipt = cv.toDataURL("image/jpeg", 0.7);
      payState.fileName = file.name;
      showReceiptPreview();
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function showReceiptPreview() {
  const box = $("#receiptBox");
  if (!box) return;
  box.innerHTML = `
    <div class="receipt-preview">
      <img src="${payState.receipt}" alt="${t("th.receipt")}">
      <div style="flex:1;min-width:0">
        <b>${t("pay.receiptAttached")}</b>
        <span>${esc(payState.fileName || t("pay.receiptName"))}</span>
      </div>
      <button class="btn btn--danger btn--sm" onclick="clearReceipt()">${t("common.remove")}</button>
    </div>`;
}
function clearReceipt() {
  payState.receipt = null;
  payState.fileName = "";
  const box = $("#receiptBox");
  if (box) box.innerHTML = "";
  const inp = $("#receiptInput");
  if (inp) inp.value = "";
}

function submitPayment() {
  const target = payState.target;
  const m = METHODS.find((x) => x.k === payState.method);
  const user = Data.currentUser();
  const name = user ? user.name : buyState.name;
  const email = user ? user.email : buyState.email;
  if (!target) {
    location.hash = "#/";
    return;
  }
  if (!name || !email) {
    location.hash = "#/buy/" + target.type + "/" + target.id;
    return;
  }
  if (!m.manual) {
    toast(t("pay.directOff"), "err");
    return;
  }

  const refEl = $("#payRef");
  const ref = (refEl ? refEl.value : payState.reference || "").trim();
  payState.reference = ref;
  if (!ref) {
    toast(t("pay.needReference"), "err");
    return;
  }
  if (!payState.receipt) {
    toast(t("pay.needReceipt"), "err");
    return;
  }
  if (Data.refTaken(ref)) {
    toast(t("pay.refTaken"), "err");
    return;
  }
  if (Data.hasPendingPayment(user ? user.id : null, email)) {
    toast(t("pay.alreadyPending"), "err");
    return;
  }

  // حصة مدرس: نثبّت الميعاد
  let slotAt = "",
    slotLabel = "",
    bkId = "";
  if (target.type === "t" && pickState.slot && pickState.day) {
    const [y, mo, d] = pickState.day.split("-").map(Number);
    const [hh, mm] = pickState.slot.split(":").map(Number);
    const at = new Date(y, mo - 1, d, hh, mm);
    if (slotTaken(target.teacherId, at.toISOString(), pickState.slot)) {
      toast(t("sl.noSlots"), "err");
      location.hash = "#/teacher-profile/" + target.teacherId;
      return;
    }
    slotAt = at.toISOString();
    slotLabel =
      dayLabel(isoToDate(pickState.day)) + " — " + timeLabel(pickState.slot);
  }

  const student = Data.ensureStudent(name, email);
  if (slotAt) {
    const bk = Data.addBooking({
      userId: student.id,
      teacherId: target.teacherId,
      courseId: target.courseId,
      title: target.title,
      at: slotAt,
      duration: 60,
      status: "pending",
      slot: pickState.slot,
    });
    bkId = bk.id;
  }

  const req = Data.addPaymentRequest({
    userId: student.id,
    userName: name,
    userEmail: email,
    courseId: target.courseId,
    courseTitle: target.title,
    teacherId: target.teacherId,
    method: payState.method,
    amount: target.amount,
    reference: ref,
    receipt: payState.receipt,
    slotAt: slotAt,
    slotLabel: slotLabel,
    bookingId: bkId,
  });

  payDone(target, m, req, !!user);
}

// شاشة تأكيد بعد رفع الإيصال
function payDone(target, m, req, signedIn) {
  const inner = `
    <div class="exam__result">
      <div class="auth-card__chip auth-card__chip--green" style="margin:0 auto 12px">${icon("check")}</div>
      <h2>${t("pay.sent")}</h2>
      <p class="exam__desc">${t("pay.sentBody")}</p>
      <div class="sum-course" style="margin:18px auto 0;max-width:440px;text-align:start">
        <span class="sum-course__thumb">${esc(target.code || "EN")}</span>
        <div><b>${esc(target.title)}</b>
          <span>${methodLabel(m.k)} • ${money(req.amount)}${req.slotLabel ? " • " + esc(req.slotLabel) : ""}</span></div>
      </div>
      <p class="exam__hint" style="margin-top:14px">${t("ad.reference")}: <b dir="ltr">${esc(req.reference)}</b></p>
      <div class="exam__actions">
        <a class="btn btn--blue" href="#/code">${t("nav.haveCode")}</a>
        <a class="btn btn--outline" href="#/">${t("exam.backHome")}</a>
      </div>
    </div>`;
  $("#app-payment").innerHTML = signedIn
    ? shell(
        Data.currentUser().role,
        Data.currentUser(),
        "home",
        t("pay.pageTitle"),
        "",
        inner,
      )
    : guestShell(t("pay.pageTitle"), "", inner);
}

/* ============================================================
   14) الملف الشخصي — Profile
   ============================================================ */
function renderProfile() {
  const user = Data.currentUser();
  if (!user) return;
  // كلمة المرور بتتغير من Firebase Auth بس، والطالب بيدخل برقم العملية
  const canChangePw =
    Sync.enabled &&
    user.role !== "student" &&
    typeof firebase !== "undefined" &&
    typeof firebase.auth === "function";

  const content = `
  <div class="profile-layout">
    <div class="profile-side">
      <div class="avatar avatar--lg" style="margin:0 auto">${initials(user.name)}</div>
      <h3>${esc(user.name)}</h3>
      <div class="role">${ROLE_LABEL[user.role]}</div>
      <div class="profile-nav">
        <button class="active" onclick="profileTab(this,'info')">${icon("user")} ${t("pf.personalInfo")}</button>
        <button onclick="profileTab(this,'security')">${icon("shield")} ${t("pf.security")}</button>
        <button onclick="profileTab(this,'notif')">${icon("bell")} ${t("shell.notifications")}</button>
      </div>
    </div>

    <div class="card">
      <div class="card__head">
        <span class="card__title">${t("shell.profile")}</span>
        <span class="badge badge--grey">${t("pf.memberSince")}${fmtDate(user.joined || new Date().toISOString())}</span>
      </div>

      <div class="form-grid">
        <div class="field">
          <label for="pfName">${t("pf.fullName")}</label>
          <input class="input" id="pfName" value="${esc(user.name)}">
        </div>
        <div class="field">
          <label for="pfEmail">${t("pf.email")}</label>
          <input class="input" id="pfEmail" type="email" value="${esc(user.email)}" dir="ltr" style="text-align:left">
        </div>
        <div class="field">
          <label for="pfPhone">${t("pf.phone")}</label>
          <input class="input" id="pfPhone" value="${esc(user.phone || "")}" dir="ltr" style="text-align:right">
        </div>
        <div class="field">
          <label for="pfCity">${t("pf.city")}</label>
          <input class="input" id="pfCity" value="${esc(user.city || "")}">
        </div>
        <div class="field">
          <label for="pfGrade">${user.role === "student" ? t("pf.grade") : t("pf.jobTitle")}</label>
          <input class="input" id="pfGrade" value="${esc(user.grade || user.title || "")}">
        </div>
      </div>

      <button class="btn btn--blue" onclick="saveProfile()">${t("pf.saveChanges")}</button>
    </div>

    <div class="card" style="grid-column:1/-1" id="securityCard">
      <div class="card__head"><span class="card__title">${t("pf.security")}</span></div>
      ${canChangePw
        ? `<div class="form-grid">
        <div class="field">
          <label for="pwOld">${t("pf.currentPw")}</label>
          <input class="input" id="pwOld" type="password" placeholder="••••••">
        </div>
        <div class="field">
          <label for="pwNew">${t("pf.newPw")}</label>
          <input class="input" id="pwNew" type="password" placeholder="${t("pf.pwHint")}">
        </div>
      </div>
      <button class="btn btn--soft" onclick="changePassword()">${t("pf.updatePw")}</button>`
        : `<p style="font-size:12.5px;color:var(--muted)">${user.role === "student" ? t("pf.pwStudent") : t("pf.pwOffline")}</p>`}

      <div style="margin-top:18px">
        <div class="sec-row">
          <div><b>${t("pf.twoStep")}</b><span>${t("pf.twoStepOff")}</span></div>
          <button class="btn btn--outline btn--sm" onclick="toast('${t("pf.twoStepSoon")}')">${t("pf.enable")}</button>
        </div>
        <div class="sec-row">
          <div><b>${t("pf.devices")}</b><span>${t("pf.thisBrowser")}</span></div>
          <span class="badge badge--green">${t("pf.active")}</span>
        </div>
        <div class="sec-row">
          <div><b>${t("pf.signOutAll")}</b><span>${t("pf.signOutAllHint")}</span></div>
          <button class="btn btn--danger btn--sm" onclick="logout()">${t("pf.signOut")}</button>
        </div>
      </div>
    </div>
  </div>`;

  $("#app-profile").innerHTML = shell(
    user.role,
    user,
    "profile",
    t("shell.profile"),
    t("pf.subtitle"),
    content,
  );
}

function profileTab(btn, which) {
  $$(".profile-nav button").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  if (which === "security") {
    $("#securityCard").scrollIntoView({ behavior: "smooth", block: "center" });
  } else if (which === "info") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    toast(t("pf.notifSoon"));
  }
}

function saveProfile() {
  const user = Data.currentUser();
  if (!user) return;
  const name = $("#pfName").value.trim();
  const email = $("#pfEmail").value.trim();
  if (!name) {
    toast(t("pf.nameRequired"), "err");
    return;
  }
  const other = Data.getUserByEmail(email);
  if (other && other.id !== user.id) {
    toast(t("pf.emailTaken"), "err");
    return;
  }

  const patch = {
    name,
    email,
    phone: $("#pfPhone").value.trim(),
    city: $("#pfCity").value.trim(),
  };
  const g = $("#pfGrade").value.trim();
  if (user.role === "student") patch.grade = g;
  else patch.title = g;

  Data.updateUser(user.id, patch);
  Data.setSession(Data.getUser(user.id));
  toast(t("pf.saved"), "ok");
  renderProfile();
}

async function changePassword() {
  const user = Data.currentUser();
  if (!user) return;
  const oldPw = $("#pwOld").value;
  const newPw = $("#pwNew").value;
  if (!newPw || newPw.length < 6) {
    toast(t("pf.shortPw"), "err");
    return;
  }
  if (!Sync.enabled || typeof firebase === "undefined" || !firebase.auth) {
    toast(t("pf.pwOffline"), "err");
    return;
  }
  const auth = firebase.auth();
  if (!auth.currentUser) {
    toast(t("pf.pwSignIn"), "err");
    return;
  }
  try {
    // بنتحقق بكلمة المرور الحالية عند Firebase، وبعدها بنغيّرها هناك
    const cred = firebase.auth.EmailAuthProvider.credential(user.email, oldPw);
    await auth.currentUser.reauthenticateWithCredential(cred);
    await auth.currentUser.updatePassword(newPw);
    toast(t("pf.pwUpdated"), "ok");
    $("#pwOld").value = "";
    $("#pwNew").value = "";
  } catch (err) {
    const code = (err && err.code) || "";
    if (code === "auth/wrong-password" || code === "auth/invalid-credential")
      toast(t("pf.wrongPw"), "err");
    else if (code === "auth/weak-password") toast(t("pf.shortPw"), "err");
    else if (code === "auth/requires-recent-login")
      toast(t("pf.pwSignIn"), "err");
    else toast(t("pf.pwFail") + " (" + (code || "?") + ")", "err");
  }
}

/* ============================================================
   15) الإقلاع — Boot
   ============================================================ */
(function boot() {
  // معاينة سريعة للمطوّر: index.html?demo=student|teacher|admin
  try {
    const demo = new URLSearchParams(location.search).get("demo");
    if (demo && !Data.getSession()) {
      const u = Data.getUserByEmail(demo + "@yalla.com");
      if (u) Data.setSession(u);
    }
  } catch (e) {
    /* ignore */
  }

  applyDir();
  applyStaticI18n();
  renderLangButtons();

  if (!location.hash) location.hash = "#/";
  // لو صفحة واحدة وقعت، الباقي يكمل وميتعملهوش شاشة بيضا
  try {
    router();
  } catch (e) {
    console.warn("router:", e);
  }
  refreshSyncStatus();
  setTimeout(checkSessionBanner, 800);
  setInterval(() => {
    try {
      refreshSessionsTick();
    } catch (e) {
      /* مش مشكلة */
    }
  }, 30000);

  // المزامنة مع Firebase (لو الإعدادات مليانة). من غير إعدادات: مفيش أي طلب شبكة.
  Sync.start();
  // نمسح أي كلمة مرور قديمة كانت متخزنة في سجلات المستخدمين
  stripStoredPasswords();

  // PWA: تسجيل الـ service worker (يشتغل فقط على http/https، مش file://)
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("sw.js")
        .catch((err) => console.log("SW:", err));
    });
  }
})();
/* جزء 1 من 2 */
/* ============================================================
   Firebase — دخول حقيقي + قراءة البيانات حسب الدور
   ============================================================ */
(function () {
  if (typeof Sync === 'undefined' || typeof Data === 'undefined') return;
  const AUTH_SDK = 'https://www.gstatic.com/firebasejs/' + FB_VERSION + '/firebase-auth-compat.js';

  function loadAuthSDK() {
    if (window.firebase && firebase.auth) return Promise.resolve();
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = AUTH_SDK; s.async = false;
      s.onload = () => res();
      s.onerror = () => rej(new Error('auth sdk'));
      document.head.appendChild(s);
    });
  }

  function unsubAll() {
    (Sync._unsubs || []).forEach(f => { try { f(); } catch (e) { } });
    Sync._unsubs = [];
  }

  Sync.authSignIn = async function (email, pass) {
    await loadAuthSDK();
    this._auth = this._auth || firebase.auth();
    await this._auth.signInWithEmailAndPassword(String(email || '').trim(), String(pass || ''));
    await this._bootstrap();
  };
  // نسخة الجلسة اللي الطالب بيقراها من غير تسجيل دخول:
  // sessions/<bookingId> للجلسة نفسها، وstudentSessions/<رقم العملية> للستة
  Sync.pushSession = async function (b) {
    if (!this.enabled || !this._fs || !b || !b.id) return;
    try {
      const tch = Data.getUser(b.teacherId);
      const payload = {
        at: b.at || "",
        duration: Number(b.duration) || 60,
        title: b.title || "",
        teacherName: (tch && tch.name) || "",
        meetLink: b.meetLink || "",
        status: b.status || "pending",
        updatedAt: new Date().toISOString(),
      };
      await this._fs.doc("sessions/" + b.id).set(payload, { merge: true });
      const owner = b.userId ? Data.getUser(b.userId) : null;
      const ref = Data.studentRef(b.userId, (owner && owner.email) || "");
      if (ref) {
        const items = {};
        items[b.id] = payload;
        await this._fs
          .doc("studentSessions/" + ref)
          .set({ items: items, updatedAt: payload.updatedAt }, { merge: true });
      }
    } catch (err) {
      console.warn("session push:", err);
    }
  };
  // الطالب بيسجّل إنه دخل الجلسة، عشان المدرس يشوف إنه جه
  Sync.markStudentJoined = async function (id) {
    if (!this._fs || !id) return;
    try {
      await this._fs
        .doc("sessions/" + id)
        .set({ studentJoinedAt: new Date().toISOString() }, { merge: true });
    } catch (err) {
      console.warn("join mark:", err);
    }
  };
  Sync.readSession = async function (id) {
    if (!this.enabled || !this._fs || !id) return null;
    try {
      const snap = await this._fs.doc("sessions/" + id).get();
      if (!snap.exists) return null;
      return Object.assign({ id: id }, snap.data() || {});
    } catch (err) {
      console.warn("session read:", err);
      return null;
    }
  };
  Sync.readSessions = async function (ref) {
    if (!this.enabled || !this._fs || !ref) return [];
    try {
      const snap = await this._fs.doc("studentSessions/" + ref).get();
      if (!snap.exists) return [];
      const items = (snap.data() || {}).items || {};
      return Object.keys(items).map((k) =>
        Object.assign({ id: k }, items[k] || {}),
      );
    } catch (err) {
      console.warn("sessions read:", err);
      return [];
    }
  };

  // مفتاح دخول الطالب: refs/<reference> — بيتشال مع الحذف النهائي
  Sync.purgeRefs = async function (refs) {
    const list = (refs || [])
      .map((r) => Data.normRef(r))
      .filter((r, i, a) => r && a.indexOf(r) === i);
    if (!list.length) return { skipped: true, deleted: 0, failed: [], error: "" };
    if (!this.enabled || !this._fs || !this._auth || !this._auth.currentUser)
      return { skipped: true, deleted: 0, failed: [], error: "" };
    let deleted = 0;
    let error = "";
    const failed = [];
    await Promise.all(
      list.map((r) =>
        this._fs
          .doc("refs/" + r)
          .delete()
          .then(() => {
            deleted += 1;
          })
          .catch((e) => {
            failed.push(r);
            if (!error) error = (e && (e.code || e.message)) || "error";
            console.warn("refs delete:", r, e);
          }),
      ),
    );
    return { skipped: false, deleted: deleted, failed: failed, error: error };
  };

  // دور الحساب من staff/<auth uid>: المصدر اللي بيحدد مين أدمن ومين مدرس
  Sync.staffRole = async function () {
    try {
      const u = this._auth && this._auth.currentUser;
      if (!u || !this._fs) return '';
      const st = await this._fs.doc('staff/' + u.uid).get();
      return st.exists ? String((st.data() || {}).role || '') : '';
    } catch (e) {
      console.warn('staff role', e);
      return '';
    }
  };
  Sync.authSignOut = function () {
    unsubAll();
    try { if (this._auth) return this._auth.signOut(); } catch (e) { }
    return Promise.resolve();
  };

  Sync.mirrorTeacher = function (t) {
    if (!this._fs || !this._auth || !this._auth.currentUser) return;
    if (!t || t.role !== 'teacher' || t.demo) return;
    const pub = {
      name: t.name || '', title: t.title || '', price: t.price || 0,
      photo: t.photo || '', rating: t.rating || 5,
      video: t.video || null, availability: t.availability || {}, demo: false
    };
    this._fs.doc('teachers_public/' + t.id).set(cleanForFS(pub)).catch(e => console.warn('mirror', e));
  };
  const _saveUser = Data.saveUser.bind(Data);
  Data.saveUser = function (u) { const r = _saveUser(u); try { Sync.mirrorTeacher(r); } catch (e) { } return r; };
  const _updateUser = Data.updateUser.bind(Data);
  Data.updateUser = function (id, patch) { const r = _updateUser(id, patch); try { Sync.mirrorTeacher(r); } catch (e) { } return r; };

  const _approve = Data.approvePayment.bind(Data);
  Data.approvePayment = function (id) {
    const r = _approve(id);
    try {
      if (r && r.payment && Sync._fs && Sync._auth && Sync._auth.currentUser) {
        const p = r.payment;
        Sync._fs.doc('refs/' + Data.normRef(p.reference)).set(cleanForFS({
          email: String(p.userEmail || '').toLowerCase(),
          name: p.userName || '',
          courseId: p.courseId || '', teacherId: p.teacherId || '',
          bookingId: p.bookingId || '', createdAt: new Date().toISOString()
        })).catch(e => console.warn('refs', e));
      }
    } catch (e) { }
    return r;
  };

  Sync._readPublic = async function () {
    const fs = this._fs;
    const prev = Data._load();
    const out = { version: 2, users: [], courses: [], bookings: [], payments: [], results: [], settings: {} };
    const cs = await fs.collection('courses').get();
    out.courses = cs.docs.map(d => Object.assign({ id: d.id }, d.data()));
    let pub = [];
    try {
      const ts = await fs.collection('teachers_public').get();
      pub = ts.docs.map(d => Object.assign({ id: d.id, role: 'teacher' }, d.data()));
    } catch (e) { console.warn('teachers_public', e); }
    // المدرسين العامّين بيتضافوا على المستخدمين الموجودين، مش بيستبدلوهم
    const pubIds = {};
    pub.forEach(p => { pubIds[p.id] = true; });
    out.users = (prev.users || [])
      .filter(u => u && u.id && !pubIds[u.id])
      .concat(pub);
    const s = await fs.doc('settings/site').get();
    out.settings = s.exists ? (s.data() || {}) : {};
    this._silent = true; Data._db = out; Data._saveLocal(); this._silent = false;
    this._snapshotLast(out);
    scheduleRender();
  };
   /* جزء 2 من 2 */
  Sync._readTeacher = async function (email) {
    const fs = this._fs;
    await this._readPublic();
    let uid = '';
    try {
      const q = await fs.collection('users').where('email', '==', email).limit(1).get();
      if (!q.empty) {
        const d = q.docs[0]; uid = d.id;
        const me = Object.assign({ id: d.id }, d.data());
        const db = Data._load();
        db.users = (db.users || []).filter(u => u.id !== me.id).concat([me]);
        Data._saveLocal();
      }
      if (uid) {
        const bk = await fs.collection('bookings').where('teacherId', '==', uid).get();
        const db2 = Data._load();
        db2.bookings = bk.docs.map(d => Object.assign({ id: d.id }, d.data()));
        Data._saveLocal();
      }
    } catch (e) { console.warn('teacher read', e); }
    this._snapshotLast(Data._load());
    scheduleRender();
  };

  const _bootstrap = Sync._bootstrap.bind(Sync);
  Sync._bootstrap = async function () {
    if (!this.enabled) return _bootstrap();
    unsubAll();
    await loadAuthSDK();
    this._auth = this._auth || firebase.auth();
    const u = await new Promise(res => {
      const un = this._auth.onAuthStateChanged(x => { un(); res(x); });
    });
    if (!u) { await this._readPublic(); return; }
    const email = String(u.email || '').toLowerCase();
    let role = '';
    try {
      const st = await this._fs.doc('staff/' + u.uid).get();
      role = st.exists ? String((st.data() || {}).role || '') : '';
    } catch (e) { console.warn('staff', e); }
    if (role === 'admin') return _bootstrap();
    await this._readTeacher(email);
  };

  window.codeSubmit = async function () {
    const email = ($('#cEmail').value || '').trim();
    const ref = ($('#cRef').value || '').trim();
    const pEl = $('#cPhone');
    const digits = String((pEl && pEl.value) || '').replace(/\D+/g, '');
    if (digits && (digits.length < 8 || digits.length > 15)) { toast(t('q.phoneBad'), 'err'); return; }
    if (!email || !ref) { toast(t('q.fillAll'), 'err'); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast(t('q.badEmail'), 'err'); return; }
    let me = null;
    if (Sync.enabled && Sync._fs) {
      try {
        const snap = await Sync._fs.doc('refs/' + Data.normRef(ref)).get();
        if (snap.exists) {
          const d = snap.data() || {};
          const mail = String(d.email || '').toLowerCase();
          if (mail && mail !== email.toLowerCase()) { toast(t('q.refEmail'), 'err'); return; }
          me = {
            id: 'ref-' + Data.normRef(ref), name: d.name || email.split('@')[0], email: email,
            role: 'student', status: 'active', demo: false, phone: '', city: '', grade: '',
            courses: d.courseId ? [d.courseId] : [], progress: {}
          };
        }
      } catch (e) { console.warn('refs', e); }
    }
    if (!me) {
      const loc = Data.useReference(email, ref);
      if (!loc.ok) {
        const key = { missing: 'q.refMissing', email: 'q.refEmail', pending: 'q.refPending', rejected: 'q.refRejected' }[loc.reason] || 'q.refMissing';
        toast(t(key), 'err');
        return;
      }
      me = loc.user;
    } else {
      const db = Data._load();
      db.users = (db.users || []).filter(x => x.id !== me.id).concat([me]);
      Data._saveLocal();
    }
    if (digits) {
      me.phone = digits;
      const _db = Data._load();
      _db.users = (_db.users || []).filter((x) => x.id !== me.id).concat([me]);
      Data._saveLocal();
      await saveStudentPhone(me, ref, digits);
    }
    Data.setSession(me, true);
    toast(t('q.welcome') + me.name, 'ok');
    location.hash = (me.courses && me.courses.length) ? ('#/course/' + me.courses[0]) : '#/student';
  };

  const _clear = Data.clearSession.bind(Data);
  Data.clearSession = function () { _clear(); Sync.authSignOut(); };
})();
