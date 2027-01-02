"use strict";
const CFG = window.TURJUMAN_CONFIG || {};
const DEMO = !CFG.SUPABASE_URL || CFG.SUPABASE_URL.includes("YOUR_") || !CFG.SUPABASE_ANON_KEY || CFG.SUPABASE_ANON_KEY.includes("YOUR_");
/* Session always persists in localStorage: iOS (especially installed PWA)
   clears sessionStorage when the app closes, which looked like a forced
   logout after actions such as deleting a student. */
const authStorage={getItem:k=>{let v=localStorage.getItem(k)??sessionStorage.getItem(k);
   if(v==null&&k==="turjuman-auth-token"){ /* migrate session saved under the old default sb-*-auth-token key */
     for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);
       if(key&&/^sb-.*-auth-token$/.test(key)){v=localStorage.getItem(key);if(v!=null)break;}} }
   return v;},
 setItem:(k,v)=>{localStorage.setItem(k,v);sessionStorage.removeItem(k);},
 removeItem:k=>{localStorage.removeItem(k);sessionStorage.removeItem(k);}};
const VIEW_AS = new URLSearchParams(location.search).get("viewAs");
const sb = DEMO ? null : window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storage:authStorage,storageKey:"turjuman-auth-token"}});
let lang = localStorage.getItem("turjuman-lang")||(/^ar/i.test(navigator.language||"")?"ar":"en"); if(!["ar","en"].includes(lang)) lang="en";
let me = null; // {id, username, role, full_name}

const T = {
en:{brand:"Rattil Quran Academy",brandSub:"Qur'an for Arabs & non-Arabs",courses:"Courses",ages:"Age groups",portals:"Sign in",trial:"Free trial",contact:"Contact",login:"Sign in",logout:"Sign out",
eyebrow:"One-to-one online lessons · Children & adults",heroTitle:"Learn to read the Qur'an, step by step, from zero.",
heroLead:"A personal teacher, a clear curriculum, and follow-up for the whole family.",
bookTrial:"Book a free trial class",waAdmin:"Chat with us",benefitsTitle:"Everything you need to learn the Qur'an",benefitsSub:"One-to-one live classes, a clear path from the first letter to confident recitation, and follow-up for the whole family.",ben1t:"Live one-to-one lessons",ben1d:"A personal teacher at times that suit your timezone — no recorded videos, real interaction in every class.",ben2t:"From zero, for every age",ben2d:"Noorani Qaida for children and complete beginners, with gentle lessons designed for each age group.",ben3t:"Memorization that stays",ben3d:"A steady memorization plan with structured revision, tests and progress reports you can follow.",stepsTitle:"Start in three simple steps",stepsSub:"Your first class is free — see the teaching quality yourself before you subscribe.",step1t:"Book your free trial",step1d:"Fill in the short form and choose your class appointment and contact method.",step2t:"Meet your teacher",step2d:"We assign the right teacher for your level and schedule your free 30-minute class.",step3t:"Learn & progress",step3d:"Choose your plan and follow attendance, tests and progress in your portal.",archText:"Read · Understand · Memorize",whyTitle:"Why Rattil?",vision:"About us",visionTitle:"About us",valuesLine:"Our values: mastery, gentleness, honesty and consistency.",visionText:"We teach the Qur'an to Arabs and non-Arabs in live one-to-one online classes.",missionTitle:"Our mission",missionText:"Teaching the Qur'an online to Arabs and non-Arabs through live one-to-one classes and a gradual curriculum — from Noorani Qaida to recitation, Tajweed, memorization — with continuous follow-up and parents involved in every step of progress.",valuesTitle:"Our values",valuesList:[["Mastery","Correct reading from the very first letter."],["Patience & gentleness","Every student learns at their own pace, without pressure."],["Honesty","Clear, truthful progress reports."],["Consistency","Organized revision until memorization is firm."]],
coursesTitle:"Our courses",agesTitle:"Age groups & levels",
agesLead:"Every student starts with a free level assessment and follows a curriculum designed for their age group — from complete beginners to advanced reciters.",
loginLead:"One sign-in for everyone: enter your username and password and you will go straight to your section — administration, teacher, student or parent.",loginHint:"Enter your username or email and you will go straight to your section.",
trialTitle:"Book your free trial class",fResidence:"Country of residence",fOrigin:"Country of origin (optional)",fName:"Full name",fAge:"Student age",fCountry:"Country",fCourse:"Course",fMsg:"Message (optional)",fParent:"Parent / guardian name",fLevel:"Student level",lvlZero:"Complete beginner (from zero)",lvlLetters:"Knows some letters",lvlReading:"Reads slowly",lvlFluent:"Reads well, needs Tajweed",lvlMem:"Memorizing already",fMemorized:"Memorized so far",fFocus:"Focus on",focReading:"Reading from zero",focTajweed:"Tajweed & pronunciation",focMem:"Memorization",focRev:"Revision (keeps forgetting)",focMot:"Motivation & discipline (lazy / distracted)",focArabic:"Qur'anic Arabic",fTimes:"Class appointment (day & time)",fTrialTopic:"What do you want the trial class in?",fNotes:"Notes (optional)",fTimezone:"Timezone / city",fParentNote:"Parent note about the student (level, personality, anything to focus on — e.g. lazy, shy, hyperactive, weak memory)",fTeacherPref:"I prefer to study with",prefAny:"No preference",prefMale:"Male teacher",prefFemale:"Female teacher",fStudyLang:"I prefer to study in",studyAr:"Arabic",studyEn:"English",fContactMethod:"Class contact method (choose one)",fContactChoose:"Choose Google Meet or Zoom",contactChooseRequired:"Please choose your class contact method: Google Meet or Zoom. This choice is required.",contactEmailNote:"You chose {method}. The class link will be sent to your email.",
sendWhats:"Send via WhatsApp",sendEmail:"Send via email",contactTitle:"Live support",email:"Email",
loginTitle:"Sign in",addMaterial:"Add educational materials",trialClassStudents:"Trial class students",currentStudents:"Current students",createLink:"Create link",contactAdmin:"Contact the administration",deleteBtn:"Delete",chooseStudent:"Choose student",materialStudent:"Student",materialKind:"Material type",matBook:"Book (PDF)",matVideoFile:"Video (file or YouTube link)",uploadMaterial:"Upload material",materialFileHint:"Book PDF, image or video file — max 20MB",noTrialStudents:"No trial class students yet.",noCurrentStudents:"No current students yet.",myMaterials:"Educational Materials",boardStudent:"Student for the whiteboard",contactAdminHint:"Contact the academy administration on WhatsApp or by email.",linkTeacher:"Link to teacher",startLessonBtn:"Start lesson",coupon:"Discount coupon (optional)",referral:"Referred by a friend? (name, optional)",teachersTitle:"Our teachers",teachersLead:"Qualified male and female Qur'an teachers for children and adults. Book your free trial and we assign the right teacher for you.",teacherMale:"Male teachers",teacherMaleText:"For boys and adult men: Noorani Qaida, Tajweed and memorization.",teacherFemale:"Female teachers",teacherFemaleText:"For girls and women: gentle one-to-one classes at times that suit your family.",teacherJoin:"Teach with us",teacherJoinText:"Are you a qualified Qur'an teacher?",testimonialsTitle:"Student reviews",testimonialsLead:"Real reviews from our students will appear here as they are received — we never publish invented reviews.",faqTitle:"Frequently asked questions",faq1q:"How does the free trial work?",faq1a:"Fill in the trial form. We contact you on WhatsApp or email, assign a teacher, and schedule your free 30-minute class on Zoom or Google Meet.",faq2q:"Who will teach my trial class?",faq2a:"We assign a qualified male or female teacher who suits the student, and we tell you the teacher's name in the confirmation message.",faq3q:"What ages do you teach?",faq3a:"Children from age 4, teenagers, adults and new Muslims, each with an age-appropriate curriculum.",faq4q:"How do I pay?",faq4a:"Monthly plans, paid by bank transfer. Choose a plan to see the bank details, fill in the form below them, attach the transfer receipt and tap the WhatsApp icon. Your classes are activated once we confirm the payment.",faq5q:"Can I reschedule a class?",faq5a:"Yes, contact us on WhatsApp before your class and we reschedule according to the academy policy.",faq6q:"Which timezones do you cover?",faq6a:"Europe, the Americas and worldwide. Tell us your preferred class appointment in the form.",joinEarly:"Teacher can join 5 minutes early; the class starts on time.",chooseTeacherList:"Choose a teacher",linkedOk:"Linked to teacher",nextLessonAt:"Next lesson",rememberMe:"Remember me — stay signed in on this device",username:"Username",password:"Password",cancel:"Cancel",backHome:"Back to website",
readerTitle:"Read, listen & repeat — Qur'an reader",readerLead:"Clear Qur'anic text with English meaning and transliteration for beginners. Listen, repeat each verse, and gradually read the Arabic letters themselves.",surahLabel:"Surah",toggleTrans:"Show / hide translation",toggleTranslit:"Show / hide transliteration",speedLabel:"Speed",slowSpeed:"Slow 0.6x",normalSpeed:"Normal",repeatLabel:"Repeat verse",readerCard1t:"1 · Letters & makharij",readerCard1d:"Arabic letters, their shapes and articulation points, with clear audio for every letter and vowel.",readerCard2t:"2 · Tajweed basics",readerCard2d:"Practical rules with visual examples: madd, ghunnah, izhar and idgham — taught step by step in English.",readerCard3t:"3 · Memorization & review",readerCard3d:"Repeat any verse many times, follow your progress, and review with your teacher in live Zoom or Google Meet lessons.",quickPractice:"Quick practice",whichLetter:"Which letter is this?",loadingVerses:"Loading verses…",loadVersesError:"Could not load verses. Check your connection and try again.",listenRepeat:"▶ Listen & repeat",memorizedLabel:"✓ Memorized",markMemorized:"Mark memorized",versesWord:"verses",surahWord:"Surah",pressPlay:"Press the play button in the audio player below the verses",footerText:"Online Qur'an classes for Arabs and non-Arabs",
why:[["Personal teacher","A live one-to-one class in your timezone."],["Step-by-step curriculum","From Noorani Qaida to Tajweed and memorization."],["Clear follow-up","Parents see attendance, tests and progress."]],
courseList:[["Noorani Qaida","Arabic letters and sounds from zero — the foundation of reading."],["Recitation & Tajweed","Read the Qur'an correctly with the rules of Tajweed."],["Memorization & Revision","Memorize with a steady plan and structured revision."],["Qur'anic Arabic","Understand the words of the Qur'an as you read."],["Qur'an for Children","Gentle, fun lessons designed for young learners."],["Islamic Basics","Prayer, duas, manners and seerah for new Muslims and children."]],
ageList:[["4–6","Little learners: letters, sounds and short surahs."],["7–9","Reading foundations and first memorization."],["10–12","Fluent reading, Tajweed basics and memorization."],["13–17","Teens: recitation, memorization and understanding."],["18+","Adults and new Muslims, from zero to fluency."]],
roles:{admin:"Administration portal",teacher:"Teacher portal",student:"Student portal",parent:"Parent portal"},
welcome:"Welcome",demoMode:"Demo mode: sample data in this browser only. Add Supabase keys in config.js to go live.",
liveMode:"Connected to the academy database.",demoHint:"Demo logins: admin / teacher / student / parent — password: demo1234",
badLogin:"Wrong username or password.",trialSaved:"Thank you! Your request was saved and WhatsApp will open to confirm.",trialEmailSent:"A booking confirmation email was sent to your inbox. Your exact class time and class link will arrive by email once your teacher is assigned.",trialEmailFailed:"Your booking was saved, but the confirmation email could not be sent automatically — we will still contact you on WhatsApp/email.",
createAccount:"Create account",role:"Role",fullName:"Full name",age:"Age",country:"Country",course:"Course",
teacher:"Teacher",parent:"Parent",genPass:"Generate password",students:"Students",users:"All accounts",trials:"Trial requests",applyTeacher:"Apply as a teacher",applyTeacherTitle:"Apply as a teacher",applyTeacherLead:"Are you a Qur'an teacher? Fill in your details and our administration will contact you.",tCertificates:"Certificates & courses",tAttach:"Required attachments",tFileCerts:"Photos of certificates",tFileCv:"CV",tFileAudio:"Short recitation recording (1-2 minutes)",tFileHint:"Up to 10 MB per file.",tAge:"Age",tQualification:"Qualification",tLanguages:"Languages you teach in",tSpecialization:"Specialization",tExperience:"Years of experience",tIjazah:"Do you hold an Ijazah?",tIjYes:"Yes",tIjNo:"No",tIjPick:"Choose",fWhatsappOne:"WhatsApp number",fTeacherPick:"Teacher",gStudent:"Student details",gContact:"Contact details",gClass:"Class details",fGender:"Gender",fGenderPick:"Choose",fGenderMale:"Male",fGenderFemale:"Female",orWord:"or",fTeacherAny:"No preference",fTeacherMale:"Male teacher",fTeacherFemale:"Female teacher",policiesTitle:"Policies",tAgeGroups:"Age groups you teach",tAvailability:"Availability (days & times, your timezone)",tAbout:"About yourself & qualifications",tCv:"Upload your CV (PDF, max 10MB)",tSubmit:"Submit application",tDone:"Application received. Thank you — we will contact you soon.",teacherApps:"Teacher applications",followUp:"Follow-up",portalAdmin:"Administration",dataBtn:"Records",newStudents:"New students",templates:"Ready messages",myLessons:"My lessons",teacherServices:"Teacher services",noStudentsYet:"No students assigned yet.",assignSend:"Assign to teacher",chooseTeacher:"Choose teacher",chooseTime:"Lesson date & time",confirmReady:"Student created and lesson scheduled. Send the confirmation:",sendWa:"Send WhatsApp confirmation",sendMail:"Send email confirmation",contactWa:"WhatsApp",contactMail:"Email",fEmail:"Email",fWhatsapp:"WhatsApp number",fStudentWhatsapp:"Student WhatsApp number",fParentWhatsapp:"Parent / guardian number (WhatsApp)",phone:"Contact phone",recordsTitle:"Account records",commitment:"Commitment",lessonsDone:"Lessons completed",lessonsCancelled:"Cancelled",hwRate:"Homework completion",avgProgress:"Avg. student progress",teacherRating:"Teacher rating",rateTeacher:"Rate your teacher",ratingNote:"Your comment (optional)",sendRating:"Send rating",ratingThanks:"Thank you, your rating was sent to the administration.",ratingsCount:"ratings",noTeacher:"No teacher assigned",studentsWith:"Students",siteSettings:"Edit site settings",setWhatsapp:"WhatsApp number (with country code, digits only)",setEmail:"Contact email",setBrandEn:"Academy name (English)",setBrandAr:"Academy name (Arabic)",setAnnouncement:"Announcement bar (optional, leave empty to hide)",saveSettings:"Save settings",settingsSaved:"Settings saved. Refresh the site to see them everywhere.",subscribe:"Subscribe & pay",subscribeTitle:"Subscribe & pay",subscribeLead:"Choose your plan to see the bank transfer details, then fill in your details and attach the transfer receipt so we can activate your classes.",plan:"Plan",subscribeBtn:"Send on WhatsApp",fReceipt:"Transfer receipt: photo or PDF (required)",payNow:"Pay now",payBank:"Or pay by bank transfer:",payLater:"We will send you the payment details on WhatsApp.",planBtn:"Subscribe now",planTrialBtn:"Book your free trial",planPayTitle:"Payment details",planWa:"Send on WhatsApp",planForm:"Fill in your details",bankTitle:"Bank transfer (IBAN)",payReceipt:"After paying, attach the receipt in the form to activate your classes.",subDone:"Your subscription request was received.",setPayLink:"Payment link (PayPal / Wise / card link)",setBank:"Bank transfer details shown to students",setPlans:"Plans (one per line: name | price)",
overview:"Overview",curriculum:"Current curriculum",homework:"Homework",level:"Level",library:"Full teacher curriculum",board:"Interactive whiteboard",materials:"Educational materials",teacherLibrary:"Teacher library",readyLessons:"Ready lessons",exams:"Exams",revision:"Revision",attendance:"Attendance & progress",notes:"Notes & homework",
add:"Add",title:"Title",status:"Status",score:"Score",date:"Date",present:"Present",absent:"Absent",note:"Note",
progress:"Overall progress",noData:"Nothing here yet.",allAges:"All age groups",assign:"Assign",save:"Save",
loginCard:"Login details to give to the person:",copy:"Copy",copied:"Copied!",active:"Active",inactive:"Inactive",
startDate:"Start date",ageGroup:"Age group",myStudents:"My students",myChildren:"My children",selectStudent:"Select a student to view their profile.",
lessons:"Lessons & schedule",startLesson:"Start lesson",startMeet:"Create link — Google Meet",startZoom:"Create link — Zoom",joinLesson:"Join lesson",joinMeet:"Join Google Meet",joinZoom:"Join Zoom",endLesson:"End lesson",lessonLive:"Lesson is live now",nextLesson:"Next lesson",noUpcoming:"No upcoming lessons scheduled.",lessonWaiting:"Waiting for the class link by email — when your teacher adds it, the join button for your chosen method will appear here.",meetStep:"1) Tap \u201cCreate link\u201d, create the meeting and copy its link. 2) Paste it here and save it. 3) Send it to the student by email or WhatsApp — your choice.",pasteMeet:"Paste meeting link",sendToStudent:"Send the link to the student",sendToStudentEmail:"Send to the student by email",sendToStudentWhatsapp:"Send to the student on WhatsApp",saveLink:"Save the class link",pasteFirst:"Paste the class link first",noStudentEmail:"No email registered for this student",noStudentWhatsapp:"No WhatsApp number registered for this student",linkSaved:"Link saved ✓ Now send it to the student by email or WhatsApp:",meetInvalid:"Please paste a valid link for the student's chosen method.",scheduleLesson:"Schedule a lesson",lessonTitle:"Lesson title",lessonTime:"Date & time",duration:"Duration (minutes)",minutes:"min",cancelLesson:"Cancel",addCalendar:"Add to calendar",enableReminders:"Enable reminders",reminderSoon:"Reminder: your lesson starts soon",scheduled:"Scheduled",live:"Live",break:"On break",ended:"Ended",cancelled:"Cancelled",breakBtn:"☕ Break — pause audio & video",resumeBtn:"▶ Resume lesson",lessonBreak:"Lesson on break — teacher will resume in a few minutes",lessonDefault:"Qur'an lesson",homeworkTitle:"Homework",homeworkDetails:"Details",dueDate:"Due date",markDone:"Mark done",done:"Done",pendingHw:"Pending",levelTitle:"Student level",curriculumProgress:"Curriculum completion",examAvg:"Exam average",attendanceRate:"Attendance",nextMilestone:"Next milestone",addToStudent:"Add to student",units:"units",lessonsCount:"lessons",added:"Added ✓",currentAgeGroup:"This student's age group",videoLibrary:"Qur'an & Tajweed videos",addVideo:"Add YouTube video",videoTitle:"Video title",videoUrl:"YouTube link",play:"Play",pen:"Pen",eraser:"Eraser",line:"Line",rect:"Rectangle",circle:"Circle",clearBoard:"Clear board",undo:"Undo",boardHint:"Teacher draws here; the student sees it live.",boardReadOnly:"Your teacher's board — updates live.",color:"Color",brush:"Brush size",ytInvalid:"Please paste a valid YouTube link.",designCurriculum:"Add educational materials",matText:"Writing / notes",matPdf:"PDF file",matImage:"Image",matVideo:"Video (YouTube)",matLink:"Link",matBody:"Lesson text",matFile:"Choose file (PDF, image or video, max 20MB)",openMaterial:"Open",fileTooBig:"File is larger than 20MB.",searchLibrary:"Search the library…",officialSource:"Official source",objective:"Objective",lessonSteps:"Lesson steps",examples:"Examples",assignHomework:"Assign as homework",addToCurriculum:"Add to curriculum"},
ar:{brand:"أكاديمية رتل القرآن",brandSub:"تعليم القرآن للعرب والعجم",courses:"الدورات",ages:"الفئات العمرية",portals:"تسجيل الدخول",trial:"حصة تجريبية",contact:"تواصل",login:"تسجيل الدخول",logout:"خروج",
eyebrow:"دروس فردية عبر الإنترنت · أطفال وكبار",heroTitle:"تعلّم قراءة القرآن خطوة بخطوة من الصفر.",
heroLead:"معلم خاص، ومنهج واضح، ومتابعة للأسرة.",
bookTrial:"احجز حصة تجريبية مجانية",waAdmin:"تواصل مباشرة مع الإدارة واتساب",benefitsTitle:"كل ما تحتاجه لتعلّم القرآن",benefitsSub:"حصص فردية مباشرة، وطريق واضح من أول حرف إلى التلاوة بثقة، ومتابعة للأسرة كلها.",ben1t:"دروس فردية مباشرة",ben1d:"معلم خاص في أوقات تناسب توقيتك — لا فيديوهات مسجلة، تفاعل حقيقي في كل حصة.",ben2t:"من الصفر، لكل الأعمار",ben2d:"قاعدة نورانية للأطفال والمبتدئين تمامًا، بدروس لطيفة مصممة لكل فئة عمرية.",ben3t:"حفظ يثبت ولا يُنسى",ben3d:"خطة حفظ ثابتة مع مراجعة منظمة واختبارات وتقارير تقدم يمكنك متابعتها.",stepsTitle:"ابدأ في ثلاث خطوات بسيطة",stepsSub:"حصتك الأولى مجانية — اطّلع على جودة التدريس بنفسك قبل الاشتراك.",step1t:"احجز حصتك التجريبية",step1d:"املأ النموذج القصير واختر موعد الحصة ووسيلة التواصل.",step2t:"قابل معلمك",step2d:"نسند لك المعلم المناسب لمستواك ونحدد حصتك المجانية ٣٠ دقيقة.",step3t:"تعلّم وتقدّم",step3d:"اختر باقتك وتابع الحضور والاختبارات والتقدم في بوابتك.",archText:"اقرأ · افهم · احفظ",whyTitle:"لماذا رتل؟",vision:"من نحن",visionTitle:"من نحن",valuesLine:"قيمنا: الإتقان، والرفق، والأمانة، والاستمرارية.",visionText:"نعلّم القرآن الكريم للعرب والعجم، بحصص فردية مباشرة عبر الإنترنت.",missionTitle:"رسالتنا",missionText:"تعليم القرآن الكريم للعرب والعجم عبر الإنترنت، بحصص فردية مباشرة، ومنهج متدرج من القاعدة النورانية إلى التلاوة والتجويد والحفظ، مع متابعة مستمرة للطالب وإشراك ولي الأمر في كل خطوة من التقدم.",valuesTitle:"قيمنا",valuesList:[["الإتقان","قراءة صحيحة من أول حرف."],["الصبر والرفق","كل طالب يتعلم بسرعته دون ضغط."],["الصدق والأمانة","تقارير تقدم حقيقية وواضحة."],["الاستمرارية","مراجعة منظمة حتى يثبت الحفظ."]],
coursesTitle:"دوراتنا",agesTitle:"الفئات العمرية والمستويات",
agesLead:"كل طالب يبدأ بتقييم مستوى مجاني ويتبع منهجًا مصممًا لفئته العمرية — من الصفر حتى الإتقان.",
loginLead:"دخول واحد للجميع: اكتب اسم المستخدم والرقم السري وستدخل تلقائيًا إلى قسمك، سواء كنت صاحب الموقع أو معلمًا أو طالبًا أو ولي أمر.",loginHint:"اكتب اسم المستخدم أو البريد الإلكتروني وستدخل تلقائيًا إلى قسمك.",
trialTitle:"احجز حصتك التجريبية المجانية",fResidence:"بلد الإقامة",fOrigin:"بلد الأصل (اختياري)",fName:"الاسم الكامل",fAge:"عمر الطالب",fCountry:"البلد",fCourse:"الدورة",fMsg:"رسالة (اختياري)",fParent:"اسم ولي الأمر",fLevel:"مستوى الطالب",lvlZero:"مبتدئ تمامًا (من الصفر)",lvlLetters:"يعرف بعض الحروف",lvlReading:"يقرأ ببطء",lvlFluent:"يقرأ جيدًا ويحتاج تجويد",lvlMem:"يحفظ بالفعل",fMemorized:"المحفوظ حتى الآن",fFocus:"التركيز على",focReading:"القراءة من الصفر",focTajweed:"التجويد والمخارج",focMem:"الحفظ",focRev:"المراجعة (ينسى بسرعة)",focMot:"التحفيز والانضباط (كسول / مشتت)",focArabic:"العربية القرآنية",fTimes:"موعد الحصة (اليوم والساعة)",fTrialTopic:"ماذا تريد أن تتعلم في الحصة التجريبية؟",fNotes:"ملاحظات (اختياري)",fTimezone:"المنطقة الزمنية / المدينة",fParentNote:"ملاحظة ولي الأمر عن الطالب (مستواه وشخصيته وأي أمر نهتم به — مثلًا: كسول، خجول، كثير الحركة، ضعيف الذاكرة)",fTeacherPref:"أفضّل الدراسة مع",prefAny:"بدون تفضيل",prefMale:"معلم",prefFemale:"معلمة",fStudyLang:"تفضّل الدراسة",studyAr:"عربي",studyEn:"إنجليزي",fContactMethod:"وسيلة التواصل في الحصة (اختر واحدة)",fContactChoose:"اختر Google Meet أو Zoom",contactChooseRequired:"من فضلك اختر وسيلة التواصل في الحصة: Google Meet أو Zoom. الاختيار إجباري ومينفعش تتخطاه.",contactEmailNote:"اخترت {method}. سيتم إرسال رابط الحصة على البريد الإلكتروني.",
sendWhats:"إرسال عبر واتساب",sendEmail:"إرسال عبر البريد",contactTitle:"للدعم المباشر",email:"البريد",
loginTitle:"تسجيل الدخول",addMaterial:"إضافة مواد تعليمية",trialClassStudents:"طلاب الحصص التجريبية",currentStudents:"الطلاب الحاليين",createLink:"إنشاء رابط",contactAdmin:"تواصل مع الإدارة",deleteBtn:"حذف",chooseStudent:"اختر الطالب",materialStudent:"الطالب",materialKind:"نوع المادة",matBook:"كتاب (PDF)",matVideoFile:"فيديو (ملف أو رابط يوتيوب)",uploadMaterial:"رفع المادة",materialFileHint:"كتاب PDF أو صورة أو ملف فيديو — بحد أقصى 20MB",noTrialStudents:"لا طلاب حصص تجريبية بعد.",noCurrentStudents:"لا طلاب حاليين بعد.",myMaterials:"المواد التعليمية",boardStudent:"طالب السبورة",contactAdminHint:"تواصل مع إدارة الأكاديمية عبر واتساب أو البريد الإلكتروني.",linkTeacher:"ربط بمعلم",startLessonBtn:"بدء الدرس",coupon:"كوبون خصم (اختياري)",referral:"جاي عن طريق صديق؟ (الاسم، اختياري)",teachersTitle:"معلمونا ومعلماتنا",teachersLead:"معلمون ومعلمات قرآن مؤهلون للأطفال والكبار. احجز حصتك التجريبية ونحن نسند لك المعلم المناسب.",teacherMale:"المعلمون",teacherMaleText:"للأولاد والرجال: قاعدة نورانية وتجويد وحفظ.",teacherFemale:"المعلمات",teacherFemaleText:"للبنات والنساء: حصص فردية لطيفة في أوقات تناسب أسرتك.",teacherJoin:"درّس معنا",teacherJoinText:"هل أنت معلم قرآن مؤهل؟",testimonialsTitle:"آراء الطلاب",testimonialsLead:"آراء طلابنا الحقيقية ستظهر هنا عند وصولها — لا ننشر آراء مخترعة أبدًا.",faqTitle:"الأسئلة الشائعة",faq1q:"كيف تعمل الحصة التجريبية المجانية؟",faq1a:"املأ النموذج، نتواصل معك عبر واتساب أو البريد الإلكتروني، نسند لك معلمًا، ونحدد حصتك المجانية ٣٠ دقيقة على Zoom أو Google Meet.",faq2q:"من سيُدرّسني الحصة التجريبية؟",faq2a:"نسند لك معلمًا أو معلمة مؤهلًا يناسب الطالب، ونبلغك باسم المعلم في رسالة التأكيد.",faq3q:"ما الأعمار التي تدرّسونها؟",faq3a:"أطفال من ٤ سنوات ومراهقون وكبار ومسلمون جدد، كلٌّ بمنهج يناسب عمره.",faq4q:"كيف أدفع؟",faq4a:"باقات شهرية بتحويل بنكي. اختر باقة لترى بيانات الحساب، ثم املأ النموذج أسفلها وأرفق إيصال التحويل واضغط أيقونة واتساب. تُفعَّل حصصك بعد تأكيد الدفع.",faq5q:"هل أقدر أعيد جدولة حصة؟",faq5a:"نعم، تواصل واتساب قبل الحصة ونعيد الجدولة وفق سياسة الأكاديمية.",faq6q:"ما المناطق الزمنية التي تغطونها؟",faq6a:"أوروبا وأمريكا والعالم كله. اكتب موعد الحصة المناسب لك في النموذج.",joinEarly:"يمكن للمعلم الدخول قبل الطالب بخمس دقائق، وتبدأ الحصة في موعدها.",chooseTeacherList:"اختر المعلم",linkedOk:"تم الربط بالمعلم",nextLessonAt:"الحصة القادمة",rememberMe:"تذكرني — ابقَ مسجلًا على هذا الجهاز",username:"اسم المستخدم",password:"الرقم السري",cancel:"إلغاء",backHome:"عودة للموقع",
readerTitle:"اقرأ واستمع وكرر — قارئ القرآن",readerLead:"نص قرآني واضح للمبتدئين. استمع وكرر كل آية، وتعلّم قراءة الحروف العربية بنفسك خطوة بخطوة.",surahLabel:"السورة",toggleTrans:"إظهار / إخفاء الترجمة",toggleTranslit:"إظهار / إخفاء النطق",speedLabel:"السرعة",slowSpeed:"بطيئة 0.6x",normalSpeed:"عادية",repeatLabel:"تكرار الآية",readerCard1t:"١ · الحروف والمخارج",readerCard1d:"الحروف العربية وأشكالها ومخارجها، مع صوت واضح لكل حرف وحركة.",readerCard2t:"٢ · أساسيات التجويد",readerCard2d:"أحكام عملية بأمثلة مصورة: المد والغنة والإظهار والإدغام — خطوة بخطوة.",readerCard3t:"٣ · الحفظ والمراجعة",readerCard3d:"كرر أي آية مرات كثيرة، وتابع تقدمك، وراجع مع معلمك في حصص مباشرة على Zoom أو Google Meet.",quickPractice:"تدريب سريع",whichLetter:"ما هذا الحرف؟",loadingVerses:"جارٍ تحميل الآيات…",loadVersesError:"تعذّر تحميل الآيات. تحقق من الاتصال وحاول مرة أخرى.",listenRepeat:"▶ استمع وكرر",memorizedLabel:"✓ محفوظة",markMemorized:"علّمها محفوظة",versesWord:"آية",surahWord:"سورة",pressPlay:"اضغط زر التشغيل في مشغل الصوت أسفل الآيات",footerText:"دروس قرآن عبر الإنترنت للعرب والعجم",
why:[["معلم خاص","حصة فردية مباشرة في توقيتك."],["منهج متدرج","من القاعدة النورانية إلى التجويد والحفظ."],["متابعة واضحة","الحضور والاختبارات والتقدم أمام ولي الأمر."]],
courseList:[["القاعدة النورانية","الحروف والأصوات العربية من الصفر — أساس القراءة."],["التلاوة والتجويد","اقرأ القرآن صحيحًا بأحكام التجويد."],["الحفظ والمراجعة","احفظ بخطة ثابتة ومراجعة منظمة."],["العربية القرآنية","افهم كلمات القرآن وأنت تقرأ."],["قرآن الأطفال","دروس لطيفة وممتعة للصغار."],["أساسيات الإسلام","الصلاة والأذكار والآداب والسيرة للمسلمين الجدد والأطفال."]],
ageList:[["4–6","الصغار: حروف وأصوات وقصار السور."],["7–9","أساسيات القراءة وأول الحفظ."],["10–12","قراءة بطلاقة وأساسيات تجويد وحفظ."],["13–17","المراهقون: تلاوة وحفظ وفهم."],["18+","الكبار والمسلمون الجدد من الصفر للإتقان."]],
roles:{admin:"بوابة الإدارة",teacher:"بوابة المعلم",student:"بوابة الطالب",parent:"بوابة ولي الأمر"},
welcome:"أهلًا",demoMode:"وضع تجريبي: بيانات عينة في هذا المتصفح فقط. ضع مفاتيح Supabase في config.js للإطلاق الفعلي.",
liveMode:"متصل بقاعدة بيانات الأكاديمية.",demoHint:"دخول تجريبي: admin / teacher / student / parent — كلمة السر: demo1234",
badLogin:"اسم المستخدم أو كلمة السر غير صحيحة.",trialSaved:"شكرًا! حُفظ طلبك وسيُفتح واتساب للتأكيد.",trialEmailSent:"أُرسلت رسالة تأكيد الحجز إلى بريدك. موعد الحصة النهائي ورابط الحصة سيصلانك بالبريد الإلكتروني بعد إسنادك لمعلم.",trialEmailFailed:"حُفظ حجزك، لكن تعذّر إرسال رسالة التأكيد تلقائيًا — سنتواصل معك على واتساب أو البريد الإلكتروني.",
createAccount:"إنشاء حساب",role:"الدور",fullName:"الاسم الكامل",age:"العمر",country:"البلد",course:"الدورة",
teacher:"المعلم",parent:"ولي الأمر",genPass:"توليد كلمة سر",students:"الطلاب",users:"كل الحسابات",trials:"طلبات الحصة التجريبية",applyTeacher:"قدّم كمعلم",applyTeacherTitle:"قدّم كمعلم",applyTeacherLead:"هل أنت معلم قرآن؟ املأ بياناتك وستتواصل معك الإدارة.",tCertificates:"الشهادات والدورات",tAttach:"المرفقات المطلوبة",tFileCerts:"صور الشهادات",tFileCv:"السيرة الذاتية",tFileAudio:"تسجيل صوتي قصير من تلاوتك (دقيقة إلى دقيقتين)",tFileHint:"حتى 10 ميجابايت للملف الواحد.",tAge:"العمر",tQualification:"المؤهل",tLanguages:"اللغات التي تدرّس بها",tSpecialization:"التخصص",tExperience:"سنوات الخبرة",tIjazah:"هل معك إجازة؟",tIjYes:"نعم",tIjNo:"لا",tIjPick:"اختر",fWhatsappOne:"رقم واتساب",fTeacherPick:"المعلم",gStudent:"بيانات الطالب",gContact:"بيانات التواصل",gClass:"بيانات الحصة",fGender:"الجنس",fGenderPick:"اختر",fGenderMale:"ذكر",fGenderFemale:"أنثى",orWord:"أو",fTeacherAny:"لا فرق",fTeacherMale:"معلم",fTeacherFemale:"معلمة",policiesTitle:"السياسات",tAgeGroups:"الفئات العمرية التي تدرّسها",tAvailability:"أوقات التوفر (الأيام والساعات بتوقيتك)",tAbout:"نبذة عنك ومؤهلاتك",tCv:"ارفع سيرتك الذاتية CV (PDF بحد أقصى 10MB)",tSubmit:"إرسال الطلب",tDone:"تم استلام طلبك، شكرًا لك — سنتواصل معك قريبًا.",teacherApps:"طلبات المعلمين",followUp:"المتابعة",portalAdmin:"الإدارة",dataBtn:"بيانات",newStudents:"طلاب جدد",templates:"رسائل جاهزة",myLessons:"حصصي",teacherServices:"خدمات المعلم",noStudentsYet:"لا يوجد طلاب مسندون إليك بعد.",assignSend:"تحويل لمعلم",chooseTeacher:"اختر المعلم",chooseTime:"موعد الحصة",confirmReady:"تم إنشاء الطالب وجدولة الحصة. أرسل التأكيد:",sendWa:"إرسال تأكيد واتساب",sendMail:"إرسال التأكيد بالبريد",contactWa:"واتساب",contactMail:"البريد الإلكتروني",fEmail:"البريد الإلكتروني",fWhatsapp:"رقم الواتساب",fStudentWhatsapp:"رقم واتساب الطالب",fParentWhatsapp:"رقم ولي الأمر (واتساب)",phone:"هاتف التواصل",recordsTitle:"بيانات التسجيل",commitment:"الالتزام",lessonsDone:"حصص مكتملة",lessonsCancelled:"ملغية",hwRate:"إنجاز الواجبات",avgProgress:"متوسط تقدم الطلاب",teacherRating:"تقييم المعلم",rateTeacher:"قيّم معلمك بعد الحصة",ratingNote:"تعليقك (اختياري)",sendRating:"إرسال التقييم",ratingThanks:"شكرًا، وصل تقييمك للإدارة.",ratingsCount:"تقييم",noTeacher:"بدون معلم",studentsWith:"الطلاب",siteSettings:"تعديل إعدادات الموقع",setWhatsapp:"رقم الواتساب (بكود الدولة، أرقام فقط)",setEmail:"بريد التواصل",setBrandEn:"اسم الأكاديمية (إنجليزي)",setBrandAr:"اسم الأكاديمية (عربي)",setAnnouncement:"شريط إعلان (اختياري، اتركه فارغًا للإخفاء)",saveSettings:"حفظ الإعدادات",settingsSaved:"تم حفظ الإعدادات. حدّث الصفحة لتراها في كل الموقع.",subscribe:"اشترك وادفع",subscribeTitle:"ابدأ رحلة التعلم",subscribeLead:"اختر باقتك لترى بيانات التحويل البنكي، ثم املأ بياناتك وأرفق إيصال التحويل لنفعّل حصصك.",plan:"الباقة",subscribeBtn:"إرسال واتس",fReceipt:"صورة إيصال التحويل أو ملف PDF (مطلوب)",payNow:"ادفع الآن",payBank:"أو ادفع بتحويل بنكي:",payLater:"سنرسل لك تفاصيل الدفع على واتساب.",planBtn:"اشترك الآن",planTrialBtn:"احجز حصتك المجانية",planPayTitle:"تفاصيل الدفع",planWa:"أرسل على واتساب",planForm:"املأ بياناتك",bankTitle:"تحويل بنكي (IBAN)",payReceipt:"بعد الدفع أرفق الإيصال في النموذج لتفعيل حصصك.",subDone:"تم استلام طلب اشتراكك.",setPayLink:"رابط الدفع (PayPal / Wise / رابط بطاقة)",setBank:"بيانات التحويل البنكي التي تظهر للطلاب",setPlans:"الباقات (كل سطر: الاسم | السعر)",
overview:"نظرة عامة",curriculum:"المنهج الحالي",homework:"الواجبات",level:"المستوى",library:"منهج المعلم الكامل",board:"السبورة التفاعلية",materials:"المواد التعليمية",teacherLibrary:"مكتبة المعلم",readyLessons:"دروس جاهزة",exams:"الاختبارات",revision:"المراجعة",attendance:"الحضور والتقدم",notes:"الملاحظات والواجبات",
add:"إضافة",title:"العنوان",status:"الحالة",score:"الدرجة",date:"التاريخ",present:"حاضر",absent:"غائب",note:"ملاحظة",
progress:"التقدم العام",noData:"لا يوجد شيء بعد.",allAges:"كل الفئات العمرية",assign:"إسناد",save:"حفظ",
loginCard:"بيانات الدخول لتسليمها للشخص:",copy:"نسخ",copied:"تم النسخ!",active:"مفعّل",inactive:"موقوف",
startDate:"تاريخ البدء",ageGroup:"الفئة العمرية",myStudents:"طلابي",myChildren:"أبنائي",selectStudent:"اختر طالبًا لعرض بروفايله.",
lessons:"الحصص والجدول",startLesson:"بدء الحصة",startMeet:"إنشاء رابط — Google Meet",startZoom:"إنشاء رابط — Zoom",joinLesson:"دخول الحصة",joinMeet:"دخول Google Meet",joinZoom:"دخول Zoom",endLesson:"إنهاء الحصة",lessonLive:"الحصة جارية الآن",nextLesson:"الحصة القادمة",noUpcoming:"لا توجد حصص مجدولة قادمة.",lessonWaiting:"بانتظار رابط الحصة على البريد الإلكتروني — عندما يضيف المعلم الرابط سيظهر هنا زر الدخول عبر الوسيلة التي اخترتها.",meetStep:"١) اضغط «إنشاء رابط» وأنشئ الاجتماع وانسخ رابطه. ٢) الصقه هنا واحفظه. ٣) أرسله إلى الطالب بالبريد الإلكتروني أو واتساب، حسب اختيارك.",pasteMeet:"الصق رابط الاجتماع",sendToStudent:"إرسال الرابط للطالب",sendToStudentEmail:"الإرسال للطالب بالبريد الإلكتروني",sendToStudentWhatsapp:"الإرسال للطالب عبر واتساب",saveLink:"حفظ رابط الحصة",pasteFirst:"الصق رابط الحصة أولًا",noStudentEmail:"لا يوجد بريد إلكتروني مسجل لهذا الطالب",noStudentWhatsapp:"لا يوجد رقم واتساب مسجل لهذا الطالب",linkSaved:"تم حفظ الرابط ✓ أرسله الآن إلى الطالب بالبريد الإلكتروني أو واتساب:",meetInvalid:"الصق رابطًا صحيحًا لوسيلة التواصل التي اختارها الطالب.",scheduleLesson:"جدولة حصة",lessonTitle:"عنوان الحصة",lessonTime:"التاريخ والوقت",duration:"المدة (دقيقة)",minutes:"دقيقة",cancelLesson:"إلغاء",addCalendar:"إضافة للتقويم",enableReminders:"تفعيل التذكير",reminderSoon:"تذكير: ستبدأ حصتك قريبًا",scheduled:"مجدولة",live:"جارية",break:"استراحة",ended:"انتهت",cancelled:"ملغية",breakBtn:"☕ استراحة — إيقاف الصوت والصورة",resumeBtn:"▶ استئناف الحصة",lessonBreak:"الحصة في استراحة — سيعود المعلم لإكمالها بعد دقائق",lessonDefault:"حصة قرآن",homeworkTitle:"الواجب",homeworkDetails:"التفاصيل",dueDate:"تاريخ التسليم",markDone:"تم الإنجاز",done:"منجز",pendingHw:"قيد التنفيذ",levelTitle:"مستوى الطالب",curriculumProgress:"إنجاز المنهج",examAvg:"متوسط الاختبارات",attendanceRate:"الحضور",nextMilestone:"الهدف القادم",addToStudent:"إضافة للطالب",units:"وحدات",lessonsCount:"دروس",added:"تمت الإضافة ✓",currentAgeGroup:"الفئة العمرية لهذا الطالب",videoLibrary:"فيديوهات القرآن والتجويد",addVideo:"إضافة فيديو يوتيوب",videoTitle:"عنوان الفيديو",videoUrl:"رابط يوتيوب",play:"تشغيل",pen:"قلم",eraser:"ممحاة",line:"خط",rect:"مستطيل",circle:"دائرة",clearBoard:"مسح السبورة",undo:"تراجع",boardHint:"المعلم يشرح ويرسم هنا، والطالب يشوف مباشرة.",boardReadOnly:"سبورة معلمك — تتحدث مباشرة.",color:"اللون",brush:"حجم القلم",ytInvalid:"الصق رابط يوتيوب صحيح.",designCurriculum:"إضافة مواد تعليمية",matText:"كتابة / ملاحظات",matPdf:"ملف PDF",matImage:"صورة",matVideo:"فيديو (يوتيوب)",matLink:"رابط",matBody:"نص الدرس",matFile:"اختر ملف (PDF أو صورة أو فيديو، بحد أقصى 20MB)",openMaterial:"فتح",fileTooBig:"الملف أكبر من 20MB.",searchLibrary:"ابحث في المكتبة…",officialSource:"المصدر الرسمي",objective:"هدف الدرس",lessonSteps:"خطوات الدرس",examples:"أمثلة",assignHomework:"تعيين كواجب",addToCurriculum:"إضافة للمنهج"}
};
T.fr={...T.en,brand:"Académie Rattil du Coran",courses:"Cours",ages:"Âges",portals:"Se connecter",trial:"Cours d'essai gratuit",contact:"Contact",login:"Se connecter",logout:"Se déconnecter",bookTrial:"Réserver un cours d'essai gratuit",teachersTitle:"Nos enseignants",faqTitle:"Questions fréquentes",subscribeTitle:"S'abonner et payer",contactTitle:"Contactez-nous"};
T.de={...T.en,brand:"Rattil Koran Akademie",courses:"Kurse",ages:"Altersgruppen",portals:"Anmelden",trial:"Kostenlose Probestunde",contact:"Kontakt",login:"Anmelden",logout:"Abmelden",bookTrial:"Kostenlose Probestunde buchen",teachersTitle:"Unsere Lehrer",faqTitle:"Häufige Fragen",subscribeTitle:"Abonnieren und zahlen",contactTitle:"Kontakt"};
T.es={...T.en,brand:"Academia Rattil del Corán",courses:"Cursos",ages:"Edades",portals:"Iniciar sesión",trial:"Clase de prueba gratis",contact:"Contacto",login:"Iniciar sesión",logout:"Cerrar sesión",bookTrial:"Reservar clase de prueba gratis",teachersTitle:"Nuestros profesores",faqTitle:"Preguntas frecuentes",subscribeTitle:"Suscribirse y pagar",contactTitle:"Contáctanos"};
const t = () => T[lang]||T.en;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* v91 (Abu Aisha, 2026-12-28: «عاوزين الرساله تكون منسقه مش كده»):
   the trial email arrived glued into one paragraph because mailto
   bodies used bare %0A, which some mail apps (Gmail iOS) collapse.
   RFC 6068 line breaks are CRLF, so every mailto/wa.me body now goes
   through encMsg (%0D%0A) and every message is built as a titled,
   separated block with one «label: value» per line. */
const encMsg = text => encodeURIComponent(brandText(text).replace(/\r?\n/g,"\r\n"));
/* short and tidy: a title, then one line per item */
function msgBlock(title,rows){ return ["📋 "+title,...rows.filter(r=>r&&r[1]!=null&&String(r[1])!=="").map(([k,v])=>`▪️ ${k}: ${v}`)].join("\n"); }
const ageGroupOf = age => age<=6?"4-6":age<=9?"7-9":age<=12?"10-12":age<=17?"13-17":"18+";
const STARTER_VIDEOS=[
["Noorani Qaida — Full course (17 lessons)","https://www.youtube.com/watch?v=xuLBce8GZQs"],
["Noorani Qaida Lesson 1 — Arabic alphabet (English-guided)","https://www.youtube.com/watch?v=xa70yXFKxls"],
["Arabic letters 1: Alif to Raa","https://www.youtube.com/watch?v=3-exsR66wFE"],
["Arabic letters 2: Zaa to Faa","https://www.youtube.com/watch?v=aAa5MYBYGxY"],
["Arabic letters 3: Qaaf to Yaa","https://www.youtube.com/watch?v=m2kNCT7FJWA"],
["Makharij — articulation points of the letters","https://www.youtube.com/watch?v=_YCBbJk31fk"]];
const ytId=url=>{const m=String(url||"").match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);return m?m[1]:null;};
const TEACHER_LIBRARY=[
["مواد الأكاديمية PDF — تصفح مباشر على الموقع",[
["القاعدة النورانية — دروس التأسيس PDF","الحروف والحركات والتنوين والسكون والشدة والمد وخطة ١٧ درسًا","assets/materials/qaida.pdf"],
["أحكام التجويد الأساسية PDF","النون الساكنة والميم الساكنة والمدود والقلقلة والوقف","assets/materials/tajweed-rules.pdf"],
["مخارج الحروف وصفاتها PDF","المخارج الخمسة وصفات الحروف وأخطاء الأعاجم الشائعة","assets/materials/makharij.pdf"],
["خطة الحفظ والمراجعة PDF","السبق والسبقي والمنزل وخطة جزء عم في ١٢ أسبوعًا","assets/materials/memorization-plan.pdf"],
["أوراق عمل للأطفال PDF","حروف وحركات وقصار سور وأذكار للطباعة","assets/materials/kids-worksheets.pdf"],
["الدروس الجاهزة — تحضير المعلم PDF","١٢ درسًا بأهداف وخطوات وتوزيع زمن الحصة","assets/materials/ready-lessons.pdf"],
["المنهج بحسب الفئات العمرية PDF","من ٤ سنوات حتى الكبار والمسلمين الجدد","assets/materials/curriculum-ages.pdf"],
["نماذج التقييم والاختبارات PDF","تقييم مستوى واختبار شهري وتقرير تقدم","assets/materials/assessment.pdf"],
["Noorani Qaida — Foundation Lessons (English PDF)","Letters, vowels, tanween, sukoon, shaddah, madd and a 17-lesson plan","assets/materials/qaida-en.pdf"],
["Essential Tajweed Rules (English PDF)","Noon and meem rules, madd, qalqalah, ghunnah and stopping signs","assets/materials/tajweed-rules-en.pdf"],
["Makharij — Articulation Points (English PDF)","The five areas, tongue points and common mistakes","assets/materials/makharij-en.pdf"],
["Memorization and Revision Plan (English PDF)","Sabaq, sabqi, manzil and Juz Amma in 12 weeks","assets/materials/memorization-plan-en.pdf"],
["Kids Worksheets (English PDF)","Letters, vowels, short surahs and daily duas","assets/materials/kids-worksheets-en.pdf"],
["Ready Lessons — Teacher Preparation (English PDF)","Twelve lessons and the 30-minute class structure","assets/materials/ready-lessons-en.pdf"],
["Curriculum by Age Group (English PDF)","Ages 4-6 to adults and new Muslims","assets/materials/curriculum-ages-en.pdf"],
["Assessment and Test Forms (English PDF)","Placement, monthly test and progress report","assets/materials/assessment-en.pdf"]]],
["كتب موثقة المصدر — Books with a verified licence",[
["القاعدة النورانية الفتحية","تأليف نور محمد حقاني، راجعها أسامة قاري محمد — الجمعية الخيرية لتحفيظ القرآن الكريم بجدة، الطبعة الثانية (٤٥ صفحة). الترخيص: ملكية عامة على أرشيف الإنترنت.","assets/materials/qaida-fathiyyah.pdf",{en:{title:"Al-Qaa'idah An-Nooraaniyyah Al-Fathiyyah",desc:"By Noor Muhammad Haqqani, reviewed by Osama Qari Muhammad — Jeddah Qur'an memorisation charity, second edition (45 pages). Licence: public domain on the Internet Archive."}}],
["التجويد المبسط للمبتدئين","د. أمنية علي — دراسة عصرية مبسطة لأحكام التجويد (٩٢ صفحة)، والكتاب منشور بوقف لله تعالى وحق الطبع والنشر متاح لكل مسلم.","assets/materials/tajweed-mubassat.pdf",{en:{title:"Simplified Tajweed for Beginners",desc:"Dr. Omnia Ali — a modern, simplified study of the tajweed rules (92 pages). The book is published as a charitable endowment and its printing and distribution rights are granted to every Muslim."}}],
["هدية الله — كتاب التجويد (بالإنجليزية)","Allah's Gift Tajweed Book — كتاب تجويد إنجليزي للمبتدئين (٦٢ صفحة): المخارج، وأحكام النون والميم، والمدود، والوقف، مع تدريبات. حقوقه متاحة لكل المسلمين.","assets/materials/allahs-gift-tajweed-en.pdf",{en:{title:"Allah's Gift — Tajweed Book",desc:"An English tajweed book for beginners (62 pages): makharij, the rules of noon and meem, madd and waqf, with practice. Its copyright is granted for all Muslims."}}],
["القاعدة النورانية — النسخة المصورة","القاعدة النورانية بالحروف العربية مع الشرح بالأردية (٣٢ صفحة) — النسخة المتداولة في الكتاتيب. الترخيص: CC0 على أرشيف الإنترنت.","assets/materials/noorani-qaida-classic.pdf",{en:{title:"Noorani Qaida — the illustrated edition",desc:"The Noorani Qaida in Arabic letters with Urdu notes (32 pages), the edition used in the traditional schools. Licence: CC0 on the Internet Archive."}}]]],
["المصحف والتلاوة — Mushaf & recitation",[
["مجمع الملك فهد لطباعة المصحف الشريف","المصحف الرسمي وترجمات المعاني وإصدارات المجمع","https://qurancomplex.gov.sa/"],
["تلاوات مجمع الملك فهد","تلاوات معتمدة من قراء المجمع","https://audio.qurancomplex.gov.sa/"],
["Quran.com","قراءة واستماع وترجمة وتفسير آية بآية","https://quran.com/"],
["Tanzil","نص القرآن العثماني وبحث دقيق","https://tanzil.net/"]]],
["كتب التجويد والمتون — Tajweed books",[
["متن تحفة الأطفال ومتن الجزرية","المتون المعتمدة في التجويد نصًا كاملًا","https://archive.org/stream/to7fa-jazrya/to7fa-jazrya_djvu.txt"],
["التعريف بمتون التجويد والقراءات","ترتيب دراسة تحفة الأطفال والجزرية والشاطبية","https://archive-1446.islamqa.info/index.php/ar/answers/372355/%D8%A7%D9%84%D8%AA%D8%B9%D8%B1%D9%8A%D9%81-%D8%A8%D8%A8%D8%B9%D8%B6-%D9%85%D8%AA%D9%88%D9%86-%D8%A7%D9%84%D8%AA%D8%AC%D9%88%D9%8A%D8%AF-%D9%88%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%A1%D8%A7%D8%AA"],
["المكتبة الشاملة","كتب التجويد والقراءات والتفسير واللغة","https://shamela.ws/"],
["الدرر السنية","موسوعة علمية موثقة في التفسير والحديث والسيرة","https://dorar.net/"]]],
["مواد صوتية — Audio",[
["EveryAyah","تلاوة آية بآية بأصوات قراء كثيرين للتحفيظ والترديد","https://everyayah.com/"],
["MP3Quran","مصاحف صوتية كاملة وإذاعات قرآنية","https://mp3quran.net/"],
["QuranicAudio","تلاوات مرتبة بالسورة والقارئ","https://quranicaudio.com/"],
["تلاوات مجمع الملك فهد الصوتية","المصدر الرسمي لتلاوات المجمع","https://audio.qurancomplex.gov.sa/"]]],
["القاعدة النورانية والعربية — Qaida & Arabic",[
["IslamHouse","كتب ومواد تعليم الإسلام والعربية بلغات كثيرة","https://islamhouse.com/"],
["دروس العربية — Madinah Arabic","سلسلة دروس اللغة العربية لغير الناطقين بها","https://www.lqtoronto.com/"],
["Quran.com — Word by word","معاني كلمات القرآن كلمة كلمة","https://quran.com/"]]],
["تفسير وترجمة — Tafsir & translation",[
["ترجمات مجمع الملك فهد","ترجمات معاني القرآن المعتمدة بلغات العالم","https://qurancomplex.gov.sa/"],
["Quran.com Tafsir","تفاسير متعددة مع كل آية","https://quran.com/"],
["المكتبة الشاملة — التفسير","أمهات كتب التفسير","https://shamela.ws/"]]],
["كتب ومواد PDF للتحميل — Books & PDFs",[
["القاعدة النورانية — كتاب كامل PDF","النسخة الكاملة 17 درسًا للتحميل والطباعة","https://katateeb.online/en/noorani-qaida-pdf/"],
["القاعدة النورانية بالإنجليزية — Jamia Hafs","نسخة إنجليزية 55 صفحة مجانية للطباعة","https://jamiahafs.com/library/noorani-qaida-english/"],
["إعانة المستفيد بضبط التحفة والجزرية PDF","متنا تحفة الأطفال والجزرية مضبوطين كلمة كلمة","https://archive.org/download/20230303_20230303_0150/%D8%A5%D8%B9%D8%A7%D9%86%D8%A9%20%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%81%D9%8A%D8%AF%20%D8%A8%D8%B6%D8%A8%D8%B7%20%D8%A7%D9%84%D8%AA%D8%AD%D9%81%D8%A9%20%D8%A7%D9%84%D8%AC%D8%B2%D8%B1%D9%8A%D8%A9.pdf"],
["التجويد المصور — أيمن سويد","كتاب التجويد المصور باللوحات والرسوم التوضيحية","https://quran-uni.com/quran-sciences/%d8%a7%d9%84%d8%aa%d8%ac%d9%88%d9%8a%d8%af-%d8%a7%d9%84%d9%85%d8%b5%d9%88%d8%b1-%d9%83%d8%aa%d8%a7%d8%a8-%d8%aa%d8%b9%d9%84%d9%8a%d9%85%d9%8a-%d9%85%d8%a8%d8%aa%d9%83%d8%b1-2/?lang=en"],
["المكتبة الشاملة — تحميل الكتب","أمهات كتب التجويد والقراءات والتفسير واللغة","https://shamela.ws/"]]],
["مواد الأطفال — Kids materials",[
["قصار السور للأطفال — EveryAyah","تلاوة آية بآية للترديد والتحفيظ","https://everyayah.com/"],
["Quran.com للأطفال","قراءة واستماع مع الترجمة","https://quran.com/"],
["IslamHouse — مواد أطفال بلغات كثيرة","قصص وأذكار ومواد تعليمية للأطفال","https://islamhouse.com/"]]],
["الحفظ والمراجعة — Memorization",[
["EveryAyah — تحفيظ آية بآية","تكرار الآيات بأصوات قراء كثيرين","https://everyayah.com/"],
["MP3Quran — مصاحف كاملة","استماع ومراجعة بأصوات القراء","https://mp3quran.net/"],
["Quran.com — الحفظ والاختبار","قراءة مع إخفاء الآيات للاختبار الذاتي","https://quran.com/"]]],
["اللغة العربية — Arabic language",[
["دروس العربية لغير الناطقين بها","سلسلة المدينة المنورة كاملة","https://www.lqtoronto.com/"],
["IslamHouse — تعليم العربية","كتب ومواد عربية بلغات العالم","https://islamhouse.com/"],
["Quran.com — معاني الكلمات","ترجمة كلمة كلمة لآيات القرآن","https://quran.com/"]]],
["أذكار وسيرة وأدوات المعلم — Duas, seerah & tools",[
["حصن المسلم — IslamHouse","الأذكار اليومية بلغات متعددة","https://islamhouse.com/"],
["الدرر السنية — السيرة","السيرة النبوية موسعة وموثقة","https://dorar.net/"],
["خطوط المصحف — مجمع الملك فهد","خطوط عثمانية رسمية لإعداد أوراق العمل","https://qurancomplex.gov.sa/"]]]];
const READY_LESSONS=[{"ages": "4-6 / 7-9", "examples": "ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن هـ و ي", "url": "https://www.youtube.com/watch?v=QACL60whYbA", "ar": {"title": "الحروف المفردة (من كتاب القاعدة النورانية)", "objective": "أن يتعرف الطالب الحروف الهجائية الثمانية والعشرين باسمها وصوتها ومخرجها، ويميّز بين الحروف المتشابهة في النقط.", "plan": [["٥ د", "مراجعة وتسميع لما سبق."], ["١٠ د", "شرح: يُعرض كل حرف على السبورة، ويُقرأ باسمه ثم بصوته، والطالب يردد."], ["١٠ د", "تدريب: بطاقات حروف مخلوطة، ثم التمييز بين المتشابهات: ب ت ث، ج ح خ، د ذ، ر ز، س ش، ص ض، ط ظ، ع غ، ف ق."], ["٥ د", "تقويم شفهي: خمسة حروف عشوائية دون ترتيب."]], "homework": "قراءة صف الحروف كاملًا مرة واحدة أمام ولي الأمر."}, "en": {"title": "The single letters (from Noorani Qaida)", "objective": "The student names and sounds all 28 letters from their articulation points and tells apart letters that differ only in dots.", "plan": [["5 min", "Review and recitation of the previous lesson."], ["10 min", "Explanation: show each letter on the board, say its name then its sound, and the student repeats."], ["10 min", "Practice: mixed letter cards, then contrast the look-alikes: baa taa thaa, jeem haa khaa, daal dhaal, raa zay, seen sheen, saad daad, taa zhaa, ayn ghayn, faa qaaf."], ["5 min", "Oral assessment: five random letters out of order."]], "homework": "Read the whole letter row once aloud to a parent."}, "source": {"ar": "من كتاب القاعدة النورانية المرفوع على الموقع — درس الحروف الهجائية، صفحة ٤.", "en": "From the Noorani Qaida uploaded to the site — The Arabic letters, page 4."}},
{"ages": "4-6 / 7-9", "examples": "بَ بِ بُ — تَ تُ تِ — كَتَبَ — عَلِمَ — كَرُمَ", "url": "https://www.youtube.com/watch?v=xuLBce8GZQs", "ar": {"title": "الحروف المركبة والحركات القصيرة", "objective": "أن يقرأ الطالب الحروف موصولة، ويضبط الحركات الثلاث: الفتحة والكسرة والضمة، فيقرأ مقاطع من حرفين ثم كلمات من ثلاثة أحرف.", "plan": [["٥ د", "مراجعة الحروف المفردة وتسميعها."], ["١٠ د", "شرح: تُكتب الحروف موصولة على السبورة، ثم تُضاف الحركات: الفتحة صوت قصير مفتوح، والكسرة مكسورة، والضمة مضمومة الشفتين."], ["١٠ د", "تدريب: قراءة مقاطع من حرفين ثم كلمات من ثلاثة أحرف."], ["٥ د", "تقويم شفهي: عشرة مقاطع عشوائية."]], "homework": "قراءة صفحة المقاطع مرة واحدة أمام ولي الأمر."}, "en": {"title": "Joined letters and the short vowels", "objective": "The student reads letters joined together and marks the three short vowels correctly — fatha, kasra and damma — first in two-letter syllables, then in three-letter words.", "plan": [["5 min", "Review and recite the single letters."], ["10 min", "Explanation: write the letters joined on the board, then add the vowels. Fatha is a short open sound, kasra is a broken sound, damma rounds the lips."], ["10 min", "Practice: read two-letter syllables, then three-letter words."], ["5 min", "Oral assessment: ten random syllables."]], "homework": "Read the syllable page once aloud to a parent."}, "source": {"ar": "من كتاب القاعدة النورانية المرفوع على الموقع — الحركات القصيرة، صفحة ٤.", "en": "From the Noorani Qaida uploaded to the site — Short vowels, page 4."}},
{"ages": "7-9 / 10-12", "examples": "كِتَابٌ — كِتَابًا — كِتَابٍ — مِنْ — إِنَّ — رَبِّ", "url": "https://www.youtube.com/watch?v=xuLBce8GZQs", "ar": {"title": "التنوين والسكون والشدة", "objective": "أن يميّز الطالب بين التنوين والسكون والشدة، ويقرأ كلماتها قراءة صحيحة.", "plan": [["٥ د", "مراجعة المقاطع."], ["١٠ د", "شرح العلامات الثلاث على السبورة: التنوين نون ساكنة زائدة لفظًا، والسكون وقوف على الحرف، والشدة حرفان: ساكن فمتحرك."], ["١٠ د", "تدريب: قراءة كلمات التنوين بحالاته الثلاث، ثم السكون، ثم الشدة."], ["٥ د", "تقويم شفهي: عشرة أسطر مخلوطة."]], "homework": "كتابة عشر كلمات وتحديد العلامة في كل كلمة."}, "en": {"title": "Tanween, sukoon and shaddah", "objective": "The student tells tanween, sukoon and shaddah apart and reads their words correctly.", "plan": [["5 min", "Review the syllables."], ["10 min", "Explain the three marks on the board: tanween is an extra noon sound, sukoon is a stop on the letter, shaddah is two letters — one silent, one with a vowel."], ["10 min", "Practice: read tanween words in their three forms, then sukoon words, then shaddah words."], ["5 min", "Oral assessment: ten mixed lines."]], "homework": "Write ten words and mark the sign in each one."}, "source": {"ar": "من كتاب القاعدة النورانية المرفوع على الموقع — التنوين والسكون والشدة، صفحة ٤.", "en": "From the Noorani Qaida uploaded to the site — Tanween, sukoon and shaddah, page 4."}},
{"ages": "7-9 / 10-12", "examples": "قَالَ — قِيلَ — يَقُولُ — نُوحِيهَا — خَوْفٌ — بَيْتٌ", "url": "https://www.youtube.com/watch?v=xuLBce8GZQs", "ar": {"title": "حروف المد واللين", "objective": "أن يعرف الطالب حروف المد الثلاثة وشروطها، ويضبط مقدار المد الطبيعي حركتين.", "plan": [["٥ د", "مراجعة التنوين والسكون."], ["١٠ د", "شرح: الألف بعد فتح، والواو الساكنة بعد ضم، والياء الساكنة بعد كسر، ومقدار المد الطبيعي حركتان."], ["١٠ د", "تدريب: قراءة أمثلة المد مع العد بالأصابع."], ["٥ د", "تقويم: استخراج المدود من سورة الإخلاص."]], "homework": "استخراج خمسة مدود من صفحة في المصحف."}, "en": {"title": "The madd letters", "objective": "The student knows the three madd letters and their conditions, and holds the natural madd for two counts.", "plan": [["5 min", "Review tanween and sukoon."], ["10 min", "Explanation: alif after fatha, silent waaw after damma, silent yaa after kasra, and the natural madd lasts two counts."], ["10 min", "Practice: read madd examples while counting on the fingers."], ["5 min", "Assessment: find the madds in Surat Al-Ikhlas."]], "homework": "Find five madds on a page of the Mushaf."}, "source": {"ar": "من كتاب القاعدة النورانية — حروف المد واللين، صفحة ٤؛ ومن كتاب أحكام التجويد الأساسية — المدود.", "en": "From the Noorani Qaida — Madd letters, page 4; and Essential Tajweed Rules — Madd."}},
{"ages": "10-12 / 13-17 / 18+", "examples": "ء هـ ع ح غ خ — ق ك — ف ب م و", "url": "https://archive.org/details/altajweedalmoswar", "ar": {"title": "مخارج الحروف — المخارج الخمسة", "objective": "أن يعرف الطالب المخارج العامة الخمسة: الجوف والحلق واللسان والشفتان والخيشوم، ويضع كل حرف في مخرجه.", "plan": [["٥ د", "مراجعة المدود."], ["١٠ د", "شرح خريطة المخارج: الجوف لحروف المد، والحلق أقصاه للهمزة والهاء ووسطه للعين والحاء وأدناه للغين والخاء، واللسان وفيه عشرة مخارج لثمانية عشر حرفًا، والشفتان للفاء والباء والميم والواو، والخيشوم للغنة."], ["١٠ د", "تدريب: نطق كل مخرج بأمثلته أمام المرآة."], ["٥ د", "تقويم: تحديد مخرج عشرة حروف."]], "homework": "رسم خريطة المخارج."}, "en": {"title": "Articulation points: the five areas", "objective": "The student knows the five general articulation points — jawf, throat, tongue, lips and nose — and places each letter in its point.", "plan": [["5 min", "Review madd."], ["10 min", "Explain the makharij map: jawf for the madd letters; the throat — deepest for hamza and haa, middle for ayn and haa, nearest for ghayn and khaa; the tongue with ten points for eighteen letters; the lips for faa, baa, meem and waaw; the nose for ghunnah."], ["10 min", "Practice: sound each point with its examples in front of a mirror."], ["5 min", "Assessment: name the point of ten letters."]], "homework": "Draw the makharij map."}, "source": {"ar": "من كتاب مخارج الحروف وصفاتها المرفوع على الموقع — المخارج العامة الخمسة.", "en": "From the Makharij book uploaded to the site — The five general points."}},
{"ages": "10-12 / 13-17 / 18+", "examples": "ق ك — ج ش ي — ض — ل — ن ر — ط د ت — ص س ز — ظ ذ ث", "url": "https://archive.org/details/altajweedalmoswar", "ar": {"title": "مخارج اللسان بالتفصيل", "objective": "أن يحدد الطالب مخارج اللسان العشرة لحروفه الثمانية عشر، ويصحح نطق الضاد واللام والراء.", "plan": [["٥ د", "مراجعة المخارج العامة."], ["١٠ د", "شرح: أقصى اللسان للقاف ثم الكاف، ووسطه للجيم والشين والياء غير المدية، وحافة اللسان للضاد واللام، وطرفه للنون ثم الراء ثم الطاء والدال والتاء ثم الصاد والسين والزاي ثم الظاء والذال والثاء."], ["١٠ د", "تدريب: قراءة حروف كل مخرج ثم كلمات."], ["٥ د", "تقويم: نطق عشر كلمات وتحديد المخرج."]], "homework": "تدريب أمام المرآة خمس دقائق."}, "en": {"title": "The tongue points in detail", "objective": "The student names the ten tongue points for its eighteen letters and corrects the sound of daad, laam and raa.", "plan": [["5 min", "Review the general points."], ["10 min", "Explanation: deepest tongue for qaaf then kaaf; middle for jeem, sheen and yaa; the edge for daad and laam; the tip for noon, then raa, then taa, daal and taa, then saad, seen and zay, then zhaa, dhaal and thaa."], ["10 min", "Practice: read each point's letters, then words."], ["5 min", "Assessment: say ten words and name the point."]], "homework": "Five minutes of practice in front of a mirror."}, "source": {"ar": "من كتاب مخارج الحروف وصفاتها — مخارج اللسان بالتفصيل.", "en": "From the Makharij book — The tongue points in detail."}},
{"ages": "13-17 / 18+", "examples": "مِنْ هَادٍ — مَن يَعْمَلْ — مِن بَعْدِ — مِن قَبْلِ", "url": "https://archive.org/details/tagweed_713", "ar": {"title": "أحكام النون الساكنة والتنوين", "objective": "أن يتقن الطالب الإظهار والإدغام والإقلاب والإخفاء بأمثلتها.", "plan": [["٥ د", "مراجعة المخارج."], ["١٠ د", "شرح: الإظهار الحلقي عند حروف الحلق، والإدغام في حروف يرملون بغنة في ينمو وبلا غنة في اللام والراء، والإقلاب عند الباء، والإخفاء عند بقية الحروف الخمسة عشر."], ["١٠ د", "تدريب: استخراج الأحكام من سورة النبأ آية آية."], ["٥ د", "تقويم: تصنيف عشر كلمات."]], "homework": "استخراج عشرة أمثلة من صفحة في المصحف."}, "en": {"title": "Rules of noon saakinah and tanween", "objective": "The student masters izhar, idgham, iqlab and ikhfa with their examples.", "plan": [["5 min", "Review the makharij."], ["10 min", "Explanation: izhar with the throat letters; idgham into the letters of yarmaloon, with ghunnah in yanmu and without it in laam and raa; iqlab at baa; ikhfa with the remaining fifteen letters."], ["10 min", "Practice: pick out the rules in Surat An-Naba verse by verse."], ["5 min", "Assessment: classify ten words."]], "homework": "Collect ten examples from a page of the Mushaf."}, "source": {"ar": "من كتاب أحكام التجويد الأساسية — أحكام النون الساكنة والتنوين.", "en": "From Essential Tajweed Rules — Noon saakinah and tanween."}},
{"ages": "13-17 / 18+", "examples": "تَرْمِيهِم بِحِجَارَةٍ — لَهُم مَّا — أَنْعَمْتَ", "url": "https://archive.org/details/tagweed_713", "ar": {"title": "أحكام الميم الساكنة والغنة", "objective": "أن يعرف الطالب الإخفاء الشفوي والإدغام الشفوي والإظهار الشفوي، ويضبط زمن الغنة.", "plan": [["٥ د", "مراجعة أحكام النون."], ["١٠ د", "شرح: الإخفاء الشفوي عند الباء، والإدغام الشفوي عند الميم، والإظهار الشفوي عند بقية الحروف مع التحذير من إخفائها عند الواو والفاء."], ["١٠ د", "تدريب ترديدي مع قياس الغنة حركتين."], ["٥ د", "تقويم شفهي."]], "homework": "تسميع الأمثلة غيبًا."}, "en": {"title": "Rules of meem saakinah and ghunnah", "objective": "The student knows the labial ikhfa, idgham and izhar, and holds ghunnah for its proper time.", "plan": [["5 min", "Review the noon rules."], ["10 min", "Explanation: labial ikhfa at baa, labial idgham at meem, labial izhar with the other letters, and the warning not to hide it at waaw and faa."], ["10 min", "Repeated practice while measuring ghunnah at two counts."], ["5 min", "Oral assessment."]], "homework": "Recite the examples from memory."}, "source": {"ar": "من كتاب أحكام التجويد الأساسية — أحكام الميم الساكنة والغنة.", "en": "From Essential Tajweed Rules — Meem saakinah and ghunnah."}},
{"ages": "كل الفئات", "examples": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ — الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", "url": "https://everyayah.com/", "ar": {"title": "سورة الفاتحة — قراءة وحفظ وتجويد", "objective": "أن يقرأ الطالب الفاتحة قراءة صحيحة مجودة، ويحفظها، ويفهم معانيها إجمالًا.", "plan": [["٥ د", "مراجعة أحكام الميم."], ["١٠ د", "استماع لتلاوة الحصري وتلقين آية آية مع تصحيح المخارج."], ["١٠ د", "شرح معاني الآيات باختصار وربط الوقف بالمعنى."], ["٥ د", "تسميع كامل."]], "homework": "تسميع الفاتحة أمام ولي الأمر."}, "en": {"title": "Surat Al-Fatiha: reading, memorising and tajweed", "objective": "The student reads Al-Fatiha correctly with tajweed, memorises it, and understands its meaning in outline.", "plan": [["5 min", "Review the meem rules."], ["10 min", "Listen to Al-Husary and teach verse by verse while correcting the articulation."], ["10 min", "Explain the meaning of each verse briefly and link the stop to the meaning."], ["5 min", "Full recitation."]], "homework": "Recite Al-Fatiha to a parent."}, "source": {"ar": "من كتاب خطة الحفظ والمراجعة المرفوع على الموقع، وتلاوة الحصري على EveryAyah.", "en": "From the Memorisation and Revision Plan uploaded to the site, with Al-Husary on EveryAyah."}},
{"ages": "4-6 / 7-9", "examples": "قُلْ هُوَ اللَّهُ أَحَدٌ — قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ — قُلْ أَعُوذُ بِرَبِّ النَّاسِ", "url": "https://everyayah.com/", "ar": {"title": "قصار السور — الإخلاص والفلق والناس", "objective": "أن يحفظ الطالب السور الثلاث، ويقرأها بالتجويد الأساسي، ويفهم معناها.", "plan": [["٥ د", "مراجعة الفاتحة."], ["١٠ د", "تلقين وترديد جماعي ثم فردي آية آية."], ["١٠ د", "ربط كل سورة بمعناها وتدريب على الغنة والمدود فيها."], ["٥ د", "تسميع متسلسل ثم عشوائي."]], "homework": "تسميع السور الثلاث أمام ولي الأمر."}, "en": {"title": "The short surahs: Al-Ikhlas, Al-Falaq and An-Nas", "objective": "The student memorises the three surahs, reads them with basic tajweed and understands their meaning.", "plan": [["5 min", "Review Al-Fatiha."], ["10 min", "Teach and repeat together, then individually, verse by verse."], ["10 min", "Link each surah to its meaning and practise the ghunnah and madd in it."], ["5 min", "Recitation in order, then at random."]], "homework": "Recite the three surahs to a parent."}, "source": {"ar": "من كتاب خطة الحفظ والمراجعة المرفوع على الموقع.", "en": "From the Memorisation and Revision Plan uploaded to the site."}},
{"ages": "10-12 / 13-17", "examples": "النبأ — النازعات — عبس — التكوير", "url": "https://quran.com/", "ar": {"title": "جزء عم — خطة الحفظ والمراجعة", "objective": "أن يحفظ الطالب جزء عم في اثني عشر أسبوعًا بنظام السبق والسبقي والمنزل دون نسيان.", "plan": [["٥ د", "تسميع السبق."], ["١٠ د", "شرح خطة الأسابيع: الأول والثاني من الناس إلى الفيل، والثالث والرابع من الهمزة إلى الشرح، والخامس والسادس من الضحى إلى الأعلى، والسابع والثامن من الطارق إلى الانشقاق، والتاسع والعاشر من المطففين إلى التكوير، والحادي عشر والثاني عشر من عبس إلى النبأ ومراجعة الجزء كاملًا."], ["١٠ د", "تدريب: تحديد ورد يومي ومراجعة قريبة وبعيدة."], ["٥ د", "تقويم أسبوعي تراكمي."]], "homework": "تسجيل الورد في جدول الحصص."}, "en": {"title": "Juz Amma: memorisation and revision plan", "objective": "The student memorises Juz Amma in twelve weeks on the sabaq, sabqi and manzil system without forgetting.", "plan": [["5 min", "Recite the new portion."], ["10 min", "Explain the week plan: weeks 1-2 from An-Nas to Al-Fil, 3-4 from Al-Humaza to Ash-Sharh, 5-6 from Ad-Duha to Al-A'la, 7-8 from At-Tariq to Al-Inshiqaq, 9-10 from Al-Mutaffifin to At-Takwir, 11-12 from Abasa to An-Naba and revise the whole juz."], ["10 min", "Set the daily portion and the near and far revision."], ["5 min", "Weekly cumulative test."]], "homework": "Log the portion in the class sheet."}, "source": {"ar": "من كتاب خطة الحفظ والمراجعة — جزء عم في اثني عشر أسبوعًا.", "en": "From the Memorisation and Revision Plan — Juz Amma in twelve weeks."}},
{"ages": "13-17 / 18+", "examples": "ۘ ۙ ۚ ۛ ۜ — الوقف على السكون والروم والإشمام", "url": "https://archive.org/details/altajweedalmoswar", "ar": {"title": "الوقف والابتداء وعلامات المصحف", "objective": "أن يعرف الطالب علامات الوقف في المصحف، ويقف على أواخر الكلم بالسكون والروم والإشمام.", "plan": [["٥ د", "مراجعة جزء عم."], ["١٠ د", "شرح العلامات: لازم، ولا وقف، وجائز، والوقف الأولى، والوقف الأولى الوجوب."], ["١٠ د", "تطبيق على صفحة من المصحف مع تدريب الوقف والابتداء."], ["٥ د", "تقويم: الوقف على عشر كلمات."]], "homework": "صفحة وقف وابتداء."}, "en": {"title": "Stopping, starting and the Mushaf signs", "objective": "The student knows the stopping signs in the Mushaf and stops on the last letters with sukoon, rawm and ishmam.", "plan": [["5 min", "Review Juz Amma."], ["10 min", "Explain the signs: necessary stop, no stop, permissible, better to stop, better to continue."], ["10 min", "Apply them to a page of the Mushaf with stop-and-start practice."], ["5 min", "Assessment: stop on ten words."]], "homework": "A page of stop-and-start practice."}, "source": {"ar": "من كتاب أحكام التجويد الأساسية — الوقف والابتداء وعلامات المصحف.", "en": "From Essential Tajweed Rules — Stopping, starting and the Mushaf signs."}},
{"ages": "4-6 / 7-9", "examples": "ا ب ت ث ج ح خ د ذ ر", "url": "assets/materials/kids-worksheets.pdf", "ar": {"title": "أوراق عمل الحروف", "objective": "أن يكتب الطالب الحرف الناقص في الورقة، ويلوّن الحروف التي فيها نقطة واحدة، ويضع دائرة حول الحروف التي فيها ثلاث نقاط.", "plan": [["٥ د", "مراجعة الحروف وأسمائها."], ["١٠ د", "شرح مواضع النقط: حرف بنقطة، وحرف بنقطتين، وحرف بثلاث."], ["١٠ د", "تنفيذ ورقة العمل: الحرف الناقص، والتلوين، والدوائر."], ["٥ د", "تصحيح جماعي وقراءة الحروف الملوّنة."]], "homework": "إكمال ورقة الحروف في البيت وتصويرها للمعلم."}, "en": {"title": "Letters worksheets", "objective": "The student writes the missing letter on the sheet, colours the letters with one dot, and circles the letters with three dots.", "plan": [["5 min", "Review the letter names."], ["10 min", "Explain where the dots sit: one dot, two dots, three dots."], ["10 min", "Work through the sheet: the missing letter, the colouring, the circles."], ["5 min", "Correct together and read the coloured letters."]], "homework": "Finish the letters sheet at home and send a photo to the teacher."}, "source": {"ar": "من كتاب أوراق عمل للأطفال المرفوع على الموقع — ورقة الحروف.", "en": "From the Kids Worksheets uploaded to the site — The letters sheet."}},
{"ages": "4-6 / 7-9", "examples": "كَتَبَ — لَعِبَ — شَرِبَ — قَرَأَ", "url": "assets/materials/kids-worksheets.pdf", "ar": {"title": "أوراق عمل الحركات", "objective": "أن يقرأ الطالب كلمات الحركات بصوت عالٍ، ويضع الفتحة أو الكسرة أو الضمة المناسبة على الحرف.", "plan": [["٥ د", "مراجعة الحركات الثلاث."], ["١٠ د", "شرح صوت كل حركة وموضعها."], ["١٠ د", "تنفيذ الورقة: قراءة الكلمات بصوت عالٍ، ثم وضع الحركة المناسبة."], ["٥ د", "تصحيح فردي لكل طالب."]], "homework": "إكمال ورقة الحركات في البيت."}, "en": {"title": "Vowel worksheets", "objective": "The student reads the vowel words aloud and puts the right fatha, kasra or damma on the letter.", "plan": [["5 min", "Review the three vowels."], ["10 min", "Explain each vowel's sound and place."], ["10 min", "Work through the sheet: read the words aloud, then add the right vowel."], ["5 min", "Correct each student individually."]], "homework": "Finish the vowels sheet at home."}, "source": {"ar": "من كتاب أوراق عمل للأطفال المرفوع على الموقع — ورقة الحركات.", "en": "From the Kids Worksheets uploaded to the site — The vowels sheet."}},
{"ages": "4-6 / 7-9", "examples": "قُلْ هُوَ اللَّهُ أَحَدٌ — قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ — قُلْ أَعُوذُ بِرَبِّ النَّاسِ", "url": "assets/materials/kids-worksheets.pdf", "ar": {"title": "أوراق قصار السور والأذكار", "objective": "أن يردد الطالب كل آية ثلاث مرات خلف المعلم، ثم يسمع السورة كاملة، ويتعلم الأذكار اليومية.", "plan": [["٥ د", "مراجعة السورة السابقة."], ["١٠ د", "ترديد كل آية ثلاث مرات خلف المعلم."], ["١٠ د", "سماع السورة كاملة ثم تسميعها."], ["٥ د", "أذكار اليوم: الصباح والمساء وآداب الطعام."]], "homework": "ترديد السورة وذكر واحد أمام ولي الأمر."}, "en": {"title": "Short surahs and duas worksheets", "objective": "The student repeats each verse three times after the teacher, then hears the whole surah, and learns the daily duas.", "plan": [["5 min", "Review the previous surah."], ["10 min", "Repeat each verse three times after the teacher."], ["10 min", "Listen to the whole surah, then recite it."], ["5 min", "The day's duas: morning and evening, and table manners."]], "homework": "Repeat the surah and one dua to a parent."}, "source": {"ar": "من كتاب أوراق عمل للأطفال المرفوع على الموقع — ورقة قصار السور.", "en": "From the Kids Worksheets uploaded to the site — The short surahs sheet."}},
{"ages": "4-6", "examples": "ا ب ت ث — قُلْ هُوَ اللَّهُ أَحَدٌ", "url": "assets/materials/curriculum-ages.pdf", "ar": {"title": "منهج ٤-٦ سنوات — التأسيس بالقصص واللعب", "objective": "أن يتعلم الطالب الحروف بأصواتها وصورها والحركات وقصار السور والأذكار اليومية بالقصص واللعب.", "plan": [["٥ د", "نشاط تهيئة: أغنية الحروف أو قصة قصيرة."], ["١٠ د", "حرف اليوم: صوته وصورته وشكله في أول الكلمة ووسطها."], ["١٠ د", "لعب وبطاقات: صيد الحرف، ترتيب الحروف، تلوين."], ["٥ د", "ترديد سورة قصيرة أو ذكر مع الحركة."]], "homework": "نشاط منزلي بسيط مع ولي الأمر: تلوين حرف اليوم."}, "en": {"title": "The 4-6 curriculum — foundations through stories and play", "objective": "The student learns the letters with their sounds and shapes, the vowels, the short surahs and the daily duas through stories and play.", "plan": [["5 min", "Warm-up: the alphabet song or a short story."], ["10 min", "The letter of the day: its sound, its shape, and where it sits in a word."], ["10 min", "Games and cards: catch the letter, order the letters, colouring."], ["5 min", "Repeat a short surah or a dua with movement."]], "homework": "A simple home activity with a parent: colour the letter of the day."}, "source": {"ar": "من كتاب المنهج بحسب الفئات العمرية المرفوع على الموقع — فئة ٤-٦ سنوات.", "en": "From the Curriculum by Age Group uploaded to the site — Ages 4-6."}},
{"ages": "7-9", "examples": "مِنْ — إِنَّ — كَتَبَ", "url": "assets/materials/curriculum-ages.pdf", "ar": {"title": "منهج ٧-٩ سنوات — إتمام القاعدة وحفظ جزء عم", "objective": "أن يتم الطالب القاعدة النورانية، ويقرأ كلمات وجملًا قصيرة، ويحفظ جزء عم، ويتعلم أساسيات التجويد العملية.", "plan": [["٥ د", "مراجعة درس القاعدة السابق وتسميعه."], ["١٠ د", "درس جديد من القاعدة: حروف أو حركات أو تنوين."], ["١٠ د", "قراءة كلمات وجمل قصيرة من المصحف."], ["٥ د", "حفظ ومراجعة: آيات من جزء عم."]], "homework": "قراءة صفحة من القاعدة وحفظ آيتين."}, "en": {"title": "The 7-9 curriculum — finishing the Qaida and memorising Juz Amma", "objective": "The student finishes the Noorani Qaida, reads words and short sentences, memorises Juz Amma and learns the practical basics of tajweed.", "plan": [["5 min", "Review and recite the previous Qaida lesson."], ["10 min", "A new Qaida lesson: letters, vowels or tanween."], ["10 min", "Read short words and sentences from the Mushaf."], ["5 min", "Memorise and revise verses of Juz Amma."]], "homework": "Read a Qaida page and memorise two verses."}, "source": {"ar": "من كتاب المنهج بحسب الفئات العمرية المرفوع على الموقع — فئة ٧-٩ سنوات.", "en": "From the Curriculum by Age Group uploaded to the site — Ages 7-9."}},
{"ages": "10-12", "examples": "مِنْ هَادٍ — لَهُم مَّا — قَالَ", "url": "assets/materials/curriculum-ages.pdf", "ar": {"title": "منهج ١٠-١٢ سنة — القراءة بطلاقة وأحكام النون والميم", "objective": "أن يقرأ الطالب بطلاقة من المصحف، ويعرف أحكام النون والميم والمدود، ويحفظ أجزاء مختارة مع المراجعة، ويفهم معاني الكلمات.", "plan": [["٥ د", "مراجعة المحفوظ وتسميعه."], ["١٠ د", "قراءة صفحة من المصحف بتصحيح الأخطاء."], ["١٠ د", "حكم تجويدي جديد مع تطبيقه على الصفحة."], ["٥ د", "معاني الكلمات الجديدة وتسميع المقرر."]], "homework": "قراءة صفحة وحفظ خمس آيات مع معاني كلماتها."}, "en": {"title": "The 10-12 curriculum — fluent reading, noon and meem rules", "objective": "The student reads fluently from the Mushaf, knows the noon, meem and madd rules, memorises selected juz with revision, and understands word meanings.", "plan": [["5 min", "Revise and recite what was memorised."], ["10 min", "Read a page of the Mushaf while correcting mistakes."], ["10 min", "One new tajweed rule applied to that page."], ["5 min", "The meaning of the new words, then recite the assignment."]], "homework": "Read a page and memorise five verses with their word meanings."}, "source": {"ar": "من كتاب المنهج بحسب الفئات العمرية المرفوع على الموقع — فئة ١٠-١٢ سنة.", "en": "From the Curriculum by Age Group uploaded to the site — Ages 10-12."}},
{"ages": "13-17", "examples": "تحفة الأطفال — الجزرية", "url": "assets/materials/curriculum-ages.pdf", "ar": {"title": "منهج ١٣-١٧ سنة — التلاوة المجودة والمتون", "objective": "أن يتلو الطالب تلاوة مجودة، ويبدأ متن تحفة الأطفال ثم الجزرية، ويحفظ ويراجع بانتظام، ويفهم تفسير قصار السور.", "plan": [["٥ د", "مراجعة التسميع والسبقي."], ["١٠ د", "تلاوة مجودة مع تصحيح المخارج والصفات."], ["١٠ د", "متن تحفة الأطفال: الأبيات الجديدة وشرحها."], ["٥ د", "تفسير سورة قصيرة وتسميع المقرر."]], "homework": "حفظ خمسة أبيات من التحفة وتسميعها."}, "en": {"title": "The 13-17 curriculum — recited tajweed and the classical texts", "objective": "The student recites with tajweed, begins Tuhfat al-Atfal then al-Jazariyyah, memorises and revises regularly, and understands the tafsir of the short surahs.", "plan": [["5 min", "Review the recitation and the recent portion."], ["10 min", "Recite with tajweed while correcting articulation and letter qualities."], ["10 min", "Tuhfat al-Atfal: the new verses and their meaning."], ["5 min", "Tafsir of a short surah, then recite the assignment."]], "homework": "Memorise five verses of Tuhfah and recite them."}, "source": {"ar": "من كتاب المنهج بحسب الفئات العمرية المرفوع على الموقع — فئة ١٣-١٧ سنة.", "en": "From the Curriculum by Age Group uploaded to the site — Ages 13-17."}},
{"ages": "18+", "examples": "ء هـ ع ح — بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", "url": "assets/materials/curriculum-ages.pdf", "ar": {"title": "منهج الكبار والمسلمين الجدد — من الصفر", "objective": "أن يبدأ الطالب من الصفر: الحروف والمخارج والقراءة، ثم التجويد والحفظ، مع فهم المعاني والصلاة والأذكار.", "plan": [["٥ د", "مراجعة الحروف والقراءة السابقة."], ["١٠ د", "حروف ومخارج جديدة مع التصحيح الفردي."], ["١٠ د", "قراءة من المصحف ثم درس تجويد مبسط."], ["٥ د", "معاني الكلمات وأحكام الصلاة والأذكار."]], "homework": "قراءة صفحة قصيرة ومراجعة الأذكار."}, "en": {"title": "The adult and new-Muslim curriculum — from zero", "objective": "The student starts from zero: letters, articulation and reading, then tajweed and memorisation, with the meanings, the prayer and the daily duas.", "plan": [["5 min", "Review the letters and the previous reading."], ["10 min", "New letters and articulation points with individual correction."], ["10 min", "Reading from the Mushaf, then a simple tajweed lesson."], ["5 min", "Word meanings, the prayer and the daily duas."]], "homework": "Read a short page and review the duas."}, "source": {"ar": "من كتاب المنهج بحسب الفئات العمرية المرفوع على الموقع — فئة ١٨ سنة والمسلمون الجدد.", "en": "From the Curriculum by Age Group uploaded to the site — Adults and new Muslims."}},
{"ages": "كل الفئات", "examples": "أ ب ت — بَ بِ بُ — صفحة من المصحف", "url": "assets/materials/assessment.pdf", "ar": {"title": "تقييم المستوى قبل البدء", "objective": "أن يحدد المعلم ما يعرفه الطالب: الحروف، والقراءة بالحركات، والقراءة من المصحف، ومقدار حفظه، ومعرفته بأحكام التجويد نظريًا وعمليًا.", "plan": [["٥ د", "أسئلة تمهيدية: العمر، وما درسه سابقًا."], ["١٠ د", "اختبار الحروف والحركات: يقرأ ويسمّي."], ["١٠ د", "قراءة صفحة من المصحف وتسميع ما يحفظه."], ["٥ د", "تحديد الدورة والفئة العمرية ونقطة البدء والهدف الشهري."]], "homework": "لا واجب: يُكتب تقرير المستوى ويُسلَّم للطالب وولي الأمر."}, "en": {"title": "The placement assessment", "objective": "The teacher records what the student knows: the letters, reading with vowels, reading from the Mushaf, how much he has memorised, and whether he knows the tajweed rules in theory or in practice.", "plan": [["5 min", "Opening questions: age and what he has studied before."], ["10 min", "Letters and vowels: he reads and names them."], ["10 min", "Read a page of the Mushaf and recite what he has memorised."], ["5 min", "Set the course, the age group, the starting point and the monthly goal."]], "homework": "No homework: a placement report is written and given to the student and parent."}, "source": {"ar": "من كتاب نماذج التقييم والاختبارات المرفوع على الموقع — تقييم المستوى الأول.", "en": "From the Assessment and Test Forms uploaded to the site — The placement assessment."}},
{"ages": "كل الفئات", "examples": "صفحة من المصحف — المحفوظ — الأحكام التطبيقية", "url": "assets/materials/assessment.pdf", "ar": {"title": "الاختبار الشهري وتقرير التقدم", "objective": "أن يقيس المعلم القراءة والتسميع والأحكام والواجبات والحضور، ويصدر تقرير تقدم واضحًا للطالب وولي الأمر.", "plan": [["٥ د", "مراجعة المقرر الشهري."], ["١٠ د", "قراءة صفحة من المصحف: ٤٠ درجة."], ["١٠ د", "تسميع المحفوظ: ٣٠ درجة، وأحكام تجويد تطبيقية: ٢٠ درجة."], ["٥ د", "الواجبات والحضور: ١٠ درجات، ثم كتابة التقرير."]], "homework": "لا واجب: يُرسل تقرير التقدم لولي الأمر."}, "en": {"title": "The monthly test and the progress report", "objective": "The teacher measures reading, recitation, rules, homework and attendance, and issues a clear progress report for the student and parent.", "plan": [["5 min", "Review the month's material."], ["10 min", "Read a page of the Mushaf: 40 marks."], ["10 min", "Recite the memorised portion: 30 marks; applied tajweed rules: 20 marks."], ["5 min", "Homework and attendance: 10 marks, then write the report."]], "homework": "No homework: the progress report is sent to the parent."}, "source": {"ar": "من كتاب نماذج التقييم والاختبارات المرفوع على الموقع — الاختبار الشهري وتقرير التقدم.", "en": "From the Assessment and Test Forms uploaded to the site — The monthly test and progress report."}},
{"ages": "4-6 / 7-9", "examples": "بَ بِ بُ — بَا بِي بُو — كَتَبَ", "url": "assets/materials/qaida-fathiyyah.pdf", "ar": {"title": "التهجي والتقطيع في القاعدة النورانية", "objective": "أن يتهجى الطالب الكلمة حرفًا حرفًا بحركتها ثم يصلها، ويقرأ المقاطع الطويلة بلا تلعثم.", "plan": [["٥ د", "مراجعة الحروف والحركات."], ["١٠ د", "شرح التهجي: يُسمى الحرف بحركته ثم يُوصل بما بعده."], ["١٠ د", "تدريب: تقطيع كلمات من القاعدة النورانية ثم وصلها."], ["٥ د", "تقويم: تهجي عشر كلمات عشوائية."]], "homework": "تهجي صفحة من القاعدة أمام ولي الأمر."}, "en": {"title": "Spelling and syllable building in the Noorani Qaida", "objective": "The student spells a word letter by letter with its vowel, then joins it, and reads long syllables without hesitation.", "plan": [["5 min", "Review the letters and vowels."], ["10 min", "Explain the spelling: name each letter with its vowel, then join it to the next."], ["10 min", "Practice: break words from the Qaida into letters, then join them."], ["5 min", "Assessment: spell ten random words."]], "homework": "Spell a page of the Qaida aloud to a parent."}, "source": {"ar": "من القاعدة النورانية الفتحية المرفوعة على الموقع — باب التهجي.", "en": "From the Qaida Fathiyyah uploaded to the site — the spelling section."}},
{"ages": "10-12 / 13-17 / 18+", "examples": "وَالسَّمَاءِ — جَاءَ — بِمَا أُنزِلَ — الضَّالِّينَ — الْعَالَمِينَ", "url": "assets/materials/tajweed-mubassat.pdf", "ar": {"title": "المدود الفرعية — المتصل والمنفصل واللازم", "objective": "أن يميّز الطالب المد المتصل والمنفصل واللازم والعارض للسكون، ويضبط مقدار كل مد.", "plan": [["٥ د", "مراجعة المد الطبيعي (حركتان)."], ["١٠ د", "شرح: المتصل ٤-٥ حركات، والمنفصل ٤-٥، واللازم ٦، والعارض للسكون ٢ أو ٤ أو ٦ عند الوقف."], ["١٠ د", "تدريب: استخراج المدود من سورة الفاتحة وسورة الإخلاص."], ["٥ د", "تقويم: تصنيف عشر كلمات."]], "homework": "استخراج خمسة مدود فرعية من صفحة في المصحف."}, "en": {"title": "The secondary madd: connected, separated and obligatory", "objective": "The student tells the connected, separated, obligatory and stopping madd apart, and holds each one for its proper count.", "plan": [["5 min", "Review the natural madd (two counts)."], ["10 min", "Explain: connected 4-5 counts, separated 4-5, obligatory 6, and the stopping madd 2, 4 or 6 at a stop."], ["10 min", "Practice: find the madds in Al-Fatiha and Al-Ikhlas."], ["5 min", "Assessment: classify ten words."]], "homework": "Find five secondary madds on a page of the Mushaf."}, "source": {"ar": "من كتاب التجويد المبسط للمبتدئين المرفوع على الموقع — باب المدود.", "en": "From Simplified Tajweed for Beginners uploaded to the site — the madd chapter."}},
{"ages": "7-9 / 10-12 / 13-17", "examples": "قِفْ — أَحَدْ — مِن قَبْلِ — إِنَّ — عَمَّ", "url": "assets/materials/tajweed-mubassat.pdf", "ar": {"title": "القلقلة والغنة", "objective": "أن يضبط الطالب القلقلة في حروفها ومقدارها، ويُخرج الغنة من الخيشوم بمقدارها.", "plan": [["٥ د", "مراجعة أحكام النون والميم."], ["١٠ د", "شرح القلقلة في حروف قطب جد، والغنة في النون والميم المشددتين والمدغمتين."], ["١٠ د", "تدريب ترديدي مع قياس زمن الغنة حركتين."], ["٥ د", "تقويم شفهي: عشر كلمات."]], "homework": "تسميع أمثلة القلقلة والغنة غيبًا."}, "en": {"title": "Qalqalah and ghunnah", "objective": "The student gives qalqalah its letters and measure, and sounds ghunnah from the nose for its proper time.", "plan": [["5 min", "Review the noon and meem rules."], ["10 min", "Explain qalqalah in its letters, and ghunnah in the doubled and merged noon and meem."], ["10 min", "Repeated practice while measuring ghunnah at two counts."], ["5 min", "Oral assessment: ten words."]], "homework": "Recite the qalqalah and ghunnah examples from memory."}, "source": {"ar": "من كتاب التجويد المبسط للمبتدئين — باب القلقلة والغنة.", "en": "From Simplified Tajweed for Beginners — qalqalah and ghunnah."}},
{"ages": "13-17 / 18+", "examples": "فَحَثَّهُ شَخْصٌ سَكَتَ — أَجِدْ قَطٍ بَكَتْ — خُصَّ ضَغْطٍ قِظْ", "url": "assets/materials/allahs-gift-tajweed-en.pdf", "ar": {"title": "صفات الحروف — الجهر والهمس والشدة والرخاوة", "objective": "أن يعرف الطالب الصفات اللازمة للحرف: الهمس والجهر، والشدة والتوسط والرخاوة، والاستعلاء والإطباق، ويضبطها في النطق.", "plan": [["٥ د", "مراجعة المخارج."], ["١٠ د", "شرح الصفات بأمثلتها: حروف الهمس «فحثه شخص سكت»، وحروف الشدة «أجد قط بكت»، وحروف الاستعلاء «خص ضغط قظ»."], ["١٠ د", "تدريب: نطق الحرف بصفته ومقارنته بغيره."], ["٥ د", "تقويم: وصف صفة خمسة حروف."]], "homework": "قراءة صفحة من الكتاب مع تحديد صفة كل حرف جديد."}, "en": {"title": "Letter qualities: hams and jahr, shiddah and rikhawah", "objective": "The student knows the inherent qualities of a letter — hams and jahr, shiddah, tawassut and rikhawah, isti'la and itbaq — and applies them in recitation.", "plan": [["5 min", "Review the articulation points."], ["10 min", "Explain the qualities with their letters: hams in its ten letters, shiddah in its letters, isti'la in its letters."], ["10 min", "Practice: sound each letter with its quality and compare it with another."], ["5 min", "Assessment: describe the quality of five letters."]], "homework": "Read a page of the book and name the quality of each new letter."}, "source": {"ar": "من كتاب هدية الله — كتاب التجويد (بالإنجليزية) المرفوع على الموقع — باب صفات الحروف.", "en": "From Allah's Gift — Tajweed Book uploaded to the site — the sifaat chapter."}},
{"ages": "كل الفئات", "examples": "ض — ط — ث — ذ — ح — ع", "url": "assets/materials/tajweed-mubassat.pdf", "ar": {"title": "أخطاء شائعة في التلاوة وتصحيحها", "objective": "أن يتعرف الطالب الأخطاء الشائعة عند الأعاجم في المخارج والصفات، ويصحح نطقه في القراءة.", "plan": [["٥ د", "تلاوة قصيرة لتشخيص الأخطاء."], ["١٠ د", "شرح الأخطاء الشائعة: الضاد كالظاء، والطاء كالتاء، والثاء كالسين، والحاء كالهاء."], ["١٠ د", "تدريب فردي على مواضع الخطأ مع المرآة."], ["٥ د", "إعادة التلاوة ومقارنة النتيجة."]], "homework": "تسجيل صوتي قصير لتصحيح الخطأ المتفق عليه."}, "en": {"title": "Common recitation mistakes and how to fix them", "objective": "The student recognises the mistakes non-Arabs commonly make in articulation and letter qualities, and corrects his own recitation.", "plan": [["5 min", "A short recitation to diagnose the mistakes."], ["10 min", "Explain the common mistakes: daad as zhaa, taa (emphatic) as taa, thaa as seen, haa as haa."], ["10 min", "Individual practice on the mistaken sounds in front of a mirror."], ["5 min", "Recite again and compare."]], "homework": "A short voice recording of the agreed correction."}, "source": {"ar": "من كتاب التجويد المبسط للمبتدئين — باب الأخطاء الشائعة.", "en": "From Simplified Tajweed for Beginners — common mistakes."}}
];


/* v230: one designed card for a ready lesson — burgundy head, gold timeline,
   separate sections for the objective, the steps, the examples, the homework and the source */
const RL_IC={
  obj:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg>',
  plan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.5" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1.5" fill="currentColor" stroke="none"/></svg>',
  ex:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.5 6 6.5.5-4.9 4.2 1.5 6.1L12 17.1 6.4 20.3l1.5-6.1L3 10l6.5-.5z"/></svg>',
  hw:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4.5 5.5A2.5 2.5 0 017 3h12.5v15H7a2.5 2.5 0 00-2.5 2.5z"/><path d="M8.5 9h7M8.5 13h5"/></svg>',
  src:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 6.5A3.5 3.5 0 017.5 3H20v14H7.5A3.5 3.5 0 004 20.5z"/><path d="M4 6.5v14"/></svg>'
};
function readyCardHtml(l,i,opts){
  opts=opts||{}; const ar=lang==="ar", v=ar?l.ar:(l.en||l.ar), T=(a,e)=>ar?a:e;
  const plan=(v.plan||[]).map(([m,txt])=>`<div class="rl-step"><span class="rl-min">${esc(m)}</span><p>${esc(txt)}</p></div>`).join("");
  const head=(icon,label)=>`<div class="rl-sec-h">${icon}<span>${esc(label)}</span></div>`;
  return `<div class="rl-card"${opts.item?` data-tlib-item="${esc((v.title+" "+l.ages).toLowerCase())}"`:""}>
    <div class="rl-head"><span class="rl-num">${i+1}</span><span class="rl-title">${esc(v.title)}</span></div>
    <div class="rl-meta"><span class="rl-chip">${T("الفئة العمرية","Ages")}: ${esc(l.ages)}</span></div>
    <div class="rl-body">
      <div class="rl-sec">${head(RL_IC.obj,T("الهدف","Objective"))}<div class="rl-obj">${esc(v.objective)}</div></div>
      <div class="rl-sec">${head(RL_IC.plan,T("خطوات الدرس","Lesson steps"))}<div class="rl-plan">${plan}</div></div>
      <div class="rl-sec">${head(RL_IC.ex,T("الأمثلة","Examples"))}<div class="rl-ex" dir="rtl">${esc(l.examples)}</div></div>
      ${v.homework?`<div class="rl-sec">${head(RL_IC.hw,T("الواجب المنزلي","Homework"))}<div class="rl-hw">${esc(v.homework)}</div></div>`:""}
      ${l.source?`<div class="rl-src">${RL_IC.src}<span><strong>${T("المصدر","Source")}:</strong> ${esc(ar?l.source.ar:l.source.en)}</span></div>`:""}
    </div>
    <div class="rl-foot">
      ${ytId(l.url)?`<button type="button" class="btn small gold" data-ready-video="${esc(l.url)}">${esc(t().play)}</button>`:`<a class="btn small gold" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(t().openMaterial)}</a>`}
      ${opts.assign?`<button type="button" class="btn small outline" data-ready-homework="${i}">${esc(t().assignHomework)}</button>`:""}
    </div>
  </div>`;
}
const CURRICULUM_LIBRARY={
"4-6":[["Letters & sounds",["Arabic alphabet song & shapes","Letters ا ب ت ث with pictures","Letters ج ح خ د ذ","Letters ر ز س ش"]],["First reading",["Short vowels: fatha","Kasra & damma","Joining two letters","Reading simple words"]],["Short surahs",["Al-Fatiha memorization","Al-Ikhlas & Al-Falaq","An-Nas & Al-Kawthar","Revision & listening"]],["Daily Islam",["Daily duas","Wudu steps (fun)","Prayer movements","Islamic manners stories"]]],
"7-9":[["Noorani Qaida 1",["Letters & articulation points","Short vowels","Tanween","Long vowels (madd)"]],["Noorani Qaida 2",["Sukoon","Shadda","Lam shamsiyya & qamariyya","Reading full sentences"]],["Memorization",["Juz Amma: An-Nas to Al-Fil","Juz Amma: Al-Humaza to At-Takathur","Juz Amma: Al-Qaria to Ad-Duha","Revision & tests"]],["Tajweed basics",["Noon sakinah rules intro","Madd rules intro","Qalqalah","Waqf signs"]]],
"10-12":[["Fluent reading",["Reading Juz Amma fluently","Reading short surahs with tajweed","Speed & accuracy drills","Common reading mistakes"]],["Tajweed",["Noon sakinah & tanween","Meem sakinah","Madd types","Makharij & sifat"]],["Memorization",["Juz Amma complete","Juz Tabarak","Revision system (sabaq/sabqi/manzil)","Memorization tests"]],["Understanding",["Meanings of Juz Amma","Stories of the prophets","Daily duas with meanings","Islamic values"]]],
"13-17":[["Recitation",["Tajweed applied: full rules","Recitation of Al-Baqarah selections","Waqf & ibtida","Voice & performance"]],["Memorization",["Memorization plan: 1 page/day","Juz 1-5","Revision & mutashabihat","Cumulative tests"]],["Qur'anic Arabic",["Common Qur'anic words","Grammar basics from verses","Understanding Al-Fatiha deeply","Short surah tafseer"]]],
"18+":[["Reading from zero",["Alphabet & sounds","Vowels & joining","Noorani Qaida complete","Reading Al-Fatiha correctly"]],["Tajweed",["Makharij al-huroof","Noon & meem sakinah","Madd & qalqalah","Waqf signs & rules"]],["Memorization",["Juz Amma","Al-Mulk, Al-Kahf, Ya-Sin","Personal memorization plan","Revision & retention"]],["Understanding",["Qur'anic Arabic vocabulary","Tafseer of short surahs","Seerah essentials"]]]};

/* ---------- i18n / public page ---------- */

/* Defined before any use: typeof on a later const throws (TDZ) and
   previously crashed page init before session restore could run. */
/* soft gold light line around each home card label */
function cardLight(){ return '<svg class="light-line card-light" aria-hidden="true">'+["tail","mid","head"].map(n=>`<rect class="ll-${n}" width="100%" height="100%" rx="17" pathLength="100"/>`).join("")+'</svg>'; }
const HOME_NAV=[["assets/card-subscribe-3.webp","باقات الاشتراك","Subscription packages","subscribe"],["assets/card-courses-3.webp","دوراتنا","Our courses","courses"],["assets/card-vision-2.webp","من نحن","About us","vision"]];
const HARD_I18N={"الإدارة — اختر القسم":"Administration — choose a section","قسم المعلمين والإدارة":"Teachers & administration","الطلاب والمتابعة":"Students & follow-up","إنشاء حسابات":"Create accounts","قاعدة بيانات المعلمين والطلاب":"Teachers & students database","طلبات المعلمين":"Teacher applications","طلاب المعلمين":"Teachers' students","الإحصائيات والمالية":"Statistics & finance","حساب المعلمين":"Teacher pay","الإحصائيات":"Statistics","إعدادات الموقع":"Site settings","طلاب جدد":"New students","طلاب تم إحالتهم ولم يشتركوا":"Referred, not subscribed","المتابعة":"Follow-up","بيانات":"Records","رسائل جاهزة":"Ready messages","موقعي":"My site","اختر ما يناسبك":"Choose what you need","كل ما تحتاجه لتعلّم القرآن":"Everything you need to learn the Qur'an","تسجيل الدخول":"Sign in","خروج":"Sign out","حذف":"Delete","نظرة عامة":"Overview","ربط بمعلم":"Link teacher","بدء الدرس":"Start lesson","الطلاب":"Students","كل الفئات العمرية":"All age groups","متصل بقاعدة البيانات":"Connected to the academy database","أكاديمية رتل القرآن":"Rattil Quran Academy","تعليم القرآن للعرب والعجم":"Quran Education for Arabs and Non-Arabs"};
function translateHardcoded(){
  const rev={}; Object.entries(HARD_I18N).forEach(([a,e])=>rev[e]=a);
  const map=lang==="en"?HARD_I18N:rev;
  document.querySelectorAll("body *").forEach(el=>{ if(el.children.length||el.hasAttribute("data-keep-en")) return; const tx=el.textContent.trim();
    for(const [k,v] of Object.entries(map)){ if(tx===k||tx.endsWith(" "+k)){ el.textContent=tx.replace(k,v); break; } } });
  const g=document.getElementById("homeNavGrid");
  if(g) g.innerHTML=HOME_NAV.map(([ic,ar,en,id])=>`<button type="button" class="card" data-home-nav="${id}" style="position:relative;text-align:center;cursor:pointer;font-size:18px"><img src="${ic}" alt="" style="width:100%;height:130px;object-fit:cover;border-radius:12px;margin-bottom:10px"><strong>${lang==="ar"?ar:en}${cardLight()}</strong>${id==="subscribe"&&SITE_SETTINGS.free_followup==="on"?`<span class="free-sticker">${lang==="ar"?"مجانًا لفترة محدودة":"Free for a limited time"}</span>`:""}</button>`).join("");
}

/* ---------- country dial-code picker (flag + name + code) ---------- */
const COUNTRY_DIAL="AF:93 AL:355 DZ:213 AS:1684 AD:376 AO:244 AI:1264 AQ:672 AG:1268 AR:54 AM:374 AW:297 AU:61 AT:43 AZ:994 BS:1242 BH:973 BD:880 BB:1246 BY:375 BE:32 BZ:501 BJ:229 BM:1441 BT:975 BO:591 BQ:599 BA:387 BW:267 BR:55 IO:246 BN:673 BG:359 BF:226 BI:257 KH:855 CM:237 CA:1 KY:1345 CF:236 TD:235 CL:56 CN:86 CX:61 CC:61 CO:57 KM:269 CG:242 CD:243 CK:682 CR:506 CI:225 HR:385 CU:53 CW:599 CY:357 CZ:420 DK:45 DJ:253 DM:1767 DO:1809 EC:593 EG:20 SV:503 GQ:240 ER:291 EE:372 SZ:268 ET:251 FK:500 FO:298 FJ:679 FI:358 FR:33 GF:594 PF:689 GA:241 GM:220 GE:995 DE:49 GH:233 GI:350 GR:30 GL:299 GD:1473 GP:590 GU:1671 GT:502 GG:44 GN:224 GW:245 GY:592 HT:509 HN:504 HK:852 HU:36 IS:354 IN:91 ID:62 IR:98 IQ:964 IE:353 IM:44 IT:39 JM:1876 JP:81 JE:44 JO:962 KZ:7 KE:254 KI:686 KP:850 KR:82 KW:965 KG:996 LA:856 LV:371 LB:961 LS:266 LR:231 LY:218 LI:423 LT:370 LU:352 MO:853 MG:261 MW:265 MY:60 MV:960 ML:223 MT:356 MH:692 MQ:596 MR:222 MU:230 YT:262 MX:52 FM:691 MD:373 MC:377 MN:976 ME:382 MS:1664 MA:212 MZ:258 MM:95 NA:264 NR:674 NP:977 NL:31 NC:687 NZ:64 NI:505 NE:227 NG:234 NU:683 NF:672 MK:389 MP:1670 NO:47 OM:968 PK:92 PS:970 PA:507 PG:675 PY:595 PE:51 PH:63 PN:64 PL:48 PT:351 PR:1787 QA:974 RE:262 RO:40 RU:7 RW:250 BL:590 SH:290 KN:1869 LC:1758 MF:590 PM:508 VC:1784 WS:685 SM:378 ST:239 SA:966 SN:221 RS:381 SC:248 SL:232 SG:65 SX:1721 SK:421 SI:386 SB:677 SO:252 ZA:27 SS:211 ES:34 LK:94 SD:249 SR:597 SJ:47 SE:46 CH:41 SY:963 TW:886 TJ:992 TZ:255 TH:66 TL:670 TG:228 TK:690 TO:676 TT:1868 TN:216 TR:90 TM:993 TC:1649 TV:688 UG:256 UA:380 AE:971 GB:44 US:1 UY:598 UZ:998 VU:678 VA:379 VE:58 VN:84 VG:1284 VI:1340 WF:681 EH:212 YE:967 ZM:260 ZW:263 AX:358 XK:383".split(" ").map(x=>x.split(":"));
function flagEmoji(iso){ return iso.replace(/./g,c=>String.fromCodePoint(127397+c.charCodeAt(0))); }
/* country pickers for the trial form: saved as the English country name */
function buildCountryLists(){
  const make=l=>{ try{ return new Intl.DisplayNames([l],{type:"region"}); }catch(_){ return null; } };
  const en=make("en"), local=make(lang==="ar"?"ar":"en");
  const list=COUNTRY_DIAL.map(([iso])=>({iso,value:(en&&en.of(iso))||iso,name:(local&&local.of(iso))||iso}))
    .sort((a,b)=>a.name.localeCompare(b.name,lang==="ar"?"ar":"en"));
  document.querySelectorAll("select[data-country-list]").forEach(sel=>{ const prev=sel.value;
    sel.innerHTML=`<option value="">${lang==="ar"?"اختر الدولة":"Choose a country"}</option>`+list.map(c=>`<option value="${esc(c.value)}" data-iso="${c.iso}">${flagEmoji(c.iso)} ${esc(c.name)}</option>`).join("");
    sel.value=prev; });
}
/* v324: a small flag picture beside a compact code picker (works without an emoji font) */
/* v325: the phone's own select list can only show plain text, so the free follow-up
   card gets its own list: flag picture + code + country name, Arab countries first,
   the rest alphabetical. The real <select> stays in the form (hidden) so the saved
   number keeps its country code. */
const CC_ARAB=["SA","EG","AE","KW","QA","BH","OM","JO","LB","SY","IQ","PS","YE","SD","LY","TN","DZ","MA","MR","SO","DJ","KM"];
function buildCompactPicker(sel,list){
  const box=sel.parentNode; if(!box) return;
  if(!document.getElementById("ccFlagCss")){ const st=document.createElement("style"); st.id="ccFlagCss";
    st.textContent=".free-follow-card .phone-row{display:flex;gap:8px;align-items:center}"
      +".free-follow-card .cc-wrap{position:relative;flex:0 0 auto}"
      +".free-follow-card .cc-btn{display:flex;align-items:center;gap:6px;min-height:44px;padding:0 9px;border:1.5px solid #C8902F;border-radius:10px;background:#F8F3E8;color:#241a1d;font-weight:700;font-size:15px;direction:ltr;cursor:pointer}"
      +".free-follow-card .cc-panel{position:absolute;top:calc(100% + 4px);left:0;z-index:300;width:min(310px,84vw);max-height:270px;overflow:auto;background:#FFFDF7;border:1.5px solid #C8902F;border-radius:12px;box-shadow:0 14px 30px rgba(0,0,0,.3);padding:6px}"
      +".free-follow-card .cc-row{display:flex;align-items:center;gap:8px;width:100%;padding:9px 10px;background:none;border:0;border-radius:8px;font:inherit;color:#241a1d;text-align:start;cursor:pointer}"
      +".free-follow-card .cc-row:active,.free-follow-card .cc-row:hover{background:#F3E7D2}"
      +".free-follow-card .cc-code{font-weight:700;direction:ltr;min-width:46px}"
      +".free-follow-card .cc-name{flex:1;font-size:14px;line-height:1.25}"
      +".free-follow-card .cc-btn,.free-follow-card .cc-btn *,.free-follow-card .cc-row,.free-follow-card .cc-row *{color:#241a1d!important}"
      +".free-follow-card .cc-btn{background:#F8F3E8!important}"
      +".free-follow-card .cc-flag{width:22px;height:16px;border-radius:3px;object-fit:cover;box-shadow:0 0 0 1px rgba(0,0,0,.12);flex:0 0 auto}"
      +".free-follow-card .phone-row input{flex:1;min-width:0}";
    document.head.appendChild(st); }
  sel.style.display="none";
  let wrap=box.querySelector(".cc-wrap");
  if(!wrap){ wrap=document.createElement("div"); wrap.className="cc-wrap"; box.insertBefore(wrap,sel); }
  wrap.innerHTML="";
  const btn=document.createElement("button"); btn.type="button"; btn.className="cc-btn"; btn.setAttribute("aria-label",lang==="ar"?"كود الدولة":"Country code");
  const img=document.createElement("img"); img.className="cc-flag"; img.alt=""; img.width=22; img.height=16;
  const lab=document.createElement("span"); lab.className="cc-lab";
  btn.appendChild(img); btn.appendChild(lab);
  const panel=document.createElement("div"); panel.className="cc-panel hidden";
  const order=[...list].sort((a,b)=>{ const ai=CC_ARAB.indexOf(a.iso), bi=CC_ARAB.indexOf(b.iso);
    if(ai>=0&&bi>=0) return ai-bi; if(ai>=0) return -1; if(bi>=0) return 1;
    return a.name.localeCompare(b.name,lang==="ar"?"ar":"en"); });
  order.forEach(c=>{ const row=document.createElement("button"); row.type="button"; row.className="cc-row"; row.dataset.iso=c.iso;
    row.innerHTML='<img class="cc-flag" src="https://flagcdn.com/w40/'+c.iso.toLowerCase()+'.png" alt="" width="22" height="16"><span class="cc-code">+'+c.dial+'</span><span class="cc-name">'+esc(c.name)+'</span>';
    row.onclick=(ev)=>{ ev.preventDefault(); ev.stopPropagation();
      sel.value=c.dial; sel.dataset.iso=c.iso; const o=[...sel.options].find(x=>x.dataset.iso===c.iso); if(o) sel.selectedIndex=o.index;
      sel.dispatchEvent(new Event("change",{bubbles:true})); panel.classList.add("hidden"); paint(); };
    panel.appendChild(row); });
  wrap.appendChild(btn); wrap.appendChild(panel);
  const paint=()=>{ const iso=sel.dataset.iso||(sel.selectedOptions[0]&&sel.selectedOptions[0].dataset.iso)||"";
    if(iso){ img.style.display=""; img.src="https://flagcdn.com/w40/"+iso.toLowerCase()+".png"; img.alt=iso.toUpperCase(); lab.textContent="+"+(sel.value||""); }
    else { img.style.display="none"; lab.textContent=lang==="ar"?"الكود":"Code"; } };
  btn.onclick=(ev)=>{ ev.preventDefault(); ev.stopPropagation(); panel.classList.toggle("hidden");
    if(!panel.classList.contains("hidden")){ const cur=panel.querySelector('.cc-row[data-iso="'+(sel.dataset.iso||"")+'"]'); if(cur) cur.scrollIntoView({block:"center"}); } };
  if(!window.__ccDocWired){ window.__ccDocWired=1;
    document.addEventListener("click",function(ev){ if(!ev.target.closest||!ev.target.closest(".cc-wrap")) document.querySelectorAll(".cc-panel").forEach(p=>p.classList.add("hidden")); }); }
  paint();
}
function attachCountryFlag(sel){
  if(!sel||!sel.parentNode) return;
  if(!document.getElementById("ccFlagCss")){ const st=document.createElement("style"); st.id="ccFlagCss";
    st.textContent=".free-follow-card .phone-row{display:flex;gap:8px;align-items:center}"
      +".free-follow-card .phone-row .country-code{flex:0 0 92px!important;min-width:92px;max-width:92px;padding:0 6px;font-weight:700;text-align:center}"
      +".free-follow-card .phone-row input{flex:1;min-width:0}";
    document.head.appendChild(st); }
  let img=sel.previousElementSibling;
  if(!img||img.tagName!=="IMG"||!img.classList.contains("cc-flag")){
    img=document.createElement("img"); img.className="cc-flag"; img.alt=""; img.width=22; img.height=16;
    img.style.cssText="width:22px;height:16px;border-radius:3px;object-fit:cover;flex:0 0 auto;align-self:center;box-shadow:0 0 0 1px rgba(0,0,0,.12)";
    sel.parentNode.insertBefore(img,sel);
  }
  const paint=()=>{ const iso=(sel.selectedOptions[0]&&sel.selectedOptions[0].dataset.iso)||"";
    if(!iso){ img.style.display="none"; img.removeAttribute("src"); return; }
    img.style.display=""; img.src="https://flagcdn.com/w40/"+iso.toLowerCase()+".png"; img.alt=iso.toUpperCase(); };
  paint(); if(!sel.dataset.flagWired){ sel.dataset.flagWired="1"; sel.addEventListener("change",paint); }
}
function buildCountryCodes(){
  buildCountryLists();
  const sels=document.querySelectorAll("[data-country-code]"); if(!sels.length) return;
  let names=null; try{ names=new Intl.DisplayNames([lang==="ar"?"ar":"en"],{type:"region"}); }catch(_){}
  const list=COUNTRY_DIAL.map(([iso,dial])=>({iso,dial,name:(names&&names.of(iso))||iso}))
    .sort((a,b)=>a.name.localeCompare(b.name,lang==="ar"?"ar":"en"));
    sels.forEach(sel=>{
    const prev=sel.dataset.iso||sel.selectedOptions[0]?.dataset.iso||"";
    /* v324: inside the free follow-up card the picker stays compact — a flag image and
       the code only, in the same row as the number, and a flag that renders on every
       device (image, not an emoji glyph). */
    const compact=!!(sel.closest&&sel.closest(".free-follow-card"));
    if(compact){
      sel.innerHTML=`<option value="" data-iso="">${lang==="ar"?"الكود":"Code"}</option>`+list.map(c=>`<option value="${c.dial}" data-iso="${c.iso}">+${c.dial}</option>`).join("");
      try{ buildCompactPicker(sel,list); }catch(_){}
    }else{
    sel.innerHTML=`<option value="" data-iso="">${lang==="ar"?"كود الدولة":"Code"}</option>`+list.map(c=>`<option value="${c.dial}" data-iso="${c.iso}">${flagEmoji(c.iso)} +${c.dial} ${esc(c.name)}</option>`).join("");
    }
    sel.required=!!sel.parentNode.querySelector("input")?.required;
    const opt=[...sel.options].find(o=>o.dataset.iso===prev)||sel.options[0];
    if(opt){ sel.selectedIndex=opt.index; sel.dataset.iso=opt.dataset.iso; }
    sel.setAttribute("aria-label",lang==="ar"?"اختر الدولة وكود الاتصال":"Choose country and dial code");
    sel.onchange=()=>{ sel.dataset.iso=sel.selectedOptions[0]?.dataset.iso||""; };
  });
}
/* choosing the country fills its dial code */
document.addEventListener("change",e=>{ const c=e.target; if(!c||c.name!=="residence_country") return;
  const iso=c.selectedOptions[0]?.dataset.iso, sel=c.form&&c.form.querySelector('[name="whatsapp_country"]'); if(!iso||!sel) return;
  const opt=[...sel.options].find(o=>o.dataset.iso===iso); if(opt){ sel.selectedIndex=opt.index; sel.dataset.iso=iso; } });
const latinDigits=v=>String(v||"").replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776);
/* WhatsApp fields take a number only: letters used to pass and reach the admin as "-" */
document.addEventListener("input",e=>{ const i=e.target; if(!i||!/^(parent_)?whatsapp$/.test(i.name||"")||i.closest("#siteSettingsForm")) return;
  const v=latinDigits(i.value).trim(), ok=!v||(/^[0-9+() .-]+$/.test(v)&&v.replace(/[^0-9]/g,"").length>=6);
  i.setCustomValidity(ok?"":(lang==="ar"?"أدخل رقم واتساب صحيحًا، أرقام فقط.":"Enter a valid WhatsApp number, digits only.")); });
function fullPhone(form,name){
  const input=form.querySelector(`[name="${name}"]`); const sel=form.querySelector(`[name="${name}_country"]`);
  const raw=latinDigits(input?.value).trim(); if(!raw) return "";
  const digits=raw.replace(/[^0-9]/g,""); if(!digits) return "";
  if(raw.startsWith("+")) return "+"+digits;
  if(digits.startsWith("00")) return "+"+digits.slice(2);
  const dial=sel?.value||""; const iso=sel?.selectedOptions[0]?.dataset.iso||"";
  if(dial&&digits.startsWith(dial)&&digits.length>dial.length+6) return "+"+digits;
  const local=iso==="IT"?digits:digits.replace(/^0+/,"");
  return dial?"+"+dial+local:"+"+local;
}

/* v115: every fixed string follows the chosen language (the public page only) */
function arText(){ return {"Rattil Quran Academy": "أكاديمية رتل القرآن", "Teaching the Qur'an to Arabs and Non-Arabs": "تعليم القرآن للعرب والعجم", "Rattil Quran Academy logo": "شعار أكاديمية رتل القرآن", "Rattil Quran Academy — Online Qur'an Classes for Arabs and Non-Arabs": "أكاديمية رتل القرآن — حصص قرآن أونلاين للعرب والعجم", "Country code": "كود الدولة", "e.g. Monday 6pm your time": "مثال: الاثنين ٦ مساءً بتوقيتك", "Coupon code": "كود الخصم", "Placement test": "اختبار تحديد المستوى", "Can you read Arabic letters?": "هل تستطيع قراءة الحروف العربية؟", "No, I am a complete beginner": "لا، أنا مبتدئ تمامًا", "Yes, slowly with spelling": "نعم، ببطء وبالتهجي", "Yes, I read the Qur'an and want Tajweed / memorization": "نعم، أقرأ القرآن وأريد التجويد أو الحفظ", "Show my level": "اعرف مستواك", "Do I need to know Arabic before the free trial?": "هل يلزم أن أعرف العربية قبل الحصة التجريبية؟", "No. We start from the basics if you are a beginner, or tailor your plan if you already read and want to improve pronunciation and Tajweed.": "لا. نبدأ من الأساسيات إن كنت مبتدئًا، أو نضع لك خطة مناسبة إن كنت تقرأ وتريد تحسين النطق والتجويد.", "How do I see class times in my local time zone?": "كيف أعرف مواعيد الحصص بتوقيت بلدي؟", "Your dashboard and reminder messages automatically show times in your local time zone.": "لوحة حسابك ورسائل التذكير تعرض المواعيد بتوقيت بلدك تلقائيًا.", "What if I am late or need to reschedule?": "ماذا لو تأخرت أو احتجت لتغيير الموعد؟", "Let us know in advance through your account or WhatsApp so we can help reschedule based on our class policy.": "أبلغنا مسبقًا من حسابك أو عبر WhatsApp لنساعدك في تغيير الموعد حسب سياسة الحصص.", "How do I join a class? Do I need software?": "كيف أدخل الحصة؟ وهل أحتاج إلى برنامج؟", "Log in 3 minutes early and click Join Class — your class meets on the method you chose in the form — Google Meet or Zoom only — and the class link is sent to your email.": "سجّل الدخول قبل الموعد بثلاث دقائق واضغط على دخول الحصة. تُعقد الحصة على الوسيلة التي اخترتها في النموذج (Google Meet أو Zoom فقط)، ويصلك رابطها على البريد الإلكتروني.", "What if my internet drops during class?": "ماذا لو انقطع الإنترنت أثناء الحصة؟", "Refresh the page or turn off your camera to save bandwidth, and contact us if the issue continues.": "حدّث الصفحة أو أغلق الكاميرا لتوفير الإنترنت، وتواصل معنا إن استمرت المشكلة.", "How do I submit recitation homework?": "كيف أرسل واجب التلاوة؟", "Record a short audio in the Recitation room section and send it to your teacher, then check your teacher's notes after the lesson.": "سجّل مقطعًا قصيرًا في غرفة التسميع وأرسله إلى معلمك، ثم راجع ملاحظات معلمك بعد الحصة.", "How do I check my renewal date?": "كيف أعرف موعد تجديد اشتراكي؟", "Your profile shows your next renewal date and plan status, and you receive reminders before it is due.": "يظهر في حسابك موعد التجديد القادم وحالة الباقة، وتصلك رسائل تذكير قبل موعده.", "Class attendance & make-up policy": "سياسة الحضور والحصص التعويضية", "The teacher waits 10 minutes after the scheduled start. If you join within 10 minutes, the class runs for the remaining time. If you are more than 10 minutes late or absent without at least 4 hours' advance notice, the session counts as used. With at least 4 hours' notice, a make-up session is scheduled. If the teacher is more than 10 minutes late or unavailable, you receive a full make-up class free. Technical issues on the platform or teacher side are made up.": "ينتظر المعلم ١٠ دقائق بعد موعد البدء. إذا دخلت خلالها تستمر الحصة في الوقت المتبقي. وإذا تأخرت أكثر من ١٠ دقائق أو غبت دون إبلاغ قبل ٤ ساعات على الأقل، تُحتسب الحصة. ومع الإبلاغ قبل ٤ ساعات على الأقل نحدد حصة تعويضية. وإذا تأخر المعلم أكثر من ١٠ دقائق أو تعذر حضوره، تحصل على حصة تعويضية كاملة مجانًا. ونعوّض أيضًا الأعطال الفنية من جهة المنصة أو المعلم.", "Baa (b)": "باء", "Taa (t)": "تاء", "Thaa (th)": "ثاء", "Correct! Baa — one dot below. Well done.": "صحيح! الباء تحتها نقطة واحدة. أحسنت.", "Try again — look at the dots under the letter.": "حاول مرة أخرى، انظر إلى النقط تحت الحرف.", "Recitation room": "غرفة التسميع", "Live class contact": "التواصل في الحصة المباشرة", "Classes meet on": "تُعقد الحصص على", "or": "أو", "only — whichever method the student chose in the trial / subscription form. The join button for that method appears in the student and teacher portals once the class link is added.": "فقط، حسب ما اختاره الطالب في نموذج التجربة أو الاشتراك. يظهر زر الدخول في حسابي الطالب والمعلم بعد إضافة رابط الحصة.", "Record your recitation": "سجّل تلاوتك", "Record a short recitation and send it to your teacher for correction between lessons.": "سجّل تلاوة قصيرة وأرسلها إلى معلمك ليصححها بين الحصص.", "● Start recording": "● ابدأ التسجيل", "■ Stop": "■ إيقاف", "Download recording": "تنزيل التسجيل", "Send the file to your teacher on WhatsApp.": "أرسل الملف إلى معلمك عبر واتساب.", "Quick phrases for teachers": "عبارات سريعة للمعلمين", "Tap to copy:": "اضغط للنسخ:", "Repeat the verse slowly.": "أعد الآية ببطء.", "Watch the kasrah (short i sound).": "انتبه للكسرة.", "Excellent, may Allah bless you.": "ممتاز، بارك الله فيك.", "Listen to the reciter and repeat.": "استمع إلى القارئ وكرر.", "Slow down a little and read clearly.": "تمهّل قليلًا واقرأ بوضوح.", "Copied: ": "تم النسخ: ", "Quick post-session evaluation (under 2 minutes)": "تقييم سريع بعد الحصة (أقل من دقيقتين)", "Student name": "اسم الطالب", "Session date": "تاريخ الحصة", "Session type": "نوع الحصة", "Foundation & Reading": "التأسيس والقراءة", "New Memorization": "حفظ جديد", "Revision": "مراجعة", "Recitation & Tajweed": "التلاوة والتجويد", "Overall": "التقييم العام", "Excellent — Strong mastery": "ممتاز — إتقان قوي", "Very Good — Minor focus needed": "جيد جدًا — يحتاج تركيزًا بسيطًا", "Fair — Needs more repetition": "مقبول — يحتاج تكرارًا أكثر", "Needs Extra Practice": "يحتاج تدريبًا إضافيًا", "Recited today (surah & verses)": "ما تُلي اليوم (السورة والآيات)", "New memorization homework": "واجب الحفظ الجديد", "Revision homework": "واجب المراجعة", "Focus points": "نقاط التركيز", "Letter Articulation (Makharij)": "مخارج الحروف", "Short & Long Vowels (Harakat & Madd)": "الحركات والمدود", "Tajweed Rules (Ghunnah / Madd / Izhar / Ikhfa / Idgham / Qalqalah)": "أحكام التجويد (الغنة / المد / الإظهار / الإخفاء / الإدغام / القلقلة)", "Stopping & Starting (Waqf & Ibtida)": "الوقف والابتداء", "Reading Pace — slower & clearer": "سرعة القراءة — أبطأ وأوضح", "Extra teacher note": "ملاحظة إضافية من المعلم", "Create evaluation message": "إنشاء رسالة التقييم", "Copy message": "نسخ الرسالة", "Copied ✓": "تم النسخ ✓", "Al-Mulk 1-5": "الملك ١-٥", "Al-Mulk 6-10": "الملك ٦-١٠", "Juz Amma / Al-Mulk": "جزء عم / الملك", "Juz Amma / Surah Al-Mulk / Level 1": "جزء عم / سورة الملك / المستوى الأول", "Certificate of completion": "شهادة إتمام", "Completed": "ما أتمه الطالب", "Create certificate": "إنشاء الشهادة", "Student": "الطالب", "Quran level": "مستوى في القرآن", "RATTIL QURAN ACADEMY": "أكاديمية رتل القرآن", "Certificate of Completion": "شهادة إتمام", "This is to certify that": "نشهد بأن", "has successfully completed": "قد أتم بنجاح", "May Allah bless your Quran journey": "بارك الله في رحلتك مع القرآن", "Print / save as PDF": "طباعة / حفظ PDF", "Policies": "السياسات", "Privacy Policy": "سياسة الخصوصية", "Terms & Conditions": "الشروط والأحكام", "Refund Policy": "سياسة الاسترداد", "We collect only the contact and learning information needed to run classes. Children's data is handled through parents/guardians. We do not sell personal data. Contact us on WhatsApp to access or delete your data.": "نجمع فقط بيانات التواصل والتعلّم اللازمة لإدارة الحصص. نتعامل مع بيانات الأطفال من خلال أولياء الأمور. لا نبيع البيانات الشخصية. تواصل معنا على WhatsApp للاطلاع على بياناتك أو حذفها.", "Classes are one-to-one online, 30 minutes unless stated otherwise. Attendance and make-up rules follow the policy in the FAQ. Communication with teachers stays through official academy channels.": "الحصص فردية عبر الإنترنت، مدتها ٣٠ دقيقة ما لم يُذكر غير ذلك. قواعد الحضور والتعويض حسب السياسة المذكورة في الأسئلة الشائعة. التواصل مع المعلمين يكون عبر قنوات الأكاديمية الرسمية.", "Unused paid classes may be refunded or credited by contacting the academy on WhatsApp; completed classes are non-refundable. Quarterly, half-yearly and yearly plans are available on request with the same monthly class structure.": "يمكن استرداد قيمة الحصص المدفوعة غير المستخدمة أو ترحيلها بالتواصل مع الأكاديمية على WhatsApp، أما الحصص المنتهية فلا تُسترد. وتتوفر عند الطلب باقات ربع سنوية ونصف سنوية وسنوية بنفس نظام الحصص الشهري.", "Recording is not supported in this browser. Please open this page in Chrome or Edge, or send a voice note to your teacher on WhatsApp.": "التسجيل غير مدعوم في هذا المتصفح. افتح الصفحة في Chrome أو Edge، أو أرسل رسالة صوتية إلى معلمك على WhatsApp.", "Allow microphone access when your browser asks…": "اسمح باستخدام الميكروفون عندما يطلب المتصفح…", "Recording ready — listen above, or download it and send it to your teacher.": "التسجيل جاهز. استمع إليه بالأعلى، أو نزّله وأرسله إلى معلمك.", "Recording… tap Stop when you finish.": "جارٍ التسجيل… اضغط إيقاف عند الانتهاء.", "Microphone permission was not given, so recording did not start. Allow the microphone in your browser settings and try again, or send a voice note to your teacher on WhatsApp.": "لم يُسمح باستخدام الميكروفون فلم يبدأ التسجيل. اسمح به من إعدادات المتصفح وحاول مرة أخرى، أو أرسل رسالة صوتية إلى معلمك على WhatsApp."}; }
function say(x){ return lang==="ar" ? (arText()[x]||x) : x; }
function localizeStatic(){
  const map=arText(), ar=lang==="ar", norm=s=>s.replace(/\s+/g," ").trim();
  document.title=say("Rattil Quran Academy — Online Qur'an Classes for Arabs and Non-Arabs");
  document.querySelectorAll("#publicView, footer, .topbar, header").forEach(root=>{
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); let n;
    while((n=w.nextNode())){ const el=n.parentElement; if(el.closest("[data-i18n],[data-country-code],script,style")) continue;
      if(n._en===undefined){ const key=norm(n.nodeValue); if(!map[key]) continue; n._en=n.nodeValue; if(el.tagName==="OPTION"&&!el.hasAttribute("value")) el.value=el.textContent; }
      const key=norm(n._en); n.nodeValue=ar?n._en.replace(n._en.trim(),()=>map[key]):n._en; }
    root.querySelectorAll("[placeholder],[alt],[aria-label]").forEach(el=>{ ["placeholder","alt","aria-label"].forEach(a=>{ const k="data-en-"+a; const en=el.getAttribute(k)||el.getAttribute(a); if(!en||!map[en]) return; el.setAttribute(k,en); el.setAttribute(a,ar?map[en]:en); }); });
  });
  document.querySelectorAll(".hero-card h2,.hero-card p").forEach(el=>{ el.lang=lang; el.dir=ar?"rtl":"ltr"; });
}
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang==="ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{ const k=el.dataset.i18n; if(t()[k]) el.textContent=t()[k]; });
  localStorage.setItem("turjuman-lang",lang); const lb=$("#langBtn"); if(lb){ lb.classList.remove("hidden"); lb.textContent = lang==="ar" ? "English" : "العربية"; }
  const cards=(id,list,cls="")=>{ $(id).innerHTML=list.map(([h,p])=>`<div class="card ${cls}"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join(""); };
  renderPlans(); cards("#whyGrid",t().why); cards("#courseGrid",t().courseList);
  const _ag=$("#ageGrid"); if(_ag) _ag.innerHTML=t().ageList.map(([n,p])=>`<div class="card"><div class="age-num">${esc(n)}</div><p>${esc(p)}</p></div>`).join("");
  $("#demoHint").textContent = DEMO ? t().demoHint : "";
  document.querySelectorAll("[data-send]").forEach(b=>{ const wa=b.dataset.send==="wa"; b.innerHTML=sendIc(b.dataset.send,lang==="ar"?"إرسال":"Send"); b.setAttribute("aria-label",wa?t().sendWhats:t().sendEmail); });
  localStorage.setItem("turjuman-lang",lang); buildCountryCodes(); translateHardcoded(); syncContactNotes(); localizeStatic(); if(typeof syncAdhkar==="function") syncAdhkar();
}
/* v323: a message already on screen follows the language switch instead of
   staying in the language it was written in. */
function refreshFreeNote(){ const n=document.getElementById("ffNote"); if(!n) return; const k=n.dataset.ffMsg; if(!k) return;
  const ar=lang==="ar";
  if(k==="ok") n.textContent=ar?"تم التسجيل ✓ سنتواصل معك على واتساب.":"Registered ✓ We will contact you on WhatsApp.";
  else if(k==="need") n.textContent=ar?"اكتب اسمك واختر كود الدولة ورقم واتساب":"Enter your name, choose your country code and WhatsApp number";
  else if(k==="err") n.textContent=(ar?"تعذّر التسجيل: ":"Could not register: ")+(n.dataset.ffErr||""); }
$("#langBtn").onclick=()=>{ lang = lang==="ar"?"en":"ar"; applyLang(); try{ refreshFreeNote(); }catch(_){} if(me) renderPortal(); if(document.getElementById("readerSurah")) loadSurahList(); };
const langSel=$("#langSelect"); if(langSel){ langSel.value=lang; langSel.onchange=()=>{ lang=langSel.value; applyLang(); try{ refreshFreeNote(); }catch(_){} if(me) renderPortal(); if(document.getElementById("readerSurah")) loadSurahList(); }; }

/* ---------- demo data ---------- */
const DEMO_KEY="turjuman-demo-v1";
function demoSeed(){
  const curr=[["Arabic letters 1","completed"],["Arabic letters 2","completed"],["Short vowels","in_progress"],["Long vowels","pending"],["Sukoon & shadda","pending"]];
  return {
    users:[
      {id:"u-admin",username:"admin",password:"demo1234",role:"admin",full_name:"Mahmoud Elmasry",active:true},
      {id:"u-teacher",username:"teacher",password:"demo1234",role:"teacher",full_name:"Teacher Ahmad",active:true},
      {id:"u-student",username:"student",password:"demo1234",role:"student",full_name:"Yusuf Ali",active:true},
      {id:"u-parent",username:"parent",password:"demo1234",role:"parent",full_name:"Ali (father)",active:true}],
    students:[{id:"s1",profile_id:"u-student",full_name:"Yusuf Ali",age:8,age_group:"7-9",country:"United Kingdom",course:"Noorani Qaida",teacher_id:"u-teacher",parent_id:"u-parent",start_date:"2026-12-01",status:"active"}],
    curriculum:curr.map(([title,status],i)=>({id:"c"+i,student_id:"s1",title,status,sort:i})),
    exams:[{id:"e1",student_id:"s1",title:"Letters test",score:"18/20",exam_date:"2026-12-10"}],
    revision:[{id:"r1",student_id:"s1",title:"Revise Al-Fatiha",status:"pending"}],
    attendance:[{id:"a1",student_id:"s1",session_date:"2026-12-12",present:true,note:"Great focus"}],
    notes:[{id:"n1",student_id:"s1",note:"Homework: practice letters page 12",created_at:"2026-12-12"}],
    trials:[],
    videos:[], materials:[], board:{student_id:"s1",strokes:[]},
    homework:[{id:"h1",student_id:"s1",title:"Practice letters page 12",details:"Read aloud 3 times",due_date:new Date(Date.now()+2*86400000).toISOString().slice(0,10),status:"pending",created_at:new Date().toISOString()}],
    reports:[],
    lessons:[{id:"l1",student_id:"s1",teacher_id:"u-teacher",title:"Qur'an lesson",starts_at:new Date(Date.now()+86400000).toISOString(),duration_minutes:45,meet_url:null,status:"scheduled",created_at:new Date().toISOString()}]
  };
}
const demoDb=()=>{ try{return JSON.parse(localStorage.getItem(DEMO_KEY))||demoSeed()}catch{return demoSeed()} };
const demoSave=d=>VIEW_AS?null:localStorage.setItem(DEMO_KEY,JSON.stringify(d));

/* ---------- data layer ---------- */
async function login(username,password){
  if(DEMO){
    const d=demoDb(); const u=d.users.find(x=>x.username===username.trim().toLowerCase()&&x.password===password&&x.active);
    if(!u) throw new Error(t().badLogin);
    me={id:u.id,username:u.username,role:u.role,full_name:u.full_name};
    sessionStorage.setItem("turjuman-demo-user",u.id); demoSave(d); return;
  }
  /* v84: the login hint promises "username or email", but the auth
     email is username@turjuman.local — a teacher typing his real
     email was rejected even with the right password. Try, in order:
     the address as typed, then the username derived from the email
     prefix exactly as account creation derives it, then the typed
     username on the internal domain. */
  const raw=String(username||"").trim().toLowerCase().replace(/\s+/g,"");
  const derived=(raw.split("@")[0]||"").replace(/[^a-z0-9._-]/g,"").replace(/^[._-]+|[._-]+$/g,"").slice(0,20);
  const candidates=[...new Set([
    raw.includes("@")?raw:null,
    derived?`${derived}@${CFG.USERNAME_DOMAIN}`:null,
    raw&&!raw.includes("@")?`${raw}@${CFG.USERNAME_DOMAIN}`:null,
    /* the academy email signs in to the admin account (still needs the admin password) */
    raw===String(CFG.EMAIL||"").toLowerCase()?`admin@${CFG.USERNAME_DOMAIN}`:null,
  ].filter(Boolean))];
  let data=null,error=null;
  for(const email of candidates){
    const r=await sb.auth.signInWithPassword({email,password:String(password||"").trim()});
    if(!r.error&&r.data?.user){ data=r.data; error=null; break; }
    error=r.error;
  }
  if(!data) throw new Error(t().badLogin);
  const profile=await fetchProfile(data.user.id);
  if(!profile||!profile.active){ await sb.auth.signOut(); throw new Error(t().badLogin); }
  me=profile; cacheProfile(profile);
}
async function logout(){ stopKeepAlive(); if(!DEMO) await sb.auth.signOut(); sessionStorage.removeItem("turjuman-demo-user"); localStorage.removeItem("turjuman-profile"); me=null; adminNavKey=null; teacherSection=null; homeShownFor=null; stayPublic=false; sessionStorage.removeItem("turjuman-view"); dropPhotoCache(); showPublic(); }
/* Profile fetch with retries: a single transient failure (network/RLS
   timing right after reload) must not look like a forced logout. */
async function fetchProfile(userId){
  for(let attempt=0;attempt<3;attempt++){
    try{ /* Bound each attempt so a hung request cannot hang session restore. */
      const {data,error}=await Promise.race([
        sb.from("profiles").select("*").eq("id",userId).maybeSingle(),
        new Promise((_,rej)=>setTimeout(()=>rej(new Error("profile timeout")),4000))]);
      if(!error&&data) return data;
      if(!error&&!data) return null;
    }catch(_){}
    await new Promise(r=>setTimeout(r,600*(attempt+1)));
  }
  return null;
}
function cacheProfile(p){ try{localStorage.setItem("turjuman-profile",JSON.stringify({id:p.id,username:p.username,role:p.role,full_name:p.full_name,active:p.active}));}catch(_){} }
function cachedProfile(userId){ try{const p=JSON.parse(localStorage.getItem("turjuman-profile")||"null");
  return p&&p.id===userId&&p.active?p:null;}catch(_){return null;} }
let adoptingSession=false;
/* Returns true only when this call signed the portal in, so callers do not
   re-render a portal another path already opened. Concurrent calls wait for
   the in-flight adoption instead of fetching the profile twice. */
async function adoptSession(session){
  if(!session||me) return false;
  if(adoptingSession){ while(adoptingSession) await new Promise(r=>setTimeout(r,100)); return false; }
  adoptingSession=true;
  try{
    const fetched=await fetchProfile(session.user.id);
    const cached=fetched?null:cachedProfile(session.user.id);
    const p=fetched||cached;
    if(p&&p.active&&!me){ me=p; cacheProfile(p); startKeepAlive(); return true; }
    return false;
  }finally{ adoptingSession=false; }
}
async function restoreSession(){
  if(DEMO){ const id=sessionStorage.getItem("turjuman-demo-user"); if(id){ const u=demoDb().users.find(x=>x.id===id); if(u) me={id:u.id,username:u.username,role:u.role,full_name:u.full_name}; } return; }
  /* Listen for the session Supabase restores asynchronously (INITIAL_SESSION)
     and for later sign-in/token refresh, instead of relying on one
     getSession() call at page load. Never call refreshSession() here:
     with no/racing stored session it can clear a valid stored session. */
  /* Never call Supabase from inside this callback: supabase-js invokes it
     while holding the auth lock, so a query here (fetchProfile) waits on
     that lock and deadlocks session restore — the page then looks signed
     out after every reload. Defer adoption to a fresh task, outside the lock. */
  sb.auth.onAuthStateChange((event,session)=>{
    if(event==="SIGNED_OUT"){ me=null; localStorage.removeItem("turjuman-profile"); dropPhotoCache(); return; }
    if(session&&!me&&!VIEW_AS) setTimeout(async()=>{
      if(!me&&await adoptSession(session)) resumeView();
    },0);
  });
  try{ /* Bound the wait so restore cannot hang the page; a session that
          arrives later still opens the portal via the listener above. */
    let timedOut=false;
    const {data,error}=await Promise.race([sb.auth.getSession(),
      new Promise(r=>setTimeout(()=>{timedOut=true;r({data:{session:null}});},4000))]);
    await adoptSession(data.session);
  }catch(_){}
}
let SITE_SETTINGS={};
/* Contact methods: Google Meet and Zoom ONLY (Abu Aisha, 2026-12-28).
   The student chooses one in the trial/subscription form; teacher and
   student each see only that method's button. Legacy Talky/Jitsi links in
   old lessons stay historical and never render as a contact button. */
function methodOf(v){ v=String(v||"").toLowerCase(); return v==="zoom"?"zoom":(v==="meet"||v==="google_meet"||v==="google meet")?"meet":""; }
function urlMethod(url){ return /zoom\.us/i.test(url||"")?"zoom":/meet\.google\.com/i.test(url||"")?"meet":""; }
function methodName(m){ return m==="zoom"?"Zoom":m==="meet"?"Google Meet":""; }
function lessonMethod(s,l){ return methodOf(l&&l.contact_method)||methodOf(s&&s.contact_method)||urlMethod(l&&l.meet_url); }
function joinLabel(url){ const m=urlMethod(url); return m==="zoom"?t().joinZoom:m==="meet"?t().joinMeet:t().joinLesson; }
function waitingLinkHtml(s,l){ const m=lessonMethod(s,l);
  return `<span class="muted">${m?(lang==="ar"?`بانتظار رابط الحصة على البريد الإلكتروني (${methodName(m)})`:`Waiting for the class link by email (${methodName(m)})`):(lang==="ar"?"لم يختر الطالب وسيلة التواصل بعد":"Student has not chosen a contact method yet")}</span>`; }
function joinBtnHtml(s,l,cls){ const m=lessonMethod(s,l);
  if(l&&l.meet_url&&urlMethod(l.meet_url)&&(!m||urlMethod(l.meet_url)===m))
    return `<a class="btn gold ${cls||""}" href="${esc(l.meet_url)}" target="_blank" rel="noopener">${joinLabel(l.meet_url)}</a>`;
  return waitingLinkHtml(s,l); }
/* the subscribed student's join button: grey until the teacher saves the class link, then green */
/* v193: every screen that has an explainer video carries a small play
   button next to it. Tapping it opens that video right there, in place;
   tapping again closes it. Videos are hosted with the site in
   assets/videos. Each button is placed only on the screen it explains,
   so the teacher sees the teacher's videos and a student the student's. */
const TUTORIALS={
 "video-1-trial":"trial", "video-4-subscribe":"subscribe", "video-5-schedule":"schedule", "video-6-join":"join",
 "video-3-teacher":"start", "video-2-accept":"accept", "video-7-pay":"pay"};
/* admin videos are Arabic for everyone; student and teacher videos follow the
   language the visitor chose (Arabic site -> Arabic video, English site -> English video) */
const TUT_AR_ONLY=["video-2-accept","video-7-pay"];
const TARLANG=id=>TUT_AR_ONLY.includes(id)?"ar":(lang==="ar"?"ar":"en");
/* v308: explainer videos live ONLY in Site settings. Each topic is numbered and
   carries its Arabic and English versions one under the other, each with a share
   button. Every in-context Watch/للشرح button is gone; the files stay hosted. */
const TUT_META=[
 ["video-1-trial","حجز حصة تجريبية","Booking a free trial class",["ar","en"]],
 ["video-4-subscribe","الاشتراك في الباقات","Subscribing to a plan",["ar","en"]],
 ["video-5-schedule","جدولة الحصص","Scheduling a class",["ar","en"]],
 ["video-6-join","الدخول إلى الحصة","Joining a class",["ar","en"]],
 ["video-3-teacher","بداية الحصة للمعلّم","Starting a class (teacher)",["ar","en"]],
 ["video-2-accept","قبول الطلاب","Accepting students",["ar"]],
 ["video-7-pay","الحساب المالي","Teacher pay",["ar"]]];
const AR_NUM=["١","٢","٣","٤","٥","٦","٧","٨","٩","١٠","١١","١٢"];
const tutFile=(id,l)=>"assets/"+id+"-"+l+(TUT_VER[id]?"-"+TUT_VER[id]:"")+".mp4";
function videosHubHtml(){ const ar=lang==="ar";
  const rows=TUT_META.map(([id,arT,enT,langs],i)=>{
    const num=ar?AR_NUM[i]:String(i+1);
    const lines=langs.map(l=>`<div style="display:flex;align-items:center;gap:10px;padding:7px 0">
      <span class="muted" style="flex:1;font-size:.9rem">${l==="ar"?(ar?"النسخة العربية":"Arabic version"):(ar?"النسخة الإنجليزية":"English version")}</span>
      <button type="button" class="btn small outline" data-share-tut="${esc(id)}" data-share-lang="${esc(l)}">${ar?"مشاركة":"Share"}</button></div>`).join("");
    return `<div style="padding:12px 0;border-bottom:1px solid var(--line)">
      <strong style="display:block;margin-bottom:2px">${num}. ${esc(ar?arT:enT)}</strong>${lines}</div>`;}).join("");
  return `<div class="card" style="margin-top:16px"><h3>🎬 ${ar?"فيديوهات الشرح":"Explainer videos"}</h3>
   <p class="muted">${ar?"كل فيديو يشرح خطوة واحدة. زر «مشاركة» يرسل الفيديو لمن لم يفهم الخطوة.":"Each video explains one step. Share sends it to whoever needs it."}</p>${rows}</div>`; }
function libAdminPage(){ const host=document.getElementById("libAdminHost"); if(!host) return;
  host.innerHTML=libAdminHtml();
  const wire=()=>{
    host.querySelectorAll("[data-lib-edit]").forEach(b=>b.onclick=()=>{
      const r=LIB_EXTRA.find(x=>String(x.id)===String(b.dataset.libEdit)); if(!r) return; LIB_EDIT=r.id;
      const set=(id,v)=>{ const el=document.getElementById(id); if(el) el.value=v||""; };
      set("libSection",r.section); set("libTitle",r.title); set("libDesc",r.description); set("libUrl",r.url);
      const t=document.getElementById("libTitle"); if(t) t.scrollIntoView({behavior:"smooth",block:"center"}); });
    host.querySelectorAll("[data-lib-del]").forEach(b=>b.onclick=async()=>{
      if(!confirm(lang==="ar"?"حذف هذا الكتاب من المكتبة؟":"Delete this book from the library?")) return;
      try{ await sb.from("library_books").delete().eq("id",b.dataset.libDel); await loadLibraryBooks(); libAdminPage(); }
      catch(e){ alert(e.message||e); } });
    const lcancel=document.getElementById("libCancel");
    if(lcancel) lcancel.onclick=()=>{ LIB_EDIT=null; ["libSection","libTitle","libDesc","libUrl"].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=""; });
      const n=document.getElementById("libNote"); if(n) n.textContent=""; };
    const lsave=document.getElementById("libSave");
    if(lsave) lsave.onclick=async()=>{
      const g=id=>{ const el=document.getElementById(id); return el?el.value.trim():""; };
      const sec=g("libSection"), ti=g("libTitle"), de=g("libDesc"), u=g("libUrl");
      const note=document.getElementById("libNote");
      if(!ti||!u){ if(note) note.textContent=lang==="ar"?"اسم الكتاب والرابط مطلوبان.":"Book name and link are required."; return; }
      lsave.disabled=true;
      try{
        const row={section:sec||null,title:ti,description:de||null,url:u};
        if(LIB_EDIT){ const {error}=await sb.from("library_books").update(row).eq("id",LIB_EDIT); if(error) throw error; }
        else { const {error}=await sb.from("library_books").insert(row); if(error) throw error; }
        LIB_EDIT=null; await loadLibraryBooks(); libAdminPage();
      }catch(e){ if(note) note.textContent=e.message||String(e); lsave.disabled=false; } };
  };
  if(!LIB_LOADED){ LIB_LOADED=true; loadLibraryBooks().then(()=>{ host.innerHTML=libAdminHtml(); wire(); }).catch(()=>wire()); }
  else wire();
}
async function shareTut(id,lg){ const l=lg||TARLANG(id); const url=new URL(tutFile(id,l),location.href).href;
  const meta=TUT_META.find(x=>x[0]===id); const title=meta?(lang==="ar"?meta[1]:meta[2]):"Rattil";
  try{ if(navigator.share){ await navigator.share({title:title,text:title,url:url}); return; } }catch(e){ if(e&&e.name==="AbortError") return; }
  try{ await navigator.clipboard.writeText(url); alert(lang==="ar"?"تم نسخ رابط الفيديو":"Video link copied"); }
  catch(e){ prompt(lang==="ar"?"انسخ رابط الفيديو":"Copy the video link", url); } }
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-share-tut]"); if(b){ e.preventDefault(); shareTut(b.dataset.shareTut,b.dataset.shareLang); } });

/* v241: two tutorials were re-cut with the new narration, so they carry their own name */
/* v243: both languages now carry the re-cut recordings with their own narration */
const TUT_VER={"video-3-teacher":"v241","video-6-join":"v241"};
const tutSrc=id=>{ const l=TARLANG(id); return `assets/${id}-${l}${TUT_VER[id]?"-"+TUT_VER[id]:""}.mp4`; };
function tutBtn(id){ return ""; /* v308: videos moved to Site settings */
  return `<div class="tut-wrap"><button type="button" class="tut-btn" data-tut="${esc(id)}" aria-label="${esc(lang==="ar"?"شاهد الشرح":"Watch the tutorial")}"><span class="tut-tri"><svg viewBox="0 0 24 24" width="15" height="15" fill="#fff" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg></span><span class="tut-lbl">${lang==="ar"?"للشرح":"Watch"}</span></button></div>`; }
document.addEventListener("click",e=>{ const b=e.target.closest(".tut-btn"); if(!b) return;
  const wrap=b.closest(".tut-wrap"), next=wrap&&wrap.nextElementSibling;
  if(next&&next.classList.contains("tut-box")){ next.remove(); b.classList.remove("on"); return; }
  document.querySelectorAll(".tut-box").forEach(x=>x.remove()); document.querySelectorAll(".tut-btn.on").forEach(x=>x.classList.remove("on"));
  if(!wrap) return;
  const box=document.createElement("div"); box.className="tut-box";
  box.innerHTML=`<video src="${tutSrc(b.dataset.tut)}" controls autoplay playsinline preload="metadata"></video>`;
  wrap.after(box); b.classList.add("on"); const v=box.querySelector("video");
  /* v194: when the clip finishes the player closes itself and the button goes back to its normal state */
  v.addEventListener("ended",()=>{ box.remove(); b.classList.remove("on"); });
  v.play().catch(()=>{}); });
/* the public trial and subscribe sections carry the same button; it is added
   here so the page itself does not need to change, and the label follows the
   visitor's language (both words are in the markup, CSS shows one). */
function tutBtnPublic(id){ return ""; /* v308: videos moved to Site settings */
  return `<div class="tut-wrap" data-for="${esc(id)}"><button type="button" class="tut-btn" data-tut="${esc(id)}" aria-label="شاهد الشرح · Watch the tutorial"><span class="tut-tri"><svg viewBox="0 0 24 24" width="15" height="15" fill="#fff" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg></span><span class="tut-lbl"><span class="tut-ar">للشرح</span><span class="tut-en">Watch</span></span></button></div>`; }
function injectPublicTuts(){ [["#trial h2","video-1-trial"],["#subscribe h2","video-4-subscribe"]].forEach(([sel,id])=>{
    const h=document.querySelector(sel); if(!h||!h.parentElement) return;
    const old=h.parentElement.querySelector(`.tut-wrap[data-for="${id}"]`); if(old) old.remove();
    const box=document.createElement("div"); box.innerHTML=tutBtnPublic(id);
    if(box.firstElementChild) h.insertAdjacentElement("afterend",box.firstElementChild); }); }
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",()=>setTimeout(injectPublicTuts,400));
else setTimeout(injectPublicTuts,400);
function learnerJoinHtml(s,d){ const ar=lang==="ar";
  const l=(d.lessons||[]).find(l=>{ const u=urlMethod(l.meet_url), m=lessonMethod(s,l); return l.status==="live"&&isLiveNow(l)&&u&&(!m||u===m); });
  const done=!l&&(d.lessons||[]).some(x=>x.status==="ended"&&x.ended_at&&Date.now()-new Date(x.ended_at).getTime()<3600000);
  const tip=tutBtn("video-6-join");
  if(done) return `<div class="join-wrap"><button type="button" class="join-big done" disabled>${ar?"انتهت الحصة":"Lesson ended"}</button></div>${tip}`;
  return (l?`<div class="join-wrap"><a class="join-big on" href="${esc(l.meet_url)}" target="_blank" rel="noopener">▶\uFE0E ${ar?"دخول الحصة الآن":"Join the lesson now"}</a></div>`
    :`<div class="join-wrap"><button type="button" class="join-big" disabled>${t().joinLesson}</button><p class="muted">${ar?"يتفعّل الزر عندما يرسل المعلم رابط الحصة.":"The button turns on when your teacher sends the class link."}</p></div>`)+tip; }
/* the student's page looks for a new link every few seconds, and at once when the phone returns to it */
const linkSig=rows=>JSON.stringify((rows||[]).map(l=>[l.id,l.status,l.meet_url||""]).sort());
function watchLessonLink(s,d,redraw){ clearInterval(window._joinPoll); let seen=linkSig(d.lessons), busy=false;
  const check=window._joinCheck=async()=>{ if(busy||document.hidden||!me||selectedStudent!==s.id||$("#appView").classList.contains("hidden")) return; busy=true;
    try{ let rows=null;
      if(DEMO) rows=(demoDb().lessons||[]).filter(l=>l.student_id===s.id);
      else{ const {data}=await sb.from("lessons").select("id,status,meet_url").eq("student_id",s.id); rows=data; }
      if(rows&&linkSig(rows)!==seen){ seen=linkSig(rows); redraw(); } }catch(_){} busy=false; };
  window._joinPoll=setInterval(check,5000); }
document.addEventListener("visibilitychange",()=>{ if(!document.hidden&&window._joinCheck) window._joinCheck(); });
function normalizeMeetUrl(url){ url=String(url||"").trim();
  if(/^[a-z]{3}-[a-z]{4}-[a-z]{3}$/i.test(url)) return "https://meet.google.com/"+url.toLowerCase();
  if(url&&!/^https?:\/\//i.test(url)) url="https://"+url; return url; }
function validMethodUrl(url,m){ url=normalizeMeetUrl(url);
  return m==="zoom"?/^https:\/\/([a-z0-9-]+\.)?zoom\.us\/(j|my|s|w)\/[^\s]+/i.test(url)
    :m==="meet"?/^https:\/\/meet\.google\.com\/[a-z0-9-]+(\?[^\s]*)?$/i.test(url):false; }
function studentLinkMsg(s,l,url){ const m=lessonMethod(s,l)||urlMethod(url); const when=l&&l.starts_at?msgWhen(l.starts_at,tzOf(s.profile_id),null):"";
  return lang==="ar"
    ?{subject:`رابط حصتك في أكاديمية رتل القرآن — ${methodName(m)}`,
      text:`السلام عليكم ${s.full_name||""}، رابط حصتك جاهز ✅\n\n${msgBlock("أكاديمية رتل القرآن",[["الموعد",when],["الرابط",url]])}`}
    :{subject:`Your Rattil Quran Academy class link — ${methodName(m)}`,
      text:`Assalamu alaikum ${s.full_name||""}, your class link is ready ✅\n\n${msgBlock("Rattil Quran Academy",[["Time",when],["Link",url]])}`}; }
/* "Send the link to the student" — TWO buttons, teacher chooses
   (Abu Aisha, 2026-12-28): email (mailto to the student's registered
   contact_email only) or WhatsApp (wa.me to the student's registered
   contact_phone only), never automatic and never the academy's/admin's
   own data. Both stay disabled with a VISIBLE note until a valid link
   for the student's chosen method is pasted and saved; a missing
   email/number disables only its own button, with its own note. */
function studentWaDigits(s){ let d=String(s.contact_phone||"").replace(/[^0-9]/g,"");
  if(d.startsWith("00")) d=d.slice(2);
  if(d.startsWith("0")){ const c=String(s.country||"");
    if(/saudi|السعودية/i.test(c)) d="966"+d.slice(1);
    else if(/egypt|مصر/i.test(c)) d="20"+d.slice(1);
    else return ""; }
  return d.length>=8&&d.length<=15?d:""; }
/* Student details as a designed table in the teacher's card
   (Abu Aisha, 2026-12-28: «تفاصيل الطالب مش ظاهره للمعلم ليه في
   جدول؟»). Same academy-identity table as the send-to-teacher card.
   Values come automatically from the registered student/lesson data;
   a missing value says «غير مسجل» explicitly. The student's password
   is never shown. */
function studentDetailsTableHtml(s,l){ const ar=lang==="ar";
  const missing=ar?"غير مسجل":"Not registered";
  const val=v=>{ v=String(v??"").trim(); return v?esc(v):`<span class="muted">${missing}</span>`; };
  const ltr=v=>{ v=String(v??"").trim(); return v?`<span dir="ltr">${esc(v)}</span>`:`<span class="muted">${missing}</span>`; };
  const m=lessonMethod(s,l);
  const age=s.age??s.age_group;
  const topic=s.course||s.plan||(l&&l.title&&l.title!==t().lessonDefault?l.title:"");
  const notes=String(s.notes||s.note||"").trim();
  const rows=[
    [ar?"الاسم":"Name",val(s.full_name)],
    [ar?"العمر":"Age",val(age!=null&&age!==""?String(age):"")],
    [ar?"البريد الإلكتروني":"Email",ltr(s.contact_email)],
    [ar?"واتساب":"WhatsApp",ltr(s.contact_phone)],
    [ar?"موضوع / باقة الحصة":"Class topic / plan",val(topic)],
    [ar?"موعد الحصة":"Class time",l&&l.starts_at?dual(l.starts_at,s):`<span class="muted">${missing}</span>`],
    [ar?"وسيلة التواصل":"Contact method",val(methodName(m))],
    ...(notes?[[ar?"ملاحظات":"Notes",esc(notes)]]:[]),
  ];
  return `<div class="teacher-data-wrap"><table class="teacher-data-table"><tbody>${rows.map(([k,v])=>`<tr><th scope="row">${esc(k)}</th><td>${v}</td></tr>`).join("")}</tbody></table></div>`; }
function sendLinkBtnsHtml(s,l,cls){ const m=lessonMethod(s,l);
  const url=l&&validMethodUrl(l.meet_url,m)?normalizeMeetUrl(l.meet_url):"";
  const email=String(s.contact_email||"").trim();
  const rawPhone=String(s.contact_phone||"").trim();
  const phone=studentWaDigits(s);
  /* v80 (Abu Aisha): the student's registered email/WhatsApp show
     automatically in the teacher's card — no manual entry — and the
     send buttons enable themselves once the class link is saved. */
  const contacts=`<span class="muted" style="display:block;margin-top:4px">${email?`📧 <span dir="ltr">${esc(email)}</span>`:(lang==="ar"?"📧 لا يوجد بريد مسجل للطالب":"📧 No student email registered")} · ${rawPhone?`💬 <span dir="ltr">${esc(rawPhone)}</span>`:(lang==="ar"?"💬 لا واتساب مسجل للطالب":"💬 No student WhatsApp registered")}</span>`;
  if(!url) return `<button type="button" class="send-ic ${cls||""}" aria-label="${t().sendToStudentEmail}"  disabled title="${esc(t().pasteFirst)}">${sendIc("mail",capOf("student"))}</button><button type="button" class="send-ic ${cls||""}" aria-label="${t().sendToStudentWhatsapp}"  disabled title="${esc(t().pasteFirst)}">${sendIc("wa",capOf("student"))}</button> <span class="muted">${lang==="ar"?"الصق رابط الحصة واحفظه أولًا، وسيُفعَّل الإرسال تلقائيًا إلى بيانات الطالب":"Paste and save the class link first — sending then enables automatically to the student's data"}</span>${contacts}`;
  const msg=studentLinkMsg(s,l,url);
  const emailBtn=email
    ?`<a class="send-ic ${cls||""}" aria-label="${t().sendToStudentEmail}"  href="mailto:${esc(email)}?subject=${encodeURIComponent(msg.subject)}&body=${encMsg(msg.text)}">${sendIc("mail",capOf("student"))}</a>`
    :`<button type="button" class="send-ic ${cls||""}" aria-label="${t().sendToStudentEmail}"  disabled title="${esc(t().noStudentEmail)}">${sendIc("mail",capOf("student"))}</button>`;
  const waBtn=phone
    ?`<a class="send-ic ${cls||""}" aria-label="${t().sendToStudentWhatsapp}"  target="_blank" rel="noopener" href="https://wa.me/${phone}?text=${encMsg(msg.text)}">${sendIc("wa",capOf("student"))}</a>`
    :`<button type="button" class="send-ic ${cls||""}" aria-label="${t().sendToStudentWhatsapp}"  disabled title="${esc(t().noStudentWhatsapp)}">${sendIc("wa",capOf("student"))}</button>`;
  const copyBtn=`<button type="button" class="btn outline ${cls||""}" data-copy-link-msg="${encodeURIComponent(msg.text)}">${lang==="ar"?"نسخ نص الرسالة":"Copy message text"}</button>`;
  const notes=[email?"":t().noStudentEmail,phone?"":(rawPhone?(lang==="ar"?"رقم الواتساب المسجل ناقص كود الدولة":"Registered WhatsApp is missing its country code"):t().noStudentWhatsapp)].filter(Boolean);
  return emailBtn+waBtn+copyBtn+(notes.length?` <span class="muted">${notes.map(esc).join(" · ")}</span>`:"")+contacts; }
/* Get-link button ONLY (no send button glued to it — the single send
   pair lives in the paste form below, so rows never duplicate).
   Attribute is data-get-class-link, NOT data-start-lesson: that name is
   the student-card "start lesson" button (value = student id) wired
   globally in wireStudentCards, and sharing it let that wiring
   overwrite this button's handler with the lesson id as a student id
   ("مش شغاله"). */
/* v240: the two platforms as two buttons with their own logos, the student's
   choice highlighted — his original design for starting the class */
const PLAT_IC={
  meet:'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="2.5" y="6" width="13" height="12" rx="2" fill="#00832D"/><path d="M15.5 10.6l6-3.3v9.4l-6-3.3z" fill="#0066DA"/><path d="M2.5 8.2h13v2.2h-13z" fill="#00AC47"/><path d="M2.5 13.6h13v2.2h-13z" fill="#EA4335" opacity=".85"/></svg>',
  zoom:'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6" fill="#2D8CFF"/><rect x="6.5" y="8.5" width="7.5" height="7" rx="1.4" fill="#fff"/><path d="M15.2 11.2l2.8-1.7v5l-2.8-1.7z" fill="#fff"/></svg>'};
function platBtn(p,chosen){
  const ar=lang==="ar", on=p===chosen;
  return `<button type="button" class="btn plat-btn${on?" gold":" outline"}" data-tc="create" data-platform="${p}" aria-pressed="${on}"
    style="flex:1 1 0;min-width:0;display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:10px 8px;font-weight:800;white-space:nowrap;${on?"":"background:#fff"}"
    title="${ar?"الوسيلة التي اختارها الطالب":"the student's chosen method"}">
    <span style="display:inline-flex">${PLAT_IC[p]}</span><span>${p==="zoom"?"Zoom":"Google Meet"}</span>
    <em style="font-style:normal;font-size:14px;display:${on?"inline":"none"}">✓</em></button>`;
}
function startBtnHtml(s,l,cls){ const m=lessonMethod(s,l);
  if(!m) return `<span class="muted">${lang==="ar"?"وسيلة التواصل غير مختارة بعد — حدّدها من اختيار الطالب:":"Contact method not chosen yet — set it from the student's choice:"}</span><select data-method-select style="width:auto"><option value="meet">Google Meet</option><option value="zoom">Zoom</option></select><button type="button" class="btn small outline" data-save-method="${esc(s.id)}">${lang==="ar"?"حفظ الوسيلة":"Save method"}</button>`;
  const existing=l&&validMethodUrl(l.meet_url,m)?normalizeMeetUrl(l.meet_url):"";
  return `<button type="button" class="btn gold ${cls||""}" data-get-class-link="${l?esc(l.id):""}" data-platform="${m}" data-existing-url="${esc(existing)}" data-starts-at="${l&&l.starts_at?esc(l.starts_at):""}">${m==="zoom"?t().startZoom:t().startMeet}</button>`; }
/* the packages the administration types in the settings table; these are the starting values */
const BASE_PLANS=[
  {lessons:8,minutes:30,price:10},
  {lessons:12,minutes:30,price:15,top:true},
  {lessons:16,minutes:30,price:20}];
/* a package is named by its number of lessons */
const countName=p=>({ar:`${p.lessons} ${p.lessons>10?"حصة":"حصص"}`,en:`${p.lessons} Classes`});
function planRows(){ let x=null; try{ x=JSON.parse(SITE_SETTINGS.plans||""); }catch{} return (Array.isArray(x)&&x.length?x:BASE_PLANS).map(p=>({...p,...countName(p)})); }
function planLines(ar){ return planRows().map(p=>{ const week=Math.max(1,Math.round(p.lessons/4));
  return ar?[`${p.ar}${p.top?" ★ الأكثر اختيارًا":""} — ${p.lessons} ${p.lessons>10?"حصة":"حصص"} شهريًا (${week===1?"حصة":week===2?"حصتان":week+" حصص"} أسبوعيًا × ${p.minutes} دقيقة)`,`$${p.price} / شهر`]
    :[`${p.en}${p.top?" ★ Most Chosen":""} — ${p.lessons} classes/month (${week}/week × ${p.minutes} min)${p.note?" · "+p.note:""}`,`$${p.price} / month`]; }); }
function plansEditorHtml(){ const ar=lang==="ar";
  const num=(k,v,label)=>`<input type="number" inputmode="numeric" dir="ltr" min="1" step="1" data-plan-k="${k}" value="${esc(v)}" aria-label="${label}">`;
  return `<div class="wide plan-edit"><h4>${ar?"الباقات":"Packages"}</h4>
  <table><thead><tr><th>${ar?"الباقة":"Package"}</th><th>${ar?"الحصص في الشهر":"Lessons a month"}</th><th>${ar?"السعر ($)":"Price ($)"}</th></tr></thead><tbody>${planRows().map((p,i)=>`<tr data-plan-row="${i}"><th scope="row">${esc(ar?p.ar:p.en)}</th><td>${num("lessons",p.lessons,ar?"الحصص في الشهر":"Lessons a month")}</td><td>${num("price",p.price,ar?"السعر":"Price")}</td></tr>`).join("")}</tbody></table>
  <input type="hidden" name="plans" value="${esc(SITE_SETTINGS.plans||"")}"></div>`; }
function wirePlansEditor(form){ const box=form&&form.querySelector(".plan-edit"); if(!box) return;
  box.oninput=()=>{ const base=planRows(); form.elements.plans.value=JSON.stringify([...box.querySelectorAll("[data-plan-row]")].map((tr,i)=>{ const row={...base[i]};
    tr.querySelectorAll("[data-plan-k]").forEach(inp=>{ const k=inp.dataset.planK; row[k]=inp.type==="number"?Math.max(1,Math.round(Number(inp.value))||base[i][k]):(inp.value.trim()||base[i][k]); }); return row; })); }; }
function planList(){ const raw=/^\s*\[/.test(SITE_SETTINGS.plans||"")?"":SITE_SETTINGS.plans||"";
  const list=raw.split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{const [n,pr]=l.split("|").map(x=>(x||"").trim());return [n,pr||""];});
  return list.length?list:[lang==="ar"?["حصة تجريبية","مجانية"]:["Free Trial Class","Free"],...planLines(lang==="ar")]; }
const BANK={holder:"Mahmoud Mohamed Elmasry",iban:"SA3530100974016877752008",swift:"ARNBSARI"};
function bankText(price){ const cur=curPick(); const ar=lang==="ar"; let extra="";
  const usd=curAmount(price||"");
  if(cur[0]!=="SAR" && usd){ const sarRow=curList().find(x=>x[0]==="SAR"); const sr=Number(sarRow?sarRow[3]:3.75)||3.75;
    const mine=curRound(usd*(Number(cur[3])||1)), sar=curRound(usd*sr);
    extra=ar?`\n(المبلغ المختار: ${cur[1]} ${mine} — حوّل ما يعادله بالريال: ${sar} ر.س)`:`\n(Chosen amount: ${cur[1]} ${mine} — send the riyal equivalent: SAR ${sar})`; }
  return (SITE_SETTINGS.bank_details||[BANK.holder,lang==="ar"?"البنك العربي الوطني":"Arab National Bank","IBAN: "+BANK.iban,"SWIFT: "+BANK.swift].filter(Boolean).join("\n"))+extra; }
/* bank details as one row per item, each with its own copy button (copies the value without the "IBAN:" label) */
function bankHtml(price){ const copy=lang==="ar"?"نسخ":"Copy";
  return `<div class="bank-box" dir="ltr">${bankText(price).split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{ const m=l.match(/^([^:]{1,12}):\s*(.+)$/);
    return `<div class="bank-row"><span dir="auto">${m?`<small>${esc(m[1])}</small>`:""}<b>${esc(m?m[2]:l)}</b></span><button type="button" class="copy-btn" data-copy="${esc(m?m[2]:l)}">${copy}</button></div>`; }).join("")}</div>`; }
async function copyText(v,host){ try{ await navigator.clipboard.writeText(v); return true; }catch(_){
  const a=document.createElement("textarea"); a.value=v; a.setAttribute("readonly",""); a.style.cssText="position:fixed;opacity:0"; host.appendChild(a); a.select(); const ok=document.execCommand("copy"); a.remove(); return ok; } }
document.addEventListener("click",async e=>{ const b=e.target.closest("[data-copy]"); if(!b) return;
  if(await copyText(b.dataset.copy,b.parentNode)){ b.textContent=lang==="ar"?"✓ تم":"✓"; b.classList.add("done");
    clearTimeout(b._t); b._t=setTimeout(()=>{ b.textContent=lang==="ar"?"نسخ":"Copy"; b.classList.remove("done"); },1800); } });
/* v199: المحذوفات — every delete keeps a copy first, so anything can be
   restored from the administration. Permanent delete only from that page. */
async function trashAdd(kind,label,table,rows){
  const payload=(Array.isArray(rows)?rows:[rows]).filter(Boolean);
  if(!payload.length) return;
  if(DEMO){ const d=demoDb(); d.trash=d.trash||[];
    payload.forEach(r=>d.trash.unshift({id:"tr"+Math.random().toString(36).slice(2,9),kind,label:label||"",table_name:table,rows:[r],deleted_by:(me&&me.username)||"",deleted_at:new Date().toISOString()}));
    demoSave(d); return; }
  /* v206: the copy is a condition of deleting, not a side note.
     If it cannot be saved, throw so the delete path stops before touching data. */
  const {error}=await sb.from("trash").insert({kind,label:label||"",table_name:table,rows:payload,deleted_by:(me&&me.username)||null});
  if(error) throw new Error((lang==="ar"?"تعذّر حفظ نسخة في المحذوفات، لذلك لم يُحذف شيء. ":"Could not save a copy to the trash, so nothing was deleted. ")+(error.message||""));
}
async function trashStudent(sid,name){
  if(!DEMO){
    const st=(await sb.from("students").select("*").eq("id",sid)).data||[];
    if(st.length) await trashAdd("student",(name||st[0].full_name||"")+" — "+(lang==="ar"?"طالب":"student"),"students",st);
    else{
      /* v206: trial students live in trial_requests, not students — copy that row too,
         and stop the delete when there is nothing to copy. */
      const tr=(await sb.from("trial_requests").select("*").eq("id",sid)).data||[];
      if(!tr.length) throw new Error(lang==="ar"?"لم أجد بيانات الطالب لأحفظ نسخة قبل الحذف، لذلك لم يُحذف شيء.":"Could not read the student record to save a copy, so nothing was deleted.");
      await trashAdd("student",(name||tr[0].name||"")+" — "+(lang==="ar"?"طالب":"student"),"trial_requests",tr);
    }
    const kids=[["lesson_reports","reports"],["homework","homework"],["attendance","attendance"],["progress_notes","notes"],["lessons","lessons"],["lesson_materials","materials"],["lesson_videos","videos"],["curriculum_items","curriculum"],["exams","exams"],["revision_items","revision"]];
    for(const [t,kind] of kids){ try{ const {data}=await sb.from(t).select("*").eq("student_id",sid);
      if(data&&data.length) await trashAdd(kind,(name||"")+" · "+(lang==="ar"?"طالب":"student"),t,data); }catch(_){} }
    return; }
  const d=demoDb(); const st=(d.students||[]).filter(x=>x.id===sid);
  if(st.length) await trashAdd("student",(name||st[0].full_name||""),"students",st);
  for(const k of ["reports","lessons","materials"]){ const rows=(d[k]||[]).filter(x=>x.student_id===sid); if(rows.length) await trashAdd(k,(name||"")+" · "+(lang==="ar"?"طالب":"student"),k,rows); }
}
async function trashRows(){
  if(DEMO){ const d=demoDb(); return (d.trash||[]).slice(); }
  const {data,error}=await sb.from("trash").select("*").order("deleted_at",{ascending:false}).limit(300);
  if(error) throw error; return data||[];
}
async function trashRestore(id){
  const row=(await trashRows()).find(x=>String(x.id)===String(id));
  if(!row) throw new Error(lang==="ar"?"العنصر غير موجود":"Item not found");
  const rows=Array.isArray(row.rows)?row.rows:[row.rows];
  if(DEMO){ const d=demoDb(); const map={students:"students",lesson_materials:"materials",lesson_reports:"reports",lesson_videos:"videos",lessons:"lessons",subscription_requests:"subs",trial_requests:"trials",finance_records:"fin"};(d[map[row.table_name]||""]||[]).push(...rows); d.trash=(d.trash||[]).filter(x=>String(x.id)!==String(id)); demoSave(d); return; }
  const {error}=await sb.from(row.table_name).upsert(rows);
  if(error) throw error;
  const {error:de}=await sb.from("trash").delete().eq("id",id); if(de) throw de;
}
async function renderTrash(){
  const box=document.getElementById("trashBox"); if(!box) return;
  const L=(a,e)=>lang==="ar"?a:e;
  box.innerHTML=`<p class="muted">${L("جارٍ التحميل…","Loading…")}</p>`;
  let rows=[]; let err=null;
  try{ rows=await trashRows(); }catch(e){ err=e; }
  if(!box.isConnected) return;
  if(err){ box.innerHTML=`<p class="error">${L("تعذّر تحميل المحذوفات: ","Could not load the trash: ")}${esc(err.message||err)}</p>`+
    `<p class="muted">${L("شغّل ملف supabase/trash.sql مرة واحدة في قاعدة البيانات ليبدأ العمل.","Run supabase/trash.sql once in the database to switch it on.")}</p>`; return; }
  if(!rows.length){ box.innerHTML=`<p class="muted">${L("المحذوفات فارغة.","The trash is empty.")}</p>`; return; }
  const when=v=>{ try{ return new Date(v).toLocaleString(lang==="ar"?"ar-EG":"en-GB",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}); }catch(_){ return ""; } };
  const KIND={student:L("طالب","student"),reports:L("تقارير حصص","lesson reports"),homework:L("واجبات","homework"),attendance:L("حضور","attendance"),notes:L("ملاحظات","notes"),lessons:L("حصص","lessons"),materials:L("مواد","materials"),videos:L("فيديوهات","videos"),curriculum:L("منهج","curriculum"),exams:L("اختبارات","exams"),revision:L("مراجعة","revision"),account:L("حساب","account"),"account-record":L("بيانات حساب","account record"),material:L("مادة","material"),book:L("كتاب","book"),lesson:L("حصة","lesson"),report:L("تقرير حصة","lesson report"),finance:L("سجل مالي","finance record")};
  box.innerHTML=rows.map(r=>{
    const n=Array.isArray(r.rows)?r.rows.length:1;
    return `<div class="card" style="margin-bottom:10px"><h3>${esc(r.label||r.kind||"")}</h3>
      <p class="muted">${esc(KIND[r.kind]||r.kind||"")} · ${n>1?n+" "+L("عناصر","items"):L("عنصر واحد","1 item")} · ${esc(when(r.deleted_at))}${r.deleted_by?` · ${esc(r.deleted_by)}`:""}</p>
      <div class="row" style="flex-wrap:wrap;gap:8px">
        ${(r.kind==="account"||r.kind==="account-record")?`<span class="muted">${L("الحساب نفسه محذوف نهائيًا فلا يمكن إرجاعه — البيانات محفوظة هنا للاطلاع فقط.","The account itself was permanently deleted, so it cannot be restored — the data stays here for reference.")}</span>`:`<button type="button" class="btn small gold" data-trash-restore="${esc(r.id)}">↩ ${L("إرجاع","Restore")}</button>`}
        <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-trash-drop="${esc(r.id)}">🗑 ${L("حذف","Delete")}</button>
      </div></div>`; }).join("");
}
document.addEventListener("click",async e=>{
  const rr=e.target.closest&&e.target.closest("[data-trash-restore]");
  if(rr){ rr.disabled=true; try{ await trashRestore(rr.dataset.trashRestore); await renderTrash(); }catch(err){ alert(err.message||err); rr.disabled=false; } return; }
  const dd=e.target.closest&&e.target.closest("[data-trash-drop]");
  if(dd){ if(!dd.dataset.armed){ dd.dataset.armed="1"; dd.textContent="⚠ "+(lang==="ar"?"اضغط مرة أخرى":"Tap again"); return; }
    dd.disabled=true; try{ await trashDrop(dd.dataset.trashDrop); await renderTrash(); }catch(err){ alert(err.message||err); dd.disabled=false; } }
});
async function trashDrop(id){
  if(DEMO){ const d=demoDb(); d.trash=(d.trash||[]).filter(x=>String(x.id)!==String(id)); demoSave(d); return; }
  const {error}=await sb.from("trash").delete().eq("id",id); if(error) throw error;
}
/* a package button opens one page: the bank details for that package, then the form */
const paidPlans=()=>planList().filter(([,pr])=>/\d/.test(pr)); /* the form lists paid plans only */
function openPlan(card,[name,price],i){
  if(!/\d/.test(price)){ location.hash="#trial"; return; }
  const sel=$("#subPlan"); if(sel) sel.selectedIndex=planList().slice(0,i).filter(([,pr])=>/\d/.test(pr)).length; syncReceipt(); renderPayBox();
  $("#subNote").innerHTML=""; subFormOnly(true); $("#subscribe").scrollIntoView({behavior:"smooth",block:"start"});
}
function renderPayBox(){ const box=$("#subPayBox"), plan=paidPlans()[$("#subPlan").selectedIndex]; if(!box||!plan) return;
  const [name,price]=plan, paid=/\d/.test(price); box.dataset.paid=paid?"1":"";
  if(!paid){ box.innerHTML=""; return; }
  const bank=bankText(price);
  box.innerHTML=`<strong>${esc(name.split(" — ")[0].split("★")[0].trim())} · <bdi>${esc(curConvert(price))}</bdi></strong>
    ${bank?`<span>${t().bankTitle}</span>${bankHtml(price)}`:`<span>${t().payLater}</span>`}`;
}
/* receipt actions on a subscriber card: open, download, delete the file to free storage */
const receiptOf=plan=>(String(plan||"").match(/\| receipt:([0-9a-f-]+\/receipt\.[a-z0-9]+)/)||[])[1];
function receiptButtons(r){ const ar=lang==="ar", p=receiptOf(r.plan);
  if(!p) return / \| receipt:deleted/.test(r.plan||"")?`<span class="muted">${ar?"تم حذف ملف الإيصال":"Receipt file deleted"}</span>`:"";
  return `<span class="row receipt-row"><button type="button" class="btn small outline" data-receipt="${esc(p)}">📎 ${ar?"الإيصال":"Receipt"}</button><button type="button" class="btn small outline" data-receipt-get="${esc(p)}" data-name="${esc(r.name)}">⬇ ${ar?"تحميل الملف":"Download file"}</button><button type="button" class="btn small outline receipt-del" data-receipt-del="${esc(r.id)}">🗑 ${ar?"حذف الملف":"Delete file"}</button></span>`;
}
async function downloadReceipt(path,name){
  const file=`receipt-${String(name||"").trim().replace(/[\\/:*?"<>|]+/g,"").replace(/\s+/g,"-")}.${path.split(".").pop()}`;
  const {data,error}=DEMO?{error:true}:await sb.storage.from("receipts").createSignedUrl(path,600,{download:file});
  if(error||!data){ alert(lang==="ar"?"الملف غير موجود.":"File not found."); return; }
  const a=document.createElement("a"); a.href=data.signedUrl; a.download=file; document.body.append(a); a.click(); a.remove();
}
async function removeReceiptFile(path){
  if(DEMO) return;
  const {data,error}=await sb.storage.from("receipts").remove([path]);
  if(error) throw error;
  if(!data||!data.length) throw new Error(lang==="ar"?"لم يُحذف الملف":"The file was not deleted");
}
document.addEventListener("click",async e=>{ const b=e.target.closest&&e.target.closest("[data-activate-student]"); if(!b) return; b.disabled=true;
  const id=b.dataset.activateStudent, subId=b.dataset.subId, paid_at=new Date().toISOString();
  try{ if(DEMO){ const d=demoDb(); const st=d.students.find(x=>x.id===id); if(st) st.status="active"; const r=(d.subs||[]).find(x=>String(x.id)===subId); if(r&&!r.paid_at) r.paid_at=paid_at; demoSave(d); }
    else { const sr=(window.ADMIN_SUBS||[]).find(x=>String(x.id)===subId), n=Number((String(sr?.plan||"").match(/(\d+)\s*(?:حصة|حصص|classes|lessons)/i)||[])[1])||null;
      const {error}=await sb.from("students").update(n?{status:"active",lessons_per_month:n}:{status:"active"}).eq("id",id); if(error) throw error;
      if(subId){ const {error:pe}=await sb.from("subscription_requests").update({paid_at}).eq("id",subId).is("paid_at",null); if(pe) throw pe; } }
    adminNavKey="subs"; await renderPortal(); }catch(err){ alert(err.message); b.disabled=false; } });
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-receipt-get]"); if(b) downloadReceipt(b.dataset.receiptGet,b.dataset.name); });
document.addEventListener("change",e=>{ if(e.target&&e.target.id==="subPlan") renderPayBox(); });
/* "fill in your details" turns the page into the form alone; the back button brings the plans back */
/* v198: the student already picked a package outside, so the payment step
   shows that package as a fixed line instead of asking him to choose again */
function subPlanLock(on){
  const sel=$("#subPlan"); if(!sel) return;
  const wrap=sel.closest("label")||sel.parentElement; if(!wrap) return;
  /* the chosen package is already shown above with its bank details, so the
     payment step never asks again — it just hides the chooser */
  wrap.classList.toggle("hidden",!!on);
}
function subFormOnly(on){ const s=$("#subscribe"); if(!s) return; s.classList.toggle("form-only",on); $("#subscribeForm").classList.toggle("hidden",!on); $("#subPayBox").classList.toggle("hidden",!on); subPlanLock(on);
  const b=$("#subBack"); if(b) b.textContent=lang==="ar"?"العودة إلى الباقات":"Back to the plans"; }
window.addEventListener("hashchange",()=>subFormOnly(false));
document.addEventListener("click",e=>{ const x=e.target.closest&&e.target.closest("#subBack,#langBtn"); if(!x) return;
  if(x.id==="subBack"){ subFormOnly(false); return; }
  setTimeout(()=>{ const on=$("#subscribe").classList.contains("form-only"); if(on) renderPayBox(); subFormOnly(on); },0); });
/* the details as one WhatsApp message to the academy */
function subMessage(form,hasReceipt){ const f=new FormData(form), ar=lang==="ar", picked=n=>form.elements[n].selectedOptions[0]?.textContent||"";
  return (ar?"السلام عليكم، أرسلت طلب اشتراك.":"Assalamu alaikum, I sent a subscription request.")+"\n\n"+msgBlock(ar?"طلبي":"My request",[
    [ar?"الاسم":"Name",f.get("name")],[ar?"البلد":"Country",f.get("country")],[ar?"البريد الإلكتروني":"Email",f.get("email")],
    [ar?"واتساب الطالب":"Student WhatsApp",fullPhone(form,"whatsapp")],[ar?"واتساب ولي الأمر":"Parent WhatsApp",fullPhone(form,"parent_whatsapp")],
    [ar?"الدورة":"Course",f.get("course")],[ar?"الباقة":"Plan",f.get("plan")],[ar?"أفضّل الدراسة مع":"Teacher preference",picked("teacher_gender")],
    [ar?"وسيلة التواصل":"Contact method",methodName(methodOf(f.get("contact_method")))],
    [ar?"إيصال التحويل":"Receipt",hasReceipt?(ar?"أرفقته في النموذج":"Attached in the form"):""]]); }
/* the receipt upload is for paid plans only, never for the free trial */
function syncReceipt(){ const box=$("#subReceipt"), sel=$("#subPlan"); if(!box||!sel) return;
  const paid=/\d/.test(String(sel.value).split(" — ").pop());
  box.hidden=!paid; const file=box.querySelector("input"); file.required=paid; if(!paid) file.value=""; sel.onchange=syncReceipt; }
/* receipts go to the private "receipts" bucket (supabase/receipts.sql): anyone can add, only the admin can open */
async function uploadReceipt(file){
  if(file.size>26214400) throw new Error(lang==="ar"?"حجم الملف أكبر من 25 ميجابايت.":"The file is larger than 25 MB.");
  const ext=((file.name.match(/\.([a-z0-9]{1,5})$/i)||[])[1]||"bin").toLowerCase(), path=`${crypto.randomUUID()}/receipt.${ext}`;
  if(DEMO) return path;
  const {error}=await sb.storage.from("receipts").upload(path,file,{contentType:file.type||undefined}); if(error) throw error;
  return path;
}
async function openReceipt(path){
  const w=window.open("","_blank");
  const {data,error}=DEMO?{error:true}:await sb.storage.from("receipts").createSignedUrl(path,600);
  if(error||!data){ if(w) w.close(); alert(lang==="ar"?"الملف غير موجود.":"File not found."); return; }
  if(w) w.location=data.signedUrl; else location.href=data.signedUrl;
}
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-receipt]"); if(b) openReceipt(b.dataset.receipt); });
/* each package as a small table; a plan typed in another shape keeps its text in one row */
/* the weekly pace, shown under the package name */
function planDesc(name){ const p=planRows().find(x=>x.ar===name||x.en===name); if(!p) return ""; const w=Math.max(1,Math.round(p.lessons/4));
  return lang==="ar"?`${w===1?"حصة":w===2?"حصتان":w+" حصص"} أسبوعيًا`:`${w} ${w===1?"class":"classes"} a week`; }
function planTableHtml(n,pr){ const ar=lang==="ar";
  const cut=n.indexOf(" — "), title=cut<0?n:n.slice(0,cut), detail=cut<0?"":n.slice(cut+3);
  const m=detail.match(/^(\d+)\s*(?:حصص|حصة|classes\/month)[^()]*\(\s*(\d+|حصتان)[^×)]*×\s*(\d+)\s*(?:دقيقة|min)\)\s*(?:·\s*(.*))?$/);
  const counted=!!planDesc(title.split("★")[0].trim());
  const rows=m?[...(counted?[]:[[ar?"الحصص في الشهر":"Classes per month",m[1]],[ar?"الحصص في الأسبوع":"Classes per week",m[2]==="حصتان"?"2":m[2]]]),[ar?"مدة الحصة":"Class length",(SITE_SETTINGS.lesson_minutes?lessonLen():m[3])+(ar?" دقيقة":" min")],...(m[4]&&!counted?[[ar?"المحتوى":"Covers",m[4]]]:[])]
    :detail?[[ar?"التفاصيل":"Details",detail]]:[];
  if(pr) rows.push([ar?"السعر":"Price",pr]);
  const star=title.includes("★"), name=title.split("★")[0].trim(), tag=star?title.split("★")[1].trim():"";
  return `<table class="plan-table"><thead><tr><th colspan="2">${esc(name)}${tag?`<span class="plan-ribbon">${esc(tag)}</span>`:""}${planDesc(name)?`<small class="plan-desc">${esc(planDesc(name))}</small>`:""}</th></tr></thead><tbody>${rows.map(([k,v])=>`<tr><th scope="row">${esc(k)}</th><td><bdi>${esc(v)}</bdi></td></tr>`).join("")}</tbody></table>`; }

/* v303: every currency the rate feed carries, with a search box and sensible rounding */
const CUR_RATES={AED:3.6725,AFN:66.619413,ALL:83.989626,AMD:356.755364,ANG:1.79,AOA:926.533375,ARS:1628.805,AUD:1.544765,AWG:1.79,AZN:1.70056,BAM:1.844515,BBD:2.0,BDT:125.294792,BGN:1.844515,BHD:0.376,BIF:3011.702429,BMD:1.0,BND:1.302155,BOB:11.678764,BRL:5.685033,BSD:1.0,BTN:93.766415,BWP:14.691105,BYN:3.01199,BZD:2.0,CAD:1.4419,CDF:2312.11515,CHF:0.868543,CLF:0.025989,CLP:1027.243919,CNH:6.661954,CNY:6.675404,COP:3417.346527,CRC:444.785468,CUP:24.0,CVE:103.989316,CZK:23.0989,DJF:177.721,DKK:7.052437,DOP:61.113504,DZD:140.36762,EGP:53.44689,ERN:15.0,ETB:161.768293,EUR:0.943107,FJD:2.328527,FKP:0.786858,FOK:7.051026,GBP:0.786873,GEL:2.583189,GGP:0.786858,GHS:11.955591,GIP:0.786858,GMD:74.749948,GNF:8943.466059,GTQ:7.668088,GYD:209.42225,HKD:7.841032,HNL:26.855195,HRK:7.105677,HTG:131.014648,HUF:343.026142,IDR:18498.618612,ILS:3.328642,IMP:0.786858,INR:93.766649,IQD:1513.292202,IRR:2041445.723581,ISK:127.418968,JEP:0.786858,JMD:158.368999,JOD:0.709,JPY:162.461095,KES:129.922545,KGS:87.422454,KHR:4078.994272,KID:1.544666,KMF:463.967622,KRW:1333.88472,KWD:0.312057,KYD:0.833333,KZT:452.527123,LAK:22521.424277,LBP:89500.0,LKR:333.821124,LRD:161.061219,LSL:17.95444,LYD:6.548565,MAD:10.288263,MDL:18.755293,MGA:4616.347245,MKD:57.871872,MMK:2100.692551,MNT:3610.334138,MOP:8.076263,MRU:41.056879,MUR:47.119478,MVR:15.455344,MWK:1738.62512,MXN:19.985692,MYR:4.167022,MZN:63.86874,NAD:17.95444,NGN:1387.9896,NIO:36.830299,NOK:10.010484,NPR:150.026264,NZD:1.868712,OMR:0.384497,PAB:1.0,PEN:3.503496,PGK:4.532465,PHP:64.317342,PKR:276.474191,PLN:4.189464,PYG:6195.288712,QAR:3.64,RON:5.045173,RSD:110.7616,RUB:82.60127,RWF:1482.886583,SAR:3.75,SBD:8.103233,SCR:14.079729,SDG:543.807554,SEK:10.586208,SGD:1.302156,SHP:0.786858,SLE:23.398007,SLL:23398.00718,SOS:571.018417,SRD:37.320548,SSP:6122.038047,STN:23.105593,SYP:121.740083,SZL:17.95444,THB:33.99453,TJS:9.219242,TMT:3.497737,TND:3.141164,TOP:2.446486,TRY:51.743979,TTD:6.789837,TVD:1.544666,TWD:33.111979,TZS:2804.571376,UAH:45.233226,UGX:4195.492481,USD:1.0,UYU:41.388522,UZS:12150.303779,VES:950.7704,VND:25947.578068,VUV:123.067486,WST:2.828083,XAF:618.623497,XCD:2.7,XCG:1.79,XDR:0.755269,XOF:618.623497,XPF:112.540272,YER:236.578272,ZAR:17.954529,ZMW:22.746925,ZWG:2.0,ZWL:2.0};
const CUR_SYM={SAR:"ر.س",EGP:"ج.م",AED:"د.إ",KWD:"د.ك",QAR:"ر.ق",JOD:"د.أ",USD:"$",EUR:"€",GBP:"£",TRY:"₺",MYR:"RM",PKR:"₨",IDR:"Rp",INR:"₹",JPY:"¥",CNY:"¥",KRW:"₩",RUB:"₽",BRL:"R$",CAD:"C$",AUD:"A$",CHF:"CHF",NGN:"₦",ZAR:"R",KES:"KSh",BDT:"৳",PHP:"₱",THB:"฿",SGD:"S$",HKD:"HK$",NZD:"NZ$",SEK:"kr",NOK:"kr",DKK:"kr",PLN:"zł",CZK:"Kč",HUF:"Ft",MXN:"MX$",ARS:"AR$",CLP:"CL$",COP:"CO$",PEN:"S/",IQD:"ع.د",LBP:"ل.ل",SYP:"ل.س",YER:"ر.ي",SDG:"ج.س",LYD:"د.ل",TND:"د.ت",DZD:"د.ج",MAD:"د.م",OMR:"ر.ع",BHD:"د.ب",AFN:"؋",IRR:"﷼",UAH:"₴",VND:"₫",TWD:"NT$",BGN:"лв",RON:"lei",RSD:"дин",ISK:"kr",HRK:"kn"};
const CUR_EXCLUDE=["ILS"];
function curMeta(){ if(curMeta._c) return curMeta._c; const m={};
  const fmt=(code,loc,asName)=>{ try{ const nf=new Intl.NumberFormat(loc,{style:"currency",currency:code,currencyDisplay:asName?"name":"symbol"});
      const cur=nf.formatToParts(1).find(x=>x.type==="currency"); let v=cur?cur.value:code;
      v=asName?v.replace(/[0-9\u0660-\u0669.,\u066b\u066c\s\u00a0]/g," ").replace(/\s+/g," ").trim():v.replace(/\.$/,"").trim();
      return v||code; }catch(e){ return code; } };
  Object.keys(CUR_RATES).forEach(code=>{ if(CUR_EXCLUDE.indexOf(code)>=0) return;
    m[code]={sym:CUR_SYM[code]||fmt(code,"en",false),ar:fmt(code,"ar",true),en:fmt(code,"en",true)}; });
  curMeta._c=m; return m; }
function curList(){ if(curList._c) return curList._c; const meta=curMeta();
  const rows=Object.keys(CUR_RATES).filter(c=>CUR_EXCLUDE.indexOf(c)<0).map(c=>{ const m=meta[c]||{sym:c,ar:c,en:c}; return [c,m.sym,m.ar,CUR_RATES[c],m.en]; });
  String(SITE_SETTINGS.currencies||"").split("\n").map(l=>l.split("|").map(x=>(x||"").trim())).filter(a=>a[0]).forEach(a=>{
    const row=rows.find(r=>r[0]===a[0]); if(!row) return;
    if(a[1]&&!isFinite(Number(a[1]))){ row[1]=a[1]; if(a[3]&&isFinite(Number(a[3]))) row[3]=Number(a[3]); if(a[2]) row[2]=a[2]; }
    else if(a[1]&&isFinite(Number(a[1]))) row[3]=Number(a[1]); });
  curList._c=rows; return rows; }
function curPick(){ const code=localStorage.getItem("turjuman-cur")||"SAR"; const l=curList(); return l.find(x=>x[0]===code)||l.find(x=>x[0]==="SAR")||l[0]; }
function curRound(v){ if(!isFinite(v)) return 0; const a=Math.abs(v);
  if(a<1) return Math.round(v*1000)/1000;
  if(a<10) return Math.round(v*100)/100;
  if(a<100) return Math.round(v*2)/2;
  if(a<1000) return Math.round(v/5)*5;
  if(a<10000) return Math.round(v/50)*50;
  if(a<100000) return Math.round(v/500)*500;
  return Math.round(v/5000)*5000; }
function curConvert(text){ const cur=curPick(); if(!text||cur[0]==="USD") return text; const r=Number(cur[3])||1;
  const sym=(lang!=="ar"&&/[\u0600-\u06FF]/.test(cur[1]))?cur[0]:cur[1]; return String(text).replace(/\$(\d+(?:\.\d+)?)/g,(m,n)=>lang==="ar"?("\u2066"+curRound(Number(n)*r)+"\u00A0"+sym+"\u2069"):(sym+"\u00A0"+curRound(Number(n)*r))); }
function curAmount(pr){ const t=String(pr||""); const num=(t.match(/[0-9]+(?:[.,][0-9]+)?/)||[])[0]; return num?Number(String(num).replace(",",".")):0; }
function perLessonHtml(n,pr){ const cur=curPick(); const count=Number((String(n).match(/(\d+)\s*(?:حصص|حصة|classes)/)||[])[1]||0);
  const amount=curAmount(pr); if(!count||!amount) return "";
  const per=curRound(amount/count);
  const psym=(lang!=="ar"&&/[\u0600-\u06FF]/.test(cur[1]))?cur[0]:cur[1]; return `<div class="per-lesson">${lang==="ar"?"الحصة ≈ ":"Per class ≈ "}<bdi>${per}\u00A0${psym}</bdi></div>`; }
function curHit(v,s){ const t=String(v||"").toLowerCase(); if(!t) return false;
  if(t.indexOf(s)===0) return true;
  return t.split(/[^\p{L}\p{N}]+/u).some(w=>w&&w.indexOf(s)===0); }
/* v304: currency picker, design 1 (gold badge rows) */
/* v307: well-known currencies first, in a fixed order, then everything else alphabetically */
const CUR_POPULAR=["USD","SAR","EGP","AED","KWD","QAR","JOD","BHD","OMR","GBP","EUR","TRY","MYR","PKR","IDR"];
function curSortRows(rows){ const ar=lang==="ar"; const nm=r=>String((ar?r[2]:r[4])||r[0]);
  return rows.slice().sort((a,b)=>{ const ia=CUR_POPULAR.indexOf(a[0]), ib=CUR_POPULAR.indexOf(b[0]);
    if(ia>=0&&ib>=0) return ia-ib; if(ia>=0) return -1; if(ib>=0) return 1;
    return nm(a).localeCompare(nm(b), ar?"ar":"en", {sensitivity:"base"}); }); }
function curCss(){ if(document.getElementById("curCss")) return; const st=document.createElement("style"); st.id="curCss";
  st.textContent=`
.cur-sheet{position:fixed;inset:0;z-index:9999;display:none;align-items:flex-end;background:rgba(30,6,14,.55)}
.cur-sheet.open{display:flex}
.cur-sheet .cur-panel{width:100%;max-height:88vh;background:#F8F3E8;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -8px 30px rgba(0,0,0,.35)}
.cur-sheet .cur-hd{background:#5E1A2C;padding:14px 16px 16px;border-radius:22px 22px 0 0;flex:0 0 auto}
.cur-sheet .cur-hd h3{margin:0 0 12px;color:#F8F3E8;font-size:17px;font-weight:800;text-align:center;letter-spacing:.2px}
.cur-sheet .cur-srch{display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #C8902F;border-radius:14px;padding:9px 12px;color:#5E1A2C}
.cur-sheet .cur-srch .cur-search{border:0;outline:0;flex:1;font:600 14px/1.2 inherit;background:transparent;color:#5E1A2C;min-width:0}
.cur-sheet .cur-srch .cur-search::placeholder{color:#9a7f68}
.cur-sheet .cur-list{overflow:auto;padding:12px;display:grid;grid-template-columns:1fr;gap:8px;flex:1 1 auto;-webkit-overflow-scrolling:touch}
.cur-sheet .cur-opt{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid rgba(200,144,47,.45);border-radius:14px;padding:9px 12px;width:100%;font-family:inherit;text-align:start;cursor:pointer}
.cur-sheet .cur-opt:active{background:#F3E8D2}
.cur-sheet .cur-bdg{width:34px;height:34px;border-radius:50%;background:linear-gradient(180deg,#E39A2D,#C8902F);color:#fff;display:grid;place-items:center;font:800 12px/1 inherit;flex:0 0 34px}
.cur-sheet .cur-nm{flex:1;color:#5E1A2C;font-weight:700;font-size:14px}
.cur-sheet .cur-code{font-size:11px;color:#8a6b53;background:#F3E8D2;border-radius:8px;padding:3px 7px;font-style:normal}
.cur-sheet .cur-empty{margin:18px 0;text-align:center;color:#8a6b53;font-weight:600;font-size:13px}
.cur-sheet .cur-foot{background:#F8F3E8;padding:10px 12px 14px;border-top:1px solid rgba(200,144,47,.35);flex:0 0 auto}
.cur-sheet .cur-foot .cur-close{width:100%;background:#5E1A2C;color:#F8F3E8;border:0;border-radius:14px;padding:12px;font:800 14px inherit;cursor:pointer}`;
  document.head.appendChild(st); }
function curRowsHtml(q){ const ar=lang==="ar", s=String(q||"").trim().toLowerCase();
  const rows=curSortRows(curList().filter(r=>{ if(!s) return true; return curHit(r[0],s)||curHit(r[2],s)||curHit(r[4],s); }));
  if(!rows.length) return `<p class="cur-empty">${ar?"لا توجد عملة بهذا الاسم":"No currency matches"}</p>`;
  return rows.map(c=>`<button type="button" class="cur-opt" data-cur="${esc(c[0])}"><span class="cur-bdg">${esc(c[1])}</span><span class="cur-nm">${esc(lang==="ar"?c[2]:c[4])}</span><span class="cur-code">${esc(c[0])}</span></button>`).join(""); }
function curBarHtml(){ const cur=curPick(); const ar=lang==="ar";
  return `<div class="cur-bar" id="curBarBox"><button type="button" class="btn gold cur-btn" id="curBtn"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15 9.2c-.6-.9-1.7-1.4-3-1.4-1.7 0-3 .9-3 2.2 0 1.4 1.3 2 3 2.2 1.7.2 3 .8 3 2.2 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.5-3-1.4M12 6v12"/></svg><span>${ar?"اختار العملة":"Choose currency"}</span><span class="cur-chip">${esc(cur[1]||"")} ${esc(lang==="ar"?cur[2]:cur[4]||"")}</span></button></div>`; }
function wireCurBar(){ const g=$("#planGrid"); if(!g) return;
  const tw=document.querySelector("#subscribe .tut-wrap")||document.querySelector(".tut-wrap");
  let bar=document.getElementById("curBarBox");
  if(!bar){ if(tw) tw.insertAdjacentHTML("afterbegin",curBarHtml()); else g.insertAdjacentHTML("beforebegin",curBarHtml()); bar=document.getElementById("curBarBox"); }
  else { bar.outerHTML=curBarHtml(); bar=document.getElementById("curBarBox"); }
  const btn=bar&&bar.querySelector("#curBtn"); if(!btn) return;
  btn.onclick=()=>{ const ar=lang==="ar";
    let sh=document.getElementById("curSheet");
    if(!sh){ sh=document.createElement("div"); sh.id="curSheet"; sh.className="cur-sheet"; document.body.appendChild(sh); }
    curCss();
    sh.innerHTML=`<div class="cur-panel"><div class="cur-hd"><h3>${ar?"اختار العملة":"Choose currency"}</h3><div class="cur-srch"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg><input id="curSearch" class="cur-search" type="search" autocomplete="off" placeholder="${ar?"اكتب اسم العملة أو رمزها":"Type a currency name or code"}"></div></div><div class="cur-list" id="curListBox">${curRowsHtml("")}</div><div class="cur-foot"><button type="button" class="cur-close">${ar?"إغلاق":"Close"}</button></div></div>`;
    const wireOpts=()=>sh.querySelectorAll(".cur-opt").forEach(b=>b.onclick=()=>{ localStorage.setItem("turjuman-cur",b.dataset.cur); sh.classList.remove("open"); renderPlans(); });
    wireOpts();
    const q=sh.querySelector("#curSearch");
    q.oninput=()=>{ const box=sh.querySelector("#curListBox"); if(box){ box.innerHTML=curRowsHtml(q.value); wireOpts(); } };
    sh.querySelector(".cur-close").onclick=()=>sh.classList.remove("open");
    sh.onclick=e=>{ if(e.target===sh) sh.classList.remove("open"); };
    sh.classList.add("open"); setTimeout(()=>{ try{ q.focus(); }catch(_){} },120); };
}
function renderPlans(){ wireCurBar(); const plans=planList().map(([n,pr])=>[n,curConvert(pr)]);
  const g=$("#planGrid"); if(g){ g.innerHTML=plans.map(([n,pr],i)=>!/\d/.test(pr)?"":`<div class="card plan-card" data-plan="${i}">${planTableHtml(n,pr)}${perLessonHtml(n,pr)}<span class="plan-lit"><button type="button" class="btn gold plan-btn">${/\d/.test(pr)?t().planBtn:t().planTrialBtn}</button>${cardLight().replace(/rx="17"/g,'rx="18"')}</span><div class="plan-pay" hidden></div></div>`).join("");
    g.querySelectorAll("[data-plan]").forEach(c=>c.onclick=e=>{ if(e.target.closest(".plan-pay")) return; openPlan(c,plans[+c.dataset.plan],+c.dataset.plan); }); }
  const sel=$("#subPlan"); if(sel) sel.innerHTML=paidPlans().map(([n,pr])=>`<option>${esc(n)}${pr?" — "+esc(curConvert(pr)):""}</option>`).join("");
  syncReceipt();
  const c=$("#subCourse"); if(c) c.innerHTML=t().courseList.map(([x])=>`<option>${esc(x)}</option>`).join("");
  try{ wireCurBar(); }catch(_){} }
/* the academy name follows «إعدادات الموقع»; the logo image keeps its own lettering */
function brandPairs(){ try{ const n=lessonLen(); const mins=n===30?[]:[["30-minute",n+"-minute"],["30 minutes unless",n+" minutes unless"],["٣٠ دقيقة",n+" دقيقة"]];
  return [["brand_ar","أكاديمية رتل القرآن"],["brand_en","Rattil Quran Academy"]].map(([k,def])=>[def,String(SITE_SETTINGS[k]||"").trim()]).filter(([def,v])=>v&&v!==def).concat(mins); }catch{ return []; } }
function brandText(text){ let s=String(text??"");
  for(const [def,v] of brandPairs()) s=s.split(v).map(p=>p.replace(new RegExp(def,"gi"),m=>/[a-z]/i.test(m)&&m===m.toUpperCase()?v.toUpperCase():v)).join(v);
  return s; }
function brandHref(href){ let s=String(href??"");
  for(const [def,v] of brandPairs()){ const a=encodeURIComponent(def), b=encodeURIComponent(v); s=s.split(b).map(p=>p.split(a).join(b)).join(b); }
  return s; }
let brandWatch=null;
function applyBrand(){
  if(brandWatch||!brandPairs().length) return;
  const attrs=["alt","title","aria-label","content","href"];
  const fixText=n=>{ if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode?.nodeName)) return; const v=brandText(n.data); if(v!==n.data) n.data=v; };
  const fixEl=el=>attrs.forEach(a=>{ const old=el.getAttribute(a); if(old===null) return;
    const v=a==="href"?(/^(mailto:|https:\/\/wa\.me\/)/.test(old)?brandHref(old):old):brandText(old); if(v!==old) el.setAttribute(a,v); });
  /* the header lettering wraps part of the name in its own span, so rewrite the whole line */
  const fixSplit=el=>{ if(!el||!el.querySelector(":scope > .rw")) return; const v=brandText(el.textContent); if(v!==el.textContent) el.textContent=v; };
  const walk=node=>{ if(node.nodeType===3) return fixText(node); if(node.nodeType!==1) return;
    fixSplit(node.classList.contains("rw")?node.parentElement:node); fixEl(node); node.childNodes.forEach(walk); };
  walk(document.documentElement);
  brandWatch=new MutationObserver(list=>list.forEach(m=>{ if(m.type==="characterData") fixText(m.target); else if(m.type==="attributes") fixEl(m.target); else m.addedNodes.forEach(walk); }));
  brandWatch.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
  if(navigator.clipboard){ const write=navigator.clipboard.writeText.bind(navigator.clipboard); navigator.clipboard.writeText=t=>write(brandText(t)); }
}
/* every «send by WhatsApp / email» action shows the app's icon, with a word only to say who receives it */
let sendIcN=0;
function sendIc(kind,cap){ const svg=(document.querySelector(`a.ce[href*="${kind==="wa"?"wa.me":"mailto:"}"] svg`)?.outerHTML||"").replace(/wag/g,"wag-s"+(++sendIcN));
  return `<span class="si">${svg}</span>${cap?`<small>${cap}</small>`:""}`; }
const capOf=label=>/معلم|teacher/i.test(label)?(lang==="ar"?"المعلم":"Teacher"):(lang==="ar"?"الطالب":"Student");
/* «إعدادات إضافية»: open/close subscriptions, the trial buttons, lesson length and social links */
const SOCIAL=[["facebook","فيسبوك","Facebook",'<rect width="48" height="48" rx="11" fill="#1877F2"/><path fill="#fff" d="M31.6 25.6l.9-5.9h-5.7v-3.8c0-1.6.8-3.2 3.3-3.2h2.6V7.7c-1.5-.2-3-.4-4.4-.4-4.5 0-7.4 2.7-7.4 7.7v4.7h-5.2v5.9h5.2v14.3h5.9V25.6z"/>'],
  ["instagram","إنستغرام","Instagram",'<defs><linearGradient id="igg2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FEDA75"/><stop offset=".3" stop-color="#FA7E1E"/><stop offset=".6" stop-color="#D62976"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs><rect width="48" height="48" rx="11" fill="url(#igg2)"/><g fill="none" stroke="#fff" stroke-width="3.2"><rect x="12" y="12" width="24" height="24" rx="7.5"/><circle cx="24" cy="24" r="6"/></g><circle cx="32.5" cy="15.5" r="1.9" fill="#fff"/>'],
  ["youtube","يوتيوب","YouTube",'<rect width="48" height="48" rx="11" fill="#FF0000"/><path fill="#fff" d="M20 16.5l13 7.5-13 7.5z"/>'],
  ["tiktok","تيك توك","TikTok",'<rect width="48" height="48" rx="11" fill="#010101"/><path fill="#25F4EE" d="M27.6 9h4.7c.5 3.9 2.8 6.3 6.7 6.6v4.9c-2.5.1-4.6-.6-6.6-1.9v9.9c0 5.6-4.1 9-8.9 9-4.9 0-8.6-3.7-8.6-8.4 0-5.2 4.6-9.1 10-8.2v5c-2.4-.7-5 .8-5 3.2 0 2 1.6 3.4 3.5 3.4 2.2 0 4-1.6 4-4.3z" transform="translate(-1.4 -1.2)"/><path fill="#FE2C55" d="M27.6 9h4.7c.5 3.9 2.8 6.3 6.7 6.6v4.9c-2.5.1-4.6-.6-6.6-1.9v9.9c0 5.6-4.1 9-8.9 9-4.9 0-8.6-3.7-8.6-8.4 0-5.2 4.6-9.1 10-8.2v5c-2.4-.7-5 .8-5 3.2 0 2 1.6 3.4 3.5 3.4 2.2 0 4-1.6 4-4.3z" transform="translate(1.2 1)"/><path fill="#fff" d="M27.6 9h4.7c.5 3.9 2.8 6.3 6.7 6.6v4.9c-2.5.1-4.6-.6-6.6-1.9v9.9c0 5.6-4.1 9-8.9 9-4.9 0-8.6-3.7-8.6-8.4 0-5.2 4.6-9.1 10-8.2v5c-2.4-.7-5 .8-5 3.2 0 2 1.6 3.4 3.5 3.4 2.2 0 4-1.6 4-4.3z"/>'],
  ["x","إكس","X",'<rect width="48" height="48" rx="11" fill="#000"/><path fill="#fff" d="M13 13h5.7l6.3 8.5L31.6 13h3.9l-9 11.4L36 35h-5.7l-6.8-9.1L16.4 35h-3.9l9.6-12.2z"/>']];
const lessonLen=()=>{ const n=Math.round(Number(SITE_SETTINGS.lesson_minutes)); return n>=15&&n<=180?n:30; };
const socialUrl=v=>{ v=String(v||"").trim(); if(!v) return ""; if(!/^https?:\/\//i.test(v)) v="https://"+v.replace(/^[a-z]+:\/*/i,""); return v; };
function closedNote(id,where,ar,en){ const host=document.querySelector(where); if(!host||document.getElementById(id)) return;
  const p=document.createElement("p"); p.id=id; p.className="card closed-note"; p.innerHTML=`<span class="b-ar">${ar}</span><span class="b-en">${en}</span>`; host.querySelector("h2")?.after(p); }
function applyExtras(){
  const root=document.documentElement;
  root.classList.toggle("no-subs",SITE_SETTINGS.accept_subs==="off");
  root.classList.toggle("free-followup",SITE_SETTINGS.free_followup==="on");
  root.classList.toggle("no-trial",SITE_SETTINGS.show_trial==="off");
  root.classList.toggle("no-tutorials",SITE_SETTINGS.show_tutorials==="off");
  /* v212: when the free follow-up takes the packages' place, that section shows
     only the free page — no "subscriptions paused" note anywhere */
  /* v214: the «مجانًا لفترة محدودة» sticker follows the switch without a reload */
  try{ document.querySelectorAll(".free-sticker").forEach(x=>x.remove());
    if(SITE_SETTINGS.free_followup==="on"){ const card=document.querySelector('[data-home-nav="subscribe"]');
      if(card){ const sp=document.createElement("span"); sp.className="free-sticker";
        sp.textContent=lang==="ar"?"مجانًا لفترة محدودة":"Free for a limited time"; card.appendChild(sp); } } }catch(_){}
  if(SITE_SETTINGS.free_followup==="on"){ const oldN=document.getElementById("subClosed"); if(oldN) oldN.remove(); }
  else closedNote("subClosed","#subscribe","استقبال الاشتراكات متوقف حاليًا.","Subscriptions are closed at the moment.");
  closedNote("trialClosed","#trial","الحصة التجريبية غير متاحة حاليًا.","The trial class is not available at the moment.");
  let row=document.getElementById("socialRow");
  if(!row){ const sec=document.querySelector(".contact-end"); const hh=sec?[...sec.querySelectorAll("h2")].find(x=>x.classList.contains("ce-h")):null;
    if(hh){ row=document.createElement("div"); row.className="ce-row ce-social"; row.id="socialRow"; hh.after(row); } }
  if(!row) return;
  row.querySelectorAll("a.ce-social").forEach(a=>a.remove());
  document.querySelectorAll(".contact-end .ce-row:not(#socialRow) a.ce-social").forEach(a=>a.remove());
  SOCIAL.forEach(([k,ar,en,svg])=>{ const url=socialUrl(SITE_SETTINGS["social_"+k]); if(!url) return;
    const a=document.createElement("a"); a.className="ce ce-social ce-bare"; a.href=url; a.target="_blank"; a.rel="noopener"; a.setAttribute("aria-label",en); a.title=en;
    a.style.cssText="width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center;border:0;background:none;padding:0;margin:0 6px;text-decoration:none"; a.innerHTML=`<svg viewBox="0 0 48 48" width="48" height="48" style="display:block;border-radius:11px" aria-hidden="true">${svg}</svg>`; row.appendChild(a); });
}
function extrasEditorHtml(){ const ar=lang==="ar";
  const sw=(k,label)=>`<label class="wide switch-row"><span>${label}</span><input type="checkbox" role="switch" class="switch" name="${k}" ${SITE_SETTINGS[k]==="off"?"":"checked"}></label>`;
  return `<h3 class="wide">${ar?"إعدادات إضافية":"Extra settings"}</h3>
    ${sw("show_tutorials",ar?"إظهار أيقونات الشرح (الفيديوهات)":"Show the tutorial buttons (videos)")}
    ${sw("accept_subs",ar?"إظهار الباقات":"Show the packages")}
    ${sw("free_followup",ar?"متابعة مجانية لفترة محدودة (تظهر مكان الباقات عند إخفائها)":"Free follow-up for a limited time (shown in the packages spot when they are hidden)")}
    ${sw("show_trial",ar?"إظهار زر الحصة التجريبية":"Show the trial class button")}
    <label class="wide"><span>${ar?"مدة الحصة (دقيقة)":"Lesson length (minutes)"}</span><input name="lesson_minutes" type="number" min="15" max="180" step="5" dir="ltr" value="${lessonLen()}"></label>
    ${SOCIAL.map(([k,a,e])=>`<label class="wide"><span>${ar?"رابط "+a:e+" link"}</span><input name="social_${k}" dir="ltr" inputmode="url" placeholder="https://" value="${esc(SITE_SETTINGS["social_"+k]||"")}"></label>`).join("")}
    <p class="muted wide">${ar?"تظهر أيقونة كل رابط أسفل الموقع عند كتابته فقط.":"Each icon appears at the bottom of the site only when its link is filled."}</p>`; }
async function loadSettings(){
  if(DEMO) return;
  try{ const {data}=await sb.from("site_settings").select("*");
    (data||[]).forEach(r=>SITE_SETTINGS[r.key]=r.value);
    const prevWa=CFG.WHATSAPP, prevEmail=String(CFG.EMAIL||"").toLowerCase();
    if(SITE_SETTINGS.whatsapp) CFG.WHATSAPP=SITE_SETTINGS.whatsapp.replace(/[^0-9]/g,"");
    if(SITE_SETTINGS.email) CFG.EMAIL=SITE_SETTINGS.email;
    /* Only the academy's own public contact links follow site settings.
       Teacher/student confirmation links must keep their own recipient. */
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>{
      const u=new URL(a.href); const digits=u.pathname.replace(/[^0-9]/g,"");
      if(digits!==prevWa && digits!=="966548797417" && digits!=="966581022650") return;
      a.href=`https://wa.me/${CFG.WHATSAPP}`+(u.search||"");
      if(/\+?[0-9][0-9 ]{7,}/.test(a.textContent)) a.innerHTML=a.innerHTML.replace(/\+?[0-9][0-9 ]{7,}/,"+"+CFG.WHATSAPP); });
    document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{
      const addr=decodeURIComponent(a.getAttribute("href").slice(7).split("?")[0]).toLowerCase();
      if(addr!==prevEmail && addr!=="rattilquranacademy93@gmail.com") return;
      const q=a.getAttribute("href").includes("?")?"?"+a.getAttribute("href").split("?").slice(1).join("?"):"";
      a.href="mailto:"+CFG.EMAIL+q;
      if(a.textContent.includes("@")) (a.querySelector("span")||a).textContent=CFG.EMAIL; });
    try{ injectPublicTuts(); }catch(_){}
    document.getElementById("announceBar")?.remove();
    if(SITE_SETTINGS.announcement){ const bar=document.createElement("div"); bar.id="announceBar";
      bar.style.cssText="background:var(--emerald);color:#fff;text-align:center;padding:10px 16px;font-weight:600";
      bar.textContent=SITE_SETTINGS.announcement; document.body.prepend(bar); }
    SITE_SETTINGS.__loaded="1";
    applyExtras();
    applyBrand();
  }catch{}
}
async function fetchAll(){
  if(DEMO){ const d=demoDb(); d.students.forEach((x,i)=>{ if(!x.student_no) x.student_no=i+1; }); return {requests:d.requests||[],users:d.users,students:d.students,trials:d.trials,teacherApps:d.teacherApps||[],allLessons:d.lessons||[],allHw:d.homework||[],allCurr:d.curriculum||[],allRatings:me.role==="admin"?(d.ratings||[]):[],ratingsError:null,paySettings:d.paySettings||[],payouts:d.payouts||[],subs:d.subs||[],records:d.records||[],allReports:me.role==="admin"?(d.reports||[]):(me.role==="teacher"?(d.reports||[]).filter(r=>r.teacher_id===me.id):[]),reportsError:null}; }
  const [users,students,trials,teacherApps,allLessons,allHw,allCurr,allRatings,records,subs,paySettings,payouts,allReports]=await Promise.all([
    sb.from("profiles").select("*").order("created_at"),
    sb.from("students").select("*").order("created_at"),
    me.role==="admin"?sb.from("trial_requests").select("*").order("created_at",{ascending:false}):Promise.resolve({data:[]}),
    me.role==="admin"?sb.from("teacher_applications").select("*").order("created_at",{ascending:false}):Promise.resolve({data:[]}),
    sb.from("lessons").select("*"),sb.from("homework").select("*"),sb.from("curriculum_items").select("*"),
    /* v96: student ratings go to the administration only — a teacher
       never loads his students' ratings (RLS in ratings-v96.sql
       enforces the same server-side). */
    me.role==="admin"?sb.from("teacher_ratings").select("*").order("created_at",{ascending:false}):Promise.resolve({data:[],error:null}),
    me.role==="admin"?sb.from("account_records").select("*").order("created_at",{ascending:false}):Promise.resolve({data:[]}),
    me.role==="admin"?sb.from("subscription_requests").select("*").order("created_at",{ascending:false}):Promise.resolve({data:[]}),
    (me.role==="admin"||me.role==="teacher")?sb.from("teacher_pay_settings").select("*"):Promise.resolve({data:[]}),
    (me.role==="admin"||me.role==="teacher")?sb.from("teacher_payouts").select("*").order("paid_at",{ascending:false}):Promise.resolve({data:[]}),
    /* v256: كل تقارير الحصص تصل للإدارة — كانت تُحفظ ولا يراها الأدمن إلا بفتح الطالب */
    (me.role==="admin"||me.role==="teacher")?sb.from("lesson_reports").select("*").order("created_at",{ascending:false}):Promise.resolve({data:[],error:null})]);
  /* v78: existing student records created before the contact_email fix
     may have it empty while the student's own profile holds the email/
     phone entered at creation. Fill the gaps in memory only (no data
     change) so the teacher's send buttons work; profiles are already
     fetched above, and account_records (passwords, admin-only) is
     never used for this. */
  const profById={}; (users.data||[]).forEach(u=>profById[u.id]=u);
  const trialByName={}; (trials.data||[]).forEach(r=>{ if(r.name) trialByName[String(r.name).trim().toLowerCase()]=r; });
  const enrichedStudents=(students.data||[]).map(s=>{ const pr=s.profile_id?profById[s.profile_id]:null;
    const tr=trialByName[String(s.full_name||"").trim().toLowerCase()]||null;
    const prEmail=pr&&(pr.email||(String(pr.username||"").includes("@")?pr.username:null));
    return {...s,contact_email:s.contact_email||prEmail||(tr&&tr.email)||null,
      contact_phone:s.contact_phone||(pr&&pr.phone)||(tr&&tr.whatsapp)||null,
      contact_method:s.contact_method||(tr&&tr.contact_method)||null,
      age:s.age??(tr&&tr.age)??null,course:s.course||(tr&&tr.course)||null,
      country:s.country||(tr&&tr.country)||null,
      notes:s.notes||s.note||(tr?trialMeta(tr).notes:"")||null}; });
  const reqs=await sb.from("schedule_requests").select("*").order("created_at");
  if(me.role==="admin"||me.role==="teacher") REPORTS_CACHE=(allReports&&allReports.data)||[];
  return {requests:reqs.data||[],users:users.data||[],students:enrichedStudents,trials:trials.data||[],teacherApps:teacherApps.data||[],
    allLessons:allLessons.data||[],allHw:allHw.data||[],allCurr:allCurr.data||[],allRatings:allRatings.data||[],ratingsError:allRatings.error||null,records:records.data||[],subs:subs.data||[],paySettings:(paySettings&&paySettings.data)||[],payouts:(payouts&&payouts.data)||[],allReports:(allReports&&allReports.data)||[],reportsError:(allReports&&allReports.error)||null};
}
async function fetchStudentDetail(studentId){
  if(DEMO){ const d=demoDb(); const f=k=>(d[k]||[]).filter(x=>x.student_id===studentId);
    return {curriculum:f("curriculum"),exams:f("exams"),revision:f("revision"),attendance:f("attendance"),notes:f("notes"),lessons:f("lessons"),homework:f("homework"),videos:f("videos"),materials:f("materials"),reports:me.role==="admin"?f("reports"):me.role==="teacher"?f("reports").filter(x=>x.teacher_id===me.id):[],reportsError:null,myRatings:me.role==="student"?f("ratings"):[],myRatingsError:null,board:d.board&&d.board.student_id===studentId?d.board:{strokes:[]}}; }
  const q=(table,order)=>sb.from(table).select("*").eq("student_id",studentId).order(order);
  const [c,e,r,a,n,l,h,v,m,b,rp,rt]=await Promise.all([q("curriculum_items","sort"),q("exams","exam_date"),q("revision_items","created_at"),q("attendance","session_date"),q("progress_notes","created_at"),q("lessons","starts_at"),q("homework","created_at"),q("lesson_videos","created_at"),q("lesson_materials","created_at"),sb.from("whiteboards").select("*").eq("student_id",studentId).maybeSingle(),(me.role==="admin"||me.role==="teacher")?(()=>{let rq=sb.from("lesson_reports").select("*").eq("student_id",studentId); if(me.role==="teacher") rq=rq.eq("teacher_id",me.id); return rq.order("lesson_date",{ascending:false}).order("created_at",{ascending:false});})():Promise.resolve({data:[],error:null}),me.role==="student"?sb.from("teacher_ratings").select("*").eq("student_id",studentId).order("created_at",{ascending:false}):Promise.resolve({data:[],error:null})]);
  /* v95: lesson_reports needs reports-v95.sql run once; surface its
     error in the reports section instead of hiding it as empty.
     v97 (Abu Aisha): «تقارير المعلم اللي يقدر يشوفها الاداره فقط
     والمعلم» — admin + the report's own teacher ONLY. Student/parent
     never query lesson_reports at all (RLS in reports-privacy-v97.sql
     enforces the same server-side). */
  return {curriculum:c.data||[],exams:e.data||[],revision:r.data||[],attendance:a.data||[],notes:n.data||[],lessons:l.data||[],homework:h.data||[],videos:v.data||[],materials:m.data||[],reports:rp.data||[],reportsError:rp.error||null,myRatings:rt.data||[],myRatingsError:rt.error||null,board:b.data||{strokes:[]}};
}
async function addRow(table,row){
  if(DEMO){ const d=demoDb(); const map={curriculum_items:"curriculum",exams:"exams",revision_items:"revision",attendance:"attendance",progress_notes:"notes",lessons:"lessons",homework:"homework",lesson_videos:"videos",lesson_materials:"materials",lesson_reports:"reports"};
    d[map[table]].push({id:"x"+Date.now(),...row}); demoSave(d); return; }
  if(table==="lessons"){ const {data,error}=await sb.from(table).insert(row).select().single(); if(error) throw error; return data; }
  const {error}=await sb.from(table).insert(row); if(error) throw error;
}
async function saveBoard(studentId,strokes){
  if(DEMO){ const d=demoDb(); d.board={student_id:studentId,strokes}; demoSave(d); return; }
  const {error}=await sb.from("whiteboards").upsert({student_id:studentId,strokes,updated_by:me.id,updated_at:new Date().toISOString()},{onConflict:"student_id"});
  if(error) throw error;
}
async function fetchBoard(studentId){
  if(DEMO){ const d=demoDb(); return d.board&&d.board.student_id===studentId?d.board:{strokes:[]}; }
  const {data}=await sb.from("whiteboards").select("*").eq("student_id",studentId).maybeSingle();
  return data||{strokes:[]};
}
/* v90 (Abu Aisha 2026-12-28): «السبوره مش شغاله للمعلم». Root cause:
   the teacher board required an assigned student, so a teacher with no
   students yet (Sara: 0) got only «لا يوجد طلاب» and no board at all.
   Teachers now always have their own board (teacher_whiteboards, see
   whiteboard-v90.sql) plus each student's board. Drawing fixes: tap
   dots, pointercancel, coalesced touch points, visible save status
   (errors were swallowed), and a localStorage backup so strokes are
   never lost if the save fails or the SQL has not run yet. */
async function fetchTeacherBoard(){
  if(DEMO){ const d=demoDb(); return {strokes:Array.isArray(d.teacherBoard)?d.teacherBoard:[]}; }
  const {data,error}=await sb.from("teacher_whiteboards").select("*").eq("teacher_id",me.id).maybeSingle();
  if(error) return {strokes:[],error};
  return data||{strokes:[]};
}
async function saveTeacherBoard(strokes){
  if(DEMO){ const d=demoDb(); d.teacherBoard=strokes; demoSave(d); return; }
  const {error}=await sb.from("teacher_whiteboards").upsert({teacher_id:me.id,strokes,updated_at:new Date().toISOString()},{onConflict:"teacher_id"});
  if(error) throw error;
}
const boardLocalKey=k=>"turjuman-board-"+k;
function boardLocalLoad(k){ try{ const v=JSON.parse(localStorage.getItem(boardLocalKey(k))||"null");
  return v&&Array.isArray(v.strokes)?v:null; }catch(_){ return null; } }
function boardLocalSave(k,strokes){ try{ localStorage.setItem(boardLocalKey(k),JSON.stringify({strokes,at:Date.now()})); }catch(_){} }
/* ===== v245: السبورة الجديدة — سطح رسم + أدوات حصة على نمط Classroomscreen ===== */
const bbL=(a,e)=>lang==="ar"?a:e;
function bbInjectCss(){
  if(document.getElementById("bbCss")) return;
  const st=document.createElement("style"); st.id="bbCss";
  st.textContent=`
  .bb-card{padding:10px!important}
  .bb-head{display:flex;align-items:center;gap:8px;margin-bottom:8px}
  .bb-head h3{margin:0;flex:1 1 auto;font-size:16px}
  .bb-status{font-size:11px}
  .bb-icon{flex:0 0 auto;width:34px;height:34px;border-radius:10px;border:1px solid #EADFC8;background:#fff;color:#5E1A2C;font-size:15px;cursor:pointer;font-family:inherit}
  .bb-stage{position:relative;border:2px solid #E39A2D;border-radius:14px;overflow:hidden;background:#fff;touch-action:none;display:flex;align-items:center;justify-content:center}
  .bb-stage canvas{display:block;max-width:100%;max-height:62vh;width:auto;height:auto;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .bb-text{position:absolute;left:10px;right:10px;top:10px;text-align:center;color:#5E1A2C;font-weight:700;line-height:1.9;pointer-events:none;white-space:pre-wrap}
  .bb-bar{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;padding-bottom:2px}
  .bb-bar button{flex:0 0 auto;border:1px solid #EADFC8;background:#fff;color:#5E1A2C;border-radius:12px;padding:8px 10px;font-size:12px;font-weight:700;font-family:inherit;cursor:pointer;display:flex;align-items:center;gap:6px}
  .bb-bar button.on{background:#5E1A2C;color:#F8F3E8;border-color:#5E1A2C}
  .bb-dot{width:16px;height:16px;border-radius:50%;display:inline-block;border:2px solid #fff;box-shadow:0 0 0 1px #EADFC8}
  .bb-sheet{margin-top:10px;border:1px solid #EADFC8;border-radius:14px;background:#FFFBF2;padding:10px}
  .bb-sheet-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;color:#5E1A2C;font-size:13px}
  .bb-sheet-head button{border:0;background:transparent;font-size:15px;color:#7C6A5C;cursor:pointer;font-family:inherit}
  .bb-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  .bb-grid button{border:1px solid #EADFC8;background:#fff;border-radius:12px;padding:12px 4px;font-size:12px;font-weight:700;color:#5E1A2C;font-family:inherit;cursor:pointer}
  .bb-grid button.on{background:#5E1A2C;color:#F8F3E8}
  .bb-grid a.bb-link{border:1px solid #EADFC8;background:#FFFBF2;border-radius:12px;padding:12px 4px;font-size:12px;font-weight:700;color:#5E1A2C;font-family:inherit;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:4px}
  .bb-grid a.bb-link:active{background:#F3E7D2}
  .bb-colors{display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap;font-size:11px;color:#7C6A5C}
  .bb-colors button{width:26px;height:26px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #EADFC8;cursor:pointer}
  .bb-colors button.on{box-shadow:0 0 0 2px #5E1A2C}
  .bb-colors input[type=range]{flex:1 1 90px;min-width:80px}
  .bb-widget{position:absolute;background:#fff;border:1px solid #EADFC8;border-radius:14px;box-shadow:0 10px 24px rgba(94,26,44,.16);padding:8px;z-index:6;min-width:148px}
  .bb-w-head{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11.5px;font-weight:700;color:#5E1A2C;margin-bottom:6px}
  .bb-w-head button{border:0;background:transparent;color:#7C6A5C;font-size:13px;cursor:pointer;font-family:inherit}
  .bbw-timer{top:8px;inset-inline-start:8px}
  .bbw-stars{top:8px;inset-inline-end:8px;max-height:190px;overflow:auto}
  .bbw-picker{top:50%;inset-inline-start:50%;transform:translate(-50%,-50%);text-align:center;min-width:190px}
  .bbw-light{bottom:8px;inset-inline-start:8px;display:flex;gap:6px;flex-direction:column}
  .bbw-text{bottom:8px;inset-inline-start:8px;max-width:min(320px,88%)}
  .bbw-text textarea{width:100%;min-height:64px;border:1px solid #EADFC8;border-radius:10px;padding:8px;font-family:inherit;font-size:14px;color:#3B2029;background:#FFFBF2;resize:vertical}
  .bbw-clock{top:8px;inset-inline-end:8px;text-align:center}
  .bb-date{font-size:11.5px;color:#6b5560;margin-top:2px}
  .bbw-sound{top:8px;inset-inline-start:8px;min-width:190px}
  .bb-meter{height:14px;border-radius:999px;background:#EFE6D4;border:1px solid #EADFC8;overflow:hidden;margin:6px 0}
  .bb-meter i{display:block;height:100%;width:6%;background:#2E7D32;transition:width .12s linear,background .2s}
  .bb-meter-label{font-size:11.5px;color:#6b5560;text-align:center;margin-bottom:6px}
  .bb-time{font-size:30px;font-weight:800;color:#5E1A2C;text-align:center;direction:ltr;letter-spacing:1px;font-variant-numeric:tabular-nums}
  .bb-time.over{color:#B3261E}
  .bb-mini{display:flex;gap:4px;margin-top:6px;flex-wrap:wrap;justify-content:center}
  .bb-mini button{flex:0 0 auto;border:1px solid #EADFC8;background:#FFFBF2;color:#5E1A2C;border-radius:9px;padding:5px 8px;font-size:11px;font-weight:700;font-family:inherit;cursor:pointer}
  .bb-mini button.on{background:#5E1A2C;color:#F8F3E8;border-color:#5E1A2C}
  .bb-starrow{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;color:#3B2029;margin-bottom:4px}
  .bb-starrow b{font-weight:700;max-width:88px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .bb-starbtns{display:flex;gap:2px}
  .bb-starbtns button{border:0;background:transparent;font-size:13px;cursor:pointer;color:#D9CDB6;padding:0 1px;font-family:inherit}
  .bb-starbtns button.on{color:#C8902F}
  .bb-pick{font-size:20px;font-weight:800;color:#5E1A2C;min-height:32px;margin:4px 0 8px;word-break:break-word}
  .bb-light{width:44px;height:44px;border-radius:50%;border:2px solid #EADFC8;background:#EFE6D4;cursor:pointer;font-family:inherit;font-size:16px;color:#fff}
  .bb-light.g{background:#2E7D32;border-color:#2E7D32}
  .bb-light.y{background:#C8902F;border-color:#C8902F}
  .bb-light.r{background:#B3261E;border-color:#B3261E}
  .bb-full{position:fixed!important;inset:0;z-index:9500;margin:0!important;border-radius:0!important;background:#F8F3E8;display:flex;flex-direction:column;padding:8px!important}
  .bb-full .bb-stage{flex:1 1 auto;display:flex;align-items:center;justify-content:center;background:#fff}
  .bb-full .bb-stage canvas{width:auto;height:auto;max-width:100%;max-height:100%}
  `;
  document.head.appendChild(st);
}
async function renderAdminBoard(){ const box=document.getElementById("adminBoardBox"); if(!box) return;
  if(box.dataset.ready==="1") return;
  const ar=lang==="ar";
  box.innerHTML=boardHtml(true);
  box.dataset.ready="1";
  wireBoard(box,{strokes:[],canEdit:true,localKey:"admin-"+me.id,save:null,names:[]}); }
function boardHtml(canEdit){
  if(!canEdit){
    return `<div class="card" style="margin-bottom:14px"><div class="bb-head"><h3>${t().board}</h3><a class="btn small outline bb-orig" href="https://classroomscreen.com/app" target="_blank" rel="noopener noreferrer">${bbL("السبورة الأصلية","Classroomscreen")}</a></div><p class="muted">${t().boardReadOnly}</p>
      <canvas id="whiteboard" width="1200" height="800" style="display:block;width:100%;height:auto;background:#fff;border:2px solid var(--gold,#E39A2D);border-radius:12px;touch-action:none"></canvas></div>`;
  }
  bbInjectCss();
  const cols=["#5E1A2C","#C8902F","#12A3A8","#2E7D32","#1B4FA0","#B3261E"];
  return `<div class="card bb-card" style="margin-bottom:14px">
    <div class="bb-head"><h3>${bbL("السبورة","Board")}</h3>
      <a class="btn small outline bb-orig" href="https://classroomscreen.com/app" target="_blank" rel="noopener noreferrer">${bbL("السبورة الأصلية","Classroomscreen")}</a>
      <span class="bb-status muted small" id="boardStatus" role="status"></span>
      <button type="button" class="bb-icon" id="bbFull" title="${bbL("تكبير السبورة","Full screen")}">⛶</button></div>
    <div class="bb-stage" id="bbStage">
      <canvas id="whiteboard" width="1000" height="1000"></canvas>
      <div class="bb-text" id="bbText" hidden></div>
      <div id="bbWidgets"></div>
    </div>
    <div class="bb-bar">
      <button type="button" data-tool="pen" class="on">${bbL("قلم","Pen")}</button>
      <button type="button" id="bbColorBtn"><span class="bb-dot" id="bbColorDot" style="background:#5E1A2C"></span> ${bbL("اللون","Colour")}</button>
      <button type="button" data-tool="eraser">${bbL("ممحاة","Eraser")}</button>
      <button type="button" id="boardUndo">↶ ${bbL("تراجع","Undo")}</button>
      <button type="button" id="boardClear">${bbL("مسح","Clear")}</button>
      <button type="button" id="bbToolsBtn">${bbL("الأدوات","Tools")}</button>
    </div>
    <div class="bb-sheet" id="bbSheet" hidden>
      <div class="bb-sheet-head"><strong>${bbL("أدوات الحصة","Lesson tools")}</strong><button type="button" id="bbSheetClose">✕</button></div>
      <div class="bb-grid">
        <button type="button" data-widget="timer">${bbL("مؤقت","Timer")}</button>
        <button type="button" data-widget="picker">${bbL("اختيار طالب","Pick a student")}</button>
        <button type="button" data-widget="stars">${bbL("لوحة النجوم","Stars")}</button>
        <button type="button" data-widget="light">${bbL("إشارة المرور","Traffic light")}</button>
        <button type="button" data-widget="text">${bbL("نص","Text")}</button>
        <button type="button" data-widget="clock">${bbL("ساعة","Clock")}</button>
        <button type="button" data-widget="sound">${bbL("مقياس الصوت","Sound level")}</button>
        <button type="button" data-tool="line">${bbL("خط","Line")}</button>
        <button type="button" data-tool="rect">${bbL("مستطيل","Rectangle")}</button>
        <button type="button" data-tool="circle">${bbL("دائرة","Circle")}</button>
        
      </div>
      <div class="bb-colors"><span>${bbL("اللون","Colour")}</span>
        ${cols.map(c=>`<button type="button" data-color="${c}" style="background:${c}" class="${c==="#5E1A2C"?"on":""}"></button>`).join("")}
        <span style="margin-inline-start:6px">${bbL("حجم القلم","Brush")}</span><input type="range" id="boardSize" min="2" max="18" value="4">
      </div>
    </div>
  </div>`;
}
function wireBoard(root,opts){
  const canvas=root.querySelector("#whiteboard"); if(!canvas) return null;
  const ctx=canvas.getContext("2d");
  let strokes=Array.isArray(opts.strokes)?[...opts.strokes]:[];
  const local=opts.localKey?boardLocalLoad(opts.localKey):null;
  if(local&&local.strokes.length&&!strokes.length) strokes=[...local.strokes];
  let tool="pen", penColor="#5E1A2C", drawing=null, saveTimer=null;
  const statusEl=root.querySelector("#boardStatus");
  const setStatus=msg=>{ if(statusEl) statusEl.textContent=msg; };
  const drawStroke=st=>{ ctx.strokeStyle=st.color||"#5E1A2C"; ctx.fillStyle=st.color||"#5E1A2C";
    ctx.lineWidth=st.width||4; ctx.lineCap="round"; ctx.lineJoin="round";
    ctx.beginPath();
    if(st.tool==="line"){ ctx.moveTo(st.x1*canvas.width,st.y1*canvas.height); ctx.lineTo(st.x2*canvas.width,st.y2*canvas.height); ctx.stroke(); }
    else if(st.tool==="rect"){ ctx.strokeRect(st.x1*canvas.width,st.y1*canvas.height,(st.x2-st.x1)*canvas.width,(st.y2-st.y1)*canvas.height); }
    else if(st.tool==="circle"){ ctx.ellipse((st.x1+st.x2)/2*canvas.width,(st.y1+st.y2)/2*canvas.height,Math.abs(st.x2-st.x1)*canvas.width/2,Math.abs(st.y2-st.y1)*canvas.height/2,0,0,Math.PI*2); ctx.stroke(); }
    else if(Array.isArray(st.points)&&st.points.length===1){
      ctx.arc(st.points[0][0]*canvas.width,st.points[0][1]*canvas.height,Math.max(2,(st.width||4)/2),0,Math.PI*2); ctx.fill(); }
    else if(Array.isArray(st.points)){ st.points.forEach(([x,y],i)=>i?ctx.lineTo(x*canvas.width,y*canvas.height):ctx.moveTo(x*canvas.width,y*canvas.height)); ctx.stroke(); } };
  const redraw=()=>{ ctx.fillStyle="#fff"; ctx.fillRect(0,0,canvas.width,canvas.height); strokes.forEach(drawStroke); if(drawing) drawStroke(drawing); };
  redraw();
  const queueSave=()=>{ if(opts.localKey) boardLocalSave(opts.localKey,strokes);
    if(!opts.save) return;
    setStatus(bbL("جارٍ الحفظ…","Saving…"));
    clearTimeout(saveTimer);
    saveTimer=setTimeout(async()=>{ try{ await opts.save(strokes);
        setStatus(bbL("تم الحفظ ✓","Saved ✓")); }
      catch(err){ setStatus(bbL("تم الحفظ على هذا الجهاز فقط — تعذّر الحفظ على الخادم","Saved on this device only — server save failed")); } },600); };
  if(local&&local.strokes.length&&opts.save) queueSave();
  const setTool=k=>{ tool=k; root.querySelectorAll("[data-tool]").forEach(x=>x.classList.toggle("on",x.dataset.tool===k)); };
  if(opts.canEdit){
    root.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>{ setTool(b.dataset.tool); const sh=root.querySelector("#bbSheet"); if(sh) sh.hidden=true; });
    root.querySelectorAll("[data-color]").forEach(b=>b.onclick=()=>{ penColor=b.dataset.color;
      root.querySelectorAll("[data-color]").forEach(x=>x.classList.toggle("on",x===b));
      const dot=root.querySelector("#bbColorDot"); if(dot) dot.style.background=penColor; setTool("pen"); });
    const pos=e=>{ const r=canvas.getBoundingClientRect();
      return [Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))]; };
    const finish=()=>{ if(!drawing) return; strokes.push(drawing); drawing=null; redraw(); queueSave(); };
    canvas.addEventListener("pointerdown",e=>{ if(e.isPrimary===false||(e.pointerType==="mouse"&&e.button!==0)) return;
      e.preventDefault();
      try{ canvas.setPointerCapture(e.pointerId); }catch(_){}
      const [x,y]=pos(e);
      const color=tool==="eraser"?"#ffffff":penColor;
      const width=Number(root.querySelector("#boardSize")?.value||4)*(tool==="eraser"?4:1);
      drawing=["line","rect","circle"].includes(tool)?{tool,color,width,x1:x,y1:y,x2:x,y2:y}:{tool,color,width,points:[[x,y]]};
      redraw(); });
    canvas.addEventListener("pointermove",e=>{ if(!drawing) return; e.preventDefault();
      const evs=(e.getCoalescedEvents?e.getCoalescedEvents():[e]);
      for(const ev of evs){ const [x,y]=pos(ev);
        if(drawing.points) drawing.points.push([x,y]); else { drawing.x2=x; drawing.y2=y; } }
      redraw(); });
    canvas.addEventListener("pointerup",e=>{ e.preventDefault(); finish(); });
    canvas.addEventListener("pointercancel",finish);
    canvas.addEventListener("lostpointercapture",finish);
    canvas.addEventListener("contextmenu",e=>e.preventDefault());
    const undo=root.querySelector("#boardUndo"), clear=root.querySelector("#boardClear");
    if(undo) undo.onclick=()=>{ strokes.pop(); redraw(); queueSave(); };
    if(clear) clear.onclick=()=>{ strokes=[]; redraw(); queueSave(); };
    const sheet=root.querySelector("#bbSheet"), toolsBtn=root.querySelector("#bbToolsBtn");
    if(toolsBtn&&sheet){ toolsBtn.onclick=()=>{ sheet.hidden=!sheet.hidden; toolsBtn.classList.toggle("on",!sheet.hidden); };
      const sc=root.querySelector("#bbSheetClose"); if(sc) sc.onclick=()=>{ sheet.hidden=true; toolsBtn.classList.remove("on"); }; }
    const colorBtn=root.querySelector("#bbColorBtn");
    if(colorBtn&&sheet) colorBtn.onclick=()=>{ sheet.hidden=false; if(toolsBtn) toolsBtn.classList.add("on"); };
    const full=root.querySelector("#bbFull");
    if(full){ const card=root.querySelector(".bb-card")||root;
      full.onclick=()=>{ card.classList.toggle("bb-full"); full.textContent=card.classList.contains("bb-full")?"⤡":"⛶"; redraw(); }; }
    bbWidgets(root,opts);
  }
  return {getStrokes:()=>strokes,setStrokes:next=>{ strokes=Array.isArray(next)?next:[]; redraw(); }};
}
/* أدوات الحصة: أداة واحدة مفتوحة في وقت واحد فوق سطح الرسم */
function bbWidgets(root,opts){
  const host=root.querySelector("#bbWidgets"); if(!host) return;
  const names=(Array.isArray(opts.names)&&opts.names.length?opts.names:[bbL("الطالب","Student")]).filter(Boolean);
  const storeKey="turjuman-bbw-"+(opts.localKey||"t");
  let saved={}; try{ saved=JSON.parse(localStorage.getItem(storeKey)||"{}")||{}; }catch(_){ saved={}; }
  const persist=()=>{ try{ localStorage.setItem(storeKey,JSON.stringify(saved)); }catch(_){} };
  const closeAll=()=>{ host.innerHTML=""; };
  const closeBtn=()=>`<div class="bb-w-head"><strong></strong><button type="button" data-wclose>✕</button></div>`;
  const head=(title)=>`<div class="bb-w-head"><strong>${title}</strong><button type="button" data-wclose>✕</button></div>`;
  const wireClose=el=>{ const b=el.querySelector("[data-wclose]"); if(b) b.onclick=closeAll; };
  const openTimer=()=>{
    let left=600, total=600, tick=null, running=false;
    const el=document.createElement("div"); el.className="bb-widget bbw-timer";
    el.innerHTML=head(bbL("مؤقت التسميع","Recitation timer"))+
      `<div class="bb-time" data-t>10:00</div>
       <div class="bb-mini">${[1,3,5,10,15].map(m=>`<button type="button" data-min="${m}" class="${m===10?"on":""}">${m}</button>`).join("")}</div>
       <div class="bb-mini"><button type="button" data-go>${bbL("ابدأ","Start")}</button><button type="button" data-reset>${bbL("تصفير","Reset")}</button></div>`;
    host.innerHTML=""; host.appendChild(el); wireClose(el);
    const tEl=el.querySelector("[data-t]"), go=el.querySelector("[data-go]");
    const fmt=s=>{ s=Math.max(0,s); return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"); };
    const render=()=>{ tEl.textContent=fmt(left); tEl.classList.toggle("over",left<=0); };
    render();
    el.querySelectorAll("[data-min]").forEach(b=>b.onclick=()=>{ clearInterval(tick); running=false; go.textContent=bbL("ابدأ","Start");
      total=Number(b.dataset.min)*60; left=total; el.querySelectorAll("[data-min]").forEach(x=>x.classList.toggle("on",x===b)); render(); });
    go.onclick=()=>{ if(running){ clearInterval(tick); running=false; go.textContent=bbL("استئناف","Resume"); return; }
      running=true; go.textContent=bbL("إيقاف مؤقت","Pause");
      tick=setInterval(()=>{ left--; render(); if(left<=0){ clearInterval(tick); running=false; go.textContent=bbL("ابدأ","Start"); } },1000); };
    el.querySelector("[data-reset]").onclick=()=>{ clearInterval(tick); running=false; left=total; go.textContent=bbL("ابدأ","Start"); render(); };
  };
  const openPicker=()=>{
    const el=document.createElement("div"); el.className="bb-widget bbw-picker";
    el.innerHTML=head(bbL("اختيار طالب","Pick a student"))+
      `<div class="bb-pick" data-p>—</div><button type="button" class="btn small gold" data-pick>${bbL("اختر","Pick")}</button>`;
    host.innerHTML=""; host.appendChild(el); wireClose(el);
    const p=el.querySelector("[data-p]"), b=el.querySelector("[data-pick]");
    b.onclick=()=>{ b.disabled=true; let n=0;
      const spin=setInterval(()=>{ p.textContent=names[Math.floor(Math.random()*names.length)]; n++;
        if(n>12){ clearInterval(spin); p.textContent=names[Math.floor(Math.random()*names.length)]; b.disabled=false; } },90); };
  };
  const openStars=()=>{
    saved.stars=saved.stars||{};
    const el=document.createElement("div"); el.className="bb-widget bbw-stars";
    el.innerHTML=head(bbL("لوحة النجوم","Stars"))+names.map((nm,i)=>
      `<div class="bb-starrow"><b title="${esc(nm)}">${esc(nm)}</b><span class="bb-starbtns" data-i="${i}">${[1,2,3,4,5].map(k=>`<button type="button" data-k="${k}">★</button>`).join("")}</span></div>`).join("");
    host.innerHTML=""; host.appendChild(el); wireClose(el);
    const paint=()=>el.querySelectorAll("[data-i]").forEach(sp=>{ const nm=names[Number(sp.dataset.i)]; const c=Number(saved.stars[nm]||0);
      sp.querySelectorAll("[data-k]").forEach(b=>b.classList.toggle("on",Number(b.dataset.k)<=c)); });
    el.querySelectorAll("[data-i]").forEach(sp=>sp.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{
      const nm=names[Number(sp.dataset.i)], k=Number(b.dataset.k);
      saved.stars[nm]=Number(saved.stars[nm]||0)===k?k-1:k; persist(); paint(); }));
    paint();
  };
  const openLight=()=>{
    const el=document.createElement("div"); el.className="bb-widget bbw-light";
    el.innerHTML=head(bbL("إشارة المرور","Traffic light"))+`<button type="button" class="bb-light" data-l="g" title="${bbL("جاهز","Ready")}">✓</button>
      <button type="button" class="bb-light" data-l="y" title="${bbL("انتظر","Wait")}">!</button>
      <button type="button" class="bb-light" data-l="r" title="${bbL("توقف","Stop")}">✕</button>`;
    host.innerHTML=""; host.appendChild(el); wireClose(el);
    el.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{ el.querySelectorAll("[data-l]").forEach(x=>x.classList.toggle(x.dataset.l,b===x)); });
  };
  const openClock=()=>{
    const el=document.createElement("div"); el.className="bb-widget bbw-clock";
    el.innerHTML=head(bbL("الساعة","Clock"))+
      `<div class="bb-time" data-now dir="ltr">--:--</div><div class="bb-date" data-date></div>
       <div class="bb-mini"><button type="button" data-h12 class="on">12</button><button type="button" data-h24>24</button></div>`;
    host.innerHTML=""; host.appendChild(el); wireClose(el);
    let h12=true, tick=null;
    const nowEl=el.querySelector("[data-now]"), dateEl=el.querySelector("[data-date]");
    const paint=()=>{
      const d=new Date();
      let hh=d.getHours(); const mm=String(d.getMinutes()).padStart(2,"0"), ss=String(d.getSeconds()).padStart(2,"0");
      let suffix="";
      if(h12){ suffix=d.getHours()<12?bbL(" ص"," AM"):bbL(" م"," PM"); hh=hh%12||12; }
      nowEl.textContent=String(hh).padStart(2,"0")+":"+mm+":"+ss+suffix;
      try{ dateEl.textContent=d.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}); }catch(_){ dateEl.textContent=""; }
    };
    paint(); tick=setInterval(paint,1000);
    el.querySelectorAll("[data-h12],[data-h24]").forEach(b=>b.onclick=()=>{ h12=!!b.dataset.h12;
      el.querySelectorAll("[data-h12],[data-h24]").forEach(x=>x.classList.toggle("on",x===b)); paint(); });
    const kill=()=>{ if(tick){ clearInterval(tick); tick=null; } };
    const cb=el.querySelector("[data-wclose]"); if(cb) cb.addEventListener("click",kill);
    const mo=new MutationObserver(()=>{ if(!el.isConnected){ kill(); mo.disconnect(); } });
    mo.observe(host,{childList:true});
  };
  const openSound=()=>{
    const el=document.createElement("div"); el.className="bb-widget bbw-sound";
    el.innerHTML=head(bbL("مقياس الصوت","Sound level"))+
      `<div class="bb-meter"><i data-bar style="width:6%"></i></div>
       <div class="bb-meter-label" data-lvl>${bbL("اضغط تشغيل واسمح بالميكروفون","Press start and allow the microphone")}</div>
       <div class="bb-mini"><button type="button" data-mic>${bbL("تشغيل","Start")}</button></div>`;
    host.innerHTML=""; host.appendChild(el); wireClose(el);
    const bar=el.querySelector("[data-bar]"), lvl=el.querySelector("[data-lvl]"), btn=el.querySelector("[data-mic]");
    let ctx=null, stream=null, raf=null, on=false;
    const stop=()=>{ on=false; if(raf){ cancelAnimationFrame(raf); raf=null; }
      try{ if(stream){ stream.getTracks().forEach(x=>x.stop()); stream=null; } }catch(_){}
      try{ if(ctx){ ctx.close(); ctx=null; } }catch(_){}
      if(btn) btn.textContent=bbL("تشغيل","Start"); if(bar) bar.style.width="6%"; };
    const start=async()=>{
      try{
        stream=await navigator.mediaDevices.getUserMedia({audio:true});
        const AC=window.AudioContext||window.webkitAudioContext; ctx=new AC();
        const src=ctx.createMediaStreamSource(stream), an=ctx.createAnalyser(); an.fftSize=1024; src.connect(an);
        const buf=new Uint8Array(an.fftSize); on=true; btn.textContent=bbL("إيقاف","Stop");
        const loop=()=>{ if(!on) return; an.getByteTimeDomainData(buf);
          let sum=0; for(let i=0;i<buf.length;i++){ const v=(buf[i]-128)/128; sum+=v*v; }
          const rms=Math.sqrt(sum/buf.length), pct=Math.min(100,Math.round(rms*320));
          bar.style.width=Math.max(6,pct)+"%";
          bar.style.background=pct>72?"#B3261E":(pct>45?"#C8902F":"#2E7D32");
          lvl.textContent=pct>72?bbL("مرتفع — اخفض الصوت","Loud — lower the volume"):(pct>45?bbL("متوسط","Medium"):bbL("هادئ","Quiet"));
          raf=requestAnimationFrame(loop); };
        loop();
      }catch(err){
        lvl.textContent=bbL("لم يُسمح بالميكروفون — اسمح به من إعدادات المتصفح","Microphone not allowed — allow it in your browser settings");
      }
    };
    btn.onclick=()=>{ if(on) stop(); else start(); };
    const cb=el.querySelector("[data-wclose]"); if(cb) cb.addEventListener("click",stop);
    const mo=new MutationObserver(()=>{ if(!el.isConnected){ stop(); mo.disconnect(); } });
    mo.observe(host,{childList:true});
  };
  const openText=()=>{
    const el=document.createElement("div"); el.className="bb-widget bbw-text";
    el.innerHTML=head(bbL("نص على السبورة","Text on the board"))+
      `<textarea data-tx placeholder="${bbL("اكتب الآية أو الكلمة…","Type the verse or word…")}">${esc(saved.text||"")}</textarea>
       <div class="bb-mini"><button type="button" data-sz="-">−</button><button type="button" data-sz="+">+</button></div>`;
    host.innerHTML=""; host.appendChild(el); wireClose(el);
    const tx=el.querySelector("[data-tx]"), ov=root.querySelector("#bbText");
    let size=Number(saved.textSize||22);
    const paint=()=>{ ov.textContent=tx.value; ov.hidden=!tx.value.trim(); ov.style.fontSize=size+"px";
      saved.text=tx.value; saved.textSize=size; persist(); };
    tx.oninput=paint;
    el.querySelectorAll("[data-sz]").forEach(b=>b.onclick=()=>{ size=Math.min(44,Math.max(14,size+(b.dataset.sz==="+"?4:-4))); paint(); });
    paint();
  };
  root.querySelectorAll("[data-widget]").forEach(b=>b.onclick=()=>{
    const w=b.dataset.widget; const sh=root.querySelector("#bbSheet"); if(sh) sh.hidden=true;
    if(w==="timer") openTimer(); else if(w==="picker") openPicker(); else if(w==="stars") openStars();
    else if(w==="light") openLight(); else if(w==="text") openText();
    else if(w==="clock") openClock(); else if(w==="sound") openSound();
  });
  if(saved.text){ const ov=root.querySelector("#bbText"); if(ov){ ov.textContent=saved.text; ov.hidden=false; ov.style.fontSize=Number(saved.textSize||22)+"px"; } }
}
async function updateHomework(id,patch){
  if(DEMO){ const d=demoDb(); const h=(d.homework||[]).find(x=>x.id===id); if(h) Object.assign(h,patch); demoSave(d); return; }
  const {error}=await sb.from("homework").update(patch).eq("id",id); if(error) throw error;
}
/* lesson timer: the call runs on Meet/Zoom, so the teacher presses start and end here and the site keeps the exact minutes.
   Over 4 hours means "end" was forgotten: nothing is counted until the admin enters the minutes. */
const isTimed=l=>!!l&&!!l.started_at&&(l.status==="live"||l.status==="break");
const isLiveNow=l=>(l.status==="live"||l.status==="break")&&(!!l.started_at||Date.now()-new Date(l.starts_at).getTime()<4*3600000);
const secondsSince=iso=>iso?Math.max(0,(Date.now()-new Date(iso).getTime())/1000):0;
const elapsedSeconds=l=>Math.max(0,secondsSince(l.started_at)-Number(l.paused_seconds||0)-(l.status==="break"?secondsSince(l.paused_at):0));
const fmtClock=sec=>{ const x=Math.floor(sec), h=Math.floor(x/3600), m=Math.floor(x%3600/60), p=n=>String(n).padStart(2,"0"); return (h?h+":":"")+p(m)+":"+p(x%60); };
const startPatch=()=>({status:"live",started_at:new Date().toISOString(),paused_at:null,paused_seconds:0});
const pausePatch=()=>({status:"break",paused_at:new Date().toISOString()});
const resumePatch=l=>({status:"live",paused_at:null,paused_seconds:Math.round(Number(l.paused_seconds||0)+secondsSince(l.paused_at))});
function endPatch(l){ const patch={status:"ended",ended_at:new Date().toISOString(),paused_at:null,
  paused_seconds:Math.round(Number(l.paused_seconds||0)+(l.status==="break"?secondsSince(l.paused_at):0))};
  const sec=elapsedSeconds(l), mins=Math.max(1,Math.round(sec/60)); if(sec>=60&&mins<=240) patch.taught_minutes=mins;
  return patch; }
/* what the timer measured; the teacher reviews it and sends the duration to the administration, only sent minutes are paid */
const timedMinutes=l=>l&&l.started_at&&l.ended_at?Math.max(1,Math.round(((new Date(l.ended_at)-new Date(l.started_at))/1000-Number(l.paused_seconds||0))/60)):null;
const isUnsent=l=>l.status==="ended"&&!l.taught_minutes&&!!l.started_at&&!!l.ended_at;
function reviewHtml(l,noSend){ const ar=lang==="ar", m=timedMinutes(l);
  return `<div class="card lesson-review"><h3>⏹ ${ar?"انتهت الحصة، راجع المدة":"Lesson ended, check the duration"}</h3>
  <p>${fmtDT(l.started_at)} · ${ar?"حسب العدّاد":"Timer"}: <bdi>${m} ${ar?"دقيقة":"min"}</bdi></p>
  <label><span>${ar?"مدة الحصة بالدقائق (عدّلها إن لم تكن صحيحة)":"Lesson minutes (correct them if needed)"}</span><input type="number" min="1" max="240" step="1" inputmode="numeric" dir="ltr" data-review-minutes="${esc(l.id)}" value="${m<=240?m:""}"></label>
  ${noSend?"":`<div class="row"><button type="button" class="btn gold" data-send-minutes="${esc(l.id)}">${ar?"إرسال مدة الحصة للإدارة":"Send duration to administration"}</button></div>`}</div>`; }
let lessonTicker=null, cardTicker=null;
function tickLessonTimer(l){ clearInterval(lessonTicker); if(!isTimed(l)) return;
  const show=()=>{ const el=document.querySelector("[data-lesson-timer]"); if(el) el.textContent=fmtClock(elapsedSeconds(l)); else clearInterval(lessonTicker); };
  show(); if(l.status==="live") lessonTicker=setInterval(show,1000); }
/* contact the administration: the same two icons as the public footer, no text buttons */
function adminContactHtml(){
  const wa=String(CFG.WHATSAPP||"").replace(/[^0-9]/g,""), em=String(CFG.EMAIL||"").trim();
  const icon=label=>document.querySelector(`a.ce[aria-label="${label}"] svg`)?.outerHTML.replace(/wag/g,"wag-adm")||"";
  return `<div class="card admin-contact"><h3>${t().contactAdmin}</h3><div class="ac-row">
    ${wa?`<a class="ce" target="_blank" rel="noopener" href="https://wa.me/${wa}" aria-label="WhatsApp" title="WhatsApp">${icon("WhatsApp")}</a>`:""}
    ${em?`<a class="ce" href="mailto:${esc(em)}" aria-label="${t().email}" title="${t().email}">${icon("Gmail")}</a>`:""}
  </div></div>`;
}
async function updateLesson(id,patch){
  if(DEMO){ const d=demoDb(); const l=(d.lessons||[]).find(x=>x.id===id); if(!l) throw new Error(lang==="ar"?"الحصة غير موجودة":"Lesson not found"); Object.assign(l,patch); demoSave(d); return l; }
  const {data,error}=await sb.from("lessons").update(patch).eq("id",id).select("id,status");
  if(error) throw error;
  /* v98: an RLS-blocked update returns zero rows with NO error, so
     verify the row really changed (and to the requested status)
     instead of letting pause/end look like dead buttons. */
  if(!data||!data.length) throw new Error(lang==="ar"?"لم يتم التنفيذ: لا توجد صلاحية لتعديل هذه الحصة — أبلغ الإدارة":"Not saved: no permission to update this lesson — tell the administration");
  if(patch.status&&data[0].status!==patch.status) throw new Error(lang==="ar"?"لم تتغير حالة الحصة — حاول مرة أخرى أو أبلغ الإدارة":"Lesson status did not change — try again or tell the administration");
  return data[0];
}
/* lesson times are stored as one moment (UTC). Every screen shows the viewer's own
   time with the city name; each account's zone is read from the device at login. */
const MYTZ=(()=>{ try{ return Intl.DateTimeFormat().resolvedOptions().timeZone||"Asia/Riyadh"; }catch{ return "Asia/Riyadh"; } })();
const CITIES={"Asia/Riyadh":["الرياض","Riyadh"],"Africa/Cairo":["القاهرة","Cairo"],"Asia/Dubai":["دبي","Dubai"],"Asia/Qatar":["الدوحة","Doha"],"Asia/Kuwait":["الكويت","Kuwait"],"Asia/Bahrain":["المنامة","Manama"],"Asia/Muscat":["مسقط","Muscat"],"Asia/Amman":["عمّان","Amman"],"Asia/Beirut":["بيروت","Beirut"],"Asia/Damascus":["دمشق","Damascus"],"Asia/Baghdad":["بغداد","Baghdad"],"Asia/Jerusalem":["القدس","Jerusalem"],"Asia/Hebron":["الخليل","Hebron"],"Asia/Gaza":["غزة","Gaza"],"Asia/Aden":["عدن","Aden"],"Africa/Khartoum":["الخرطوم","Khartoum"],"Africa/Tripoli":["طرابلس","Tripoli"],"Africa/Tunis":["تونس","Tunis"],"Africa/Algiers":["الجزائر","Algiers"],"Africa/Casablanca":["الدار البيضاء","Casablanca"],"Europe/Istanbul":["إسطنبول","Istanbul"],"Europe/London":["لندن","London"],"Europe/Dublin":["دبلن","Dublin"],"Europe/Paris":["باريس","Paris"],"Europe/Berlin":["برلين","Berlin"],"Europe/Madrid":["مدريد","Madrid"],"Europe/Rome":["روما","Rome"],"Europe/Amsterdam":["أمستردام","Amsterdam"],"Europe/Brussels":["بروكسل","Brussels"],"Europe/Vienna":["فيينا","Vienna"],"Europe/Stockholm":["ستوكهولم","Stockholm"],"Europe/Moscow":["موسكو","Moscow"],"America/New_York":["نيويورك","New York"],"America/Chicago":["شيكاغو","Chicago"],"America/Denver":["دنفر","Denver"],"America/Los_Angeles":["لوس أنجلوس","Los Angeles"],"America/Toronto":["تورنتو","Toronto"],"America/Sao_Paulo":["ساو باولو","Sao Paulo"],"Asia/Karachi":["كراتشي","Karachi"],"Asia/Kolkata":["كولكاتا","Kolkata"],"Asia/Calcutta":["كولكاتا","Kolkata"],"Asia/Dhaka":["دكا","Dhaka"],"Asia/Jakarta":["جاكرتا","Jakarta"],"Asia/Kuala_Lumpur":["كوالالمبور","Kuala Lumpur"],"Asia/Singapore":["سنغافورة","Singapore"],"Australia/Sydney":["سيدني","Sydney"]};
const cityOf=tz=>(CITIES[tz]||[])[lang==="ar"?0:1]||String(tz||"").split("/").pop().replace(/_/g," ");
const fmtIn=(iso,tz,opt)=>{ const o=opt||{weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}; const loc=lang==="ar"?"ar-EG":"en-GB";
  try{ return new Intl.DateTimeFormat(loc,{...o,timeZone:tz||MYTZ}).format(new Date(iso)); }catch{ return new Intl.DateTimeFormat(loc,o).format(new Date(iso)); } };
const zoneTag=tz=>lang==="ar"?`بتوقيت ${cityOf(tz||MYTZ)}`:`${cityOf(tz||MYTZ)} time`;
const myTag=()=>lang==="ar"?`بتوقيتك (${cityOf(MYTZ)})`:`your time (${cityOf(MYTZ)})`;
const fmtDT=iso=>`${fmtIn(iso)} ${myTag()}`;
/* the same moment on the other person's clock; empty when it reads the same or the zone is unknown */
const otherClock=(iso,tz)=>tz&&fmtIn(iso,tz)!==fmtIn(iso)?`${fmtIn(iso,tz)} (${cityOf(tz)})`:"";
/* for messages: the reader's time (or the sender's when unknown), then the other side's */
const msgWhen=(iso,toTz,otherTz)=>{ const a=toTz||MYTZ; let out=`${fmtIn(iso,a)} ${zoneTag(a)}`;
  if(otherTz&&otherTz!==a&&fmtIn(iso,otherTz)!==fmtIn(iso,a)) out+=` / ${fmtIn(iso,otherTz)} ${zoneTag(otherTz)}`; return out; };
/* v254: منطقة الطالب الزمنية — من وقت الحجز نفسه، وإلا من بلد الإقامة */
function trialZone(r){
  const m=String((r&&r.message)||"").match(/^TimeZoneID:\s*([A-Za-z_+\-/]+)\s*$/mi);
  if(m&&m[1]&&m[1]!=="-"){ try{ new Intl.DateTimeFormat("en",{timeZone:m[1]}); return m[1]; }catch(_){} }
  const c=String((r&&r.country)||"").trim().toLowerCase();
  if(c){ for(const [tz,names] of Object.entries(COUNTRIES)){ if(names.some(n=>String(n).toLowerCase()===c)) return tz; } }
  return null;
}
/* v281 (Abu Aisha): the student's clock appears the moment a class is scheduled.
   Order of evidence: the zone stored on the profile (written when the student signs
   in), then the country on the student's file, then the country code of their phone,
   then the zone the booking form itself recorded. Signing in still overwrites it with
   the exact zone. Nothing here guesses a zone out of thin air: if every step fails the
   old placeholder is kept. */
const PHONE_TZ={"966":"Asia/Riyadh","971":"Asia/Dubai","974":"Asia/Qatar","965":"Asia/Kuwait","973":"Asia/Bahrain","968":"Asia/Muscat","962":"Asia/Amman","964":"Asia/Baghdad","967":"Asia/Aden","970":"Asia/Hebron","20":"Africa/Cairo","218":"Africa/Tripoli","216":"Africa/Tunis","213":"Africa/Algiers","212":"Africa/Casablanca","249":"Africa/Khartoum","222":"Africa/Nouakchott","252":"Africa/Mogadishu","90":"Europe/Istanbul","44":"Europe/London","353":"Europe/Dublin","33":"Europe/Paris","49":"Europe/Berlin","34":"Europe/Madrid","39":"Europe/Rome","31":"Europe/Amsterdam","32":"Europe/Brussels","41":"Europe/Zurich","43":"Europe/Vienna","46":"Europe/Stockholm","47":"Europe/Oslo","45":"Europe/Copenhagen","358":"Europe/Helsinki","48":"Europe/Warsaw","420":"Europe/Prague","36":"Europe/Budapest","40":"Europe/Bucharest","30":"Europe/Athens","7":"Europe/Moscow","380":"Europe/Kyiv","92":"Asia/Karachi","91":"Asia/Kolkata","880":"Asia/Dhaka","94":"Asia/Colombo","977":"Asia/Kathmandu","93":"Asia/Kabul","98":"Asia/Tehran","60":"Asia/Kuala_Lumpur","62":"Asia/Jakarta","63":"Asia/Manila","66":"Asia/Bangkok","84":"Asia/Ho_Chi_Minh","65":"Asia/Singapore","86":"Asia/Shanghai","81":"Asia/Tokyo","82":"Asia/Seoul","234":"Africa/Lagos","254":"Africa/Nairobi","27":"Africa/Johannesburg","256":"Africa/Kampala","233":"Africa/Accra","251":"Africa/Addis_Ababa","1":"America/New_York","61":"Australia/Sydney","64":"Pacific/Auckland"};
function tzFromPhone(v){
  let d=String(v||"").replace(/[^0-9]/g,"");
  if(!d) return null;
  if(d.startsWith("00")) d=d.slice(2);
  if(d.startsWith("0")&&d.length>9) d=d.slice(1);
  for(const len of [3,2,1]){ const p=d.slice(0,len); if(PHONE_TZ[p]) return PHONE_TZ[p]; }
  return null;
}
const tzOf=id=>{
  const u=ALL_USERS_CACHE.find(x=>String(x.id)===String(id))||{};
  if(u.timezone) return u.timezone;
  const st=(window.ALL_STUDENTS_CACHE||[]).find(x=>String(x.profile_id)===String(id))||null;
  const c=String(u.country||(st&&st.country)||"").trim().toLowerCase();
  if(c){ for(const [tz,names] of Object.entries(COUNTRIES)){ if(names.some(n=>String(n).toLowerCase()===c)) return tz; } }
  const byPhone=tzFromPhone(u.phone||(st&&st.contact_phone)||"");
  if(byPhone) return byPhone;
  const digits=v=>String(v||"").replace(/[^0-9]/g,"").replace(/^0+/,"");
  const mine=digits(u.phone||(st&&st.contact_phone)||"");
  const nm=String(u.full_name||(st&&st.full_name)||"").trim();
  const req=(window.ALL_REQUESTS||[]).find(r=>{
    const rd=digits(r.whatsapp||r.phone||"");
    return (mine&&rd&&(rd.endsWith(mine)||mine.endsWith(rd))) || (nm&&String(r.name||"").trim()===nm);
  });
  if(req){ let z=null; try{ z=(typeof trialZoneOf==="function"&&trialZoneOf(req))||null; }catch(_){} if(!z){ try{ z=trialZone(req); }catch(_){} } if(z) return z; }
  return null;
};
const COUNTRIES={"Asia/Riyadh":["السعودية","Saudi Arabia"],"Africa/Cairo":["مصر","Egypt"],"Asia/Dubai":["الإمارات","UAE"],"Asia/Qatar":["قطر","Qatar"],"Asia/Kuwait":["الكويت","Kuwait"],"Asia/Bahrain":["البحرين","Bahrain"],"Asia/Muscat":["عُمان","Oman"],"Asia/Amman":["الأردن","Jordan"],"Asia/Beirut":["لبنان","Lebanon"],"Asia/Damascus":["سوريا","Syria"],"Asia/Baghdad":["العراق","Iraq"],"Asia/Aden":["اليمن","Yemen"],"Africa/Khartoum":["السودان","Sudan"],"Africa/Tripoli":["ليبيا","Libya"],"Africa/Tunis":["تونس","Tunisia"],"Africa/Algiers":["الجزائر","Algeria"],"Africa/Casablanca":["المغرب","Morocco"],"Europe/Istanbul":["تركيا","Turkey"],"Europe/London":["بريطانيا","UK"],"Europe/Dublin":["أيرلندا","Ireland"],"Europe/Paris":["فرنسا","France"],"Europe/Berlin":["ألمانيا","Germany"],"Europe/Madrid":["إسبانيا","Spain"],"Europe/Rome":["إيطاليا","Italy"],"Europe/Amsterdam":["هولندا","Netherlands"],"Europe/Brussels":["بلجيكا","Belgium"],"Europe/Vienna":["النمسا","Austria"],"Europe/Stockholm":["السويد","Sweden"],"Europe/Moscow":["روسيا","Russia"],"America/New_York":["أمريكا","USA"],"America/Chicago":["أمريكا","USA"],"America/Denver":["أمريكا","USA"],"America/Los_Angeles":["أمريكا","USA"],"America/Toronto":["كندا","Canada"],"America/Sao_Paulo":["البرازيل","Brazil"],"Asia/Karachi":["باكستان","Pakistan"],"Asia/Kolkata":["الهند","India"],"Asia/Calcutta":["الهند","India"],"Asia/Dhaka":["بنغلاديش","Bangladesh"],"Asia/Jakarta":["إندونيسيا","Indonesia"],"Asia/Kuala_Lumpur":["ماليزيا","Malaysia"],"Asia/Singapore":["سنغافورة","Singapore"],"Australia/Sydney":["أستراليا","Australia"]};
const placeOf=tz=>{ const c=(COUNTRIES[tz]||[])[lang==="ar"?0:1]; return c&&c!==cityOf(tz)?`${cityOf(tz)}${lang==="ar"?"، ":", "}${c}`:cityOf(tz); };
const SHORT={weekday:"long",hour:"numeric",minute:"2-digit"};
/* one moment on both clocks: the viewer's and the other side's (student for staff, teacher for the student) */
function dual(iso,s,opt){ const ar=lang==="ar", staff=me&&(me.role==="teacher"||me.role==="admin"), tz=staff?tzOf(s&&s.profile_id):null;
  const box=(label,value)=>`<span class="tz-box"><small>${esc(label)}</small><b>${esc(value)}</b></span>`;
  if(!staff) return `<span class="tz2 one">${box(`${ar?"توقيتك":"Your time"} · ${placeOf(MYTZ)}`,fmtIn(iso,MYTZ,opt))}</span>`;
  return `<span class="tz2">${box(`${ar?"توقيتك":"Your time"} · ${placeOf(MYTZ)}`,fmtIn(iso,MYTZ,opt))}${box((ar?"توقيت الطالب":"Student's time")+(tz?` · ${placeOf(tz)}`:""), tz?fmtIn(iso,tz,opt):(ar?"يظهر بعد دخول الطالب إلى حسابه":"Shows after the student signs in"))}</span>`; }
/* the weekly pattern of a list of dates, one two-clock line per weekday and time */
const weeklyDual=(list,s)=>[...new Map(list.map(x=>[`${x.getDay()}-${x.getHours()}-${x.getMinutes()}`,x])).values()].map(x=>dual(x,s,SHORT)).join("");
const WEEKDAYS=()=>lang==="ar"?["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"]:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
/* lessons a month for this student (set from the package); the smallest package until set */
const quotaOf=s=>Number(s&&s.lessons_per_month)||8;
const upcomingOf=(ls,id)=>(ls||[]).filter(l=>l.student_id===id&&l.status==="scheduled"&&new Date(l.starts_at)>Date.now());
/* the next `count` dates on the picked weekdays at one wall-clock time, in this device's zone */
function weeklySlots(days,time,from,count,taken){ if(!days.length||!time||!from||count<1) return [];
  const [y,m,d]=from.split("-").map(Number), [h,mi]=time.split(":").map(Number), out=[];
  for(let i=0;i<400&&out.length<count;i++){ const at=new Date(y,m-1,d+i,h,mi); if(days.includes(at.getDay())&&at>Date.now()&&!(taken&&taken.has(at.getTime()))) out.push(at); }
  return out; }
async function saveRequest(id,patch){ if(DEMO){ const d=demoDb(); const r=(d.requests||[]).find(x=>x.id===id); if(r) Object.assign(r,patch); demoSave(d); return; }
  const {error}=await sb.from("schedule_requests").update(patch).eq("id",id); if(error) throw error; }
async function addLessonRows(rows){ if(DEMO){ const d=demoDb(); rows.forEach((r,i)=>d.lessons.push({id:"x"+Date.now()+"-"+i,...r})); demoSave(d); return; }
  const {error}=await sb.from("lessons").insert(rows); if(error) throw error; }
/* remember this account's zone; never while the admin is viewing as someone else */
async function rememberZone(users){ if(VIEW_AS||!me) return; const u=users.find(x=>x.id===me.id); if(!u||u.timezone===MYTZ) return; u.timezone=MYTZ;
  try{ if(DEMO){ const d=demoDb(); const x=d.users.find(k=>k.id===me.id); if(x) x.timezone=MYTZ; demoSave(d); } else await sb.rpc("set_my_timezone",{tz:MYTZ}); }catch(_){} }
/* v251: كل نداءات دالة الإدارة تمرّ من هنا — نجدد الجلسة أولًا ونرسل الرمز صراحةً،
   حتى لا تفشل بـ«Not signed in» بعد انتهاء صلاحية الرمز */
/* v261 (Abu Aisha 2026-12-31 «مش عاوز يحصل كده»): the session is kept
   alive in the background and every privileged call refreshes then
   retries silently, so a session error never reaches the page. */
let __kaTimer=null, __lastRefresh=0, __refreshing=null;
let __authDead=false;
async function refreshNow(force){
  if(__refreshing) return __refreshing;
  if(!force && Date.now()-__lastRefresh<60000) return true;
  __refreshing=(async()=>{ try{ const {data,error}=await sb.auth.refreshSession(); __lastRefresh=Date.now();
      const ok=!error&&!!(data&&data.session);
      /* v277: a refresh that comes back with no session at all means the stored
         token is dead — retrying the same call can never succeed */
      __authDead=!ok;
      return ok; }catch(_){ __authDead=true; return false; } })();
  const r=await __refreshing; __refreshing=null; return r;
}
async function ensureSession(minMs){
  const gap=minMs||180000;
  try{
    const g=await sb.auth.getSession(); const se=g&&g.data&&g.data.session;
    if(se && (!se.expires_at || se.expires_at*1000-Date.now()>gap)) return se;
    await refreshNow(true);
    const g2=await sb.auth.getSession(); return (g2&&g2.data&&g2.data.session)||null;
  }catch(_){ return null; }
}
function startKeepAlive(){ stopKeepAlive(); if(DEMO||!me) return;
  __kaTimer=setInterval(()=>{ if(document.hidden) return; refreshNow(true); }, 9*60*1000); }
function stopKeepAlive(){ if(__kaTimer){ clearInterval(__kaTimer); __kaTimer=null; } }
document.addEventListener("visibilitychange",()=>{ if(!document.hidden && me && !DEMO){ startKeepAlive(); } });
window.addEventListener("focus",()=>{ if(me && !DEMO) startKeepAlive(); });
window.addEventListener("online",()=>{ if(me && !DEMO) startKeepAlive(); });
/* v266: an auth hiccup must NEVER sign the user out — the admin lost his
   session while creating a teacher account. We keep the session, refresh,
   retry, and if it still fails we just say the action did not go through. */
function softAuthError(){
  const ar=lang==="ar";
  /* v277 (Abu Aisha 2027-01-01): when the stored session is dead the old text
     («أعد المحاولة بعد لحظات») sent him round in circles — retrying can never
     work until he signs in again, so the message says exactly that. */
  const e=new Error(__authDead
    ? (ar?"انتهت جلستك على هذا الجهاز — سجّل الخروج ثم سجّل الدخول من جديد، وبعدها أعد المحاولة":"Your session on this device has ended — sign out, sign in again, then retry")
    : (ar?"تعذّر إتمام العملية الآن — أعد المحاولة بعد لحظات":"That did not go through — please try again in a moment"));
  e.sessionDead=!!__authDead;
  return e;
}
async function invokeAdminFn(body){
  const attempt=async()=>{
    const se=await ensureSession();
    const token=(se&&se.access_token)||"";
    if(!token) return {retry:true,res:null};
    const res=await sb.functions.invoke("admin-create-user",{body,headers:{Authorization:"Bearer "+token}});
    const msg=[res&&res.error&&res.error.message,res&&res.data&&res.data.error].filter(Boolean).join(" ");
    const ctx=res&&res.error&&res.error.context;
    const st=(ctx&&(ctx.status||ctx.statusCode))||0;
    const authy = st===401 || /401|jwt|token|not signed in|unauthor|expired/i.test(msg);
    if(res&&res.error && authy) return {retry:true,res};
    return {retry:false,res};
  };
  let out=await attempt();
  if(out.retry){
    await refreshNow(true);
    out=await attempt();
    if(out.retry){ await refreshNow(true); out=await attempt(); }
    if(out.retry) throw softAuthError();
  }
  if(!out.res) throw softAuthError();
  return out.res;
}
async function createAccount(payload){
  if(DEMO){
    const d=demoDb();
    if(d.users.some(u=>u.username===payload.username)) throw new Error("Username already exists");
    const id="u-"+Date.now();
    d.users.push({id,username:payload.username,password:payload.password,role:payload.role,full_name:payload.full_name,active:true,email:payload.email||null,phone:payload.phone||null});
    if(payload.role==="student") d.students.push({id:"s-"+Date.now(),profile_id:id,full_name:payload.full_name,age:payload.age,age_group:ageGroupOf(payload.age),country:payload.country,course:payload.course,teacher_id:payload.teacher_id||null,parent_id:payload.parent_id||null,start_date:new Date().toISOString().slice(0,10),status:payload.status||"active",contact_method:payload.contact_method||null,contact_email:payload.contact_email||payload.email||null,contact_phone:payload.contact_phone||payload.phone||null});
    demoSave(d); return;
  }
  const {data,error}=await invokeAdminFn(payload);
  const arErr=m=>{ const x=String(m||"");
    if(/already.*regist|already exists|duplicate/i.test(x)) return lang==="ar"?"هذا الحساب موجود مسبقًا بنفس اسم المستخدم — غيّر البريد الإلكتروني أو احذف الحساب القديم أولًا":"An account with this username already exists — change the email or delete the old account first";
    if(/password/i.test(x)) return lang==="ar"?"الرقم السري مرفوض: يجب أن يتكون من 8 خانات على الأقل":"Password rejected: at least 8 characters";
    if(/invalid username/i.test(x)) return lang==="ar"?"اسم المستخدم المشتق غير صالح — جرّب بريدًا بحروف إنجليزية":"Derived username is invalid — try an email with Latin letters";
    if(/not signed in|jwt|token|unauthor/i.test(x)) return lang==="ar"?"انتهت جلستك في الموقع — سجّل الخروج ثم الدخول من جديد وأعد المحاولة":"Your session has ended — sign out, sign in again and retry";
    if(/admins only/i.test(x)) return lang==="ar"?"هذا الإجراء للإدارة فقط":"This action is for the administration only";
    return x; };
  if(error){ let msg=error.message; try{ const j=await error.context.json(); if(j?.error) msg=j.error; }catch(_){} throw new Error(arErr(msg)); }
  if(data?.error) throw new Error(arErr(data.error));
  /* v84: never show "account created" unless the function confirms
     the auth login account and profile really exist. */
  if(!data?.ok||!data?.profile_id) throw new Error(lang==="ar"?"لم يتأكد إنشاء حساب الدخول — لم يُنشأ الحساب، حاول مرة أخرى":"Login account creation was not confirmed — the account was not created, try again");
  return data;
}

/* ---------- views ---------- */
/* A refresh keeps a signed-in user where they were: browsing the site stays on the site. */
let stayPublic=sessionStorage.getItem("turjuman-view")==="public";
function resumeView(){ if(stayPublic) showPublic(); else showApp(); renderPortal(); }
function showPublic(){ if(me){ stayPublic=true; sessionStorage.setItem("turjuman-view","public"); } $("#publicView").classList.remove("hidden"); $("#appView").classList.add("hidden");
  $("#loginBtn").classList.toggle("hidden",!!me); $("#logoutBtn").classList.toggle("hidden",!me); }
function showApp(){ stayPublic=false; sessionStorage.removeItem("turjuman-view"); $("#publicView").classList.add("hidden"); $("#appView").classList.remove("hidden");
  $("#loginBtn").classList.add("hidden"); $("#logoutBtn").classList.remove("hidden");
  $("#roleLabel").textContent=t().roles[me.role]; $("#welcomeTitle").textContent=`${t().welcome}${lang==="ar"?"،":","} ${me.full_name}`;
  $("#modeNote").textContent=DEMO?t().demoMode:t().liveMode; window.scrollTo(0,0); if(!VIEW_AS) showPhoto(); }
$("#logoutBtn").onclick=logout;
/* One sign-in for everyone (Abu Aisha, 2026-12-28): a single form —
   username + password — and each person is routed automatically to
   their own section by their registered role (site owner/admin,
   teacher, student, parent). No portal choice, and no remembered
   username is pre-filled, so nobody's account (least of all the
   admin's) is ever put into the fields for the next person. */
function openLogin(){
  const form=$("#loginForm"), user=$("#loginUsername"), pass=$("#loginPassword");
  form.setAttribute("name","login"); form.setAttribute("action","#login");
  user.name="username"; user.setAttribute("autocomplete","username");
  pass.name="password"; pass.setAttribute("autocomplete","current-password");
  ["admin","teacher","student","parent","general"].forEach(r=>localStorage.removeItem("turjuman-login-username-"+r));
  user.value=""; pass.value="";
  const title=$("#loginTitle"); if(title) title.textContent=t().loginTitle;
  $("#loginError").textContent=""; $("#loginDialog").showModal();
  user.focus(); }
function loginEntry(e){ if(e) e.preventDefault();
  if(me){ showApp(); renderPortal(); } else openLogin(); }
$("#loginBtn").onclick=loginEntry;
const heroLogin=$("#heroLoginBtn"); if(heroLogin) heroLogin.onclick=loginEntry;
const navLogin=$("#navLogin"); if(navLogin) navLogin.onclick=loginEntry;
/* side menu: a shortcut to the signed-in user's own section */
/* v196: side-menu shortcuts. Each role gets the few things it needs most,
   right in the slide-in menu, plus the next class with a countdown and a
   start button that wakes up when the class time comes. */
function scRow(icon,label,act,badge){ return `<button type="button" class="sc-row" data-sc="${act}"><span class="sc-i">${icon}</span><span class="sc-l">${esc(label)}</span>${badge||""}<span class="sc-ch">‹</span></button>`; }
/* v267: Arabic plural for the trial-request badge — طلب / طلبين / طلبات */
const trialPlural=(n,ar)=> n<=0?"":(ar?(n===1?"طلب":n===2?"طلبين":n+" طلبات"):(n===1?"1 request":n+" requests"));
let TRIALS_PENDING=null;
function scTrialsBadgeHtml(ar){
  const n=TRIALS_PENDING;
  if(n==null) return '<span id="scTrialsBadge" class="chip" style="background:#B3261E;color:#fff;font-size:12px;padding:2px 9px;border-radius:999px">…</span>';
  const txt=trialPlural(n,ar);
  return txt?`<span id="scTrialsBadge" class="chip" style="background:#B3261E;color:#fff;font-size:12px;padding:2px 9px;border-radius:999px">${esc(txt)}</span>`:`<span id="scTrialsBadge" style="display:none"></span>`;
}
const SC_IC={play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="M10 9.2l5 2.8-5 2.8z" fill="currentColor" stroke="none"/></svg>',cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18"/></svg>',
 money:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="6" width="20" height="12" rx="3"/><circle cx="12" cy="12" r="2.6"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.6"/><path d="M4 20c.6-4 3.9-6 8-6s7.4 2 8 6"/></svg>',
 report:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg>',
 out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 8l-4 4 4 4M6 12h9"/></svg>',
 refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1"/><path d="M20.5 4.5V10h-5.4"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z"/><path d="M8 7h8M8 11h8"/></svg>',
 users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c.5-3.6 3.2-5.4 6.5-5.4s6 1.8 6.5 5.4"/><path d="M16 5.2a3 3 0 0 1 0 5.6"/><path d="M17.5 14.8c2.2.5 3.7 2.2 4 5.2"/></svg>',
 gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="9" width="18" height="11" rx="2"/><path d="M3 13h18M12 9v11"/><path d="M12 9c-1.6 0-4.5-.6-4.5-2.8A2.2 2.2 0 0 1 12 5.2 2.2 2.2 0 0 1 16.5 6.2C16.5 8.4 13.6 9 12 9z"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17l-5.2 2.7 1-5.8L3.5 9.8l5.9-.9z"/></svg>'};
let scTimer=null;
async function renderMenuSc(){
  const box=document.getElementById("menuSc"); if(!box) return; box.innerHTML="";
  if(scTimer){ clearInterval(scTimer); scTimer=null; }
  if(!me){ /* v308: the sign-in row sits where the sign-out row sits for a signed-in user */
    const _ar=lang==="ar"; const b=document.createElement("button"); b.type="button"; b.className="sc-row"; b.id="scLogin";
    b.innerHTML=`<span class="sc-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3"/><path d="M15 8l4 4-4 4M19 12H10"/></svg></span><span class="sc-l">${_ar?"تسجيل الدخول":"Sign in"}</span><span class="sc-ch">‹</span>`;
    b.onclick=()=>{ scClose(); loginEntry(); };
    box.appendChild(b); return; }
  const ar=lang==="ar", L=(a,e)=>ar?a:e, rows=[];
  if(me.role==="admin"){
    /* v274 (Abu Aisha 2026-12-31): his order — the three class lists first, then
       accounts, settings, the schedule, then pay. The requests row stays above
       «الحصص التجريبية» because a request and a scheduled trial class are two
       different stages of the same flow. */
    rows.push(scRow(SC_IC.cal,L("مواعيد اليوم","Today's classes"),"today"));
    rows.push(scRow(SC_IC.report,L("طلبات الحصص التجريبية","Trial class requests"),"trials",scTrialsBadgeHtml(ar)));
    rows.push(scRow(SC_IC.star,L("الحصص التجريبية","Trial classes"),"trialclasses"));
    rows.push(scRow(SC_IC.gift,L("الحصص المجانية","Free classes"),"free"));
    rows.push(scRow(SC_IC.users,L("حصص المشتركين","Subscribers' classes"),"subs"));
    rows.push(scRow(SC_IC.user,L("إنشاء الحسابات","New accounts"),"create"));
    rows.push(scRow(SC_IC.book,L("مكتبة المعلم","Teacher library"),"library"));
    rows.push(scRow(SC_IC.gear,L("إعدادات الموقع","Site settings"),"settings"));     rows.push(scRow(SC_IC.play,L("فيديوهات شرح المنصة","Platform explainer videos"),"tutvideos"));
    rows.push(scRow(SC_IC.cal,L("جدولة الحصص","Class schedule"),"schedule"));
    rows.push(scRow(SC_IC.money,L("الحساب المالي والرواتب","Teacher pay"),"pay"));
    rows.push(scRow(SC_IC.out,L("تسجيل الخروج","Sign out"),"logout"));
  } else if(me.role==="teacher"){
    rows.push(scRow(SC_IC.cal,L("مواعيد حصصي","My schedule"),"schedule"));
    rows.push(scRow(SC_IC.book,L("مكتبة المعلم","Teacher library"),"library"));
    rows.push(scRow('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 8.5h4M7 12h7"/></svg>',L("السبورة","Board"),"board"));
    rows.push(scRow(SC_IC.report,L("تقارير حصصي","My reports"),"reports"));
    rows.push(scRow(SC_IC.money,L("حسابي المالي","My pay"),"finance"));
    rows.push(scRow(SC_IC.out,L("تسجيل الخروج","Sign out"),"logout"));
  } else if(me.role==="student"){
    rows.push(scRow(SC_IC.cal,L("مواعيد حصصي","My schedule"),"schedule"));
    rows.push(scRow(SC_IC.book,L("باقتي وتجديدها","My package"),"package"));
    rows.push(scRow(SC_IC.out,L("تسجيل الخروج","Sign out"),"logout"));
  } else return;
  const next=(me.role==="teacher"||me.role==="student")?`<div id="scNext" class="sc-next"><p class="muted small">${L("جارٍ تحديد الحصة القادمة…","Finding your next class…")}</p></div>`:"";
  box.innerHTML=next+`<div class="sc-list">${rows.join("")}</div>`;
  /* v267: the trial-request badge counts the requests still waiting for a teacher */
  if(me.role==="admin"){
    if(TRIALS_PENDING==null && Array.isArray(window.ADMIN_TRIALS_PENDING)) TRIALS_PENDING=window.ADMIN_TRIALS_PENDING;
    const paint=()=>{ const el=document.getElementById("scTrialsBadge"); if(!el) return;
      const txt=trialPlural(TRIALS_PENDING,ar);
      if(txt){ el.textContent=txt; el.style.display=""; } else { el.style.display="none"; } };
    paint();
    (async()=>{ try{
        let rows=[];
        if(DEMO){ rows=(demoDb().trials||[]); }
        else { const {data}=await sb.from("trial_requests").select("id,status,message"); rows=data||[]; }
        const list=rows.filter(r=>(!r.status||r.status==="new")&&!String(r.message||"").includes("متابعة مجانية"));
        TRIALS_PENDING=list.length; paint();
      }catch(_){} })();
  }
  /* v213: one delegated handler — rows re-render, taps still land */
  if(!box.dataset.scWired){ box.dataset.scWired="1";
    box.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-sc]"); if(!b) return;
      e.preventDefault(); scGo(b.dataset.sc); }); }
  if(next) renderScNext();
}
async function scNextLesson(){
  const now=Date.now()-10*60000;
  const pick=ls=>(ls||[]).filter(l=>l.status==="scheduled"&&new Date(l.starts_at).getTime()>now).sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at))[0]||null;
  if(me.role==="teacher") return pick(ALL_LESSONS_CACHE.filter(l=>l.teacher_id===me.id));
  if(me.role==="student"){
    let sid=null;
    try{ if(DEMO){ sid=(demoDb().students||[]).find(s=>s.profile_id===me.id)?.id; }
      else { const {data}=await sb.from("students").select("id").eq("profile_id",me.id).limit(1); sid=data&&data[0]&&data[0].id; } }catch(_){}
    if(!sid) return null;
    if(ALL_LESSONS_CACHE.length) return pick(ALL_LESSONS_CACHE.filter(l=>l.student_id===sid));
    try{ const {data}=await sb.from("lessons").select("id,student_id,starts_at,status,meet_url").eq("student_id",sid); return pick(data); }catch(_){ return null; }
  }
  return null;
}
async function renderScNext(){
  const box=document.getElementById("scNext"); if(!box) return;
  const ar=lang==="ar", L=(a,e)=>ar?a:e;
  const l=await scNextLesson();
  if(!box.isConnected) return;
  if(!l){ box.innerHTML=`<p class="muted small">${L("لا توجد حصة قادمة مجدولة.","No class scheduled yet.")}</p>`; return; }
  const st=new Date(l.starts_at), dur=10*60000;
  const tick=()=>{
    const el=document.getElementById("scCd"); if(!el) return;
    const left=st.getTime()-Date.now();
    if(left<=0){ el.textContent=L("بدأ وقت الحصة","Class time now"); const b=document.getElementById("scStart"); if(b){ b.disabled=false; b.classList.remove("off"); } return; }
    const m=Math.floor(left/60000), s=Math.floor(left%60000/1000);
    el.textContent=(m>59?`${Math.floor(m/60)}:${String(m%60).padStart(2,"0")}:${String(s).padStart(2,"0")}`:`${m}:${String(s).padStart(2,"0")}`);
  };
  const ready=st.getTime()-Date.now()<=0;
  box.innerHTML=`<div class="sc-next-head"><span class="sc-badge">${L("الحصة القادمة","Next class")}</span><span id="scCd" class="sc-cd">--:--</span></div>
    <strong class="sc-when">${esc(fmtDT(l.starts_at))}</strong>
    <button type="button" id="scStart" class="btn gold sc-start ${ready?"":"off"}" ${ready?"":"disabled"}>▶ ${L("ابدأ الحصة","Start class")}</button>`;
  const b=document.getElementById("scStart"); if(b) b.onclick=()=>scStart(l);
  tick(); scTimer=setInterval(tick,1000);
}
function scClose(){ const d=document.getElementById("sideMenu"); if(d) d.close(); if(scTimer){ clearInterval(scTimer); scTimer=null; } }
/* v202: a menu row must visibly take you somewhere — close the menu, open the
   section, then scroll it into view so the screen actually moves */
/* v218: give every menu tap an unmistakable result — the section flashes gold
   and a short line names it, so an empty or short section still answers the tap */
function ensureNotEmpty(el){
  if(!el) return;
  try{ if(el.dataset.emptyNote==="1") return;
    const txt=(el.innerText||"").replace(/\s+/g," ").trim();
    if(txt.length<40){ el.dataset.emptyNote="1";
      const p=document.createElement("p"); p.className="muted empty-note"; p.style.marginTop="10px";
      p.textContent=lang==="ar"?"لا توجد بيانات في هذا القسم بعد.":"There is nothing in this section yet.";
      el.appendChild(p); } }catch(_){}
}
function flashSection(el){
  if(!el) return;
  try{ el.classList.remove("sec-flash"); void el.offsetWidth; el.classList.add("sec-flash");
    setTimeout(()=>el.classList.remove("sec-flash"),1600); }catch(_){}
}
function navToast(txt){
  try{ let t=document.getElementById("navToast");
    if(!t){ t=document.createElement("div"); t.id="navToast";
      t.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:24px;z-index:100000;background:#5E1A2C;color:#F7E6BC;font-weight:700;font-size:14px;padding:10px 16px;border-radius:10px;border:1px solid #C8902F;box-shadow:0 10px 22px rgba(0,0,0,.3);opacity:0;transition:opacity .18s ease";
      document.body.appendChild(t); }
    t.textContent=txt; t.style.opacity="1"; clearTimeout(t._h); t._h=setTimeout(()=>{ t.style.opacity="0"; },1800); }catch(_){}
}
function alignSection(el){ if(!el) return;
  try{ el.scrollIntoView({block:"start",behavior:"auto"}); }catch(_){}
  try{ const top=el.getBoundingClientRect().top;
    if(Math.abs(top-70)>40) window.scrollTo(0,Math.max(0,top+window.scrollY-70)); }catch(_){}
}
function scScroll(sel,delay){
  /* v213: deterministic — close the menu once, then align the section four
     times over ~1.4s so a late render or a layout shift cannot leave it off
     screen. No dialog-event race, no dependence on which fires first. */
  let n=0;
  const tick=()=>{ const el=document.querySelector(sel); if(el){ alignSection(el); if(n===1) flashSection(el); if(n===3) ensureNotEmpty(el); } if(++n<4) setTimeout(tick,350); };
  setTimeout(()=>{ const d=document.getElementById("sideMenu"); if(d&&d.open){ try{ d.close(); }catch(_){} } tick(); }, delay||150);
}
/* v268 (Abu Aisha 2026-12-31 «زرار ريفريش ... يكون زي سهم لافف»): one tap
   drops the old build — service worker, caches and the cached page — and
   reloads on the newest version. */
async function hardRefresh(){
  try{ const rs=await navigator.serviceWorker.getRegistrations(); for(const r of rs){ try{ await r.unregister(); }catch(_){} } }catch(_){}
  try{ const ks=await caches.keys(); for(const k of ks){ try{ await caches.delete(k); }catch(_){} } }catch(_){}
  try{ const u=new URL(location.href); u.searchParams.set("v",String(Date.now())); location.replace(u.toString()); }
  catch(_){ location.reload(true); }
}
function scGo(act){
  if(!me){ navToast(lang==="ar"?"سجّل الدخول مرة أخرى من فضلك":"Please sign in again"); return; }
  const now=Date.now();
  if(scGo._a===act && now-(scGo._t||0)<400) return;
  scGo._a=act; scGo._t=now;
  const ar=lang==="ar";
  const LABEL={today:["مواعيد اليوم","Today's classes"],pay:["الحساب المالي","Teacher pay"],create:["إنشاء الحسابات","New accounts"],settings:["إعدادات الموقع","Site settings"],schedule:["جدولة الحصص","Class schedule"],trialclasses:["الحصص التجريبية","Trial classes"],free:["الحصص المجانية","Free classes"],subs:["حصص المشتركين","Subscribers' classes"],library:["مكتبة المعلم","Teacher library"],reports:["التقارير","Reports"],finance:["راتبي","My pay"],package:["باقتي","My package"]};
  if(LABEL[act]) navToast((lang==="ar"?"فتح: ":"Opened: ")+LABEL[act][lang==="ar"?0:1]);
  if(act==="refresh"){ scClose(); hardRefresh(); return; }
  if(act==="logout"){ scClose(); logout(); return; }
  if(me.role==="admin"){
    scClose();
    /* v207: use the real admin nav button, so the section is opened exactly the
       way the page's own tabs open it (same visibility rules), then align it */
    /* v318: a side-menu row must land on its section even when the page's own tab
       click is swallowed (iOS can drop a click while the menu dialog is closing).
       If the tab did not open the section, show it directly; and keep re-asserting
       the section for ~1.5s so a late render cannot leave the tap looking dead. */
    const forceShow=(key)=>{ adminNavKey=key; selectedStudent=null;
      const det=document.getElementById("studentDetail"); if(det) det.innerHTML="";
      let secs=[key]; try{ if(typeof secsOf==="function") secs=secsOf(key); }catch(_){}
      document.querySelectorAll("[data-admin-sec]").forEach(el=>el.classList.toggle("hidden",secs.indexOf(el.dataset.adminSec)<0));
      const el=document.querySelector('[data-admin-sec="'+key+'"]');
      if(el){ try{ el.scrollIntoView({block:"start"}); }catch(_){ try{ window.scrollTo(0,el.offsetTop||0); }catch(__){} } } };
    /* v319: the menu owns its navigation. It opens the section itself first, then
       taps the page's own tab only for that tab's side effects. It no longer waits
       on a simulated click or a retry timer, so a lost click, a re-render or a slow
       phone can no longer leave a row looking dead. */
    const openAdmin=(key)=>{ adminNavKey=key;
      const shown=()=>{ const el=document.querySelector('[data-admin-sec="'+key+'"]'); return !!el && !el.classList.contains("hidden"); };
      forceShow(key); scScroll('[data-admin-sec="'+key+'"]');
      try{ const nb=document.querySelector('[data-admin-nav="'+key+'"]');
        if(nb){ const det=nb.closest("details"); if(det) det.open=true; nb.click(); } }catch(_){}
      [400,1200,2500,4000].forEach(t=>setTimeout(()=>{ if(!shown()) forceShow(key); },t)); };
    if(act==="today"){ /* v216: «مواعيد اليوم» has no tab button, and the dashboard
        re-renders itself right after opening — re-assert its section so the tap
        always lands somewhere visible */
      adminNavKey="stats"; showAdmin("stats");
      const pin=()=>{ document.querySelectorAll("[data-admin-sec]").forEach(el=>el.classList.toggle("hidden",el.dataset.adminSec!=="stats")); };
      pin(); setTimeout(pin,300); setTimeout(pin,900);
      scScroll('[data-admin-sec="stats"]'); return; }
    if(act==="trials"){ openAdmin("trials"); return; }
    if(act==="trialclasses"){ openAdmin("trials");
      const show=()=>{ const t=document.getElementById("studentsToggle"); const p=document.getElementById("studentsPanel");
        if(p) p.classList.remove("hidden"); if(t) t.scrollIntoView({block:"start",behavior:"auto"}); };
      setTimeout(show,300); setTimeout(show,900); scScroll("#studentsToggle",400); return; }
    if(act==="free"){ openAdmin("free"); return; }
    if(act==="subs"){ openAdmin("subs"); return; }
    if(act==="schedule"){ openAdmin("schedule"); return; }
    if(act==="pay"){ openAdmin("pay"); return; }
    if(act==="create"){ openAdmin("create"); return; }
    if(act==="library"){ /* v321: libAdminPage() re-renders the admin page and used to
        leave the library section swapped back to «إنشاء الحسابات». Re-assert it. */
      try{ showAdmin("teacherLibrary"); }catch(_){ openAdmin("teacherLibrary"); }
      libAdminPage(); scScroll('[data-admin-sec="teacherLibrary"]'); setTimeout(libAdminPage,1200);
      [300,900,1800,2600].forEach(t=>setTimeout(()=>{ const el=document.querySelector('[data-admin-sec="teacherLibrary"]');
        if(!el||el.classList.contains("hidden")){ try{ forceShow("teacherLibrary"); }catch(_){} } },t));
      return; }
    if(act==="settings"){ openAdmin("settings"); return; }     if(act==="tutvideos"){ openAdmin("tutvideos"); return; }
  }
  if(me.role==="teacher"){
    scClose();
    if(act==="schedule"){ teacherSection="schedule"; renderPortal(); scScroll("#teacherSection"); return; }
    if(act==="library"){ teacherSection="library"; renderPortal(); scScroll("#teacherSection"); return; }
    if(act==="board"){ teacherSection="board"; renderPortal(); scScroll("#teacherSection"); return; }
    if(act==="finance"){ teacherSection="finance"; renderPortal(); scScroll("#teacherSection"); return; }
    if(act==="reports"){ teacherSection="mine"; renderPortal(); scScroll("#teacherSection"); return; }
  }
  if(me.role==="student"){
    scClose();
    if(act==="schedule"||act==="package"){ currentTab="home"; renderPortal(); scScroll("#studentDetail, #studentsPanel"); return; }
  }
}
/* v320: the drawer answers even if its own click listener is ever lost (a
   re-render, a replaced node, a dropped binding). One capture-level listener on
   the document handles every menu row; scGo's own 400ms guard stops a double run,
   so the row can never be left dead while the page is alive. */
if(!window.__scGoCapture){ window.__scGoCapture=1;
  document.addEventListener("click",function(ev){
    const b=ev.target&&ev.target.closest?ev.target.closest("[data-sc]"):null;
    if(!b) return;
    const act=b.getAttribute("data-sc"); if(!act) return;
    try{ scGo(act); }catch(_){}
  },true); }
async function scStart(l){
  scClose();
  if(me.role==="teacher"){
    teacherSection="mine"; selectedStudent=l.student_id; currentTab="lessons";
    await renderPortal();
    setTimeout(()=>{ const c=document.querySelector('[data-tc="clock"]'); if(c) c.click(); },700);
    return;
  }
  if(me.role==="student"){
    currentTab="home"; await renderPortal();
    setTimeout(()=>{ const j=document.querySelector(".join-big.on"); if(j) j.click(); },700);
  }
}
/* v311: مكتبة المعلم من الإدارة — إضافة وتعديل وحذف (جدول library_books) */
let LIB_EXTRA=[], LIB_LOADED=false;
async function loadLibraryBooks(){ if(DEMO){ LIB_EXTRA=[]; return; }
  try{ const {data,error}=await sb.from("library_books").select("id,section,title,description,url,added_name").order("created_at",{ascending:true}); if(error) throw error; LIB_EXTRA=data||[]; }catch(_){ LIB_EXTRA=[]; } }
function libExtraGroups(){ const g=new Map(); LIB_EXTRA.forEach(b=>{ const c=b.section||"كتب مضافة"; if(!g.has(c)) g.set(c,[]); g.get(c).push([b.title,b.description||"",b.url,{added:b.added_name||""}]); }); return [...g.entries()]; }
function libAll(){ const m=new Map(); TEACHER_LIBRARY.forEach(([c,items])=>{ if(!m.has(c)) m.set(c,[]); m.get(c).push(...items); });
  libExtraGroups().forEach(([c,items])=>{ if(!m.has(c)) m.set(c,[]); m.get(c).push(...items); }); return [...m.entries()]; }
let LIB_EDIT=null;
function libAdminHtml(){ const ar=lang==="ar";
  const rows=LIB_EXTRA.map(b=>`<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px" data-lib-item="${esc((b.title+" "+(b.description||"")).toLowerCase())}">
    <span style="flex:1 1 auto;min-width:0"><strong>${esc(b.title)}</strong><br><span class="muted small">${esc(b.section||"")}${b.added_name?` · ${ar?"أضافه":"Added by"}: ${esc(b.added_name)}`:""}</span></span>
    <span style="flex:0 0 auto;display:flex;gap:6px">
      <button type="button" class="btn small outline" data-lib-edit="${esc(b.id)}">${ar?"تعديل":"Edit"}</button>
      <button type="button" class="btn small" style="background:#B3261E!important;color:#FFFDF7!important" data-lib-del="${esc(b.id)}">🗑</button>
    </span></div>`).join("");
  const cats=[...new Set([...TEACHER_LIBRARY.map(x=>x[0]),...LIB_EXTRA.map(b=>b.section||"")])].filter(Boolean);
  return `<div class="card" style="margin-bottom:14px"><h3>${ar?"إضافة كتاب أو تعديله":"Add or edit a book"}</h3>
    <div style="display:grid;gap:8px">
      <input id="libSection" placeholder="${ar?"القسم (مثال: مواد الأكاديمية PDF)":"Section"}" list="libSections">
      <datalist id="libSections">${cats.map(c=>`<option value="${esc(c)}">`).join("")}</datalist>
      <input id="libTitle" placeholder="${ar?"اسم الكتاب":"Book name"}">
      <input id="libDesc" placeholder="${ar?"وصف قصير (اختياري)":"Short description (optional)"}">
      <input id="libUrl" placeholder="${ar?"رابط الملف (PDF)":"File link (PDF)"}" dir="ltr">
      <div style="display:flex;gap:8px"><button type="button" class="btn gold" id="libSave">${ar?"حفظ":"Save"}</button>
        <button type="button" class="btn outline" id="libCancel">${ar?"إلغاء التعديل":"Cancel edit"}</button></div>
      <p id="libNote" class="muted small"></p>
    </div></div>
    <div class="card" style="margin-bottom:14px"><h3>${ar?"كتب مضافة":"Added books"}</h3>${rows||`<p class="muted">${ar?"لا توجد كتب مضافة بعد.":"No books added yet."}</p>`}</div>
    <div style="margin-bottom:14px"><h3 style="margin:0 0 8px">${ar?"المكتبة كاملة":"The full library"}</h3>${libGroupsHtml()}</div>`;
}
/* v196: مكتبة المعلم — one place for the teacher's books, videos and ready lessons */
function libCats(){ return [...new Set([...TEACHER_LIBRARY.map(x=>x[0]),...LIB_EXTRA.map(b=>b.section||"")])].filter(Boolean); }
/* v310: المعلم يضيف كتابًا — نفس المكتبة المشتركة بين الإدارة والمعلمين */
function tLibAddHtml(){ const ar=lang==="ar";
  return `<div class="card" style="margin-bottom:14px"><h3>${ar?"إضافة كتاب":"Add a book"}</h3>
    <div style="display:grid;gap:8px">
      <input id="tLibSection" list="tLibSections" placeholder="${ar?"القسم (مثال: مواد الأكاديمية PDF)":"Section"}">
      <datalist id="tLibSections">${libCats().map(c=>`<option value="${esc(c)}">`).join("")}</datalist>
      <input id="tLibTitle" placeholder="${ar?"اسم الكتاب":"Book name"}">
      <input id="tLibDesc" placeholder="${ar?"وصف قصير (اختياري)":"Short description (optional)"}">
      <input id="tLibUrl" dir="ltr" placeholder="${ar?"رابط الملف (PDF)":"File link (PDF)"}">
      <div><button type="button" class="btn gold" id="tLibSave">${ar?"حفظ الكتاب":"Save book"}</button></div>
      <p id="tLibNote" class="muted small"></p>
    </div></div>`;
}
function libGroupsHtml(){ const ar=lang==="ar";
  return libAll().map(([cat,items])=>`<div class="card" style="margin-bottom:14px"><h3>${esc(cat)}</h3>
    ${items.map(([title,desc,url,extra])=>`<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px">
      <span style="flex:1 1 auto;min-width:0"><strong style="display:block">${esc(title)}</strong>${(extra&&extra.added)?`<span class="muted small">${ar?"أضافه":"Added by"}: ${esc(extra.added)}</span>`:""}</span>
      <a class="btn small gold" style="flex:0 0 auto;white-space:nowrap" href="${esc(url)}" target="_blank" rel="noopener">${ar?"فتح":"Open"}</a></div>`).join("")}</div>`).join(""); }
function teacherLibraryHtml(){
  /* v238: a header shows one language at a time — the stored "Arabic — English"
     label is split and only the side of the current language is shown */
  const CAT_EN={"مواد الأكاديمية PDF":"Academy materials — PDFs read on the site"};
  const catName=c=>{ const p=String(c).split(/\s+—\s+/);
    if(lang==="ar") return p[0];
    return CAT_EN[p[0]]||(p.length>1?p.slice(1).join(" — "):c); };
  const books=libAll().map(([cat,items])=>`<div class="card" style="margin-bottom:14px"><h3>${esc(catName(cat))}</h3>
    ${items.map(([title,desc,url,extra])=>{ const en=(lang!=="ar"&&extra&&extra.en)?extra.en:null;
      const tt=(en&&en.title)||title, dd=(en&&en.desc)||desc, isPdf=/\.pdf(\?|$)/i.test(String(url));
      return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:nowrap;margin-bottom:10px" data-tlib-item="${esc((tt+" "+dd).toLowerCase())}">
      <span style="flex:1 1 auto;min-width:0"><strong style="display:block">${esc(tt)}</strong>${(extra&&extra.added)?`<span class="muted small">${lang==="ar"?"أضافه":"Added by"}: ${esc(extra.added)}</span>`:""}</span>
      ${isPdf?`<span style="flex:0 0 auto;display:flex;gap:6px">
        <button type="button" class="btn small outline" style="white-space:nowrap" data-open-pdf="${esc(url)}" data-open-title="${esc(tt)}">${lang==="ar"?"فتح":"Open"}</button>
        <a class="btn small gold" style="white-space:nowrap" href="${esc(url)}" download>${lang==="ar"?"تحميل":"Download"}</a></span>`
             :`<a class="btn small gold" style="flex:0 0 auto;white-space:nowrap" href="${esc(url)}" target="_blank" rel="noopener">${esc(t().openMaterial)}</a>`}</div>`; }).join("")}</div>`).join("");
  const vids=`<div class="card" style="margin-bottom:14px"><h3>${t().videoLibrary}</h3><div id="tLibPlayer" style="margin-bottom:12px"></div>
    ${STARTER_VIDEOS.map(([title,url])=>`<div class="row" style="justify-content:space-between;margin-bottom:8px" data-tlib-item="${esc(title.toLowerCase())}"><span>${esc(title)}</span>
      <button type="button" class="btn small gold" data-tlib-video="${esc(url)}">${t().play}</button></div>`).join("")}</div>`;
  const ready="";
  return tLibAddHtml()+`<div class="card" style="margin-bottom:14px"><h3>📚 ${t().teacherLibrary}</h3>
    <input id="tLibSearch" placeholder="${t().searchLibrary}" style="width:100%"></div>`+books+vids+ready;
}

/* v244: «فتح» — يقرأ الكتاب داخل الأكاديمية نفسها (عارض PDF داخلي) بجانب زر التحميل */
function openPdfViewer(url,title){
  closePdfViewer();
  const ar=lang==="ar";
  const box=document.createElement("div");
  box.id="pdfViewer"; box.setAttribute("role","dialog"); box.setAttribute("aria-label",title||"PDF");
  box.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(59,32,41,.72);display:flex;flex-direction:column;padding:10px";
  box.innerHTML=`<div style="background:#5E1A2C;color:#F8F3E8;border-radius:14px 14px 0 0;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px">
      <strong style="font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(title||"")}</strong>
      <button type="button" id="pdfViewerClose" style="flex:0 0 auto;background:#C8902F;color:#3B2029;border:0;border-radius:10px;padding:7px 14px;font-weight:700;font-size:13px;cursor:pointer">${ar?"إغلاق":"Close"}</button>
    </div>
    <iframe id="pdfViewerFrame" src="${esc(url)}#view=FitH" title="${esc(title||"PDF")}" style="flex:1;width:100%;border:0;background:#fff;border-radius:0 0 14px 14px"></iframe>`;
  document.body.appendChild(box);
  box.querySelector("#pdfViewerClose").onclick=closePdfViewer;
  box.addEventListener("click",e=>{ if(e.target===box) closePdfViewer(); });
  document.body.style.overflow="hidden";
}
function closePdfViewer(){
  const b=document.getElementById("pdfViewer"); if(b) b.remove();
  document.body.style.overflow="";
}
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closePdfViewer(); });
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-open-pdf]"); if(b){ e.preventDefault(); openPdfViewer(b.dataset.openPdf,b.dataset.openTitle); } });

/* v231: «دروس جاهزة» has its own place in the teacher portal */
/* v247: المعلم يضيف دروسه الجاهزة بنفسه فوق القائمة المدمجة */
function ownReadyListHtml(rows){
  const ar=lang==="ar", T=(a,e)=>ar?a:e;
  if(!rows||!rows.length) return `<p class="muted">${T("لم تُضف دروسًا بعد.","No lessons added yet.")}</p>`;
  return rows.map(r=>`<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px" data-tlib-item="${esc(String(r.title||"").toLowerCase())}">
    <strong style="flex:1 1 auto;min-width:0">${esc(r.title||"")}</strong>
    <span style="flex:0 0 auto;display:flex;gap:6px">
      <button type="button" class="btn small outline" style="white-space:nowrap" data-own-open="${esc(r.id)}">${T("فتح","Open")}</button>
      <button type="button" class="btn small gold" style="white-space:nowrap" data-own-dl="${esc(r.id)}">${T("تحميل","Download")}</button>
      <button type="button" class="btn small" style="white-space:nowrap;background:#B3261E;color:#fff" data-own-del="${esc(r.id)}">${T("حذف","Delete")}</button>
    </span></div>`).join("");
}
function readyLessonsHtml(){
  const ar=lang==="ar", T=(a,e)=>ar?a:e;
  const isTeacher=me&&me.role==="teacher";
  const addCard=isTeacher?`<div class="card" style="margin-bottom:14px"><h3>${T("إضافة درس جاهز","Add a ready lesson")}</h3>
    <p class="muted">${T("ارفع درسك (PDF أو صورة) بعنوان واضح، وسيظهر هنا لك وحدك مع الإدارة.","Upload your lesson (PDF or image) with a clear title — it appears here for you and the administration only.")}</p>
    <form id="ownReadyForm" class="form">
      <label class="wide"><span>${T("عنوان الدرس","Lesson title")}</span><input name="title" maxlength="120" required></label>
      <label class="wide"><span>${T("الملف (PDF أو صورة، حتى 20MB)","File (PDF or image, up to 20MB)")}</span>
        <span style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <input name="file" type="file" accept="application/pdf,image/*" id="ownReadyFile" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
          <button type="button" class="btn small outline" id="ownReadyPick" style="white-space:nowrap">${T("اختر الملف","Choose file")}</button>
          <span class="muted small" id="ownReadyName">${T("لم يُختر ملف بعد","No file chosen yet")}</span>
        </span></label>
      <div class="wide row"><button type="submit" class="btn gold small">${T("أضف الدرس","Add lesson")}</button><span class="error" id="ownReadyErr"></span></div>
    </form></div>
    <div class="card" style="margin-bottom:14px"><h3>${T("دروسي الجاهزة","My ready lessons")}</h3><div id="ownReadyList"><p class="muted">${T("جارٍ التحميل…","Loading…")}</p></div></div>`:"";
  return addCard+`<div class="card" style="margin-bottom:14px"><h3>${t().readyLessons}</h3>
    <p class="muted">${T("كل درس جاهز بخطواته وأمثلته وواجبه، ومصدره من كتب الأكاديمية المرفوعة على الموقع.","Every lesson comes with its steps, examples, homework and the book it is built from.")}</p>
    <input id="readySearch" placeholder="${T("ابحث في الدروس","Search the lessons")}" style="width:100%"></div>
    <div id="readyPlayer" style="margin-bottom:14px"></div>`+READY_LESSONS.map((l,i)=>readyCardHtml(l,i,{item:true})).join("");
}
async function fetchOwnReadyLessons(){
  if(DEMO){ const d=demoDb(); return (d.readyLessons||[]).filter(r=>r.teacher_id===me.id); }
  const {data,error}=await sb.from("ready_lessons").select("*").eq("teacher_id",me.id).order("created_at",{ascending:false});
  if(error){ console.warn("ready_lessons:",error.message); return null; }
  return data||[];
}
function wireOwnReadyLessons(sec,rows){
  const ar=lang==="ar", T=(a,e)=>ar?a:e;
  const list=sec.querySelector("#ownReadyList");
  if(list) list.innerHTML=rows===null?`<p class="muted">${T("ميزة دروس المعلم تحتاج تفعيلًا من الإدارة.","Teacher lessons need a one-time setup by the administration.")}</p>`:ownReadyListHtml(rows||[]);
  if(!rows) return;
  const form=sec.querySelector("#ownReadyForm");
  if(form){ const fileIn=form.querySelector("#ownReadyFile"), pick=form.querySelector("#ownReadyPick"), nameEl=form.querySelector("#ownReadyName");
    if(pick&&fileIn) pick.onclick=()=>fileIn.click();
    if(fileIn&&nameEl) fileIn.onchange=()=>{ const f=fileIn.files&&fileIn.files[0];
      nameEl.textContent=f?f.name:T("لم يُختر ملف بعد","No file chosen yet"); }; }
  if(form) form.onsubmit=async e=>{ e.preventDefault();
    const f=new FormData(form), title=String(f.get("title")||"").trim(), file=f.get("file");
    const err=sec.querySelector("#ownReadyErr"); if(err) err.textContent="";
    const btn=form.querySelector("button[type=submit]"); if(btn) btn.disabled=true;
    try{
      if(!title) throw new Error(T("اكتب عنوان الدرس","Write the lesson title"));
      if(!file||!file.size) throw new Error(T("اختر الملف","Choose the file"));
      if(file.size>20*1024*1024) throw new Error(t().fileTooBig);
      const okType=file.type==="application/pdf"||file.type.startsWith("image/");
      if(!okType) throw new Error(T("الملف يجب أن يكون PDF أو صورة","The file must be a PDF or an image"));
      const kind=file.type==="application/pdf"?"pdf":"image";
      if(DEMO){ const d=demoDb(); d.readyLessons=d.readyLessons||[];
        d.readyLessons.unshift({id:"rl"+Date.now(),teacher_id:me.id,title,kind,url:null,file_path:null,created_at:new Date().toISOString()}); demoSave(d); }
      else{
        const path=`${me.id}/${Date.now()}-ready-${String(file.name).replace(/[^A-Za-z0-9._-]/g,"_")}`;
        const {error:upErr}=await sb.storage.from("materials").upload(path,file);
        if(upErr) throw upErr;
        const {error}=await sb.from("ready_lessons").insert({teacher_id:me.id,title,kind,file_path:path});
        if(error){ await sb.storage.from("materials").remove([path]).catch(()=>{}); throw error; }
      }
      const y=scrollY; await renderPortal(); scrollTo(0,y);
    }catch(ex){ if(err) err.textContent=ex.message||String(ex); if(btn) btn.disabled=false; }
  };
  const urlOf=async r=>{ if(r.url) return r.url;
    if(DEMO) return null;
    const {data,error}=await sb.storage.from("materials").createSignedUrl(r.file_path,3600);
    if(error) throw error; return data.signedUrl; };
  sec.querySelectorAll("[data-own-open]").forEach(b=>b.onclick=async()=>{
    const r=rows.find(x=>String(x.id)===b.dataset.ownOpen); if(!r) return;
    try{ const u=await urlOf(r); if(!u) return; openPdfViewer(u,r.title); }catch(ex){ alert(ex.message||ex); } });
  sec.querySelectorAll("[data-own-dl]").forEach(b=>b.onclick=async()=>{
    const r=rows.find(x=>String(x.id)===b.dataset.ownDl); if(!r) return;
    try{ const u=await urlOf(r); if(!u) return; const a=document.createElement("a"); a.href=u; a.download=r.title||"lesson"; a.target="_blank"; document.body.append(a); a.click(); a.remove(); }catch(ex){ alert(ex.message||ex); } });
  sec.querySelectorAll("[data-own-del]").forEach(b=>{
    b.onclick=async()=>{
      const r=rows.find(x=>String(x.id)===b.dataset.ownDel); if(!r) return;
      if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=T("تأكيد الحذف","Confirm delete"); setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent=T("حذف","Delete"); } },5000); return; }
      b.disabled=true;
      try{
        if(DEMO){ const d=demoDb(); d.readyLessons=(d.readyLessons||[]).filter(x=>x.id!==r.id); demoSave(d); }
        else{ if(r.file_path) await sb.storage.from("materials").remove([r.file_path]).catch(()=>{});
          const {error}=await sb.from("ready_lessons").delete().eq("id",r.id).eq("teacher_id",me.id); if(error) throw error; }
        const y=scrollY; await renderPortal(); scrollTo(0,y);
      }catch(ex){ b.disabled=false; alert(ex.message||ex); }
    };
  });
}
function wireReadyLessons(sec){
  const search=sec.querySelector("#readySearch");
  if(search) search.oninput=()=>{ const q=search.value.trim().toLowerCase();
    sec.querySelectorAll("[data-tlib-item]").forEach(el=>el.classList.toggle("hidden",!!q&&!el.dataset.tlibItem.includes(q))); };
  sec.querySelectorAll("[data-ready-video]").forEach(b=>b.onclick=()=>{
    const id=ytId(b.dataset.readyVideo), pl=sec.querySelector("#readyPlayer"); if(!id||!pl) return;
    pl.innerHTML=`<div style="position:relative;padding-top:56.25%"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" allowfullscreen allow="accelerometer; autoplay; encrypted-media; picture-in-picture" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px"></iframe></div>`;
    pl.scrollIntoView({behavior:"smooth"}); });
  if(me&&me.role==="teacher") fetchOwnReadyLessons().then(rows=>wireOwnReadyLessons(sec,rows)).catch(()=>wireOwnReadyLessons(sec,null));
}
function wireTeacherLibrary(sec){
  const tsave=sec.querySelector("#tLibSave");
  if(tsave) tsave.onclick=async()=>{
    const g=id=>{ const el=sec.querySelector("#"+id); return el?el.value.trim():""; };
    const note=sec.querySelector("#tLibNote");
    const ti=g("tLibTitle"), u=g("tLibUrl");
    if(!ti||!u){ if(note) note.textContent=lang==="ar"?"اسم الكتاب والرابط مطلوبان.":"Book name and link are required."; return; }
    tsave.disabled=true;
    try{
      const row={section:g("tLibSection")||null,title:ti,description:g("tLibDesc")||null,url:u,added_name:(me&&me.full_name)?me.full_name:null};
      const {error}=await sb.from("library_books").insert(row); if(error) throw error;
      await loadLibraryBooks(); LIB_LOADED=true;
      sec.innerHTML=teacherLibraryHtml(); wireTeacherLibrary(sec);
      const nn=sec.querySelector("#tLibNote"); if(nn) nn.textContent=lang==="ar"?"تمت إضافة الكتاب إلى المكتبة.":"Book added to the library.";
    }catch(e){ if(note) note.textContent=e.message||String(e); tsave.disabled=false; }
  };
  const search=sec.querySelector("#tLibSearch");
  if(search) search.oninput=()=>{ const q=search.value.trim().toLowerCase();
    sec.querySelectorAll("[data-tlib-item]").forEach(el=>el.classList.toggle("hidden",!!q&&!el.dataset.tlibItem.includes(q))); };
  sec.querySelectorAll("[data-tlib-video]").forEach(b=>b.onclick=()=>{
    const id=ytId(b.dataset.tlibVideo), pl=sec.querySelector("#tLibPlayer"); if(!id||!pl) return;
    pl.innerHTML=`<div style="position:relative;padding-top:56.25%"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" allowfullscreen allow="accelerometer; autoplay; encrypted-media; picture-in-picture" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px"></iframe></div>`;
    pl.scrollIntoView({behavior:"smooth"}); });
}
const sideMenu=$("#sideMenu");
$("#menuBtn").onclick=()=>{ const ar=lang==="ar";
  sideMenu.dir=ar?"rtl":"ltr";
  $("#menuName").textContent=me?`${me.full_name}\n${t().roles[me.role]}`:"";
  $("#menuProfile").textContent=ar?"الملف الشخصي":"My profile";
  /* v308: sign-in / sign-out lives only in this drawer now, so the header stays clean */
  const _prof=$("#menuProfile"); if(_prof) _prof.style.display=me?"":"none";
  const _hint=$("#menuHint"); if(_hint){ _hint.style.display=me?"":"none"; _hint.textContent=""; }
  sideMenu.showModal(); showPhoto(); showPeople(); renderMenuSc();
  /* v286: if the drawer is opened before the account finishes loading, fill it in
     as soon as the session arrives instead of leaving it empty. */
  if(!me){ let _n=0; const _iv=setInterval(function(){ _n++;
    if(me){ clearInterval(_iv); if(!sideMenu.open) return;
      try{ $("#menuName").textContent=me.full_name+"\n"+t().roles[me.role]; $("#menuHint").textContent="";
        showPhoto(); showPeople(); renderMenuSc(); }catch(_){}
    } else if(_n>24){ clearInterval(_iv); } },250); }
  try{ let v=document.getElementById("appVer");
    if(!v){ v=document.createElement("p"); v.id="appVer"; v.className="muted";
      v.style.cssText="font-size:12px;opacity:.65;margin-top:10px"; const h=document.getElementById("menuHint"); if(h&&h.parentNode) h.parentNode.insertBefore(v,h.nextSibling); else sideMenu.appendChild(v); }
    let build="";
    try{ const sc=[...document.querySelectorAll('script[src*="app-"]')].map(x=>x.getAttribute("src")).join(" ");
      const m=sc.match(/app-(\d+)\.js/); if(m) build=m[1]; }catch(_){}
    v.textContent=(lang==="ar"?"الإصدار ":"Build ")+(build||""); }catch(_){} };
/* profile photo: each signed-in user keeps one in the private "avatars" bucket (supabase/avatars.sql) */
const photoKey=id=>"rattil-avatar-"+id;
/* people list with photos: students/parents see teachers, a teacher sees their students, admin sees both.
   The database rules decide which profiles and photos each account can read. */
async function showPeople(){ const box=$("#menuPeople"); box.innerHTML=""; if(!me) return;
  const id=me.id, ar=lang==="ar";
  const groups=me.role==="admin"?["teacher","student"]:me.role==="teacher"?["student"]:["teacher"];
  let people=[];
  if(DEMO) people=demoDb().users; else { const {data}=await sb.from("profiles").select(me.role==="admin"?"id,full_name,username,role,active,phone,email,created_at":"id,full_name,role,active").in("role",groups).order("full_name"); people=data||[]; }
  people=people.filter(p=>groups.includes(p.role)&&p.id!==id&&p.active!==false);
  if(DEMO&&me.role!=="admin"){ const st=demoDb().students;
    people=people.filter(p=>st.some(s=>me.role==="teacher"?s.teacher_id===id&&s.profile_id===p.id:s.teacher_id===p.id&&(s.profile_id===id||s.parent_id===id))); }
  const urls={};
  if(DEMO) people.forEach(p=>urls[p.id]=localStorage.getItem(photoKey(p.id))||"");
  else if(people.length){ const ask=people.filter(p=>!photoKnownMissing(p.id));
    if(ask.length){ const {data}=await sb.storage.from("avatars").createSignedUrls(ask.map(p=>p.id+"/photo.jpg"),3600);
      (data||[]).forEach((d,i)=>{ if(d.signedUrl&&!d.error) urls[ask[i].id]=d.signedUrl; else markPhotoMissing(ask[i].id,true); }); } }
  if(!me||me.id!==id) return;
  const title={teacher:me.role==="admin"?(ar?"المعلمون":"Teachers"):(ar?"المعلم":"Your teacher"),student:me.role==="admin"?(ar?"الطلاب":"Students"):(ar?"طلابك":"Your students")};
  const tag=me.role==="admin"?"button":"div";
  box.innerHTML=groups.map(g=>{ const l=people.filter(p=>p.role===g); return l.length?`<h4>${title[g]}</h4>`+l.map(p=>`<${tag} class="person"${tag==="button"?` type="button" data-person="${esc(p.id)}"`:""}><span class="person-pic">${urls[p.id]?`<img src="${esc(urls[p.id])}" alt="">`:esc(String(p.full_name||"?").trim().charAt(0))}</span><span dir="auto">${esc(p.full_name)}</span>${tag==="button"?`<span class="person-go" aria-hidden="true">${ar?"‹":"›"}</span>`:""}</${tag}>`).join(""):""; }).join("");
  box.querySelectorAll("[data-person]").forEach(b=>b.onclick=()=>openPerson(people.find(p=>String(p.id)===b.dataset.person),urls[b.dataset.person])); }
/* a person's page, admin only: WhatsApp and email on top, then that person's own portal as they see it,
   loaded read-only (see enterViewAs). Teachers and students never get this page. */
async function openPerson(p,pic){ if(!me||me.role!=="admin"||!p) return;
  const ar=lang==="ar"; let st=null, rec=null;
  if(DEMO){ st=demoDb().students.find(x=>x.profile_id===p.id)||null; }
  else{ const q=async r=>{ try{ return (await r).data; }catch(_){ return null; } };
    st=(await q(sb.from("students").select("contact_phone,contact_email,country").eq("profile_id",p.id).limit(1)))?.[0]||null;
    if(p.username) rec=(await q(sb.from("account_records").select("phone").eq("username",p.username).order("created_at",{ascending:false}).limit(1)))?.[0]||null; }
  const phone=String(p.phone||rec?.phone||st?.contact_phone||"").trim(), email=String(p.email||st?.contact_email||"").trim();
  const wa=studentWaDigits({contact_phone:phone,country:st?.country});
  const waIcon=document.querySelector('a.ce[aria-label="WhatsApp"] svg')?.outerHTML.replace(/wag/g,"wag-pp")||"";
  const mailIcon=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="10" fill="#fff"/><g transform="translate(8 11.7) scale(0.6154)"><path fill="#4285F4" d="M3.6 40h7.6V19.6L0 11.2v25.2C0 38.4 1.6 40 3.6 40z"/><path fill="#34A853" d="M40.8 40h7.6c2 0 3.6-1.6 3.6-3.6V11.2l-11.2 8.4z"/><path fill="#FBBC04" d="M40.8 3.6v16L52 11.2V5.6c0-4.4-5-6.9-8.5-4.3z"/><path fill="#EA4335" d="M11.2 19.6v-16L26 14.4 40.8 3.6v16L26 30z"/><path fill="#C5221F" d="M0 5.6v5.6l11.2 8.4v-16L7.7 1.3C4.2-1.3 0 1.2 0 5.6z"/></g></svg>`;
  const btn=(href,icon,label)=>href?`<a class="pp-btn" href="${esc(href)}"${href.startsWith("https")?' target="_blank" rel="noopener"':""}>${icon}<span>${label}</span></a>`:`<span class="pp-btn pp-off">${icon}<span>${label}</span></span>`;
  let d=$("#personPage"); if(!d){ d=document.createElement("dialog"); d.id="personPage"; d.className="person-page"; document.body.appendChild(d); }
  d.dir=ar?"rtl":"ltr";
  d.innerHTML=`<div class="pp-head"><div class="pp-top"><button type="button" class="pp-back">${ar?"→ رجوع":"← Back"}</button><strong dir="auto">${esc(p.full_name)}</strong><span class="pp-pic">${pic?`<img src="${esc(pic)}" alt="">`:esc(String(p.full_name||"?").trim().charAt(0))}</span></div>
  <div class="pp-actions">${btn(wa?"https://wa.me/"+wa:"",waIcon,ar?"واتساب":"WhatsApp")}${btn(email?"mailto:"+email:"",mailIcon,ar?"البريد":"Email")}</div></div>
  <p class="pp-note">${ar?(p.role==="teacher"?"صفحة المعلم كما يراها · للعرض فقط":"صفحة الطالب كما يراها · للعرض فقط"):"Their own page as they see it. View only."}</p>
  <iframe class="pp-view" title="${esc(p.full_name)}" src="${esc(location.pathname+"?viewAs="+encodeURIComponent(p.id))}"></iframe>`;
  d.querySelector(".pp-back").onclick=()=>{ d.close(); d.innerHTML=""; };
  if(!d.open) d.showModal(); }
/* Inside that frame: the person's portal, read with the admin's session, with every write switched off. */
function makeReadOnly(){
  const msg=()=>lang==="ar"?"للعرض فقط":"View only";
  const dead=()=>{ const x=new Proxy(function(){},{get:(_,k)=>k==="then"?(ok,no)=>Promise.resolve({data:null,error:{message:msg()}}).then(ok,no):()=>x}); return x; };
  if(!DEMO){
    const from=sb.from.bind(sb); sb.from=tb=>{ const q=from(tb); q.insert=q.update=q.upsert=q.delete=dead; return q; };
    sb.rpc=dead; Object.defineProperty(sb,"functions",{configurable:true,value:{invoke:dead}});
    const store=sb.storage, bucket=store.from.bind(store);
    Object.defineProperty(sb,"storage",{configurable:true,value:{from:n=>{ const x=bucket(n); x.upload=x.update=x.remove=x.move=x.copy=x.createSignedUploadUrl=x.uploadToSignedUrl=dead; return x; }}});
    sb.auth.signOut=async()=>({error:null}); }
  const stop=e=>{ e.preventDefault(); e.stopImmediatePropagation(); };
  document.addEventListener("submit",stop,true);
  document.addEventListener("click",e=>{ if(e.target.closest&&e.target.closest('a[href^="https://wa.me/"],a[href^="mailto:"],[data-delete-own-student],[data-delete-student],[data-delete-lesson],[data-delete-report]')) stop(e); },true); }
async function enterViewAs(){
  let p=null;
  if(me&&me.role==="admin") p=DEMO?demoDb().users.find(u=>u.id===VIEW_AS):(await sb.from("profiles").select("*").eq("id",VIEW_AS).maybeSingle()).data;
  if(!p||(p.role!=="teacher"&&p.role!=="student")){ me=null; document.body.textContent=lang==="ar"?"تعذّر فتح الصفحة":"Could not open this page"; return; }
  makeReadOnly(); me=p; document.body.classList.add("view-as"); showApp(); renderPortal(); }
function setPhoto(url){ const img=$("#menuPhoto"), ar=lang==="ar";
  img.hidden=!url; if(!url) img.removeAttribute("src"); else if(img.getAttribute("src")!==url) img.src=url;
  const btn=$("#menuPhotoBtn"); if(btn) btn.hidden=!me;
  const txt=$("#menuPhotoText"); if(txt) txt.textContent=url?(ar?"غيّر الصورة":"Change photo"):(ar?"أضف صورتك":"Add your photo"); }
/* A copy of the signed-in user's own photo stays on this device so it shows at once;
   the stored photo is re-read in the background and the copy is updated. Cleared on sign-out. */
const photoCacheKey=id=>"rattil-avatar-cache-"+id;
function photoOwner(){ if(me) return me.id; if(DEMO) return null;
  try{ if(!authStorage.getItem("turjuman-auth-token")) return null;
    return JSON.parse(localStorage.getItem("turjuman-profile")||"null")?.id||null; }catch(_){ return null; } }
function keepPhoto(id,url){ try{ if(url) localStorage.setItem(photoCacheKey(id),url); else localStorage.removeItem(photoCacheKey(id)); }catch(_){} }
/* remember on this device which profiles have no photo, so we stop asking storage for a file that is not there */
const photoNoneKey=id=>"rattil-avatar-none-"+id, photoNoneDays=7;
function photoKnownMissing(id){ try{ const v=localStorage.getItem(photoNoneKey(id)); if(!v) return false;
  if(Date.now()-Number(v)>photoNoneDays*864e5){ localStorage.removeItem(photoNoneKey(id)); return false; } return true; }catch(_){ return false; } }
function markPhotoMissing(id,on){ try{ if(on) localStorage.setItem(photoNoneKey(id),String(Date.now())); else localStorage.removeItem(photoNoneKey(id)); }catch(_){} }
function dropPhotoCache(){ try{ Object.keys(localStorage).filter(k=>k.startsWith("rattil-avatar-cache-")).forEach(k=>localStorage.removeItem(k)); }catch(_){} setPhoto(""); }
async function showPhoto(){ const id=photoOwner(); if(!id){ setPhoto(""); return; }
  setPhoto(localStorage.getItem(DEMO?photoKey(id):photoCacheKey(id))||"");
  if(DEMO||!me) return;
  if(photoKnownMissing(id)) return;
  try{ const {data,error}=await sb.storage.from("avatars").createSignedUrl(id+"/photo.jpg",3600);
    let url="";
    if(data){ const res=await fetch(data.signedUrl+"&v="+Date.now(),{cache:"no-store"}); if(!res.ok) return;
      const blob=await res.blob();
      url=await new Promise((ok,no)=>{ const r=new FileReader(); r.onload=()=>ok(r.result); r.onerror=no; r.readAsDataURL(blob); }); }
    else { if(/not.?found/i.test(error?.message||"")) markPhotoMissing(id,true); return; }
    if(me&&me.id===id){ keepPhoto(id,url); setPhoto(url); } }catch(_){} }
async function squarePhoto(file){ const bmp=await createImageBitmap(file,{imageOrientation:"from-image"});
  const side=Math.min(bmp.width,bmp.height), c=document.createElement("canvas"); c.width=c.height=256;
  c.getContext("2d").drawImage(bmp,(bmp.width-side)/2,(bmp.height-side)/2,side,side,0,0,256,256);
  return c; }
$("#menuPhotoFile").onchange=async e=>{ const file=e.target.files[0]; e.target.value=""; if(!file||!me) return;
  const id=me.id, ar=lang==="ar", hint=$("#menuHint"); hint.textContent=ar?"جاري رفع الصورة…":"Uploading…";
  try{ const c=await squarePhoto(file);
    if(DEMO) localStorage.setItem(photoKey(id),c.toDataURL("image/jpeg",.85));
    else { const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.85));
      const {error}=await sb.storage.from("avatars").upload(id+"/photo.jpg",blob,{upsert:true,contentType:"image/jpeg"}); if(error) throw error; markPhotoMissing(id,false); keepPhoto(id,c.toDataURL("image/jpeg",.85)); }
    hint.textContent=""; showPhoto(); }
  catch(err){ console.warn(err); hint.textContent=ar?"تعذّر رفع الصورة، جرّب صورة أخرى.":"Could not upload the photo. Try another one."; } };
$("#menuClose").onclick=()=>sideMenu.close();

/* v270 (Abu Aisha 2026-12-31): the refresh row is gone from the menu; a single
   circular-arrow icon now sits at the top of the drawer, mirroring the close X.
   Same behaviour: drop the old build (service worker, caches, cached page) and
   reload on the newest version. Icon only, so both languages use it as is. */
(function(){
  const b=document.getElementById("menuRefresh"); if(!b) return;
  b.onclick=()=>{ try{ const d=document.getElementById("sideMenu"); if(d&&d.open) d.close(); }catch(_){} hardRefresh(); };
  const st=document.createElement("style");
  st.textContent=".side-top{display:flex;align-items:center;justify-content:space-between;width:100%}"
    +".side-top .side-close{align-self:center;order:2}"
    +".side-top .side-refresh{order:1}"
    +".side-refresh:focus{outline:none}"
    +".side-refresh:focus-visible{outline:2px solid #C8902F;outline-offset:3px}"
    +".side-refresh{background:none;border:0;padding:4px 8px;color:#5E1A2C;cursor:pointer;line-height:0;border-radius:9px}"
    +".side-refresh:hover{background:#F3E7D2}.side-refresh:active{transform:scale(.94)}"
    +".side-refresh svg{width:20px;height:20px;display:block}";
  document.head.appendChild(st);
})();
sideMenu.onclick=e=>{ if(e.target===sideMenu){ const r=sideMenu.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right) sideMenu.close(); } };
$("#menuProfile").onclick=e=>{ sideMenu.close(); loginEntry(e); };
document.querySelectorAll("[data-login-open]").forEach(b=>b.onclick=loginEntry);
$("#loginCancel").onclick=()=>$("#loginDialog").close();
$("#loginForm").onsubmit=async e=>{ e.preventDefault(); const f=new FormData(e.target);
  localStorage.setItem("turjuman-remember",f.get("remember")?"1":"0");
  const username=$("#loginUsername").value, password=$("#loginPassword").value;
  try{ await login(username,password);
    /* Route by the account's own registered role: renderPortal()
       opens the admin / teacher / student / parent section. */
    $("#loginPassword").value=""; $("#loginUsername").value="";
    $("#loginDialog").close(); showApp(); renderPortal(); }
  catch(err){ $("#loginError").textContent=err.message; } };

let adminNavKey=null;
const ADMIN_GROUP={subs:"students",trials:"students",free:"students",current:"students",notsub:"students",teacherstudents:"teachers",pay:"teachers",ratings:"teachers",reports:"teachers",tform:"teachers",accounts:"accounts",create:"accounts",books:"books","g:students":"students","g:teachers":"teachers","g:accounts":"accounts"};
/* the students area has two tabs and every student is in exactly one: trial (requests and students
   who have not subscribed) or subscribed (sent the subscription form, or already active) */
const ADMIN_SECS={trials:["trials","current"],subs:["subs","current"],free:["free"]};
const secsOf=k=>ADMIN_SECS[k]||[k];
let ADMIN_STUDENT_LIST=null;
function markAdmin(k){ const g=ADMIN_GROUP[k]||"";
  /* v256: فتح «تقارير الحصص» يعلّمها مقروءة فيختفي عدّاد الجديد */
  if(k==="reports"){ try{ localStorage.setItem("turjuman-reports-seen",String(Date.now())); const b=document.querySelector('[data-admin-nav="reports"] .chip'); if(b) b.remove(); }catch(_){} }
  document.querySelectorAll(".adm [data-admin-home]").forEach(x=>x.classList.toggle("hidden",!!k));
  document.querySelectorAll("[data-admin-back]").forEach(x=>x.classList.toggle("hidden",!k));
  document.querySelectorAll("[data-admin-group]").forEach(x=>x.classList.toggle("active",x.dataset.adminGroup===g));
  document.querySelectorAll("[data-admin-tabs]").forEach(x=>x.classList.toggle("hidden",k!=="g:"+x.dataset.adminTabs));
  document.querySelectorAll("[data-admin-nav]").forEach(x=>x.classList.toggle("gold",x.dataset.adminNav===k));
  document.querySelectorAll("[data-admin-nav]").forEach(x=>x.classList.toggle("active",x.dataset.adminNav===k)); }
/* the books section has no tab of its own, so it is shown directly */
function showAdmin(k){ const btn=document.querySelector(`[data-admin-nav="${k}"]`); if(btn){ btn.click(); return; }
  adminNavKey=k; markAdmin(k); selectedStudent=null; const det=document.getElementById("studentDetail"); if(det) det.innerHTML="";
  ["templatesCard","recordsCard","guideCard"].forEach(id=>document.getElementById(id)?.classList.add("hidden"));
  document.querySelectorAll("[data-admin-sec]").forEach(el=>el.classList.toggle("hidden",el.dataset.adminSec!==k)); }
/* keep the open section after the page redraws itself */
/* one step back: from a section to its group's buttons, and from there to the main buttons */
function adminBack(){ const k=adminNavKey||"", g=ADMIN_GROUP[k];
  if(g&&g!=="books"&&!k.startsWith("g:")){ showAdmin("g:"+g); return; }
  adminNavKey=null; selectedStudent=null; const det=document.getElementById("studentDetail"); if(det) det.innerHTML="";
  ["templatesCard","recordsCard","guideCard"].forEach(id=>document.getElementById(id)?.classList.add("hidden"));
  document.querySelectorAll("[data-admin-sec]").forEach(el=>el.classList.add("hidden")); markAdmin(null); }
function restoreAdmin(){ const k=adminNavKey; if(!k||k==="tpl") return; markAdmin(k);
  document.querySelectorAll("[data-admin-sec]").forEach(el=>el.classList.toggle("hidden",!secsOf(k).includes(el.dataset.adminSec)));
  if(ADMIN_STUDENT_LIST) ADMIN_STUDENT_LIST(k); }
let currentTab="overview", selectedStudent=null, teacherSection=null, pendingReportLessonId=null, openedLive=false;
const AR_VALUES={active:"نشط",trial:"تجريبي",trial_done:"أنهى التجربة",pending:"لم يبدأ",in_progress:"جارٍ",completed:"مكتمل",
  Beginner:"مبتدئ",Elementary:"أساسي",Intermediate:"متوسط","Upper-intermediate":"فوق المتوسط",Advanced:"متقدم",
  "Fluent reading":"القراءة بطلاقة","Tajweed basics":"أساسيات التجويد","Memorization plan":"خطة الحفظ","Revision routine":"نظام المراجعة"};
const arv=v=>lang==="ar"?(AR_VALUES[v]||v):v;
const localDay=v=>(v?new Date(v):new Date()).toLocaleDateString("en-CA");
const isRunning=l=>l.status==="live"||l.status==="break";
let ALL_REQUESTS=[];
async function renderPortal(){
  const __r = await __renderPortalInner();
  try{ wireDatePreviews(document); }catch(_){}
  return __r;
}
async function __renderPortalInner(){
  const box=$("#portalContent"); box.innerHTML=`<p class="muted">…</p>`;
  const {requests,users,students,trials,teacherApps,allLessons,allHw,allCurr,allRatings,ratingsError,records,subs,paySettings,payouts,allReports,reportsError}=await fetchAll();
  ALL_USERS_CACHE=users; window.ALL_STUDENTS_CACHE=students||[]; ALL_REQUESTS=requests||[]; rememberZone(users);
  ALL_USERS_CACHE=users; ALL_TEACHERS=users.filter(u=>u.role==="teacher"&&u.active!==false); window.ADMIN_SUBS=subs; ALL_LESSONS_CACHE=allLessons||[];
  const nameOf=id=>users.find(u=>u.id===id)?.full_name||"—";
  let visible=students;
  if(me.role==="teacher") visible=students.filter(s=>s.teacher_id===me.id);
  const trialSt=visible.filter(s=>s.status==="trial"), mainSt=visible.filter(s=>s.status==="active");
  if(me.role==="parent") visible=students.filter(s=>s.parent_id===me.id);
  if(me.role==="student") visible=students.filter(s=>s.profile_id===me.id);
  /* admin: no student is opened until one is picked, so no student's page follows every admin section */
  if(!selectedStudent || !visible.some(s=>s.id===selectedStudent)) selectedStudent=me.role==="admin"?null:(visible[0]?.id||null);
  /* Teacher portal (Abu Aisha 2026-12-28): ONLY these main sections —
     trial class students, current students, add educational materials,
     interactive whiteboard, contact the administration. All uploaded
     curricula for the teacher (teacher library PDFs, ready lessons,
     age-group curriculum library) and every other teacher tab
     (overview/homework/level/exams/revision/attendance/notes) are gone
     from the teacher portal. Student/admin portals are unchanged. */
  let html="";
  if(me.role==="teacher"){
    /* first load: open on the section that has a running lesson */
    const running=list=>list.some(s=>(allLessons||[]).some(l=>l.student_id===s.id&&isRunning(l)));
        const secBtn=(k,label)=>`<button type="button" class="btn ${teacherSection===k?"gold":""}" data-teacher-section="${k}">${label}</button>`;
    /* four clear buttons, the rest under "More", laid out like the administration */
    const L=(a,e)=>lang==="ar"?a:e, waiting=ALL_REQUESTS.filter(r=>r.status==="pending"&&visible.some(s=>s.id===r.student_id)).length;
    const mine=["mine","trial","current"].includes(teacherSection);
    const myReports=(allReports||[]).filter(r=>r.teacher_id===me.id);
    const main=(k,icon,label,on)=>`<button type="button" class="btn adm-main ${on?"active":""}" data-teacher-section="${k}"><span class="i">${ADMIN_ICONS[icon]}</span><span class="l">${label}</span></button>`;
    html+=`<div class="card adm" style="margin-bottom:16px"><button type="button" class="btn small outline hidden" id="teacherBack">${L("→ رجوع","← Back")}</button><div class="adm-grid" data-teacher-home>
      ${main("mine","teacherstudents",L("طلابي","My students")+(running(visible)?` <span class="live-now"><i></i>${L("الحصة جارية","In progress")}</span>`:""),mine)}
      ${main("schedule","follow",L("المواعيد","Schedule")+(waiting?` <span class="chip" style="background:#B3261E;color:#fff">${waiting}</span>`:""),teacherSection==="schedule")}
      ${main("materials","books",L("المواد التعليمية","Materials"),teacherSection==="materials")}
      ${main("board","board",L("السبورة","Board"),teacherSection==="board")}
      ${main("ready","ready",L("دروس جاهزة","Ready lessons"),teacherSection==="ready")}
      ${main("reports","reports",L("التقارير","Reports")+(myReports.length?` <span class="chip">${myReports.length}</span>`:""),teacherSection==="reports")}</div>
      <div class="row ${mine?"":"hidden"}" id="teacherStudentTabs" style="flex-wrap:wrap;gap:8px;margin-top:12px">
        ${secBtn("current",`${L("طلاب مشتركين","Subscribed students")} (${mainSt.length})`)}${secBtn("trial",`${L("طلاب تجريبي","Trial students")} (${trialSt.length})`)}</div>
      <details data-teacher-home style="margin-top:12px"><summary>${L("المزيد","More")}</summary><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px">
        ${secBtn("finance",L("حسابي","My pay"))}${secBtn("contact",t().contactAdmin)}</div></details>
    </div><div id="teacherSection"></div><div id="lessonClock"></div>`;
  } else {
    if(me.role==="admin") html+=adminHtml(users,students,trials,nameOf,teacherApps,{allLessons,allHw,allCurr,allRatings,ratingsError,records,subs,paySettings,payouts,allReports,reportsError});
    const listTitle = me.role==="parent"?t().myChildren:t().students;
    if(me.role==="admin") html+=`<div class="hidden" data-admin-sec="current">`;
    if(me.role!=="student"){
      const hTag=me.role==="admin"?"div":"button";
      html+=`<${hTag} ${hTag==="button"?'type="button"':""} id="studentsToggle" class="btn" style="width:100%;padding:16px;font-size:1.15rem;margin:14px 0;background:linear-gradient(135deg,#5E1A2C,#5E1A2C);color:#F8F3E8;border:2px solid #E39A2D;border-radius:16px;${hTag==="div"?"display:block;text-align:center;cursor:default;pointer-events:none":""}">👥 ${listTitle} (${visible.length}) ${hTag==="button"?'<span id="studentsArrow">▾</span>':""}</${hTag}>
        <div id="studentsPanel" class="${me.role==="admin"?"":"hidden"}"><div class="row" style="margin-bottom:12px">
        <select id="ageFilter" style="max-width:220px"><option value="">${t().allAges}</option>${["4-6","7-9","10-12","13-17","18+"].map(g=>`<option>${g}</option>`).join("")}</select></div>
        <div id="studentList">${studentCards(visible,nameOf)}</div></div>`;
    }
  }
  html+=`<div id="trialBanner"></div><div id="studentDetail"></div>`;
  if(me.role==="admin") html+=`</div>`;
  
  box.innerHTML=html;
  if(me.role==="student") mountTrialBanner();
  SCHED_DATA={lessons:allLessons||[],students:visible||students||[],nameOf};
  if(me.role==="admin") mountSchedule(document.getElementById("schedAdmin"));
  ADMIN_STUDENT_LIST=null;
  if(me.role==="admin") wireAdmin(users);
  if(me.role==="admin"&&lang==="en") translateHardcoded();
  const af=$("#ageFilter"); if(af) af.onchange=()=>{ $("#studentList").innerHTML=studentCards(visible.filter(s=>!af.value||s.age_group===af.value),nameOf); wireStudentCards(); };
  if(me.role!=="teacher") wireStudentCards();
  if(me.role==="admin"){
    ADMIN_STUDENT_LIST=k=>{ if(!ADMIN_SECS[k]) return; const trial=k==="trials";
      const tabList=()=>visible.filter(s=>inTrial(s)===trial);
      const draw=()=>{ const af=$("#ageFilter"), list=tabList().filter(s=>!af||!af.value||s.age_group===af.value);
        $("#studentList").innerHTML=studentCards(list,nameOf); wireStudentCards(); };
      const head=$("#studentsToggle"); if(head) head.innerHTML=`👥 ${trial?(lang==="ar"?"في الحصة التجريبية":"In trial"):(lang==="ar"?"الطلاب المشتركون":"Subscribed students")} (${tabList().length})`;
      const pn=$("#studentsPanel"); if(pn) pn.classList.remove("hidden");
      const af=$("#ageFilter"); if(af) af.onchange=draw;
      draw(); };
    restoreAdmin();
  }
  const st=$("#studentsToggle"); if(st&&me.role!=="admin") st.onclick=()=>{ const pn=$("#studentsPanel"); pn.classList.toggle("hidden"); $("#studentsArrow").textContent=pn.classList.contains("hidden")?"▾":"▴";
    if(me.role==="admin"&&pn.classList.contains("hidden")){ selectedStudent=null; $("#studentDetail").innerHTML=""; } };
  if(me.role==="teacher") wireTeacherPortal();
  else if(selectedStudent) renderStudentDetail(visible.find(s=>s.id===selectedStudent),nameOf);
  else if(me.role!=="admin") $("#studentDetail").innerHTML=`<p class="muted">${t().noData}</p>`;

  function teacherLinkLesson(s){
    const ls=(allLessons||[]).filter(l=>l.student_id===s.id);
    return ls.find(isTimed)||ls.find(isLiveNow)
      ||ls.filter(l=>l.status==="scheduled"&&new Date(l.starts_at)>Date.now()-3600000*6&&new Date(l.starts_at)<Date.now()+3600000*12).sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at))[0]
      ||null;
  }
  async function deleteOwnStudent(sid){
    if(!visible.some(s=>s.id===sid)) throw new Error(lang==="ar"?"هذا الطالب ليس من طلابك":"This student is not assigned to you");
    if(DEMO){ const d=demoDb(); const before=(d.students||[]).length;
      d.students=(d.students||[]).filter(x=>x.id!==sid);
      ["lessons","homework","videos","materials"].forEach(k=>{ d[k]=(d[k]||[]).filter(x=>x.student_id!==sid); });
      demoSave(d);
      if(d.students.length===before) throw new Error(lang==="ar"?"لم يتم الحذف: الطالب غير موجود":"Not deleted: student not found");
      return; }
    /* Remove the student's uploaded material files first (best effort),
       then child rows the teacher may delete, then the student row
       itself — scoped to teacher_id = me so another teacher's student
       can never be deleted here (RLS policy students_teacher_delete
       in migration.sql enforces the same server-side). Remaining child
       tables cascade from students. Session is never signed out. */
    try{ const {data:mats}=await sb.from("lesson_materials").select("file_path").eq("student_id",sid);
      const paths=(mats||[]).map(m=>m.file_path).filter(Boolean);
      if(paths.length) await sb.storage.from("materials").remove(paths); }catch(_){}
    await trashStudent(sid,"");
    for(const tbl of ["lessons","homework","whiteboards","lesson_materials","lesson_videos","memorization_progress"]){
      const {error}=await sb.from(tbl).delete().eq("student_id",sid);
      if(error&&!/does not exist|schema cache|PGRST205|42P01/i.test(String(error.message||error.code||""))) throw error; }
    const {data:del,error}=await sb.from("students").delete().eq("id",sid).eq("teacher_id",me.id).select();
    if(error) throw error;
    if(!del||!del.length) throw new Error(lang==="ar"?"لم يتم الحذف: لا صلاحية أو الطالب غير موجود":"Not deleted: no permission or student not found");
    const {data:sess}=await sb.auth.getSession();
    if(!sess.session){ const r=await ensureSession(0); if(!r) throw new Error(lang==="ar"?"تم حذف الطالب، لكن الجلسة انتهت — سجّل الدخول مرة أخرى":"Student deleted, but the session expired — please sign in again"); }
  }
  function armDeleteBtn(b,fn){
    b.onclick=async e=>{ e.preventDefault(); e.stopPropagation();
      if(!b.dataset.armed){ b.dataset.armed="1"; const old=b.textContent;
        b.textContent=lang==="ar"?"⚠ اضغط مرة أخرى للحذف النهائي":"⚠ Click again to delete";
        setTimeout(()=>{ if(b.dataset.armed){ delete b.dataset.armed; b.textContent=old; } },5000); return; }
      delete b.dataset.armed; b.disabled=true; b.textContent=lang==="ar"?"جارٍ الحذف…":"Deleting…";
      try{ await fn(); }catch(err){ b.disabled=false; b.textContent="🗑 "+t().deleteBtn; alert(err.message||err); } };
  }
  const openReports=async(id,lessonId)=>{ selectedStudent=id; currentTab="reports"; pendingReportLessonId=lessonId||null;
    await renderStudentDetail(visible.find(s=>s.id===id),nameOf); $("#studentDetail")?.scrollIntoView({behavior:"smooth"}); };
  /* the teacher's own lesson counter, at the top of the page */
  function wireLessonClock(){
    const box=$("#lessonClock"); if(!box) return;
    const ar=lang==="ar", mine=(allLessons||[]).filter(l=>visible.some(s=>s.id===l.student_id));
    const name=id=>visible.find(s=>s.id===id)?.full_name||"";
    /* every timed lesson is saved with its date and time the moment the clock stops; this is the teacher's own record */
    const logged=mine.filter(l=>l.status==="ended"&&(l.started_at||l.taught_minutes)).sort((a,b)=>new Date(b.started_at||b.starts_at)-new Date(a.started_at||a.starts_at));
    const hhmm=iso=>new Date(iso).toLocaleTimeString(ar?"ar-EG":"en-GB",{hour:"numeric",minute:"2-digit"});
    const log=`<details class="card lesson-log"><summary>📒 ${ar?"عداد الحصص":"Lesson counter"} (${logged.length})</summary>
      ${logged.length?`<p class="lg-total">${ar?"المُرسل إلى الإدارة":"Sent to administration"}: <bdi>${logged.reduce((n,l)=>n+lessonMinutes(l),0)} ${ar?"دقيقة":"min"}</bdi></p>`+logged.map(l=>{ const at=l.started_at||l.starts_at, mins=l.taught_minutes||timedMinutes(l);
        return `<div class="lg-row"><strong>${esc(name(l.student_id))}</strong><bdi>${mins?mins+(ar?" دقيقة":" min"):"—"}</bdi>
          <small>${esc(new Date(at).toLocaleDateString(ar?"ar-EG":"en-GB",{weekday:"short",day:"numeric",month:"short"}))} · <bdi>${esc(hhmm(at))}${l.ended_at?" - "+esc(hhmm(l.ended_at)):""}</bdi></small>
          <em class="${l.taught_minutes?"ok":""}">${l.taught_minutes?(ar?"تم الإرسال ✓":"Sent ✓"):(ar?"لم تُرسل بعد":"Not sent yet")}</em></div>`; }).join("")
        :`<p class="muted">${ar?"لا توجد حصص مسجلة بعد":"No lessons recorded yet"}</p>`}</details>`;
    box.innerHTML=log;
  }
  /* one card per student, in the order the teacher works: create the link, paste and save it, send it, enter the lesson. */
  function teacherCardData(s){
    const l=teacherLinkLesson(s), m=lessonMethod(s,l);
    const saved=[l,...(allLessons||[]).filter(x=>x.student_id===s.id).sort((a,b)=>new Date(b.starts_at)-new Date(a.starts_at))].find(x=>x&&validMethodUrl(x.meet_url,m));
    return {l,m,url:saved?normalizeMeetUrl(saved.meet_url):""};
  }
  function teacherCardHtml(s){
    const ar=lang==="ar", {l,m,url}=teacherCardData(s);
    const msg=url?studentLinkMsg(s,l||{meet_url:url,contact_method:m},url):null, email=String(s.contact_email||"").trim(), phone=studentWaDigits(s);
    const icon=label=>document.querySelector(`a.ce[aria-label="${label}"] svg`)?.outerHTML.replace(/wag/g,"wag-t")||"";
    const send=(href,name,label)=>href?`<a class="ce" href="${esc(href)}" ${href.startsWith("https")?'target="_blank" rel="noopener"':""} aria-label="${label}" title="${label}">${icon(name)}</a>`:`<span class="ce tc-off" aria-hidden="true">${icon(name)}</span>`;
    const sendRow=`<div class="tc-send"><span>${ar?"إرسال رابط الحصة للطالب":"Send the lesson link to the student"}</span>
      ${send(msg&&phone?`https://wa.me/${phone}?text=${encMsg(msg.text)}`:"","WhatsApp","WhatsApp")}${send(msg&&email?`mailto:${email}?subject=${encodeURIComponent(msg.subject)}&body=${encMsg(msg.text)}`:"","Gmail",ar?"البريد":"Email")}</div>`;
    const run=(allLessons||[]).find(x=>x.student_id===s.id&&isTimed(x));
    /* one button, one cycle: start, end, send to the administration, then start again. A finished lesson must be sent first. */
    const pending=run?null:(allLessons||[]).filter(x=>x.student_id===s.id&&isUnsent(x)).sort((a,b)=>new Date(a.started_at)-new Date(b.started_at))[0];
    const reviews=(pending?[pending]:[]).map(x=>`<div class="clock-review">${reviewHtml(x,true)}
      <div class="row"><button type="button" class="btn small outline" data-continue="${esc(x.id)}">${ar?"ضغطت بالخطأ؟ أكمل العدّ":"Stopped by mistake? Keep counting"}</button>${timedMinutes(x)<=1?`<button type="button" class="btn small outline" data-discard="${esc(x.id)}">${ar?"إلغاء هذه الحصة":"Discard"}</button>`:""}</div></div>`).join("");
    const clock=pending?`<button type="button" class="lesson-clock send" data-send-minutes="${esc(pending.id)}"><strong>${ar?"إرسال للإدارة":"Send to administration"}</strong></button>`
      :`<button type="button" class="lesson-clock${run?" on":""}" data-tc="clock" aria-pressed="${!!run}">
        ${run?`<b class="lc-time" dir="ltr" data-timer-for="${esc(run.id)}">${fmtClock(elapsedSeconds(run))}</b>`:""}
        <strong>${run?(ar?"إنهاء الحصة":"End lesson"):(ar?"ابدأ الحصة":"Start lesson")}</strong></button>
      ${run&&url?`<a class="btn outline" href="${esc(url)}" target="_blank" rel="noopener">${joinLabel(url)}</a>`:""}`;
    const work=!m?`<label><span>${ar?"ما وسيلة دخول الطالب؟":"How will the student join?"}</span><select data-tc-method><option value="">${ar?"اختر":"Choose"}</option><option value="meet">Google Meet</option><option value="zoom">Zoom</option></select></label>`
      :`<div class="plat-row" style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0">
          ${platBtn("meet",m)}${platBtn("zoom",m)}
        </div>
        <div class="tc-link"><input type="url" dir="ltr" data-tc-url value="${esc(url)}" aria-label="${methodName(m)}"><button type="button" class="btn" data-tc="save">${ar?"حفظ":"Save"}</button></div>
        <p class="error" data-tc-error></p>
        ${sendRow}`;
    return `<div class="card tcard" data-tcard="${esc(s.id)}"><h3>${esc(s.full_name)}</h3>${tutBtn("video-3-teacher")}${run?`<p class="live-now" role="status"><i></i>${ar?"الحصة جارية":"Lesson in progress"}</p>`:""}${clock}${reviews}${work}
      <button type="button" class="btn small outline" data-teacher-reports="${esc(s.id)}">📋 ${ar?"تقارير":"Reports"}</button>
      <details><summary>${ar?"بيانات الطالب":"Student details"}</summary>${studentDetailsTableHtml(s,l)}<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-own-student="${esc(s.id)}">🗑 ${t().deleteBtn}</button></details></div>`;
  }
  async function markTrialDone(s){ if(s.status!=="trial") return;
    try{ if(DEMO){ const d=demoDb(); const st=d.students.find(x=>x.id===s.id); if(st){st.status="trial_done";st.trial_attended_at=new Date().toISOString();} demoSave(d); }
      else { const {error}=await sb.rpc("mark_trial_attended",{sid:s.id}); if(error) throw error; } }catch(err){ alert("تم إرسال المدة لكن تعذّر نقل الطالب من التجريبي: "+err.message); } }
  function wireTeacherCards(sec){
    const ar=lang==="ar";
    const redraw=async()=>{ const y=scrollY; await renderPortal(); scrollTo(0,y); };
    clearInterval(cardTicker);
    cardTicker=setInterval(()=>{ const els=document.querySelectorAll("[data-timer-for]"); if(!els.length){ clearInterval(cardTicker); return; }
      els.forEach(el=>{ const x=(allLessons||[]).find(y=>y.id===el.dataset.timerFor); if(x) el.textContent=fmtClock(elapsedSeconds(x)); }); },1000);
    sec.querySelectorAll("[data-tcard]").forEach(card=>{
      const s=visible.find(x=>x.id===card.dataset.tcard), {l,m,url}=teacherCardData(s);
      const field=card.querySelector("[data-tc-url]"), errBox=card.querySelector("[data-tc-error]");
      let chosen=m;
      const fail=(b,err)=>{ if(b) b.disabled=false; alert((ar?"لم يتم التنفيذ: ":"Not done: ")+(err.message||err)); };
      const newLesson=extra=>addRow("lessons",{student_id:s.id,teacher_id:me.id,title:t().lessonDefault,starts_at:new Date().toISOString(),duration_minutes:lessonLen(),contact_method:m,...extra});
      /* a lesson row that has not started yet can take the link; an ended one never does */
      const open=l&&l.status!=="ended"?l:null;
      const act={
        create:b=>{ chosen=b.dataset.platform||m;
          card.querySelectorAll("[data-platform]").forEach(x=>{ const on=x.dataset.platform===chosen;
            x.classList.toggle("gold",on); x.classList.toggle("outline",!on); x.setAttribute("aria-pressed",on);
            x.style.background=on?"":"#fff"; const tag=x.querySelector("em"); if(tag) tag.style.display=on?"":"none"; });
          window.open(chosen==="zoom"?"https://zoom.us/start/videomeeting":"https://meet.google.com/new","_blank","noopener"); field.focus(); },
        save:async b=>{ const v=field.value.trim();
          if(!validMethodUrl(v,chosen)){ errBox.textContent=ar?`الصق رابط ${methodName(chosen)} صحيح.`:`Paste a valid ${methodName(chosen)} link.`; return; }
          b.disabled=true;
          try{ const patch={meet_url:normalizeMeetUrl(v),contact_method:chosen,status:"live"};
            if(open) await updateLesson(open.id,patch); else await newLesson(patch);
            await redraw(); }catch(err){ fail(b,err); } },
        clock:async b=>{ b.disabled=true;
          const run=(allLessons||[]).find(x=>x.student_id===s.id&&isTimed(x));
          if(!run&&url) window.open(url,"_blank","noopener"); /* must open inside the touch itself */
          try{ if(run){ const patch=endPatch(run); await updateLesson(run.id,patch);
              if(patch.taught_minutes){ await markTrialDone(s); await redraw(); openReports(s.id,run.id); return; } }
            else { const patch={...startPatch(),...(url?{meet_url:url}:{}),contact_method:m||null};
              if(open) await updateLesson(open.id,patch); else await newLesson(patch); }
            await redraw(); }catch(err){ fail(b,err); } }
      };
      card.querySelectorAll("[data-tc]").forEach(b=>b.onclick=()=>act[b.dataset.tc](b));
      card.querySelectorAll("[data-continue]").forEach(b=>b.onclick=async()=>{ const x=(allLessons||[]).find(y=>y.id===b.dataset.continue); if(!x) return; b.disabled=true;
        try{ await updateLesson(x.id,{status:"live",ended_at:null,paused_at:null,paused_seconds:Math.round(Number(x.paused_seconds||0)+secondsSince(x.ended_at))}); await redraw(); }catch(err){ fail(b,err); } });
      card.querySelectorAll("[data-discard]").forEach(b=>b.onclick=async()=>{ b.disabled=true; try{ await updateLesson(b.dataset.discard,{status:"cancelled"}); await redraw(); }catch(err){ fail(b,err); } });
      card.querySelectorAll("[data-send-minutes]").forEach(b=>b.onclick=async()=>{ const id=b.dataset.sendMinutes, inp=card.querySelector(`[data-review-minutes="${id}"]`), mins=Math.round(Number(inp.value));
        if(!(mins>=1&&mins<=240)){ inp.focus(); alert(ar?"اكتب دقائق الحصة (من 1 إلى 240)":"Enter the lesson minutes (1 to 240)"); return; }
        b.disabled=true;
        try{ await updateLesson(id,{taught_minutes:mins});
          await markTrialDone(s);
          alert(ar?`تم الإرسال للإدارة: ${mins} دقيقة`:`Sent to administration: ${mins} minutes`);
          await redraw(); openReports(s.id,id);
        }catch(err){ fail(b,err); } });
      if(field) field.oninput=()=>{ errBox.textContent=""; };
      const method=card.querySelector("[data-tc-method]");
      if(method) method.onchange=async()=>{ const v=methodOf(method.value); if(!v) return;
        try{ if(DEMO){ const d=demoDb(); const st=d.students.find(x=>x.id===s.id); if(st) st.contact_method=v; demoSave(d); }
          else { const {error}=await sb.from("students").update({contact_method:v}).eq("id",s.id); if(error) throw error; }
          await redraw(); }catch(err){ fail(null,err); } };
    });
    sec.querySelectorAll("[data-teacher-reports]").forEach(b=>b.onclick=()=>openReports(b.dataset.teacherReports));
    sec.querySelectorAll("[data-delete-own-student]").forEach(b=>armDeleteBtn(b,async()=>{
      await deleteOwnStudent(b.dataset.deleteOwnStudent);
      if(selectedStudent===b.dataset.deleteOwnStudent) selectedStudent=null;
      alert(ar?"تم حذف الطالب ✅":"Student deleted ✅"); renderPortal(); }));
  }
  /* the teacher books lesson times for his own students */
  function wireTeacherSchedule(sec){
    const ar=lang==="ar";
    SCHED_DATA={lessons:(allLessons||[]).filter(l=>visible.some(s=>s.id===l.student_id)),students:visible||[],nameOf};
    if(!visible.length){ sec.innerHTML=`<p class="muted">${ar?"لم يُسند إليك طلاب بعد.":"No students are assigned to you yet."}</p>`; return; }
    const booked=(allLessons||[]).filter(l=>l.status==="scheduled"&&new Date(l.starts_at)>Date.now()-3600000&&visible.some(s=>s.id===l.student_id))
      .sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at));
    const name=id=>visible.find(s=>s.id===id)?.full_name||"";
    const days=WEEKDAYS(), stu=id=>visible.find(s=>s.id===id);
    const pending=ALL_REQUESTS.filter(r=>r.status==="pending"&&visible.some(s=>s.id===r.student_id));
    const reqHtml=pending.map(r=>{ const times=(r.times||[]).map(x=>new Date(x)); if(!times.length) return "";
      return `<div class="card" style="margin-bottom:12px;border:2px solid #E39A2D"><h3>🕒 ${ar?"طلب مواعيد من":"Times requested by"} ${esc(name(r.student_id))}</h3>
        ${weeklyDual(times,stu(r.student_id))}
        <p class="muted">${times.length} ${ar?"حصص":"lessons"} · ${esc(r.duration_minutes||30)} ${t().minutes} · ${ar?"أولها":"first on"} ${esc(fmtIn(times[0],MYTZ,{day:"numeric",month:"long"}))}</p>
        <div class="row"><button type="button" class="btn gold" data-req-accept="${esc(r.id)}">✅ ${ar?"قبول":"Accept"}</button><button type="button" class="btn outline" data-req-edit="${esc(r.id)}">✏️ ${ar?"تعديل":"Change"}</button></div>
        <form class="form hidden" data-req-form="${esc(r.id)}" style="margin-top:12px"><fieldset class="wide" style="border:0;padding:0;margin:0"><div class="row" style="flex-wrap:wrap;gap:8px">${days.map((d,i)=>`<label class="chip" style="display:inline-flex;flex-direction:row;gap:6px;align-items:center;margin:0"><input type="checkbox" name="day" value="${i}" style="width:auto" ${times.some(x=>x.getDay()===i)?"checked":""}>${d}</label>`).join("")}</div></fieldset>
        <label class="wide"><span>${ar?"الوقت":"Time"} ${esc(myTag())}</span><input name="time" type="time" required value="${String(times[0].getHours()).padStart(2,"0")}:${String(times[0].getMinutes()).padStart(2,"0")}"></label>
        <div class="wide" data-preview></div>
        <div class="wide"><button class="btn gold">${ar?"حفظ":"Save"}</button></div></form></div>`; }).join("");
    sec.innerHTML=reqHtml+`<details style="margin-bottom:14px"><summary>${ar?"➕ إضافة حصة بنفسك":"➕ Add a lesson yourself"}</summary><form id="teacherScheduleForm" class="card form" style="margin-top:10px">
      <label><span>${ar?"الطالب":"Student"}</span><select name="student_id" required><option value="">${ar?"اختر الطالب":"Choose a student"}</option>${visible.map(s=>`<option value="${esc(s.id)}">${esc(s.full_name)}</option>`).join("")}</select></label>
      <label><span>${ar?"موعد الحصة":"Lesson date and time"}</span><input name="starts_at" type="datetime-local"></label>
      <label><span>${ar?"مدة الحصة (بالدقائق)":"Duration (minutes)"}</span><select name="duration_minutes">${[...new Set([30,45,60,90,lessonLen()])].sort((a,b)=>a-b).map(m=>`<option ${m===lessonLen()?"selected":""}>${m}</option>`).join("")}</select></label>
      <div class="wide" id="teacherSchedulePreview"></div>
      <div class="wide row"><button class="btn gold">${ar?"إضافة إلى الجدول":"Add to the schedule"}</button><span class="error" id="teacherScheduleError"></span></div></form></details>
      <h3>${ar?"جدول الحصص القادمة":"Upcoming lessons"} (${booked.length})</h3>
      ${booked.length?booked.map(l=>`<div class="card" style="margin-bottom:10px"><h3>${esc(name(l.student_id))}</h3>
        ${dual(l.starts_at,stu(l.student_id))}<p class="muted">${esc(l.duration_minutes||45)} ${t().minutes}</p>
        <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-unschedule="${esc(l.id)}">🗑 ${t().deleteBtn}</button></div>`).join("")
        :`<p class="muted">${ar?"لا توجد حصص مجدولة.":"No lessons scheduled."}</p>`}`;
    const form=$("#teacherScheduleForm"), err=$("#teacherScheduleError");
    form.oninput=()=>{ const f=new FormData(form), at=new Date(f.get("starts_at")), st=stu(f.get("student_id")); $("#teacherSchedulePreview").innerHTML=st&&!isNaN(at)?dual(at,st):""; };
    const takenOf=id=>new Set(booked.filter(l=>l.student_id===id).map(l=>new Date(l.starts_at).getTime()));
    const lessonRows=(st,list,minutes)=>list.map(at=>({student_id:st.id,teacher_id:me.id,title:t().lessonDefault,starts_at:at.toISOString(),duration_minutes:minutes,meet_url:null,contact_method:methodOf(st.contact_method)||null,status:"scheduled"}));
    sec.querySelectorAll("[data-req-accept]").forEach(b=>b.onclick=async()=>{ const r=pending.find(x=>x.id===b.dataset.reqAccept), st=stu(r.student_id); b.disabled=true;
      /* a late answer moves the whole pattern forward a week at a time, so no lesson lands in the past */
      let list=(r.times||[]).map(x=>new Date(x));
      while(list.length&&list[0]<=Date.now()) list=list.map(x=>new Date(x.getTime()+7*864e5));
      const taken=takenOf(st.id);
      try{ await addLessonRows(lessonRows(st,list.filter(x=>!taken.has(x.getTime())),Number(r.duration_minutes)||30));
        await saveRequest(r.id,{status:"accepted",answered_at:new Date().toISOString()}); await renderPortal(); }catch(ex){ b.disabled=false; alert(ex.message||ex); } });
    sec.querySelectorAll("[data-req-form]").forEach(f=>{ const r=pending.find(x=>x.id===f.dataset.reqForm), st=stu(r.student_id);
      const slots=()=>{ const data=new FormData(f); return weeklySlots(data.getAll("day").map(Number),data.get("time"),localDay(),(r.times||[]).length,takenOf(st.id)); };
      const preview=()=>{ f.querySelector("[data-preview]").innerHTML=weeklyDual(slots(),st); };
      f.oninput=preview;
      sec.querySelector(`[data-req-edit="${r.id}"]`).onclick=()=>{ f.classList.toggle("hidden"); preview(); };
      f.onsubmit=async e=>{ e.preventDefault(); const list=slots(); if(!list.length) return; const btn=f.querySelector("button"); btn.disabled=true;
        try{ await addLessonRows(lessonRows(st,list,Number(r.duration_minutes)||30)); await saveRequest(r.id,{status:"changed",answered_at:new Date().toISOString()}); await renderPortal(); }catch(ex){ btn.disabled=false; alert(ex.message||ex); } }; });
    form.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(form), st=visible.find(s=>s.id===f.get("student_id")), at=new Date(f.get("starts_at"));
      if(!st) return;
      if(!(at>Date.now())){ err.textContent=ar?"اختر موعدًا لم يمضِ وقته.":"Choose a time in the future."; return; }
      if(booked.some(l=>l.student_id===st.id&&new Date(l.starts_at).getTime()===at.getTime())){ err.textContent=ar?"هذا الموعد مضاف من قبل لهذا الطالب.":"This time is already booked for this student."; return; }
      const btn=form.querySelector("button"); btn.disabled=true;
      try{ await addRow("lessons",{student_id:st.id,teacher_id:me.id,title:t().lessonDefault,starts_at:at.toISOString(),duration_minutes:Number(f.get("duration_minutes"))||30,meet_url:null,contact_method:methodOf(st.contact_method)||null,status:"scheduled"});
        await renderPortal(); }catch(ex){ btn.disabled=false; err.textContent=ex.message||ex; } };
    sec.querySelectorAll("[data-unschedule]").forEach(b=>armDeleteBtn(b,async()=>{ const id=b.dataset.unschedule;
      if(DEMO){ const d=demoDb(); d.lessons=(d.lessons||[]).filter(x=>x.id!==id); demoSave(d); }
      else{ const {data,error}=await sb.from("lessons").delete().eq("id",id).select("id"); if(error) throw error; if(!data||!data.length) throw new Error(ar?"تعذّر حذف الحصة.":"The lesson could not be deleted."); }
      await renderPortal(); }));
  }
  async function wireTeacherPortal(){
    const sec=$("#teacherSection"); if(!sec) return;
    wireLessonClock();
    /* only the pressed button's content stays on screen */
    { const open=!!teacherSection, child=teacherSection==="trial"||teacherSection==="current";
      document.querySelectorAll("[data-teacher-home]").forEach(x=>x.classList.toggle("hidden",open));
      $("#lessonClock")?.classList.toggle("hidden",open);
      $("#teacherStudentTabs")?.classList.toggle("hidden",teacherSection!=="mine");
      const back=$("#teacherBack"); if(back){ back.classList.toggle("hidden",!open);
        back.onclick=()=>{ teacherSection=child?"mine":null; selectedStudent=null; $("#studentDetail").innerHTML=""; wireTeacherPortal(); }; } }
    document.querySelectorAll("[data-teacher-section]").forEach(b=>b.onclick=()=>{
      teacherSection=b.dataset.teacherSection;
      const mine=["mine","trial","current"].includes(teacherSection);
      document.querySelectorAll("[data-teacher-section]").forEach(x=>{ const k=x.dataset.teacherSection;
        if(x.classList.contains("adm-main")) x.classList.toggle("active",mine?k==="mine":k===teacherSection);
        else x.classList.toggle("gold",k===teacherSection); });
      $("#studentDetail").innerHTML=""; wireTeacherPortal(); });
    const delBtn=(attr,id)=>`<button type="button" class="btn small" style="background:#B3261E;color:#fff" ${attr}="${esc(id)}">🗑 ${t().deleteBtn}</button>`;
    if(!teacherSection||teacherSection==="mine"){ sec.innerHTML=""; return; }
    if(teacherSection==="trial"||teacherSection==="current"){
      const list=teacherSection==="trial"?trialSt:mainSt;
      sec.innerHTML=list.length?`<div class="grid3">${list.map(teacherCardHtml).join("")}</div>`
        :`<p class="muted">${teacherSection==="trial"?t().noTrialStudents:t().noCurrentStudents}</p>`;
      wireTeacherCards(sec);
      return;
    }
    if(teacherSection==="library"){ sec.innerHTML=teacherLibraryHtml(); wireTeacherLibrary(sec);
      if(!LIB_LOADED){ LIB_LOADED=true; loadLibraryBooks().then(()=>{ if(teacherSection==="library"){ sec.innerHTML=teacherLibraryHtml(); wireTeacherLibrary(sec); } }); }
      return; }
    if(teacherSection==="ready"){ sec.innerHTML=readyLessonsHtml(); wireReadyLessons(sec); return; }
    if(teacherSection==="reports"){ const myRep=(REPORTS_CACHE||allReports||[]).filter(r=>r.teacher_id===me.id); sec.innerHTML=teacherReportsHtml(myRep,visible,lang==="ar"); sec.querySelectorAll("[data-tr-open]").forEach(b=>b.onclick=()=>openReports(b.dataset.trOpen)); return; }
    if(teacherSection==="schedule"){ wireTeacherSchedule(sec); sec.insertAdjacentHTML("beforeend","<div id=\"schedTeacher\"></div>"); mountSchedule(document.getElementById("schedTeacher")); return; }
    if(teacherSection==="finance"){
      const row=payRow(me,allLessons,students,paySettings,payouts);
      sec.innerHTML=`<h3>${lang==="ar"?"حسابي":"My pay"}</h3>${teacherPayHtml([row],false)}`;
      return;
    }
    if(teacherSection==="contact"){
      sec.innerHTML=adminContactHtml();
      return;
    }
    if(teacherSection==="board"){
      /* v90: the board works even with no students assigned yet — the
         teacher's own board is always available, student boards join
         the selector as students are assigned. */
      if(!selectedStudent||!visible.some(s=>s.id===selectedStudent)) selectedStudent=visible[0]?.id||null;
      sec.innerHTML=`<div class="card" style="margin-bottom:14px"><label><span>${t().boardStudent}</span>
        <select id="boardStudentSel">
          <option value="__own__" ${visible.length?"":"selected"}>${lang==="ar"?"سبورتي الخاصة":"My own board"}</option>
          ${visible.map(s=>`<option value="${esc(s.id)}" ${s.id===selectedStudent?"selected":""}>${esc(s.full_name)}</option>`).join("")}
        </select></label>
        ${visible.length?"":`<p class="muted">${t().noStudentsYet} ${lang==="ar"?"ارسم على سبورتك الخاصة إلى أن يُسند إليك طالب.":"Draw on your own board until a student is assigned to you."}</p>`}
        </div><div id="teacherBoardBox"></div>`;
      const sel=$("#boardStudentSel");
      const openBoard=async()=>{
        if(sel.value==="__own__"){
          $("#studentDetail").innerHTML="";
          const boxEl=$("#teacherBoardBox");
          boxEl.innerHTML=boardHtml(true);
          const own=await fetchTeacherBoard();
          wireBoard(boxEl,{strokes:own.strokes,canEdit:true,localKey:"teacher-"+me.id,save:saveTeacherBoard,names:visible.map(s=>s.full_name)});
          return;
        }
        $("#teacherBoardBox").innerHTML="";
        selectedStudent=sel.value; currentTab="board";
        renderStudentDetail(visible.find(s=>s.id===selectedStudent),nameOf); };
      sel.onchange=openBoard; openBoard();
      return;
    }
    /* materials: teacher uploads books (PDF) / images / videos for one
       of his own students; list shows his students' materials, each
       with its own delete button. Existing lesson_materials + private
       "materials" storage bucket (20MB limit) — no new service. */
    const ids=visible.map(s=>s.id);
    let mats=[], matsError=null;
    /* v93: show the section immediately (never leave the previous
       section on screen while loading) — Sara had 0 students and
       «مظهرش»: the old trial list stayed visible during the fetch. */
    sec.innerHTML=`<h3>📚 ${t().myMaterials}</h3><p class="muted">${lang==="ar"?"جارٍ تحميل المواد التعليمية…":"Loading educational materials…"}</p>`;
    sec.scrollIntoView({behavior:"smooth",block:"start"});
    /* v89 (Abu Aisha, 2026-12-28): «اعملي في الاداره زر اسمه تحميل
       كتب، لما احمل تظهر تلقائيا عند المعلمين كانهم هما اللي
       محملينا». Admin-uploaded books are lesson_materials rows with
       student_id NULL (see admin-books-v89.sql); they merge into every
       teacher's «المواد التعليمية» list exactly like his own uploads.
       If the SQL has not run yet the query simply returns none. */
    if(DEMO) mats=(demoDb().materials||[]).filter(m=>ids.includes(m.student_id)||!m.student_id);
    else {
      /* v93: two plain queries merged — admin materials (student_id
         NULL) ALWAYS, even with 0 students, plus own students'
         materials. Errors are surfaced, never swallowed into an
         empty list (v92 ignored the error, so any RLS/query failure
         looked like «no materials»). */
      const [adm,own]=await Promise.all([
        sb.from("lesson_materials").select("*").is("student_id",null).order("created_at",{ascending:false}),
        ids.length?sb.from("lesson_materials").select("*").in("student_id",ids).order("created_at",{ascending:false}):Promise.resolve({data:[],error:null})
      ]);
      if(adm.error) matsError=adm.error;
      if(own.error&&!matsError) matsError=own.error;
      const seen=new Set();
      mats=[...(adm.data||[]),...(own.data||[])].filter(m=>!seen.has(m.id)&&seen.add(m.id))
        .sort((a,b)=>String(b.created_at||"").localeCompare(String(a.created_at||"")));
    }
    const kindLabel={text:t().matText,pdf:t().matBook,image:t().matImage,video:t().matVideoFile,link:t().matLink};
    /* v93 keeps v92 list-first; v92 (Abu Aisha): «المواد التعليمية المواد اللي انضافت» — added
       materials list first (admin + own, with count), then the
       «إضافة مواد تعليمية» form. Admin materials have no delete
       button here; teacher deletes only his own (student_id set). */
    sec.innerHTML=`<h3>📚 ${t().myMaterials} (${mats.length})</h3>`+(matsError?`<p class="error">${lang==="ar"?"تعذّر تحميل بعض المواد التعليمية: ":"Could not load some educational materials: "}${esc(matsError.message||matsError)}</p>`:"")+`<p class="muted">${lang==="ar"?"هذه المواد المضافة فعلًا — مواد الإدارة وموادك — ويمكنك إضافة موادك من نموذج «إضافة مواد تعليمية» بالأسفل.":"These are the materials actually added — administration materials and yours — and you can add yours from the “Add Educational Materials” form below."}</p>`+(mats.length?mats.map(m=>`<div class="card" style="margin-bottom:10px">
      <h3>${esc(m.title)} <span class="chip">${esc(kindLabel[m.kind]||m.kind)}</span></h3>
      <p class="muted">${esc(visible.find(s=>s.id===m.student_id)?.full_name||"")}</p>
      ${m.kind==="text"?`<p style="white-space:pre-wrap">${esc(m.body||"")}</p>`:""}
      ${m.kind==="video"&&m.url&&ytId(m.url)?`<div style="position:relative;padding-top:56.25%"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(m.url)}?rel=0" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px"></iframe></div>`:""}
      ${m.kind==="link"&&m.url?`<a class="btn small gold" href="${esc(m.url)}" target="_blank" rel="noopener">${t().openMaterial}</a>`:""}
      <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">
      ${m.file_path?`<button type="button" class="btn small gold" data-open-own-material="${esc(m.id)}">${t().openMaterial}</button>`:""}
      ${m.student_id?delBtn("data-delete-own-material",m.id):""}
      </div><div id="tMatView-${esc(m.id)}" style="margin-top:10px"></div></div>`).join("")
      :`<p class="muted">${lang==="ar"?"لا مواد تعليمية مضافة بعد.":"No educational materials added yet."}</p>`)+(`<form id="teacherMaterialForm" class="card form" style="margin-bottom:14px"><h3 class="wide">${t().addMaterial}</h3>
      ${visible.length?"":`<p class="muted wide">${lang==="ar"?"مواد الإدارة ظاهرة بالأعلى ويمكنك فتحها الآن. إضافة مادة جديدة من عندك تحتاج إلى طالب مسند إليك تربط المادة به — عند إسناد طالب إليك سيُفعَّل النموذج.":"Administration materials are listed above and open now. Adding your own material needs a student assigned to you to attach it to — this form activates as soon as a student is assigned."}</p>`}
      <label><span>${t().materialStudent}</span><select name="student_id" required ${visible.length?"":"disabled"}>${visible.length?visible.map(s=>`<option value="${esc(s.id)}">${esc(s.full_name)}</option>`).join(""):`<option value="">${lang==="ar"?"لا طلاب مسندون إليك بعد":"No students assigned yet"}</option>`}</select></label>
      <label><span>${t().title}</span><input name="title" required></label>
      <label><span>${t().materialKind}</span><select name="kind" id="tMatKind">
        <option value="pdf">${t().matBook}</option><option value="image">${t().matImage}</option>
        <option value="video">${t().matVideoFile}</option><option value="link">${t().matLink}</option></select></label>
      <label class="wide" id="tMatFileWrap"><span>${t().matFile}</span><input name="file" type="file" accept="application/pdf,image/*,video/*">
        <span class="muted">${t().materialFileHint}</span></label>
      <label class="wide hidden" id="tMatUrlWrap"><span>${lang==="ar"?"الرابط":"Link"}</span><input name="url" dir="ltr" placeholder="https://…"></label>
      <div class="wide row"><button class="btn gold small" ${visible.length?"":"disabled"}>${t().uploadMaterial}</button><span class="error" id="tMatError"></span></div></form>`);
    const kindSel=$("#tMatKind");
    if(kindSel){ const sync=()=>{ const isUrl=kindSel.value==="video"||kindSel.value==="link"; $("#tMatUrlWrap").classList.toggle("hidden",!isUrl); const fw=$("#tMatFileWrap"); if(fw) fw.classList.toggle("hidden",kindSel.value==="link"); };
      kindSel.onchange=sync; sync(); }
    const form=$("#teacherMaterialForm");
    if(form) form.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(form);
      const sid=f.get("student_id"), kind=f.get("kind"), file=f.get("file"), url=String(f.get("url")||"").trim();
      try{
        if(!visible.some(s=>s.id===sid)) throw new Error(lang==="ar"?"اختر طالبًا من طلابك":"Choose one of your students");
        let filePath=null;
        if(file&&file.size){
          if(file.size>20*1024*1024) throw new Error(t().fileTooBig);
          const okType=kind==="pdf"?file.type==="application/pdf":kind==="image"?file.type.startsWith("image/"):file.type.startsWith("video/");
          if(!okType) throw new Error(lang==="ar"?"نوع الملف لا يناسب نوع المادة المختار":"File type does not match the chosen material type");
          if(DEMO) throw new Error("Demo mode: file upload needs the live site.");
          filePath=`${sid}/${Date.now()}-${file.name.replace(/[^A-Za-z0-9._-]/g,"_")}`;
          const {error:upErr}=await sb.storage.from("materials").upload(filePath,file);
          if(upErr) throw upErr;
        }
        if((kind==="pdf"||kind==="image")&&!filePath) throw new Error(lang==="ar"?"اختر الملف أولًا":"Choose the file first");
        if(kind==="link"&&!/^https?:\/\//i.test(url)) throw new Error(lang==="ar"?"الصق رابط مادة صحيح يبدأ بـ https://":"Paste a valid material link starting with https://");
        if(kind==="video"&&!filePath&&!ytId(url)) throw new Error(t().ytInvalid);
        try{ await addRow("lesson_materials",{student_id:sid,title:f.get("title"),kind,
          body:null,url:(kind==="link"||(kind==="video"&&!filePath))?url:null,file_path:filePath}); }
        catch(err){ if(filePath&&!DEMO) await sb.storage.from("materials").remove([filePath]).catch(()=>{}); throw err; }
        wireTeacherPortal();
      }catch(err){ $("#tMatError").textContent=err.message||err; } };
    sec.querySelectorAll("[data-open-own-material]").forEach(b=>b.onclick=async()=>{
      const m=mats.find(x=>x.id===b.dataset.openOwnMaterial); if(!m||!m.file_path) return;
      const {data,error}=await sb.storage.from("materials").createSignedUrl(m.file_path,3600);
      if(error){ alert(error.message); return; }
      $("#tMatView-"+m.id).innerHTML=m.kind==="image"
        ?`<img src="${data.signedUrl}" alt="${esc(m.title)}" style="max-width:100%;border-radius:12px">`
        :m.kind==="video"
        ?`<video controls src="${data.signedUrl}" style="width:100%;border-radius:12px"></video>`
        :`<iframe src="${data.signedUrl}" title="${esc(m.title)}" style="width:100%;height:70vh;border:0;border-radius:12px"></iframe>
          <p><a href="${data.signedUrl}" target="_blank" rel="noopener">${t().openMaterial} PDF</a></p>`; });
    sec.querySelectorAll("[data-delete-own-material]").forEach(b=>armDeleteBtn(b,async()=>{
      const m=mats.find(x=>x.id===b.dataset.deleteOwnMaterial); if(!m) return;
      if(DEMO){ const d=demoDb(); d.materials=(d.materials||[]).filter(x=>x.id!==m.id); demoSave(d); }
      else{
        if(m.file_path){ const {error:rmErr}=await sb.storage.from("materials").remove([m.file_path]); if(rmErr) throw rmErr; }
        try{ const mm=(await sb.from("lesson_materials").select("*").eq("id",m.id)).data||[]; if(mm.length) await trashAdd("material",mm[0].title||"","lesson_materials",mm); }catch(_){}
        const {data:del,error}=await sb.from("lesson_materials").delete().eq("id",m.id).eq("student_id",m.student_id).select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(lang==="ar"?"لم يتم الحذف: لا صلاحية أو المادة غير موجودة":"Not deleted: no permission or material not found"); }
      wireTeacherPortal(); }));
  }

  function wireStudentCards(){ const listBox=document.getElementById("studentList")||document; listBox.querySelectorAll("[data-delete-student]").forEach(b=>b.onclick=async e=>{ e.preventDefault(); e.stopPropagation();
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=lang==="ar"?"⚠ اضغط مرة أخرى للحذف النهائي":"⚠ Click again to delete"; setTimeout(()=>{delete b.dataset.armed;},5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=lang==="ar"?"جارٍ الحذف…":"Deleting…";
    const sid=b.dataset.deleteStudent;
    try{
      if(DEMO){ const d=demoDb(); const before=(d.students||[]).length;
        d.students=(d.students||[]).filter(x=>x.id!==sid); demoSave(d);
        if(d.students.length===before) throw new Error(lang==="ar"?"لم يتم الحذف: الطالب غير موجود":"Not deleted: student not found"); }
      else{
        await trashStudent(sid,"");
        for(const tbl of ["lessons","homework","whiteboards","memorization_progress"]){
      const {error}=await sb.from(tbl).delete().eq("student_id",sid);
          if(error&&!/does not exist|schema cache|PGRST205|42P01/i.test(String(error.message||error.code||""))) throw error; }
        let {data:del,error}=await sb.from("students").delete().eq("id",sid).select();
        if(!error&&(!del||!del.length)){ const r2=await sb.from("trial_requests").delete().eq("id",sid).select(); del=r2.data; error=r2.error; }
        if(error) throw error;
        if(!del||!del.length) throw new Error(lang==="ar"?"لم يتم الحذف: لا صلاحية أو الطالب غير موجود":"Not deleted: no permission or student not found");
        /* Confirm the admin session survived the delete; refresh it if the
           token merely expired mid-delete. Never sign out here. */
        const {data:sess}=await sb.auth.getSession();
        if(!sess.session){ const r=await ensureSession(0); if(!r) throw new Error(lang==="ar"?"تم حذف الطالب، لكن الجلسة انتهت — سجّل الدخول مرة أخرى":"Student deleted, but the session expired — please sign in again"); }
      }
      const card=b.closest(".card")||b.parentElement; if(card) card.remove();
      /* do not leave the deleted student's details on screen */
      if(selectedStudent===sid){ selectedStudent=null; const det=document.getElementById("studentDetail"); if(det) det.innerHTML=""; }
      const tg=document.getElementById("studentsToggle");
      if(tg){ const n=parseInt((tg.textContent.match(/\((\d+)\)/)||[])[1]||"0",10);
        tg.innerHTML=tg.innerHTML.replace(/\(\d+\)/,"("+Math.max(0,n-1)+")"); }
      alert(lang==="ar"?"تم حذف الطالب ✅":"Student deleted ✅");
    }catch(err){ b.disabled=false; b.textContent="🗑 "+(lang==="ar"?"حذف":"Delete"); alert(err.message||err); }
  });
    listBox.querySelectorAll("[data-student]").forEach(b=>b.onclick=()=>{ selectedStudent=b.dataset.student;
    renderStudentDetail(visible.find(s=>s.id===selectedStudent),nameOf); });
    listBox.querySelectorAll("[data-start-lesson]").forEach(b=>b.onclick=()=>{ selectedStudent=b.dataset.startLesson; currentTab="lessons";
      renderStudentDetail(visible.find(s=>s.id===selectedStudent),nameOf);
      setTimeout(()=>$("#studentDetail")?.scrollIntoView({behavior:"smooth"}),300); });
    listBox.querySelectorAll("[data-link-teacher]").forEach(b=>b.onclick=()=>{
      const sid=b.dataset.linkTeacher, box3=document.getElementById("linkBox-"+sid); if(!box3) return;
      box3.innerHTML=`<p style="margin-top:10px"><strong>${t().chooseTeacherList}</strong></p>`+
        (ALL_TEACHERS.length?ALL_TEACHERS.map(tc=>`<button class="btn small outline" style="margin:3px" data-pick-teacher="${tc.id}" data-for-student="${sid}">${esc(tc.full_name)}</button>`).join("")
        :`<p class="muted">${t().noData}</p>`);
      box3.querySelectorAll("[data-pick-teacher]").forEach(pb=>pb.onclick=async()=>{
        pb.disabled=true;
        try{
          if(DEMO){ const d=demoDb(); const st=d.students.find(x=>x.id===sid); if(st) st.teacher_id=pb.dataset.pickTeacher; demoSave(d); }
          else { const {error}=await sb.from("students").update({teacher_id:pb.dataset.pickTeacher}).eq("id",sid); if(error) throw error; }
          box3.innerHTML=`<p><strong>${t().linkedOk}: ${esc(pb.textContent)}</strong></p>`;
          setTimeout(renderPortal,900);
        }catch(err){ box3.innerHTML=`<p class="error">${esc(err.message||err)}</p>`; }
      });
    }); }
}
let ALL_TEACHERS=[],ALL_LESSONS_CACHE=[],ALL_USERS_CACHE=[],ADMIN_PW={},REPORTS_CACHE=null;
const subOf=s=>(window.ADMIN_SUBS||[]).find(r=>acceptedStudent(r,[s]));
const onTrial=s=>s.status==="trial"||s.status==="trial_done";
const inTrial=s=>onTrial(s)&&!subOf(s);
function lessonUseHtml(s,sr){ const ar=lang==="ar";
  const done=(ALL_LESSONS_CACHE||[]).filter(l=>l.student_id===s.id&&lessonMinutes(l)).sort((a,b)=>new Date(b.started_at||b.starts_at)-new Date(a.started_at||a.starts_at));
  if(!done.length) return "";
  const now=new Date(), used=done.filter(l=>{ const d=new Date(l.started_at||l.starts_at); return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear(); }).reduce((n,l)=>n+lessonMinutes(l),0);
  const count=Number(s.lessons_per_month)||Number((String(sr?.plan||"").match(/(\d+)\s*(?:حصص|حصة|classes)/)||[])[1])||0, total=count*30, min=ar?"دقيقة":"min";
  return `<p class="lesson-use"><strong>${ar?"آخر حصة":"Last lesson"}:</strong> <bdi>${lessonMinutes(done[0])} ${min}</bdi><br><strong>${ar?"المستخدم هذا الشهر":"Used this month"}:</strong> <bdi>${used}${total?(ar?" من ":" of ")+total:""} ${min}</bdi></p>`; }
function studentCards(list,nameOf){
  if(!list.length) return `<p class="muted">${t().noData}</p>`;
  return `<div class="grid3">${list.map(s=>{
    const next=(ALL_LESSONS_CACHE||[]).filter(l=>l.student_id===s.id&&l.status==="scheduled"&&new Date(l.starts_at)>new Date()).sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at))[0];
    const admin=me&&me.role==="admin", sr=admin?subOf(s):null;
    return `<div class="card"><h3>${s.student_no?`<span class="chip">${lang==="ar"?"رقم":"No."} ${esc(s.student_no)}</span> `:""}${esc(s.full_name)}</h3>
    ${admin&&onTrial(s)?`<div style="margin:10px 0">${s.non_subscription_reason?`<p class="muted">${lang==="ar"?"سبب عدم الاشتراك":"Why not subscribed"}: ${esc(s.non_subscription_reason)}</p>`:""}<button type="button" class="btn small gold" data-activate-student="${s.id}" ${sr?`data-sub-id="${esc(sr.id)}"`:""}>${sr?(lang==="ar"?"✅ قبول الطالب":"✅ Accept student"):(lang==="ar"?"اشترك، انقله إلى المشتركين":"Subscribed, move to subscribers")}</button></div>`:""}
    ${sr&&!onTrial(s)?`${acceptHtml(sr,ALL_USERS_CACHE,[s],u=>ADMIN_PW[String(u.username||"").toLowerCase()]||"")}<p class="muted">${esc(String(sr.plan||"").replace(/ \| receipt:[^ ]+/,""))}</p>${receiptButtons(sr)}`:""}
    ${sr&&onTrial(s)?`<p class="muted">${esc(String(sr.plan||"").replace(/ \| receipt:[^ ]+/,""))}</p>${receiptButtons(sr)}`:""}
    <p><span class="chip">${esc(s.age_group||"—")}</span> <span class="chip">${esc(s.course||"")}</span></p>
    <p class="muted">${t().age}: ${esc(s.age??"—")} · ${esc(s.country||"")} · ${t().status}: ${esc(arv(s.status||"active"))}</p>
    <p class="muted">${t().teacher}: ${esc(nameOf(s.teacher_id))}</p>
    ${admin?lessonUseHtml(s,sr):""}
    ${next?`<p><strong>${t().nextLessonAt}:</strong> ${esc(fmtDT(next.starts_at))} · ${esc(next.title||"")}</p>`:""}
    <div class="row"><button class="btn small gold" data-student="${s.id}">${t().overview}</button>
    ${me&&me.role==="admin"?`<button class="btn small" data-link-teacher="${s.id}">${t().linkTeacher}</button>`:""}
    ${me&&me.role==="teacher"?`<button class="btn small gold" data-start-lesson="${s.id}">${t().startLessonBtn}</button>`:""}
    ${me&&me.role==="admin"?`<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-student="${s.id}" data-student-name="${esc(s.full_name)}">🗑 ${lang==="ar"?"حذف":"Delete"}</button>`:""}</div>
    ${me&&me.role==="teacher"?`<p class="muted small">${t().joinEarly}</p>`:""}
    <div id="linkBox-${s.id}"></div></div>`;}).join("")}</div>`;
}
/* the student picks the weekly times; the teacher accepts or changes them */
function studentScheduleHtml(s,d){ const ar=lang==="ar", days=WEEKDAYS();
  const head=`<div class="card" id="scheduleCard" style="margin-top:14px;border:2px solid #E39A2D"><h3>📅 ${ar?"مواعيد حصصي":"My lesson times"}</h3>${tutBtn("video-5-schedule")}`;
  if(!s.teacher_id) return head+`<p class="muted">${ar?"ستتمكن من اختيار المواعيد بعد تعيين المعلم.":"You can pick times once a teacher is assigned."}</p></div>`;
  const mine=ALL_REQUESTS.filter(r=>r.student_id===s.id), pend=mine.find(r=>r.status==="pending"), last=mine.filter(r=>r.status!=="pending").pop();
  const up=upcomingOf(d.lessons,s.id).sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at));
  const list=up.length?`<p style="margin-top:10px"><strong>${ar?"حصصك القادمة":"Your coming lessons"} (${up.length})</strong></p>${weeklyDual(up.map(l=>new Date(l.starts_at)),s)}<p class="muted">${ar?"أقرب حصة":"Next one"}: ${esc(fmtIn(up[0].starts_at,MYTZ,{weekday:"long",day:"numeric",month:"long"}))}</p>`:"";
  if(pend){ const times=(pend.times||[]).map(x=>new Date(x));
    return head+`<p>⏳ <strong>${ar?"أرسلنا مواعيدك للمعلم، وفي انتظار موافقته.":"Your times were sent to your teacher. Waiting for approval."}</strong></p>${weeklyDual(times,s)}<p class="muted">${times.length} ${ar?"حصص، أولها":"lessons, first on"} ${esc(fmtIn(times[0],MYTZ,{day:"numeric",month:"long"}))}</p>
      <button type="button" class="btn small outline" id="cancelRequest">${ar?"تغيير المواعيد":"Change my times"}</button></div>`; }
  const note=last&&up.length?`<p>${last.status==="accepted"?(ar?"✅ وافق المعلم على مواعيدك.":"✅ Your teacher accepted your times."):(ar?"✏️ عدّل المعلم المواعيد، وهذه هي المواعيد الجديدة.":"✏️ Your teacher changed the times. These are the new ones.")}</p>`:"";
  const left=quotaOf(s)-up.length;
  if(left<=0) return head+note+`<p class="muted">${ar?`كل حصص باقتك (${quotaOf(s)}) مجدولة.`:`All ${quotaOf(s)} lessons of your package are scheduled.`}</p>${list}</div>`;
  return head+note+`<p class="muted">${ar?`باقتك ${quotaOf(s)} حصة في الشهر، وبقي لك ${left} لتحديد مواعيدها.`:`Your package has ${quotaOf(s)} lessons a month; ${left} still to schedule.`}</p>
    <form id="studentScheduleForm" class="form">
      <fieldset class="wide" style="border:0;padding:0;margin:0"><legend>${ar?`اختر الأيام (${Math.ceil(quotaOf(s)/4)} كحد أقصى في الأسبوع)`:`Pick days (up to ${Math.ceil(quotaOf(s)/4)} a week)`}</legend><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:6px">${days.map((x,i)=>`<label class="chip" style="display:inline-flex;flex-direction:row;gap:6px;align-items:center;margin:0"><input type="checkbox" name="day" value="${i}" style="width:auto">${x}</label>`).join("")}</div></fieldset>
      <label><span>${ar?"الوقت":"Time"} ${esc(myTag())}</span><input name="time" type="time" required></label>
      <div class="wide" id="studentScheduleSum"></div>
      <div class="wide row"><button class="btn gold">${ar?"تأكيد":"Confirm"}</button><span class="error" id="studentScheduleError"></span></div></form>${list}</div>`; }
function wireStudentSchedule(s,d,nameOf){ const ar=lang==="ar";
  const redraw=()=>renderPortal();
  const cancel=$("#cancelRequest"); if(cancel) cancel.onclick=async()=>{ const r=ALL_REQUESTS.find(x=>x.student_id===s.id&&x.status==="pending"); cancel.disabled=true;
    try{ if(DEMO){ const dd=demoDb(); dd.requests=(dd.requests||[]).filter(x=>x.id!==r.id); demoSave(dd); }
      else{ try{ const sq=(await sb.from("schedule_requests").select("*").eq("id",r.id)).data||[]; if(sq.length) await trashAdd("schedule",(lang==="ar"?"طلب موعد":"Schedule request"),"schedule_requests",sq); }catch(_){}
        const {error}=await sb.from("schedule_requests").delete().eq("id",r.id); if(error) throw error; } await redraw(); }catch(ex){ cancel.disabled=false; alert(ex.message||ex); } };
  const form=$("#studentScheduleForm"); if(!form) return;
  const err=$("#studentScheduleError"), sum=$("#studentScheduleSum"), maxDays=Math.ceil(quotaOf(s)/4);
  const up=upcomingOf(d.lessons,s.id), taken=new Set(up.map(l=>new Date(l.starts_at).getTime()));
  const slots=()=>{ const f=new FormData(form); return weeklySlots(f.getAll("day").map(Number),f.get("time"),localDay(),quotaOf(s)-up.length,taken); };
  form.oninput=e=>{ err.textContent="";
    if(e&&e.target.name==="day"&&form.querySelectorAll("[name=day]:checked").length>maxDays){ e.target.checked=false; err.textContent=ar?`باقتك تسمح بـ ${maxDays} أيام في الأسبوع.`:`Your package allows ${maxDays} days a week.`; }
    const list=slots(); sum.innerHTML=list.length?weeklyDual(list,s)+esc(ar?`${list.length} حصص، أولها ${fmtIn(list[0],MYTZ,{day:"numeric",month:"long"})}.`:`${list.length} lessons, first on ${fmtIn(list[0],MYTZ,{day:"numeric",month:"long"})}.`):""; };
  form.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(form), list=slots();
    if(!f.getAll("day").length){ err.textContent=ar?"اختر يومًا واحدًا على الأقل.":"Choose at least one day."; return; }
    if(!list.length) return; const btn=form.querySelector("button"); btn.disabled=true;
    const row={student_id:s.id,times:list.map(x=>x.toISOString()),duration_minutes:lessonLen(),status:"pending"};
    try{ if(DEMO){ const dd=demoDb(); dd.requests=dd.requests||[]; dd.requests.push({id:"r"+Date.now(),created_at:new Date().toISOString(),...row}); demoSave(dd); }
      else{ const {error}=await sb.from("schedule_requests").insert(row); if(error) throw error; } await redraw(); }catch(ex){ btn.disabled=false; err.textContent=ex.message||ex; } }; }
let homeShownFor=null;
function learnerNav(tabs){ const L=(a,e)=>lang==="ar"?a:e;
  const main=[["home","follow",L("حصتي","My lesson")],["homework","tpl",L("واجباتي","Homework")],["materials","books",L("المواد","Materials")],["board","guide",L("السبورة","Board")]];
  const rest=tabs.filter(([k])=>!main.some(m=>m[0]===k)).sort((a,b)=>(b[0]==="lessons")-(a[0]==="lessons")).map(([k,label])=>[k,k==="overview"?L("ملفي","My profile"):label]);
  if(me.role==="student") rest.push(["contact",t().contactAdmin]);
  if(currentTab!=="none") return `<div style="margin-bottom:12px"><button type="button" class="btn small outline" data-tab="none">${L("→ رجوع","← Back")}</button></div>`;
  return `<div class="card adm" style="margin-bottom:16px"><div class="adm-grid">${main.map(([k,icon,label])=>`<button type="button" class="btn adm-main ${currentTab===k?"active":""}" data-tab="${k}"><span class="i">${ADMIN_ICONS[icon]}</span><span class="l">${label}</span></button>`).join("")}</div>
    <details style="margin-top:12px" ${rest.some(([k])=>k===currentTab)?"open":""}><summary>${L("المزيد","More")}</summary><div class="tabs" style="margin-top:8px">${rest.map(([k,label])=>`<button class="tab ${currentTab===k?"active":""}" data-tab="${k}">${label}</button>`).join("")}</div></details></div>`; }
/* v272: the trial student sees one banner with the class time and two buttons;
   the reply is written on the request and read back by the administration. */
async function trialConfirmState(){
  if(DEMO){ const d=demoDb(); const st=(d.students||[]).find(x=>x.profile_id===me.id)||null;
    const tr=(d.trials||[]).find(r=>r.trial_at&&((st&&String(r.student_id)===String(st.id))||(!r.student_id&&String(r.name||"").trim()===String(me.full_name||"").trim())));
    return tr?{trial_at:tr.trial_at,trial_tz:tr.trial_tz||null,confirm_status:tr.confirm_status||"pending",name:tr.name}:null; }
  try{ const {data,error}=await sb.rpc("trial_confirm_state"); if(error) return null;
    if(!data) return null; return Array.isArray(data)?(data[0]||null):data; }catch(_){ return null; }
}
async function mountTrialBanner(){
  const box=$("#trialBanner"); if(!box) return;
  const st=await trialConfirmState(); if(!st||!st.trial_at) return;
  const ar=lang==="ar";
  /* the student reads their own device clock, with its city named */
  const tz=MYTZ;
  const day=fmtIn(st.trial_at,tz,{weekday:"long",day:"numeric",month:"long"});
  const time=fmtIn(st.trial_at,tz,{hour:"numeric",minute:"2-digit"});
  const draw=()=>{ const k=String(st.confirm_status||"pending");
    box.innerHTML=`<div class="card" style="border:2px solid #E39A2D;background:#FFFBF2">
      <p style="margin:0 0 6px;font-weight:800;font-size:1.05rem">${ar?"حصتك التجريبية":"Your trial class"}</p>
      <p style="margin:0 0 10px">${ar?`حصتك يوم <strong>${esc(day)}</strong> الساعة <strong>${esc(time)}</strong> بتوقيتك (${esc(placeOf(tz))}).`
        :`Your class is on <strong>${esc(day)}</strong> at <strong>${esc(time)}</strong> your time (${esc(placeOf(tz))}).`}</p>
      ${k==="pending"?`<p style="margin:0 0 8px;font-weight:700">${ar?"مناسب؟":"Does it suit you?"}</p>
        <div class="row"><button type="button" class="btn gold" id="tcOk">${ar?"موافق":"Suitable"}</button><button type="button" class="btn outline" id="tcNo">${ar?"غير مناسب":"Not suitable"}</button></div>`
      :`<p style="margin:0;font-weight:700;color:${k==="ok"?"#2E7D32":"#B3261E"}">${k==="ok"?(ar?"تم إرسال ردك: موافق ✅":"Reply sent: suitable ✅"):(ar?"تم إرسال ردك: غير مناسب":"Reply sent: not suitable")}</p>`}
    </div>`;
    const send=async(status)=>{
      try{
        if(DEMO){ const d=demoDb(); const meSt=(d.students||[]).find(x=>x.profile_id===me.id)||null;
          const row=(d.trials||[]).find(r=>r.trial_at&&((meSt&&String(r.student_id)===String(meSt.id))||(!r.student_id&&String(r.name||"").trim()===String(me.full_name||"").trim())));
          if(!row) throw new Error("not found"); row.confirm_status=status; row.confirm_at=new Date().toISOString(); demoSave(d); }
        else { const {error}=await sb.rpc("trial_confirm_reply",{p_status:status}); if(error) throw error; }
        st.confirm_status=status; draw();
      }catch(e){ const p=document.createElement("p"); p.className="error"; p.textContent=ar?"لم يُحفظ ردك — حاول مرة أخرى":"Your reply was not saved — try again"; box.appendChild(p); }
    };
    const ok=$("#tcOk"), no=$("#tcNo");
    if(ok) ok.onclick=()=>send("ok"); if(no) no.onclick=()=>send("not_ok");
  };
  draw();
}
async function renderStudentDetail(s,nameOf){
  const box=$("#studentDetail"); if(!s){box.innerHTML="";return;}
  /* v97: a stale reports tab from another role/session must never
     render for student/parent. */
  if(currentTab==="reports"&&me.role!=="admin"&&me.role!=="teacher") currentTab="overview";
  const learner=me.role==="student"||me.role==="parent";
  if(learner&&homeShownFor!==me.id){ homeShownFor=me.id; currentTab="none"; }
  if(!learner&&currentTab==="home") currentTab="overview";
  const d=await fetchStudentDetail(s.id);
  const done=d.curriculum.filter(c=>c.status==="completed").length;
  const pct=d.curriculum.length?Math.round(done/d.curriculum.length*100):0;
  const canEdit = me.role==="admin"||me.role==="teacher";
  /* Teacher sees NO detail tabs (v76): only the lesson card with
     create-link / send-by-email / send-on-WhatsApp / delete, the
     lessons list with a delete button per lesson, or the interactive
     whiteboard when opened from its main button. Admin/student/parent
     keep their tabs. */
  const tabs=me.role==="teacher"?[]:[["overview",t().overview],["lessons",t().lessons],["homework",t().homework],["board",t().board],["materials",t().materials],...(canEdit?[["teacherLibrary",t().teacherLibrary],["readyLessons",t().readyLessons]]:[]),...(me.role==="admin"?[["reports",lang==="ar"?"تقارير":"Reports"]]:[])];
  let body="";
  if(currentTab==="overview"){
    /* v256 (Abu Aisha 2026-12-31 «خلي التقرير يكون في صفحه الطالب»):
       every report the teacher submits shows on this student's own page,
       newest first, in whichever admin list the student sits in now. */
    const rp=[...(d.reports||[])].sort((a,b)=>String(b.lesson_date||b.created_at||"").localeCompare(String(a.lesson_date||a.created_at||""))||String(b.created_at||"").localeCompare(String(a.created_at||"")));
    const mineReports = me.role==="teacher" ? rp.filter(r=>r.teacher_id===me.id) : rp;
    const reportBlock = (me.role==="admin"||me.role==="teacher")
      ? `<div class="card" style="margin-top:14px" data-student-reports="${esc(s.id)}"><h3>📋 ${lang==="ar"?"تقارير الحصص":"Lesson reports"} (${mineReports.length})</h3>
        ${d.reportsError?`<p class="error">${lang==="ar"?"تعذّر تحميل التقارير: ":"Could not load reports: "}${esc(d.reportsError.message||d.reportsError)}</p>`:""}
        ${mineReports.length?mineReports.map(r=>reportCardHtml(r,lang==="ar",{})).join(""):`<p class="muted">${lang==="ar"?"لا تقارير لهذا الطالب بعد.":"No reports for this student yet."}</p>`}</div>`
      : "";
    body=`<div class="card"><h3>${esc(s.full_name)}</h3>
    <p>${t().age}: ${esc(s.age)} · ${t().ageGroup}: ${esc(s.age_group)} · ${t().country}: ${esc(s.country||"—")}</p>
    <p>${t().course}: ${esc(s.course||"—")} · ${t().teacher}: ${esc(nameOf(s.teacher_id))} · ${t().parent}: ${esc(nameOf(s.parent_id))}</p>
    <p>${t().startDate}: ${esc(s.start_date||"—")} · ${t().status}: ${esc(arv(s.status||"active"))}</p></div>${reportBlock}`;
  }
  const table=(rows,cols)=>rows.length?`<table><tr>${cols.map(c=>`<th>${c[0]}</th>`).join("")}</tr>${rows.map(r=>`<tr>${cols.map(c=>`<td>${esc(c[1](r))}</td>`).join("")}</tr>`).join("")}</table>`:`<p class="muted">${t().noData}</p>`;
  if(currentTab==="curriculum") body=table(d.curriculum,[[t().title,r=>arv(r.title)],[t().status,r=>arv(r.status)]]);
  if(currentTab==="exams") body=table(d.exams,[[t().title,r=>r.title],[t().score,r=>r.score],[t().date,r=>r.exam_date]]);
  if(currentTab==="revision") body=table(d.revision,[[t().title,r=>r.title],[t().status,r=>arv(r.status)]]);
  if(currentTab==="attendance") body=table(d.attendance,[[t().date,r=>r.session_date],[t().status,r=>r.present?t().present:t().absent],[t().note,r=>r.note||""]]);
  if(currentTab==="notes") body=table(d.notes,[[t().note,r=>r.note],[t().date,r=>localDay(r.created_at)]]);
  if(currentTab==="homework"){
    const rows=[...(d.homework||[])].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
    body=(canEdit?`<form id="homeworkForm" class="card form" style="margin-bottom:14px"><h3 class="wide">${t().homework}</h3>
      <label><span>${t().homeworkTitle}</span><input name="title" required></label>
      <label><span>${t().dueDate}</span><input name="due_date" type="date"></label>
      <label class="wide"><span>${t().homeworkDetails}</span><input name="details"></label>
      <div class="wide"><button class="btn gold small">${t().add}</button></div></form>`:"")
    +(rows.length?rows.map(h=>`<div class="card" style="margin-bottom:10px"><h3>${esc(h.title)}</h3>
      ${h.details?`<p>${esc(h.details)}</p>`:""}<p class="muted">${t().dueDate}: ${esc(h.due_date||"—")} · <span class="chip">${h.status==="done"?t().done:t().pendingHw}</span></p>
      ${h.status!=="done"?`<button class="btn gold small" data-hw-done="${h.id}">${t().markDone}</button>`:""}</div>`).join(""):`<p class="muted">${t().noData}</p>`);
  }
  if(currentTab==="level"){
    const scores=d.exams.map(e=>{const m=String(e.score||"").match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);return m?Number(m[1])/Number(m[2])*100:null;}).filter(v=>v!==null);
    const examAvg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):null;
    const att=d.attendance.length?Math.round(d.attendance.filter(a=>a.present).length/d.attendance.length*100):null;
    const overall=Math.round((pct+(examAvg??pct)+(att??pct))/3);
    const lvl=overall>=85?"Advanced":overall>=65?"Upper-intermediate":overall>=45?"Intermediate":overall>=25?"Elementary":"Beginner";
    const next=d.curriculum.find(c=>c.status!=="completed");
    const bar=(label,v)=>`<p><strong>${label}: ${v===null?"—":v+"%"}</strong></p><div class="progress"><div style="width:${v||0}%"></div></div>`;
    body=`<div class="card"><h3>${t().levelTitle}: ${arv(lvl)} (${overall}%)</h3>
      ${bar(t().curriculumProgress,pct)}${bar(t().examAvg,examAvg)}${bar(t().attendanceRate,att)}
      <p style="margin-top:12px"><strong>${t().nextMilestone}:</strong> ${esc(next?arv(next.title):"—")}</p>
      <p class="muted">${t().ageGroup}: ${esc(s.age_group)} · ${t().course}: ${esc(s.course||"—")}</p></div>`;
  }
  if(currentTab==="library"){
    body=Object.entries(CURRICULUM_LIBRARY).map(([grp,units])=>`<div class="card" style="margin-bottom:14px;${grp===s.age_group?"border:2px solid var(--gold,#E39A2D)":""}">
      <h3>${t().ageGroup} ${esc(grp)}${grp===s.age_group?` <span class="chip">${t().currentAgeGroup}</span>`:""}</h3>
      <p class="muted">${units.length} ${t().units} · ${units.reduce((n,u)=>n+u[1].length,0)} ${t().lessonsCount}</p>
      ${units.map(([unit,lessons],ui)=>`<h4>${ui+1}. ${esc(unit)}</h4><ol>${lessons.map(l=>`<li>${esc(l)}</li>`).join("")}</ol>
      ${canEdit?`<button class="btn small gold" data-add-unit="${esc(grp)}|${ui}">${t().addToStudent}: ${esc(unit)}</button>`:""}`).join("")}
      </div>`).join("");
  }
  if(currentTab==="board"){
    const allVideos=[...STARTER_VIDEOS.map(([title,url],i)=>({id:"starter"+i,title,url})),...(d.videos||[])];
    body=boardHtml(canEdit)
    +(me.role==="teacher"?"":`<div class="card"><h3>${t().videoLibrary}</h3>
    <div id="videoPlayer" style="margin-bottom:12px"></div>
    ${allVideos.map(v=>`<div class="row" style="justify-content:space-between;margin-bottom:8px"><span>${esc(v.title)}</span>
      <span class="row" style="gap:6px"><button class="btn small gold" data-play-video="${esc(v.url)}">${t().play}</button>${(canEdit&&!String(v.id).startsWith("starter"))?`<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-del-video="${esc(v.id)}">🗑 ${lang==="ar"?"حذف":"Delete"}</button>`:""}</span></div>`).join("")}
    ${canEdit?`<form id="videoForm" class="form" style="margin-top:14px"><h4 class="wide">${t().addVideo}</h4>
      <label><span>${t().videoTitle}</span><input name="title" required></label>
      <label><span>${t().videoUrl}</span><input name="url" dir="ltr" placeholder="https://www.youtube.com/watch?v=…" required></label>
      <div class="wide row"><button class="btn gold small">${t().add}</button><span class="error" id="videoError"></span></div></form>`:""}
    </div>`);
  }
  if(currentTab==="materials"){
    const kindLabel={text:t().matText,pdf:t().matPdf,image:t().matImage,video:t().matVideo,link:t().matLink};
    body=(canEdit?`<form id="materialForm" class="card form" style="margin-bottom:14px"><h3 class="wide">${t().designCurriculum}</h3>
      <label><span>${t().title}</span><input name="title" required></label>
      <label><span>${t().role}</span><select name="kind" id="matKind">
        <option value="text">${t().matText}</option><option value="pdf">${t().matPdf}</option>
        <option value="image">${t().matImage}</option><option value="video">${t().matVideo}</option>
        <option value="link">${t().matLink}</option></select></label>
      <label class="wide" data-mat="text"><span>${t().matBody}</span><textarea name="body" rows="6" style="width:100%"></textarea></label>
      <label class="wide hidden" data-mat="file"><span>${t().matFile}</span><input name="file" type="file" accept="application/pdf,image/*,video/*"></label>
      <label class="wide hidden" data-mat="url"><span>${t().videoUrl}</span><input name="url" dir="ltr" placeholder="https://…"></label>
      <div class="wide row"><button class="btn gold small">${t().add}</button><span class="error" id="matError"></span></div></form>`:"")
    +((d.materials||[]).length?[...d.materials].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).map(m=>`<div class="card" style="margin-bottom:10px">
      <h3>${esc(m.title)} <span class="chip">${esc(kindLabel[m.kind]||m.kind)}</span></h3>
      ${m.kind==="text"?`<p style="white-space:pre-wrap">${esc(m.body||"")}</p>`:""}
      ${m.kind==="video"&&ytId(m.url)?`<div style="position:relative;padding-top:56.25%"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(m.url)}?rel=0" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px"></iframe></div>`:""}
      ${m.kind==="link"&&m.url?`<a class="btn small gold" href="${esc(m.url)}" target="_blank" rel="noopener">${t().openMaterial}</a>`:""}
      ${m.file_path?`<button class="btn small gold" data-open-material="${m.id}">${t().openMaterial}</button>`:""}
      ${canEdit?`<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-material="${m.id}">🗑 ${t().deleteBtn}</button>`:""}
      <div id="matView-${m.id}" style="margin-top:10px"></div>
      </div>`).join(""):`<p class="muted">${t().noData}</p>`);
  }
  if(currentTab==="teacherLibrary"&&canEdit){
    body=`<div class="card" style="margin-bottom:14px"><h3>${t().teacherLibrary}</h3>
      <input id="libSearch" placeholder="${t().searchLibrary}" style="width:100%"></div>
      ${libAdminHtml()}
      <div class="card" style="margin-bottom:14px"><h3>${t().videoLibrary}</h3><div id="libPlayer" style="margin-bottom:12px"></div>
      ${STARTER_VIDEOS.map(([title,url])=>`<div class="row" style="justify-content:space-between;margin-bottom:8px" data-lib-item="${esc(title.toLowerCase())}"><span>${esc(title)}</span>
        <button class="btn small gold" data-lib-video="${esc(url)}">${t().play}</button></div>`).join("")}</div>`
    +libAll().map(([cat,items])=>`<div class="card" style="margin-bottom:14px" data-lib-cat><h3>${esc(cat)}</h3>
      ${items.map(([title,desc,url])=>`<div class="row" style="justify-content:space-between;margin-bottom:10px" data-lib-item="${esc((title+" "+desc).toLowerCase())}">
        <span><strong>${esc(title)}</strong><br><span class="muted">${esc(desc)} · ${t().officialSource}</span></span>
        <a class="btn small gold" href="${esc(url)}" target="_blank" rel="noopener">${t().openMaterial}</a></div>`).join("")}</div>`).join("");
  }
  if(currentTab==="readyLessons"&&canEdit){
    body=`<div id="readyPlayer" style="margin-bottom:14px"></div>`+READY_LESSONS.map((l,i)=>readyCardHtml(l,i,{assign:true})).join("");
  }
  if(currentTab==="reports"&&(me.role==="admin"||me.role==="teacher")){
    /* v95 (Abu Aisha): «بعد نهايه الحصه تقرير عن الحصه من المعلم هو
       درس ايه للطالب ويتجدول عنده في زر اسمه تقارير تحت اسم كل
       طالب» + «تفضل موجود ماتتحذفش الا لما المعلم يحذفها بنفسه».
       Teacher writes after the lesson; reports stay listed newest
       first under the student; the ONLY delete is the report's own
       teacher, two clicks (RLS in reports-v95.sql enforces the same
       server-side).
       v97 (Abu Aisha): «تقارير المعلم اللي يقدر يشوفها الاداره فقط
       والمعلم» — admin reads only, the owning teacher reads/writes/
       deletes his own; student/parent get NO reports tab, NO fetch,
       and RLS denies them server-side. */
    const ar=lang==="ar";
    const rows=[...(d.reports||[])].sort((a,b)=>String(b.lesson_date||b.created_at||"").localeCompare(String(a.lesson_date||a.created_at||""))||String(b.created_at||"").localeCompare(String(a.created_at||"")));
    const ended=[...(d.lessons||[])].filter(l=>l.status==="ended").sort((a,b)=>new Date(b.starts_at)-new Date(a.starts_at));
    const pend=ended.find(l=>l.id===pendingReportLessonId)||ended[0]||null;
    const today=localDay();
    body=`<h3>📋 ${ar?"تقارير الحصص":"Lesson reports"} — ${esc(s.full_name)} (${rows.length})</h3>`
    +(d.reportsError?`<p class="error">${ar?"تعذّر تحميل التقارير (يلزم تشغيل SQL التقارير مرة واحدة قبل النشر): ":"Could not load reports (the reports SQL must run once before publishing): "}${esc(d.reportsError.message||d.reportsError)}</p>`:"")
    +(me.role==="teacher"?`<form id="reportForm" class="card form" style="margin-bottom:16px">
      <h3 class="wide">${ar?"تقرير حصة جديد":"New lesson report"}</h3>
      <label><span>${ar?"الحصة":"Lesson"}</span><select name="lesson_id" id="reportLessonSel">
        <option value="">${ar?"بدون حصة محددة":"No specific lesson"}</option>
        ${ended.map(l=>`<option value="${esc(l.id)}" data-date="${esc(l.starts_at?localDay(l.starts_at):"")}" ${pend&&l.id===pend.id?"selected":""}>${esc(fmtDT(l.starts_at))} · ${esc(l.title||t().lessonDefault)}</option>`).join("")}
      </select></label>
      <label><span>${ar?"تاريخ الحصة":"Lesson date"}</span><input name="lesson_date" id="reportDate" type="date" required value="${esc(pend&&pend.starts_at?localDay(pend.starts_at):today)}"></label>
      <div class="wide"><span class="muted small" style="display:block;margin-bottom:6px">${ar?"نوع الحصة":"Lesson type"}</span>
        <div class="row" style="flex-wrap:wrap;gap:8px">${REPORT_TYPES.map(([k,a,e])=>`<button type="button" class="btn small outline" data-chips="type" data-val="${k}">${ar?a:e}</button>`).join("")}</div>
        <input type="hidden" name="type" value=""></div>
      <div class="wide"><span class="muted small" style="display:block;margin-bottom:6px">${ar?"السورة والآيات":"Surah and verses"}</span>
        <select name="surah" style="width:100%"><option value="">${ar?"— اختر السورة —":"— choose surah —"}</option>${SURAH_AR.map((n,i)=>`<option value="${i+1}">${i+1}. ${esc(surahName(i+1,ar))}</option>`).join("")}</select>
        <div class="row" style="gap:8px;margin-top:8px">
          <label style="flex:1;min-width:0"><span class="muted small">${ar?"من آية":"From verse"}</span><input name="ayah_from" type="number" min="1" max="286" inputmode="numeric" style="width:100%"></label>
          <label style="flex:1;min-width:0"><span class="muted small">${ar?"إلى آية":"To verse"}</span><input name="ayah_to" type="number" min="1" max="286" inputmode="numeric" style="width:100%"></label>
        </div></div>
      <div class="wide"><span class="muted small" style="display:block;margin-bottom:6px">${ar?"التقييم":"Grade"}</span>
        <div class="row" style="flex-wrap:wrap;gap:8px">${REPORT_GRADES.map(([k,a,e])=>`<button type="button" class="btn small outline" data-chips="grade" data-val="${k}">${ar?a:e}</button>`).join("")}</div>
        <input type="hidden" name="grade" value=""></div>
      <div class="wide"><span class="muted small" style="display:block;margin-bottom:6px">${ar?"يحتاج عملًا على":"Needs work on"}</span>
        <div class="row" style="flex-wrap:wrap;gap:8px">${REPORT_SKILLS.map(([k,a,e])=>`<button type="button" class="btn small outline" data-chips="skills" data-multi="1" data-val="${k}">${ar?a:e}</button>`).join("")}</div>
        <input type="hidden" name="skills" value=""></div>
      <div class="wide"><span class="muted small" style="display:block;margin-bottom:6px">${ar?"الواجب القادم":"Next homework"}</span>
        <div class="row" style="flex-wrap:wrap;gap:8px">${REPORT_HW.map(([k,a,e])=>`<button type="button" class="btn small outline" data-chips="hw" data-val="${k}">${ar?a:e}</button>`).join("")}</div>
        <input type="hidden" name="hw" value="">
        <input name="hw_note" placeholder="${ar?"تفاصيل الواجب (اختياري)":"Homework details (optional)"}" style="width:100%;margin-top:8px"></div>
      <label class="wide"><span>${ar?"ملاحظات للمشرف (اختياري)":"Note for the admin (optional)"}</span><textarea name="notes" rows="2" style="width:100%"></textarea></label>
      <div class="wide row"><button class="btn gold small">${ar?"حفظ التقرير":"Save report"}</button><span class="error" id="reportError"></span></div>
      <p class="muted wide">${ar?"يبقى التقرير محفوظًا ولا يُحذف إلا إذا حذفته بنفسك.":"The report stays saved and is only deleted if you delete it yourself."}</p></form>`:"")
    +(rows.length?rows.map(r=>reportCardHtml(r,ar,{footer:me.role==="teacher"&&r.teacher_id===me.id?`<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-report="${esc(r.id)}">🗑 ${t().deleteBtn}</button>`:""})).join(""):`<p class="muted">${ar?"لا تقارير بعد لهذا الطالب.":"No reports yet for this student."}</p>`);
  }
  if(currentTab==="lessons"){
    const rows=[...(d.lessons||[])].sort((a,b)=>new Date(b.starts_at)-new Date(a.starts_at));
    body=(canEdit&&me.role!=="teacher"?`<form id="scheduleForm" class="card form" style="margin-bottom:14px"><h3 class="wide">${t().scheduleLesson}</h3>
      <label><span>${t().lessonTitle}</span><input name="title" placeholder="${esc(t().lessonDefault)}"></label>
      <label><span>${t().lessonTime} ${lang==="ar"?"،":","} ${esc(myTag())}</span><input name="starts_at" type="datetime-local"></label>
      <label><span>${t().duration}</span><select name="duration_minutes">${[...new Set([30,45,60,90,lessonLen()])].sort((a,b)=>a-b).map(m=>`<option ${m===lessonLen()?"selected":""}>${m}</option>`).join("")}</select></label>
      <div class="wide"><button class="btn gold small">${t().scheduleLesson}</button></div></form>`:"")
    +(rows.length?rows.map(l=>`<div class="card" style="margin-bottom:10px"><h3>${esc(l.title||t().lessonDefault)}</h3>
      ${dual(l.starts_at,s)}<p>${esc(l.duration_minutes||45)} ${t().minutes} · <span class="chip">${esc(t()[l.status]||l.status)}</span></p>
      <div class="row">
      ${(l.status==="live"||l.status==="scheduled")?joinBtnHtml(s,l,"small"):""}
      ${canEdit&&me.role!=="teacher"&&l.status==="scheduled"?`<button class="btn small outline" data-cancel-lesson="${l.id}">${t().cancelLesson}</button>`:""}
      ${canEdit?`<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-lesson="${l.id}">🗑 ${t().deleteBtn}</button>`:""}
      ${canEdit&&l.status==="live"&&l.started_at?`<button type="button" class="btn small" data-break-lesson="${l.id}">${t().breakBtn}</button><button type="button" class="btn small outline" data-end-lesson="${l.id}">${t().endLesson}</button>`:""}
      ${canEdit&&l.status==="break"?`<button type="button" class="btn gold small" data-resume-lesson="${l.id}" data-url="${esc(l.meet_url||"")}">${t().resumeBtn}</button><button type="button" class="btn small outline" data-end-lesson="${l.id}">${t().endLesson}</button>`:""}
      ${me.role!=="teacher"&&l.status==="scheduled"?`<button class="btn small outline" data-ics="${l.id}">${t().addCalendar}</button>`:""}
      </div></div>`).join(""):`<p class="muted">${t().noUpcoming}</p>`);
  }
  if(canEdit && !["overview","lessons","homework","level","library","board","materials","teacherLibrary","readyLessons","reports"].includes(currentTab)) body+=`<form id="addForm" class="card form" style="margin-top:14px">
    <label class="wide"><span>${currentTab==="notes"?t().note:t().title}</span><input name="title" required></label>
    ${currentTab==="exams"?`<label><span>${t().score}</span><input name="score" placeholder="18/20"></label>`:""}
    ${currentTab==="attendance"?`<label><span>${t().status}</span><select name="present"><option value="true">${t().present}</option><option value="false">${t().absent}</option></select></label>`:""}
    ${(currentTab==="curriculum"||currentTab==="revision")?`<label><span>${t().status}</span><select name="status"><option>pending</option><option>in_progress</option><option>completed</option></select></label>`:""}
    <div class="wide"><button class="btn gold small">${t().add}</button></div></form>`;
  const now=Date.now();
  const liveLesson=(d.lessons||[]).find(isTimed)||(d.lessons||[]).find(isLiveNow);
  const nextLesson=(d.lessons||[]).filter(l=>l.status==="scheduled"&&new Date(l.starts_at)>now-3600000).sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at))[0];
  const soon=nextLesson && new Date(nextLesson.starts_at)-now<86400000;
  if(nextLesson && new Date(nextLesson.starts_at)-now<900000 && "Notification" in window && Notification.permission==="granted" && sessionStorage.getItem("notified-"+nextLesson.id)!=="1"){
    sessionStorage.setItem("notified-"+nextLesson.id,"1"); new Notification(t().reminderSoon,{body:`${nextLesson.title||t().lessonDefault} · ${fmtDT(nextLesson.starts_at)}`});
  }
  /* ONE link-control block for the teacher (Abu Aisha 2026-12-28:
     "وفي زراير مكرره"): get-link button for the student's chosen
     method only + paste field + save + the email/WhatsApp send pair,
     all in a single form. Previously startBtnHtml (get+send) rendered
     in the next-lesson row AND again in an extra row AND a third send
     button inside the hidden paste form, plus per-lesson rows in the
     lessons tab. All of those duplicates are gone; the lessons tab
     keeps join/cancel/break/end only. Students never get this form. */
  const linkLesson=liveLesson||nextLesson||null;
  const linkMethod=lessonMethod(s,linkLesson);
  const linkExisting=linkLesson&&validMethodUrl(linkLesson.meet_url,linkMethod)?normalizeMeetUrl(linkLesson.meet_url):"";
  const linkControls=!canEdit?"":linkMethod?`<form id="meetForm" class="form" style="margin-top:12px">
      <p class="wide muted">${t().meetStep}</p>
      <input type="hidden" name="lesson_id" value="${linkLesson?esc(linkLesson.id):""}"><input type="hidden" name="contact_method" value="${linkMethod}">
      <label class="wide"><span id="meetFormLabel">${methodName(linkMethod)}</span><input name="meet_url" dir="ltr" value="${esc(linkExisting)}" placeholder="${linkMethod==="zoom"?"https://zoom.us/j/…":"https://meet.google.com/…"}" required></label>
      <div class="wide row">${startBtnHtml(s,linkLesson,"")}<button class="btn gold">${t().saveLink}</button><span id="meetSendWrap">${sendLinkBtnsHtml(s,linkLesson,"")}</span><span class="error" id="meetError"></span></div>
    </form>`
    :`<div class="row" style="margin-top:10px">${startBtnHtml(s,linkLesson,"")}</div>`;
  /* v98 (Abu Aisha): «المعلم مش بيعرف يعمل ايقاف او انهاء للحصه من
     الزراير». Root cause: pause/end rendered ONLY for live/break
     lessons, and a lesson only turns live when the teacher pastes +
     saves the meeting link — a scheduled lesson actually being taught
     (link created/joined but not saved) had NO pause/end buttons at
     all in the teacher view, and resume vanished in break without a
     valid meet_url. Pause/end now show for scheduled too, resume
     always shows in break, and the end handler no longer swallows
     failures silently (see handlers below). */
  const reviews=me.role==="teacher"?(d.lessons||[]).filter(isUnsent).map(reviewHtml).join(""):"";
  const lessonCard=reviews+`<div class="card" style="margin-top:18px;border:2px solid var(--gold,#E39A2D)">
    ${liveLesson?`<h3>${liveLesson.status==="break"?"☕ "+t().lessonBreak:liveLesson.started_at?"🔴 "+t().lessonLive:"🔗 "+(lang==="ar"?"رابط الحصة جاهز":"The class link is ready")}</h3><p>${esc(liveLesson.title||t().lessonDefault)}</p>${dual(liveLesson.starts_at,s)}
      ${isTimed(liveLesson)?`<p class="lesson-timer" dir="ltr" data-lesson-timer>${fmtClock(elapsedSeconds(liveLesson))}</p>`:""}
      <div class="row">${liveLesson.status==="live"&&!learner?joinBtnHtml(s,liveLesson,""):""}
      ${!liveLesson.started_at&&liveLesson.status==="live"?`${me.role==="teacher"?`<button type="button" class="btn gold" data-begin-lesson="${liveLesson.id}">▶ ${t().startLesson}</button>`:""}`:""}${canEdit&&liveLesson.status==="live"&&liveLesson.started_at?`<button type="button" class="btn" data-break-lesson="${liveLesson.id}">${t().breakBtn}</button>`:""}${canEdit&&liveLesson.status==="break"?`<button type="button" class="btn gold" data-resume-lesson="${liveLesson.id}" data-url="${esc(liveLesson.meet_url||"")}">${t().resumeBtn}</button>`:""}${canEdit&&isTimed(liveLesson)?`<button type="button" class="btn outline" data-end-lesson="${liveLesson.id}">⏹ ${t().endLesson}</button>`:""}</div>`
    :nextLesson?`<h3>${soon?"⏰ ":""}${t().nextLesson}</h3><p><strong>${esc(nextLesson.title||t().lessonDefault)}</strong> · ${esc(nextLesson.duration_minutes||45)} ${t().minutes}</p>${dual(nextLesson.starts_at,s)}
      ${soon?`<p><strong>${t().reminderSoon}</strong></p>`:""}
      <div class="row">${learner?"":joinBtnHtml(s,nextLesson,"")}
      ${me.role==="teacher"?`<button type="button" class="btn gold" data-begin-lesson="${nextLesson.id}">▶ ${t().startLesson}</button>`:""}
      <button class="btn small outline" data-ics="${nextLesson.id}">${t().addCalendar}</button></div>`
    :`<h3>${t().lessons}</h3><p class="muted">${canEdit?t().noUpcoming:t().lessonWaiting}</p><div class="row">${me.role==="teacher"?`<button type="button" class="btn gold" data-begin-lesson="${""}">▶ ${t().startLesson}</button>`:""}</div>`}
    ${linkControls}
    ${s.status==="trial_done"&&(me.role==="student"||me.role==="parent")?`<form id="noSubForm" class="form" style="margin-top:12px">
      <p class="wide"><strong>We hope you enjoyed your free trial class 🌿</strong><br><span class="muted">If you are not ready to subscribe yet, tell us why — it helps us improve. / إذا لم تكن مستعدًا للاشتراك بعد، أخبرنا بالسبب.</span></p>
      <label class="wide"><span>Why haven't you subscribed yet? / لماذا لم تشترك بعد؟</span><textarea name="reason" rows="3" required placeholder="e.g. price, timing, need to think…">${esc(s.non_subscription_reason||"")}</textarea></label>
      <div class="wide row"><button class="btn gold">Send / إرسال</button><span class="muted" id="noSubNote"></span></div>
    </form>`:""}
    </div>`;
  const schedCard=(me.role==="student"||me.role==="parent")?studentScheduleHtml(s,d):"";
  box.innerHTML=me.role==="teacher"
    ?`<h3 style="margin-top:26px">${esc(s.full_name)}</h3>${(currentTab==="board"||currentTab==="reports")?body:lessonCard+body}`
    :learner?`<h3 style="margin-top:26px">${esc(s.full_name)}</h3>${currentTab==="home"||currentTab==="none"?learnerJoinHtml(s,d):""}${learnerNav(tabs)}${currentTab==="home"?schedCard+lessonCard:currentTab==="none"?"":currentTab==="contact"?adminContactHtml():body}`
    :`<h3 style="margin-top:26px">${esc(s.full_name)}</h3>${lessonCard}
    <div class="tabs" style="margin-top:18px">${tabs.map(([k,label])=>`<button class="tab ${currentTab===k?"active":""}" data-tab="${k}">${label}</button>`).join("")}</div>${body}`;
  wireStudentSchedule(s,d,nameOf);
  box.querySelectorAll("[data-save-method]").forEach(b=>b.onclick=async()=>{
    const sel=b.parentElement.querySelector("[data-method-select]"); const m=methodOf(sel&&sel.value); if(!m) return;
    b.disabled=true;
    try{
      if(DEMO){ const dd=demoDb(); const st=dd.students.find(x=>x.id===s.id); if(st) st.contact_method=m;
        (dd.lessons||[]).filter(l=>l.student_id===s.id&&["scheduled","live","break"].includes(l.status)).forEach(l=>l.contact_method=m); demoSave(dd); }
      else{ const {error}=await sb.from("students").update({contact_method:m}).eq("id",s.id); if(error) throw error;
        await sb.from("lessons").update({contact_method:m}).eq("student_id",s.id).in("status",["scheduled","live","break"]); }
      s.contact_method=m; renderStudentDetail(s,nameOf);
    }catch(err){ alert(err.message); b.disabled=false; } });
  box.querySelectorAll("[data-get-class-link]").forEach(b=>b.onclick=async()=>{
    const platform=methodOf(b.dataset.platform); if(!platform) return;
    window.open(platform==="zoom"?"https://zoom.us/start/videomeeting":"https://meet.google.com/new","_blank","noopener");
    const f=$("#meetForm"); if(!f) return; f.lesson_id.value=b.dataset.getClassLink||"";
    f.contact_method.value=platform; f.meet_url.value=b.dataset.existingUrl||""; f.meet_url.focus();
    const lbl=$("#meetFormLabel"); if(lbl) lbl.textContent=methodName(platform);
    f.meet_url.placeholder=platform==="zoom"?"https://zoom.us/j/…":"https://meet.google.com/…";
    const wrap=$("#meetSendWrap"); if(wrap) wrap.innerHTML=sendLinkBtnsHtml(s,{id:b.dataset.getClassLink||"",meet_url:b.dataset.existingUrl||"",contact_method:platform,starts_at:b.dataset.startsAt||""},"");
    const err=$("#meetError"); if(err) err.textContent="";
    const step=f.querySelector("p"); if(step) step.textContent=platform==="zoom"
      ?(lang==="ar"?"١) سجّل الدخول إلى Zoom وأنشئ اجتماعًا فوريًا، ثم انسخ رابط الدعوة (zoom.us/j/…). ٢) الصقه هنا واحفظه. ٣) أرسله إلى الطالب عبر البريد الإلكتروني أو واتساب.":"1) Sign in to Zoom, start an instant meeting and copy the invite link (zoom.us/j/…). 2) Paste it here and save it. 3) Send it with \u201cSend to the student by email\u201d or \u201cSend to the student on WhatsApp\u201d.")
      :(lang==="ar"?"١) فُتح Google Meet — أنشئ الاجتماع وانسخ رابطه (meet.google.com/xxx-xxxx-xxx). ٢) الصقه هنا واحفظه. ٣) أرسله إلى الطالب عبر البريد الإلكتروني أو واتساب.":"1) Google Meet opened — create the meeting and copy its link (meet.google.com/xxx-xxxx-xxx). 2) Paste it here and save it. 3) Send it with \u201cSend to the student by email\u201d or \u201cSend to the student on WhatsApp\u201d.");
  });
  const rf=$("#ratingForm");
  if(rf){ const ar=lang==="ar";
    rf.querySelectorAll("[data-star]").forEach(b=>b.onclick=()=>{
      const n=Number(b.dataset.star); rf.rating.value=n;
      rf.querySelectorAll("[data-star]").forEach(x=>x.textContent=Number(x.dataset.star)<=n?"★":"☆");
      const sv=$("#starVal"); if(sv) sv.textContent=n+" / 5"; });
    rf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(rf);
      const rating=Number(f.get("rating")||0), lessonId=f.get("lesson_id")||null;
      const lesson=(d.lessons||[]).find(l=>l.id===lessonId);
      if(!(rating>=1&&rating<=5)){ $("#ratingNote2").textContent=ar?"اختر عدد النجوم أولًا (من 1 إلى 5).":"Choose the stars first (1 to 5)."; return; }
      if(!lesson){ $("#ratingNote2").textContent=ar?"اختر الحصة أولًا.":"Choose the class first."; return; }
      const row={teacher_id:lesson.teacher_id||s.teacher_id,student_id:s.id,lesson_id:lesson.id,rating,note:String(f.get("note")||"").trim()||null};
      try{ if(DEMO){ const dd=demoDb(); dd.ratings=dd.ratings||[]; dd.ratings.unshift({id:"x"+Date.now(),created_at:new Date().toISOString(),...row}); demoSave(dd); }
        else{ const {error}=await sb.from("teacher_ratings").insert(row); if(error) throw error; }
        $("#ratingNote2").textContent=t().ratingThanks;
        rf.querySelectorAll("button,select,textarea").forEach(x=>x.disabled=true);
      }catch(err){ $("#ratingNote2").textContent=err.message; } }; }
  const nsf=$("#noSubForm");
  if(nsf) nsf.onsubmit=async e=>{ e.preventDefault(); const reason=new FormData(nsf).get("reason");
    try{ if(DEMO){ const d=demoDb(); const st=d.students.find(x=>x.id===s.id); if(st) st.non_subscription_reason=reason; demoSave(d); }
      else { const {error}=await sb.from("students").update({non_subscription_reason:reason}).eq("id",s.id); if(error) throw error; }
      s.non_subscription_reason=reason; $("#noSubNote").textContent="Thank you, your message reached the administration. / وصلت رسالتك للإدارة، شكرًا لك.";
    }catch(err){ $("#noSubNote").textContent=err.message; } };
  const mf=$("#meetForm");
  if(mf&&mf.meet_url) mf.meet_url.addEventListener("input",()=>{
    const wrap=$("#meetSendWrap"); if(!wrap) return;
    const platform=methodOf(mf.contact_method.value)||lessonMethod(s,null);
    const pasted=normalizeMeetUrl(mf.meet_url.value);
    if(validMethodUrl(pasted,platform))
      wrap.innerHTML=`<span class="muted">${lang==="ar"?"اضغط «حفظ رابط الحصة» ثم أرسل:":"Tap \u201cSave the class link\u201d, then send:"}</span> ${sendLinkBtnsHtml(s,{meet_url:pasted,contact_method:platform,starts_at:linkLesson?linkLesson.starts_at:""},"")}`;
  });
  if(mf) mf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(mf);
    const url=normalizeMeetUrl(f.get("meet_url"));
    const platform=methodOf(f.get("contact_method"))||lessonMethod(s,null);
    if(!validMethodUrl(url,platform)){ const other=urlMethod(url);
      $("#meetError").textContent=other&&other!==platform
        ?(lang==="ar"?`هذا رابط ${methodName(other)}، والطالب اختار ${methodName(platform)} — الصق رابط ${methodName(platform)}.`:`That is a ${methodName(other)} link, but the student chose ${methodName(platform)} — paste a ${methodName(platform)} link.`)
        :(lang==="ar"?`الصق رابط ${methodName(platform)} صحيح — فهذه الوسيلة التي اختارها الطالب.`:`Paste a valid ${methodName(platform)} link — that is the method the student chose.`);
      return; }
    try{
      let lesson=(d.lessons||[]).find(l=>l.id===f.get("lesson_id"))||null;
      if(f.get("lesson_id")) await updateLesson(f.get("lesson_id"),{meet_url:url,contact_method:platform,...(lesson&&lesson.status==="break"?{}:{status:"live"})});
      else { const row=await addRow("lessons",{student_id:s.id,teacher_id:me.id,title:t().lessonDefault,starts_at:new Date().toISOString(),duration_minutes:lessonLen(),meet_url:url,contact_method:platform,status:"live"});
        lesson=row&&row.id?row:{student_id:s.id,starts_at:new Date().toISOString(),meet_url:url,contact_method:platform}; }
      if(lesson){ lesson.meet_url=url; lesson.contact_method=platform; lesson.status="live"; }
      await renderStudentDetail(s,nameOf);
      const f2=$("#meetForm");
      if(f2){ f2.lesson_id.value=f.get("lesson_id")||(lesson&&lesson.id)||"";
        f2.contact_method.value=platform; f2.meet_url.value=url;
        const lbl2=$("#meetFormLabel"); if(lbl2) lbl2.textContent=methodName(platform);
        const wrap=$("#meetSendWrap");
        if(wrap) wrap.innerHTML=`<span class="muted">${t().linkSaved} ${lang==="ar"?"وتفعّل زر الدخول عند الطالب ✓":"The student's join button is now on ✓"}</span> ${sendLinkBtnsHtml(s,lesson||{meet_url:url,contact_method:platform},"")}`; }
    }catch(err){ $("#meetError").textContent=err.message; } };
  /* v98: pause/end/resume share one guarded handler — every copy of
     the button for that lesson disables with visible progress, a
     failure alerts its real reason and re-enables (the old end
     handler had no try/catch, so a failed update was an unhandled
     rejection and the screen never changed: a dead button). Ending
     still opens the v95 report form for the teacher. */
  const lessonBtns=(attr,id)=>[...box.querySelectorAll(`[${attr}="${id}"]`)];
  const setLessonBtns=(attr,id,disabled,label)=>lessonBtns(attr,id).forEach(x=>{ x.disabled=disabled; if(label) x.textContent=label; });
  const lessonById=id=>(d.lessons||[]).find(l=>l.id===id)||{};
  tickLessonTimer((d.lessons||[]).find(isTimed));
  box.querySelectorAll("[data-send-minutes]").forEach(b=>b.onclick=async()=>{ const id=b.dataset.sendMinutes, inp=box.querySelector(`[data-review-minutes="${id}"]`), mins=Math.round(Number(inp.value));
    if(!(mins>=1&&mins<=240)){ inp.focus(); alert(lang==="ar"?"اكتب دقائق الحصة (من 1 إلى 240)":"Enter the lesson minutes (1 to 240)"); return; }
    b.disabled=true;
    try{ await updateLesson(id,{taught_minutes:mins});
      alert(lang==="ar"?`تم الإرسال للإدارة: ${mins} دقيقة`:`Sent to administration: ${mins} minutes`);
      pendingReportLessonId=id; currentTab="reports"; renderStudentDetail(s,nameOf);
    }catch(err){ b.disabled=false; alert((lang==="ar"?"لم يتم الإرسال: ":"Not sent: ")+(err.message||err)); } });
  box.querySelectorAll("[data-begin-lesson]").forEach(b=>b.onclick=async()=>{ const id=b.dataset.beginLesson; b.disabled=true;
    try{ if(id) await updateLesson(id,startPatch());
      else await addRow("lessons",{student_id:s.id,teacher_id:me.id,title:t().lessonDefault,starts_at:new Date().toISOString(),duration_minutes:lessonLen(),contact_method:methodOf(s.contact_method)||null,...startPatch()});
      renderStudentDetail(s,nameOf); }
    catch(err){ b.disabled=false; alert((lang==="ar"?"تعذّر بدء الحصة: ":"Could not start the lesson: ")+(err.message||err)); } });
  box.querySelectorAll("[data-end-lesson]").forEach(b=>b.onclick=async()=>{ const id=b.dataset.endLesson, old=b.textContent;
    setLessonBtns("data-end-lesson",id,true,lang==="ar"?"جارٍ إنهاء الحصة…":"Ending lesson…");
    try{ await updateLesson(id,endPatch(lessonById(id)));
      if(s.status==="trial"){ try{ if(DEMO){ const d=demoDb(); const st=d.students.find(x=>x.id===s.id); if(st){st.status="trial_done";st.trial_attended_at=new Date().toISOString();} demoSave(d); }
        else { const {error}=await sb.rpc("mark_trial_attended",{sid:s.id}); if(error) throw error; } s.status="trial_done"; }catch(err){ alert("انتهت الحصة لكن تعذّر نقل الطالب من التجريبي: "+err.message); } }
      renderStudentDetail(s,nameOf);
      if(me.role==="teacher") setTimeout(()=>$("#studentDetail")?.scrollIntoView({behavior:"smooth"}),300);
    }catch(err){ setLessonBtns("data-end-lesson",id,false,old);
      alert((lang==="ar"?"تعذّر إنهاء الحصة: ":"Could not end the lesson: ")+(err.message||err)); } });
  box.querySelectorAll("[data-break-lesson]").forEach(b=>b.onclick=async()=>{ const id=b.dataset.breakLesson, old=b.textContent;
    setLessonBtns("data-break-lesson",id,true,lang==="ar"?"جارٍ الإيقاف…":"Pausing…");
    try{ if(window.__lessonWindow&&!window.__lessonWindow.closed) window.__lessonWindow.close(); }catch(_){}
    try{ await updateLesson(id,pausePatch()); renderStudentDetail(s,nameOf); }
    catch(err){ setLessonBtns("data-break-lesson",id,false,old);
      alert((lang==="ar"?"تعذّر إيقاف الحصة مؤقتًا: ":"Could not pause the lesson: ")+(err.message||err)); } });
  box.querySelectorAll("[data-resume-lesson]").forEach(b=>b.onclick=async()=>{ const id=b.dataset.resumeLesson, old=b.textContent;
    setLessonBtns("data-resume-lesson",id,true,lang==="ar"?"جارٍ الاستئناف…":"Resuming…");
    if(b.dataset.url) window.__lessonWindow=window.open(b.dataset.url,"_blank","noopener");
    try{ await updateLesson(id,resumePatch(lessonById(id))); renderStudentDetail(s,nameOf); }
    catch(err){ setLessonBtns("data-resume-lesson",id,false,old);
      alert((lang==="ar"?"تعذّر استئناف الحصة: ":"Could not resume the lesson: ")+(err.message||err)); } });
  box.querySelectorAll("[data-cancel-lesson]").forEach(b=>b.onclick=async()=>{ await updateLesson(b.dataset.cancelLesson,{status:"cancelled"}); renderStudentDetail(s,nameOf); });
  box.querySelectorAll("[data-delete-lesson]").forEach(b=>b.onclick=async e=>{ e.preventDefault();
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=lang==="ar"?"⚠ اضغط مرة أخرى للحذف النهائي":"⚠ Click again to delete";
      setTimeout(()=>{delete b.dataset.armed;},5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=lang==="ar"?"جارٍ الحذف…":"Deleting…";
    try{
      if(DEMO){ const dd=demoDb(); dd.lessons=(dd.lessons||[]).filter(x=>x.id!==b.dataset.deleteLesson); demoSave(dd); }
      else{ try{ const ls=(await sb.from("lessons").select("*").eq("id",b.dataset.deleteLesson)).data||[]; if(ls.length) await trashAdd("lesson",(lang==="ar"?"حصة":"Lesson"),"lessons",ls); }catch(_){}
        const {data:del,error}=await sb.from("lessons").delete().eq("id",b.dataset.deleteLesson).eq("student_id",s.id).select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(lang==="ar"?"لم يتم الحذف: لا صلاحية أو الحصة غير موجودة":"Not deleted: no permission or lesson not found"); }
      if(me.role==="teacher") renderPortal(); else renderStudentDetail(s,nameOf);
    }catch(err){ b.disabled=false; b.textContent="🗑 "+t().deleteBtn; alert(err.message||err); } });
  box.querySelectorAll("[data-ics]").forEach(b=>b.onclick=()=>{
    const l=(d.lessons||[]).find(x=>x.id===b.dataset.ics); if(!l) return;
    const dt=iso=>new Date(iso).toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
    const end=new Date(new Date(l.starts_at).getTime()+(l.duration_minutes||45)*60000).toISOString();
    const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Rattil Quran Academy//EN","BEGIN:VEVENT",`UID:${l.id}@turjuman-academy`,`DTSTAMP:${dt(new Date().toISOString())}`,`DTSTART:${dt(l.starts_at)}`,`DTEND:${dt(end)}`,`SUMMARY:${l.title||t().lessonDefault} — Rattil Quran Academy`,"BEGIN:VALARM","TRIGGER:-PT15M","ACTION:DISPLAY",`DESCRIPTION:${t().reminderSoon}`,"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
    const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([brandText(ics)],{type:"text/calendar"})); a.download="rattil-lesson.ics"; a.click(); });
  const sf=$("#scheduleForm");
  if(sf) sf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(sf);
    try{ await addRow("lessons",{student_id:s.id,teacher_id:s.teacher_id||me.id,title:f.get("title")||t().lessonDefault,
      starts_at:new Date(f.get("starts_at")).toISOString(),duration_minutes:Number(f.get("duration_minutes"))||45,meet_url:null,contact_method:methodOf(s.contact_method)||null,status:"scheduled"});
      renderStudentDetail(s,nameOf); }catch(err){ alert(err.message); } };
  const rpf=$("#reportForm");
  if(rpf){
    const lsel=$("#reportLessonSel"), rdate=$("#reportDate");
    if(lsel&&rdate) lsel.onchange=()=>{ const o=lsel.selectedOptions[0]; if(o&&o.dataset.date) rdate.value=o.dataset.date; };
    const setChip=(btn,on)=>{ btn.classList.toggle("gold",on); btn.classList.toggle("outline",!on); };
    rpf.querySelectorAll("[data-chips]").forEach(btn=>btn.onclick=()=>{
      const g=btn.dataset.chips, multi=btn.dataset.multi==="1";
      const hidden=rpf.querySelector(`input[name="${g}"]`); if(!hidden) return;
      if(multi){
        const set=new Set((hidden.value||"").split(",").filter(Boolean));
        if(set.has(btn.dataset.val)) set.delete(btn.dataset.val); else set.add(btn.dataset.val);
        hidden.value=[...set].join(","); setChip(btn,set.has(btn.dataset.val));
      } else {
        hidden.value = hidden.value===btn.dataset.val ? "" : btn.dataset.val;
        rpf.querySelectorAll(`[data-chips="${g}"]`).forEach(b=>setChip(b,b.dataset.val===hidden.value));
      }
      const el=$("#reportError"); if(el) el.textContent="";
    });
    rpf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(rpf), ar2=lang==="ar";
      const val=n=>String(f.get(n)||"").trim();
      const grade=val("grade"), el=$("#reportError");
      if(!grade){ if(el) el.textContent=ar2?"اختر التقييم أولًا.":"Choose a grade first."; return; }
      const surah=val("surah"), af=val("ayah_from"), at=val("ayah_to"), type=val("type"), hw=val("hw");
      const skills=val("skills").split(",").filter(Boolean), hwNote=val("hw_note"), note=val("notes");
      const taughtBits=[chipLabel(REPORT_TYPES,type,ar2)];
      if(surah){ let t2=`${ar2?"سورة":"Surah"} ${surahName(surah,ar2)}`; if(af||at) t2+=` · ${ar2?"الآيات":"verses"} ${af||"1"}-${at||"?"}`; taughtBits.push(t2); }
      const taught=taughtBits.filter(Boolean).join(" · ")||(ar2?"حصة":"Class");
      const notesText=[(ar2?"التقييم: ":"Grade: ")+chipLabel(REPORT_GRADES,grade,ar2),
        skills.length?(ar2?"يحتاج عملًا على: ":"Needs work on: ")+skills.map(k=>chipLabel(REPORT_SKILLS,k,ar2)).join(ar2?"، ":", "):"",
        note].filter(Boolean).join(" — ");
      const hwText=[chipLabel(REPORT_HW,hw,ar2),hwNote].filter(Boolean).join(" · ");
      const details={type:type||null,surah:surah?Number(surah):null,ayah_from:af?Number(af):null,ayah_to:at?Number(at):null,grade,skills,hw:hw||null,hw_note:hwNote||null,note:note||null};
      const row={student_id:s.id,teacher_id:me.id,teacher_name:me.full_name||null,
        lesson_id:val("lesson_id")||null,lesson_date:val("lesson_date"),
        taught,notes:notesText||null,homework_next:hwText||null,details};
      try{
        try{ await addRow("lesson_reports",row); }
        catch(err){ if(/details/i.test(String(err.message||err))){ const r2={...row}; delete r2.details; await addRow("lesson_reports",r2); } else throw err; }
        if(!DEMO){ try{ const {data:rq}=await sb.from("lesson_reports").select("*").order("created_at",{ascending:false}); REPORTS_CACHE=rq||[]; }catch(_){} }
        pendingReportLessonId=null; renderStudentDetail(s,nameOf);
      }catch(err){ if(el) el.textContent=err.message||err; } };
  }
  box.querySelectorAll("[data-delete-report]").forEach(b=>b.onclick=async e=>{ e.preventDefault();
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=lang==="ar"?"⚠ اضغط مرة أخرى للحذف النهائي":"⚠ Click again to delete";
      setTimeout(()=>{ if(b.dataset.armed){ delete b.dataset.armed; b.textContent="🗑 "+t().deleteBtn; } },5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=lang==="ar"?"جارٍ الحذف…":"Deleting…";
    try{
      if(DEMO){ const dd=demoDb(); dd.reports=(dd.reports||[]).filter(x=>!(x.id===b.dataset.deleteReport&&x.teacher_id===me.id)); demoSave(dd); }
      else{ try{ const rp=(await sb.from("lesson_reports").select("*").eq("id",b.dataset.deleteReport)).data||[]; if(rp.length) await trashAdd("report",(lang==="ar"?"تقرير حصة":"Lesson report"),"lesson_reports",rp); }catch(_){}
        const {data:del,error}=await sb.from("lesson_reports").delete().eq("id",b.dataset.deleteReport).eq("teacher_id",me.id).select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(lang==="ar"?"لم يتم الحذف: التقرير ليس لك أو غير موجود":"Not deleted: not your report or not found"); }
      renderStudentDetail(s,nameOf);
    }catch(err){ b.disabled=false; b.textContent="🗑 "+t().deleteBtn; alert(err.message||err); } });
  const hf=$("#homeworkForm");
  if(hf) hf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(hf);
    try{ await addRow("homework",{student_id:s.id,title:f.get("title"),details:f.get("details")||null,due_date:f.get("due_date")||null,status:"pending"});
      renderStudentDetail(s,nameOf); }catch(err){ alert(err.message); } };
  box.querySelectorAll("[data-hw-done]").forEach(b=>b.onclick=async()=>{ await updateHomework(b.dataset.hwDone,{status:"done"}); renderStudentDetail(s,nameOf); });
  box.querySelectorAll("[data-add-unit]").forEach(b=>b.onclick=async()=>{
    const [grp,ui]=b.dataset.addUnit.split("|"); const unit=CURRICULUM_LIBRARY[grp][Number(ui)];
    b.disabled=true;
    try{ let sort=d.curriculum.length;
      for(const lesson of unit[1]) await addRow("curriculum_items",{student_id:s.id,title:`${unit[0]}: ${lesson}`,status:"pending",sort:sort++});
      b.textContent=t().added; }catch(err){ alert(err.message); b.disabled=false; } });
  if(currentTab==="board"){
    const boardApi=wireBoard(box,{strokes:Array.isArray(d.board?.strokes)?d.board.strokes:[],
      canEdit,localKey:"student-"+s.id,save:canEdit?(st=>saveBoard(s.id,st)):null,names:[s.full_name]});
    if(!canEdit&&boardApi){
      clearInterval(window._boardPoll);
      window._boardPoll=setInterval(async()=>{ if(currentTab!=="board"||selectedStudent!==s.id){clearInterval(window._boardPoll);return;}
        const fresh=await fetchBoard(s.id); const next=Array.isArray(fresh.strokes)?fresh.strokes:[];
        if(JSON.stringify(next)!==JSON.stringify(boardApi.getStrokes())) boardApi.setStrokes(next); },4000);
    }
    box.querySelectorAll("[data-play-video]").forEach(b=>b.onclick=()=>{
      const id=ytId(b.dataset.playVideo); if(!id) return;
      $("#videoPlayer").innerHTML=`<div style="position:relative;padding-top:56.25%"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="video" allowfullscreen allow="accelerometer; autoplay; encrypted-media; picture-in-picture" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px"></iframe></div>`;
      $("#videoPlayer").scrollIntoView({behavior:"smooth"}); });
    const vf=$("#videoForm");
    if(vf) vf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(vf);
      if(!ytId(f.get("url"))){ $("#videoError").textContent=t().ytInvalid; return; }
      try{ await addRow("lesson_videos",{student_id:s.id,title:f.get("title"),url:String(f.get("url")).trim()}); renderStudentDetail(s,nameOf); }
      catch(err){ $("#videoError").textContent=err.message; } };
    /* v206: deleting a video keeps a copy in المحذوفات first, same as every other delete */
    box.querySelectorAll("[data-del-video]").forEach(b=>{
      const ar2=lang==="ar";
      b.onclick=async e=>{ e.preventDefault(); e.stopPropagation();
        if(!b.dataset.armed){ b.dataset.armed="1"; const old=b.textContent;
          b.textContent=ar2?"⚠ تأكيد الحذف":"⚠ Confirm delete";
          setTimeout(()=>{ if(b.isConnected&&b.dataset.armed){ delete b.dataset.armed; b.textContent=old; } },5000); return; }
        delete b.dataset.armed; b.disabled=true;
        try{
          const id=b.dataset.delVideo;
          if(DEMO){ const d2=demoDb(); const before=(d2.videos||[]).length;
            d2.videos=(d2.videos||[]).filter(x=>String(x.id)!==String(id)); demoSave(d2);
            if(d2.videos.length===before) throw new Error(ar2?"لم يتم الحذف: الفيديو غير موجود":"Not deleted: video not found"); }
          else{
            const {data:vv,error:se}=await sb.from("lesson_videos").select("*").eq("id",id);
            if(se) throw se;
            if(!vv||!vv.length) throw new Error(ar2?"لم يتم الحذف: الفيديو غير موجود":"Not deleted: video not found");
            await trashAdd("videos",vv[0].title||"", "lesson_videos", vv);
            const {data:del,error}=await sb.from("lesson_videos").delete().eq("id",id).select();
            if(error) throw error;
            if(!del||!del.length) throw new Error(ar2?"لم يتم الحذف: لا صلاحية أو الفيديو غير موجود":"Not deleted: no permission or video not found");
          }
          renderStudentDetail(s,nameOf);
        }catch(err){ b.disabled=false; b.textContent="🗑 "+(ar2?"حذف":"Delete"); alert(err.message||err); }
      };
    });
  }
  if(currentTab==="materials"){
    const kindSel=$("#matKind");
    if(kindSel){ const sync=()=>{ const k=kindSel.value;
      document.querySelectorAll("[data-mat]").forEach(el=>el.classList.toggle("hidden",
        !(el.dataset.mat===k||(el.dataset.mat==="file"&&["pdf","image","video"].includes(k))||(el.dataset.mat==="url"&&(k==="video"||k==="link"))))); };
      kindSel.onchange=sync; sync(); }
    const mf2=$("#materialForm");
    if(mf2) mf2.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(mf2); const kind=f.get("kind");
      try{
        let filePath=null; const file=f.get("file");
        if(["pdf","image","video"].includes(kind)&&file&&file.size){
          if(file.size>20*1024*1024) throw new Error(t().fileTooBig);
          if(DEMO) throw new Error("Demo mode: file upload needs the live site.");
          filePath=`${s.id}/${Date.now()}-${file.name.replace(/[^A-Za-z0-9._-]/g,"_")}`;
          const {error:upErr}=await sb.storage.from("materials").upload(filePath,file);
          if(upErr) throw upErr;
        }
        if(kind==="video"&&!filePath&&!ytId(f.get("url"))) throw new Error(t().ytInvalid);
        await addRow("lesson_materials",{student_id:s.id,title:f.get("title"),kind,
          body:kind==="text"?f.get("body"):null,url:(kind==="link"||(kind==="video"&&!filePath))?String(f.get("url")||"").trim():null,file_path:filePath});
        renderStudentDetail(s,nameOf);
      }catch(err){ $("#matError").textContent=err.message; } };
    box.querySelectorAll("[data-open-material]").forEach(b=>b.onclick=async()=>{
      const m=(d.materials||[]).find(x=>x.id===b.dataset.openMaterial); if(!m||!m.file_path) return;
      const {data,error}=await sb.storage.from("materials").createSignedUrl(m.file_path,3600);
      if(error){ alert(error.message); return; }
      $("#matView-"+m.id).innerHTML=m.kind==="image"
        ?`<img src="${data.signedUrl}" alt="${esc(m.title)}" style="max-width:100%;border-radius:12px">`
        :m.kind==="video"
        ?`<video controls src="${data.signedUrl}" style="width:100%;border-radius:12px"></video>`
        :`<iframe src="${data.signedUrl}" title="${esc(m.title)}" style="width:100%;height:70vh;border:0;border-radius:12px"></iframe>
          <p><a href="${data.signedUrl}" target="_blank" rel="noopener">${t().openMaterial} PDF</a></p>`; });
    box.querySelectorAll("[data-delete-material]").forEach(b=>b.onclick=async e=>{ e.preventDefault();
      if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=lang==="ar"?"⚠ اضغط مرة أخرى للحذف النهائي":"⚠ Click again to delete";
        setTimeout(()=>{delete b.dataset.armed;},5000); return; }
      delete b.dataset.armed; b.disabled=true;
      const m=(d.materials||[]).find(x=>x.id===b.dataset.deleteMaterial); if(!m) return;
      try{
        if(DEMO){ const dd=demoDb(); dd.materials=(dd.materials||[]).filter(x=>x.id!==m.id); demoSave(dd); }
        else{ if(m.file_path){ const {error:rmErr}=await sb.storage.from("materials").remove([m.file_path]); if(rmErr) throw rmErr; }
          try{ const mm=(await sb.from("lesson_materials").select("*").eq("id",m.id)).data||[]; if(mm.length) await trashAdd("material",mm[0].title||"","lesson_materials",mm); }catch(_){}
          const {data:del,error}=await sb.from("lesson_materials").delete().eq("id",m.id).eq("student_id",s.id).select();
          if(error) throw error;
          if(!del||!del.length) throw new Error(lang==="ar"?"لم يتم الحذف":"Not deleted"); }
        renderStudentDetail(s,nameOf);
      }catch(err){ b.disabled=false; b.textContent="🗑 "+t().deleteBtn; alert(err.message||err); } });
  }
  if(currentTab==="teacherLibrary"){
    if(!LIB_LOADED){ LIB_LOADED=true; loadLibraryBooks().then(()=>{ if(currentTab==="teacherLibrary") renderPortal(); }); }
    box.querySelectorAll("[data-lib-edit]").forEach(b=>b.onclick=()=>{
      const r=LIB_EXTRA.find(x=>String(x.id)===String(b.dataset.libEdit)); if(!r) return; LIB_EDIT=r.id;
      $("#libSection").value=r.section||""; $("#libTitle").value=r.title||""; $("#libDesc").value=r.description||""; $("#libUrl").value=r.url||"";
      $("#libTitle").scrollIntoView({behavior:"smooth",block:"center"}); });
    box.querySelectorAll("[data-lib-del]").forEach(b=>b.onclick=async()=>{
      if(!confirm(lang==="ar"?"حذف هذا الكتاب من المكتبة؟":"Delete this book from the library?")) return;
      try{ await sb.from("library_books").delete().eq("id",b.dataset.libDel); await loadLibraryBooks(); renderPortal(); }catch(e){ alert(e.message||e); } });
    const lcancel=$("#libCancel"); if(lcancel) lcancel.onclick=()=>{ LIB_EDIT=null; ["libSection","libTitle","libDesc","libUrl"].forEach(id=>{ const el=$("#"+id); if(el) el.value=""; }); $("#libNote").textContent=""; };
    const lsave=$("#libSave"); if(lsave) lsave.onclick=async()=>{
      const sec=$("#libSection").value.trim(), ti=$("#libTitle").value.trim(), de=$("#libDesc").value.trim(), u=$("#libUrl").value.trim();
      if(!ti||!u){ $("#libNote").textContent=lang==="ar"?"اسم الكتاب والرابط مطلوبان.":"Book name and link are required."; return; }
      lsave.disabled=true;
      try{
        const row={section:sec||null,title:ti,description:de||null,url:u};
        if(LIB_EDIT){ const {error}=await sb.from("library_books").update(row).eq("id",LIB_EDIT); if(error) throw error; }
        else { const {error}=await sb.from("library_books").insert(row); if(error) throw error; }
        LIB_EDIT=null; await loadLibraryBooks(); renderPortal();
      }catch(e){ $("#libNote").textContent=e.message||String(e); lsave.disabled=false; } };
    const search=$("#libSearch");
    if(search) search.oninput=()=>{ const q=search.value.trim().toLowerCase();
      box.querySelectorAll("[data-lib-item]").forEach(el=>el.classList.toggle("hidden",!!q&&!el.dataset.libItem.includes(q))); };
    box.querySelectorAll("[data-lib-video]").forEach(b=>b.onclick=()=>{
      const id=ytId(b.dataset.libVideo); if(!id) return;
      $("#libPlayer").innerHTML=`<div style="position:relative;padding-top:56.25%"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" allowfullscreen allow="accelerometer; autoplay; encrypted-media; picture-in-picture" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px"></iframe></div>`;
      $("#libPlayer").scrollIntoView({behavior:"smooth"}); });
  }
  if(currentTab==="readyLessons"){
    box.querySelectorAll("[data-ready-video]").forEach(b=>b.onclick=()=>{
      const id=ytId(b.dataset.readyVideo); if(!id) return;
      $("#readyPlayer").innerHTML=`<div style="position:relative;padding-top:56.25%"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" allowfullscreen allow="accelerometer; autoplay; encrypted-media; picture-in-picture" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px"></iframe></div>`;
      $("#readyPlayer").scrollIntoView({behavior:"smooth"}); });
    box.querySelectorAll("[data-ready-homework]").forEach(b=>b.onclick=async()=>{
      const l=READY_LESSONS[Number(b.dataset.readyHomework)];
      await addRow("homework",{student_id:s.id,title:l.ar.title,details:(l.ar.homework||"")+" "+l.ar.plan.map(p=>p[0]+" "+p[1]).join(" "),status:"pending"}); b.textContent=t().added; b.disabled=true; });
    box.querySelectorAll("[data-ready-curriculum]").forEach(b=>b.onclick=async()=>{
      const l=READY_LESSONS[Number(b.dataset.readyCurriculum)];
      await addRow("curriculum_items",{student_id:s.id,title:l.ar.title,status:"pending",sort:d.curriculum.length}); b.textContent=t().added; b.disabled=true; });
  }
  clearTimeout(window._lessonPoll);
  if(learner) watchLessonLink(s,d,()=>renderStudentDetail(s,nameOf));
  if(me.role==="student"||me.role==="parent") window._lessonPoll=setTimeout(()=>{ if(me&&selectedStudent===s.id&&!$("#appView").classList.contains("hidden")) renderStudentDetail(s,nameOf); },20000);
  box.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{currentTab=b.dataset.tab;renderStudentDetail(s,nameOf);});
  const form=$("#addForm");
  if(form) form.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(form); const today=localDay();
    const rows={curriculum:["curriculum_items",{student_id:s.id,title:f.get("title"),status:f.get("status"),sort:d.curriculum.length}],
      exams:["exams",{student_id:s.id,title:f.get("title"),score:f.get("score"),exam_date:today}],
      revision:["revision_items",{student_id:s.id,title:f.get("title"),status:f.get("status")}],
      attendance:["attendance",{student_id:s.id,session_date:today,present:f.get("present")==="true",note:f.get("title")}],
      notes:["progress_notes",{student_id:s.id,note:f.get("title")}]};
    try{ await addRow(...rows[currentTab]); renderStudentDetail(s,nameOf); }catch(err){ alert(err.message); } };
}
function followUpHtml(users,students,an){
  const teachers=users.filter(u=>u.role==="teacher");
  const bar=pct=>`<div class="progress"><div style="width:${pct}%"></div></div>`;
  const cards=teachers.map(tc=>{
    const mine=students.filter(x=>x.teacher_id===tc.id), ids=mine.map(x=>x.id);
    const ls=(an.allLessons||[]).filter(l=>l.teacher_id===tc.id||ids.includes(l.student_id));
    const ended=ls.filter(l=>l.status==="ended").length, cancelled=ls.filter(l=>l.status==="cancelled").length;
    const commit=(ended+cancelled)?Math.round(ended/(ended+cancelled)*100):100;
    const hw=(an.allHw||[]).filter(h=>ids.includes(h.student_id));
    const hwPct=hw.length?Math.round(hw.filter(h=>h.status==="done").length/hw.length*100):0;
    const curr=(an.allCurr||[]).filter(c=>ids.includes(c.student_id));
    const prog=curr.length?Math.round(curr.filter(c=>c.status==="completed").length/curr.length*100):0;
    const rs=(an.allRatings||[]).filter(r=>r.teacher_id===tc.id);
    const avg=rs.length?(rs.reduce((a,r)=>a+Number(r.rating||0),0)/rs.length).toFixed(1):"—";
    const stars=rs.length?"★".repeat(Math.round(avg))+"☆".repeat(5-Math.round(avg)):"";
    return `<div class="card"><h3>${esc(tc.full_name)}</h3>
      <p>${t().studentsWith} (${mine.length}): ${mine.map(x=>esc(x.full_name)).join("، ")||"—"}</p>
      <p>${t().lessonsDone}: ${ended} · ${t().lessonsCancelled}: ${cancelled} · مجدولة: ${ls.filter(l=>l.status==="scheduled").length}</p>
      ${ls.filter(l=>l.status==="scheduled"||isLiveNow(l)).sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at)).slice(0,5).map(l=>`<p>${l.status==="live"?"🔴 جارية الآن":l.status==="break"?"☕ استراحة":"📅 مجدولة"} · ${esc(students.find(x=>x.id===l.student_id)?.full_name||"")} · ${esc(fmtDT(l.starts_at))}${urlMethod(l.meet_url)?` · <a href="${esc(l.meet_url)}" target="_blank" rel="noopener">رابط ${methodName(urlMethod(l.meet_url))}</a>`:` · ${waitingLinkHtml(students.find(x=>x.id===l.student_id),l)}`}${l.status==="live"?` <button type="button" class="btn small" data-break-lesson-admin="${l.id}">☕ استراحة</button>`:""}${l.status==="break"?` <button type="button" class="btn small gold" data-resume-lesson-admin="${l.id}" data-paused-at="${esc(l.paused_at||"")}" data-paused="${Number(l.paused_seconds||0)}">▶ استئناف</button>`:""}</p>`).join("")}
      <p>${t().commitment}: ${commit}%</p>${bar(commit)}
      <p>${t().hwRate}: ${hwPct}%</p>${bar(hwPct)}
    </div>`; }).join("");
  const unassigned=students.filter(x=>!x.teacher_id);
  return `<h3 style="margin-top:26px">${t().followUp}</h3>
    ${teachers.length?`<div class="grid3">${cards}</div>`:`<p class="muted">${t().noData}</p>`}
    ${unassigned.length?`<p class="muted">${t().noTeacher}: ${unassigned.map(x=>esc(x.full_name)).join("، ")}</p>`:""}`;
}


function teacherAppMeta(a){
  /* New 6-field applications pack certificates/age/qualification into
     the existing about column — no new DB columns needed. */
  const s=String((a&&a.about)||"");
  const grab=l=>{const h=s.match(new RegExp("(?:^|\\n)"+l+":\\s*([\\s\\S]*?)(?=\\n(?:Certificates & courses|Age|Qualification|Ijazah):|$)"));return h?h[1].trim():"";};
  const certificates=grab("Certificates & courses"), age=grab("Age"), qualification=grab("Qualification");
  return (certificates||age||qualification)?{certificates,age,qualification}:null;
}

/* v81 finance: one designed table, 4 columns only (teacher, hours,
   hourly rate, total). Hours auto-counted from ENDED lessons only,
   using each lesson's duration_minutes (default 45, as in the lesson
   form). Hourly rate is entered by admin, saved to the existing
   teacher_pay_settings table (pay_type="hourly") with a localStorage
   fallback on the same device; teacher sees his own row read-only. */
const HOURLY_KEY="turjuman-hourly-rates";
function hourlyRatesLocal(){ try{return JSON.parse(localStorage.getItem(HOURLY_KEY))||{}}catch{return{}} }
const lessonMinutes=l=>l.status==="ended"&&Number(l.taught_minutes)>0?Number(l.taught_minutes):0; /* only timed (or admin-corrected) minutes */
function teacherEndedLessons(teacherId,lessons,students){
  const own=new Set((students||[]).filter(x=>x.teacher_id===teacherId).map(x=>x.id));
  return (lessons||[]).filter(l=>(l.status==="ended"||isTimed(l))&&(l.teacher_id===teacherId||(!l.teacher_id&&own.has(l.student_id))));
}
function teacherMinutes(teacherId,lessons,students){
  return teacherEndedLessons(teacherId,lessons,students).reduce((a,l)=>a+lessonMinutes(l),0);
}
function fmtHours(mins){
  const h=mins/60, hh=Math.floor(h), mm=Math.round(mins-hh*60);
  const dec=(Math.round(h*100)/100).toString();
  return lang==="ar"?`${dec} ساعة (${hh} س ${mm} د)`:`${dec} h (${hh}h ${mm}m)`;
}
function hourlyRateOf(teacherId,paySettings){
  const row=(paySettings||[]).find(x=>x.teacher_id===teacherId&&x.pay_type==="hourly");
  if(row&&Number(row.pay_value)>=0&&row.pay_value!==null&&row.pay_value!=="") return Number(row.pay_value);
  const local=hourlyRatesLocal()[teacherId];
  return local===undefined||local===null||local===""?null:Number(local);
}
/* teacher pay: hours gather from finished lessons until «تم القبض»; the admin types the rate and may correct the hours */
function payRow(u,lessons,students,paySettings,payouts){
  const unpaid=teacherEndedLessons(u.id,lessons||[],students).filter(l=>!l.payout_id&&lessonMinutes(l));
  const set=(paySettings||[]).find(x=>x.teacher_id===u.id), rate=hourlyRateOf(u.id,paySettings);
  const auto=unpaid.reduce((n,l)=>n+lessonMinutes(l),0), adjust=Number(set&&set.adjust_minutes)||0;
  return {id:u.id,name:u.full_name,ids:unpaid.map(l=>l.id),auto,adjust,rate:rate>0?rate:null,paid:(payouts||[]).filter(x=>x.teacher_id===u.id).sort((a,b)=>String(b.paid_at).localeCompare(String(a.paid_at)))}; }
const dueMinutes=r=>Math.max(0,r.auto+r.adjust);
const hoursText=min=>String(Math.round(min/60*100)/100);
const money=(min,rate)=>rate?"$"+(Math.round(min/60*rate*100)/100):"—";
function teacherPayHtml(rows,editable){
  const ar=lang==="ar";
  if(!rows.length) return `<p class="muted">${ar?"لا معلمين بعد":"No teachers yet"}</p>`;
  return rows.map(r=>{ const min=dueMinutes(r);
    const box=(label,value,attr,step)=>`<label><span>${label}</span>${editable?`<input type="number" min="0" step="${step}" inputmode="decimal" dir="ltr" ${attr}="${esc(r.id)}" value="${value}">`:`<strong>${value===""?"—":value}</strong>`}</label>`;
    return `<div class="card pay-card" data-pay="${esc(r.id)}">${editable?`<h4>${esc(r.name)}</h4>`:""}
    <div class="pay-two">${box(ar?"سعر الساعة ($)":"Hourly rate ($)",r.rate===null?"":r.rate,"data-pay-rate","0.5")}${box(ar?"عدد الساعات":"Hours",hoursText(min),"data-pay-hours","0.25")}</div>
    <p class="pay-due"><span>${ar?"الإجمالي المستحق":"Total due"}</span><b data-pay-total>${money(min,r.rate)}</b></p>
    ${editable?`<button type="button" class="btn gold" data-pay-done="${esc(r.id)}" ${min&&r.rate?"":"disabled"}>${ar?"تم القبض":"Paid"}</button><p class="muted" data-pay-note role="status"></p>`:""}
    ${r.paid.length?`<details><summary>${ar?"المدفوعات السابقة":"Past payments"} (${r.paid.length})</summary>${r.paid.map(x=>`<p><bdi>${esc(fmtDT(x.paid_at))}</bdi> · <bdi>${hoursText(x.minutes)} ${ar?"ساعة":"h"}</bdi> · <bdi>$${Number(x.amount)}</bdi></p>`).join("")}</details>`:""}
    </div>`; }).join("");
}
function wireTeacherPay(rows){
  const ar=lang==="ar";
  document.querySelectorAll("[data-pay]").forEach(card=>{ const r=rows.find(x=>x.id===card.dataset.pay); if(!r) return;
    const rate=card.querySelector("[data-pay-rate]"), hours=card.querySelector("[data-pay-hours]"), done=card.querySelector("[data-pay-done]"), note=card.querySelector("[data-pay-note]"); if(!done) return;
    const show=()=>{ card.querySelector("[data-pay-total]").textContent=money(dueMinutes(r),r.rate); done.disabled=!(dueMinutes(r)&&r.rate); delete done.dataset.armed; done.textContent=ar?"تم القبض":"Paid"; };
    let queue=Promise.resolve();
    const save=()=>{ queue=queue.then(async()=>{ const row={teacher_id:r.id,pay_type:"hourly",pay_value:r.rate||0,adjust_minutes:r.adjust,updated_at:new Date().toISOString()};
      try{ if(DEMO){ const d=demoDb(); d.paySettings=(d.paySettings||[]).filter(x=>x.teacher_id!==r.id); d.paySettings.push(row); demoSave(d); }
        else { const {error}=await sb.from("teacher_pay_settings").upsert(row,{onConflict:"teacher_id"}); if(error) throw error; }
        note.textContent=ar?"تم الحفظ ✓":"Saved ✓"; }
      catch(e){ note.textContent=(ar?"لم يتم الحفظ: ":"Not saved: ")+e.message; } }); };
    rate.oninput=()=>{ const v=Number(rate.value); r.rate=v>0?v:null; show(); };
    hours.oninput=()=>{ const v=Number(hours.value); if(hours.value!==""&&v>=0){ r.adjust=Math.round(v*60)-r.auto; show(); } };
    rate.onchange=save; hours.onchange=save;
    done.onclick=async()=>{ const min=dueMinutes(r); if(!min||!r.rate) return;
      if(!done.dataset.armed){ done.dataset.armed="1"; done.textContent=(ar?"تأكيد: ":"Confirm: ")+money(min,r.rate); return; }
      done.disabled=true;
      try{ await queue;
        if(DEMO){ const d=demoDb(); const id="p"+Date.now(); d.payouts=d.payouts||[]; d.payouts.push({id,teacher_id:r.id,minutes:min,rate:r.rate,amount:Math.round(min/60*r.rate*100)/100,paid_at:new Date().toISOString()});
          (d.lessons||[]).forEach(l=>{ if(r.ids.includes(l.id)) l.payout_id=id; }); (d.paySettings||[]).forEach(x=>{ if(x.teacher_id===r.id) x.adjust_minutes=0; }); demoSave(d); }
        else { const {error}=await sb.rpc("pay_teacher",{p_teacher:r.id,p_lessons:r.ids,p_minutes:min,p_rate:r.rate}); if(error) throw error; }
        const y=scrollY; await renderPortal(); scrollTo(0,y); }
      catch(e){ done.disabled=false; note.textContent=(ar?"لم يتم التسجيل: ":"Not recorded: ")+e.message; } };
  });
}

/* v86 (Abu Aisha, 2026-12-28): «حط لي زر طلاب المعلمين بدل زر
   طلبات المعلمين، عشان اعرف كل معلم معاه كم طالب، يظهر في جدول
   تلقائي امام كل معلم». Designed table, one row per teacher with the
   automatic count and names of students currently assigned to him,
   plus a final row for students with no teacher. Recomputed from the
   live students list on every render, so assignment/deletion updates
   it at once. Teacher-application data stays in the database; only
   its admin button/section was replaced. */
function teacherStudentsTableHtml(users,students){
  const ar=lang==="ar";
  const teachers=(users||[]).filter(u=>u.role==="teacher");
  const namesOf=list=>list.map(x=>x.full_name||"").filter(Boolean)
    .sort((a,b)=>a.localeCompare(b,ar?"ar":"en"));
  const unassigned=namesOf((students||[]).filter(x=>!x.teacher_id||!teachers.some(u=>u.id===x.teacher_id)));
  const unassignedNote=unassigned.length
    ?`<p class="muted">${ar?"طلاب بلا معلم":"Students with no teacher"} (${unassigned.length}): ${unassigned.map(esc).join(ar?"، ":", ")}</p>`:"";
  if(!teachers.length) return `<p class="muted">${ar?"لا معلمين بعد":"No teachers yet"}</p>`+unassignedNote;
  const head=ar?["اسم المعلم","عدد الطلاب","أسماء الطلاب"]:["Teacher name","Number of students","Student names"];
  const row=(name,names,strong)=>`<tr><td>${strong?`<strong>${esc(name)}</strong>`:esc(name)}</td>
    <td><strong>${names.length}</strong></td>
    <td>${names.length?names.map(esc).join(ar?"، ":", "):`<span class="muted">${ar?"لا طلاب بعد":"No students yet"}</span>`}</td></tr>`;
  return `<div class="teacher-data-wrap finance-wrap"><table class="teacher-data-table finance-table ts-table">
  <colgroup><col class="ts-col-name"><col class="ts-col-count"><col class="ts-col-names"></colgroup>
  <thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>
  ${teachers.map(u=>row(u.full_name||"",namesOf((students||[]).filter(x=>x.teacher_id===u.id)),true)).join("")}
  ${unassigned.length?row(ar?"طلاب بلا معلم":"Students with no teacher",unassigned,false):""}
  </tbody></table></div>
  <p class="muted">${ar?"عدد الطلاب وأسماؤهم يتحسبان تلقائيًا من إسناد الطلاب الحالي لكل معلم.":"Student counts and names are counted automatically from each teacher's current assigned students."}</p>`;
}
/* v96: admin-only «تقييمات الطلاب للمعلمين» — every student rating
   with student name, teacher name, stars, the student's own notes and
   date, newest first, plus a per-teacher average. No delete button:
   ratings stay unless Abu Aisha asks later (RLS also blocks delete). */
function ratingsHtml(users,students,an){
  const ar=lang==="ar";
  const rows=[...(an.allRatings||[])].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  const studentName=id=>students.find(x=>x.id===id)?.full_name||"—";
  const teacherName=id=>users.find(u=>u.id===id)?.full_name||"—";
  const lessonOf=id=>(an.allLessons||[]).find(l=>l.id===id)||null;
  const stars=n=>{const v=Math.max(0,Math.min(5,Number(n)||0));return "★".repeat(v)+"☆".repeat(5-v);};
  const teachers=users.filter(u=>u.role==="teacher");
  const avgRows=teachers.map(tc=>{const rs=rows.filter(r=>r.teacher_id===tc.id);
    const avg=rs.length?(rs.reduce((a,r)=>a+Number(r.rating||0),0)/rs.length):null;
    return {name:tc.full_name,count:rs.length,avg};}).sort((a,b)=>(b.avg||0)-(a.avg||0));
  return `<h3 style="margin-top:26px">⭐ ${ar?"تقييمات الطلاب للمعلمين":"Student ratings for teachers"} (${rows.length})</h3>
  ${an.ratingsError?`<p class="error">${ar?"تعذّر تحميل التقييمات (يلزم تشغيل SQL التقييمات مرة واحدة قبل النشر): ":"Could not load ratings (the ratings SQL must run once before publishing): "}${esc(an.ratingsError.message||an.ratingsError)}</p>`:""}
  <h4>${ar?"متوسط كل معلم":"Average per teacher"}</h4>
  ${avgRows.length?`<div class="teacher-data-wrap"><table class="teacher-data-table"><thead><tr><th>${ar?"المعلم":"Teacher"}</th><th>${ar?"المتوسط":"Average"}</th><th>${ar?"عدد التقييمات":"Ratings"}</th></tr></thead><tbody>
    ${avgRows.map(r=>`<tr><td>${esc(r.name)}</td><td>${r.avg===null?"—":`<span style="color:#E39A2D;font-size:18px">${stars(Math.round(r.avg))}</span> ${r.avg.toFixed(1)} / 5`}</td><td>${r.count}</td></tr>`).join("")}
  </tbody></table></div>`:`<p class="muted">${t().noData}</p>`}
  <h4 style="margin-top:20px">${ar?"كل التقييمات — الأحدث أولًا":"All ratings — newest first"}</h4>
  ${rows.length?rows.map(r=>{const l=lessonOf(r.lesson_id);return `<div class="card" style="margin-bottom:10px">
    <p style="margin:0"><strong>${esc(studentName(r.student_id))}</strong> ← ${ar?"المعلم":"Teacher"}: <strong>${esc(teacherName(r.teacher_id))}</strong>
    <span style="color:#E39A2D;font-size:20px">${stars(r.rating)}</span> <strong>${Number(r.rating)||0} / 5</strong></p>
    ${r.note?`<p style="margin:6px 0;white-space:pre-line">📝 ${esc(r.note)}</p>`:`<p class="muted" style="margin:6px 0">${ar?"بدون ملاحظات":"No notes"}</p>`}
    <p class="muted" style="margin:0">${ar?"تاريخ التقييم":"Rated"}: ${esc(localDay(r.created_at))}${l&&l.starts_at?` · ${ar?"الحصة":"Class"}: ${esc(fmtDT(l.starts_at))}`:""}</p>
  </div>`;}).join(""):`<p class="muted">${ar?"لا تقييمات بعد من الطلاب.":"No student ratings yet."}</p>`}`;
}
const ADMIN_ICONS={"board": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" width=\"34\" height=\"34\"><rect x=\"2.5\" y=\"3.5\" width=\"19\" height=\"12.5\" rx=\"2.2\"/><path d=\"M9 21l3-4 3 4\"/><path d=\"M6.5 7.5h6\"/><path d=\"M6.5 10.5h9\"/><path d=\"M6.5 13.5h4\"/></svg>", "laptop": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" width=\"34\" height=\"34\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M2 19h20\"/></svg>", "create": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\" /><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\" /></svg>", "accounts": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /></svg>", "teacherstudents": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /><path d=\"M22 10v6\" /><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" /></svg>", "books": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M12 5v16\" /><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" /></svg>", "stats": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /><path d=\"M18 17V9\" /><path d=\"M13 17V5\" /><path d=\"M8 17v-3\" /></svg>", "settings": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /><circle cx=\"12\" cy=\"12\" r=\"3\" /></svg>", "trials": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /><path d=\"M20 2v4\" /><path d=\"M22 4h-4\" /><circle cx=\"4\" cy=\"20\" r=\"2\" /></svg>", "subs": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\" /><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\" /><path d=\"M6 14h2\" /></svg>", "notsub": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /><line x1=\"17\" x2=\"22\" y1=\"8\" y2=\"13\" /><line x1=\"22\" x2=\"17\" y1=\"8\" y2=\"13\" /></svg>", "follow": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 7h6v6\" /><path d=\"m22 7-8.5 8.5-5-5L2 17\" /></svg>", "ratings": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" /></svg>", "data": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" /></svg>", "tpl": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" /></svg>", "guide": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /><path d=\"M2 12h20\" /></svg>", "ready": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 4.5A2.5 2.5 0 0 1 7.5 2H19v17H7.5A2.5 2.5 0 0 0 5 21.5z\"/><path d=\"M9 7h6M9 11h6M9 15h3\"/><path d=\"M17.5 14.5l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z\"/></svg>",
 "chev": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m15 18-6-6 6-6\" /></svg>"};
ADMIN_ICONS.reports='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="34" height="34"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5"/><path d="M9 13h6M9 17h4"/></svg>';
ADMIN_ICONS.pay='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2M6 6l9-3 1 3"/></svg>';
/* admin: send the teacher application form to a teacher by email */
ADMIN_ICONS.tform='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
const teacherFormUrl=email=>location.origin+location.pathname+"?teacher_email="+encodeURIComponent(email)+"#apply-teacher";
const teacherFormMsg=email=>`السلام عليكم ورحمة الله وبركاته،\nيسعدنا طلب انضمامك إلى أكاديمية رتل القرآن.\n\nاملأ البيانات وارفع المرفقات من الرابط ثم اضغط «إرسال الطلب»:\n${teacherFormUrl(email)}\n\n◆ أولًا: البيانات المطلوبة\n1. الاسم الكامل\n2. البريد الإلكتروني\n3. رقم الواتساب\n4. الشهادات والدورات\n5. العمر\n6. المؤهل\n\n◆ ثانيًا: المرفقات المطلوبة\n☐ صور الشهادات\n☐ السيرة الذاتية\n\nجزاك الله خيرًا،\nإدارة أكاديمية رتل القرآن`;
/* attachments go to the private "teacher-files" bucket (supabase/teacher_files.sql): anyone can add, only the admin can open */
async function uploadTeacherFiles(form,note){
  const ar=lang==="ar", list=[];
  form.querySelectorAll('input[type="file"]').forEach(i=>[...i.files].forEach((f,n)=>list.push([i.name,n,f])));
  if(list.some(([,,f])=>f.size>10485760)) throw new Error(ar?"حجم الملف أكبر من 10 ميجابايت.":"A file is larger than 10 MB.");
  if(DEMO) return list.map(([k,n])=>k+"-"+(n+1));
  const dir=crypto.randomUUID(), paths=[];
  note.textContent=ar?"جارٍ رفع المرفقات…":"Uploading files…";
  for(const [k,n,f] of list){
    const ext=((f.name.match(/\.([a-z0-9]{1,5})$/i)||[])[1]||"bin").toLowerCase(), path=`${dir}/${k}-${n+1}.${ext}`;
    const {error}=await sb.storage.from("teacher-files").upload(path,f,{contentType:f.type||undefined});
    if(error){ note.textContent=""; throw error; }
    paths.push(path);
  }
  note.textContent=""; return paths;
}
async function openTeacherFile(path){
  const w=window.open("","_blank");
  const {data,error}=await sb.storage.from("teacher-files").createSignedUrl(path,600);
  if(error||!data){ if(w) w.close(); alert(lang==="ar"?"الملف غير موجود.":"File not found."); return; }
  if(w) w.location=data.signedUrl; else location.href=data.signedUrl;
}
const teacherAbout=a=>{ const ar=lang==="ar", names={certs:ar?"شهادة":"Certificate",cv:ar?"السيرة الذاتية":"CV",audio:ar?"التلاوة":"Recitation"};
  const lines=String(a.about||"").split("\n"), files=lines.filter(l=>l.startsWith("File: ")).map(l=>l.slice(6));
  return `<span class="muted" style="white-space:pre-line">${esc(lines.filter(l=>!l.startsWith("File: ")).map(l=>ar?l.replace(/^Certificates & courses:/,"الشهادات والدورات:").replace(/^Age:/,"العمر:").replace(/^Qualification:/,"المؤهل:").replace(/^Ijazah: Yes$/,"الإجازة: نعم").replace(/^Ijazah: No$/,"الإجازة: لا"):l).join("\n"))}</span>${files.length?`<br>${files.map(p=>{const k=(p.split("/").pop().match(/^[a-z]+/)||[""])[0];return `<button type="button" class="btn small outline" style="margin:6px 0 0 6px" data-tfile="${esc(p)}">${names[k]||esc(k)}</button>`;}).join("")}`:""}`; };
function teacherFormHtml(apps){
  const ar=lang==="ar";
  return `<div class="card hidden" data-admin-sec="tform" data-keep-en style="margin-bottom:16px"><h3>${ar?"استمارة المعلم":"Teacher form"}</h3>
  <label><span>${ar?"بريد المعلم":"Teacher's email"}</span><input id="tformEmail" type="email" dir="ltr" placeholder="name@example.com"></label>
  <div class="row" style="margin-top:12px"><button type="button" class="send-ic" data-tform="send" aria-label="${ar?"إرسال بالبريد":"Send by email"}">${sendIc("mail",ar?"إرسال":"Send")}</button></div>
  <p class="muted" id="tformNote">${ar?"يفتح تطبيق البريد لديك والرسالة جاهزة، اضغط «إرسال».":"Opens your email app with the message ready. Press send."}</p>
  <h4>${ar?"الاستمارات الواردة":"Received forms"} (${apps.length})</h4>
  ${apps.length?apps.map(a=>`<p style="border-top:1px solid var(--line);padding-top:10px"><strong>${esc(a.name)}</strong><br><span dir="ltr">${esc(a.email)}</span> · <span dir="ltr">${esc(a.whatsapp)}</span><br>${teacherAbout(a)}</p>`).join(""):`<p class="muted">${ar?"لا توجد استمارات بعد.":"No forms yet."}</p>`}
  </div>`;
}
async function teacherFormAction(kind){
  const inp=document.getElementById("tformEmail"), note=document.getElementById("tformNote"), ar=lang==="ar";
  const email=inp.value.trim();
  if(!email||!inp.checkValidity()){ note.textContent=ar?"اكتب بريد المعلم بشكل صحيح.":"Enter a valid email."; inp.focus(); return; }
  if(kind==="send"){ location.href=brandHref(`mailto:${encodeURIComponent(email).replace(/%40/g,"@")}?subject=${encodeURIComponent("استمارة المعلم - أكاديمية رتل القرآن")}&body=${encodeURIComponent(teacherFormMsg(email))}`); return; }
  try{ await navigator.clipboard.writeText(teacherFormMsg(email)); note.textContent=ar?"تم النسخ ✓":"Copied ✓"; }
  catch(_){ note.textContent=teacherFormMsg(email); }
}
/* the link in that email opens the application with the teacher's email filled in */
(()=>{ const e=new URLSearchParams(location.search).get("teacher_email"), i=document.querySelector('#teacherForm [name="email"]'); if(e&&i) i.value=e; })();
/* accounts list: teachers first, then students, each under its own heading; the cards are unchanged */
const ACC_GROUPS=[["teacher","المعلمين","Teachers"],["student","الطلاب","Students"],["parent","أولياء الأمور","Parents"],["admin","الإدارة","Administration"]];
const accRank=u=>{ const i=ACC_GROUPS.findIndex(g=>g[0]===u.role); return i<0?ACC_GROUPS.length-1:i; };
const accountsByRole=users=>[...users].sort((a,b)=>accRank(a)-accRank(b));
/* teachers and students headings carry their count, worked out from the cards on screen */
const accTitle=(g,n)=>(lang==="ar"?g[1]:g[2])+(g[0]==="teacher"||g[0]==="student"?` (${n})`:"");
function recountAccounts(){ const list=document.querySelector(".accounts-list"); if(!list) return;
  list.querySelectorAll(".acc-group").forEach(h=>{ let n=0; for(let e=h.nextElementSibling;e&&!e.classList.contains("acc-group");e=e.nextElementSibling) if(e.classList.contains("account-card")) n++;
    const g=ACC_GROUPS.find(x=>x[0]===h.dataset.accRole); if(g) h.textContent=accTitle(g,n); });
  const cnt=document.getElementById("accountsCount"); if(cnt) cnt.textContent=`${t().users} (${list.querySelectorAll(".account-card").length})`; }
function accountsHead(u,prev,list){ if(prev&&accRank(prev)===accRank(u)) return ""; const g=ACC_GROUPS[accRank(u)];
  return `<h4 class="acc-group" data-keep-en data-acc-role="${g[0]}">${accTitle(g,list.filter(x=>accRank(x)===accRank(u)).length)}</h4>`; }
/* one-button acceptance: the card shows "accept" until a student with this name and email exists */
/* the same person in a subscription, a trial request and a student record: same first name, plus the
   same email or phone (siblings share a contact, so the name must agree too) */
function samePerson(a,b){ const first=x=>String(x.name||x.full_name||"").trim().toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").split(/\s+/)[0]||"";
  const mail=x=>String(x.email||x.contact_email||"").trim().toLowerCase(), tel=x=>String(x.whatsapp||x.contact_phone||x.phone||"").replace(/\D/g,"").slice(-9);
  return !!first(a)&&first(a)===first(b)&&((!!mail(a)&&mail(a)===mail(b))||(tel(a).length>=7&&tel(a)===tel(b))); }
function acceptedStudent(r,students){ return students.find(s=>s.profile_id&&samePerson(r,s)); }
function acceptHtml(r,users,students,savedPw){
  const ar=lang==="ar", st=acceptedStudent(r,students);
  if(!st){
    const g=r.teacher_gender==="female"?(ar?"معلمة":"a female teacher"):r.teacher_gender==="male"?(ar?"معلمًا":"a male teacher"):"";
    return `<div style="margin:10px 0"><button type="button" class="btn gold" data-accept="${esc(r.id)}">✅ ${ar?"قبول الطالب":"Accept student"}</button>
      <div class="hidden" data-accept-box="${esc(r.id)}" style="margin-top:10px">${tutBtn("video-2-accept")}
        ${g?`<p class="muted">${ar?"طلب الطالب":"The student asked for"} ${g}.</p>`:""}
        <label><span>${ar?"المعلم":"Teacher"}</span><select data-accept-teacher><option value="">${ar?"اختر المعلم":"Choose a teacher"}</option>${users.filter(u=>u.role==="teacher"&&u.active!==false).map(u=>`<option value="${esc(u.id)}">${esc(u.full_name)}</option>`).join("")}</select></label>
        <label><span>${ar?"عمر الطالب":"Student's age"}</span><input type="number" min="3" max="99" data-accept-age></label>
        <p class="muted">${ar?"سيُؤكَّد الدفع، ويُنشأ الحساب، ويُربط الطالب بالمعلم.":"This confirms payment, creates the account and links the teacher."}</p>
        <button type="button" class="btn gold small" data-accept-go="${esc(r.id)}">${ar?"تأكيد القبول":"Confirm acceptance"}</button><p class="error" data-accept-error></p>
      </div></div>`;
  }
  const acc=users.find(u=>u.id===st.profile_id), tc=users.find(u=>u.id===st.teacher_id), pw=acc?savedPw(acc):"";
  const wa=(num,text)=>`https://wa.me/${String(num||"").replace(/[^0-9]/g,"")}?text=${encMsg(text)}`;
  const toStudent="السلام عليكم، تم قبولك في أكاديمية رتل القرآن ✅\n\n"+"📋 بيانات دخولك\n▪️ اسم المستخدم:\n"+(acc?.username||"")+"\n▪️ الرقم السري:\n"+(pw||"")+(tc?.full_name?"\n▪️ المعلم: "+tc.full_name:"")+"\n▪️ الموقع: https://rattilquranacademy.pages.dev/";
  const toTeacher="السلام عليكم، أُسند إليك طالب جديد ✅\n\n"+msgBlock("أكاديمية رتل القرآن",[["الطالب",st.full_name],["الموقع","https://rattilquranacademy.pages.dev/"]])+"\n\nسيختار مواعيده، وتصلك في «المواعيد» للقبول أو التعديل.";
  return `<div style="margin:10px 0"><p><strong>${ar?"تم القبول":"Accepted"} · ${ar?"المعلم":"Teacher"}: ${esc(tc?.full_name||"—")}</strong></p><div class="row">
    <a class="send-ic" aria-label="${ar?"إرسال البيانات للطالب":"Send login to student"}" target="_blank" rel="noopener" href="${esc(wa(st.contact_phone||r.whatsapp,toStudent))}">${sendIc("wa",ar?"للطالب":"Student")}</a>
    ${tc?`<a class="send-ic" aria-label="${ar?"إبلاغ المعلم":"Tell the teacher"}" target="_blank" rel="noopener" href="${esc(wa(tc.phone,toTeacher))}">${sendIc("wa",ar?"للمعلم":"Teacher")}</a>`:""}</div></div>`;
}
function wireAccept(users){
  const ar=lang==="ar";
  document.querySelectorAll("[data-accept]").forEach(b=>b.onclick=()=>document.querySelector(`[data-accept-box="${b.dataset.accept}"]`).classList.toggle("hidden"));
  document.querySelectorAll("[data-accept-go]").forEach(b=>b.onclick=async()=>{
    const r=(ADMIN_SUBS||[]).find(x=>String(x.id)===b.dataset.acceptGo), box=b.closest("[data-accept-box]"), err=box.querySelector("[data-accept-error]");
    const teacher=box.querySelector("[data-accept-teacher]").value, age=Number(box.querySelector("[data-accept-age]").value)||null;
    if(!r) return;
    if(!teacher){ err.textContent=ar?"اختر المعلم أولًا.":"Choose a teacher first."; return; }
    if(age!==null&&(age<3||age>99)){ err.textContent=ar?"العمر بين 3 و99.":"Age must be 3 to 99."; return; }
    b.disabled=true; b.textContent=ar?"جارٍ القبول…":"Working…";
    const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    const password=Array.from(crypto.getRandomValues(new Uint32Array(10)),n=>chars[n%chars.length]).join("");
    let username; do{ username="student"+(100+Math.floor(Math.random()*900)); }while(users.some(u=>u.username===username));
    const link={lessons_per_month:Number((String(r.plan||"").match(/(\d+)\s*(?:حصة|حصص|classes|lessons)/i)||[])[1])||null,status:"active",teacher_id:teacher,contact_method:r.contact_method||null,contact_email:r.email||null,contact_phone:r.whatsapp||null};
    let created=false;
    try{
      const acc=await createAccount({role:"student",full_name:r.name,username,password,age,country:r.country||null,course:r.course||null,parent_id:null,email:r.email||null,phone:r.whatsapp||null,...link});
      created=true;
      if(DEMO){ const d=demoDb(); const st=d.students[d.students.length-1]; Object.assign(st,link); const x=(d.subs||[]).find(x=>String(x.id)===String(r.id)); if(x&&!x.paid_at) x.paid_at=new Date().toISOString(); demoSave(d); }
      else{
        if(!acc?.student_id){ const {data:pr,error:pe}=await sb.from("profiles").select("id").eq("username",username).single(); if(pe) throw pe;
          const {data:up,error}=await sb.from("students").update(link).eq("profile_id",pr.id).select("id"); if(error) throw error; if(!up?.length) throw new Error("student row missing"); }
        else{ const {error}=await sb.from("students").update(link).eq("id",acc.student_id); if(error) throw error; }
        try{ await sb.from("account_records").insert({full_name:r.name,username,password,phone:r.whatsapp||null,role:"student"}); }catch(_){}
        try{ await sb.from("profiles").update({phone:r.whatsapp||null,email:r.email||null}).eq("username",username); }catch(_){}
        if(!r.paid_at){ const {error}=await sb.from("subscription_requests").update({paid_at:new Date().toISOString()}).eq("id",r.id); if(error) throw error; }
      }
      adminNavKey="subs"; await renderPortal();
    }catch(e){ b.disabled=false; b.textContent=ar?"تأكيد القبول":"Confirm acceptance";
      err.textContent=(created?(ar?`أُنشئ الحساب (${username} / ${password}) ولم يكتمل القبول: `:`Account created (${username} / ${password}) but not finished: `):"")+(e.message||e); }
  });
}
/* v257 (Abu Aisha 2026-12-31): «عايز فورم منظم للمعلم بدل النص الحر» —
   the class report is a tap-first structured form. Old free-text rows
   still render exactly as before. */
const SURAH_AR=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
const SURAH_EN=["Al-Fatihah","Al-Baqarah","Ali \'Imran","An-Nisa","Al-Ma\'idah","Al-An\'am","Al-A\'raf","Al-Anfal","At-Tawbah","Yunus","Hud","Yusuf","Ar-Ra\'d","Ibrahim","Al-Hijr","An-Nahl","Al-Isra","Al-Kahf","Maryam","Taha","Al-Anbiya","Al-Hajj","Al-Mu\'minun","An-Nur","Al-Furqan","Ash-Shu\'ara","An-Naml","Al-Qasas","Al-Ankabut","Ar-Rum","Luqman","As-Sajdah","Al-Ahzab","Saba","Fatir","Ya-Sin","As-Saffat","Sad","Az-Zumar","Ghafir","Fussilat","Ash-Shura","Az-Zukhruf","Ad-Dukhan","Al-Jathiyah","Al-Ahqaf","Muhammad","Al-Fath","Al-Hujurat","Qaf","Adh-Dhariyat","At-Tur","An-Najm","Al-Qamar","Ar-Rahman","Al-Waqi\'ah","Al-Hadid","Al-Mujadila","Al-Hashr","Al-Mumtahanah","As-Saff","Al-Jumu\'ah","Al-Munafiqun","At-Taghabun","At-Talaq","At-Tahrim","Al-Mulk","Al-Qalam","Al-Haqqah","Al-Ma\'arij","Nuh","Al-Jinn","Al-Muzzammil","Al-Muddaththir","Al-Qiyamah","Al-Insan","Al-Mursalat","An-Naba","An-Nazi\'at","Abasa","At-Takwir","Al-Infitar","Al-Mutaffifin","Al-Inshiqaq","Al-Buruj","At-Tariq","Al-A\'la","Al-Ghashiyah","Al-Fajr","Al-Balad","Ash-Shams","Al-Layl","Ad-Duha","Ash-Sharh","At-Tin","Al-Alaq","Al-Qadr","Al-Bayyinah","Az-Zalzalah","Al-Adiyat","Al-Qari\'ah","At-Takathur","Al-Asr","Al-Humazah","Al-Fil","Quraysh","Al-Ma\'un","Al-Kawthar","Al-Kafirun","An-Nasr","Al-Masad","Al-Ikhlas","Al-Falaq","An-Nas"];
const surahName=(n,ar)=>{ const i=Number(n); if(!i||i<1||i>114) return ""; return ar?SURAH_AR[i-1]:SURAH_EN[i-1]; };
const REPORT_TYPES=[["tilawa","تلاوة وتصحيح","Recitation & correction"],["new","حفظ جديد","New memorization"],["review","مراجعة","Revision"],["tajweed","درس تجويد","Tajweed lesson"],["tafsir","تفسير","Tafsir"]];
const REPORT_GRADES=[["excellent","ممتاز","Excellent","#12A3A8"],["verygood","جيد جدًا","Very good","#C8902F"],["good","جيد","Good","#5E1A2C"],["needs","يحتاج تحسين","Needs work","#B3261E"]];
const REPORT_SKILLS=[["hifz","الحفظ","Memorization"],["tajweed","التجويد","Tajweed"],["makharij","المخارج","Articulation"],["fluency","الطلاقة","Fluency"],["voice","الصوت والأداء","Voice & delivery"],["commit","الالتزام بالواجب","Homework commitment"]];
const REPORT_HW=[["memorize","حفظ الآيات","Memorize the verses"],["review","مراجعة المحفوظ","Review memorized"],["drill","تمارين تجويد","Tajweed drills"],["none","لا واجب","No homework"]];
const chipLabel=(list,key,ar)=>{ const f=(list||[]).find(x=>x[0]===key); return f?(ar?f[1]:f[2]):""; };
const gradeColor=key=>{ const f=REPORT_GRADES.find(x=>x[0]===key); return f?f[3]:"#5E1A2C"; };
function reportCardHtml(r,ar,opts={}){
  const d=r.details||null, tn=esc(r.teacher_name||opts.teacherName||"—");
  const rawDate=r.lesson_date||localDay(r.created_at);
  const dt=esc(/^\d{4}-\d{2}-\d{2}$/.test(String(rawDate))?new Date(String(rawDate)+"T12:00:00").toLocaleDateString(ar?"ar-EG":"en-GB",{day:"numeric",month:"long",year:"numeric"}):String(rawDate));
  const line=(l,v)=>v?`<p style="margin:6px 0"><b>${l}:</b> ${v}</p>`:"";
  if(!d){
    return `<div class="card" style="margin-bottom:10px;background:#fff" data-report-card="${esc(r.id)}">
      ${opts.head||""}
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><b>${dt}</b><span class="muted small">${tn}</span></div>
      ${r.taught?line(ar?"درّس":"Taught",`<span style="white-space:pre-wrap">${esc(r.taught)}</span>`):""}
      ${r.notes?line(ar?"ملاحظات":"Notes",`<span style="white-space:pre-wrap">${esc(r.notes)}</span>`):""}
      ${r.homework_next?line(ar?"الواجب / الخطوة القادمة":"Homework / next step",`<span style="white-space:pre-wrap">${esc(r.homework_next)}</span>`):""}
      ${opts.footer||""}</div>`;
  }
  const chips=[];
  if(d.type) chips.push(`<span class="chip" style="background:#F8F3E8;color:#5E1A2C;border:1px solid #E7D9BE">${esc(chipLabel(REPORT_TYPES,d.type,ar))}</span>`);
  if(d.grade) chips.push(`<span class="chip" style="background:${gradeColor(d.grade)};color:#fff">${esc(chipLabel(REPORT_GRADES,d.grade,ar))}</span>`);
  const surahTxt=d.surah?`${ar?"سورة":"Surah"} ${esc(surahName(d.surah,ar))}${(d.ayah_from||d.ayah_to)?` · ${ar?"الآيات":"verses"} ${esc(d.ayah_from||"1")}-${esc(d.ayah_to||"?")}`:""}`:"";
  const skillsTxt=(d.skills||[]).map(k=>chipLabel(REPORT_SKILLS,k,ar)).filter(Boolean).join(ar?"، ":", ");
  const hwTxt=[chipLabel(REPORT_HW,d.hw,ar),d.hw_note].filter(Boolean).join(" · ");
  return `<div class="card" style="margin-bottom:10px;background:#fff" data-report-card="${esc(r.id)}">
    ${opts.head||""}
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><b>${dt}</b><span class="muted small">${tn}</span></div>
    <div class="row" style="flex-wrap:wrap;gap:6px;margin:8px 0">${chips.join("")}</div>
    ${surahTxt?line(ar?"المقرر":"Covered",esc(surahTxt)):""}
    ${skillsTxt?line(ar?"يحتاج عملًا على":"Needs work on",esc(skillsTxt)):""}
    ${d.note?line(ar?"ملاحظات":"Notes",esc(d.note)):""}
    ${hwTxt?line(ar?"الواجب القادم":"Next homework",esc(hwTxt)):""}
    ${opts.footer||""}</div>`;
}
function teacherReportsHtml(reports,students,ar){
  const list=[...(reports||[])].sort((a,b)=>String(b.lesson_date||b.created_at||"").localeCompare(String(a.lesson_date||a.created_at||""))||String(b.created_at||"").localeCompare(String(a.created_at||"")));
  if(!list.length) return `<p class="muted">${ar?"لم ترسل أي تقرير بعد. افتح طالبًا ثم «تقارير» لتكتب تقرير الحصة.":"You have not sent any report yet. Open a student, then «Reports» to write one."}</p>`;
  return `<h3 style="margin:6px 0 10px">📋 ${ar?"تقاريري":"My reports"} (${list.length})</h3>`+list.map(r=>{
    const st=(students||[]).find(x=>x.id===r.student_id)||{};
    const head=`<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px;align-items:center"><strong>${esc(st.full_name||"—")}</strong><button type="button" class="btn small outline" data-tr-open="${esc(r.student_id)}">${ar?"صفحة الطالب":"Student page"}</button></div>`;
    return reportCardHtml(r,ar,{head});
  }).join("");
}
/* v273 (Abu Aisha 2026-12-31): «جدولة الحصص» — every appointment with its
   student and that student's teacher. The administration sees them all, a
   teacher sees his own students'. Upcoming first; past and all on request. */
let SCHED_DATA={lessons:[],students:[],nameOf:null};
function schedState(){ if(!window.__sched) window.__sched={mode:"upcoming",q:""}; return window.__sched; }
function schedRows(){
  const ar=lang==="ar", st=schedState(), now=Date.now();
  const nameOf=SCHED_DATA.nameOf||(()=>"");
  const stuName=id=>{ const s=(SCHED_DATA.students||[]).find(x=>x.id===id); return (s&&s.full_name)||nameOf(id)||"—"; };
  const list=(SCHED_DATA.lessons||[]).filter(l=>l&&l.starts_at).filter(l=>{
    const t=new Date(l.starts_at).getTime();
    if(st.mode==="upcoming"&&t<now-3600000) return false;
    if(st.mode==="past"&&t>=now-3600000) return false;
    if(st.q){ const hay=(stuName(l.student_id)+" "+(nameOf(l.teacher_id)||"")).toLowerCase();
      if(hay.indexOf(String(st.q).toLowerCase())<0) return false; }
    return true; });
  list.sort((a,b)=> st.mode==="past" ? new Date(b.starts_at)-new Date(a.starts_at) : new Date(a.starts_at)-new Date(b.starts_at));
  if(!list.length) return `<p class="muted">${ar?"لا مواعيد في هذا الاختيار.":"No appointments in this view."}</p>`;
  const badge=l=>{ const k=String(l.status||"");
    const lab=k==="scheduled"?(ar?"مجدولة":"Scheduled"):(k==="ended"?(ar?"منتهية":"Ended"):(k==="running"||k==="live"?(ar?"جارية":"Running"):k));
    const bg=k==="ended"?"#7C6A5C":((k==="running"||k==="live")?"#2E7D32":"#C8902F");
    return `<span class="chip" style="background:${bg};color:#fff;font-size:12px;white-space:nowrap">${esc(lab)}</span>`; };
  /* v285: every class carries its own «تعديل الموعد» and «حذف», admin only */
  return list.slice(0,300).map(l=>{
    const el2=elapsedText(l.starts_at,ar);
    return `<div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px solid #EADFC8;padding:12px 0">
      <span><strong>${esc(stuName(l.student_id))}</strong> · ${esc(nameOf(l.teacher_id)||"—")}<br>
      <span class="muted">${esc(fmtDT(l.starts_at))}${l.contact_method?` · ${esc(methodName(methodOf(l.contact_method)))}`:""}${el2?` · ${esc(el2)}`:""}</span></span>
      ${badge(l)}
      <div class="sch-acts" style="display:flex;gap:8px;flex-wrap:wrap;width:100%;margin-top:10px">
        <button type="button" class="btn small gold" data-sch-resched="${esc(l.id)}">${ar?"تعديل الموعد":"Change time"}</button>
        <button type="button" class="btn small" style="background:#B3261E!important;color:#FFFDF7!important;border:2px solid #8C1D17!important;box-shadow:0 6px 14px rgba(179,38,30,.28)" data-sch-del="${esc(l.id)}">🗑 ${ar?"حذف":"Delete"}</button>
      </div>
      <div class="hidden" data-sch-panel="${esc(l.id)}" style="width:100%;margin-top:10px;border-top:1px dashed #E6D6B8;padding-top:10px">
        <small class="muted" style="display:block;margin-bottom:6px">${ar?"الموعد الجديد":"New time"}</small>
        <input type="datetime-local" data-sch-input="${esc(l.id)}" value="${esc(dtLocalValue(l.starts_at))}" style="width:100%;max-width:300px;min-height:44px;border:2px solid #C8902F;border-radius:12px;background:#FFFDF7;padding:8px 12px;font:inherit;font-weight:700">
        <div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="btn small gold" data-sch-save="${esc(l.id)}">${ar?"حفظ الموعد":"Save time"}</button></div>
      </div>
    </div>`;}).join("");
}
function schedHtml(){
  const ar=lang==="ar", st=schedState();
  const b=(m,label)=>`<button type="button" class="btn small ${st.mode===m?"gold":"outline"}" data-sched-mode="${m}">${label}</button>`;
  return `<div class="card" style="margin-top:12px"><h3>${ar?"جدولة الحصص":"Class schedule"}</h3>
    <div class="row" style="gap:8px;flex-wrap:wrap;margin:8px 0">
      ${b("upcoming",ar?"القادمة":"Upcoming")}${b("past",ar?"السابقة":"Past")}${b("all",ar?"الكل":"All")}
      <input id="schedSearch" placeholder="${ar?"ابحث باسم الطالب أو المعلم":"Search a student or a teacher"}" value="${esc(st.q)}" style="max-width:260px">
    </div>
    <div id="schedList">${schedRows()}</div></div>`;
}
/* v317: one place that deletes a lesson row for the schedule list.
   - keeps the trash copy first (v206 rule: no copy, no delete)
   - a delete that comes back with no returned row is checked once more:
     if the row is really gone it counts as done (the card was stale),
     not as a failure
   - the deleted lesson leaves every cached list at once, so its card
     disappears instead of staying on screen to be tapped again */
async function deleteLessonRow(id){
  const ar=lang==="ar";
  if(DEMO){ const d=demoDb(); d.lessons=(d.lessons||[]).filter(x=>x.id!==id); demoSave(d); }
  else{
    try{ const ls=(await sb.from("lessons").select("*").eq("id",id)).data||[]; if(ls.length) await trashAdd("lesson",(ar?"حصة":"Lesson"),"lessons",ls); }catch(_){}
    const r=await sb.from("lessons").delete().eq("id",id).select();
    if(r.error) throw r.error;
    if(!r.data||!r.data.length){
      const chk=await sb.from("lessons").select("id").eq("id",id);
      if(chk.error) throw chk.error;
      if((chk.data||[]).length) throw new Error(ar?"لم يتم الحذف: لا صلاحية أو الحصة غير موجودة":"Not deleted: no permission or lesson not found");
    }
  }
  try{ if(SCHED_DATA&&Array.isArray(SCHED_DATA.lessons)) SCHED_DATA.lessons=SCHED_DATA.lessons.filter(x=>x.id!==id); }catch(_){}
  try{ if(Array.isArray(ALL_LESSONS_CACHE)) ALL_LESSONS_CACHE=ALL_LESSONS_CACHE.filter(x=>x.id!==id); }catch(_){}
}
function mountSchedule(el){
  if(!el) return;
  el.innerHTML=schedHtml();
  el.querySelectorAll("[data-sched-mode]").forEach(b=>b.onclick=()=>{ schedState().mode=b.dataset.schedMode; mountSchedule(el); });
  const q=el.querySelector("#schedSearch");
  if(q) q.oninput=()=>{ schedState().q=q.value; const list=el.querySelector("#schedList"); if(list) list.innerHTML=schedRows(); wireSchedActions(el); };
  wireSchedActions(el);
}
function _wireSchedActionsUnused(el){
  el.querySelectorAll("[data-sch-resched]").forEach(b=>b.onclick=()=>{
    const p=el.querySelector('[data-sch-panel="'+b.dataset.schResched+'"]');
    if(!p) return;
    p.classList.toggle("hidden");
    if(!p.classList.contains("hidden")){ const i=p.querySelector("input"); if(i) i.focus(); }
  });
  el.querySelectorAll("[data-sch-save]").forEach(b=>b.onclick=async()=>{
    const id=b.dataset.schSave;
    const inp=el.querySelector('[data-sch-input="'+id+'"]');
    if(!inp||!inp.value){ if(inp) inp.focus(); return; }
    const old=b.textContent; b.disabled=true; b.textContent=lang==="ar"?"جارٍ الحفظ…":"Saving…";
    try{ await updateLesson(id,{starts_at:new Date(inp.value).toISOString()}); mountSchedule(el); }
    catch(err){ b.disabled=false; b.textContent=old; alert(err.message||err); }
  });
  el.querySelectorAll("[data-sch-del]").forEach(b=>b.onclick=async()=>{
    const ar=lang==="ar", id=b.dataset.schDel;
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=ar?"⚠ اضغط مرة أخرى":"⚠ Click again";
      setTimeout(()=>{ if(!b.isConnected) return; delete b.dataset.armed; b.textContent="🗑 "+(ar?"حذف":"Delete"); },5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=ar?"جارٍ الحذف…":"Deleting…";
    try{
      await deleteLessonRow(id);
      mountSchedule(el);
    }catch(err){ b.disabled=false; b.textContent="🗑 "+(ar?"حذف":"Delete"); alert(err.message||err); }
  });
}
/* v283 (2027-01-01): the nearest scheduled class shown on the admin home, not just a count */
/* v285 (2027-01-01): elapsed text in days, and a native date-time value */
function elapsedText(iso,ar){
  const ms=Date.now()-new Date(iso).getTime();
  if(!(ms>0)) return "";
  const mins=Math.floor(ms/60000), hrs=Math.floor(mins/60), days=Math.floor(hrs/24);
  if(days>=1){
    if(days===1) return ar?"منذ يوم":"1 day ago";
    if(days===2) return ar?"منذ يومين":"2 days ago";
    if(days<=10) return ar?"منذ "+days+" أيام":days+" days ago";
    return ar?"منذ "+days+" يومًا":days+" days ago";
  }
  if(hrs>=1) return ar?"منذ "+hrs+" ساعة":hrs+"h ago";
  return ar?"منذ "+Math.max(1,mins)+" دقيقة":Math.max(1,mins)+"m ago";
}
function dtLocalValue(iso){ const d=new Date(iso); const p=n=>String(n).padStart(2,"0");
  return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+"T"+p(d.getHours())+":"+p(d.getMinutes()); }
function nextLessonCardHtml(lessons,students,users){
  const ar=lang==="ar";
  const all=(lessons||[]).filter(l=>l&&l.status==="scheduled"&&l.starts_at)
    .sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at));
  /* v285: the home card keeps a class that is still to come, or one that ended
     within the last day. Anything older lives only in «الحصص المجدولة». */
  const nowMs=Date.now();
  const upcoming=all.filter(l=>new Date(l.starts_at).getTime()>=nowMs);
  const recent=all.filter(l=>{ const t=new Date(l.starts_at).getTime(); return t<nowMs && t>=nowMs-86400000; });
  const pick=upcoming.length?upcoming[0]:(recent.length?recent[recent.length-1]:null);
  if(!pick) return "";
  const l=pick;
  const st=(students||[]).find(x=>String(x.id)===String(l.student_id))||{};
  const tch=(users||[]).find(u=>String(u.id)===String(l.teacher_id))||{};
  const iso=l.starts_at, late=new Date(iso).getTime()<Date.now();
  let stuTz=null; try{ stuTz=tzOf(st.profile_id||l.student_id); }catch(_){ stuTz=null; }
  const fmt=z=>fmtIn(iso,z,{weekday:"long",day:"numeric",month:"long",hour:"numeric",minute:"2-digit"});
  const row=(label,val)=>`<div class="nlrow"><small>${esc(label)}</small><b>${esc(val)}</b></div>`;
  const more=Math.max(0,upcoming.length-1);
  return `<div class="nl-card" data-admin-home>
  <div class="nl-head"><h3>${ar?"الحصة القادمة":"Next class"}</h3><span class="nl-chip${late?" late":""}">${late?((ar?"وقتها مضى":"Time has passed")+(elapsedText(iso,ar)?" · "+elapsedText(iso,ar):"")):(ar?"مجدولة":"Scheduled")}</span></div>
  <div class="nltz">
    <div class="nlbox"><small>${esc((ar?"توقيتك":"Your time")+" · "+placeOf(MYTZ))}</small><b>${esc(fmt(MYTZ))}</b></div>
    <div class="nlbox"><small>${esc((ar?"توقيت الطالب":"Student's time")+(stuTz?" · "+placeOf(stuTz):""))}</small><b>${esc(stuTz?fmt(stuTz):(ar?"يظهر بعد دخول الطالب إلى حسابه":"Shows after the student signs in"))}</b></div>
  </div>
  ${row(ar?"الطالب":"Student",String(st.full_name||"—").trim())}
  ${row(ar?"المعلم":"Teacher",String(tch.full_name||"—").trim())}
  ${row(ar?"المنصة":"Platform",l.meet_url?"Zoom":(ar?"Zoom — بانتظار رابط الحصة":"Zoom — waiting for the class link"))}
  <div class="nl-foot"><button type="button" class="btn small outline" data-admin-nav="schedule">${ar?"الحصص المجدولة":"Scheduled classes"}</button>${more>0?`<span class="nl-more">${ar?"+"+more+" حصة أخرى":"+"+more+" more"}</span>`:""}</div>
</div>`;
}
function adminHtml(users,students,trials,nameOf,teacherApps=[],an={}){
  const allReports=an.allReports||[];
  const REPORTS_SEEN_KEY="turjuman-reports-seen";
  const seenAt=Number(localStorage.getItem(REPORTS_SEEN_KEY)||0);
  const newReports=allReports.filter(r=>new Date(r.created_at||r.lesson_date||0).getTime()>seenAt).length;
  const reportsHtml=()=>{ const ar=lang==="ar";
    if(!allReports.length) return `<p class="muted">${ar?"لا تقارير حصص بعد.":"No lesson reports yet."}</p>`;
    return allReports.map(r=>{ const st=students.find(x=>x.id===r.student_id)||{};
      const nm=st.full_name||nameOf(r.student_id)||"—";
      const cat=(st.status==="trial"||st.status==="trial_done")?(ar?"حصص تجريبية":"Trial"):(st.status==="active"?(ar?"مشترك":"Subscribed"):(ar?"حصص مجانية":"Free"));
      const head=`<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px;align-items:center"><strong>${esc(nm)}</strong><span class="chip" style="background:#F8F3E8;color:#5E1A2C;border:1px solid #E7D9BE">${esc(cat)}</span></div>
        <p class="muted small" style="margin:4px 0 8px">${ar?"المعلم":"Teacher"}: ${esc(r.teacher_name||nameOf(r.teacher_id)||"—")}</p>`;
      return reportCardHtml(r,ar,{head}); }).join(""); };
  trials=trials.filter(r=>!(an.subs||[]).some(x=>samePerson(x,r)));
  const finTeachers=users.filter(u=>u.role==="teacher");
  const finRows=finTeachers.map(u=>payRow(u,an.allLessons,students,an.paySettings,an.payouts));
  const statsHtml=`<div class="card hidden" data-admin-sec="stats" style="margin-bottom:16px"><h3>${lang==="ar"?"الإحصائيات":"Statistics"}</h3>
  <p>${lang==="ar"?"المعلمون":"Teachers"}: <strong>${finTeachers.length}</strong> · ${lang==="ar"?"الطلاب":"Students"}: <strong>${students.length}</strong> · ${lang==="ar"?"طلبات تجريبية تنتظر معلمًا":"Free trial requests waiting for a teacher"}: <span class="chip" style="font-size:16px">${trials.filter(r=>!r.status||r.status==="new").length}</span> · ${lang==="ar"?"طلاب بلا معلم":"Students with no teacher"}: <strong>${students.filter(x=>!x.teacher_id).length}</strong> · ${lang==="ar"?"حصص مجدولة":"Lessons scheduled"}: <strong>${(an.allLessons||[]).filter(l=>l.status==="scheduled").length}</strong> · ${lang==="ar"?"حصص منتهية":"Lessons completed"}: <strong>${(an.allLessons||[]).filter(l=>l.status==="ended").length}</strong></p>
  </div>`
  +`<div class="hidden" data-admin-sec="reports"><h3 style="margin-top:26px">${lang==="ar"?"تقارير الحصص من المعلمين":"Lesson reports from teachers"}</h3>
  <p class="muted">${lang==="ar"?"كل تقرير يكتبه المعلم بعد الحصة يظهر هنا فورًا.":"Every report a teacher writes after a class appears here immediately."}</p>
  ${reportsHtml()}</div>`
  +`<div class="card hidden" data-admin-sec="pay" style="margin-bottom:16px"><h3>${lang==="ar"?"حساب المعلمين":"Teacher pay"}</h3>${tutBtn("video-7-pay")}
  ${teacherPayHtml(finRows,true)}
  </div>`;
  setTimeout(()=>wireTeacherPay(finRows),50);
  const opts=role=>users.filter(u=>u.role===role).map(u=>`<option value="${u.id}">${esc(u.full_name)}</option>`).join("");
  const recs=an.records||[];
  /* v85 (Abu Aisha, 2026-12-28): «عاوز لما انسخ البيانات انسخ الرقم
     السري برده ويظهر». Passwords saved at account creation in
     account_records (admin-only; fetchAll loads them only for admin)
     are shown in the admin accounts table/records and included in the
     «نسخ بيانات» text. Never rendered in teacher/student portals. */
  const pwByUsername={}; recs.forEach(r=>{ const k=String(r.username||"").toLowerCase();
    if(k&&r.password&&!(k in pwByUsername)) pwByUsername[k]=r.password; });
  ADMIN_PW=pwByUsername;
  const savedPw=u=>pwByUsername[String(u.username||"").toLowerCase()]||"";
  const recordsHtml=`<div class="card hidden" id="recordsCard" style="margin-top:26px"><h3><span id="recordsCount">${t().recordsTitle} (${recs.length})</span></h3><p class="muted" id="recordsNote"></p>
    ${recs.length?recs.map(r=>`<p data-record-row><strong>${esc(r.full_name)}</strong> <span class="muted">(${esc(t().roles[r.role]||r.role)})</span><br>
      ${t().username}: <b dir="ltr">${esc(r.username)}</b> · ${t().password}: ${r.password?`<b dir="ltr">${esc(r.password)}</b>`:`<span class="muted">${lang==="ar"?"غير محفوظ — أنشئ الحساب من جديد أو غيّره":"Not saved — recreate the account or change it"}</span>`} · ${t().phone}: <b dir="ltr">${esc(r.phone||"—")}</b>
      <button type="button" class="btn small outline" data-copy-rec="${esc(r.full_name)}|${esc(r.username)}|${esc(r.password)}|${esc(r.phone||"")}">${t().copy}</button> <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-record="${esc(r.id||"")}" data-record-username="${esc(r.username)}" data-record-name="${esc(r.full_name)}">🗑 ${lang==="ar"?"حذف":"Delete"}</button></p>`).join(""):`<p class="muted">${t().noData}</p>`}
  </div>`;
  const siteUrl=location.origin+location.pathname;
  const L=(ar,en)=>lang==="ar"?ar:en;
  const main=(g,icon,label)=>`<button type="button" class="btn admin-nav-btn adm-main" data-admin-group="${g}"><span class="i">${ADMIN_ICONS[icon]}</span><span class="l">${label}</span></button>`;
  const navMain=(id,icon,label)=>`<button type="button" class="btn admin-nav-btn adm-main" data-admin-nav="${id}"><span class="i">${ADMIN_ICONS[icon]}</span><span class="l">${label}</span></button>`;
  const tab=(id,label)=>`<button type="button" class="btn small outline" data-admin-nav="${id}">${label}</button>`;
  const group=(g,items)=>`<div class="row hidden" data-admin-tabs="${g}" style="flex-wrap:wrap;gap:8px;margin-top:12px">${items}</div>`;
  return `<div class="card adm" style="margin-bottom:16px"><h3 data-admin-home>${L("الإدارة","Administration")}</h3>${nextLessonCardHtml(an.allLessons,students,users)}<button type="button" class="btn small outline hidden" data-admin-back>${L("→ رجوع","← Back")}</button>
  <div class="card hidden" data-admin-sec="board" style="margin-bottom:16px"><div id="adminBoardBox"></div></div>
  <div class="adm-grid" data-admin-home>${main("students","accounts",L("الطلاب","Students"))}${main("teachers","teacherstudents",L("المعلمون","Teachers"))}${main("accounts","laptop",L("الحسابات","Accounts"))}${main("books","books",L("المواد التعليمية","Materials"))}${navMain("schedule","follow",L("جدولة الحصص","Class schedule"))}${navMain("board","board",L("السبورة","Board"))}</div>
  ${group("students",`<div class="pill-c">${tab("trials",L("طلاب الحصص التجريبية","Trial class students"))}</div><div class="pill-s">${tab("subs",L("الطلاب المشتركين","Subscribed students"))}${tab("free",L("طلاب الحصص المجانية","Free class students"))}</div>`)}
  ${group("teachers",tab("teacherstudents",L("طلاب المعلمين","Their students"))+tab("pay",L("الحساب المالي","Pay"))+tab("reports",L("تقارير الحصص","Lesson reports")+(newReports?` <span class="chip" style="background:#B3261E;color:#fff">${newReports}</span>`:""))+tab("tform",L("استمارة المعلم","Teacher form")))}
  ${group("accounts",tab("accounts",L("كل الحسابات","All accounts"))+tab("create",L("إنشاء حساب","New account")))}
  <details data-admin-home style="margin-top:12px"><summary>${L("المزيد","More")}</summary><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px">${tab("trash",L("المحذوفات","Trash"))}${tab("settings",L("إعدادات الموقع","Site settings"))}</div></details>
  </div>`+teacherFormHtml(teacherApps)+statsHtml+`<div class="row hidden" style="margin-bottom:14px"><button type="button" class="btn gold" id="dataBtn">${t().dataBtn}</button></div>
  ${recordsHtml}
  <div class="card hidden" data-admin-sec="trash"><h3>🗑 ${L("المحذوفات","Trash")}</h3>
    <p class="muted">${L("كل شيء يُحذف من الموقع يصل هنا أولًا. «إرجاع» يرجّعه كما كان، و«حذف» يمسحه نهائيًا.","Everything deleted on the site lands here first. Restore puts it back exactly as it was; Delete removes it for good.")}</p>
    <div id="trashBox"></div></div>
  <div class="card hidden" data-admin-sec="create"><h3>${t().createAccount}</h3>
  <form id="createForm" class="form">
    <label><span>${t().role}</span><select name="role" id="roleSel"><option value="teacher">${t().teacher}</option><option value="student">${t().students}</option><option value="parent">${t().parent}</option><option value="admin">${t().roles.admin}</option><option value="coordinator">Booking coordinator / منسق الحجز</option><option value="supervisor">Supervisor / مشرف</option></select></label>
    <label><span id="createNameLabel">${t().fullName}</span><input name="full_name" required autocomplete="name"></label>
    <label id="usernameLabel"><span>${t().username}</span><input name="username" required dir="ltr" autocomplete="off" pattern="[a-zA-Z0-9_.-]+"></label>
    <label><span>${t().password}</span><span class="row"><input name="password" id="passInput" required minlength="8" autocomplete="new-password" style="flex:1"><button type="button" class="btn small outline" id="genPass">${t().genPass}</button></span></label>
    <label><span id="createEmailLabel">${lang==="ar"?"البريد الإلكتروني (لإرسال التأكيدات)":"Email (for confirmations)"}</span><input name="email" type="email" dir="ltr" placeholder="name@example.com" autocomplete="email"></label>
    <label><span id="createPhoneLabel">${t().phone}</span><span class="phone-row" dir="ltr"><select class="country-code" name="phone_country" data-country-code aria-label="Country code"></select><input name="phone" autocomplete="tel" inputmode="tel" dir="ltr" placeholder="5xxxxxxxx"></span></label>
    <label class="student-only hidden"><span>${t().age}</span><input name="age" type="number" min="3" max="99"></label>
    <label class="student-only hidden"><span>${t().country}</span><input name="country"></label>
    <label class="student-only hidden"><span>${t().course}</span><select name="course">${t().courseList.map(([c])=>`<option>${esc(c)}</option>`).join("")}</select></label>
    <label class="student-only hidden"><span>${t().teacher}</span><select name="teacher_id"><option value="">—</option>${opts("teacher")}</select></label>
    <label class="student-only hidden"><span>${t().parent}</span><select name="parent_id"><option value="">—</option>${opts("parent")}</select></label>
    <label class="student-only hidden"><span>${lang==="ar"?"وسيلة التواصل (اختيار الطالب)":"Contact method (student's choice)"}</span><select name="contact_method"><option value="meet">Google Meet</option><option value="zoom">Zoom</option></select></label>
    <label class="student-only hidden"><span>حالة الطالب</span><select name="status"><option value="trial">طالب تجريبي (يُحال للمعلم)</option><option value="active">طالب أساسي</option></select></label>
    <div class="wide row"><button class="btn gold">${t().createAccount}</button><span class="error" id="createError"></span></div>
    <div class="wide hidden" id="loginCard"></div>
  </form></div>
  <div class="hidden" data-admin-sec="teacherLibrary"><div id="libAdminHost"></div></div>
  <div class="hidden" data-admin-sec="tutvideos">${videosHubHtml()}</div>
  <div class="card hidden" data-admin-sec="settings" style="margin-top:26px"><h3>${t().siteSettings}</h3>
  <form id="settingsForm" class="form">
    <label><span>${t().setWhatsapp}</span><input name="whatsapp" dir="ltr" value="${esc(SITE_SETTINGS.whatsapp||CFG.WHATSAPP||"")}"></label>
    <label><span>${t().setEmail}</span><input name="email" type="email" dir="ltr" value="${esc(SITE_SETTINGS.email||CFG.EMAIL||"")}"></label>
    <label><span>${t().setBrandEn}</span><input name="brand_en" dir="ltr" value="${esc(SITE_SETTINGS.brand_en||"Rattil Quran Academy")}"></label>
    <label><span>${t().setBrandAr}</span><input name="brand_ar" value="${esc(SITE_SETTINGS.brand_ar||"أكاديمية رتل القرآن")}"></label>
    <label class="wide"><span>${t().setAnnouncement}</span><input name="announcement" value="${esc(SITE_SETTINGS.announcement||"")}"></label>
    <label class="wide"><span>${t().setBank}</span><textarea name="bank_details" rows="5" dir="auto" style="width:100%">${esc(bankText())}</textarea></label>
    ${plansEditorHtml()}
    ${extrasEditorHtml()}
    <div class="wide row"><button class="btn gold">${t().saveSettings}</button><span class="muted" id="settingsNote"></span></div>
  </form></div>
  <div class="hidden" data-admin-sec="follow">${followUpHtml(users,students,an)}</div>
  
  <div class="hidden" data-admin-sec="accounts"><h3 style="margin-top:26px"><span id="accountsCount">${t().users} (${users.length})</span></h3>
  <p class="muted" id="accountsNote"></p>
  <div class="accounts-list">${accountsByRole(users).map((u,i,list)=>accountsHead(u,list[i-1],list)+`<div class="account-card"><div class="acc-head"><span class="acc-name">${esc(u.full_name)}</span><span class="muted">${esc(t().roles[u.role]||u.role)} · ${u.active?t().active:t().inactive}</span></div><div class="acc-meta">${(u.phone||(an.records||[]).find(r=>r.username===u.username)?.phone)?`<span>${t().phone}: <b dir="ltr">${esc(u.phone||(an.records||[]).find(r=>r.username===u.username).phone)}</b></span>`:""}<span>${t().username}: <b dir="ltr">${esc(u.username)}</b></span><span>${t().password}: ${u.role==="admin"?`<span class="muted">—</span>`:savedPw(u)?`<b dir="ltr" data-pw-display>${esc(savedPw(u))}</b>`:`<span class="muted" data-pw-display>${lang==="ar"?"غير محفوظ":"Not saved"}</span>`}</span></div><div class="acc-actions">${(u.role==="teacher"||u.role==="student")?`<button type="button" class="btn small gold" style="white-space:nowrap" data-copy-teacher="${esc(encodeURIComponent(JSON.stringify({role:u.role,name:u.full_name||"",username:u.username||"",password:savedPw(u),email:u.email||u.contact_email||"",phone:u.phone||u.whatsapp||""})))}">📋 ${lang==="ar"?"نسخ":"Copy"}</button><button type="button" class="btn small outline" style="white-space:nowrap;min-height:40px" data-reset-pw-toggle="${esc(u.id)}">🔑 ${lang==="ar"?"تغيير الرقم السري":"Change password"}</button>`:""}${(u.role==="admin"||(me&&u.id===me.id))?`<span class="muted" title="${lang==="ar"?"حساب الإدارة محمي من الحذف":"Admin account is protected"}">🔒</span>`:`<button type="button" class="btn small" style="background:#B3261E;color:#fff;white-space:nowrap;min-height:40px" data-delete-account="${esc(u.id)}" data-username="${esc(u.username)}" data-full-name="${esc(u.full_name||"")}" data-role="${esc(u.role||"")}" data-linked-students="${students.filter(x=>x.teacher_id===u.id||x.parent_id===u.id).length}" data-linked-lessons="${(an.allLessons||[]).filter(x=>x.teacher_id===u.id).length}">🗑 ${lang==="ar"?"حذف":"Delete"}</button>`}</div>${(u.role==="teacher"||u.role==="student")?`<div class="hidden" data-reset-pw-panel="${esc(u.id)}" style="margin-top:10px"><div class="row" style="flex-wrap:wrap;gap:8px"><input type="text" dir="ltr" autocomplete="off" minlength="8" data-reset-pw-input placeholder="${lang==="ar"?"الرقم السري الجديد (8 خانات على الأقل)":"New password (at least 8 characters)"}" style="flex:1;min-width:180px;min-height:40px"><button type="button" class="btn small outline" data-reset-pw-gen>${t().genPass}</button><button type="button" class="btn small gold" data-reset-pw-save="${esc(u.id)}" data-username="${esc(u.username)}" data-full-name="${esc(u.full_name||"")}" data-role="${esc(u.role||"")}" data-phone="${esc(u.phone||u.whatsapp||"")}">${lang==="ar"?"حفظ الرقم الجديد":"Save new password"}</button></div><p class="muted" data-reset-pw-note style="margin:6px 0 0"></p></div>`:""}</div>`).join("")}</div>
  </div><div class="hidden" data-admin-sec="free"><h3 style="margin-top:26px"><span id="freeCount">${L("طلاب الحصص المجانية","Free class students")} (${trials.filter(r=>(!r.status||r.status==="new")&&String(r.message||"").includes("متابعة مجانية")).length})</span></h3>
  <p class="muted" id="freeNote">${L("هؤلاء سجّلوا في المتابعة المجانية لفترة محدودة.","These signed up for the limited-time free follow-up.")}</p>
  ${trials.filter(r=>(!r.status||r.status==="new")&&String(r.message||"").includes("متابعة مجانية")).length
    ?`<div class="grid3">${trials.filter(r=>(!r.status||r.status==="new")&&String(r.message||"").includes("متابعة مجانية")).map(r=>`<div class="card"><strong>${esc(r.name)}</strong>
      <p class="muted">${[localDay(r.created_at)].filter(Boolean).map(esc).join(" · ")}</p>
      ${r.whatsapp?`<p dir="ltr">${esc(r.whatsapp)}</p>`:""}${r.email?`<p dir="ltr">${esc(r.email)}</p>`:""}
      <div class="row">
        ${r.whatsapp?`<a class="send-ic" target="_blank" rel="noopener" aria-label="${L("واتساب","WhatsApp")}" href="https://wa.me/${String(r.whatsapp).replace(/[^0-9]/g,"")}">${sendIc("wa",L("واتساب","WhatsApp"))}</a>`:""}
        <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-trial="${esc(r.id)}" data-trial-name="${esc(r.name)}">🗑 ${L("حذف","Delete")}</button>
      </div></div>`).join("")}</div>`
    :`<p class="muted">${L("لا توجد طلبات متابعة مجانية بعد.","No free follow-up requests yet.")}</p>`}
  </div><div class="hidden" data-admin-sec="schedule"><div id="schedAdmin"></div></div><div class="hidden" data-admin-sec="trials"><h3 style="margin-top:26px"><span id="trialsCount">${t().newStudents} (${trials.filter(r=>(!r.status||r.status==="new")&&!String(r.message||"").includes("متابعة مجانية")).length})</span></h3>
  <p class="muted" id="trialsNote"></p>
  ${(()=>{ const rows=trials.filter(r=>r.trial_at); if(!rows.length) return "";
    return `<div class="card" style="margin:10px 0"><strong>${lang==="ar"?"ردود مواعيد الحصص التجريبية":"Trial appointment replies"}</strong>
      <p class="muted" style="margin:6px 0 0">${lang==="ar"?"سجّل رد الطالب من واتساب بضغطة واحدة، أو يصل الرد تلقائيًا إذا ردّ من صفحته.":"Record the student's WhatsApp reply with one tap, or it arrives by itself when they reply from their page."}</p>
      ${rows.map(r=>`<div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;border-top:1px solid #EADFC8;padding-top:8px">
        <span><strong>${esc(r.name)}</strong><br><span class="muted">${esc(fmtDT(r.trial_at))}</span></span>
        <span class="row" style="gap:8px;align-items:center;flex-wrap:wrap">${trialStatusControl(r)}
        ${r.whatsapp?`<a class="btn small outline" target="_blank" rel="noopener" href="https://wa.me/${String(r.whatsapp).replace(/[^0-9]/g,"")}?text=${encMsg(trialConfirmMsg(r,r.trial_at,r.trial_tz))}">${lang==="ar"?"إرسال الموعد":"Send time"}</a>`:""}</span>
      </div>`).join("")}</div>`; })()}
  ${trials.filter(r=>(!r.status||r.status==="new")&&!String(r.message||"").includes("متابعة مجانية")).length?`<div class="grid3">${trials.filter(r=>(!r.status||r.status==="new")&&!String(r.message||"").includes("متابعة مجانية")).map(r=>`<div class="card"><div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><strong>${esc(r.name)}</strong>${trialStatusChip(r)}</div>
    ${r.trial_at?`<p style="margin:4px 0">📅 ${lang==="ar"?"موعد الحصة التجريبية":"Trial class time"}: <strong>${esc(fmtDT(r.trial_at))}</strong></p>`:""}
    <p class="muted">${[r.age,r.country,r.course,localDay(r.created_at)].filter(Boolean).map(esc).join(" · ")}</p>
    ${r.email?`<p dir="ltr">${esc(r.email)}</p>`:""}${r.whatsapp?`<p dir="ltr">${esc(r.whatsapp)}</p>`:""}
    ${(()=>{const mt=trialMeta(r);const nm=v=>v==="ar"?(lang==="ar"?"عربي":"Arabic"):(lang==="ar"?"إنجليزي":"English");return `<p>🌐 ${lang==="ar"?"لغة الموقع":"Site language"}: ${nm(mt.siteLang)}${mt.contactMethod?`<br>📹 ${lang==="ar"?"وسيلة التواصل التي اختارها الطالب":"Student's chosen contact method"}: <strong>${methodName(mt.contactMethod)}</strong>`:""}</p>`;})()}
    ${(()=>{const nt=trialMeta(r).notes;return nt?`<p>📝 ${lang==="ar"?"ملاحظات":"Notes"}: ${esc(nt)}</p>`:"";})()}
    ${trialMsgHtml(r.message)}
    <div class="row">
      ${r.whatsapp?`<a class="send-ic" aria-label="${lang==="ar"?"واتساب: تأكيد الحجز":"WhatsApp: booking confirmation"}" target="_blank" rel="noopener" href="https://wa.me/${String(r.whatsapp).replace(/[^0-9]/g,"")}?text=${encMsg(bookingConfirmMsg(r).text)}">${sendIc("wa",lang==="ar"?"تأكيد":"Confirm")}</a>`:""}
      ${(()=>{const m=String(r.message||"").match(/Parent WhatsApp:\s*(\+[0-9]+)/);return m?`<a class="btn small outline" target="_blank" rel="noopener" href="https://wa.me/${m[1].replace(/[^0-9]/g,"")}?text=${encMsg(bookingConfirmMsg(r).text)}">${lang==="ar"?"واتساب ولي الأمر":"Parent WhatsApp"} ${esc(m[1])}</a>`:"";})()}
      ${r.email?`<a class="send-ic" aria-label="${lang==="ar"?"البريد: تأكيد الحجز":"Email: booking confirmation"}" href="mailto:${esc(r.email)}?subject=${encodeURIComponent(bookingConfirmMsg(r).subject)}&body=${encMsg(bookingConfirmMsg(r).text)}">${sendIc("mail",lang==="ar"?"تأكيد":"Confirm")}</a>`:""}
      <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-trial="${esc(r.id)}" data-trial-name="${esc(r.name)}">🗑 ${lang==="ar"?"حذف":"Delete"}</button>
    </div>
    <form class="form assign-form" data-trial='${esc(JSON.stringify({id:r.id,name:r.name,age:r.age,country:r.country,course:r.course,email:r.email||"",whatsapp:r.whatsapp||"",timezone:trialMeta(r).timezone,site_language:trialMeta(r).siteLang,study_language:trialMeta(r).studyLang,message:r.message||"",contact_method:trialMeta(r).contactMethod||""}))}' style="margin-top:10px">
      <label><span>${t().chooseTeacher}</span><select name="teacher_id" required><option value="">—</option>${opts("teacher")}</select></label>
      <label><span>${t().chooseTime} ${lang==="ar"?"،":","} ${esc(myTag())}</span><input name="starts_at" type="datetime-local"></label>
      <label><span>${lang==="ar"?"وسيلة التواصل (اختيار الطالب)":"Contact method (student's choice)"}</span><select name="contact_method" required><option value="meet" ${trialMeta(r).contactMethod==="zoom"?"":"selected"}>Google Meet</option><option value="zoom" ${trialMeta(r).contactMethod==="zoom"?"selected":""}>Zoom</option></select></label>
      <div class="wide"><button class="btn gold small">${t().assignSend}</button></div>
      <div class="wide assign-result"></div>
    </form></div>`).join("")}</div>`:`<p class="muted">${t().noData}</p>`}
  </div><div class="hidden" data-admin-sec="subs"><h3 style="margin-top:26px"><span id="subsCount">${lang==="ar"?"بانتظار القبول":"Waiting for acceptance"} (${(an.subs||[]).filter(r=>!acceptedStudent(r,students)).length})</span></h3>
  <p class="muted">${lang==="ar"?"يظهر هنا تلقائيًا كل طالب يرسل نموذج الاشتراك. اضغط «قبول الطالب» بعد وصول التحويل، أو احذف من لم يدفع.":"Every student who sends the subscription form appears here. Press “Accept student” once the transfer arrives, or delete those who did not pay."}</p>
  <p class="muted" id="subsNote"></p>
  ${(an.subs||[]).some(r=>!acceptedStudent(r,students))?`<div class="grid3">${(an.subs||[]).filter(r=>!acceptedStudent(r,students)).map(r=>`<div class="card"><strong>${esc(r.name)}</strong>${acceptHtml(r,users,students,savedPw)}
    <p><span class="sub-state${r.paid_at?" paid":""}">${r.paid_at?(lang==="ar"?"✅ تم الدفع":"✅ Paid"):(lang==="ar"?"⏳ لم يُؤكَّد الدفع":"⏳ Payment not confirmed")}</span></p>
    <p class="muted">${esc(String(r.plan||"").replace(/ \| receipt:[^ ]+/,""))} · ${esc(r.course||"")} · ${esc(r.country||"")} · ${esc(localDay(r.created_at))}</p>
    ${r.email?`<p dir="ltr">${esc(r.email)}</p>`:""}${r.whatsapp?`<p dir="ltr">${esc(r.whatsapp)}</p>`:""}
    <div class="row">${r.whatsapp?`<a class="send-ic" aria-label="${lang==="ar"?"واتساب":"WhatsApp"}" target="_blank" rel="noopener" href="https://wa.me/${String(r.whatsapp).replace(/[^0-9]/g,"")}">${sendIc("wa","")}</a>`:""}${r.email?`<a class="send-ic" aria-label="${lang==="ar"?"البريد":"Email"}" href="mailto:${esc(r.email)}">${sendIc("mail","")}</a>`:""}<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-sub="${esc(r.id)}" data-sub-name="${esc(r.name)}">🗑 ${lang==="ar"?"حذف":"Delete"}</button><button type="button" class="btn small outline" data-sub-paid="${esc(r.id)}">${r.paid_at?(lang==="ar"?"إلغاء تأكيد الدفع":"Undo payment"):(lang==="ar"?"تأكيد الدفع":"Confirm payment")}</button>${receiptButtons(r)}</div>
  </div>`).join("")}</div>`:`<p class="muted">${t().noData}</p>`}
  </div><div class="hidden" data-admin-sec="teacherstudents"><h3 style="margin-top:26px">${lang==="ar"?"طلاب المعلمين":"Teachers' students"} (${finTeachers.length})</h3>
  ${teacherStudentsTableHtml(users,students)}
  </div><div class="hidden" data-admin-sec="books"><h3 style="margin-top:26px">${lang==="ar"?"📚 المواد التعليمية":"📚 Educational Materials"}</h3>
  <p class="muted">${lang==="ar"?"هذه المواد المضافة فعلًا، وكل مادة تضيفها هنا تظهر تلقائيًا لجميع المعلمين في «المواد التعليمية» دون أي خطوة منهم.":"These are the materials actually added; anything you add here appears automatically for every teacher under “Educational Materials”."}</p>
  <h3 style="margin-top:20px">${lang==="ar"?"المواد التعليمية المضافة":"Added educational materials"} (<span id="aBooksCount">…</span>)</h3>
  <div id="adminBooksList"><p class="muted">…</p></div>
  <div class="card" style="margin-top:26px"><h3>${lang==="ar"?"➕ إضافة مواد تعليمية":"➕ Add Educational Materials"}</h3>
  <form id="adminBookForm" class="form">
    <label><span>${t().title}</span><input name="title" required></label>
    <label><span>${t().materialKind}</span><select name="kind" id="aBookKind"><option value="pdf">${t().matBook}</option><option value="link">${t().matLink}</option><option value="image">${t().matImage}</option><option value="video">${t().matVideoFile}</option></select></label>
    <label class="wide" id="aBookFileWrap"><span>${t().matFile}</span><input name="file" type="file" accept="application/pdf,image/*,video/*"><span class="muted">${t().materialFileHint}</span></label>
    <label class="wide hidden" id="aBookUrlWrap"><span>${lang==="ar"?"رابط المادة":"Material link"}</span><input name="url" dir="ltr" placeholder="https://…"></label>
    <div class="wide row"><button class="btn gold small">${lang==="ar"?"إضافة المادة":"Add material"}</button><span class="error" id="aBookError"></span><span class="muted" id="aBookNote"></span></div>
  </form></div></div>`;
}
function wireAdmin(users=[]){
  /* v89: admin books — lesson_materials rows with student_id NULL,
     shown to every teacher as his own materials. Requires
     admin-books-v89.sql (nullable student_id + RLS/storage policies);
     without it, upload/list fail with a clear message, nothing breaks. */
  const aBookAr=lang==="ar";
  async function loadAdminBooks(){
    const list=document.getElementById("adminBooksList"); if(!list) return;
    let books=[];
    try{
      if(DEMO) books=(demoDb().materials||[]).filter(m=>!m.student_id);
      else { const {data,error}=await sb.from("lesson_materials").select("*").is("student_id",null).order("created_at",{ascending:false});
        if(error) throw error; books=data||[]; }
    }catch(err){ list.innerHTML=`<p class="error">${aBookAr?"تعذّر تحميل قائمة المواد التعليمية — شغّل أولًا ملف admin-books-v89.sql في Supabase: ":"Could not load educational materials — run admin-books-v89.sql in Supabase first: "}${esc(err.message||err)}</p>`; return; }
    const cnt=document.getElementById("aBooksCount"); if(cnt) cnt.textContent=books.length;
    const kindLabel={pdf:t().matBook,link:t().matLink,image:t().matImage,video:t().matVideoFile,text:t().matText};
    list.innerHTML=books.length?books.map(m=>`<div class="card" style="margin-bottom:10px">
      <h3>${esc(m.title)} <span class="chip">${esc(kindLabel[m.kind]||m.kind)}</span></h3>
      <p class="muted">${esc(localDay(m.created_at))}</p>
      <div class="row" style="flex-wrap:wrap;gap:6px">
      ${m.url?`<a class="btn small gold" href="${esc(m.url)}" target="_blank" rel="noopener">${t().openMaterial}</a>`:""}
      ${m.file_path?`<button type="button" class="btn small gold" data-open-admin-book="${esc(m.id)}">${t().openMaterial}</button>`:""}
      <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-admin-book="${esc(m.id)}">🗑 ${t().deleteBtn}</button>
      </div><div id="aBookView-${esc(m.id)}" style="margin-top:10px"></div></div>`).join("")
      :`<p class="muted">${aBookAr?"لا مواد تعليمية مضافة بعد.":"No educational materials added yet."}</p>`;
    list.querySelectorAll("[data-open-admin-book]").forEach(b=>b.onclick=async()=>{
      const m=books.find(x=>x.id===b.dataset.openAdminBook); if(!m||!m.file_path) return;
      const {data,error}=await sb.storage.from("materials").createSignedUrl(m.file_path,3600);
      if(error){ alert(error.message); return; }
      document.getElementById("aBookView-"+m.id).innerHTML=m.kind==="image"
        ?`<img src="${data.signedUrl}" alt="${esc(m.title)}" style="max-width:100%;border-radius:12px">`
        :m.kind==="video"
        ?`<video controls src="${data.signedUrl}" style="width:100%;border-radius:12px"></video>`
        :`<iframe src="${data.signedUrl}" title="${esc(m.title)}" style="width:100%;height:70vh;border:0;border-radius:12px"></iframe>
          <p><a href="${data.signedUrl}" target="_blank" rel="noopener">${t().openMaterial} PDF</a></p>`; });
    list.querySelectorAll("[data-delete-admin-book]").forEach(b=>b.onclick=async()=>{
      if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=aBookAr?"⚠ اضغط مرة أخرى للحذف النهائي":"⚠ Click again to delete";
        setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent="🗑 "+t().deleteBtn; } },5000); return; }
      delete b.dataset.armed; b.disabled=true; b.textContent=aBookAr?"جارٍ الحذف…":"Deleting…";
      try{
        const m=books.find(x=>x.id===b.dataset.deleteAdminBook); if(!m) return;
        if(DEMO){ const d=demoDb(); d.materials=(d.materials||[]).filter(x=>x.id!==m.id); demoSave(d); }
        else{
          if(m.file_path){ const {error:rmErr}=await sb.storage.from("materials").remove([m.file_path]); if(rmErr) throw rmErr; }
          try{ const mm=(await sb.from("lesson_materials").select("*").eq("id",m.id)).data||[]; if(mm.length) await trashAdd("book",mm[0].title||"","lesson_materials",mm); }catch(_){}
          const {data:del,error}=await sb.from("lesson_materials").delete().eq("id",m.id).is("student_id",null).select();
          if(error) throw error;
          if(!del||!del.length) throw new Error(aBookAr?"لم يتم الحذف: لا صلاحية أو المادة غير موجودة":"Not deleted: no permission or material not found"); }
        loadAdminBooks();
      }catch(err){ b.disabled=false; b.textContent="🗑 "+t().deleteBtn; alert(err.message||err); } });
  }
  const aBookKind=document.getElementById("aBookKind");
  if(aBookKind){ const sync=()=>{ const isLink=aBookKind.value==="link";
      document.getElementById("aBookUrlWrap").classList.toggle("hidden",!isLink);
      document.getElementById("aBookFileWrap").classList.toggle("hidden",isLink); };
    aBookKind.onchange=sync; sync(); }
  const aBookForm=document.getElementById("adminBookForm");
  if(aBookForm) aBookForm.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(aBookForm);
    const kind=f.get("kind"), file=f.get("file"), url=String(f.get("url")||"").trim();
    const errBox=document.getElementById("aBookError"), note=document.getElementById("aBookNote");
    errBox.textContent=""; note.textContent="";
    try{
      let filePath=null;
      if(kind==="link"){ if(!/^https?:\/\//i.test(url)) throw new Error(aBookAr?"الصق رابط مادة صحيح يبدأ بـ https://":"Paste a valid material link starting with https://"); }
      else{
        if(!file||!file.size) throw new Error(aBookAr?"اختر ملف المادة أولًا":"Choose the material file first");
        if(file.size>20*1024*1024) throw new Error(t().fileTooBig);
        const okType=kind==="pdf"?file.type==="application/pdf":kind==="image"?file.type.startsWith("image/"):file.type.startsWith("video/");
        if(!okType) throw new Error(aBookAr?"نوع الملف لا يناسب نوع المادة المختار":"File type does not match the chosen type");
        if(DEMO) throw new Error("Demo mode: file upload needs the live site.");
        filePath=`admin-books/${Date.now()}-${file.name.replace(/[^A-Za-z0-9._-]/g,"_")}`;
        const {error:upErr}=await sb.storage.from("materials").upload(filePath,file);
        if(upErr) throw upErr;
      }
      try{ await addRow("lesson_materials",{student_id:null,title:f.get("title"),kind,
        body:null,url:kind==="link"?url:null,file_path:filePath}); }
      catch(err){ if(filePath&&!DEMO) await sb.storage.from("materials").remove([filePath]).catch(()=>{});
        throw new Error((aBookAr?"لم تُحفظ المادة — شغّل أولًا ملف admin-books-v89.sql في Supabase. السبب: ":"Material was not saved — run admin-books-v89.sql in Supabase first. Reason: ")+(err.message||err)); }
      aBookForm.reset(); if(aBookKind){ aBookKind.value="pdf"; aBookKind.onchange(); }
      note.textContent=aBookAr?"تمت إضافة المادة ✅ وظهرت لجميع المعلمين":"Material added ✅ and now shows for every teacher";
      loadAdminBooks();
    }catch(err){ errBox.textContent=err.message||err; } };
  loadAdminBooks();
  /* v85: «نسخ بيانات» beside every teacher/student — formatted text
     ready to send, including the saved password itself (Abu Aisha:
     «انسخ الرقم السري برده ويظهر»). Accounts created before v85 may
     have no saved password; the text says so plainly. */
  document.querySelectorAll("[data-copy-teacher]").forEach(b=>b.onclick=async()=>{
    const ar=lang==="ar"; let d={}; try{d=JSON.parse(decodeURIComponent(b.dataset.copyTeacher||"{}"));}catch(_){}
    const pw=d.password||(ar?"غير محفوظ — أنشئ الحساب من جديد أو غيّره":"Not saved — recreate the account or change it");
    const nameLabel=d.role==="student"?(ar?"اسم الطالب":"Student name"):(ar?"اسم المعلم":"Teacher name");
    const text=(ar?"أكاديمية رتل القرآن":"Rattil Quran Academy")+"\n\n"+msgBlock(ar?"بيانات الحساب":"Account data",[
      [nameLabel,d.name||""],[ar?"اسم المستخدم":"Username",d.username||""],[ar?"الرقم السري":"Password",pw],
      [ar?"البريد الإلكتروني":"Email",d.email||(ar?"غير مسجل":"Not registered")],
      [ar?"واتساب":"WhatsApp",d.phone||(ar?"غير مسجل":"Not registered")],
      [ar?"رابط الأكاديمية":"Academy link","https://rattilquranacademy.pages.dev/"]]);
    try{ await navigator.clipboard.writeText(text); }
    catch(_){ const ta=document.createElement("textarea"); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(__){} ta.remove(); }
    const old=b.textContent; b.textContent=ar?"تم النسخ ✓":"Copied ✓"; setTimeout(()=>{if(b.isConnected)b.textContent=old;},2000); });
  /* v88 (Abu Aisha, 2026-12-28): accounts created before v85 show
     «الرقم السري: غير محفوظ» («مش بيظهر برده»). «🔑 تغيير الرقم
     السري» in each teacher/student card sets a NEW login password via
     the admin-create-user edge function (action:"reset_password",
     added in v88 — the function must be redeployed for this to work)
     and only after the auth change is confirmed is the new password
     saved to account_records so it shows and copies immediately.
     No false success: an unconfirmed change saves nothing. */
  document.querySelectorAll("[data-reset-pw-toggle]").forEach(b=>b.onclick=()=>{
    const panel=document.querySelector(`[data-reset-pw-panel="${b.dataset.resetPwToggle}"]`);
    if(!panel) return; panel.classList.toggle("hidden");
    if(!panel.classList.contains("hidden")){ const inp=panel.querySelector("[data-reset-pw-input]"); if(inp) inp.focus(); } });
  document.querySelectorAll("[data-reset-pw-gen]").forEach(b=>b.onclick=()=>{
    const panel=b.closest("[data-reset-pw-panel]"); const inp=panel&&panel.querySelector("[data-reset-pw-input]"); if(!inp) return;
    const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    const buf=new Uint32Array(12); (window.crypto||{}).getRandomValues?crypto.getRandomValues(buf):buf.forEach((_,i)=>buf[i]=Math.floor(Math.random()*1e9));
    inp.value=Array.from(buf,n=>chars[n%chars.length]).join(""); inp.focus(); });
  document.querySelectorAll("[data-reset-pw-save]").forEach(b=>b.onclick=async()=>{
    const ar=lang==="ar"; const panel=b.closest("[data-reset-pw-panel]");
    const inp=panel&&panel.querySelector("[data-reset-pw-input]");
    const note=panel&&panel.querySelector("[data-reset-pw-note]");
    const say=m=>{ if(note) note.textContent=m; };
    const password=inp?inp.value:"";
    if(password.length<8){ say(ar?"يجب أن يتكون الرقم السري من 8 خانات على الأقل":"Password must be at least 8 characters"); return; }
    if(password!==password.trim()){ say(ar?"يجب ألا يبدأ الرقم السري أو ينتهي بمسافة":"Password must not start or end with a space"); return; }
    const userId=b.dataset.resetPwSave, username=b.dataset.username||"";
    b.disabled=true; const oldLabel=b.textContent; b.textContent=ar?"جارٍ الحفظ…":"Saving…"; say("");
    try{
      let recordSaved=false;
      if(DEMO){ const d=demoDb(); const u=(d.users||[]).find(x=>String(x.id)===String(userId));
        if(!u) throw new Error(ar?"الحساب غير موجود":"Account not found");
        u.password=password;
        d.records=d.records||[]; const rec=d.records.find(r=>String(r.username||"").toLowerCase()===username.toLowerCase());
        if(rec) rec.password=password; else d.records.unshift({id:"r"+Date.now(),full_name:b.dataset.fullName||"",username,password,phone:b.dataset.phone||null,role:b.dataset.role||""});
        demoSave(d); recordSaved=true; }
      else{
        const {data,error}=await invokeAdminFn({action:"reset_password",user_id:userId,username,password});
        if(error){ let msg=error.message; try{ const j=await error.context.json(); if(j?.error) msg=j.error; }catch(_){}
          if(/invalid role|invalid username|full name/i.test(String(msg))) throw new Error(ar?"لم تُحدَّث دالة تغيير الرقم السري على الخادم بعد — لم يتغير الرقم":"The password-reset function is not updated on the server yet — nothing was changed");
          throw new Error(msg); }
        if(data?.error) throw new Error(data.error);
        if(!data?.ok||data?.reset!==true) throw new Error(ar?"لم يتأكد تغيير الرقم السري — لم يُحفظ شيء، حاول مرة أخرى":"Password change was not confirmed — nothing was saved, try again");
        recordSaved=data.record_saved===true;
        if(!recordSaved){
          /* Auth password already changed; persist it in the admin
             record so it shows/copies. Update the newest record for
             this username, or insert one if none exists (pre-v85). */
          const {data:existing}=await sb.from("account_records").select("id").eq("username",username).order("created_at",{ascending:false}).limit(1).maybeSingle();
          const row={full_name:b.dataset.fullName||"",username,password,phone:b.dataset.phone||null,role:b.dataset.role||""};
          const res=existing&&existing.id
            ? await sb.from("account_records").update(row).eq("id",existing.id).select("id")
            : await sb.from("account_records").insert(row).select("id");
          if(res.error||!res.data||!res.data.length)
            throw new Error(ar?"تغيّر الرقم السري في حساب الدخول، لكن تعذّر حفظه في بيانات التسجيل — انسخه من الخانة الآن قبل إغلاق الصفحة":"The login password was changed, but saving it to the records failed — copy it from the field now");
          recordSaved=true;
        }
      }
      /* Reflect immediately: shown password + copy-button payload. */
      const card=b.closest(".account-card");
      if(card){ const disp=card.querySelector("[data-pw-display]");
        if(disp){ disp.textContent=password; disp.className=""; disp.setAttribute("dir","ltr"); disp.style.fontWeight="700"; }
        const copyBtn=card.querySelector("[data-copy-teacher]");
        if(copyBtn){ try{ const d=JSON.parse(decodeURIComponent(copyBtn.dataset.copyTeacher||"{}")); d.password=password;
          copyBtn.dataset.copyTeacher=encodeURIComponent(JSON.stringify(d)); }catch(_){} } }
      say(ar?`✅ اتغيّر الرقم السري لـ${b.dataset.fullName||username} وتم حفظه — زر «نسخ» سينسخه الآن`:`✅ Password changed and saved for ${b.dataset.fullName||username} — the Copy button copies it now`);
      if(inp) inp.value=password;
    }catch(err){ say((ar?"تعذّر تغيير الرقم السري: ":"Could not change password: ")+err.message); }
    finally{ b.disabled=false; b.textContent=oldLabel; }
  });
  /* v66: two-click delete in every admin list that lacked one —
     teacher applications, subscription requests, account records and
     finance rows (trial/new students, not-subscribed, accounts and
     student cards already had theirs). Deletes only the intended row,
     updates the counter/list at once, never signs the admin out. */
  const wireDelete=(sel,opt)=>document.querySelectorAll(sel).forEach(b=>b.onclick=async e=>{
    e.preventDefault(); e.stopPropagation(); const ar=lang==="ar";
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=ar?"⚠ اضغط مرة أخرى للحذف النهائي":"⚠ Click again to delete permanently";
      setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent="🗑 "+(ar?"حذف":"Delete"); } },5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=ar?"جارٍ الحذف…":"Deleting…";
    const note=opt.note?document.getElementById(opt.note):null;
    try{
      if(opt.before) await opt.before(b);
      if(!DEMO){ let sq=sb.from(opt.table).select("*");
        sq=opt.byUsername&&!opt.id(b)?sq.eq("username",b.dataset.recordUsername):sq.eq("id",opt.id(b));
        const {data:snap,error:snapErr}=await sq;
        if(snapErr) throw new Error((lang==="ar"?"تعذّر حفظ نسخة قبل الحذف: ":"Could not save a copy before deleting: ")+(snapErr.message||snapErr));
        if(snap&&snap.length) await trashAdd(opt.trashKind||opt.table,opt.name?String(opt.name(b)||""):"",opt.table,snap); }
      if(DEMO){ const d=demoDb(); const before=(d[opt.demo]||[]).length;
        d[opt.demo]=(d[opt.demo]||[]).filter(x=>String(x.id)!==String(opt.id(b))&&x.username!==opt.id(b));
        if(d[opt.demo].length===before) throw new Error(ar?"لم يتم الحذف: السجل غير موجود":"Not deleted: record not found");
        demoSave(d); }
      else{
        let q=sb.from(opt.table).delete();
        q=opt.byUsername&&!opt.id(b)?q.eq("username",b.dataset.recordUsername):q.eq("id",opt.id(b));
        const {data:del,error}=await q.select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(ar?"لم يتم الحذف: لا صلاحية أو السجل غير موجود":"Not deleted: no permission or record not found");
        const {data:sess}=await sb.auth.getSession();
        if(!sess.session){ const r=await ensureSession(0); if(!r) throw new Error(ar?"تم الحذف، لكن الجلسة انتهت — سجّل الدخول مرة أخرى":"Deleted, but the session expired — please sign in again"); }
      }
      const row=b.closest(opt.row||".card")||b.parentElement; if(row) row.remove();
      const cnt=opt.count?document.getElementById(opt.count):null;
      if(cnt) cnt.textContent=cnt.textContent.replace(/\(\d+\)/,m=>"("+Math.max(0,parseInt(m.slice(1),10)-1)+")");
      if(opt.after) opt.after();
      if(note) note.textContent=(ar?opt.okAr:opt.okEn)+" "+opt.name(b);
      else if(opt.alert) alert((ar?opt.okAr:opt.okEn)+" "+opt.name(b));
    }catch(err){ b.disabled=false; b.textContent="🗑 "+(ar?"حذف":"Delete");
      if(note) note.textContent=(ar?"تعذّر الحذف: ":"Could not delete: ")+err.message; else alert(err.message); }
  });
  document.querySelectorAll("[data-sub-paid]").forEach(b=>b.onclick=async()=>{
    const r=(ADMIN_SUBS||[]).find(x=>String(x.id)===b.dataset.subPaid); if(!r) return; const paid_at=r.paid_at?null:new Date().toISOString(); b.disabled=true;
    try{ if(DEMO){ const d=demoDb(); const x=(d.subs||[]).find(x=>String(x.id)===b.dataset.subPaid); if(x) x.paid_at=paid_at; demoSave(d); }
      else{ const {data,error}=await sb.from("subscription_requests").update({paid_at}).eq("id",r.id).select(); if(error) throw error; if(!data||!data.length) throw new Error(lang==="ar"?"لم يُحفظ التغيير":"Not saved"); }
      r.paid_at=paid_at; const card=b.closest(".card"), st=card.querySelector(".sub-state"), ar=lang==="ar";
      st.classList.toggle("paid",!!paid_at); st.textContent=paid_at?(ar?"✅ تم الدفع":"✅ Paid"):(ar?"⏳ لم يُؤكَّد الدفع":"⏳ Payment not confirmed");
      b.textContent=paid_at?(ar?"إلغاء تأكيد الدفع":"Undo payment"):(ar?"تأكيد الدفع":"Confirm payment");
    }catch(err){ alert(err.message); } b.disabled=false; });
  wireAccept(users);
  /* a login needs a password only the administration can set: open the account form already filled */
  document.querySelectorAll("[data-sub-account]").forEach(b=>b.onclick=()=>{
    const r=(ADMIN_SUBS||[]).find(x=>String(x.id)===b.dataset.subAccount), form=$("#createForm"); if(!r||!form) return;
    document.querySelector('[data-admin-nav="create"]').click();
    const set=(n,v)=>{ const e=form.elements[n]; if(e&&v){ e.value=v; e.dispatchEvent(new Event("change",{bubbles:true})); } };
    set("role","student"); set("full_name",r.name); set("email",r.email); set("phone",r.whatsapp); set("country",r.country); set("course",r.course); set("contact_method",r.contact_method); set("status","active");
    form.scrollIntoView({behavior:"smooth",block:"start"}); });
  document.querySelectorAll("[data-receipt-del]").forEach(b=>b.onclick=async()=>{
    const ar=lang==="ar", idle="🗑 "+(ar?"حذف الملف":"Delete file");
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=ar?"⚠ اضغط مرة أخرى للحذف النهائي":"⚠ Click again to delete permanently";
      setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent=idle; } },5000); return; }
    const r=(ADMIN_SUBS||[]).find(x=>String(x.id)===b.dataset.receiptDel), path=r&&receiptOf(r.plan); if(!path) return;
    delete b.dataset.armed; b.disabled=true; b.textContent=ar?"جارٍ الحذف…":"Deleting…";
    try{
      await removeReceiptFile(path);
      const plan=String(r.plan).replace(`receipt:${path}`,"receipt:deleted");
      if(DEMO){ const d=demoDb(); const x=(d.subs||[]).find(x=>String(x.id)===String(r.id)); if(x) x.plan=plan; demoSave(d); }
      else{ const {error}=await sb.from("subscription_requests").update({plan}).eq("id",r.id); if(error) throw error; }
      r.plan=plan; b.closest(".receipt-row").outerHTML=receiptButtons(r);
      const note=$("#subsNote"); if(note) note.textContent=(ar?"تم حذف ملف الإيصال ✅ ":"Receipt file deleted ✅ ")+r.name;
    }catch(err){ b.disabled=false; b.textContent=idle; alert((ar?"تعذّر الحذف: ":"Could not delete: ")+err.message); }
  });
  /* removing a subscriber also removes their receipt file, so nothing is left filling the storage */
  document.querySelectorAll("[data-delete-sub]").forEach(b=>b.dataset.receiptPath=receiptOf(((ADMIN_SUBS||[]).find(x=>String(x.id)===b.dataset.deleteSub)||{}).plan)||"");
  wireDelete("[data-delete-sub]",{table:"subscription_requests",demo:"subs",id:b=>b.dataset.deleteSub,name:b=>b.dataset.subName,note:"subsNote",count:"subsCount",okAr:"تم حذف طلب الاشتراك نهائيًا ✅",okEn:"Subscription request deleted permanently ✅",before:b=>b.dataset.receiptPath?removeReceiptFile(b.dataset.receiptPath).catch(()=>{}):null});
  wireDelete("[data-delete-record]",{table:"account_records",demo:"records",byUsername:true,id:b=>b.dataset.deleteRecord,name:b=>b.dataset.recordName,note:"recordsNote",count:"recordsCount",row:"[data-record-row]",okAr:"تم حذف سجل البيانات نهائيًا ✅ (الحساب نفسه لم يُحذف؛ حذفه من «قاعدة بيانات المعلمين والطلاب»)",okEn:"Record deleted permanently ✅ (the account itself was not deleted; delete it from Teachers & students database)"});
  document.querySelectorAll("[data-delete-trial]").forEach(b=>b.onclick=async()=>{
    const ar=lang==="ar";
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=ar?"⚠ اضغط مرة أخرى للحذف النهائي":"⚠ Click again to delete permanently";
      setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent="🗑 "+(ar?"حذف":"Delete"); } },5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=ar?"جارٍ الحذف…":"Deleting…";
    const note=document.getElementById("trialsNote");
    try{
      if(!DEMO){
        /* v210: the trash copy is a condition of deleting here too */
        const {data:tp,error:tpErr}=await sb.from("trial_requests").select("*").eq("id",b.dataset.deleteTrial);
        if(tpErr) throw tpErr;
        if(!tp||!tp.length) throw new Error(ar?"لم أجد الطلب لأحفظ نسخة قبل الحذف، لذلك لم يُحذف شيء.":"Could not read the request to save a copy, so nothing was deleted.");
        await trashAdd("trial",tp[0].name||"","trial_requests",tp);
      }
      if(DEMO){ const d=demoDb(); const before=(d.trials||[]).length;
        d.trials=(d.trials||[]).filter(x=>x.id!==b.dataset.deleteTrial);
        if(d.trials.length===before) throw new Error(ar?"لم يتم الحذف: الطلب غير موجود":"Not deleted: request not found");
        demoSave(d); }
      else{
        const {data,error}=await sb.rpc("delete_trial_request",{p_id:b.dataset.deleteTrial});
        if(error) throw error;
        if(data!==true) throw new Error(ar?"لم يتم الحذف: لا صلاحية أو الطلب غير موجود":"Not deleted: no permission or request not found");
      }
      /* v227: update the counter of the list the card lived in — the free list has its own.
         Read the section before removing the card, or the button is already detached. */
      const card=b.closest(".card"), secEl=b.closest("[data-admin-sec]");
      if(card) card.remove();
      const cnt=secEl?secEl.querySelector("span[id$='Count']"):null;
      if(cnt){ const n=parseInt((cnt.textContent.match(/\((\d+)\)/)||[])[1]||"0",10);
        cnt.textContent=cnt.textContent.replace(/\(\d+\)/,"("+Math.max(0,n-1)+")"); }
      if(note) note.textContent=(ar?"تم حذف طلب الحصة التجريبية نهائيًا ✅ ":"Trial request deleted permanently ✅ ")+b.dataset.trialName;
    }catch(err){ b.disabled=false; b.textContent="🗑 "+(ar?"حذف":"Delete");
      if(note) note.textContent=(ar?"تعذّر حذف الطلب: ":"Could not delete request: ")+err.message; else alert(err.message); }
  });
  /* v83 (Abu Aisha, 2026-12-28): «زر الحذف مش شغال جنب لما احب احذف
     معلم». The old handler was bound per-render, its only feedback was
     a note above the table (easy to miss on a phone), and if the edge
     function failed there was no fallback or verification. Now: one
     delegated handler (survives re-renders), a confirm step naming the
     teacher and any linked students/lessons that will be unlinked (not
     deleted), edge-function delete with a direct-cleanup fallback,
     verification that the profile is really gone before the row is
     removed, and a visible success/error alert. Admin stays protected
     (no button rendered, and the edge function refuses admins too). */
  if(!window.__deleteAccountWired){ window.__deleteAccountWired=1;
  document.addEventListener("click",async e=>{
    const b=e.target.closest&&e.target.closest("[data-delete-account]"); if(!b||b.disabled) return;
    e.preventDefault(); e.stopPropagation();
    const ar=lang==="ar", name=b.dataset.fullName||b.dataset.username||"";
    const linkedS=Number(b.dataset.linkedStudents||0), linkedL=Number(b.dataset.linkedLessons||0);
    if(!b.dataset.armed){ b.dataset.armed="1";
      b.textContent=ar?`⚠ اضغط مرة أخرى لحذف ${name} نهائيًا`:`⚠ Click again to permanently delete ${name}`;
      const note0=document.getElementById("accountsNote");
      if(note0&&(linkedS||linkedL)) note0.textContent=ar
        ?`تنبيه: ${name} مرتبط بـ ${linkedS} طالب و${linkedL} حصة — عند الحذف سيُفك ارتباطهم بالمعلم (ولن يُحذفوا) ويمكنك إسنادهم لمعلم آخر.`
        :`Note: ${name} is linked to ${linkedS} student(s) and ${linkedL} lesson(s) — they will be unlinked (not deleted) and can be reassigned.`;
      setTimeout(()=>{ if(b.isConnected&&b.dataset.armed){ delete b.dataset.armed; b.textContent="🗑 "+(ar?"حذف":"Delete"); } },8000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=ar?"جارٍ الحذف…":"Deleting…";
    const note=document.getElementById("accountsNote");
    const show=(msg)=>{ if(note){ note.textContent=msg; note.scrollIntoView({behavior:"smooth",block:"center"}); } alert(msg); };
    try{
      let partial=false;
      if(DEMO){ const d=demoDb(); const before=d.users.length;
        d.users=d.users.filter(u=>u.id!==b.dataset.deleteAccount);
        if(d.users.length===before) throw new Error(ar?"لم يتم الحذف: الحساب غير موجود":"Not deleted: account not found");
        d.students=(d.students||[]).map(x=>x.teacher_id===b.dataset.deleteAccount?{...x,teacher_id:null}:x);
        demoSave(d); }
      else{
        /* v200: keep a copy in المحذوفات before the account is removed,
           whichever route removes it */
        const _uid=b.dataset.deleteAccount, _un=b.dataset.username;
        try{ const pr=(await sb.from("profiles").select("*").eq("id",_uid)).data||[];
             if(pr.length) await trashAdd("account",(pr[0].full_name||pr[0].username||"")+" — "+(lang==="ar"?"حساب":"account"),"profiles",pr);
             if(_un){ const rec=(await sb.from("account_records").select("*").eq("username",_un)).data||[];
               if(rec.length) await trashAdd("account-record",_un,"account_records",rec); } }catch(_){}
        let edgeOk=false, edgeErr=null;
        try{
          const invoke=invokeAdminFn({action:"delete_user",user_id:b.dataset.deleteAccount,username:b.dataset.username});
          const timeout=new Promise((_,rej)=>setTimeout(()=>rej(new Error(ar?"انتهت مهلة دالة الحذف":"Delete function timed out")),25000));
          const {data,error}=await Promise.race([invoke,timeout]);
          if(error){ let msg=error.message; try{ const j=await error.context.clone().json(); if(j?.error) msg=j.error; }catch(_){} throw new Error(msg); }
          if(data?.error) throw new Error(data.error);
          if(!data?.ok||!data?.deleted) throw new Error(ar?"لم يتأكد حذف الحساب":"Account deletion was not confirmed");
          edgeOk=true;
        }catch(err){ edgeErr=err; }
        if(!edgeOk){
          /* Fallback: unlink dependents, remove the teacher's own rows,
             then the profile itself; verify it is gone. The auth login
             is only removed by the edge function, so say so plainly. */
          const uid=b.dataset.deleteAccount, un=b.dataset.username;
          const step=async(label,q)=>{ const {error}=await q; if(error&&!/does not exist|schema cache|PGRST205|42P01/i.test(String(error.message||error.code||""))) throw new Error(label+": "+error.message); };
          await step("students",sb.from("students").update({teacher_id:null}).eq("teacher_id",uid));
          await step("students",sb.from("students").update({parent_id:null}).eq("parent_id",uid));
          await step("lessons",sb.from("lessons").update({teacher_id:null}).eq("teacher_id",uid));
          if(un) await step("account_records",sb.from("account_records").delete().eq("username",un));
          await step("teacher_pay_settings",sb.from("teacher_pay_settings").delete().eq("teacher_id",uid));
          /* v96: student ratings are never deleted here — they stay
             for the administration even if a teacher account goes. */
          const {data:del,error:delErr}=await sb.from("profiles").delete().eq("id",uid).neq("role","admin").select();
          if(delErr) throw new Error((ar?"تعذّر حذف الحساب: ":"Could not delete account: ")+(edgeErr?edgeErr.message+" — ":"")+delErr.message);
          if(!del||!del.length) throw new Error(ar?"لم يتم الحذف: لا صلاحية أو الحساب غير موجود":"Not deleted: no permission or account not found");
          partial=true;
        }
        const {data:gone}=await sb.from("profiles").select("id").eq("id",b.dataset.deleteAccount).maybeSingle();
        if(gone) throw new Error(ar?"الحساب ما زال موجودًا بعد محاولة الحذف — حاول مرة أخرى أو أرسل صورة للشاشة":"Account still exists after the delete attempt — try again or send a screenshot");
        const {data:sess}=await sb.auth.getSession();
        if(!sess.session){ const r=await ensureSession(0); if(!r) throw new Error(ar?"تم حذف الحساب، لكن الجلسة انتهت — سجّل الدخول مرة أخرى":"Account deleted, but the session expired — please sign in again"); }
      }
      const row=b.closest(".account-card"); if(row) row.remove();
      recountAccounts();
      show(partial
        ?(ar?`تمت إزالة ${name} من القوائم ✅ لكن لم يتأكد حذف حساب الدخول نفسه — إذا ظهر مرة أخرى فأرسل صورة للشاشة`:`${name} was removed from the lists ✅ but the login account deletion was not confirmed`)
        :(ar?`تم حذف الحساب نهائيًا ✅ ${name}`:`Account deleted permanently ✅ ${name}`));
    }catch(err){ b.disabled=false; b.textContent="🗑 "+(ar?"حذف":"Delete");
      show((ar?"تعذّر حذف الحساب: ":"Could not delete account: ")+(err.message||err)); }
  }); }
  document.querySelectorAll("[data-break-lesson-admin]").forEach(b=>b.onclick=async()=>{ b.disabled=true;
    try{ if(window.__lessonWindow&&!window.__lessonWindow.closed) window.__lessonWindow.close(); }catch(_){}
    try{ await updateLesson(b.dataset.breakLessonAdmin,pausePatch()); renderPortal(); }
    catch(err){ alert("تعذّر بدء الاستراحة: "+err.message); b.disabled=false; } });
  document.querySelectorAll("[data-resume-lesson-admin]").forEach(b=>b.onclick=async()=>{ b.disabled=true;
    try{ await updateLesson(b.dataset.resumeLessonAdmin,resumePatch({paused_at:b.dataset.pausedAt,paused_seconds:b.dataset.paused})); renderPortal(); }
    catch(err){ alert("تعذّر استئناف الحصة: "+err.message); b.disabled=false; } });
  const roleSel=$("#roleSel");
  /* v79 (Abu Aisha, 2026-12-28): creating a teacher asks only for
     الاسم، الرقم السري، الإيميل، الواتس — no separate username field
     (derived automatically from the email) and no extra fields. The
     email/WhatsApp entered here are saved on the teacher's record so
     «إرسال البيانات للمعلم» works immediately without re-typing. */
  const sync=()=>{ const isTeacher=roleSel.value==="teacher", ar=lang==="ar";
    document.querySelectorAll(".student-only").forEach(el=>el.classList.toggle("hidden",roleSel.value!=="student"));
    const form=$("#createForm"); if(!form) return;
    const userLabel=$("#usernameLabel"), userInput=form.querySelector('[name="username"]');
    if(userLabel) userLabel.classList.toggle("hidden",isTeacher);
    if(userInput){ userInput.required=!isTeacher; if(isTeacher) userInput.value=""; }
    const nameLabel=$("#createNameLabel"), emailLabel=$("#createEmailLabel"), phoneLabel=$("#createPhoneLabel");
    if(nameLabel) nameLabel.textContent=isTeacher?(ar?"الاسم":"Name"):t().fullName;
    if(emailLabel) emailLabel.textContent=isTeacher?(ar?"البريد الإلكتروني":"Email"):(ar?"البريد الإلكتروني (لإرسال التأكيدات)":"Email (for confirmations)");
    if(phoneLabel) phoneLabel.textContent=isTeacher?(ar?"واتساب":"WhatsApp"):t().phone;
    const emailInput=form.querySelector('[name="email"]'), phoneInput=form.querySelector('[name="phone"]');
    if(emailInput) emailInput.required=isTeacher;
    if(phoneInput) phoneInput.required=isTeacher;
    buildCountryCodes(); };
  roleSel.onchange=sync; sync();
  $("#genPass").onclick=()=>{ const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    $("#passInput").value=Array.from({length:12},()=>chars[Math.floor(Math.random()*chars.length)]).join(""); };
  const sf=$("#settingsForm"); wirePlansEditor(sf);
  if(sf) sf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(sf);
    const rows=["whatsapp","email","brand_en","brand_ar","announcement","bank_details","plans","accept_subs","free_followup","show_trial","show_tutorials","lesson_minutes","social_facebook","social_instagram","social_youtube","social_tiktok","social_x"].map(k=>({key:k,value:k==="bank_details"&&String(f.get(k)||"").replace(/\r/g,"").trim()===(SITE_SETTINGS.bank_details?null:bankText())?"":String(f.get(k)||"").trim(),updated_at:new Date().toISOString()}));
    rows.forEach(r=>{ if(r.key==="accept_subs"||r.key==="free_followup"||r.key==="show_trial"||r.key==="show_tutorials") r.value=f.get(r.key)?"on":"off"; });
    if(!SITE_SETTINGS.__loaded){ $("#settingsNote").textContent=lang==="ar"?"لم تُحمَّل الإعدادات بعد — حدّث الصفحة ثم أعد المحاولة.":"Settings have not loaded yet — refresh the page and try again."; return; }
    const oldLen=lessonLen();
    const {error}=await sb.from("site_settings").upsert(rows,{onConflict:"key"});
    if(!error) $("#settingsNote").textContent=lang==="ar"?"تم الحفظ ✓ ظهر التغيير على الموقع الآن.":"Saved ✓ The change is live now.";
    else $("#settingsNote").textContent=error.message;
    if(!error){ const renamed=rows.some(r=>r.key.startsWith("brand_")&&r.value!==String(SITE_SETTINGS[r.key]||""));
      rows.forEach(r=>SITE_SETTINGS[r.key]=r.value); if(renamed||lessonLen()!==oldLen){ setTimeout(()=>location.reload(),900); return; } await loadSettings(); renderPlans();
      /* v209: switches take effect at once — no reload needed */
      try{ applyExtras(); }catch(_){} } };
  document.querySelectorAll("[data-cv]").forEach(b=>b.onclick=async()=>{
    const {data,error}=await sb.storage.from("teacher-cvs").createSignedUrl(b.dataset.cv,3600);
    if(error){ alert(error.message); return; } window.open(data.signedUrl,"_blank"); });
  document.querySelectorAll("[data-delete-notsub]").forEach(b=>b.onclick=async e=>{ e.preventDefault(); e.stopPropagation();
    const ar=lang==="ar";
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=ar?"⚠ اضغط مرة أخرى للحذف النهائي":"⚠ Click again to delete permanently";
      setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent="🗑 "+(ar?"حذف":"Delete"); } },5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=ar?"جارٍ الحذف…":"Deleting…";
    const sid=b.dataset.deleteNotsub; const note=document.getElementById("notsubNote");
    try{
      if(DEMO){ const d=demoDb(); const before=(d.students||[]).length;
        d.students=(d.students||[]).filter(x=>x.id!==sid); demoSave(d);
        if(d.students.length===before) throw new Error(ar?"لم يتم الحذف: الطالب غير موجود":"Not deleted: student not found"); }
      else{
        await trashStudent(sid,"");
        for(const tbl of ["lessons","homework","whiteboards","memorization_progress"]){
      const {error}=await sb.from(tbl).delete().eq("student_id",sid);
          if(error&&!/does not exist|schema cache|PGRST205|42P01/i.test(String(error.message||error.code||""))) throw error; }
        const {data:del,error}=await sb.from("students").delete().eq("id",sid).select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(ar?"لم يتم الحذف: لا صلاحية أو الطالب غير موجود":"Not deleted: no permission or student not found");
        /* Confirm the admin session survived the delete; never sign out here. */
        const {data:sess}=await sb.auth.getSession();
        if(!sess.session){ const r=await ensureSession(0); if(!r) throw new Error(ar?"تم حذف الطالب، لكن الجلسة انتهت — سجّل الدخول مرة أخرى":"Student deleted, but the session expired — please sign in again"); }
      }
      const card=b.closest(".card"); if(card) card.remove();
      const cnt=document.getElementById("notsubCount");
      if(cnt){ const n=parseInt((cnt.textContent.match(/\((\d+)\)/)||[])[1]||"0",10);
        cnt.textContent=cnt.textContent.replace(/\(\d+\)/,"("+Math.max(0,n-1)+")"); }
      if(note) note.textContent=(ar?"تم حذف الطالب نهائيًا ✅ ":"Student deleted permanently ✅ ")+b.dataset.studentName;
    }catch(err){ b.disabled=false; b.textContent="🗑 "+(ar?"حذف":"Delete");
      if(note) note.textContent=(ar?"تعذّر حذف الطالب: ":"Could not delete student: ")+err.message; else alert(err.message); }
  });
  wireTrialStatus();
  document.querySelectorAll(".assign-form").forEach(form=>form.onsubmit=async e=>{ e.preventDefault();
    const r=JSON.parse(form.dataset.trial); const f=new FormData(form); const out=form.querySelector(".assign-result");
    const submitBtn=form.querySelector('button[type="submit"],button:not([type])');
    if(submitBtn&&submitBtn.disabled) return; if(submitBtn) submitBtn.disabled=true;
    const username=((r.name||"student").toLowerCase().replace(/[^a-z0-9]+/g,"").slice(0,12)||"student")+Math.floor(100+Math.random()*900);
    const password="Tq"+Math.random().toString(36).slice(2,8)+Math.floor(10+Math.random()*90);
    try{
      const teacherId=f.get("teacher_id");
      if(!teacherId) throw new Error("اختر المعلم أولًا قبل إحالة الطالب");
      out.innerHTML="<p>جارٍ إحالة الطالب للمعلم…</p>";
      const startsAt=new Date(f.get("starts_at"));
      if(!f.get("starts_at")||isNaN(startsAt)) throw new Error(lang==="ar"?"اختر موعد الحصة أولًا قبل تحويل الطالب للمعلم":"Choose the class date & time before assigning the student to the teacher");
      const contactMethod=methodOf(f.get("contact_method"))||methodOf(r.contact_method)||"meet";
      const created=await createAccount({role:"student",full_name:r.name,username,password,age:Number(r.age)||null,country:r.country||null,course:r.course||null,teacher_id:teacherId,parent_id:null,status:"trial",contact_phone:r.whatsapp||null,contact_email:r.email||null,contact_method:contactMethod});
      if(DEMO){ const d=demoDb(); const st=[...(d.students||[])].reverse().find(x=>x.full_name===r.name&&x.status==="trial")||null;
        if(r.id){ const tr=(d.trials||[]).find(x=>String(x.id)===String(r.id));
          if(tr){ tr.status="assigned"; tr.student_id=st?st.id:null; tr.trial_at=startsAt.toISOString(); tr.trial_tz=MYTZ; tr.confirm_status="pending"; tr.confirm_at=null; } }
        if(st){ d.lessons=d.lessons||[]; d.lessons.push({id:"x"+Date.now(),student_id:st.id,teacher_id:teacherId,title:t().lessonDefault,starts_at:startsAt.toISOString(),duration_minutes:lessonLen(),meet_url:null,contact_method:contactMethod,status:"scheduled",created_at:new Date().toISOString()}); }
        demoSave(d); }
      if(!DEMO){ try{ await sb.from("account_records").insert({full_name:r.name,username,password,phone:r.whatsapp||null,role:"student"}); }catch(_){}
        let studentId=created?.student_id||null;
        if(!studentId&&created?.profile_id){ const {data:byProfile}=await sb.from("students").select("id").eq("profile_id",created.profile_id).maybeSingle(); studentId=byProfile?.id||null; }
        if(!studentId){ const {data:prof}=await sb.from("profiles").select("id").eq("username",username).maybeSingle();
          if(prof){ const {data:byProfile}=await sb.from("students").select("id").eq("profile_id",prof.id).maybeSingle(); studentId=byProfile?.id||null; } }
        if(!studentId) throw new Error("تم إنشاء حساب الطالب لكن تعذّر العثور على ملفه لإحالته للمعلم — راجع قائمة الطلاب واربطه بمعلم من زر «ربط بمعلم»");
        const {data:linked,error:linkErr}=await sb.from("students").update({status:"trial",teacher_id:teacherId,contact_phone:r.whatsapp||null,contact_email:r.email||null,contact_method:contactMethod}).eq("id",studentId).select("id,full_name,status,teacher_id").single();
        if(linkErr) throw new Error("تعذّرت إحالة الطالب للمعلم: "+linkErr.message);
        if(!linked||linked.teacher_id!==teacherId||linked.status!=="trial") throw new Error("لم تتأكد إحالة الطالب للمعلم في قاعدة البيانات");
        window.__trialRoom="";
        const {data:lesson,error:lessonErr}=await sb.from("lessons").insert({student_id:studentId,teacher_id:teacherId,title:t().lessonDefault,starts_at:startsAt.toISOString(),duration_minutes:lessonLen(),meet_url:null,contact_method:contactMethod,status:"scheduled"}).select("id,student_id,teacher_id,starts_at,contact_method,status").single();
        if(lessonErr) throw new Error("تم ربط الطالب بالمعلم، لكن تعذّرت جدولة الحصة فلم يكتمل التحويل: "+lessonErr.message);
        if(r.id){ const {data:trialUpd,error:trialErr}=await sb.from("trial_requests").update({status:"assigned",student_id:studentId,trial_at:startsAt.toISOString(),trial_tz:MYTZ,confirm_status:"pending",confirm_at:null}).eq("id",r.id).select("id,status").maybeSingle();
          if(trialErr) throw new Error("تم ربط الطالب والحصة بالمعلم، لكن تعذّر تحديث طلب الحجز فلم يكتمل التحويل: "+trialErr.message);
          if(!trialUpd||trialUpd.status!=="assigned") throw new Error("تم ربط الطالب والحصة بالمعلم، لكن لم يتأكد تحديث طلب الحجز في قاعدة البيانات"); }
        /* v77: re-read from the database before claiming success — the
           student must already sit in this teacher's account (trial
           list) with this scheduled lesson, method and time. */
        const {data:verifyStudent,error:verifyErr}=await sb.from("students").select("id,full_name,status,teacher_id,contact_method").eq("id",studentId).maybeSingle();
        if(verifyErr) throw new Error("تعذّر التأكد من وصول الطالب لحساب المعلم: "+verifyErr.message);
        if(!verifyStudent||verifyStudent.teacher_id!==teacherId||verifyStudent.status!=="trial"||methodOf(verifyStudent.contact_method)!==contactMethod)
          throw new Error("لم يتأكد وصول الطالب لحساب المعلم في قاعدة البيانات — لم يُعرض تأكيد نجاح");
        const {data:verifyLesson,error:verifyLessonErr}=await sb.from("lessons").select("id,student_id,teacher_id,starts_at,contact_method,status").eq("id",lesson.id).maybeSingle();
        if(verifyLessonErr) throw new Error("تعذّر التأكد من حصة الطالب عند المعلم: "+verifyLessonErr.message);
        if(!verifyLesson||verifyLesson.student_id!==studentId||verifyLesson.teacher_id!==teacherId||verifyLesson.status!=="scheduled"||methodOf(verifyLesson.contact_method)!==contactMethod||new Date(verifyLesson.starts_at).getTime()!==startsAt.getTime())
          throw new Error("لم تتأكد حصة الطالب عند المعلم في قاعدة البيانات — لم يُعرض تأكيد نجاح");
      }
      const when=fmtDT(startsAt);
      const teacherName2=form.querySelector('select[name="teacher_id"] option:checked')?.textContent?.trim()||"";
      /* the student reads one clock only; the trial student has never logged in, so the sender's city is named */
      const studentWhen=msgWhen(startsAt,trialZone(r),MYTZ), teacherWhen=msgWhen(startsAt,tzOf(teacherId),MYTZ);
      const conf=assignmentConfirmMsg(r,studentWhen,username,password,"",teacherName2,contactMethod);
      const msg=conf.text;
      const tc=await resolveTeacherContact(teacherId,teacherName2);
      const tconf=teacherAssignMsg(r,teacherWhen,"",tc.name||teacherName2,contactMethod,{username:tc.username,password:tc.password});
      const ar=lang==="ar";
      /* v77 (Abu Aisha, 2026-12-28): after assigning a student to a
         teacher, Abu Aisha himself sends the data with one of two big
         buttons — email or WhatsApp. Nothing is sent automatically. */
      const waBtn=(num,text,label,big)=>num?`<a class="send-ic" aria-label="${label}" target="_blank" rel="noopener" href="https://wa.me/${String(num).replace(/[^0-9]/g,"")}?text=${encMsg(text)}">${sendIc("wa",capOf(label))}</a>`:`<span><button type="button" class="send-ic" aria-label="${label}" disabled>${sendIc("wa",capOf(label))}</button><span class="muted" style="display:block">${ar?"⚠️ لا يوجد رقم واتساب مسجل لهذا المعلم":"⚠️ No WhatsApp number registered for this teacher"}</span></span>`;
      const mailBtn=(addr,subject,text,label,cls="",big)=>addr?`<a class="send-ic ${cls}" aria-label="${label}" href="mailto:${esc(addr)}?subject=${encodeURIComponent(subject)}&body=${encMsg(text)}">${sendIc("mail",capOf(label))}</a>`:`<span><button type="button" class="send-ic" aria-label="${label}" disabled>${sendIc("mail",capOf(label))}</button><span class="muted" style="display:block">${ar?"⚠️ لا يوجد بريد إلكتروني مسجل لهذا المعلم":"⚠️ No email registered for this teacher"}</span></span>`;
      out.innerHTML=`<p><strong>✅ ${ar?`تم تحويل الطالب ${esc(r.name)} إلى حساب المعلم ${esc(tc.name||teacherName2)} على موقع الأكاديمية، وسيظهر عنده مباشرة في «طلاب الحصص التجريبية» بحصته وموعدها ووسيلتها.`:`Student ${esc(r.name)} has been assigned to teacher ${esc(tc.name||teacherName2)}'s account on the academy website and will appear directly under “Trial class students” with the class, its time and contact method.`} ${t().confirmReady}</strong></p>
        <p>موعد الحصة: <strong>${esc(when)}</strong> · وسيلة التواصل التي اختارها الطالب: <strong>${methodName(contactMethod)}</strong> · بانتظار رابط ${methodName(contactMethod)} (المعلم يضيفه من زر «إنشاء رابط» ويرسله للطالب بالبريد الإلكتروني أو واتساب)</p>
        <div class="card" style="margin-top:10px"><strong>${ar?"📤 إرسال البيانات للمعلم":"📤 Send the data to the teacher"}: ${esc(tc.name||teacherName2)}</strong>
          <p class="muted">${ar?"اختر البريد الإلكتروني أو واتساب واضغط بنفسك لإرسال بيانات الطالب والحصة إلى المعلم.":"Choose email or WhatsApp and press it yourself to send the student and class data to the teacher."}</p>
          <div class="teacher-data-wrap"><table class="teacher-data-table"><tbody>${tconf.rows.map(([k,v])=>`<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table></div>
          <p style="margin-top:10px"><strong>${ar?"بريد المعلم":"Teacher email"}:</strong> ${tc.email?`<span dir="ltr">${esc(tc.email)}</span>`:`<span class="muted">${ar?"غير مسجل — ⚠️ لا يوجد بريد إلكتروني مسجل لهذا المعلم، سجّله في بياناته أولًا":"Not registered — ⚠️ no email registered for this teacher; add it to the teacher's records first"}</span>`}<br>
          <strong>${ar?"واتساب المعلم":"Teacher WhatsApp"}:</strong> ${tc.phone?`<span dir="ltr">${esc(tc.phone)}</span>`:`<span class="muted">${ar?"غير مسجل — ⚠️ لا يوجد رقم واتساب مسجل لهذا المعلم، سجّله في بياناته أولًا":"Not registered — ⚠️ no WhatsApp number registered for this teacher; add it to the teacher's records first"}</span>`}</p>
          <p class="muted">${ar?"أكّد على المعلم بنفسك من الزرين بالأسفل:":"Confirm with the teacher yourself using the two buttons below:"}</p>
          ${tc.email&&tc.password?`<p class="muted">${ar?"سيتضمن البريد رابط الأكاديمية واسم مستخدم المعلم وكلمة مروره (كلمة المرور غير ظاهرة هنا).":"The email will include the academy link and the teacher's username and password (the password is not shown here)."}</p>`:""}
          ${tc.email&&!tc.password?`<label>${ar?"كلمة مرور المعلم (اختياري — للبريد الإلكتروني فقط)":"Teacher password (optional — for the email only)"}<input type="password" class="teacher-pass-input" autocomplete="off" placeholder="${ar?"اكتب كلمة مرور المعلم هنا قبل إرسال البريد":"Type the teacher's password here before sending the email"}"></label>
          <p class="muted">${ar?"⚠️ كلمة مرور هذا المعلم غير محفوظة في بيانات الأكاديمية، فلن تظهر في البريد إلا إذا كتبتها هنا. ما تكتبه يُضمَّن في نص البريد فقط، ولا يُحفظ في قاعدة البيانات، ويُمسح من الخانة بعد ضغط إرسال.":"⚠️ This teacher's password is not saved in the academy records, so it will only appear in the email if you type it here. What you type is included in the email text only, is not saved to the database, and is cleared from this field after you press send."}</p>`:""}
          <div class="row">${mailBtn(tc.email,tconf.subject,tconf.emailText,ar?"إرسال البيانات للمعلم بالبريد":"Send the data to the teacher by email","teacher-mail-btn",true)}${waBtn(tc.phone,tconf.text,ar?"إرسال البيانات للمعلم عبر واتساب":"Send the data to the teacher on WhatsApp",true)}</div>
        </div>
        <div class="card" style="margin-top:10px"><strong>${ar?"✉️ تأكيد للطالب":"✉️ Confirmation to the student"}: ${esc(r.name)}</strong>
          <p dir="ltr">📱 ${r.whatsapp?esc(r.whatsapp):(ar?"لا رقم مسجل":"No number registered")}</p>
          <p dir="ltr">✉️ ${r.email?esc(r.email):(ar?"لا يوجد بريد مسجل":"No email registered")}</p>
          <p class="muted">${ar?"اضغط واتساب ليصل الطالب الموعد كاملًا ويطلب منه الرد بكلمة «موافق»، أو أرسل له البيانات كاملة بالبريد.":"Press WhatsApp to send the student the full time and ask for the one-word reply, or send the full details by email."}</p>
          <div class="row">${r.whatsapp?waBtn(r.whatsapp,trialConfirmMsg(r,startsAt),ar?"إرسال الموعد للتأكيد":"Send the time to confirm"):""}${r.email?mailBtn(r.email,conf.subject,msg,ar?"إرسال التأكيد للطالب بالبريد":"Send email confirmation to student"):""}</div>
        </div>`;
      const passInput=out.querySelector(".teacher-pass-input"), teacherMail=out.querySelector(".teacher-mail-btn");
      if(passInput&&teacherMail){ const syncTeacherMail=()=>{ const m=teacherAssignMsg(r,teacherWhen,"",tc.name||teacherName2,contactMethod,{username:tc.username,password:passInput.value});
          teacherMail.href=`mailto:${tc.email}?subject=${encodeURIComponent(m.subject)}&body=${encMsg(m.emailText)}`; };
        passInput.addEventListener("input",syncTeacherMail);
        teacherMail.addEventListener("click",()=>setTimeout(()=>{ passInput.value=""; syncTeacherMail(); },0)); }
    }catch(err){ if(submitBtn) submitBtn.disabled=false;
      out.innerHTML=`<p class="error">⚠️ ${lang==="ar"?"لم يكتمل تحويل الطالب للمعلم: ":"The student was not assigned to the teacher: "}${esc(err.message)}</p>`; } });
  const db=$("#dataBtn"); if(db) db.onclick=()=>{ const c=$("#recordsCard"); c.classList.toggle("hidden"); if(!c.classList.contains("hidden")) c.scrollIntoView({behavior:"smooth"}); };
  document.querySelectorAll("[data-copy-rec]").forEach(b=>b.onclick=async()=>{ const [n,u,pw,ph]=b.dataset.copyRec.split("|");
    await navigator.clipboard.writeText(`${t().brand}\n${location.href}\n${t().fullName}: ${n}\n${t().username}: ${u}\n${t().password}: ${u.role==="admin"?`<span class="muted">—</span>`:savedPw(u)?`<b dir="ltr">${esc(savedPw(u))}</b>`:`<span class="muted">${lang==="ar"?"غير محفوظ":"Not saved"}</span>`}\n${t().phone}: ${ph}`); b.textContent=t().copied; });
  $("#createForm").onsubmit=async e=>{ e.preventDefault(); const f=new FormData(e.target); const ar=lang==="ar";
    $("#createError").textContent="";
    const role=f.get("role");
    const email=String(f.get("email")||"").trim().toLowerCase();
    const phone=fullPhone(e.target,"phone")||null;
    /* Teacher username is derived automatically (email prefix, else the
       Latin part of the name, else "teacher") and made unique against
       the accounts already loaded; it is shown after creation. */
    const deriveUsername=()=>{ const taken=new Set((users||[]).map(u=>String(u.username||"").toLowerCase()));
      let base=(email.split("@")[0]||"").replace(/[^a-z0-9._-]/g,"").replace(/^[._-]+|[._-]+$/g,"").slice(0,20);
      if(base.length<3) base=String(f.get("full_name")||"").toLowerCase().replace(/[^a-z0-9]+/g,"").slice(0,20);
      if(base.length<3) base="teacher";
      let candidate=base;
      while(taken.has(candidate)) candidate=base+Math.floor(100+Math.random()*900);
      return candidate; };
    if(role==="teacher"){
      if(!String(f.get("full_name")||"").trim()){ $("#createError").textContent=ar?"اكتب اسم المعلم أولًا":"Enter the teacher's name first"; return; }
      if(String(f.get("password")||"")!==String(f.get("password")||"").trim()){ $("#createError").textContent=ar?"في أول الرقم السري أو آخره مسافة — احذفها ليتمكن المعلم من الدخول":"The password has a leading/trailing space — remove it so the teacher can sign in with it"; return; }
      if(String(f.get("password")||"").length<8){ $("#createError").textContent=ar?"يجب أن يتكون الرقم السري من 8 خانات على الأقل — أو اضغط «توليد كلمة سر»":"The password must be at least 8 characters — or press “Generate password”"; return; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ $("#createError").textContent=ar?"اكتب بريد المعلم بشكل صحيح، مثل name@example.com — سيُضاف تلقائيًا لترسل إليه":"Enter a valid teacher email, like name@example.com — it is saved automatically so you can send to it"; return; }
      const digits=String(phone||"").replace(/[^0-9]/g,"");
      if(!phone||digits.length<8||digits.length>15){ $("#createError").textContent=ar?"اكتب رقم واتساب المعلم بشكل صحيح واختر رمز الدولة — سيُضاف تلقائيًا لترسل إليه":"Enter a valid teacher WhatsApp number and choose the country code — it is saved automatically so you can send to it"; return; }
    }
    const payload={role,full_name:String(f.get("full_name")||"").trim(),username:role==="teacher"?deriveUsername():String(f.get("username")||"").trim().toLowerCase(),password:f.get("password"),
      age:Number(f.get("age"))||null,country:f.get("country")||null,course:f.get("course")||null,
      teacher_id:f.get("teacher_id")||null,parent_id:f.get("parent_id")||null,status:f.get("status")||"active"};
    payload.phone=phone; payload.email=email||null;
    if(payload.role==="student"){ payload.contact_method=methodOf(f.get("contact_method"))||"meet";
      /* v78 fix: admin-create-user saves students.contact_email from
         payload.contact_email only (phone had a payload.phone fallback,
         email did not), so the form's email field never reached the
         student record and the teacher's email button stayed disabled. */
      payload.contact_email=payload.email||null; payload.contact_phone=payload.phone||null; }
    if(payload.role==="student"&&payload.status==="trial"&&!payload.teacher_id){ $("#createError").textContent="اختر المعلم أولًا ليُحال إليه الطالب التجريبي ويظهر عنده"; return; }
    try{ const createdAcc=await createAccount(payload);
      if(!DEMO&&payload.role==="student"&&createdAcc?.student_id){ const {error:linkErr}=await sb.from("students").update({status:payload.status,teacher_id:payload.teacher_id,contact_method:payload.contact_method||null,contact_email:payload.contact_email||null,contact_phone:payload.contact_phone||null}).eq("id",createdAcc.student_id); if(linkErr) throw new Error("تم إنشاء الحساب لكن تعذّرت إحالته للمعلم: "+linkErr.message); }
      if(!DEMO){ try{ await sb.from("account_records").insert({full_name:payload.full_name,username:payload.username,password:payload.password,phone:payload.phone,role:payload.role}) /* v85: password saved in the admin-only record so «نسخ بيانات» can copy and show it later (Abu Aisha's request) */; }catch(_){}
        /* v79: the teacher's email/WhatsApp must land on profiles (what
           resolveTeacherContact reads first) even when the edge function
           returns no profile_id — fall back to lookup by username. */
        let profileId=createdAcc?.profile_id||null;
        if(!profileId&&(payload.email||payload.phone)){ try{ const {data:prof}=await sb.from("profiles").select("id").eq("username",payload.username).maybeSingle(); profileId=prof?.id||null; }catch(_){} }
        if(profileId&&(payload.email||payload.phone)){ const patch={}; if(payload.phone) patch.phone=payload.phone; if(payload.email) patch.email=payload.email;
          const {error:profErr}=await sb.from("profiles").update(patch).eq("id",profileId);
          if(profErr&&payload.role==="teacher") throw new Error((ar?"تم إنشاء حساب المعلم، لكن تعذّر حفظ البريد/الواتساب في بياناته: ":"Teacher account created, but saving the email/WhatsApp to the teacher's record failed: ")+profErr.message); } }
      const card=$("#loginCard"); card.classList.remove("hidden");
      /* v82: the success card stays visible until Abu Aisha closes it
         himself — no auto re-render that hides it before copying.
         v85: the password is also saved in the admin-only record. */
      const cardText=t().brand+"\n\n"+msgBlock(ar?"بيانات الحساب":"Account data",[
        [payload.role==="student"?(ar?"اسم الطالب":"Student name"):(ar?"اسم المعلم":"Teacher name"),payload.full_name],
        [ar?"اسم المستخدم للدخول (أو بريدك الإلكتروني)":"Login username (or your email)",payload.username],
        [ar?"الرقم السري":"Password",payload.password],
        ...(payload.role==="teacher"?[[ar?"البريد الإلكتروني":"Email",payload.email||""],[ar?"واتساب":"WhatsApp",payload.phone||""]]:[]),
        [ar?"رابط الأكاديمية":"Academy link","https://rattilquranacademy.pages.dev/"]]);
      card.innerHTML=`<div class="card"><strong>✅ ${ar?"تم إنشاء الحساب":"Account created"} — ${t().loginCard}</strong><br>${ar?"الاسم":"Name"}: <b>${esc(payload.full_name)}</b><br>${t().username}: <b dir="ltr">${esc(payload.username)}</b><br>${ar?"الرقم السري":"Password"}: <b dir="ltr">${esc(payload.password)}</b>${payload.role==="teacher"?`<br>${ar?"البريد الإلكتروني":"Email"}: <b dir="ltr">${esc(payload.email||"")}</b><br>${ar?"واتساب":"WhatsApp"}: <b dir="ltr">${esc(payload.phone||"")}</b><br><span class="muted">${ar?"أُضيفت تلقائيًا إلى بيانات المعلم — ستجدها جاهزة في «إرسال البيانات للمعلم» عند تحويل طالب إليه، وفي زر «نسخ بيانات» بجانب المعلم في «قاعدة بيانات المعلمين والطلاب». حُفظ الرقم السري في بيانات التسجيل لدى الإدارة، وزر «نسخ بيانات» بجانب المعلم ينسخه ويظهره في أي وقت.":"Saved automatically to the teacher's record — ready in “Send the data to the teacher”, and the “Copy data” button beside the teacher copies and shows the password any time."}</span>`:""}<br>
      <span class="row"><button type="button" class="btn small gold" id="copyCard">📋 ${ar?"نسخ بيانات":"Copy data"}</button>${payload.role==="teacher"&&payload.email?`<a class="send-ic" aria-label="${ar?"إرسال البيانات للمعلم بالبريد":"Send data to teacher by email"}" href="mailto:${esc(payload.email)}?subject=${encodeURIComponent(ar?"بيانات حسابك في أكاديمية رتل القرآن":"Your Rattil Quran Academy account")}&body=${encMsg(cardText)}">${sendIc("mail",ar?"للمعلم":"Teacher")}</a>`:""}${payload.role==="teacher"&&payload.phone?`<a class="send-ic" aria-label="${ar?"إرسال البيانات للمعلم عبر واتساب":"Send data to teacher on WhatsApp"}" target="_blank" rel="noopener" href="https://wa.me/${String(payload.phone).replace(/[^0-9]/g,"")}?text=${encMsg(cardText)}">${sendIc("wa",ar?"للمعلم":"Teacher")}</a>`:""}<button type="button" class="btn small" id="closeLoginCard">${ar?"تم — إغلاق":"Done — close"}</button></span></div>`;
      card.scrollIntoView({behavior:"smooth",block:"center"});
      $("#copyCard").onclick=async()=>{ try{ await navigator.clipboard.writeText(cardText); }
        catch(_){ const ta=document.createElement("textarea"); ta.value=cardText; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(__){} ta.remove(); }
        $("#copyCard").textContent=ar?"تم النسخ ✓":"Copied ✓"; };
      $("#closeLoginCard").onclick=()=>{ card.classList.add("hidden"); card.innerHTML=""; renderPortal(); };
    }catch(err){ const box=$("#createError"); box.textContent=err.message;
      if(err&&err.sessionDead){ const b=document.createElement("button"); b.type="button"; b.className="btn small gold";
        b.style.marginInlineStart="8px"; b.textContent=lang==="ar"?"تسجيل الخروج الآن":"Sign out now";
        b.onclick=()=>logout(); box.appendChild(document.createTextNode(" ")); box.appendChild(b); } } };
}


/* ---------- ready confirmation messages (manual send, student site language) ---------- */
function trialMeta(r){ const m=String((r&&r.message)||"");
  const grab=l=>{const h=m.match(new RegExp("^"+l+":\\s*(.+)$","mi"));const v=h?h[1].trim():"";return v&&v!=="-"?v:"";};
  const site=(r&&r.site_language)||grab("Site language")||grab("لغة الموقع");
  const study=(r&&r.study_language)||grab("Study language")||grab("لغة الدراسة");
  return {contactMethod:methodOf(r&&r.contact_method)||methodOf(grab("Contact method")),
    siteLang:/^ar/i.test(site)?"ar":"en",
    studyLang:/^(ar|arabic|عربي)/i.test(study)?"ar":(/^(en|english|إنجليزي)/i.test(study)?"en":""),
    preferredTimes:grab("Class appointment")||grab("Preferred times"),timezone:grab("Timezone"),
    notes:(()=>{const h=m.match(/^Notes:\s*([\s\S]*)$/mi);return h?h[1].trim():"";})()}; }
async function resolveTeacherContact(teacherId,fallbackName){
  /* The teacher's own registered contact data only — never site settings/admin. */
  let prof=null, rec=null, app=null;
  if(DEMO){ prof=(demoDb().users||[]).find(u=>u.id===teacherId)||null; }
  if(!DEMO){
    try{ const {data}=await sb.from("profiles").select("*").eq("id",teacherId).maybeSingle(); prof=data; }catch(_){}
    if(prof?.username){ try{ const {data}=await sb.from("account_records").select("*").eq("username",prof.username).order("created_at",{ascending:false}).limit(1).maybeSingle(); rec=data; }catch(_){} }
    try{ const {data}=await sb.from("teacher_applications").select("*").order("created_at",{ascending:false});
      const norm=v=>String(v||"").trim().toLowerCase();
      app=(data||[]).find(a=>norm(a.name)===norm(prof?.full_name||fallbackName))||(data||[]).find(a=>prof?.username&&norm(a.email)===norm(prof.username))||null; }catch(_){}
  }
  const username=prof?.username||"";
  return { name:prof?.full_name||fallbackName||"", username,
    /* Teacher's own password as saved at account creation in
       account_records (admin-only, masked in Records). Empty when the
       account predates that record or the password was changed. */
    password:rec?.password||"",
    phone:prof?.phone||prof?.whatsapp||rec?.phone||app?.whatsapp||"",
    email:prof?.email||prof?.contact_email||app?.email||(username.includes("@")?username:"") };
}
function teacherAssignMsg(r,when,room,teacherName,contactMethod,credentials){
  const ar=lang==="ar";
  const cred=credentials||{};
  const method=methodName(methodOf(contactMethod))||"Google Meet";
  /* v77: one ordered row list drives both the designed table in the
     admin card and the plain-text email/WhatsApp rows (mailto has no
     HTML table). Password is never a table row. */
  const baseRows=[
    [ar?"الطالب":"Student",r.name||""],
    ...(r.age?[[ar?"العمر":"Age",String(r.age)]]:[]),
    ...(r.course?[[ar?"الدورة / موضوع الحصة":"Course / class topic",r.course]]:[]),
    ...(r.country?[[ar?"البلد":"Country",r.country]]:[]),
    [ar?"موعد الحصة":"Date & time",when],
    [ar?"المدة":"Duration",ar?"30 دقيقة":"30 minutes"],
    [ar?"وسيلة التواصل":"Contact method",method],
    ...(room?[[ar?"رابط الحصة":"Class link",room]]:[]),
    [ar?"المعلم":"Teacher",teacherName||""],
  ];
  const loginRows=[
    ...(cred.username?[[ar?"اسم مستخدم المعلم":"Teacher username",cred.username]]:[]),
    [ar?"رابط الأكاديمية":"Academy link","https://rattilquranacademy.pages.dev/"],
  ];
  const rows=[...baseRows,...loginRows];
  /* v77 (Abu Aisha, 2026-12-28 17:41): the data that actually reaches
     the teacher must itself be a formatted table, not only the admin
     preview. mailto/wa.me are plain text (no HTML table), so the
     message carries a fixed-width text table: a clean frame, a
     header row, and «label │ value» rows with the label column
     padded to one width and long values wrapped under the value
     column (URLs/long tokens are never broken). WhatsApp gets the
     table in a monospace block so the columns line up; email keeps
     the same frame without backticks. Arabic lines start with a
     right-to-left mark so label │ value order survives in plain
     text. Honest limit: in a proportional email font the pipes may
     not align perfectly — the frame and row order still read as a
     table on mobile. */
  const head=ar?`السلام عليكم ${teacherName||""}، أُسندت إليك حصة تجريبية ✅`:`Assalamu alaikum ${teacherName||""}, a new trial class is yours ✅`;
  const short=[[ar?"الطالب":"Student",(r.name||"")+(r.age?` (${r.age} ${ar?"سنة":"years"})`:"")],[ar?"الدورة":"Course",r.course],[ar?"الموعد":"Time",when],[ar?"وسيلة التواصل":"Contact method",method],[ar?"رابط الحصة":"Class link",room]];
  const next=room?"":(ar?`\n\nأضف رابط الحصة من صفحتك وأرسله إلى الطالب.`:`\n\nAdd the class link from your page and send it to the student.`);
  const block=list=>msgBlock(ar?"أكاديمية رتل القرآن":"Rattil Quran Academy",list);
  const text=`${head}\n\n${block(short)}${next}`;
  const emailText=`${head}\n\n${block([...short,[ar?"اسم المستخدم":"Username",cred.username],[ar?"كلمة السر":"Password",cred.password],[ar?"الموقع":"Website","https://rattilquranacademy.pages.dev/"]])}${next}`;
  return {subject:ar?"إسناد حصة تجريبية جديدة — أكاديمية رتل القرآن":"New trial class assigned — Rattil Quran Academy",
    text,emailText,rows};
}
/* v253: رسالة تأكيد الحصة التجريبية — نص نظيف بلا رموز تظهر مربعات سوداء في البريد */
function mailBlock(ar,rows){ return rows.filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`).join("\n"); }
function bookingConfirmMsg(r){ const mt=trialMeta(r), times=mt.preferredTimes, m=mt.contactMethod?methodName(mt.contactMethod):"";
  const site="https://rattilquranacademy.pages.dev/";
  if(mt.siteLang==="ar") return {subject:"تم حجز حصتك التجريبية — أكاديمية رتل القرآن",text:
`السلام عليكم ورحمة الله وبركاته،

${r.name||""}،

استلمنا حجز حصتك التجريبية في أكاديمية رتل القرآن.

${mailBlock(true,[["الوقت الذي اخترته",times],["وسيلة التواصل",m]])}

سنرسل إليك الموعد المؤكد واسم المعلم ورابط الحصة قريبًا، إن شاء الله.

الموقع: ${site}
واتساب الأكاديمية: +966581022650

أكاديمية رتل القرآن — تعليم القرآن للعرب والعجم`};
  return {subject:"Your free trial class is booked — Rattil Quran Academy",text:
`Assalamu alaikum wa rahmatullahi wa barakatuh,

${r.name||""},

We have received your free trial class booking at Rattil Quran Academy.

${mailBlock(false,[["Your chosen time",times],["Contact method",m]])}

We will send you the confirmed time, your teacher's name and the class link soon, in sha Allah.

Website: ${site}
Academy WhatsApp: +966581022650

Rattil Quran Academy — Qur'an classes for Arabs and non-Arabs`}; }
/* v272 (Abu Aisha 2026-12-31 «تمام»): the trial appointment the admin sends in
   one tap — the greeting, the class named with the zone it was set in, the
   student's own clock only when the booking itself recorded their zone, and the
   one word the student replies with. */
function trialZoneOf(r){
  /* only the zone the booking form recorded on the student's own device — never
     a guess from the country field */
  const m=String((r&&r.message)||"").match(/^TimeZoneID:\s*([A-Za-z_+\-/]+)\s*$/mi);
  const z=m&&m[1]&&m[1]!=="-"?m[1]:null;
  if(!z) return null;
  try{ new Intl.DateTimeFormat("en",{timeZone:z}); return z; }catch(_){ return null; }
}
function trialZoneName(tz,en){
  const city=(CITIES[tz]||[])[en?1:0] || String(tz||"").split("/").pop().replace(/_/g," ");
  const country=(COUNTRIES[tz]||[])[en?1:0];
  return country && country!==city ? (en?`${city}, ${country}`:`${city}، ${country}`) : city;
}
function trialConfirmMsg(r, iso, setTz){
  const en = String(trialMeta(r).siteLang||"ar")==="en";
  const loc = en ? "en-GB" : "ar-EG";
  const f = (tz,opt) => { try{ return new Intl.DateTimeFormat(loc,{...opt,timeZone:tz}).format(new Date(iso)); }catch(_){ return new Intl.DateTimeFormat(loc,opt).format(new Date(iso)); } };
  const setZone = setTz || MYTZ;                     /* the zone the admin set the time in */
  const stuZone = trialZoneOf(r);                    /* the zone the booking itself recorded */
  const daySet = f(setZone,{weekday:"long",day:"numeric",month:"long"}), timeSet = f(setZone,{hour:"numeric",minute:"2-digit"});
  const same = !stuZone || f(stuZone,{hour:"numeric",minute:"2-digit"})===timeSet;
  /* Abu Aisha's own line structure: every element on its own line, a blank line
     between the blocks, so the message reads the same on any phone. */
  const lines=[];
  if(en){
    lines.push("Assalamu alaikum wa rahmatullahi wa barakatuh","");
    lines.push("Your trial class", `on ${daySet}`, `at ${timeSet}`, `${trialZoneName(setZone,true)} time.`);
    if(!same){ lines.push("", "If your time zone is different:", `on ${f(stuZone,{weekday:"long",day:"numeric",month:"long"})}`, `at ${f(stuZone,{hour:"numeric",minute:"2-digit"})}`, `${trialZoneName(stuZone,true)} time.`); }
    lines.push("", "The class link will be sent to you 5 minutes before the lesson.");
    lines.push("", "If the time suits you, reply with the word: OK");
  } else {
    lines.push("السلام عليكم ورحمة الله وبركاته","");
    lines.push("حصتك التجريبية", `يوم ${daySet}`, `الساعة ${timeSet}`, `بتوقيت ${trialZoneName(setZone,false)}.`);
    if(!same){ lines.push("", "وإن كان توقيتك مختلفًا:", `يوم ${f(stuZone,{weekday:"long",day:"numeric",month:"long"})}`, `الساعة ${f(stuZone,{hour:"numeric",minute:"2-digit"})}`, `بتوقيت ${trialZoneName(stuZone,false)}.`); }
    lines.push("", "وهايتبعتلك لينك الحصة قبل الموعد بـ 5 دقايق.");
    lines.push("", "لو الموعد مناسب رد بكلمة: موافق");
  }
  return lines.join("\n");
}
const TRIAL_REPLY={pending:["بانتظار الرد","Awaiting reply"],ok:["موافق","Suitable"],not_ok:["غير مناسب","Not suitable"]};
function trialStatusChip(r){
  const k=String((r&&r.confirm_status)||"")||null; if(!k) return "";
  const L=TRIAL_REPLY[k]||TRIAL_REPLY.pending;
  const bg=k==="ok"?"#2E7D32":(k==="not_ok"?"#B3261E":"#C8902F");
  return `<span class="chip" style="background:${bg};color:#fff;font-size:12px;padding:3px 10px;border-radius:999px;white-space:nowrap">${esc(lang==="ar"?L[0]:L[1])}</span>`;
}
/* v272: the admin records the student's WhatsApp reply himself — one tap per state */
function trialStatusControl(r){
  const ar=lang==="ar", cur=String(r.confirm_status||"pending");
  const btn=(k,label)=>`<button type="button" class="btn small ${cur===k?"gold":"outline"}" data-tc-set="${esc(r.id)}" data-tc-status="${k}" style="padding:4px 10px;font-size:12px">${label}</button>`;
  return `<span data-tc-wrap="${esc(r.id)}" style="display:inline-flex;gap:6px;flex-wrap:wrap;align-items:center">
    ${btn("pending",ar?"بانتظار الرد":"Awaiting reply")}${btn("ok",ar?"موافق":"Suitable")}${btn("not_ok",ar?"غير مناسب":"Not suitable")}</span>`;
}
function wireTrialStatus(){
  document.querySelectorAll("[data-tc-set]").forEach(b=>{
    if(b.dataset.wired==="1") return; b.dataset.wired="1";
    b.onclick=async()=>{
      const id=b.dataset.tcSet, status=b.dataset.tcStatus, ar=lang==="ar";
      if(b.dataset.busy==="1") return; b.dataset.busy="1";
      try{
        if(DEMO){ const d=demoDb(); const tr=(d.trials||[]).find(x=>String(x.id)===String(id));
          if(!tr) throw new Error("not found"); tr.confirm_status=status; tr.confirm_at=new Date().toISOString(); demoSave(d); }
        else { const {error}=await sb.from("trial_requests").update({confirm_status:status,confirm_at:new Date().toISOString()}).eq("id",id); if(error) throw error; }
        const row={id,confirm_status:status};
        document.querySelectorAll('[data-tc-wrap="'+String(id).replace(/"/g,'')+'"]').forEach(w=>{ w.outerHTML=trialStatusControl(row); });
        wireTrialStatus();
      }catch(e){ navToast(ar?"لم يُحفظ الرد — حاول مرة أخرى":"The reply was not saved — try again"); b.dataset.busy=""; }
    };
  });
}
function assignmentConfirmMsg(r,when,username,password,room,teacherName,contactMethod){ const mt=trialMeta(r), method=methodName(methodOf(contactMethod))||"Google Meet";
  const site="https://rattilquranacademy.pages.dev/";
  if(mt.siteLang==="ar") return {subject:"تم تأكيد موعد حصتك التجريبية — أكاديمية رتل القرآن",text:
`السلام عليكم ورحمة الله وبركاته،

${r.name||""}،

تم تأكيد موعد حصتك التجريبية في أكاديمية رتل القرآن.

الموعد: ${when||""}
المعلم: ${teacherName||""}
رابط الحصة: ${room||`يصلك رابط ${method} قبل الحصة`}

بيانات الدخول إلى حسابك:
اسم المستخدم: ${username||""}
الرقم السري: ${password||""}

ننصحك بتغيير الرقم السري بعد أول دخول.
الموقع: ${site}
واتساب الأكاديمية: +966581022650

أكاديمية رتل القرآن — تعليم القرآن للعرب والعجم`};
  return {subject:"Your free trial class is confirmed — Rattil Quran Academy",text:
`Assalamu alaikum wa rahmatullahi wa barakatuh,

${r.name||""},

Your free trial class at Rattil Quran Academy is confirmed.

Time: ${when||""}
Teacher: ${teacherName||""}
Class link: ${room||`Your ${method} link arrives before the class`}

Your account:
Username: ${username||""}
Password: ${password||""}

We recommend changing the password after your first sign-in.
Website: ${site}
Academy WhatsApp: +966581022650

Rattil Quran Academy — Qur'an classes for Arabs and non-Arabs`}; }

function contactNoteText(m){ return m?t().contactEmailNote.replace("{method}",methodName(m)):""; }
function syncContactNotes(){ document.querySelectorAll("form").forEach(form=>{
  const sel=form.querySelector('select[name="contact_method"]'), note=form.querySelector("[data-contact-note]");
  if(!sel||!note) return; const m=methodOf(sel.value);
  note.textContent=contactNoteText(m); note.classList.toggle("hidden",!m); }); }
document.querySelectorAll('select[name="contact_method"]').forEach(sel=>sel.addEventListener("change",syncContactNotes));
function requireContactMethod(form,noteEl){ const sel=form.querySelector('select[name="contact_method"]');
  const m=methodOf(sel&&sel.value);
  if(!m){ if(noteEl) noteEl.textContent=t().contactChooseRequired;
    if(sel){ sel.focus(); if(sel.reportValidity) sel.reportValidity(); } return ""; }
  return m; }

/* ---------- trial form ---------- */
/* the request details on the administration card, in the page language, without repeating what the card already shows */
function trialMsgHtml(msg){ const ar=lang==="ar";
  const names={"Student gender":ar?"الجنس":"Gender","Class appointment":ar?"الموعد المطلوب":"Preferred time","Country of origin":ar?"بلد الأصل":"Country of origin"};
  const lines=String(msg||"").replace(/\nNotes:[\s\S]*$/,"").split("\n").filter(l=>!/^(Country of residence|Contact method|Site language):/.test(l))
    .map(l=>{ const m=l.match(/^([^:]+):\s*(.*)$/); if(!m||!names[m[1]]) return esc(l); const v=!ar&&m[1]==="Student gender"?(m[2]==="أنثى"?"Female":"Male"):m[2]; return `${names[m[1]]}: <bdi>${esc(v)}</bdi>`; }).filter(Boolean);
  return lines.length?`<p>${lines.join("<br>")}</p>`:""; }
function trialDetails(f,form){ const notes=String(f.get("notes")||"").trim();
  return [`Country of residence: ${f.get("residence_country")||"-"}`,
 `Student gender: ${f.get("student_gender")==="female"?"أنثى":"ذكر"}`,
 ...(f.get("origin_country")?[`Country of origin: ${f.get("origin_country")}`]:[]),
`Contact method: ${methodName(methodOf(f.get("contact_method")))||"-"}`,`Site language: ${lang}`,`Class appointment: ${fmtTrialTime(f.get("times"))||"-"}`,`TimeZoneID: ${(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"-";}catch(_){return "-";}})()}`,
 ...(notes?[`Notes: ${notes}`]:[])].join("\n"); }
/* v196: the trial form's class time is a real date+time picker.
   The stored value is a readable date instead of the raw picker string. */
function fmtTrialTime(v){ if(!v) return ""; const d=new Date(v); if(isNaN(d)) return String(v);
  try{ return d.toLocaleString(lang==="ar"?"ar-EG":"en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric",hour:"numeric",minute:"2-digit"}); }catch(_){ return String(v); } }
/* v250: لا قيود على موعد الحصة — الزائر يختار أي يوم وأي وقت دون رسالة «أدخل قيمة صالحة» */
/* v252: كل حقل تاريخ ووقت يظهر تحته الموعد بصيغة مفهومة: الخميس ٣١ ديسمبر ٢٠٢٦، ٩:٢٠ م */
/* v265 (Abu Aisha 2026-12-31 «بدون أي قيود في أي مكان»): every date/time
   field on the site — trial booking, scheduling, admin, teacher, student —
   accepts any date and any time, past or future, with no min, no max, no
   step, no required flag and no native validation bubble. */
const DATE_SEL='input[type="datetime-local"],input[type="date"],input[type="time"],input[type="month"],input[type="week"]';
function stripDateLimits(root){
  try{
    (root&&root.querySelectorAll?root:document).querySelectorAll(DATE_SEL).forEach(el=>{
      try{
        el.removeAttribute("min"); el.removeAttribute("max"); el.removeAttribute("step"); el.removeAttribute("required");
        el.min=""; el.max=""; el.step="any"; el.required=false;
        el.disabled=false; el.removeAttribute("disabled"); el.readOnly=false; el.removeAttribute("readonly");
        if(el.type==="date"||el.type==="time"||el.type==="datetime-local"){ el.setCustomValidity(""); }
      }catch(_){}
    });
  }catch(_){}
}
window.__stripDateLimits=stripDateLimits;
document.addEventListener("focusin",e=>{ const el=e.target; if(el&&el.matches&&el.matches(DATE_SEL)){ stripDateLimits(el.parentElement||document); } },true);
document.addEventListener("click",e=>{ const el=e.target; if(el&&el.matches&&el.matches(DATE_SEL)){ stripDateLimits(el.parentElement||document); } },true);
try{
  new MutationObserver(()=>{ stripDateLimits(document); }).observe(document.documentElement,{childList:true,subtree:true});
}catch(_){}
setTimeout(()=>stripDateLimits(document),0);
setTimeout(()=>stripDateLimits(document),800);
setTimeout(()=>stripDateLimits(document),2500);
function wireDatePreviews(scope){
  (scope||document).querySelectorAll('input[type="datetime-local"]').forEach(el=>{
    /* v252: لا تعطيل ولا انتظار لحقل آخر — يختار الموعد فورًا */
    /* v265 (Abu Aisha 2026-12-31 «يختار بحرية اللي عاوزه — امبارح بكره أي وقت»):
       zero constraints on every date/time field: no min, no max, no step, never
       required, never disabled — even a past date is accepted without a bubble. */
    try{ el.disabled=false; el.removeAttribute('disabled'); el.readOnly=false; el.removeAttribute('readonly');
      el.removeAttribute('min'); el.removeAttribute('max'); el.removeAttribute('step');
      el.min=""; el.max=""; el.step="any"; el.required=false; el.removeAttribute('required'); }catch(_){}
    if(el.dataset.dtWired) { const old=el.parentElement.querySelector('[data-dt-preview]'); if(old) old.textContent=el.value?fmtTrialTime(el.value):""; return; }
    el.dataset.dtWired="1";
    const show=()=>{ let n=el.parentElement.querySelector('[data-dt-preview]');
      if(!n){ n=document.createElement('small'); n.setAttribute('data-dt-preview','1'); n.className='muted'; n.style.display='block'; n.style.marginTop='4px'; el.parentElement.appendChild(n); }
      n.textContent=el.value?fmtTrialTime(el.value):""; };
    el.addEventListener('input',show); el.addEventListener('change',show); show();
  });
}
document.addEventListener('input',e=>{ const el=e.target; if(el&&el.type==="datetime-local") wireDatePreviews(el.parentElement); },true);
document.addEventListener('change',e=>{ const el=e.target; if(el&&el.type==="datetime-local") wireDatePreviews(el.parentElement); },true);
function trialText(){ const form=$("#trialForm"); const f=new FormData(form); const ar=lang==="ar";
  const notes=String(f.get("notes")||"").trim();
  return (ar?"السلام عليكم، أريد حصة تجريبية مجانية.":"Assalamu alaikum, I would like a free trial class.")+"\n\n"+msgBlock(ar?"طلبي":"My request",[
    [ar?"الاسم":"Name",f.get("name")],[ar?"الجنس":"Gender",f.get("student_gender")==="female"?(ar?"أنثى":"Female"):(ar?"ذكر":"Male")],[ar?"العمر":"Age",f.get("age")],[ar?"البلد":"Country",f.get("residence_country")],
    [ar?"واتساب":"WhatsApp",fullPhone(form,"whatsapp")],[ar?"واتساب ولي الأمر":"Parent WhatsApp",fullPhone(form,"parent_whatsapp")],
    [ar?"البريد":"Email",f.get("email")],[ar?"الدورة":"Course",f.get("course")],[ar?"الموعد المناسب":"Preferred time",fmtTrialTime(f.get("times"))],
    [ar?"وسيلة التواصل":"Contact method",methodName(methodOf(f.get("contact_method")))],[ar?"المعلم":"Teacher",f.get("teacher_gender")==="male"?(ar?"معلم":"Male"):f.get("teacher_gender")==="female"?(ar?"معلمة":"Female"):""]]); }
async function saveTrial(){ const form=$("#trialForm"); const f=new FormData(form);
  const row={name:f.get("name"),age:Number(f.get("age")),country:f.get("residence_country")||null,course:null,teacher_gender:f.get("teacher_gender")||"any",contact_method:methodOf(f.get("contact_method")),email:f.get("email")||null,whatsapp:fullPhone(form,"whatsapp")||null,message:trialDetails(f,form)};
  let note=t().trialSaved+" "+contactNoteText(methodOf(f.get("contact_method")));
  if(DEMO){ const d=demoDb(); d.trials.unshift({id:"t"+Date.now(),...row,created_at:new Date().toISOString()}); demoSave(d); }
  else {
    // Client-generated id: anon can insert but not select the row back, and
    // the confirmation function verifies this id + email against the DB row.
    const trialId=(crypto.randomUUID?crypto.randomUUID():null);
    const {error:insErr}=await sb.from("trial_requests").insert(trialId?{id:trialId,...row}:row);
    if(insErr) throw insErr;
  }
  $("#trialNote").textContent=note; }
/* a sent booking leaves nothing behind for the next person */
function clearSentForm(form){ form.reset();
  form.querySelectorAll("[data-country-code]").forEach(sel=>{ delete sel.dataset.iso; sel.innerHTML=""; }); buildCountryCodes(); }
let trialSending=false;
$("#trialForm").onsubmit=async e=>{ e.preventDefault(); if(trialSending) return;
  if(!requireContactMethod(e.target,$("#trialNote"))) return; trialSending=true;
  try{ await saveTrial(); }catch(err){ $("#trialNote").textContent=(lang==="ar"?"تعذّر حفظ الحجز: ":"Could not save your booking: ")+err.message; trialSending=false; return; }
  const url=`https://wa.me/${CFG.WHATSAPP}?text=${encMsg(trialText())}`;
  window.open(url,"_blank");
  const again=document.createElement("a"); again.className="btn outline"; again.href=url; again.target="_blank"; again.rel="noopener";
  again.textContent=lang==="ar"?"لم يُفتح واتساب؟ اضغط هنا":"WhatsApp did not open? Tap here";
  $("#trialNote").append(document.createElement("br"),again);
  clearSentForm(e.target); trialSending=false; };
$("#trialEmail").onclick=async()=>{ if(!$("#trialForm").reportValidity()) return;
  let saved=true; try{ await saveTrial(); }catch(err){ saved=false; console.warn(err); }
  location.href=brandHref(`mailto:${CFG.EMAIL}?subject=${encodeURIComponent(lang==="ar"?"طلب حصة تجريبية مجانية — أكاديمية رتل القرآن":"Free trial class — Rattil Quran Academy")}&body=${encMsg(trialText())}`);
  if(saved) clearSentForm($("#trialForm")); };

/* v205: متابعة مجانية لفترة محدودة — a short sign-up that lands in the admin's trial list */
document.addEventListener("submit",async e=>{
  /* v322: this used to keep the true/false result of the id test instead of the form
     element, so new FormData(form) threw and «سجّل في المتابعة المجانية» never sent. */
  const form=e.target; if(!form||form.id!=="freeFollowForm") return;
  e.preventDefault();
  const f=new FormData(form), note=document.getElementById("ffNote");
  const ar=lang==="ar";
  const name=String(f.get("name")||"").trim(), wa=fullPhone(form,"whatsapp")||null, email=String(f.get("email")||"").trim();
  const dialSel=form.querySelector('[name="whatsapp_country"]'); const dial=dialSel?String(dialSel.value||"").trim():"";
  if(!name||!wa||(dialSel&&!dial)){ if(note){ note.dataset.ffMsg="need"; note.textContent=ar?"اكتب اسمك واختر كود الدولة ورقم واتساب":"Enter your name, choose your country code and WhatsApp number"; } return; }
  const btn=form.querySelector('button[type="submit"]'); if(btn) btn.disabled=true;
  const row={name,age:null,country:null,course:null,teacher_gender:"any",contact_method:"meet",email:email||null,whatsapp:wa,
    message:"متابعة مجانية لفترة محدودة — Free follow-up for a limited time"+(email?" | "+email:"")};
  try{
    if(DEMO){ const d=demoDb(); d.trials.unshift({id:"ff"+Date.now(),...row,created_at:new Date().toISOString()}); demoSave(d); }
    else { const {error}=await sb.from("trial_requests").insert(row); if(error) throw error; }
    if(note){ note.dataset.ffMsg="ok"; note.textContent=ar?"تم التسجيل ✓ سنتواصل معك على واتساب.":"Registered ✓ We will contact you on WhatsApp."; }
    const msg=(ar?"السلام عليكم، أريد المتابعة المجانية لفترة محدودة.":"Assalamu alaikum, I would like the free follow-up for a limited time.")+"\n\n"+(ar?"الاسم: ":"Name: ")+name+"\n"+(ar?"واتساب: ":"WhatsApp: ")+wa+(email?"\n"+(ar?"البريد: ":"Email: ")+email:"");
    window.open(`https://wa.me/${CFG.WHATSAPP}?text=${encMsg(msg)}`,"_blank");
    form.reset();
  }catch(err){ if(note){ note.dataset.ffMsg="err"; note.dataset.ffErr=String(err.message||err); note.textContent=(ar?"تعذّر التسجيل: ":"Could not register: ")+(err.message||err); } }
  finally{ if(btn) btn.disabled=false; }
});
$("#subscribeForm").onsubmit=async e=>{ e.preventDefault(); const f=new FormData(e.target);
  const note=$("#subNote"), err=$("#subError"); err.textContent="";
  if(!requireContactMethod(e.target,err)) return;
  const sendBtn=e.target.querySelector('button[type="submit"]'), receipt=$("#subReceipt").hidden?null:f.get("receipt");
  sendBtn.disabled=true;
  const wa=window.open("","_blank"); /* opened on the tap itself, or phones block it after the saving */
  try{
    const receiptPath=receipt&&receipt.size?await uploadReceipt(receipt):"";
    if(!DEMO){ const {error}=await sb.from("subscription_requests").insert({
      name:f.get("name"),email:f.get("email"),whatsapp:fullPhone(e.target,"whatsapp"),country:f.get("country"),
      course:f.get("course"),plan:f.get("plan")+(fullPhone(e.target,"parent_whatsapp")?` | parent_whatsapp:${fullPhone(e.target,"parent_whatsapp")}`:"")+(receiptPath?` | receipt:${receiptPath}`:""),teacher_gender:f.get("teacher_gender")||"any",contact_method:methodOf(f.get("contact_method"))}); if(error) throw error; }
    const url=`https://wa.me/${CFG.WHATSAPP}?text=${encMsg(subMessage(e.target,!!receiptPath))}`;
    if(wa) wa.location.href=url;
    note.innerHTML=`<div class="card"><strong>${t().subDone}</strong><br><a class="btn outline" href="${url}" target="_blank" rel="noopener">${lang==="ar"?"لم يُفتح واتساب؟ اضغط هنا":"WhatsApp did not open? Tap here"}</a></div>`;
    clearSentForm(e.target); syncReceipt(); renderPayBox();
    note.scrollIntoView({behavior:"smooth"});
  }catch(ex){ if(wa) wa.close(); err.textContent=ex.message; }
  sendBtn.disabled=false; };
$("#teacherForm").onsubmit=async e=>{ e.preventDefault(); const f=new FormData(e.target);
  const note=$("#teacherNote"), err=$("#teacherError"); err.textContent="";
  try{
    const name=String(f.get("name")||"").trim(), email=String(f.get("email")||"").trim(),
      whatsapp=String(f.get("whatsapp")||"").trim(),
      certificates=String(f.get("certificates")||"").trim(),
      age=Number(f.get("age")), qualification=String(f.get("qualification")||"").trim(), ijazah=String(f.get("has_ijazah")||"");
    if(!name||!email||!whatsapp||!certificates||!qualification||!ijazah||!(age>=16&&age<=99))
      throw new Error(lang==="ar"?"املأ الخانات السبع كلها: الاسم، البريد الإلكتروني، واتساب، الشهادات والدورات، العمر، المؤهل، الإجازة.":"Please fill in all seven fields: name, email, WhatsApp, certificates & courses, age, qualification, and Ijazah.");
    const files=await uploadTeacherFiles(e.target,note);
    if(!DEMO){
      const {error}=await sb.from("teacher_applications").insert({
        name,email,whatsapp,
        about:`Certificates & courses: ${certificates}\nAge: ${age}\nQualification: ${qualification}\nIjazah: ${ijazah}${files.map(p=>"\nFile: "+p).join("")}`});
      if(error) throw error;
    }
    note.textContent=t().tDone; e.target.reset();
  }catch(ex){ err.textContent=ex.message; } };
(async()=>{
  /* Each init step is isolated: a failure in one (e.g. language rendering)
     must never stop session restore — that previously left a signed-in
     admin looking signed out after every reload. */
  try{ applyLang(); }catch(_){}
  try{ if(!VIEW_AS) showPhoto(); }catch(_){}
  /* Restore the session before loading settings: a settings query first
     races Supabase auth initialization and can make getSession() miss
     the stored session, showing the public page as if signed out. */
  try{ await restoreSession(); }catch(_){}
  /* v214: settings must be in memory before anything renders. When the admin
     panel painted first, its switches showed defaults and the next save wrote
     those defaults back — that is why the settings seemed to reset. */
  try{ await loadSettings(); }catch(_){}
  try{ if(VIEW_AS) await enterViewAs(); else if(me) resumeView(); else showPublic(); }catch(_){ if(VIEW_AS) document.body.textContent=""; }
})();


let readerFont=30, showTrans=null, showTranslit=null, readerData=null;
async function loadSurahList(){
  const sel=document.getElementById("readerSurah"); if(!sel) return;
  try{
    const r=await fetch("https://api.alquran.cloud/v1/surah"); const j=await r.json();
    sel.innerHTML=j.data.map(x=>`<option value="${x.number}">${x.number}. ${lang==="ar"?x.name:x.englishName} (${x.numberOfAyahs} ${t().versesWord})</option>`).join("");
  }catch(e){ sel.innerHTML=[1,112,113,114].map(n=>`<option value="${n}">${t().surahWord} ${n}</option>`).join(""); }
  sel.value=localStorage.getItem("turjuman-surah")||"1";
  sel.onchange=()=>{localStorage.setItem("turjuman-surah",sel.value);loadReader();};
  loadReader();
}
async function loadReader(){
  const sel=document.getElementById("readerSurah"); const box=document.getElementById("readerVerses");
  box.innerHTML=`<p class="muted">${t().loadingVerses}</p>`;
  try{
    const r=await fetch(`https://api.alquran.cloud/v1/surah/${sel.value}/editions/quran-uthmani,en.sahih,en.transliteration,ar.alafasy`);
    const j=await r.json(); readerData=j.data; renderReader();
  }catch(e){ box.innerHTML=`<p class="error">${t().loadVersesError}</p>`; }
}
function renderReader(){
  if(!readerData) return;
  const [ar,tr,tl,audio]=readerData;
  const mem=JSON.parse(localStorage.getItem("turjuman-memorized")||"{}");
  document.getElementById("readerVerses").innerHTML=ar.ayahs.map((v,i)=>{
    const key=ar.number+":"+v.numberInSurah;
    return `<div class="card verse-card" id="verse-${v.numberInSurah}" style="margin-bottom:10px">
      <div class="verse-text" lang="ar" dir="rtl" style="font-size:${readerFont}px;line-height:1.9;text-align:right">${v.text} <span class="chip">${v.numberInSurah}</span></div>
      ${(showTranslit??lang!=="ar")?`<p class="muted" dir="ltr"><em>${tl.ayahs[i].text}</em></p>`:""}
      ${(showTrans??lang!=="ar")?`<p dir="ltr">${tr.ayahs[i].text}</p>`:""}
      <div class="row">
      <button class="btn gold small" type="button" onclick="playVerse(${i})">${t().listenRepeat}</button>
      <button class="btn small" type="button" onclick="toggleMemorized('${key}')">${mem[key]?t().memorizedLabel:t().markMemorized}</button>
      </div></div>`;}).join("");
}
window.toggleMemorized=async key=>{
  const mem=JSON.parse(localStorage.getItem("turjuman-memorized")||"{}");
  mem[key]=!mem[key]; localStorage.setItem("turjuman-memorized",JSON.stringify(mem)); renderReader();
  try{ if(sb&&me){ const [surah,ayah]=key.split(":").map(Number);
    await sb.from("memorization_progress").upsert({student_id:me.id,surah_number:surah,ayah_number:ayah,status:mem[key]?"memorized":"in_progress",mastery_score:mem[key]?100:50,repetition_count:1,last_reviewed_at:new Date().toISOString(),next_review_at:new Date(Date.now()+864e5).toISOString()},{onConflict:"student_id,surah_number,ayah_number"}); } }catch(e){}
};
window.playVerse=i=>{
  const audio=document.getElementById("readerAudio");
  let left=Number(document.getElementById("repeatCount").value||1);
  document.querySelectorAll(".verse-card").forEach(c=>c.style.outline="");
  const card=document.getElementById("verse-"+(i+1)); if(card){card.style.outline="3px solid #E39A2D";card.scrollIntoView({behavior:"smooth",block:"center"});}
  const sn=String(readerData[0].number).padStart(3,"0"), an=String(i+1).padStart(3,"0"); audio.src=`https://everyayah.com/data/Alafasy_128kbps/${sn}${an}.mp3`; audio.onerror=()=>{audio.src=readerData[3].ayahs[i].audio;audio.load();audio.play().catch(()=>{});};
  audio.playbackRate=Number(document.getElementById("readerSpeed").value||1);
  audio.onended=()=>{ if(--left>0){ audio.currentTime=0; audio.play(); } };
  audio.load(); const pr=audio.play(); if(pr&&pr.catch) pr.catch(()=>{ audio.controls=true; audio.scrollIntoView({behavior:"smooth"}); alert(t().pressPlay); });
};
document.addEventListener("DOMContentLoaded",()=>{
  if("serviceWorker" in navigator){
  /* v220: register a NEW worker file so a device stuck on an old worker always
     fetches and installs this one; it clears every old cache on activation */
  navigator.serviceWorker.register("/sw-v2.js?v=220").catch(()=>{});
  navigator.serviceWorker.getRegistration().then(r=>{ if(r) r.update().catch(()=>{}); }).catch(()=>{});
  /* v207: when a new release takes over, reload once so the tab runs the new code */
  let swReload=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
    if(swReload||!navigator.serviceWorker.controller) return; swReload=true; location.reload(); });
};
  const sel=document.getElementById("readerSurah"); if(!sel) return;
  loadSurahList();
  document.getElementById("toggleTrans").onclick=()=>{showTrans=!(showTrans??lang!=="ar");renderReader();};
  document.getElementById("toggleTranslit").onclick=()=>{showTranslit=!(showTranslit??lang!=="ar");renderReader();};
  document.getElementById("fontPlus").onclick=()=>{readerFont=Math.min(48,readerFont+3);renderReader();};
  document.getElementById("fontMinus").onclick=()=>{readerFont=Math.max(20,readerFont-3);renderReader();};
  document.querySelectorAll(".quiz-opt").forEach(b=>b.onclick=()=>{
    document.getElementById("quizMsg").textContent=b.dataset.ok==="1"?say("Correct! Baa — one dot below. Well done."):say("Try again — look at the dots under the letter.");});
});

document.addEventListener("DOMContentLoaded",()=>{
  const phrases=["Repeat the verse slowly.","Watch the kasrah (short i sound).","Excellent, may Allah bless you.","Listen to the reciter and repeat.","Slow down a little and read clearly."];
  const pr=document.getElementById("phraseRow"); if(!pr) return;
  if(pr) pr.innerHTML=phrases.map(x=>`<button class="btn small phrase" type="button">${x}</button>`).join("");
  localizeStatic();
  document.querySelectorAll(".phrase").forEach(b=>b.onclick=async()=>{
    try{await navigator.clipboard.writeText(b.textContent);document.getElementById("phraseMsg").textContent=say("Copied: ")+b.textContent;}catch(e){}});
  let rec,chunks=[];
  const rs=document.getElementById("recStart"), rp=document.getElementById("recStop"), rm=document.getElementById("recMsg");
  const recSay=t=>{if(rm)rm.textContent=say(t);};
  if(rs) rs.onclick=async()=>{
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined"){
      recSay("Recording is not supported in this browser. Please open this page in Chrome or Edge, or send a voice note to your teacher on WhatsApp.");return;}
    recSay("Allow microphone access when your browser asks…");
    try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      rec=new MediaRecorder(stream); chunks=[];
      rec.ondataavailable=e=>chunks.push(e.data);
      rec.onstop=()=>{const blob=new Blob(chunks,{type:"audio/webm"});const url=URL.createObjectURL(blob);
        document.getElementById("recAudio").src=url;
        const dl=document.getElementById("recDownload"); dl.href=url; dl.classList.remove("hidden");
        stream.getTracks().forEach(t=>t.stop()); recSay("Recording ready — listen above, or download it and send it to your teacher.");};
      rec.start(); rs.disabled=true; rp.disabled=false; recSay("Recording… tap Stop when you finish.");
    }catch(e){ recSay("Microphone permission was not given, so recording did not start. Allow the microphone in your browser settings and try again, or send a voice note to your teacher on WhatsApp."); }};
  if(rp) rp.onclick=()=>{ if(rec&&rec.state!=="inactive") rec.stop(); rs.disabled=false; rp.disabled=true; };
});

async function loadFinance(){
  const box=document.getElementById("finSummary"); if(!box||!sb) return;
  try{
    const {data:rows}=await sb.from("finance_records").select("*").order("created_at",{ascending:false}).limit(200);
    const {data:settings}=await sb.from("teacher_pay_settings").select("*");
    const inn=(rows||[]).filter(r=>r.record_type==="student_payment").reduce((a,r)=>a+Number(r.amount),0);
    const out=(rows||[]).filter(r=>r.record_type==="teacher_payout").reduce((a,r)=>a+Number(r.amount),0);
    const soon=(rows||[]).filter(r=>r.due_date && new Date(r.due_date)<=new Date(Date.now()+7*864e5));
    box.innerHTML=`<p><strong>Money in:</strong> $${inn.toFixed(2)} · <strong>Paid out to teachers:</strong> $${out.toFixed(2)} · <strong>Balance:</strong> $${(inn-out).toFixed(2)}</p>
    <p><strong>Due within 7 days / overdue:</strong> ${soon.length}</p>
    <p><strong>Teacher pay systems:</strong> ${(settings||[]).map(x=>`${x.pay_type} = ${x.pay_value}`).join(" · ")||"none set yet"}</p>
    ${(rows||[]).slice(0,10).map(r=>`<div data-fin-row>${r.record_type==="student_payment"?"⬇ In":"⬆ Out"} $${Number(r.amount).toFixed(2)} — ${esc(r.note||"")} ${r.due_date?"· due "+r.due_date:""} <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-fin="${esc(r.id)}">🗑 ${lang==="ar"?"حذف":"Delete"}</button></div>`).join("")}`;
    box.querySelectorAll("[data-delete-fin]").forEach(b=>b.onclick=async()=>{
      const ar=lang==="ar";
      if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=ar?"⚠ اضغط مرة أخرى للحذف النهائي":"⚠ Click again to delete permanently";
        setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent="🗑 "+(ar?"حذف":"Delete"); } },5000); return; }
      delete b.dataset.armed; b.disabled=true; b.textContent=ar?"جارٍ الحذف…":"Deleting…";
      try{
        try{ const fr=(await sb.from("finance_records").select("*").eq("id",b.dataset.deleteFin)).data||[]; if(fr.length) await trashAdd("finance",(lang==="ar"?"سجل مالي":"Finance record"),"finance_records",fr); }catch(_){}
        const {data:del,error}=await sb.from("finance_records").delete().eq("id",b.dataset.deleteFin).select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(ar?"لم يتم الحذف: لا صلاحية أو السجل غير موجود":"Not deleted: no permission or record not found");
        loadFinance();
      }catch(err){ b.disabled=false; b.textContent="🗑 "+(ar?"حذف":"Delete"); alert((ar?"تعذّر حذف سجل المالية: ":"Could not delete finance record: ")+err.message); }
    });
  }catch(e){ box.textContent="Finance tables are being set up."; }
}
document.addEventListener("click",async e=>{
  const cp=e.target.closest&&e.target.closest("[data-copy-link-msg]");
  if(cp){ const text=decodeURIComponent(cp.dataset.copyLinkMsg||"");
    try{ await navigator.clipboard.writeText(text); }
    catch(_){ const ta=document.createElement("textarea"); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(__){} ta.remove(); }
    const old=cp.textContent; cp.textContent=lang==="ar"?"تم النسخ ✓":"Copied ✓"; setTimeout(()=>{cp.textContent=old;},2000); return; }
  const tf=e.target.closest&&e.target.closest("[data-tform]");
  if(tf){ teacherFormAction(tf.dataset.tform); return; }
  const fl=e.target.closest&&e.target.closest("[data-tfile]");
  if(fl){ openTeacherFile(fl.dataset.tfile); return; }
  if(e.target.closest&&e.target.closest("[data-admin-back]")){ adminBack(); return; }
  const grp=e.target.closest&&e.target.closest("[data-admin-group]");
  if(grp){ const g=grp.dataset.adminGroup;
    showAdmin(g==="books"?"books":"g:"+g); return; }
  const nav=e.target.closest&&e.target.closest("[data-admin-nav]");
  if(nav){ const k=nav.dataset.adminNav; adminNavKey=k; markAdmin(k);
    ["templatesCard","recordsCard","guideCard"].forEach(id=>document.getElementById(id)?.classList.add("hidden"));
    selectedStudent=null; const det=document.getElementById("studentDetail"); if(det) det.innerHTML="";
    document.querySelectorAll("[data-admin-nav]").forEach(x=>x.classList.toggle("active",x.dataset.adminNav===k)); document.querySelectorAll("[data-admin-sec]").forEach(el=>el.classList.toggle("hidden",!secsOf(k).includes(el.dataset.adminSec)));
    if(ADMIN_STUDENT_LIST) ADMIN_STUDENT_LIST(k);
    if(k==="data"){const b=document.getElementById("dataBtn"); if(b) b.click();}
    if(k==="tpl"){const b=document.getElementById("tplBtn"); if(b) b.click();}
    if(k==="guide"){const b=document.getElementById("guideBtn"); if(b) b.click();}
    if(k==="trash") renderTrash();
    if(k==="board") renderAdminBoard();
    const el=document.querySelector(`[data-admin-sec="${k}"]`); if(el) el.scrollIntoView({behavior:"smooth",block:"start"});
    return; }
  if(e.target.id==="dueCalc"){
    const lessons=Number(document.getElementById("dueLessons").value||0), mins=Number(document.getElementById("dueMins").value||30);
    const paid=Number(document.getElementById("duePaid").value||0), ded=Number(document.getElementById("dueDeduct").value||0);
    const type=document.getElementById("payType").value, val=Number(document.getElementById("payValue").value||0);
    let gross= type==="percent" ? paid*val/100 : type==="fixed_lesson" ? lessons*val : val;
    const net=Math.max(0,gross-ded), hours=(lessons*mins/60).toFixed(1);
    document.getElementById("dueResult").innerHTML=`عدد الساعات هذا الشهر: <strong>${hours} ساعة</strong> (${lessons} حصة) · المستحق قبل الخصم: <strong>$${gross.toFixed(2)}</strong> · خصومات: <strong>$${ded.toFixed(2)}</strong> (${esc(document.getElementById("dueReason").value)}) · <strong>الصافي المستحق: $${net.toFixed(2)}</strong>`;
    const amt=document.getElementById("finAmount"); if(amt) amt.value=net.toFixed(2);
    const note=document.getElementById("finNote"); if(note) note.value=`${lessons} lessons · ${hours}h · deduct $${ded} (${document.getElementById("dueReason").value})`;
  }
  if(e.target.id==="paySave"&&sb){
    const teacher_id=document.getElementById("payTeacher").value;
    if(!teacher_id){alert("No teacher yet.");return;}
    const {error}=await sb.from("teacher_pay_settings").upsert({teacher_id,pay_type:document.getElementById("payType").value,pay_value:Number(document.getElementById("payValue").value||0),updated_at:new Date().toISOString()},{onConflict:"teacher_id"});
    alert(error?error.message:"Pay system saved."); loadFinance();
  }
  if(e.target.id==="finSave"&&sb){
    const {error}=await sb.from("finance_records").insert({record_type:document.getElementById("finType").value,person_id:document.getElementById("finPerson").value,amount:Number(document.getElementById("finAmount").value||0),due_date:document.getElementById("finDue").value||new Date(Date.now()+30*864e5).toISOString().slice(0,10),note:document.getElementById("finNote").value});
    alert(error?error.message:"Recorded."); loadFinance();
  }
});
setInterval(()=>{ if(document.getElementById("finSummary")&&!document.getElementById("finSummary").dataset.loaded){document.getElementById("finSummary").dataset.loaded=1;loadFinance();} },1500);

document.addEventListener("DOMContentLoaded",()=>{
  const g=document.getElementById("homeNavGrid"); if(!g) return;
  g.innerHTML=HOME_NAV.map(([ic,ar,en,id])=>`<button type="button" class="card" data-home-nav="${id}" style="position:relative;text-align:center;cursor:pointer;font-size:18px"><img src="${ic}" alt="" style="width:100%;height:130px;object-fit:cover;border-radius:12px;margin-bottom:10px"><strong>${lang==="ar"?ar:en}${cardLight()}</strong>${id==="subscribe"&&SITE_SETTINGS.free_followup==="on"?`<span class="free-sticker">${lang==="ar"?"مجانًا لفترة محدودة":"Free for a limited time"}</span>`:""}</button>`).join("");
  /* v110: each button opens its own page showing only its content */
  const back=document.createElement("div"); back.className="panel-back hidden";
  back.innerHTML='<button type="button"><span class="b-en">\u2190 Back to menu</span><span class="b-ar">\u2192 رجوع للقائمة</span></button>';
  const pub=document.getElementById("publicView"); pub.prepend(back);
  const panelOf=hash=>{ const el=hash.length>1&&document.getElementById(hash.slice(1)); return el&&el.dataset.panel; };
  let current=null;
  const route=()=>{ const id=panelOf(location.hash)||null, was=current; current=id;
    [...pub.children].forEach(el=>{ if(el===back) return;
      if(el.dataset.panel) el.classList.toggle("hidden",el.dataset.panel!==id);
      else el.classList.toggle("page-off",!!id); });
    back.classList.toggle("hidden",!id);
    document.querySelectorAll("[data-home-nav]").forEach(x=>x.classList.remove("active","pressed"));
    /* the sign-in page shows the two fields straight away */
    if(id==="login"&&!me&&!$("#loginDialog").open) openLogin();
    if(id) window.scrollTo(0,0);
    else if(was) document.getElementById("homeNav").scrollIntoView({block:"start"}); };
  const open=hash=>{ if(panelOf(hash)===current) return window.scrollTo(0,0);
    history.pushState({panel:((history.state&&history.state.panel)||0)+1},"",hash); route(); };
  const goHome=()=>{ history.pushState(null,"",location.pathname+location.search); route(); };
  back.addEventListener("click",()=>{ const n=history.state&&history.state.panel; if(n) history.go(-n); else goHome(); });
  /* v111: the header logo takes you back to the site's home, from any page */
  document.querySelector(".topbar .brand").addEventListener("click",e=>{ e.preventDefault(); showPublic();
    if(current||location.hash) goHome(); window.scrollTo(0,0); });
  /* v113: a touched button comes alive, then its page opens */
  let waiting=false;
  g.addEventListener("click",e=>{ const b=e.target.closest("[data-home-nav]"); if(!b||waiting) return;
    if(!b.classList.contains("alive")) b.classList.add("alive");
    waiting=true; const calm=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(()=>{ waiting=false; open("#"+b.dataset.homeNav); },calm?0:620); });
  document.addEventListener("click",e=>{ const a=e.target.closest('a[href^="#"]'); if(!a) return;
    const hash=a.getAttribute("href"); if(hash.length<2) return;
    if(panelOf(hash)){ e.preventDefault(); open(hash); return; }
    const el=document.getElementById(hash.slice(1));
    if(current&&el&&pub.contains(el)){ e.preventDefault(); goHome(); el.scrollIntoView({block:"start"}); } });
  if("scrollRestoration" in history) history.scrollRestoration="manual";
  window.addEventListener("popstate",route); window.addEventListener("hashchange",route); route();
});

/* v78: rotating adhkar where the fixed "Share the Academy" button was.
   Four adhkar only (Abu Aisha, 2026-12-28),
   Arabic or English following the chosen site language, no sound.
   Display only: pointer-events none so it never blocks buttons. */
const ADHKAR=[
  {ar:"سبحان الله",en:"SubhanAllah",meaning:"Glory be to Allah"},
  {ar:"الحمد لله",en:"Alhamdulillah",meaning:"All praise is due to Allah"},
  {ar:"الله أكبر",en:"Allahu Akbar",meaning:"Allah is the Greatest"},
  {ar:"أستغفر الله",en:"Astaghfirullah",meaning:"I seek Allah's forgiveness"}
];
/* v116: the four adhkar run as one strip at the very top of the page, moving right to left. */
function syncAdhkar(){
  const box=document.getElementById("adhkarBox"); if(!box) return;
  const ar=lang==="ar";
  box.setAttribute("aria-label",ar?"أذكار":"Adhkar");
  const items=copy=>ADHKAR.map(d=>`<span class="adhkar-item"${copy?' aria-hidden="true"':""} dir="${ar?"rtl":"ltr"}">${ar?`<b>${d.ar}</b>`:`<b>${d.en}</b><small>${d.meaning}</small>`}</span><i aria-hidden="true">۞</i>`).join("");
  /* two identical halves, each wider than any screen, so the loop has no gap */
  const half=n=>items(n>0)+items(true)+items(true);
  box.innerHTML=`<div class="adhkar-track"><div class="adhkar-half">${half(0)}</div><div class="adhkar-half" aria-hidden="true">${half(0)}</div></div>`;
  const w=box.querySelector(".adhkar-half").offsetWidth;
  if(w) box.firstElementChild.style.animationDuration=(w/55).toFixed(1)+"s";
}
document.addEventListener("DOMContentLoaded",()=>{
  if(document.getElementById("adhkarBox")) return;
  const box=document.createElement("div"); box.id="adhkarBox"; box.dir="ltr";
  document.body.prepend(box);
  syncAdhkar();
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(syncAdhkar);
});

/* v106: keep the press colour visible for a moment on quick taps */
(function(){const off=b=>setTimeout(()=>b.classList.remove("pressed"),300);
document.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest("[data-home-nav]"); if(!b) return; b.classList.add("pressed");
  const end=()=>{off(b);document.removeEventListener("pointerup",end);document.removeEventListener("pointercancel",end);};
  document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end);});})();

/* v113: tiles and contact icons move when touched */
document.addEventListener("pointerdown",e=>{ const b=e.target.closest&&e.target.closest("[data-home-nav],.ce"); if(!b) return;
  b.classList.remove("alive"); void b.offsetWidth; b.classList.add("alive");
  clearTimeout(b._alive); b._alive=setTimeout(()=>b.classList.remove("alive"),900); });

/* keep the light line on the button's frame at any button size */
document.querySelectorAll(".light-wrap").forEach(w=>{ const b=w.querySelector(".book-btn"); if(!b) return;
  const fit=()=>{ const W=b.offsetWidth-2, H=b.offsetHeight-2; if(W<=0||H<=0) return;
    w.querySelectorAll(".light-line rect").forEach(r=>{ r.setAttribute("width",W); r.setAttribute("height",H); r.setAttribute("rx",H/2); }); };
  fit(); if(window.ResizeObserver) new ResizeObserver(fit).observe(b); else addEventListener("resize",fit); });
/* the sign-in window closes when the visitor moves to another page */
window.addEventListener("hashchange",()=>{ const d=document.getElementById("loginDialog"); if(d&&d.open&&location.hash!=="#login") d.close(); });

/* v206: the camera badge appears only while the profile photo is pressed */
document.addEventListener("pointerdown",e=>{ const a=e.target.closest&&e.target.closest(".side-avatar"); if(!a) return;
  a.classList.add("cam-on"); clearTimeout(a._camT); a._camT=setTimeout(()=>a.classList.remove("cam-on"),1600); },true);

/* v285 (2027-01-01): «أي بيانات ممكن تتنسخ جنبها نسخ» — a copy button beside
   every email, phone number and link the administration can see. */
function cpMiniBtn(text,label){
  const b=document.createElement("button");
  b.type="button"; b.className="btn small outline cp-mini";
  b.setAttribute("aria-label",label||"copy"); b.title=label||"";
  b.textContent="📋";
  b.onclick=async ev=>{ ev.preventDefault(); ev.stopPropagation();
    let ok=false; try{ ok=await copyText(text); }catch(_){ ok=false; }
    b.textContent=ok?"✅":"⚠"; setTimeout(()=>{ b.textContent="📋"; },1200); };
  return b;
}
function enhanceCopy(root){
  if(!root) return;
  root.querySelectorAll('[dir="ltr"],[data-copy]').forEach(el=>{
    if(el.dataset.cpDone) return;
    if(el.closest("button")) return;
    const txt=String(el.dataset.copy||el.textContent||"").trim();
    if(!txt||txt.length>140) return;
    if(!(/@/.test(txt)||/https?:\/\//.test(txt)||/^\+?[\d\s\-()]{7,}$/.test(txt))) return;
    el.dataset.cpDone="1";
    el.appendChild(cpMiniBtn(txt,lang==="ar"?"نسخ":"Copy"));
  });
}
document.addEventListener("DOMContentLoaded",()=>{
  const pc=document.getElementById("portalContent");
  if(!pc) return;
  enhanceCopy(pc);
  new MutationObserver(()=>enhanceCopy(pc)).observe(pc,{childList:true,subtree:true});
});

/* v287 (2027-01-01): the class-row buttons are handled by ONE delegated
   listener, so they keep working after any re-render and on touch screens. */
function wireSchedActions(el){ /* handled by the delegated listener below */ }
document.addEventListener("click",function(ev){
  const t=ev.target;
  const btn=t&&t.closest?t.closest("[data-sch-resched],[data-sch-save],[data-sch-del]"):null;
  if(!btn) return;
  const ar=lang==="ar";
  const host=document.getElementById("schedAdmin")||btn.closest('[data-admin-sec="schedule"]');
  if(!host) return;
  if(btn.hasAttribute("data-sch-resched")){
    ev.preventDefault();
    const p=host.querySelector('[data-sch-panel="'+btn.getAttribute("data-sch-resched")+'"]');
    if(!p) return;
    p.classList.toggle("hidden");
    if(!p.classList.contains("hidden")){ const i=p.querySelector("input"); if(i) i.focus(); }
    return;
  }
  if(btn.hasAttribute("data-sch-save")){
    ev.preventDefault();
    const id=btn.getAttribute("data-sch-save");
    const inp=host.querySelector('[data-sch-input="'+id+'"]');
    if(!inp||!inp.value){ if(inp) inp.focus(); return; }
    const old=btn.textContent; btn.disabled=true; btn.textContent=ar?"جارٍ الحفظ…":"Saving…";
    updateLesson(id,{starts_at:new Date(inp.value).toISOString()}).then(function(){ mountSchedule(host); })
      .catch(function(err){ btn.disabled=false; btn.textContent=old; alert(err.message||err); });
    return;
  }
  if(btn.hasAttribute("data-sch-del")){
    ev.preventDefault();
    const id=btn.getAttribute("data-sch-del");
    if(!btn.dataset.armed){ btn.dataset.armed="1"; btn.textContent=ar?"⚠ اضغط مرة أخرى":"⚠ Click again";
      setTimeout(function(){ if(!btn.isConnected) return; delete btn.dataset.armed; btn.textContent="🗑 "+(ar?"حذف":"Delete"); },5000); return; }
    delete btn.dataset.armed; btn.disabled=true; btn.textContent=ar?"جارٍ الحذف…":"Deleting…";
    (async function(){
      try{
        await deleteLessonRow(id);
        mountSchedule(host);
      }catch(err){ btn.disabled=false; btn.textContent="🗑 "+(ar?"حذف":"Delete"); alert(err.message||err); }
    })();
    return;
  }
},true);
