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
eyebrow:"One-to-one online lessons Â· Children & adults",heroTitle:"Learn to read the Qur'an, step by step, from zero.",
heroLead:"A personal teacher, a clear curriculum, and follow-up for the whole family.",
bookTrial:"Book a free trial class",waAdmin:"Chat with us",benefitsTitle:"Everything you need to learn the Qur'an",benefitsSub:"One-to-one live classes, a clear path from the first letter to confident recitation, and follow-up for the whole family.",ben1t:"Live one-to-one lessons",ben1d:"A personal teacher at times that suit your timezone â no recorded videos, real interaction in every class.",ben2t:"From zero, for every age",ben2d:"Noorani Qaida for children and complete beginners, with gentle lessons designed for each age group.",ben3t:"Memorization that stays",ben3d:"A steady memorization plan with structured revision, tests and progress reports you can follow.",stepsTitle:"Start in three simple steps",stepsSub:"Your first class is free â see the teaching quality yourself before you subscribe.",step1t:"Book your free trial",step1d:"Fill in the short form and choose your class appointment and contact method.",step2t:"Meet your teacher",step2d:"We assign the right teacher for your level and schedule your free 30-minute class.",step3t:"Learn & progress",step3d:"Choose your plan and follow attendance, tests and progress in your portal.",archText:"Read Â· Understand Â· Memorize",whyTitle:"Why Rattil?",vision:"About us",visionTitle:"About us",valuesLine:"Our values: mastery, gentleness, honesty and consistency.",visionText:"We teach the Qur'an to Arabs and non-Arabs in live one-to-one online classes.",missionTitle:"Our mission",missionText:"Teaching the Qur'an online to Arabs and non-Arabs through live one-to-one classes and a gradual curriculum â from Noorani Qaida to recitation, Tajweed, memorization â with continuous follow-up and parents involved in every step of progress.",valuesTitle:"Our values",valuesList:[["Mastery","Correct reading from the very first letter."],["Patience & gentleness","Every student learns at their own pace, without pressure."],["Honesty","Clear, truthful progress reports."],["Consistency","Organized revision until memorization is firm."]],
coursesTitle:"Our courses",agesTitle:"Age groups & levels",
agesLead:"Every student starts with a free level assessment and follows a curriculum designed for their age group â from complete beginners to advanced reciters.",
loginLead:"One sign-in for everyone: enter your username and password and you will go straight to your section â administration, teacher, student or parent.",loginHint:"Enter your username or email and you will go straight to your section.",
trialTitle:"Book your free trial class",fResidence:"Country of residence",fOrigin:"Country of origin (optional)",fName:"Full name",fAge:"Student age",fCountry:"Country",fCourse:"Course",fMsg:"Message (optional)",fParent:"Parent / guardian name",fLevel:"Student level",lvlZero:"Complete beginner (from zero)",lvlLetters:"Knows some letters",lvlReading:"Reads slowly",lvlFluent:"Reads well, needs Tajweed",lvlMem:"Memorizing already",fMemorized:"Memorized so far",fFocus:"Focus on",focReading:"Reading from zero",focTajweed:"Tajweed & pronunciation",focMem:"Memorization",focRev:"Revision (keeps forgetting)",focMot:"Motivation & discipline (lazy / distracted)",focArabic:"Qur'anic Arabic",fTimes:"Class appointment (day & time)",fTrialTopic:"What do you want the trial class in?",fNotes:"Notes (optional)",fTimezone:"Timezone / city",fParentNote:"Parent note about the student (level, personality, anything to focus on â e.g. lazy, shy, hyperactive, weak memory)",fTeacherPref:"I prefer to study with",prefAny:"No preference",prefMale:"Male teacher",prefFemale:"Female teacher",fStudyLang:"I prefer to study in",studyAr:"Arabic",studyEn:"English",fContactMethod:"Class contact method (choose one)",fContactChoose:"Choose Google Meet or Zoom",contactChooseRequired:"Please choose your class contact method: Google Meet or Zoom. This choice is required.",contactEmailNote:"You chose {method}. The class link will be sent to your email.",
sendWhats:"Send via WhatsApp",sendEmail:"Send via email",contactTitle:"Contact & support",email:"Email",
loginTitle:"Sign in",addMaterial:"Add educational materials",trialClassStudents:"Trial class students",currentStudents:"Current students",createLink:"Create link",contactAdmin:"Contact the administration",deleteBtn:"Delete",chooseStudent:"Choose student",materialStudent:"Student",materialKind:"Material type",matBook:"Book (PDF)",matVideoFile:"Video (file or YouTube link)",uploadMaterial:"Upload material",materialFileHint:"Book PDF, image or video file â max 20MB",noTrialStudents:"No trial class students yet.",noCurrentStudents:"No current students yet.",myMaterials:"Educational Materials",boardStudent:"Student for the whiteboard",contactAdminHint:"Contact the academy administration on WhatsApp or by email.",linkTeacher:"Link to teacher",startLessonBtn:"Start lesson",coupon:"Discount coupon (optional)",referral:"Referred by a friend? (name, optional)",teachersTitle:"Our teachers",teachersLead:"Qualified male and female Qur'an teachers for children and adults. Book your free trial and we assign the right teacher for you.",teacherMale:"Male teachers",teacherMaleText:"For boys and adult men: Noorani Qaida, Tajweed and memorization.",teacherFemale:"Female teachers",teacherFemaleText:"For girls and women: gentle one-to-one classes at times that suit your family.",teacherJoin:"Teach with us",teacherJoinText:"Are you a qualified Qur'an teacher?",testimonialsTitle:"Student reviews",testimonialsLead:"Real reviews from our students will appear here as they are received â we never publish invented reviews.",faqTitle:"Frequently asked questions",faq1q:"How does the free trial work?",faq1a:"Fill in the trial form. We contact you on WhatsApp or email, assign a teacher, and schedule your free 30-minute class on Zoom or Google Meet.",faq2q:"Who will teach my trial class?",faq2a:"We assign a qualified male or female teacher who suits the student, and we tell you the teacher's name in the confirmation message.",faq3q:"What ages do you teach?",faq3a:"Children from age 4, teenagers, adults and new Muslims, each with an age-appropriate curriculum.",faq4q:"How do I pay?",faq4a:"Monthly plans, paid by bank transfer. Choose a plan to see the bank details, fill in the form below them, attach the transfer receipt and tap the WhatsApp icon. Your classes are activated once we confirm the payment.",faq5q:"Can I reschedule a class?",faq5a:"Yes, contact us on WhatsApp before your class and we reschedule according to the academy policy.",faq6q:"Which timezones do you cover?",faq6a:"Europe, the Americas and worldwide. Tell us your preferred class appointment in the form.",joinEarly:"Teacher can join 5 minutes early; the class starts on time.",chooseTeacherList:"Choose a teacher",linkedOk:"Linked to teacher",nextLessonAt:"Next lesson",rememberMe:"Remember me â stay signed in on this device",username:"Username",password:"Password",cancel:"Cancel",backHome:"Back to website",
readerTitle:"Read, listen & repeat â Qur'an reader",readerLead:"Clear Qur'anic text with English meaning and transliteration for beginners. Listen, repeat each verse, and gradually read the Arabic letters themselves.",surahLabel:"Surah",toggleTrans:"Show / hide translation",toggleTranslit:"Show / hide transliteration",speedLabel:"Speed",slowSpeed:"Slow 0.6x",normalSpeed:"Normal",repeatLabel:"Repeat verse",readerCard1t:"1 Â· Letters & makharij",readerCard1d:"Arabic letters, their shapes and articulation points, with clear audio for every letter and vowel.",readerCard2t:"2 Â· Tajweed basics",readerCard2d:"Practical rules with visual examples: madd, ghunnah, izhar and idgham â taught step by step in English.",readerCard3t:"3 Â· Memorization & review",readerCard3d:"Repeat any verse many times, follow your progress, and review with your teacher in live Zoom or Google Meet lessons.",quickPractice:"Quick practice",whichLetter:"Which letter is this?",loadingVerses:"Loading versesâ¦",loadVersesError:"Could not load verses. Check your connection and try again.",listenRepeat:"â¶ Listen & repeat",memorizedLabel:"â Memorized",markMemorized:"Mark memorized",versesWord:"verses",surahWord:"Surah",pressPlay:"Press the play button in the audio player below the verses",footerText:"Online Qur'an classes for Arabs and non-Arabs",
why:[["Personal teacher","A live one-to-one class in your timezone."],["Step-by-step curriculum","From Noorani Qaida to Tajweed and memorization."],["Clear follow-up","Parents see attendance, tests and progress."]],
courseList:[["Noorani Qaida","Arabic letters and sounds from zero â the foundation of reading."],["Recitation & Tajweed","Read the Qur'an correctly with the rules of Tajweed."],["Memorization & Revision","Memorize with a steady plan and structured revision."],["Qur'anic Arabic","Understand the words of the Qur'an as you read."],["Qur'an for Children","Gentle, fun lessons designed for young learners."],["Islamic Basics","Prayer, duas, manners and seerah for new Muslims and children."]],
ageList:[["4â6","Little learners: letters, sounds and short surahs."],["7â9","Reading foundations and first memorization."],["10â12","Fluent reading, Tajweed basics and memorization."],["13â17","Teens: recitation, memorization and understanding."],["18+","Adults and new Muslims, from zero to fluency."]],
roles:{admin:"Administration portal",teacher:"Teacher portal",student:"Student portal",parent:"Parent portal"},
welcome:"Welcome",demoMode:"Demo mode: sample data in this browser only. Add Supabase keys in config.js to go live.",
liveMode:"Connected to the academy database.",demoHint:"Demo logins: admin / teacher / student / parent â password: demo1234",
badLogin:"Wrong username or password.",trialSaved:"Thank you! Your request was saved and WhatsApp will open to confirm.",trialEmailSent:"A booking confirmation email was sent to your inbox. Your exact class time and class link will arrive by email once your teacher is assigned.",trialEmailFailed:"Your booking was saved, but the confirmation email could not be sent automatically â we will still contact you on WhatsApp/email.",
createAccount:"Create account",role:"Role",fullName:"Full name",age:"Age",country:"Country",course:"Course",
teacher:"Teacher",parent:"Parent",genPass:"Generate password",students:"Students",users:"All accounts",trials:"Trial requests",applyTeacher:"Apply as a teacher",applyTeacherTitle:"Apply as a teacher",applyTeacherLead:"Are you a Qur'an teacher? Fill in your details and our administration will contact you.",tCertificates:"Certificates & courses",tAttach:"Required attachments",tFileCerts:"Photos of certificates",tFileCv:"CV",tFileAudio:"Short recitation recording (1-2 minutes)",tFileHint:"Up to 10 MB per file.",tAge:"Age",tQualification:"Qualification",tLanguages:"Languages you teach in",tSpecialization:"Specialization",tExperience:"Years of experience",tIjazah:"Do you hold an Ijazah?",tIjYes:"Yes",tIjNo:"No",tIjPick:"Choose",fWhatsappOne:"WhatsApp number",fTeacherPick:"Teacher",gStudent:"Student details",gContact:"Contact details",gClass:"Class details",fGender:"Gender",fGenderPick:"Choose",fGenderMale:"Male",fGenderFemale:"Female",orWord:"or",fTeacherAny:"No preference",fTeacherMale:"Male teacher",fTeacherFemale:"Female teacher",policiesTitle:"Policies",tAgeGroups:"Age groups you teach",tAvailability:"Availability (days & times, your timezone)",tAbout:"About yourself & qualifications",tCv:"Upload your CV (PDF, max 10MB)",tSubmit:"Submit application",tDone:"Application received. Thank you â we will contact you soon.",teacherApps:"Teacher applications",followUp:"Follow-up",portalAdmin:"Administration",dataBtn:"Records",newStudents:"New students",templates:"Ready messages",myLessons:"My lessons",teacherServices:"Teacher services",noStudentsYet:"No students assigned yet.",assignSend:"Assign to teacher",chooseTeacher:"Choose teacher",chooseTime:"Lesson date & time",confirmReady:"Student created and lesson scheduled. Send the confirmation:",sendWa:"Send WhatsApp confirmation",sendMail:"Send email confirmation",contactWa:"WhatsApp",contactMail:"Email",fEmail:"Email",fWhatsapp:"WhatsApp number",fStudentWhatsapp:"Student WhatsApp number",fParentWhatsapp:"Parent / guardian number (WhatsApp)",phone:"Contact phone",recordsTitle:"Account records",commitment:"Commitment",lessonsDone:"Lessons completed",lessonsCancelled:"Cancelled",hwRate:"Homework completion",avgProgress:"Avg. student progress",teacherRating:"Teacher rating",rateTeacher:"Rate your teacher",ratingNote:"Your comment (optional)",sendRating:"Send rating",ratingThanks:"Thank you, your rating was sent to the administration.",ratingsCount:"ratings",noTeacher:"No teacher assigned",studentsWith:"Students",siteSettings:"Edit site settings",setWhatsapp:"WhatsApp number (with country code, digits only)",setEmail:"Contact email",setBrandEn:"Academy name (English)",setBrandAr:"Academy name (Arabic)",setAnnouncement:"Announcement bar (optional, leave empty to hide)",saveSettings:"Save settings",settingsSaved:"Settings saved. Refresh the site to see them everywhere.",subscribe:"Subscribe & pay",subscribeTitle:"Subscribe & pay",subscribeLead:"Choose your plan to see the bank transfer details, then fill in your details and attach the transfer receipt so we can activate your classes.",plan:"Plan",subscribeBtn:"Send on WhatsApp",fReceipt:"Transfer receipt: photo or PDF (required)",payNow:"Pay now",payBank:"Or pay by bank transfer:",payLater:"We will send you the payment details on WhatsApp.",planBtn:"Subscribe now",planTrialBtn:"Book your free trial",planPayTitle:"Payment details",planWa:"Send on WhatsApp",planForm:"Fill in your details",bankTitle:"Bank transfer (IBAN)",payReceipt:"After paying, attach the receipt in the form to activate your classes.",subDone:"Your subscription request was received.",setPayLink:"Payment link (PayPal / Wise / card link)",setBank:"Bank transfer details shown to students",setPlans:"Plans (one per line: name | price)",
overview:"Overview",curriculum:"Current curriculum",homework:"Homework",level:"Level",library:"Full teacher curriculum",board:"Interactive whiteboard",materials:"Educational materials",teacherLibrary:"Teacher library",readyLessons:"Ready lessons",exams:"Exams",revision:"Revision",attendance:"Attendance & progress",notes:"Notes & homework",
add:"Add",title:"Title",status:"Status",score:"Score",date:"Date",present:"Present",absent:"Absent",note:"Note",
progress:"Overall progress",noData:"Nothing here yet.",allAges:"All age groups",assign:"Assign",save:"Save",
loginCard:"Login details to give to the person:",copy:"Copy",copied:"Copied!",active:"Active",inactive:"Inactive",
startDate:"Start date",ageGroup:"Age group",myStudents:"My students",myChildren:"My children",selectStudent:"Select a student to view their profile.",
lessons:"Lessons & schedule",startLesson:"Start lesson",startMeet:"Create link â Google Meet",startZoom:"Create link â Zoom",joinLesson:"Join lesson",joinMeet:"Join Google Meet",joinZoom:"Join Zoom",endLesson:"End lesson",lessonLive:"Lesson is live now",nextLesson:"Next lesson",noUpcoming:"No upcoming lessons scheduled.",lessonWaiting:"Waiting for the class link by email â when your teacher adds it, the join button for your chosen method will appear here.",meetStep:"1) Tap \u201cCreate link\u201d, create the meeting and copy its link. 2) Paste it here and save it. 3) Send it to the student by email or WhatsApp â your choice.",pasteMeet:"Paste meeting link",sendToStudent:"Send the link to the student",sendToStudentEmail:"Send to the student by email",sendToStudentWhatsapp:"Send to the student on WhatsApp",saveLink:"Save the class link",pasteFirst:"Paste the class link first",noStudentEmail:"No email registered for this student",noStudentWhatsapp:"No WhatsApp number registered for this student",linkSaved:"Link saved â Now send it to the student by email or WhatsApp:",meetInvalid:"Please paste a valid link for the student's chosen method.",scheduleLesson:"Schedule a lesson",lessonTitle:"Lesson title",lessonTime:"Date & time",duration:"Duration (minutes)",minutes:"min",cancelLesson:"Cancel",addCalendar:"Add to calendar",enableReminders:"Enable reminders",reminderSoon:"Reminder: your lesson starts soon",scheduled:"Scheduled",live:"Live",break:"On break",ended:"Ended",cancelled:"Cancelled",breakBtn:"â Break â pause audio & video",resumeBtn:"â¶ Resume lesson",lessonBreak:"Lesson on break â teacher will resume in a few minutes",lessonDefault:"Qur'an lesson",homeworkTitle:"Homework",homeworkDetails:"Details",dueDate:"Due date",markDone:"Mark done",done:"Done",pendingHw:"Pending",levelTitle:"Student level",curriculumProgress:"Curriculum completion",examAvg:"Exam average",attendanceRate:"Attendance",nextMilestone:"Next milestone",addToStudent:"Add to student",units:"units",lessonsCount:"lessons",added:"Added â",currentAgeGroup:"This student's age group",videoLibrary:"Qur'an & Tajweed videos",addVideo:"Add YouTube video",videoTitle:"Video title",videoUrl:"YouTube link",play:"Play",pen:"Pen",eraser:"Eraser",line:"Line",rect:"Rectangle",circle:"Circle",clearBoard:"Clear board",undo:"Undo",boardHint:"Teacher draws here; the student sees it live.",boardReadOnly:"Your teacher's board â updates live.",color:"Color",brush:"Brush size",ytInvalid:"Please paste a valid YouTube link.",designCurriculum:"Add educational materials",matText:"Writing / notes",matPdf:"PDF file",matImage:"Image",matVideo:"Video (YouTube)",matLink:"Link",matBody:"Lesson text",matFile:"Choose file (PDF, image or video, max 20MB)",openMaterial:"Open",fileTooBig:"File is larger than 20MB.",searchLibrary:"Search the libraryâ¦",officialSource:"Official source",objective:"Objective",lessonSteps:"Lesson steps",examples:"Examples",assignHomework:"Assign as homework",addToCurriculum:"Add to curriculum"},
ar:{brand:"Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù",brandSub:"ØªØ¹ÙÙÙ Ø§ÙÙØ±Ø¢Ù ÙÙØ¹Ø±Ø¨ ÙØ§ÙØ¹Ø¬Ù",courses:"Ø§ÙØ¯ÙØ±Ø§Øª",ages:"Ø§ÙÙØ¦Ø§Øª Ø§ÙØ¹ÙØ±ÙØ©",portals:"ØªØ³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ",trial:"Ø­ØµØ© ØªØ¬Ø±ÙØ¨ÙØ©",contact:"ØªÙØ§ØµÙ",login:"ØªØ³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ",logout:"Ø®Ø±ÙØ¬",
eyebrow:"Ø¯Ø±ÙØ³ ÙØ±Ø¯ÙØ© Ø¹Ø¨Ø± Ø§ÙØ¥ÙØªØ±ÙØª Â· Ø£Ø·ÙØ§Ù ÙÙØ¨Ø§Ø±",heroTitle:"ØªØ¹ÙÙÙ ÙØ±Ø§Ø¡Ø© Ø§ÙÙØ±Ø¢Ù Ø®Ø·ÙØ© Ø¨Ø®Ø·ÙØ© ÙÙ Ø§ÙØµÙØ±.",
heroLead:"ÙØ¹ÙÙ Ø®Ø§ØµØ ÙÙÙÙØ¬ ÙØ§Ø¶Ø­Ø ÙÙØªØ§Ø¨Ø¹Ø© ÙÙØ£Ø³Ø±Ø©.",
bookTrial:"Ø§Ø­Ø¬Ø² Ø­ØµØ© ØªØ¬Ø±ÙØ¨ÙØ© ÙØ¬Ø§ÙÙØ©",waAdmin:"ØªÙØ§ØµÙ ÙØ¨Ø§Ø´Ø±Ø© ÙØ¹ Ø§ÙØ¥Ø¯Ø§Ø±Ø© ÙØ§ØªØ³Ø§Ø¨",benefitsTitle:"ÙÙ ÙØ§ ØªØ­ØªØ§Ø¬Ù ÙØªØ¹ÙÙÙ Ø§ÙÙØ±Ø¢Ù",benefitsSub:"Ø­ØµØµ ÙØ±Ø¯ÙØ© ÙØ¨Ø§Ø´Ø±Ø©Ø ÙØ·Ø±ÙÙ ÙØ§Ø¶Ø­ ÙÙ Ø£ÙÙ Ø­Ø±Ù Ø¥ÙÙ Ø§ÙØªÙØ§ÙØ© Ø¨Ø«ÙØ©Ø ÙÙØªØ§Ø¨Ø¹Ø© ÙÙØ£Ø³Ø±Ø© ÙÙÙØ§.",ben1t:"Ø¯Ø±ÙØ³ ÙØ±Ø¯ÙØ© ÙØ¨Ø§Ø´Ø±Ø©",ben1d:"ÙØ¹ÙÙ Ø®Ø§Øµ ÙÙ Ø£ÙÙØ§Øª ØªÙØ§Ø³Ø¨ ØªÙÙÙØªÙ â ÙØ§ ÙÙØ¯ÙÙÙØ§Øª ÙØ³Ø¬ÙØ©Ø ØªÙØ§Ø¹Ù Ø­ÙÙÙÙ ÙÙ ÙÙ Ø­ØµØ©.",ben2t:"ÙÙ Ø§ÙØµÙØ±Ø ÙÙÙ Ø§ÙØ£Ø¹ÙØ§Ø±",ben2d:"ÙØ§Ø¹Ø¯Ø© ÙÙØ±Ø§ÙÙØ© ÙÙØ£Ø·ÙØ§Ù ÙØ§ÙÙØ¨ØªØ¯Ø¦ÙÙ ØªÙØ§ÙÙØ§Ø Ø¨Ø¯Ø±ÙØ³ ÙØ·ÙÙØ© ÙØµÙÙØ© ÙÙÙ ÙØ¦Ø© Ø¹ÙØ±ÙØ©.",ben3t:"Ø­ÙØ¸ ÙØ«Ø¨Øª ÙÙØ§ ÙÙÙØ³Ù",ben3d:"Ø®Ø·Ø© Ø­ÙØ¸ Ø«Ø§Ø¨ØªØ© ÙØ¹ ÙØ±Ø§Ø¬Ø¹Ø© ÙÙØ¸ÙØ© ÙØ§Ø®ØªØ¨Ø§Ø±Ø§Øª ÙØªÙØ§Ø±ÙØ± ØªÙØ¯Ù ÙÙÙÙÙ ÙØªØ§Ø¨Ø¹ØªÙØ§.",stepsTitle:"Ø§Ø¨Ø¯Ø£ ÙÙ Ø«ÙØ§Ø« Ø®Ø·ÙØ§Øª Ø¨Ø³ÙØ·Ø©",stepsSub:"Ø­ØµØªÙ Ø§ÙØ£ÙÙÙ ÙØ¬Ø§ÙÙØ© â Ø§Ø·ÙÙØ¹ Ø¹ÙÙ Ø¬ÙØ¯Ø© Ø§ÙØªØ¯Ø±ÙØ³ Ø¨ÙÙØ³Ù ÙØ¨Ù Ø§ÙØ§Ø´ØªØ±Ø§Ù.",step1t:"Ø§Ø­Ø¬Ø² Ø­ØµØªÙ Ø§ÙØªØ¬Ø±ÙØ¨ÙØ©",step1d:"Ø§ÙÙØ£ Ø§ÙÙÙÙØ°Ø¬ Ø§ÙÙØµÙØ± ÙØ§Ø®ØªØ± ÙÙØ¹Ø¯ Ø§ÙØ­ØµØ© ÙÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ.",step2t:"ÙØ§Ø¨Ù ÙØ¹ÙÙÙ",step2d:"ÙØ³ÙØ¯ ÙÙ Ø§ÙÙØ¹ÙÙ Ø§ÙÙÙØ§Ø³Ø¨ ÙÙØ³ØªÙØ§Ù ÙÙØ­Ø¯Ø¯ Ø­ØµØªÙ Ø§ÙÙØ¬Ø§ÙÙØ© Ù£Ù  Ø¯ÙÙÙØ©.",step3t:"ØªØ¹ÙÙÙ ÙØªÙØ¯ÙÙ",step3d:"Ø§Ø®ØªØ± Ø¨Ø§ÙØªÙ ÙØªØ§Ø¨Ø¹ Ø§ÙØ­Ø¶ÙØ± ÙØ§ÙØ§Ø®ØªØ¨Ø§Ø±Ø§Øª ÙØ§ÙØªÙØ¯Ù ÙÙ Ø¨ÙØ§Ø¨ØªÙ.",archText:"Ø§ÙØ±Ø£ Â· Ø§ÙÙÙ Â· Ø§Ø­ÙØ¸",whyTitle:"ÙÙØ§Ø°Ø§ Ø±ØªÙØ",vision:"ÙÙ ÙØ­Ù",visionTitle:"ÙÙ ÙØ­Ù",valuesLine:"ÙÙÙÙØ§: Ø§ÙØ¥ØªÙØ§ÙØ ÙØ§ÙØ±ÙÙØ ÙØ§ÙØ£ÙØ§ÙØ©Ø ÙØ§ÙØ§Ø³ØªÙØ±Ø§Ø±ÙØ©.",visionText:"ÙØ¹ÙÙÙ Ø§ÙÙØ±Ø¢Ù Ø§ÙÙØ±ÙÙ ÙÙØ¹Ø±Ø¨ ÙØ§ÙØ¹Ø¬ÙØ Ø¨Ø­ØµØµ ÙØ±Ø¯ÙØ© ÙØ¨Ø§Ø´Ø±Ø© Ø¹Ø¨Ø± Ø§ÙØ¥ÙØªØ±ÙØª.",missionTitle:"Ø±Ø³Ø§ÙØªÙØ§",missionText:"ØªØ¹ÙÙÙ Ø§ÙÙØ±Ø¢Ù Ø§ÙÙØ±ÙÙ ÙÙØ¹Ø±Ø¨ ÙØ§ÙØ¹Ø¬Ù Ø¹Ø¨Ø± Ø§ÙØ¥ÙØªØ±ÙØªØ Ø¨Ø­ØµØµ ÙØ±Ø¯ÙØ© ÙØ¨Ø§Ø´Ø±Ø©Ø ÙÙÙÙØ¬ ÙØªØ¯Ø±Ø¬ ÙÙ Ø§ÙÙØ§Ø¹Ø¯Ø© Ø§ÙÙÙØ±Ø§ÙÙØ© Ø¥ÙÙ Ø§ÙØªÙØ§ÙØ© ÙØ§ÙØªØ¬ÙÙØ¯ ÙØ§ÙØ­ÙØ¸Ø ÙØ¹ ÙØªØ§Ø¨Ø¹Ø© ÙØ³ØªÙØ±Ø© ÙÙØ·Ø§ÙØ¨ ÙØ¥Ø´Ø±Ø§Ù ÙÙÙ Ø§ÙØ£ÙØ± ÙÙ ÙÙ Ø®Ø·ÙØ© ÙÙ Ø§ÙØªÙØ¯Ù.",valuesTitle:"ÙÙÙÙØ§",valuesList:[["Ø§ÙØ¥ØªÙØ§Ù","ÙØ±Ø§Ø¡Ø© ØµØ­ÙØ­Ø© ÙÙ Ø£ÙÙ Ø­Ø±Ù."],["Ø§ÙØµØ¨Ø± ÙØ§ÙØ±ÙÙ","ÙÙ Ø·Ø§ÙØ¨ ÙØªØ¹ÙÙ Ø¨Ø³Ø±Ø¹ØªÙ Ø¯ÙÙ Ø¶ØºØ·."],["Ø§ÙØµØ¯Ù ÙØ§ÙØ£ÙØ§ÙØ©","ØªÙØ§Ø±ÙØ± ØªÙØ¯Ù Ø­ÙÙÙÙØ© ÙÙØ§Ø¶Ø­Ø©."],["Ø§ÙØ§Ø³ØªÙØ±Ø§Ø±ÙØ©","ÙØ±Ø§Ø¬Ø¹Ø© ÙÙØ¸ÙØ© Ø­ØªÙ ÙØ«Ø¨Øª Ø§ÙØ­ÙØ¸."]],
coursesTitle:"Ø¯ÙØ±Ø§ØªÙØ§",agesTitle:"Ø§ÙÙØ¦Ø§Øª Ø§ÙØ¹ÙØ±ÙØ© ÙØ§ÙÙØ³ØªÙÙØ§Øª",
agesLead:"ÙÙ Ø·Ø§ÙØ¨ ÙØ¨Ø¯Ø£ Ø¨ØªÙÙÙÙ ÙØ³ØªÙÙ ÙØ¬Ø§ÙÙ ÙÙØªØ¨Ø¹ ÙÙÙØ¬ÙØ§ ÙØµÙÙÙØ§ ÙÙØ¦ØªÙ Ø§ÙØ¹ÙØ±ÙØ© â ÙÙ Ø§ÙØµÙØ± Ø­ØªÙ Ø§ÙØ¥ØªÙØ§Ù.",
loginLead:"Ø¯Ø®ÙÙ ÙØ§Ø­Ø¯ ÙÙØ¬ÙÙØ¹: Ø§ÙØªØ¨ Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù ÙØ§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù ÙØ³ØªØ¯Ø®Ù ØªÙÙØ§Ø¦ÙÙØ§ Ø¥ÙÙ ÙØ³ÙÙØ Ø³ÙØ§Ø¡ ÙÙØª ØµØ§Ø­Ø¨ Ø§ÙÙÙÙØ¹ Ø£Ù ÙØ¹ÙÙÙØ§ Ø£Ù Ø·Ø§ÙØ¨ÙØ§ Ø£Ù ÙÙÙ Ø£ÙØ±.",loginHint:"Ø§ÙØªØ¨ Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù Ø£Ù Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ ÙØ³ØªØ¯Ø®Ù ØªÙÙØ§Ø¦ÙÙØ§ Ø¥ÙÙ ÙØ³ÙÙ.",
trialTitle:"Ø§Ø­Ø¬Ø² Ø­ØµØªÙ Ø§ÙØªØ¬Ø±ÙØ¨ÙØ© Ø§ÙÙØ¬Ø§ÙÙØ©",fResidence:"Ø¨ÙØ¯ Ø§ÙØ¥ÙØ§ÙØ©",fOrigin:"Ø¨ÙØ¯ Ø§ÙØ£ØµÙ (Ø§Ø®ØªÙØ§Ø±Ù)",fName:"Ø§ÙØ§Ø³Ù Ø§ÙÙØ§ÙÙ",fAge:"Ø¹ÙØ± Ø§ÙØ·Ø§ÙØ¨",fCountry:"Ø§ÙØ¨ÙØ¯",fCourse:"Ø§ÙØ¯ÙØ±Ø©",fMsg:"Ø±Ø³Ø§ÙØ© (Ø§Ø®ØªÙØ§Ø±Ù)",fParent:"Ø§Ø³Ù ÙÙÙ Ø§ÙØ£ÙØ±",fLevel:"ÙØ³ØªÙÙ Ø§ÙØ·Ø§ÙØ¨",lvlZero:"ÙØ¨ØªØ¯Ø¦ ØªÙØ§ÙÙØ§ (ÙÙ Ø§ÙØµÙØ±)",lvlLetters:"ÙØ¹Ø±Ù Ø¨Ø¹Ø¶ Ø§ÙØ­Ø±ÙÙ",lvlReading:"ÙÙØ±Ø£ Ø¨Ø¨Ø·Ø¡",lvlFluent:"ÙÙØ±Ø£ Ø¬ÙØ¯ÙØ§ ÙÙØ­ØªØ§Ø¬ ØªØ¬ÙÙØ¯",lvlMem:"ÙØ­ÙØ¸ Ø¨Ø§ÙÙØ¹Ù",fMemorized:"Ø§ÙÙØ­ÙÙØ¸ Ø­ØªÙ Ø§ÙØ¢Ù",fFocus:"Ø§ÙØªØ±ÙÙØ² Ø¹ÙÙ",focReading:"Ø§ÙÙØ±Ø§Ø¡Ø© ÙÙ Ø§ÙØµÙØ±",focTajweed:"Ø§ÙØªØ¬ÙÙØ¯ ÙØ§ÙÙØ®Ø§Ø±Ø¬",focMem:"Ø§ÙØ­ÙØ¸",focRev:"Ø§ÙÙØ±Ø§Ø¬Ø¹Ø© (ÙÙØ³Ù Ø¨Ø³Ø±Ø¹Ø©)",focMot:"Ø§ÙØªØ­ÙÙØ² ÙØ§ÙØ§ÙØ¶Ø¨Ø§Ø· (ÙØ³ÙÙ / ÙØ´ØªØª)",focArabic:"Ø§ÙØ¹Ø±Ø¨ÙØ© Ø§ÙÙØ±Ø¢ÙÙØ©",fTimes:"ÙÙØ¹Ø¯ Ø§ÙØ­ØµØ© (Ø§ÙÙÙÙ ÙØ§ÙØ³Ø§Ø¹Ø©)",fTrialTopic:"ÙØ§Ø°Ø§ ØªØ±ÙØ¯ Ø£Ù ØªØªØ¹ÙÙ ÙÙ Ø§ÙØ­ØµØ© Ø§ÙØªØ¬Ø±ÙØ¨ÙØ©Ø",fNotes:"ÙÙØ§Ø­Ø¸Ø§Øª (Ø§Ø®ØªÙØ§Ø±Ù)",fTimezone:"Ø§ÙÙÙØ·ÙØ© Ø§ÙØ²ÙÙÙØ© / Ø§ÙÙØ¯ÙÙØ©",fParentNote:"ÙÙØ§Ø­Ø¸Ø© ÙÙÙ Ø§ÙØ£ÙØ± Ø¹Ù Ø§ÙØ·Ø§ÙØ¨ (ÙØ³ØªÙØ§Ù ÙØ´Ø®ØµÙØªÙ ÙØ£Ù Ø£ÙØ± ÙÙØªÙ Ø¨Ù â ÙØ«ÙÙØ§: ÙØ³ÙÙØ Ø®Ø¬ÙÙØ ÙØ«ÙØ± Ø§ÙØ­Ø±ÙØ©Ø Ø¶Ø¹ÙÙ Ø§ÙØ°Ø§ÙØ±Ø©)",fTeacherPref:"Ø£ÙØ¶ÙÙ Ø§ÙØ¯Ø±Ø§Ø³Ø© ÙØ¹",prefAny:"Ø¨Ø¯ÙÙ ØªÙØ¶ÙÙ",prefMale:"ÙØ¹ÙÙ",prefFemale:"ÙØ¹ÙÙØ©",fStudyLang:"ØªÙØ¶ÙÙ Ø§ÙØ¯Ø±Ø§Ø³Ø©",studyAr:"Ø¹Ø±Ø¨Ù",studyEn:"Ø¥ÙØ¬ÙÙØ²Ù",fContactMethod:"ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ ÙÙ Ø§ÙØ­ØµØ© (Ø§Ø®ØªØ± ÙØ§Ø­Ø¯Ø©)",fContactChoose:"Ø§Ø®ØªØ± Google Meet Ø£Ù Zoom",contactChooseRequired:"ÙÙ ÙØ¶ÙÙ Ø§Ø®ØªØ± ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ ÙÙ Ø§ÙØ­ØµØ©: Google Meet Ø£Ù Zoom. Ø§ÙØ§Ø®ØªÙØ§Ø± Ø¥Ø¬Ø¨Ø§Ø±Ù ÙÙÙÙÙØ¹Ø´ ØªØªØ®Ø·Ø§Ù.",contactEmailNote:"Ø§Ø®ØªØ±Øª {method}. Ø³ÙØªÙ Ø¥Ø±Ø³Ø§Ù Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ© Ø¹ÙÙ Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ.",
sendWhats:"Ø¥Ø±Ø³Ø§Ù Ø¹Ø¨Ø± ÙØ§ØªØ³Ø§Ø¨",sendEmail:"Ø¥Ø±Ø³Ø§Ù Ø¹Ø¨Ø± Ø§ÙØ¨Ø±ÙØ¯",contactTitle:"ÙÙØªÙØ§ØµÙ ÙØ§ÙØ¯Ø¹Ù",email:"Ø§ÙØ¨Ø±ÙØ¯",
loginTitle:"ØªØ³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ",addMaterial:"Ø¥Ø¶Ø§ÙØ© ÙÙØ§Ø¯ ØªØ¹ÙÙÙÙØ©",trialClassStudents:"Ø·ÙØ§Ø¨ Ø§ÙØ­ØµØµ Ø§ÙØªØ¬Ø±ÙØ¨ÙØ©",currentStudents:"Ø§ÙØ·ÙØ§Ø¨ Ø§ÙØ­Ø§ÙÙÙÙ",createLink:"Ø¥ÙØ´Ø§Ø¡ Ø±Ø§Ø¨Ø·",contactAdmin:"ØªÙØ§ØµÙ ÙØ¹ Ø§ÙØ¥Ø¯Ø§Ø±Ø©",deleteBtn:"Ø­Ø°Ù",chooseStudent:"Ø§Ø®ØªØ± Ø§ÙØ·Ø§ÙØ¨",materialStudent:"Ø§ÙØ·Ø§ÙØ¨",materialKind:"ÙÙØ¹ Ø§ÙÙØ§Ø¯Ø©",matBook:"ÙØªØ§Ø¨ (PDF)",matVideoFile:"ÙÙØ¯ÙÙ (ÙÙÙ Ø£Ù Ø±Ø§Ø¨Ø· ÙÙØªÙÙØ¨)",uploadMaterial:"Ø±ÙØ¹ Ø§ÙÙØ§Ø¯Ø©",materialFileHint:"ÙØªØ§Ø¨ PDF Ø£Ù ØµÙØ±Ø© Ø£Ù ÙÙÙ ÙÙØ¯ÙÙ â Ø¨Ø­Ø¯ Ø£ÙØµÙ 20MB",noTrialStudents:"ÙØ§ Ø·ÙØ§Ø¨ Ø­ØµØµ ØªØ¬Ø±ÙØ¨ÙØ© Ø¨Ø¹Ø¯.",noCurrentStudents:"ÙØ§ Ø·ÙØ§Ø¨ Ø­Ø§ÙÙÙÙ Ø¨Ø¹Ø¯.",myMaterials:"Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ©",boardStudent:"Ø·Ø§ÙØ¨ Ø§ÙØ³Ø¨ÙØ±Ø©",contactAdminHint:"ØªÙØ§ØµÙ ÙØ¹ Ø¥Ø¯Ø§Ø±Ø© Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ© Ø¹Ø¨Ø± ÙØ§ØªØ³Ø§Ø¨ Ø£Ù Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ.",linkTeacher:"Ø±Ø¨Ø· Ø¨ÙØ¹ÙÙ",startLessonBtn:"Ø¨Ø¯Ø¡ Ø§ÙØ¯Ø±Ø³",coupon:"ÙÙØ¨ÙÙ Ø®ØµÙ (Ø§Ø®ØªÙØ§Ø±Ù)",referral:"Ø¬Ø§Ù Ø¹Ù Ø·Ø±ÙÙ ØµØ¯ÙÙØ (Ø§ÙØ§Ø³ÙØ Ø§Ø®ØªÙØ§Ø±Ù)",teachersTitle:"ÙØ¹ÙÙÙÙØ§ ÙÙØ¹ÙÙØ§ØªÙØ§",teachersLead:"ÙØ¹ÙÙÙÙ ÙÙØ¹ÙÙØ§Øª ÙØ±Ø¢Ù ÙØ¤ÙÙÙÙ ÙÙØ£Ø·ÙØ§Ù ÙØ§ÙÙØ¨Ø§Ø±. Ø§Ø­Ø¬Ø² Ø­ØµØªÙ Ø§ÙØªØ¬Ø±ÙØ¨ÙØ© ÙÙØ­Ù ÙØ³ÙØ¯ ÙÙ Ø§ÙÙØ¹ÙÙ Ø§ÙÙÙØ§Ø³Ø¨.",teacherMale:"Ø§ÙÙØ¹ÙÙÙÙ",teacherMaleText:"ÙÙØ£ÙÙØ§Ø¯ ÙØ§ÙØ±Ø¬Ø§Ù: ÙØ§Ø¹Ø¯Ø© ÙÙØ±Ø§ÙÙØ© ÙØªØ¬ÙÙØ¯ ÙØ­ÙØ¸.",teacherFemale:"Ø§ÙÙØ¹ÙÙØ§Øª",teacherFemaleText:"ÙÙØ¨ÙØ§Øª ÙØ§ÙÙØ³Ø§Ø¡: Ø­ØµØµ ÙØ±Ø¯ÙØ© ÙØ·ÙÙØ© ÙÙ Ø£ÙÙØ§Øª ØªÙØ§Ø³Ø¨ Ø£Ø³Ø±ØªÙ.",teacherJoin:"Ø¯Ø±ÙØ³ ÙØ¹ÙØ§",teacherJoinText:"ÙÙ Ø£ÙØª ÙØ¹ÙÙ ÙØ±Ø¢Ù ÙØ¤ÙÙØ",testimonialsTitle:"Ø¢Ø±Ø§Ø¡ Ø§ÙØ·ÙØ§Ø¨",testimonialsLead:"Ø¢Ø±Ø§Ø¡ Ø·ÙØ§Ø¨ÙØ§ Ø§ÙØ­ÙÙÙÙØ© Ø³ØªØ¸ÙØ± ÙÙØ§ Ø¹ÙØ¯ ÙØµÙÙÙØ§ â ÙØ§ ÙÙØ´Ø± Ø¢Ø±Ø§Ø¡ ÙØ®ØªØ±Ø¹Ø© Ø£Ø¨Ø¯ÙØ§.",faqTitle:"Ø§ÙØ£Ø³Ø¦ÙØ© Ø§ÙØ´Ø§Ø¦Ø¹Ø©",faq1q:"ÙÙÙ ØªØ¹ÙÙ Ø§ÙØ­ØµØ© Ø§ÙØªØ¬Ø±ÙØ¨ÙØ© Ø§ÙÙØ¬Ø§ÙÙØ©Ø",faq1a:"Ø§ÙÙØ£ Ø§ÙÙÙÙØ°Ø¬Ø ÙØªÙØ§ØµÙ ÙØ¹Ù Ø¹Ø¨Ø± ÙØ§ØªØ³Ø§Ø¨ Ø£Ù Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙØ ÙØ³ÙØ¯ ÙÙ ÙØ¹ÙÙÙØ§Ø ÙÙØ­Ø¯Ø¯ Ø­ØµØªÙ Ø§ÙÙØ¬Ø§ÙÙØ© Ù£Ù  Ø¯ÙÙÙØ© Ø¹ÙÙ Zoom Ø£Ù Google Meet.",faq2q:"ÙÙ Ø³ÙÙØ¯Ø±ÙØ³ÙÙ Ø§ÙØ­ØµØ© Ø§ÙØªØ¬Ø±ÙØ¨ÙØ©Ø",faq2a:"ÙØ³ÙØ¯ ÙÙ ÙØ¹ÙÙÙØ§ Ø£Ù ÙØ¹ÙÙØ© ÙØ¤ÙÙÙØ§ ÙÙØ§Ø³Ø¨ Ø§ÙØ·Ø§ÙØ¨Ø ÙÙØ¨ÙØºÙ Ø¨Ø§Ø³Ù Ø§ÙÙØ¹ÙÙ ÙÙ Ø±Ø³Ø§ÙØ© Ø§ÙØªØ£ÙÙØ¯.",faq3q:"ÙØ§ Ø§ÙØ£Ø¹ÙØ§Ø± Ø§ÙØªÙ ØªØ¯Ø±ÙØ³ÙÙÙØ§Ø",faq3a:"Ø£Ø·ÙØ§Ù ÙÙ Ù¤ Ø³ÙÙØ§Øª ÙÙØ±Ø§ÙÙÙÙ ÙÙØ¨Ø§Ø± ÙÙØ³ÙÙÙÙ Ø¬Ø¯Ø¯Ø ÙÙÙÙ Ø¨ÙÙÙØ¬ ÙÙØ§Ø³Ø¨ Ø¹ÙØ±Ù.",faq4q:"ÙÙÙ Ø£Ø¯ÙØ¹Ø",faq4a:"Ø¨Ø§ÙØ§Øª Ø´ÙØ±ÙØ© Ø¨ØªØ­ÙÙÙ Ø¨ÙÙÙ. Ø§Ø®ØªØ± Ø¨Ø§ÙØ© ÙØªØ±Ù Ø¨ÙØ§ÙØ§Øª Ø§ÙØ­Ø³Ø§Ø¨Ø Ø«Ù Ø§ÙÙØ£ Ø§ÙÙÙÙØ°Ø¬ Ø£Ø³ÙÙÙØ§ ÙØ£Ø±ÙÙ Ø¥ÙØµØ§Ù Ø§ÙØªØ­ÙÙÙ ÙØ§Ø¶ØºØ· Ø£ÙÙÙÙØ© ÙØ§ØªØ³Ø§Ø¨. ØªÙÙØ¹ÙÙÙ Ø­ØµØµÙ Ø¨Ø¹Ø¯ ØªØ£ÙÙØ¯ Ø§ÙØ¯ÙØ¹.",faq5q:"ÙÙ Ø£ÙØ¯Ø± Ø£Ø¹ÙØ¯ Ø¬Ø¯ÙÙØ© Ø­ØµØ©Ø",faq5a:"ÙØ¹ÙØ ØªÙØ§ØµÙ ÙØ§ØªØ³Ø§Ø¨ ÙØ¨Ù Ø§ÙØ­ØµØ© ÙÙØ¹ÙØ¯ Ø§ÙØ¬Ø¯ÙÙØ© ÙÙÙ Ø³ÙØ§Ø³Ø© Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ©.",faq6q:"ÙØ§ Ø§ÙÙÙØ§Ø·Ù Ø§ÙØ²ÙÙÙØ© Ø§ÙØªÙ ØªØºØ·ÙÙÙØ§Ø",faq6a:"Ø£ÙØ±ÙØ¨Ø§ ÙØ£ÙØ±ÙÙØ§ ÙØ§ÙØ¹Ø§ÙÙ ÙÙÙ. Ø§ÙØªØ¨ ÙÙØ¹Ø¯ Ø§ÙØ­ØµØ© Ø§ÙÙÙØ§Ø³Ø¨ ÙÙ ÙÙ Ø§ÙÙÙÙØ°Ø¬.",joinEarly:"ÙÙÙÙ ÙÙÙØ¹ÙÙ Ø§ÙØ¯Ø®ÙÙ ÙØ¨Ù Ø§ÙØ·Ø§ÙØ¨ Ø¨Ø®ÙØ³ Ø¯ÙØ§Ø¦ÙØ ÙØªØ¨Ø¯Ø£ Ø§ÙØ­ØµØ© ÙÙ ÙÙØ¹Ø¯ÙØ§.",chooseTeacherList:"Ø§Ø®ØªØ± Ø§ÙÙØ¹ÙÙ",linkedOk:"ØªÙ Ø§ÙØ±Ø¨Ø· Ø¨Ø§ÙÙØ¹ÙÙ",nextLessonAt:"Ø§ÙØ­ØµØ© Ø§ÙÙØ§Ø¯ÙØ©",rememberMe:"ØªØ°ÙØ±ÙÙ â Ø§Ø¨ÙÙ ÙØ³Ø¬ÙÙØ§ Ø¹ÙÙ ÙØ°Ø§ Ø§ÙØ¬ÙØ§Ø²",username:"Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù",password:"Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù",cancel:"Ø¥ÙØºØ§Ø¡",backHome:"Ø¹ÙØ¯Ø© ÙÙÙÙÙØ¹",
readerTitle:"Ø§ÙØ±Ø£ ÙØ§Ø³ØªÙØ¹ ÙÙØ±Ø± â ÙØ§Ø±Ø¦ Ø§ÙÙØ±Ø¢Ù",readerLead:"ÙØµ ÙØ±Ø¢ÙÙ ÙØ§Ø¶Ø­ ÙÙÙØ¨ØªØ¯Ø¦ÙÙ. Ø§Ø³ØªÙØ¹ ÙÙØ±Ø± ÙÙ Ø¢ÙØ©Ø ÙØªØ¹ÙÙÙ ÙØ±Ø§Ø¡Ø© Ø§ÙØ­Ø±ÙÙ Ø§ÙØ¹Ø±Ø¨ÙØ© Ø¨ÙÙØ³Ù Ø®Ø·ÙØ© Ø¨Ø®Ø·ÙØ©.",surahLabel:"Ø§ÙØ³ÙØ±Ø©",toggleTrans:"Ø¥Ø¸ÙØ§Ø± / Ø¥Ø®ÙØ§Ø¡ Ø§ÙØªØ±Ø¬ÙØ©",toggleTranslit:"Ø¥Ø¸ÙØ§Ø± / Ø¥Ø®ÙØ§Ø¡ Ø§ÙÙØ·Ù",speedLabel:"Ø§ÙØ³Ø±Ø¹Ø©",slowSpeed:"Ø¨Ø·ÙØ¦Ø© 0.6x",normalSpeed:"Ø¹Ø§Ø¯ÙØ©",repeatLabel:"ØªÙØ±Ø§Ø± Ø§ÙØ¢ÙØ©",readerCard1t:"Ù¡ Â· Ø§ÙØ­Ø±ÙÙ ÙØ§ÙÙØ®Ø§Ø±Ø¬",readerCard1d:"Ø§ÙØ­Ø±ÙÙ Ø§ÙØ¹Ø±Ø¨ÙØ© ÙØ£Ø´ÙØ§ÙÙØ§ ÙÙØ®Ø§Ø±Ø¬ÙØ§Ø ÙØ¹ ØµÙØª ÙØ§Ø¶Ø­ ÙÙÙ Ø­Ø±Ù ÙØ­Ø±ÙØ©.",readerCard2t:"Ù¢ Â· Ø£Ø³Ø§Ø³ÙØ§Øª Ø§ÙØªØ¬ÙÙØ¯",readerCard2d:"Ø£Ø­ÙØ§Ù Ø¹ÙÙÙØ© Ø¨Ø£ÙØ«ÙØ© ÙØµÙØ±Ø©: Ø§ÙÙØ¯ ÙØ§ÙØºÙØ© ÙØ§ÙØ¥Ø¸ÙØ§Ø± ÙØ§ÙØ¥Ø¯ØºØ§Ù â Ø®Ø·ÙØ© Ø¨Ø®Ø·ÙØ©.",readerCard3t:"Ù£ Â· Ø§ÙØ­ÙØ¸ ÙØ§ÙÙØ±Ø§Ø¬Ø¹Ø©",readerCard3d:"ÙØ±Ø± Ø£Ù Ø¢ÙØ© ÙØ±Ø§Øª ÙØ«ÙØ±Ø©Ø ÙØªØ§Ø¨Ø¹ ØªÙØ¯ÙÙØ ÙØ±Ø§Ø¬Ø¹ ÙØ¹ ÙØ¹ÙÙÙ ÙÙ Ø­ØµØµ ÙØ¨Ø§Ø´Ø±Ø© Ø¹ÙÙ Zoom Ø£Ù Google Meet.",quickPractice:"ØªØ¯Ø±ÙØ¨ Ø³Ø±ÙØ¹",whichLetter:"ÙØ§ ÙØ°Ø§ Ø§ÙØ­Ø±ÙØ",loadingVerses:"Ø¬Ø§Ø±Ù ØªØ­ÙÙÙ Ø§ÙØ¢ÙØ§Øªâ¦",loadVersesError:"ØªØ¹Ø°ÙØ± ØªØ­ÙÙÙ Ø§ÙØ¢ÙØ§Øª. ØªØ­ÙÙ ÙÙ Ø§ÙØ§ØªØµØ§Ù ÙØ­Ø§ÙÙ ÙØ±Ø© Ø£Ø®Ø±Ù.",listenRepeat:"â¶ Ø§Ø³ØªÙØ¹ ÙÙØ±Ø±",memorizedLabel:"â ÙØ­ÙÙØ¸Ø©",markMemorized:"Ø¹ÙÙÙÙØ§ ÙØ­ÙÙØ¸Ø©",versesWord:"Ø¢ÙØ©",surahWord:"Ø³ÙØ±Ø©",pressPlay:"Ø§Ø¶ØºØ· Ø²Ø± Ø§ÙØªØ´ØºÙÙ ÙÙ ÙØ´ØºÙ Ø§ÙØµÙØª Ø£Ø³ÙÙ Ø§ÙØ¢ÙØ§Øª",footerText:"Ø¯Ø±ÙØ³ ÙØ±Ø¢Ù Ø¹Ø¨Ø± Ø§ÙØ¥ÙØªØ±ÙØª ÙÙØ¹Ø±Ø¨ ÙØ§ÙØ¹Ø¬Ù",
why:[["ÙØ¹ÙÙ Ø®Ø§Øµ","Ø­ØµØ© ÙØ±Ø¯ÙØ© ÙØ¨Ø§Ø´Ø±Ø© ÙÙ ØªÙÙÙØªÙ."],["ÙÙÙØ¬ ÙØªØ¯Ø±Ø¬","ÙÙ Ø§ÙÙØ§Ø¹Ø¯Ø© Ø§ÙÙÙØ±Ø§ÙÙØ© Ø¥ÙÙ Ø§ÙØªØ¬ÙÙØ¯ ÙØ§ÙØ­ÙØ¸."],["ÙØªØ§Ø¨Ø¹Ø© ÙØ§Ø¶Ø­Ø©","Ø§ÙØ­Ø¶ÙØ± ÙØ§ÙØ§Ø®ØªØ¨Ø§Ø±Ø§Øª ÙØ§ÙØªÙØ¯Ù Ø£ÙØ§Ù ÙÙÙ Ø§ÙØ£ÙØ±."]],
courseList:[["Ø§ÙÙØ§Ø¹Ø¯Ø© Ø§ÙÙÙØ±Ø§ÙÙØ©","Ø§ÙØ­Ø±ÙÙ ÙØ§ÙØ£ØµÙØ§Øª Ø§ÙØ¹Ø±Ø¨ÙØ© ÙÙ Ø§ÙØµÙØ± â Ø£Ø³Ø§Ø³ Ø§ÙÙØ±Ø§Ø¡Ø©."],["Ø§ÙØªÙØ§ÙØ© ÙØ§ÙØªØ¬ÙÙØ¯","Ø§ÙØ±Ø£ Ø§ÙÙØ±Ø¢Ù ØµØ­ÙØ­ÙØ§ Ø¨Ø£Ø­ÙØ§Ù Ø§ÙØªØ¬ÙÙØ¯."],["Ø§ÙØ­ÙØ¸ ÙØ§ÙÙØ±Ø§Ø¬Ø¹Ø©","Ø§Ø­ÙØ¸ Ø¨Ø®Ø·Ø© Ø«Ø§Ø¨ØªØ© ÙÙØ±Ø§Ø¬Ø¹Ø© ÙÙØ¸ÙØ©."],["Ø§ÙØ¹Ø±Ø¨ÙØ© Ø§ÙÙØ±Ø¢ÙÙØ©","Ø§ÙÙÙ ÙÙÙØ§Øª Ø§ÙÙØ±Ø¢Ù ÙØ£ÙØª ØªÙØ±Ø£."],["ÙØ±Ø¢Ù Ø§ÙØ£Ø·ÙØ§Ù","Ø¯Ø±ÙØ³ ÙØ·ÙÙØ© ÙÙÙØªØ¹Ø© ÙÙØµØºØ§Ø±."],["Ø£Ø³Ø§Ø³ÙØ§Øª Ø§ÙØ¥Ø³ÙØ§Ù","Ø§ÙØµÙØ§Ø© ÙØ§ÙØ£Ø°ÙØ§Ø± ÙØ§ÙØ¢Ø¯Ø§Ø¨ ÙØ§ÙØ³ÙØ±Ø© ÙÙÙØ³ÙÙÙÙ Ø§ÙØ¬Ø¯Ø¯ ÙØ§ÙØ£Ø·ÙØ§Ù."]],
ageList:[["4â6","Ø§ÙØµØºØ§Ø±: Ø­Ø±ÙÙ ÙØ£ØµÙØ§Øª ÙÙØµØ§Ø± Ø§ÙØ³ÙØ±."],["7â9","Ø£Ø³Ø§Ø³ÙØ§Øª Ø§ÙÙØ±Ø§Ø¡Ø© ÙØ£ÙÙ Ø§ÙØ­ÙØ¸."],["10â12","ÙØ±Ø§Ø¡Ø© Ø¨Ø·ÙØ§ÙØ© ÙØ£Ø³Ø§Ø³ÙØ§Øª ØªØ¬ÙÙØ¯ ÙØ­ÙØ¸."],["13â17","Ø§ÙÙØ±Ø§ÙÙÙÙ: ØªÙØ§ÙØ© ÙØ­ÙØ¸ ÙÙÙÙ."],["18+","Ø§ÙÙØ¨Ø§Ø± ÙØ§ÙÙØ³ÙÙÙÙ Ø§ÙØ¬Ø¯Ø¯ ÙÙ Ø§ÙØµÙØ± ÙÙØ¥ØªÙØ§Ù."]],
roles:{admin:"Ø¨ÙØ§Ø¨Ø© Ø§ÙØ¥Ø¯Ø§Ø±Ø©",teacher:"Ø¨ÙØ§Ø¨Ø© Ø§ÙÙØ¹ÙÙ",student:"Ø¨ÙØ§Ø¨Ø© Ø§ÙØ·Ø§ÙØ¨",parent:"Ø¨ÙØ§Ø¨Ø© ÙÙÙ Ø§ÙØ£ÙØ±"},
welcome:"Ø£ÙÙÙØ§",demoMode:"ÙØ¶Ø¹ ØªØ¬Ø±ÙØ¨Ù: Ø¨ÙØ§ÙØ§Øª Ø¹ÙÙØ© ÙÙ ÙØ°Ø§ Ø§ÙÙØªØµÙØ­ ÙÙØ·. Ø¶Ø¹ ÙÙØ§ØªÙØ­ Supabase ÙÙ config.js ÙÙØ¥Ø·ÙØ§Ù Ø§ÙÙØ¹ÙÙ.",
liveMode:"ÙØªØµÙ Ø¨ÙØ§Ø¹Ø¯Ø© Ø¨ÙØ§ÙØ§Øª Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ©.",demoHint:"Ø¯Ø®ÙÙ ØªØ¬Ø±ÙØ¨Ù: admin / teacher / student / parent â ÙÙÙØ© Ø§ÙØ³Ø±: demo1234",
badLogin:"Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù Ø£Ù ÙÙÙØ© Ø§ÙØ³Ø± ØºÙØ± ØµØ­ÙØ­Ø©.",trialSaved:"Ø´ÙØ±ÙØ§! Ø­ÙÙØ¸ Ø·ÙØ¨Ù ÙØ³ÙÙÙØªØ­ ÙØ§ØªØ³Ø§Ø¨ ÙÙØªØ£ÙÙØ¯.",trialEmailSent:"Ø£ÙØ±Ø³ÙØª Ø±Ø³Ø§ÙØ© ØªØ£ÙÙØ¯ Ø§ÙØ­Ø¬Ø² Ø¥ÙÙ Ø¨Ø±ÙØ¯Ù. ÙÙØ¹Ø¯ Ø§ÙØ­ØµØ© Ø§ÙÙÙØ§Ø¦Ù ÙØ±Ø§Ø¨Ø· Ø§ÙØ­ØµØ© Ø³ÙØµÙØ§ÙÙ Ø¨Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ Ø¨Ø¹Ø¯ Ø¥Ø³ÙØ§Ø¯Ù ÙÙØ¹ÙÙ.",trialEmailFailed:"Ø­ÙÙØ¸ Ø­Ø¬Ø²ÙØ ÙÙÙ ØªØ¹Ø°ÙØ± Ø¥Ø±Ø³Ø§Ù Ø±Ø³Ø§ÙØ© Ø§ÙØªØ£ÙÙØ¯ ØªÙÙØ§Ø¦ÙÙØ§ â Ø³ÙØªÙØ§ØµÙ ÙØ¹Ù Ø¹ÙÙ ÙØ§ØªØ³Ø§Ø¨ Ø£Ù Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ.",
createAccount:"Ø¥ÙØ´Ø§Ø¡ Ø­Ø³Ø§Ø¨",role:"Ø§ÙØ¯ÙØ±",fullName:"Ø§ÙØ§Ø³Ù Ø§ÙÙØ§ÙÙ",age:"Ø§ÙØ¹ÙØ±",country:"Ø§ÙØ¨ÙØ¯",course:"Ø§ÙØ¯ÙØ±Ø©",
teacher:"Ø§ÙÙØ¹ÙÙ",parent:"ÙÙÙ Ø§ÙØ£ÙØ±",genPass:"ØªÙÙÙØ¯ ÙÙÙØ© Ø³Ø±",students:"Ø§ÙØ·ÙØ§Ø¨",users:"ÙÙ Ø§ÙØ­Ø³Ø§Ø¨Ø§Øª",trials:"Ø·ÙØ¨Ø§Øª Ø§ÙØ­ØµØ© Ø§ÙØªØ¬Ø±ÙØ¨ÙØ©",applyTeacher:"ÙØ¯ÙÙ ÙÙØ¹ÙÙ",applyTeacherTitle:"ÙØ¯ÙÙ ÙÙØ¹ÙÙ",applyTeacherLead:"ÙÙ Ø£ÙØª ÙØ¹ÙÙ ÙØ±Ø¢ÙØ Ø§ÙÙØ£ Ø¨ÙØ§ÙØ§ØªÙ ÙØ³ØªØªÙØ§ØµÙ ÙØ¹Ù Ø§ÙØ¥Ø¯Ø§Ø±Ø©.",tCertificates:"Ø§ÙØ´ÙØ§Ø¯Ø§Øª ÙØ§ÙØ¯ÙØ±Ø§Øª",tAttach:"Ø§ÙÙØ±ÙÙØ§Øª Ø§ÙÙØ·ÙÙØ¨Ø©",tFileCerts:"ØµÙØ± Ø§ÙØ´ÙØ§Ø¯Ø§Øª",tFileCv:"Ø§ÙØ³ÙØ±Ø© Ø§ÙØ°Ø§ØªÙØ©",tFileAudio:"ØªØ³Ø¬ÙÙ ØµÙØªÙ ÙØµÙØ± ÙÙ ØªÙØ§ÙØªÙ (Ø¯ÙÙÙØ© Ø¥ÙÙ Ø¯ÙÙÙØªÙÙ)",tFileHint:"Ø­ØªÙ 10 ÙÙØ¬Ø§Ø¨Ø§ÙØª ÙÙÙÙÙ Ø§ÙÙØ§Ø­Ø¯.",tAge:"Ø§ÙØ¹ÙØ±",tQualification:"Ø§ÙÙØ¤ÙÙ",tLanguages:"Ø§ÙÙØºØ§Øª Ø§ÙØªÙ ØªØ¯Ø±ÙØ³ Ø¨ÙØ§",tSpecialization:"Ø§ÙØªØ®ØµØµ",tExperience:"Ø³ÙÙØ§Øª Ø§ÙØ®Ø¨Ø±Ø©",tIjazah:"ÙÙ ÙØ¹Ù Ø¥Ø¬Ø§Ø²Ø©Ø",tIjYes:"ÙØ¹Ù",tIjNo:"ÙØ§",tIjPick:"Ø§Ø®ØªØ±",fWhatsappOne:"Ø±ÙÙ ÙØ§ØªØ³Ø§Ø¨",fTeacherPick:"Ø§ÙÙØ¹ÙÙ",gStudent:"Ø¨ÙØ§ÙØ§Øª Ø§ÙØ·Ø§ÙØ¨",gContact:"Ø¨ÙØ§ÙØ§Øª Ø§ÙØªÙØ§ØµÙ",gClass:"Ø¨ÙØ§ÙØ§Øª Ø§ÙØ­ØµØ©",fGender:"Ø§ÙØ¬ÙØ³",fGenderPick:"Ø§Ø®ØªØ±",fGenderMale:"Ø°ÙØ±",fGenderFemale:"Ø£ÙØ«Ù",orWord:"Ø£Ù",fTeacherAny:"ÙØ§ ÙØ±Ù",fTeacherMale:"ÙØ¹ÙÙ",fTeacherFemale:"ÙØ¹ÙÙØ©",policiesTitle:"Ø§ÙØ³ÙØ§Ø³Ø§Øª",tAgeGroups:"Ø§ÙÙØ¦Ø§Øª Ø§ÙØ¹ÙØ±ÙØ© Ø§ÙØªÙ ØªØ¯Ø±ÙØ³ÙØ§",tAvailability:"Ø£ÙÙØ§Øª Ø§ÙØªÙÙØ± (Ø§ÙØ£ÙØ§Ù ÙØ§ÙØ³Ø§Ø¹Ø§Øª Ø¨ØªÙÙÙØªÙ)",tAbout:"ÙØ¨Ø°Ø© Ø¹ÙÙ ÙÙØ¤ÙÙØ§ØªÙ",tCv:"Ø§Ø±ÙØ¹ Ø³ÙØ±ØªÙ Ø§ÙØ°Ø§ØªÙØ© CV (PDF Ø¨Ø­Ø¯ Ø£ÙØµÙ 10MB)",tSubmit:"Ø¥Ø±Ø³Ø§Ù Ø§ÙØ·ÙØ¨",tDone:"ØªÙ Ø§Ø³ØªÙØ§Ù Ø·ÙØ¨ÙØ Ø´ÙØ±ÙØ§ ÙÙ â Ø³ÙØªÙØ§ØµÙ ÙØ¹Ù ÙØ±ÙØ¨ÙØ§.",teacherApps:"Ø·ÙØ¨Ø§Øª Ø§ÙÙØ¹ÙÙÙÙ",followUp:"Ø§ÙÙØªØ§Ø¨Ø¹Ø©",portalAdmin:"Ø§ÙØ¥Ø¯Ø§Ø±Ø©",dataBtn:"Ø¨ÙØ§ÙØ§Øª",newStudents:"Ø·ÙØ§Ø¨ Ø¬Ø¯Ø¯",templates:"Ø±Ø³Ø§Ø¦Ù Ø¬Ø§ÙØ²Ø©",myLessons:"Ø­ØµØµÙ",teacherServices:"Ø®Ø¯ÙØ§Øª Ø§ÙÙØ¹ÙÙ",noStudentsYet:"ÙØ§ ÙÙØ¬Ø¯ Ø·ÙØ§Ø¨ ÙØ³ÙØ¯ÙÙ Ø¥ÙÙÙ Ø¨Ø¹Ø¯.",assignSend:"ØªØ­ÙÙÙ ÙÙØ¹ÙÙ",chooseTeacher:"Ø§Ø®ØªØ± Ø§ÙÙØ¹ÙÙ",chooseTime:"ÙÙØ¹Ø¯ Ø§ÙØ­ØµØ©",confirmReady:"ØªÙ Ø¥ÙØ´Ø§Ø¡ Ø§ÙØ·Ø§ÙØ¨ ÙØ¬Ø¯ÙÙØ© Ø§ÙØ­ØµØ©. Ø£Ø±Ø³Ù Ø§ÙØªØ£ÙÙØ¯:",sendWa:"Ø¥Ø±Ø³Ø§Ù ØªØ£ÙÙØ¯ ÙØ§ØªØ³Ø§Ø¨",sendMail:"Ø¥Ø±Ø³Ø§Ù Ø§ÙØªØ£ÙÙØ¯ Ø¨Ø§ÙØ¨Ø±ÙØ¯",contactWa:"ÙØ§ØªØ³Ø§Ø¨",contactMail:"Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ",fEmail:"Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ",fWhatsapp:"Ø±ÙÙ Ø§ÙÙØ§ØªØ³Ø§Ø¨",fStudentWhatsapp:"Ø±ÙÙ ÙØ§ØªØ³Ø§Ø¨ Ø§ÙØ·Ø§ÙØ¨",fParentWhatsapp:"Ø±ÙÙ ÙÙÙ Ø§ÙØ£ÙØ± (ÙØ§ØªØ³Ø§Ø¨)",phone:"ÙØ§ØªÙ Ø§ÙØªÙØ§ØµÙ",recordsTitle:"Ø¨ÙØ§ÙØ§Øª Ø§ÙØªØ³Ø¬ÙÙ",commitment:"Ø§ÙØ§ÙØªØ²Ø§Ù",lessonsDone:"Ø­ØµØµ ÙÙØªÙÙØ©",lessonsCancelled:"ÙÙØºÙØ©",hwRate:"Ø¥ÙØ¬Ø§Ø² Ø§ÙÙØ§Ø¬Ø¨Ø§Øª",avgProgress:"ÙØªÙØ³Ø· ØªÙØ¯Ù Ø§ÙØ·ÙØ§Ø¨",teacherRating:"ØªÙÙÙÙ Ø§ÙÙØ¹ÙÙ",rateTeacher:"ÙÙÙÙ ÙØ¹ÙÙÙ Ø¨Ø¹Ø¯ Ø§ÙØ­ØµØ©",ratingNote:"ØªØ¹ÙÙÙÙ (Ø§Ø®ØªÙØ§Ø±Ù)",sendRating:"Ø¥Ø±Ø³Ø§Ù Ø§ÙØªÙÙÙÙ",ratingThanks:"Ø´ÙØ±ÙØ§Ø ÙØµÙ ØªÙÙÙÙÙ ÙÙØ¥Ø¯Ø§Ø±Ø©.",ratingsCount:"ØªÙÙÙÙ",noTeacher:"Ø¨Ø¯ÙÙ ÙØ¹ÙÙ",studentsWith:"Ø§ÙØ·ÙØ§Ø¨",siteSettings:"ØªØ¹Ø¯ÙÙ Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ø§ÙÙÙÙØ¹",setWhatsapp:"Ø±ÙÙ Ø§ÙÙØ§ØªØ³Ø§Ø¨ (Ø¨ÙÙØ¯ Ø§ÙØ¯ÙÙØ©Ø Ø£Ø±ÙØ§Ù ÙÙØ·)",setEmail:"Ø¨Ø±ÙØ¯ Ø§ÙØªÙØ§ØµÙ",setBrandEn:"Ø§Ø³Ù Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ© (Ø¥ÙØ¬ÙÙØ²Ù)",setBrandAr:"Ø§Ø³Ù Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ© (Ø¹Ø±Ø¨Ù)",setAnnouncement:"Ø´Ø±ÙØ· Ø¥Ø¹ÙØ§Ù (Ø§Ø®ØªÙØ§Ø±ÙØ Ø§ØªØ±ÙÙ ÙØ§Ø±ØºÙØ§ ÙÙØ¥Ø®ÙØ§Ø¡)",saveSettings:"Ø­ÙØ¸ Ø§ÙØ¥Ø¹Ø¯Ø§Ø¯Ø§Øª",settingsSaved:"ØªÙ Ø­ÙØ¸ Ø§ÙØ¥Ø¹Ø¯Ø§Ø¯Ø§Øª. Ø­Ø¯ÙØ« Ø§ÙØµÙØ­Ø© ÙØªØ±Ø§ÙØ§ ÙÙ ÙÙ Ø§ÙÙÙÙØ¹.",subscribe:"Ø§Ø´ØªØ±Ù ÙØ§Ø¯ÙØ¹",subscribeTitle:"Ø§Ø¨Ø¯Ø£ Ø±Ø­ÙØ© Ø§ÙØªØ¹ÙÙ",subscribeLead:"Ø§Ø®ØªØ± Ø¨Ø§ÙØªÙ ÙØªØ±Ù Ø¨ÙØ§ÙØ§Øª Ø§ÙØªØ­ÙÙÙ Ø§ÙØ¨ÙÙÙØ Ø«Ù Ø§ÙÙØ£ Ø¨ÙØ§ÙØ§ØªÙ ÙØ£Ø±ÙÙ Ø¥ÙØµØ§Ù Ø§ÙØªØ­ÙÙÙ ÙÙÙØ¹ÙÙ Ø­ØµØµÙ.",plan:"Ø§ÙØ¨Ø§ÙØ©",subscribeBtn:"Ø¥Ø±Ø³Ø§Ù ÙØ§ØªØ³",fReceipt:"ØµÙØ±Ø© Ø¥ÙØµØ§Ù Ø§ÙØªØ­ÙÙÙ Ø£Ù ÙÙÙ PDF (ÙØ·ÙÙØ¨)",payNow:"Ø§Ø¯ÙØ¹ Ø§ÙØ¢Ù",payBank:"Ø£Ù Ø§Ø¯ÙØ¹ Ø¨ØªØ­ÙÙÙ Ø¨ÙÙÙ:",payLater:"Ø³ÙØ±Ø³Ù ÙÙ ØªÙØ§ØµÙÙ Ø§ÙØ¯ÙØ¹ Ø¹ÙÙ ÙØ§ØªØ³Ø§Ø¨.",planBtn:"Ø§Ø´ØªØ±Ù Ø§ÙØ¢Ù",planTrialBtn:"Ø§Ø­Ø¬Ø² Ø­ØµØªÙ Ø§ÙÙØ¬Ø§ÙÙØ©",planPayTitle:"ØªÙØ§ØµÙÙ Ø§ÙØ¯ÙØ¹",planWa:"Ø£Ø±Ø³Ù Ø¹ÙÙ ÙØ§ØªØ³Ø§Ø¨",planForm:"Ø§ÙÙØ£ Ø¨ÙØ§ÙØ§ØªÙ",bankTitle:"ØªØ­ÙÙÙ Ø¨ÙÙÙ (IBAN)",payReceipt:"Ø¨Ø¹Ø¯ Ø§ÙØ¯ÙØ¹ Ø£Ø±ÙÙ Ø§ÙØ¥ÙØµØ§Ù ÙÙ Ø§ÙÙÙÙØ°Ø¬ ÙØªÙØ¹ÙÙ Ø­ØµØµÙ.",subDone:"ØªÙ Ø§Ø³ØªÙØ§Ù Ø·ÙØ¨ Ø§Ø´ØªØ±Ø§ÙÙ.",setPayLink:"Ø±Ø§Ø¨Ø· Ø§ÙØ¯ÙØ¹ (PayPal / Wise / Ø±Ø§Ø¨Ø· Ø¨Ø·Ø§ÙØ©)",setBank:"Ø¨ÙØ§ÙØ§Øª Ø§ÙØªØ­ÙÙÙ Ø§ÙØ¨ÙÙÙ Ø§ÙØªÙ ØªØ¸ÙØ± ÙÙØ·ÙØ§Ø¨",setPlans:"Ø§ÙØ¨Ø§ÙØ§Øª (ÙÙ Ø³Ø·Ø±: Ø§ÙØ§Ø³Ù | Ø§ÙØ³Ø¹Ø±)",
overview:"ÙØ¸Ø±Ø© Ø¹Ø§ÙØ©",curriculum:"Ø§ÙÙÙÙØ¬ Ø§ÙØ­Ø§ÙÙ",homework:"Ø§ÙÙØ§Ø¬Ø¨Ø§Øª",level:"Ø§ÙÙØ³ØªÙÙ",library:"ÙÙÙØ¬ Ø§ÙÙØ¹ÙÙ Ø§ÙÙØ§ÙÙ",board:"Ø§ÙØ³Ø¨ÙØ±Ø© Ø§ÙØªÙØ§Ø¹ÙÙØ©",materials:"Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ©",teacherLibrary:"ÙÙØªØ¨Ø© Ø§ÙÙØ¹ÙÙ",readyLessons:"Ø¯Ø±ÙØ³ Ø¬Ø§ÙØ²Ø©",exams:"Ø§ÙØ§Ø®ØªØ¨Ø§Ø±Ø§Øª",revision:"Ø§ÙÙØ±Ø§Ø¬Ø¹Ø©",attendance:"Ø§ÙØ­Ø¶ÙØ± ÙØ§ÙØªÙØ¯Ù",notes:"Ø§ÙÙÙØ§Ø­Ø¸Ø§Øª ÙØ§ÙÙØ§Ø¬Ø¨Ø§Øª",
add:"Ø¥Ø¶Ø§ÙØ©",title:"Ø§ÙØ¹ÙÙØ§Ù",status:"Ø§ÙØ­Ø§ÙØ©",score:"Ø§ÙØ¯Ø±Ø¬Ø©",date:"Ø§ÙØªØ§Ø±ÙØ®",present:"Ø­Ø§Ø¶Ø±",absent:"ØºØ§Ø¦Ø¨",note:"ÙÙØ§Ø­Ø¸Ø©",
progress:"Ø§ÙØªÙØ¯Ù Ø§ÙØ¹Ø§Ù",noData:"ÙØ§ ÙÙØ¬Ø¯ Ø´ÙØ¡ Ø¨Ø¹Ø¯.",allAges:"ÙÙ Ø§ÙÙØ¦Ø§Øª Ø§ÙØ¹ÙØ±ÙØ©",assign:"Ø¥Ø³ÙØ§Ø¯",save:"Ø­ÙØ¸",
loginCard:"Ø¨ÙØ§ÙØ§Øª Ø§ÙØ¯Ø®ÙÙ ÙØªØ³ÙÙÙÙØ§ ÙÙØ´Ø®Øµ:",copy:"ÙØ³Ø®",copied:"ØªÙ Ø§ÙÙØ³Ø®!",active:"ÙÙØ¹ÙÙ",inactive:"ÙÙÙÙÙ",
startDate:"ØªØ§Ø±ÙØ® Ø§ÙØ¨Ø¯Ø¡",ageGroup:"Ø§ÙÙØ¦Ø© Ø§ÙØ¹ÙØ±ÙØ©",myStudents:"Ø·ÙØ§Ø¨Ù",myChildren:"Ø£Ø¨ÙØ§Ø¦Ù",selectStudent:"Ø§Ø®ØªØ± Ø·Ø§ÙØ¨ÙØ§ ÙØ¹Ø±Ø¶ Ø¨Ø±ÙÙØ§ÙÙÙ.",
lessons:"Ø§ÙØ­ØµØµ ÙØ§ÙØ¬Ø¯ÙÙ",startLesson:"Ø¨Ø¯Ø¡ Ø§ÙØ­ØµØ©",startMeet:"Ø¥ÙØ´Ø§Ø¡ Ø±Ø§Ø¨Ø· â Google Meet",startZoom:"Ø¥ÙØ´Ø§Ø¡ Ø±Ø§Ø¨Ø· â Zoom",joinLesson:"Ø¯Ø®ÙÙ Ø§ÙØ­ØµØ©",joinMeet:"Ø¯Ø®ÙÙ Google Meet",joinZoom:"Ø¯Ø®ÙÙ Zoom",endLesson:"Ø¥ÙÙØ§Ø¡ Ø§ÙØ­ØµØ©",lessonLive:"Ø§ÙØ­ØµØ© Ø¬Ø§Ø±ÙØ© Ø§ÙØ¢Ù",nextLesson:"Ø§ÙØ­ØµØ© Ø§ÙÙØ§Ø¯ÙØ©",noUpcoming:"ÙØ§ ØªÙØ¬Ø¯ Ø­ØµØµ ÙØ¬Ø¯ÙÙØ© ÙØ§Ø¯ÙØ©.",lessonWaiting:"Ø¨Ø§ÙØªØ¸Ø§Ø± Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ© Ø¹ÙÙ Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ â Ø¹ÙØ¯ÙØ§ ÙØ¶ÙÙ Ø§ÙÙØ¹ÙÙ Ø§ÙØ±Ø§Ø¨Ø· Ø³ÙØ¸ÙØ± ÙÙØ§ Ø²Ø± Ø§ÙØ¯Ø®ÙÙ Ø¹Ø¨Ø± Ø§ÙÙØ³ÙÙØ© Ø§ÙØªÙ Ø§Ø®ØªØ±ØªÙØ§.",meetStep:"Ù¡) Ø§Ø¶ØºØ· Â«Ø¥ÙØ´Ø§Ø¡ Ø±Ø§Ø¨Ø·Â» ÙØ£ÙØ´Ø¦ Ø§ÙØ§Ø¬ØªÙØ§Ø¹ ÙØ§ÙØ³Ø® Ø±Ø§Ø¨Ø·Ù. Ù¢) Ø§ÙØµÙÙ ÙÙØ§ ÙØ§Ø­ÙØ¸Ù. Ù£) Ø£Ø±Ø³ÙÙ Ø¥ÙÙ Ø§ÙØ·Ø§ÙØ¨ Ø¨Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ Ø£Ù ÙØ§ØªØ³Ø§Ø¨Ø Ø­Ø³Ø¨ Ø§Ø®ØªÙØ§Ø±Ù.",pasteMeet:"Ø§ÙØµÙ Ø±Ø§Ø¨Ø· Ø§ÙØ§Ø¬ØªÙØ§Ø¹",sendToStudent:"Ø¥Ø±Ø³Ø§Ù Ø§ÙØ±Ø§Ø¨Ø· ÙÙØ·Ø§ÙØ¨",sendToStudentEmail:"Ø§ÙØ¥Ø±Ø³Ø§Ù ÙÙØ·Ø§ÙØ¨ Ø¨Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ",sendToStudentWhatsapp:"Ø§ÙØ¥Ø±Ø³Ø§Ù ÙÙØ·Ø§ÙØ¨ Ø¹Ø¨Ø± ÙØ§ØªØ³Ø§Ø¨",saveLink:"Ø­ÙØ¸ Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ©",pasteFirst:"Ø§ÙØµÙ Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ© Ø£ÙÙÙØ§",noStudentEmail:"ÙØ§ ÙÙØ¬Ø¯ Ø¨Ø±ÙØ¯ Ø¥ÙÙØªØ±ÙÙÙ ÙØ³Ø¬Ù ÙÙØ°Ø§ Ø§ÙØ·Ø§ÙØ¨",noStudentWhatsapp:"ÙØ§ ÙÙØ¬Ø¯ Ø±ÙÙ ÙØ§ØªØ³Ø§Ø¨ ÙØ³Ø¬Ù ÙÙØ°Ø§ Ø§ÙØ·Ø§ÙØ¨",linkSaved:"ØªÙ Ø­ÙØ¸ Ø§ÙØ±Ø§Ø¨Ø· â Ø£Ø±Ø³ÙÙ Ø§ÙØ¢Ù Ø¥ÙÙ Ø§ÙØ·Ø§ÙØ¨ Ø¨Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ Ø£Ù ÙØ§ØªØ³Ø§Ø¨:",meetInvalid:"Ø§ÙØµÙ Ø±Ø§Ø¨Ø·ÙØ§ ØµØ­ÙØ­ÙØ§ ÙÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ Ø§ÙØªÙ Ø§Ø®ØªØ§Ø±ÙØ§ Ø§ÙØ·Ø§ÙØ¨.",scheduleLesson:"Ø¬Ø¯ÙÙØ© Ø­ØµØ©",lessonTitle:"Ø¹ÙÙØ§Ù Ø§ÙØ­ØµØ©",lessonTime:"Ø§ÙØªØ§Ø±ÙØ® ÙØ§ÙÙÙØª",duration:"Ø§ÙÙØ¯Ø© (Ø¯ÙÙÙØ©)",minutes:"Ø¯ÙÙÙØ©",cancelLesson:"Ø¥ÙØºØ§Ø¡",addCalendar:"Ø¥Ø¶Ø§ÙØ© ÙÙØªÙÙÙÙ",enableReminders:"ØªÙØ¹ÙÙ Ø§ÙØªØ°ÙÙØ±",reminderSoon:"ØªØ°ÙÙØ±: Ø³ØªØ¨Ø¯Ø£ Ø­ØµØªÙ ÙØ±ÙØ¨ÙØ§",scheduled:"ÙØ¬Ø¯ÙÙØ©",live:"Ø¬Ø§Ø±ÙØ©",break:"Ø§Ø³ØªØ±Ø§Ø­Ø©",ended:"Ø§ÙØªÙØª",cancelled:"ÙÙØºÙØ©",breakBtn:"â Ø§Ø³ØªØ±Ø§Ø­Ø© â Ø¥ÙÙØ§Ù Ø§ÙØµÙØª ÙØ§ÙØµÙØ±Ø©",resumeBtn:"â¶ Ø§Ø³ØªØ¦ÙØ§Ù Ø§ÙØ­ØµØ©",lessonBreak:"Ø§ÙØ­ØµØ© ÙÙ Ø§Ø³ØªØ±Ø§Ø­Ø© â Ø³ÙØ¹ÙØ¯ Ø§ÙÙØ¹ÙÙ ÙØ¥ÙÙØ§ÙÙØ§ Ø¨Ø¹Ø¯ Ø¯ÙØ§Ø¦Ù",lessonDefault:"Ø­ØµØ© ÙØ±Ø¢Ù",homeworkTitle:"Ø§ÙÙØ§Ø¬Ø¨",homeworkDetails:"Ø§ÙØªÙØ§ØµÙÙ",dueDate:"ØªØ§Ø±ÙØ® Ø§ÙØªØ³ÙÙÙ",markDone:"ØªÙ Ø§ÙØ¥ÙØ¬Ø§Ø²",done:"ÙÙØ¬Ø²",pendingHw:"ÙÙØ¯ Ø§ÙØªÙÙÙØ°",levelTitle:"ÙØ³ØªÙÙ Ø§ÙØ·Ø§ÙØ¨",curriculumProgress:"Ø¥ÙØ¬Ø§Ø² Ø§ÙÙÙÙØ¬",examAvg:"ÙØªÙØ³Ø· Ø§ÙØ§Ø®ØªØ¨Ø§Ø±Ø§Øª",attendanceRate:"Ø§ÙØ­Ø¶ÙØ±",nextMilestone:"Ø§ÙÙØ¯Ù Ø§ÙÙØ§Ø¯Ù",addToStudent:"Ø¥Ø¶Ø§ÙØ© ÙÙØ·Ø§ÙØ¨",units:"ÙØ­Ø¯Ø§Øª",lessonsCount:"Ø¯Ø±ÙØ³",added:"ØªÙØª Ø§ÙØ¥Ø¶Ø§ÙØ© â",currentAgeGroup:"Ø§ÙÙØ¦Ø© Ø§ÙØ¹ÙØ±ÙØ© ÙÙØ°Ø§ Ø§ÙØ·Ø§ÙØ¨",videoLibrary:"ÙÙØ¯ÙÙÙØ§Øª Ø§ÙÙØ±Ø¢Ù ÙØ§ÙØªØ¬ÙÙØ¯",addVideo:"Ø¥Ø¶Ø§ÙØ© ÙÙØ¯ÙÙ ÙÙØªÙÙØ¨",videoTitle:"Ø¹ÙÙØ§Ù Ø§ÙÙÙØ¯ÙÙ",videoUrl:"Ø±Ø§Ø¨Ø· ÙÙØªÙÙØ¨",play:"ØªØ´ØºÙÙ",pen:"ÙÙÙ",eraser:"ÙÙØ­Ø§Ø©",line:"Ø®Ø·",rect:"ÙØ³ØªØ·ÙÙ",circle:"Ø¯Ø§Ø¦Ø±Ø©",clearBoard:"ÙØ³Ø­ Ø§ÙØ³Ø¨ÙØ±Ø©",undo:"ØªØ±Ø§Ø¬Ø¹",boardHint:"Ø§ÙÙØ¹ÙÙ ÙØ´Ø±Ø­ ÙÙØ±Ø³Ù ÙÙØ§Ø ÙØ§ÙØ·Ø§ÙØ¨ ÙØ´ÙÙ ÙØ¨Ø§Ø´Ø±Ø©.",boardReadOnly:"Ø³Ø¨ÙØ±Ø© ÙØ¹ÙÙÙ â ØªØªØ­Ø¯Ø« ÙØ¨Ø§Ø´Ø±Ø©.",color:"Ø§ÙÙÙÙ",brush:"Ø­Ø¬Ù Ø§ÙÙÙÙ",ytInvalid:"Ø§ÙØµÙ Ø±Ø§Ø¨Ø· ÙÙØªÙÙØ¨ ØµØ­ÙØ­.",designCurriculum:"Ø¥Ø¶Ø§ÙØ© ÙÙØ§Ø¯ ØªØ¹ÙÙÙÙØ©",matText:"ÙØªØ§Ø¨Ø© / ÙÙØ§Ø­Ø¸Ø§Øª",matPdf:"ÙÙÙ PDF",matImage:"ØµÙØ±Ø©",matVideo:"ÙÙØ¯ÙÙ (ÙÙØªÙÙØ¨)",matLink:"Ø±Ø§Ø¨Ø·",matBody:"ÙØµ Ø§ÙØ¯Ø±Ø³",matFile:"Ø§Ø®ØªØ± ÙÙÙ (PDF Ø£Ù ØµÙØ±Ø© Ø£Ù ÙÙØ¯ÙÙØ Ø¨Ø­Ø¯ Ø£ÙØµÙ 20MB)",openMaterial:"ÙØªØ­",fileTooBig:"Ø§ÙÙÙÙ Ø£ÙØ¨Ø± ÙÙ 20MB.",searchLibrary:"Ø§Ø¨Ø­Ø« ÙÙ Ø§ÙÙÙØªØ¨Ø©â¦",officialSource:"Ø§ÙÙØµØ¯Ø± Ø§ÙØ±Ø³ÙÙ",objective:"ÙØ¯Ù Ø§ÙØ¯Ø±Ø³",lessonSteps:"Ø®Ø·ÙØ§Øª Ø§ÙØ¯Ø±Ø³",examples:"Ø£ÙØ«ÙØ©",assignHomework:"ØªØ¹ÙÙÙ ÙÙØ§Ø¬Ø¨",addToCurriculum:"Ø¥Ø¶Ø§ÙØ© ÙÙÙÙÙØ¬"}
};
T.fr={...T.en,brand:"AcadÃ©mie Rattil du Coran",courses:"Cours",ages:"Ãges",portals:"Se connecter",trial:"Cours d'essai gratuit",contact:"Contact",login:"Se connecter",logout:"Se dÃ©connecter",bookTrial:"RÃ©server un cours d'essai gratuit",teachersTitle:"Nos enseignants",faqTitle:"Questions frÃ©quentes",subscribeTitle:"S'abonner et payer",contactTitle:"Contactez-nous"};
T.de={...T.en,brand:"Rattil Koran Akademie",courses:"Kurse",ages:"Altersgruppen",portals:"Anmelden",trial:"Kostenlose Probestunde",contact:"Kontakt",login:"Anmelden",logout:"Abmelden",bookTrial:"Kostenlose Probestunde buchen",teachersTitle:"Unsere Lehrer",faqTitle:"HÃ¤ufige Fragen",subscribeTitle:"Abonnieren und zahlen",contactTitle:"Kontakt"};
T.es={...T.en,brand:"Academia Rattil del CorÃ¡n",courses:"Cursos",ages:"Edades",portals:"Iniciar sesiÃ³n",trial:"Clase de prueba gratis",contact:"Contacto",login:"Iniciar sesiÃ³n",logout:"Cerrar sesiÃ³n",bookTrial:"Reservar clase de prueba gratis",teachersTitle:"Nuestros profesores",faqTitle:"Preguntas frecuentes",subscribeTitle:"Suscribirse y pagar",contactTitle:"ContÃ¡ctanos"};
const t = () => T[lang]||T.en;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* v91 (Abu Aisha, 2026-12-28: Â«Ø¹Ø§ÙØ²ÙÙ Ø§ÙØ±Ø³Ø§ÙÙ ØªÙÙÙ ÙÙØ³ÙÙ ÙØ´ ÙØ¯ÙÂ»):
   the trial email arrived glued into one paragraph because mailto
   bodies used bare %0A, which some mail apps (Gmail iOS) collapse.
   RFC 6068 line breaks are CRLF, so every mailto/wa.me body now goes
   through encMsg (%0D%0A) and every message is built as a titled,
   separated block with one Â«label: valueÂ» per line. */
const encMsg = text => encodeURIComponent(brandText(text).replace(/\r?\n/g,"\r\n"));
/* short and tidy: a title, then one line per item */
function msgBlock(title,rows){ return ["ð "+title,...rows.filter(r=>r&&r[1]!=null&&String(r[1])!=="").map(([k,v])=>`âªï¸ ${k}: ${v}`)].join("\n"); }
const ageGroupOf = age => age<=6?"4-6":age<=9?"7-9":age<=12?"10-12":age<=17?"13-17":"18+";
const STARTER_VIDEOS=[
["Noorani Qaida â Full course (17 lessons)","https://www.youtube.com/watch?v=xuLBce8GZQs"],
["Noorani Qaida Lesson 1 â Arabic alphabet (English-guided)","https://www.youtube.com/watch?v=xa70yXFKxls"],
["Arabic letters 1: Alif to Raa","https://www.youtube.com/watch?v=3-exsR66wFE"],
["Arabic letters 2: Zaa to Faa","https://www.youtube.com/watch?v=aAa5MYBYGxY"],
["Arabic letters 3: Qaaf to Yaa","https://www.youtube.com/watch?v=m2kNCT7FJWA"],
["Makharij â articulation points of the letters","https://www.youtube.com/watch?v=_YCBbJk31fk"]];
const ytId=url=>{const m=String(url||"").match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);return m?m[1]:null;};
const TEACHER_LIBRARY=[
["ÙÙØ§Ø¯ Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ© PDF â ØªØµÙØ­ ÙØ¨Ø§Ø´Ø± Ø¹ÙÙ Ø§ÙÙÙÙØ¹",[
["Ø§ÙÙØ§Ø¹Ø¯Ø© Ø§ÙÙÙØ±Ø§ÙÙØ© â Ø¯Ø±ÙØ³ Ø§ÙØªØ£Ø³ÙØ³ PDF","Ø§ÙØ­Ø±ÙÙ ÙØ§ÙØ­Ø±ÙØ§Øª ÙØ§ÙØªÙÙÙÙ ÙØ§ÙØ³ÙÙÙ ÙØ§ÙØ´Ø¯Ø© ÙØ§ÙÙØ¯ ÙØ®Ø·Ø© Ù¡Ù§ Ø¯Ø±Ø³ÙØ§","assets/materials/qaida.pdf"],
["Ø£Ø­ÙØ§Ù Ø§ÙØªØ¬ÙÙØ¯ Ø§ÙØ£Ø³Ø§Ø³ÙØ© PDF","Ø§ÙÙÙÙ Ø§ÙØ³Ø§ÙÙØ© ÙØ§ÙÙÙÙ Ø§ÙØ³Ø§ÙÙØ© ÙØ§ÙÙØ¯ÙØ¯ ÙØ§ÙÙÙÙÙØ© ÙØ§ÙÙÙÙ","assets/materials/tajweed-rules.pdf"],
["ÙØ®Ø§Ø±Ø¬ Ø§ÙØ­Ø±ÙÙ ÙØµÙØ§ØªÙØ§ PDF","Ø§ÙÙØ®Ø§Ø±Ø¬ Ø§ÙØ®ÙØ³Ø© ÙØµÙØ§Øª Ø§ÙØ­Ø±ÙÙ ÙØ£Ø®Ø·Ø§Ø¡ Ø§ÙØ£Ø¹Ø§Ø¬Ù Ø§ÙØ´Ø§Ø¦Ø¹Ø©","assets/materials/makharij.pdf"],
["Ø®Ø·Ø© Ø§ÙØ­ÙØ¸ ÙØ§ÙÙØ±Ø§Ø¬Ø¹Ø© PDF","Ø§ÙØ³Ø¨Ù ÙØ§ÙØ³Ø¨ÙÙ ÙØ§ÙÙÙØ²Ù ÙØ®Ø·Ø© Ø¬Ø²Ø¡ Ø¹Ù ÙÙ Ù¡Ù¢ Ø£Ø³Ø¨ÙØ¹ÙØ§","assets/materials/memorization-plan.pdf"],
["Ø£ÙØ±Ø§Ù Ø¹ÙÙ ÙÙØ£Ø·ÙØ§Ù PDF","Ø­Ø±ÙÙ ÙØ­Ø±ÙØ§Øª ÙÙØµØ§Ø± Ø³ÙØ± ÙØ£Ø°ÙØ§Ø± ÙÙØ·Ø¨Ø§Ø¹Ø©","assets/materials/kids-worksheets.pdf"],
["Ø§ÙØ¯Ø±ÙØ³ Ø§ÙØ¬Ø§ÙØ²Ø© â ØªØ­Ø¶ÙØ± Ø§ÙÙØ¹ÙÙ PDF","Ù¡Ù¢ Ø¯Ø±Ø³ÙØ§ Ø¨Ø£ÙØ¯Ø§Ù ÙØ®Ø·ÙØ§Øª ÙØªÙØ²ÙØ¹ Ø²ÙÙ Ø§ÙØ­ØµØ©","assets/materials/ready-lessons.pdf"],
["Ø§ÙÙÙÙØ¬ Ø¨Ø­Ø³Ø¨ Ø§ÙÙØ¦Ø§Øª Ø§ÙØ¹ÙØ±ÙØ© PDF","ÙÙ Ù¤ Ø³ÙÙØ§Øª Ø­ØªÙ Ø§ÙÙØ¨Ø§Ø± ÙØ§ÙÙØ³ÙÙÙÙ Ø§ÙØ¬Ø¯Ø¯","assets/materials/curriculum-ages.pdf"],
["ÙÙØ§Ø°Ø¬ Ø§ÙØªÙÙÙÙ ÙØ§ÙØ§Ø®ØªØ¨Ø§Ø±Ø§Øª PDF","ØªÙÙÙÙ ÙØ³ØªÙÙ ÙØ§Ø®ØªØ¨Ø§Ø± Ø´ÙØ±Ù ÙØªÙØ±ÙØ± ØªÙØ¯Ù","assets/materials/assessment.pdf"],
["Noorani Qaida â Foundation Lessons (English PDF)","Letters, vowels, tanween, sukoon, shaddah, madd and a 17-lesson plan","assets/materials/qaida-en.pdf"],
["Essential Tajweed Rules (English PDF)","Noon and meem rules, madd, qalqalah, ghunnah and stopping signs","assets/materials/tajweed-rules-en.pdf"],
["Makharij â Articulation Points (English PDF)","The five areas, tongue points and common mistakes","assets/materials/makharij-en.pdf"],
["Memorization and Revision Plan (English PDF)","Sabaq, sabqi, manzil and Juz Amma in 12 weeks","assets/materials/memorization-plan-en.pdf"],
["Kids Worksheets (English PDF)","Letters, vowels, short surahs and daily duas","assets/materials/kids-worksheets-en.pdf"],
["Ready Lessons â Teacher Preparation (English PDF)","Twelve lessons and the 30-minute class structure","assets/materials/ready-lessons-en.pdf"],
["Curriculum by Age Group (English PDF)","Ages 4-6 to adults and new Muslims","assets/materials/curriculum-ages-en.pdf"],
["Assessment and Test Forms (English PDF)","Placement, monthly test and progress report","assets/materials/assessment-en.pdf"]]],
["Ø§ÙÙØµØ­Ù ÙØ§ÙØªÙØ§ÙØ© â Mushaf & recitation",[
["ÙØ¬ÙØ¹ Ø§ÙÙÙÙ ÙÙØ¯ ÙØ·Ø¨Ø§Ø¹Ø© Ø§ÙÙØµØ­Ù Ø§ÙØ´Ø±ÙÙ","Ø§ÙÙØµØ­Ù Ø§ÙØ±Ø³ÙÙ ÙØªØ±Ø¬ÙØ§Øª Ø§ÙÙØ¹Ø§ÙÙ ÙØ¥ØµØ¯Ø§Ø±Ø§Øª Ø§ÙÙØ¬ÙØ¹","https://qurancomplex.gov.sa/"],
["ØªÙØ§ÙØ§Øª ÙØ¬ÙØ¹ Ø§ÙÙÙÙ ÙÙØ¯","ØªÙØ§ÙØ§Øª ÙØ¹ØªÙØ¯Ø© ÙÙ ÙØ±Ø§Ø¡ Ø§ÙÙØ¬ÙØ¹","https://audio.qurancomplex.gov.sa/"],
["Quran.com","ÙØ±Ø§Ø¡Ø© ÙØ§Ø³ØªÙØ§Ø¹ ÙØªØ±Ø¬ÙØ© ÙØªÙØ³ÙØ± Ø¢ÙØ© Ø¨Ø¢ÙØ©","https://quran.com/"],
["Tanzil","ÙØµ Ø§ÙÙØ±Ø¢Ù Ø§ÙØ¹Ø«ÙØ§ÙÙ ÙØ¨Ø­Ø« Ø¯ÙÙÙ","https://tanzil.net/"]]],
["ÙØªØ¨ Ø§ÙØªØ¬ÙÙØ¯ ÙØ§ÙÙØªÙÙ â Tajweed books",[
["ÙØªÙ ØªØ­ÙØ© Ø§ÙØ£Ø·ÙØ§Ù ÙÙØªÙ Ø§ÙØ¬Ø²Ø±ÙØ©","Ø§ÙÙØªÙÙ Ø§ÙÙØ¹ØªÙØ¯Ø© ÙÙ Ø§ÙØªØ¬ÙÙØ¯ ÙØµÙØ§ ÙØ§ÙÙÙØ§","https://archive.org/stream/to7fa-jazrya/to7fa-jazrya_djvu.txt"],
["Ø§ÙØªØ¹Ø±ÙÙ Ø¨ÙØªÙÙ Ø§ÙØªØ¬ÙÙØ¯ ÙØ§ÙÙØ±Ø§Ø¡Ø§Øª","ØªØ±ØªÙØ¨ Ø¯Ø±Ø§Ø³Ø© ØªØ­ÙØ© Ø§ÙØ£Ø·ÙØ§Ù ÙØ§ÙØ¬Ø²Ø±ÙØ© ÙØ§ÙØ´Ø§Ø·Ø¨ÙØ©","https://archive-1446.islamqa.info/index.php/ar/answers/372355/%D8%A7%D9%84%D8%AA%D8%B9%D8%B1%D9%8A%D9%81-%D8%A8%D8%A8%D8%B9%D8%B6-%D9%85%D8%AA%D9%88%D9%86-%D8%A7%D9%84%D8%AA%D8%AC%D9%88%D9%8A%D8%AF-%D9%88%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%A1%D8%A7%D8%AA"],
["Ø§ÙÙÙØªØ¨Ø© Ø§ÙØ´Ø§ÙÙØ©","ÙØªØ¨ Ø§ÙØªØ¬ÙÙØ¯ ÙØ§ÙÙØ±Ø§Ø¡Ø§Øª ÙØ§ÙØªÙØ³ÙØ± ÙØ§ÙÙØºØ©","https://shamela.ws/"],
["Ø§ÙØ¯Ø±Ø± Ø§ÙØ³ÙÙØ©","ÙÙØ³ÙØ¹Ø© Ø¹ÙÙÙØ© ÙÙØ«ÙØ© ÙÙ Ø§ÙØªÙØ³ÙØ± ÙØ§ÙØ­Ø¯ÙØ« ÙØ§ÙØ³ÙØ±Ø©","https://dorar.net/"]]],
["ÙÙØ§Ø¯ ØµÙØªÙØ© â Audio",[
["EveryAyah","ØªÙØ§ÙØ© Ø¢ÙØ© Ø¨Ø¢ÙØ© Ø¨Ø£ØµÙØ§Øª ÙØ±Ø§Ø¡ ÙØ«ÙØ±ÙÙ ÙÙØªØ­ÙÙØ¸ ÙØ§ÙØªØ±Ø¯ÙØ¯","https://everyayah.com/"],
["MP3Quran","ÙØµØ§Ø­Ù ØµÙØªÙØ© ÙØ§ÙÙØ© ÙØ¥Ø°Ø§Ø¹Ø§Øª ÙØ±Ø¢ÙÙØ©","https://mp3quran.net/"],
["QuranicAudio","ØªÙØ§ÙØ§Øª ÙØ±ØªØ¨Ø© Ø¨Ø§ÙØ³ÙØ±Ø© ÙØ§ÙÙØ§Ø±Ø¦","https://quranicaudio.com/"],
["ØªÙØ§ÙØ§Øª ÙØ¬ÙØ¹ Ø§ÙÙÙÙ ÙÙØ¯ Ø§ÙØµÙØªÙØ©","Ø§ÙÙØµØ¯Ø± Ø§ÙØ±Ø³ÙÙ ÙØªÙØ§ÙØ§Øª Ø§ÙÙØ¬ÙØ¹","https://audio.qurancomplex.gov.sa/"]]],
["Ø§ÙÙØ§Ø¹Ø¯Ø© Ø§ÙÙÙØ±Ø§ÙÙØ© ÙØ§ÙØ¹Ø±Ø¨ÙØ© â Qaida & Arabic",[
["IslamHouse","ÙØªØ¨ ÙÙÙØ§Ø¯ ØªØ¹ÙÙÙ Ø§ÙØ¥Ø³ÙØ§Ù ÙØ§ÙØ¹Ø±Ø¨ÙØ© Ø¨ÙØºØ§Øª ÙØ«ÙØ±Ø©","https://islamhouse.com/"],
["Ø¯Ø±ÙØ³ Ø§ÙØ¹Ø±Ø¨ÙØ© â Madinah Arabic","Ø³ÙØ³ÙØ© Ø¯Ø±ÙØ³ Ø§ÙÙØºØ© Ø§ÙØ¹Ø±Ø¨ÙØ© ÙØºÙØ± Ø§ÙÙØ§Ø·ÙÙÙ Ø¨ÙØ§","https://www.lqtoronto.com/"],
["Quran.com â Word by word","ÙØ¹Ø§ÙÙ ÙÙÙØ§Øª Ø§ÙÙØ±Ø¢Ù ÙÙÙØ© ÙÙÙØ©","https://quran.com/"]]],
["ØªÙØ³ÙØ± ÙØªØ±Ø¬ÙØ© â Tafsir & translation",[
["ØªØ±Ø¬ÙØ§Øª ÙØ¬ÙØ¹ Ø§ÙÙÙÙ ÙÙØ¯","ØªØ±Ø¬ÙØ§Øª ÙØ¹Ø§ÙÙ Ø§ÙÙØ±Ø¢Ù Ø§ÙÙØ¹ØªÙØ¯Ø© Ø¨ÙØºØ§Øª Ø§ÙØ¹Ø§ÙÙ","https://qurancomplex.gov.sa/"],
["Quran.com Tafsir","ØªÙØ§Ø³ÙØ± ÙØªØ¹Ø¯Ø¯Ø© ÙØ¹ ÙÙ Ø¢ÙØ©","https://quran.com/"],
["Ø§ÙÙÙØªØ¨Ø© Ø§ÙØ´Ø§ÙÙØ© â Ø§ÙØªÙØ³ÙØ±","Ø£ÙÙØ§Øª ÙØªØ¨ Ø§ÙØªÙØ³ÙØ±","https://shamela.ws/"]]],
["ÙØªØ¨ ÙÙÙØ§Ø¯ PDF ÙÙØªØ­ÙÙÙ â Books & PDFs",[
["Ø§ÙÙØ§Ø¹Ø¯Ø© Ø§ÙÙÙØ±Ø§ÙÙØ© â ÙØªØ§Ø¨ ÙØ§ÙÙ PDF","Ø§ÙÙØ³Ø®Ø© Ø§ÙÙØ§ÙÙØ© 17 Ø¯Ø±Ø³ÙØ§ ÙÙØªØ­ÙÙÙ ÙØ§ÙØ·Ø¨Ø§Ø¹Ø©","https://katateeb.online/en/noorani-qaida-pdf/"],
["Ø§ÙÙØ§Ø¹Ø¯Ø© Ø§ÙÙÙØ±Ø§ÙÙØ© Ø¨Ø§ÙØ¥ÙØ¬ÙÙØ²ÙØ© â Jamia Hafs","ÙØ³Ø®Ø© Ø¥ÙØ¬ÙÙØ²ÙØ© 55 ØµÙØ­Ø© ÙØ¬Ø§ÙÙØ© ÙÙØ·Ø¨Ø§Ø¹Ø©","https://jamiahafs.com/library/noorani-qaida-english/"],
["Ø¥Ø¹Ø§ÙØ© Ø§ÙÙØ³ØªÙÙØ¯ Ø¨Ø¶Ø¨Ø· Ø§ÙØªØ­ÙØ© ÙØ§ÙØ¬Ø²Ø±ÙØ© PDF","ÙØªÙØ§ ØªØ­ÙØ© Ø§ÙØ£Ø·ÙØ§Ù ÙØ§ÙØ¬Ø²Ø±ÙØ© ÙØ¶Ø¨ÙØ·ÙÙ ÙÙÙØ© ÙÙÙØ©","https://archive.org/download/20230303_20230303_0150/%D8%A5%D8%B9%D8%A7%D9%86%D8%A9%20%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%81%D9%8A%D8%AF%20%D8%A8%D8%B6%D8%A8%D8%B7%20%D8%A7%D9%84%D8%AA%D8%AD%D9%81%D8%A9%20%D8%A7%D9%84%D8%AC%D8%B2%D8%B1%D9%8A%D8%A9.pdf"],
["Ø§ÙØªØ¬ÙÙØ¯ Ø§ÙÙØµÙØ± â Ø£ÙÙÙ Ø³ÙÙØ¯","ÙØªØ§Ø¨ Ø§ÙØªØ¬ÙÙØ¯ Ø§ÙÙØµÙØ± Ø¨Ø§ÙÙÙØ­Ø§Øª ÙØ§ÙØ±Ø³ÙÙ Ø§ÙØªÙØ¶ÙØ­ÙØ©","https://quran-uni.com/quran-sciences/%d8%a7%d9%84%d8%aa%d8%ac%d9%88%d9%8a%d8%af-%d8%a7%d9%84%d9%85%d8%b5%d9%88%d8%b1-%d9%83%d8%aa%d8%a7%d8%a8-%d8%aa%d8%b9%d9%84%d9%8a%d9%85%d9%8a-%d9%85%d8%a8%d8%aa%d9%83%d8%b1-2/?lang=en"],
["Ø§ÙÙÙØªØ¨Ø© Ø§ÙØ´Ø§ÙÙØ© â ØªØ­ÙÙÙ Ø§ÙÙØªØ¨","Ø£ÙÙØ§Øª ÙØªØ¨ Ø§ÙØªØ¬ÙÙØ¯ ÙØ§ÙÙØ±Ø§Ø¡Ø§Øª ÙØ§ÙØªÙØ³ÙØ± ÙØ§ÙÙØºØ©","https://shamela.ws/"]]],
["ÙÙØ§Ø¯ Ø§ÙØ£Ø·ÙØ§Ù â Kids materials",[
["ÙØµØ§Ø± Ø§ÙØ³ÙØ± ÙÙØ£Ø·ÙØ§Ù â EveryAyah","ØªÙØ§ÙØ© Ø¢ÙØ© Ø¨Ø¢ÙØ© ÙÙØªØ±Ø¯ÙØ¯ ÙØ§ÙØªØ­ÙÙØ¸","https://everyayah.com/"],
["Quran.com ÙÙØ£Ø·ÙØ§Ù","ÙØ±Ø§Ø¡Ø© ÙØ§Ø³ØªÙØ§Ø¹ ÙØ¹ Ø§ÙØªØ±Ø¬ÙØ©","https://quran.com/"],
["IslamHouse â ÙÙØ§Ø¯ Ø£Ø·ÙØ§Ù Ø¨ÙØºØ§Øª ÙØ«ÙØ±Ø©","ÙØµØµ ÙØ£Ø°ÙØ§Ø± ÙÙÙØ§Ø¯ ØªØ¹ÙÙÙÙØ© ÙÙØ£Ø·ÙØ§Ù","https://islamhouse.com/"]]],
["Ø§ÙØ­ÙØ¸ ÙØ§ÙÙØ±Ø§Ø¬Ø¹Ø© â Memorization",[
["EveryAyah â ØªØ­ÙÙØ¸ Ø¢ÙØ© Ø¨Ø¢ÙØ©","ØªÙØ±Ø§Ø± Ø§ÙØ¢ÙØ§Øª Ø¨Ø£ØµÙØ§Øª ÙØ±Ø§Ø¡ ÙØ«ÙØ±ÙÙ","https://everyayah.com/"],
["MP3Quran â ÙØµØ§Ø­Ù ÙØ§ÙÙØ©","Ø§Ø³ØªÙØ§Ø¹ ÙÙØ±Ø§Ø¬Ø¹Ø© Ø¨Ø£ØµÙØ§Øª Ø§ÙÙØ±Ø§Ø¡","https://mp3quran.net/"],
["Quran.com â Ø§ÙØ­ÙØ¸ ÙØ§ÙØ§Ø®ØªØ¨Ø§Ø±","ÙØ±Ø§Ø¡Ø© ÙØ¹ Ø¥Ø®ÙØ§Ø¡ Ø§ÙØ¢ÙØ§Øª ÙÙØ§Ø®ØªØ¨Ø§Ø± Ø§ÙØ°Ø§ØªÙ","https://quran.com/"]]],
["Ø§ÙÙØºØ© Ø§ÙØ¹Ø±Ø¨ÙØ© â Arabic language",[
["Ø¯Ø±ÙØ³ Ø§ÙØ¹Ø±Ø¨ÙØ© ÙØºÙØ± Ø§ÙÙØ§Ø·ÙÙÙ Ø¨ÙØ§","Ø³ÙØ³ÙØ© Ø§ÙÙØ¯ÙÙØ© Ø§ÙÙÙÙØ±Ø© ÙØ§ÙÙØ©","https://www.lqtoronto.com/"],
["IslamHouse â ØªØ¹ÙÙÙ Ø§ÙØ¹Ø±Ø¨ÙØ©","ÙØªØ¨ ÙÙÙØ§Ø¯ Ø¹Ø±Ø¨ÙØ© Ø¨ÙØºØ§Øª Ø§ÙØ¹Ø§ÙÙ","https://islamhouse.com/"],
["Quran.com â ÙØ¹Ø§ÙÙ Ø§ÙÙÙÙØ§Øª","ØªØ±Ø¬ÙØ© ÙÙÙØ© ÙÙÙØ© ÙØ¢ÙØ§Øª Ø§ÙÙØ±Ø¢Ù","https://quran.com/"]]],
["Ø£Ø°ÙØ§Ø± ÙØ³ÙØ±Ø© ÙØ£Ø¯ÙØ§Øª Ø§ÙÙØ¹ÙÙ â Duas, seerah & tools",[
["Ø­ØµÙ Ø§ÙÙØ³ÙÙ â IslamHouse","Ø§ÙØ£Ø°ÙØ§Ø± Ø§ÙÙÙÙÙØ© Ø¨ÙØºØ§Øª ÙØªØ¹Ø¯Ø¯Ø©","https://islamhouse.com/"],
["Ø§ÙØ¯Ø±Ø± Ø§ÙØ³ÙÙØ© â Ø§ÙØ³ÙØ±Ø©","Ø§ÙØ³ÙØ±Ø© Ø§ÙÙØ¨ÙÙØ© ÙÙØ³Ø¹Ø© ÙÙÙØ«ÙØ©","https://dorar.net/"],
["Ø®Ø·ÙØ· Ø§ÙÙØµØ­Ù â ÙØ¬ÙØ¹ Ø§ÙÙÙÙ ÙÙØ¯","Ø®Ø·ÙØ· Ø¹Ø«ÙØ§ÙÙØ© Ø±Ø³ÙÙØ© ÙØ¥Ø¹Ø¯Ø§Ø¯ Ø£ÙØ±Ø§Ù Ø§ÙØ¹ÙÙ","https://qurancomplex.gov.sa/"]]]];
const READY_LESSONS=[["Ø§ÙØ­Ø±ÙÙ Ø§ÙØ¹Ø±Ø¨ÙØ© Ù¡ â ÙÙ Ø§ÙØ£ÙÙ Ø¥ÙÙ Ø§ÙØ±Ø§Ø¡", "4-6 / 7-9", "ÙØªØ¹Ø±Ù Ø§ÙØ·Ø§ÙØ¨ Ø¹ÙÙ Ø§ÙØ­Ø±ÙÙ Ø§ÙØ¹Ø´Ø±Ø© Ø§ÙØ£ÙÙÙ Ø´ÙÙÙØ§ ÙÙØ·ÙÙØ§ ÙÙ ÙØ®Ø§Ø±Ø¬ÙØ§ Ø§ÙØµØ­ÙØ­Ø©.", "ØªÙÙØ¦Ø©: Ø§Ø³Ø£Ù Ø§ÙØ·Ø§ÙØ¨ Ø¹Ù Ø­Ø±ÙÙ ÙØ¹Ø±ÙÙØ§. Ø´Ø±Ø­: Ø§Ø¹Ø±Ø¶ ÙÙ Ø­Ø±Ù Ø¹ÙÙ Ø§ÙØ³Ø¨ÙØ±Ø© ÙØ§ÙØ·ÙÙ ÙØ§ÙØ·Ø§ÙØ¨ ÙØ±Ø¯Ø¯. ØªØ¯Ø±ÙØ¨: Ø¨Ø·Ø§ÙØ§Øª Ø­Ø±ÙÙ ÙØ®ÙÙØ·Ø© ÙØ§ÙØ·Ø§ÙØ¨ ÙØ³ÙÙÙØ§. ØªÙÙÙÙ: Ù¥ Ø­Ø±ÙÙ Ø¹Ø´ÙØ§Ø¦ÙØ© Ø¯ÙÙ ØªØ±ØªÙØ¨.", "Ø§ Ø¨ Øª Ø« Ø¬ Ø­ Ø® Ø¯ Ø° Ø±", "https://www.youtube.com/watch?v=QACL60whYbA"], ["Ø§ÙØ­Ø±ÙÙ Ø§ÙØ¹Ø±Ø¨ÙØ© Ù¢ â Ø¨ÙÙØ© Ø§ÙØ­Ø±ÙÙ", "4-6 / 7-9", "Ø¥ØªÙØ§Ù Ø§ÙØ­Ø±ÙÙ Ø§ÙÙØ¬Ø§Ø¦ÙØ© ÙÙÙØ§ ÙØ§ÙØªÙÙÙØ² Ø¨ÙÙ Ø§ÙÙØªØ´Ø§Ø¨ÙØ© ÙÙ Ø§ÙÙÙØ·.", "ÙØ±Ø§Ø¬Ø¹Ø© Ø³Ø±ÙØ¹Ø© ÙÙØ¯Ø±Ø³ Ø§ÙØ³Ø§Ø¨Ù. Ø´Ø±Ø­ Ø§ÙØ­Ø±ÙÙ Ø§ÙØ¬Ø¯ÙØ¯Ø© ÙØ¬ÙÙØ¹Ø§Øª. ØªØ¯Ø±ÙØ¨: ÙØ¹Ø¨Ø© ØµÙØ¯ Ø§ÙØ­Ø±Ù. ØªÙÙÙÙ: ÙØ±Ø§Ø¡Ø© ØµÙ Ø§ÙØ­Ø±ÙÙ ÙØ§ÙÙÙØ§.", "Ø² Ø³ Ø´ Øµ Ø¶ Ø· Ø¸ Ø¹ Øº Ù Ù Ù Ù Ù Ù ÙÙ Ù Ù", "https://www.youtube.com/watch?v=xuLBce8GZQs"], ["Ø§ÙØ­Ø±ÙØ§Øª Ø§ÙÙØµÙØ±Ø© â Ø§ÙÙØªØ­Ø© ÙØ§ÙÙØ³Ø±Ø© ÙØ§ÙØ¶ÙØ©", "7-9 / 10-12", "ÙØ±Ø§Ø¡Ø© Ø§ÙØ­Ø±ÙÙ Ø¨Ø§ÙØ­Ø±ÙØ§Øª Ø§ÙØ«ÙØ§Ø« ÙÙØ·Ù Ø§ÙÙÙØ§Ø·Ø¹ Ø§ÙÙØµÙØ±Ø©.", "Ø´Ø±Ø­ Ø¹ÙØ§ÙØ© ÙÙ Ø­Ø±ÙØ© ÙØµÙØªÙØ§. ÙØ±Ø§Ø¡Ø© Ø¬ÙØ§Ø¹ÙØ© Ø«Ù ÙØ±Ø¯ÙØ©. ØªØ¯Ø±ÙØ¨: ÙÙÙØ§Øª ÙÙ Ø«ÙØ§Ø«Ø© Ø£Ø­Ø±Ù. ØªÙÙÙÙ: Ù¡Ù  ÙÙØ§Ø·Ø¹ Ø¹Ø´ÙØ§Ø¦ÙØ©.", "Ø¨Ù Ø¨Ù Ø¨Ù â ÙÙØªÙØ¨Ù â Ø¹ÙÙÙÙÙ â ÙÙØ±ÙÙÙ", "https://www.youtube.com/watch?v=xuLBce8GZQs"], ["Ø§ÙØªÙÙÙÙ ÙØ§ÙØ³ÙÙÙ ÙØ§ÙØ´Ø¯Ø©", "7-9 / 10-12", "Ø§ÙØªÙÙÙØ² Ø¨ÙÙ Ø§ÙØªÙÙÙÙ ÙØ§ÙØ³ÙÙÙ ÙØ§ÙØ´Ø¯Ø© ÙÙØ±Ø§Ø¡ØªÙØ§ ØµØ­ÙØ­Ø©.", "Ø´Ø±Ø­ ÙÙ Ø¹ÙØ§ÙØ© Ø¨ÙØ«Ø§Ù. ØªØ¯Ø±ÙØ¨ ØªØ±Ø¯ÙØ¯Ù. ÙØ±Ø§Ø¡Ø© ÙÙÙØ§Øª ÙØ±Ø¢ÙÙØ© ÙØµÙØ±Ø©. ØªÙÙÙÙ Ø´ÙÙÙ.", "ÙÙØªÙØ§Ø¨Ù â ÙÙÙÙ â Ø¥ÙÙÙÙ â Ø±ÙØ¨ÙÙ", "https://www.youtube.com/watch?v=xuLBce8GZQs"], ["Ø­Ø±ÙÙ Ø§ÙÙØ¯ ÙØ§ÙÙÙÙ", "10-12 / 13-17", "ÙØ¹Ø±ÙØ© Ø­Ø±ÙÙ Ø§ÙÙØ¯ Ø§ÙØ«ÙØ§Ø«Ø© ÙØ£Ø²ÙÙØªÙØ§ ÙÙÙØ¯Ø§Ø± Ø§ÙÙØ¯ Ø§ÙØ·Ø¨ÙØ¹Ù.", "Ø´Ø±Ø­ Ø´Ø±Ø· ÙÙ Ø­Ø±Ù ÙØ¯. Ø£ÙØ«ÙØ© ÙÙ Ø§ÙÙØ§ØªØ­Ø©. ØªØ¯Ø±ÙØ¨ Ø¹ÙÙ Ø§ÙØ¹Ø¯ Ø¨Ø§ÙØ£ØµØ§Ø¨Ø¹. ØªÙÙÙÙ: Ø§Ø³ØªØ®Ø±Ø§Ø¬ Ø§ÙÙØ¯ÙØ¯ ÙÙ Ø³ÙØ±Ø© Ø§ÙØ¥Ø®ÙØ§Øµ.", "ÙÙØ§ÙÙ â ÙÙÙÙÙ â ÙÙÙÙÙÙÙ â ÙÙÙØ­ÙÙÙÙØ§", "https://archive.org/details/altajweedalmoswar"], ["ÙØ®Ø§Ø±Ø¬ Ø§ÙØ­Ø±ÙÙ â Ø§ÙÙØ®Ø§Ø±Ø¬ Ø§ÙØ®ÙØ³Ø©", "10-12 / 13-17 / 18+", "ÙØ¹Ø±ÙØ© Ø§ÙÙØ®Ø§Ø±Ø¬ Ø§ÙØ¹Ø§ÙØ©: Ø§ÙØ¬ÙÙ ÙØ§ÙØ­ÙÙ ÙØ§ÙÙØ³Ø§Ù ÙØ§ÙØ´ÙØªØ§Ù ÙØ§ÙØ®ÙØ´ÙÙ.", "Ø¹Ø±Ø¶ Ø®Ø±ÙØ·Ø© Ø§ÙÙØ®Ø§Ø±Ø¬ Ø¹ÙÙ Ø§ÙØ³Ø¨ÙØ±Ø©. ÙØ·Ù ÙÙ ÙØ®Ø±Ø¬ Ø¨Ø£ÙØ«ÙØªÙ. ØªØ¯Ø±ÙØ¨ Ø¹ÙÙÙ Ø£ÙØ§Ù Ø§ÙÙØ±Ø¢Ø©. ØªÙÙÙÙ: ØªØ­Ø¯ÙØ¯ ÙØ®Ø±Ø¬ Ù¡Ù  Ø­Ø±ÙÙ.", "Ø¡ ÙÙ Ø¹ Ø­ Øº Ø® â Ù Ù â Ù Ø¨ Ù Ù", "https://archive.org/details/altajweedalmoswar"], ["Ø£Ø­ÙØ§Ù Ø§ÙÙÙÙ Ø§ÙØ³Ø§ÙÙØ© ÙØ§ÙØªÙÙÙÙ", "13-17 / 18+", "Ø¥ØªÙØ§Ù Ø§ÙØ¥Ø¸ÙØ§Ø± ÙØ§ÙØ¥Ø¯ØºØ§Ù ÙØ§ÙØ¥ÙÙØ§Ø¨ ÙØ§ÙØ¥Ø®ÙØ§Ø¡ ÙØ¹ Ø§ÙØ£ÙØ«ÙØ©.", "Ø´Ø±Ø­ ÙÙ Ø­ÙÙ ÙØ­Ø±ÙÙÙ. Ø§Ø³ØªØ®Ø±Ø§Ø¬ ÙÙ Ø³ÙØ±Ø© Ø§ÙÙØ¨Ø£. ØªØ¯Ø±ÙØ¨ ØªØ·Ø¨ÙÙÙ Ø¢ÙØ© Ø¢ÙØ©. ÙØ§Ø¬Ø¨ Ø§Ø³ØªØ®Ø±Ø§Ø¬.", "ÙÙÙÙ ÙÙØ§Ø¯Ù â ÙÙÙ ÙÙØ¹ÙÙÙÙÙ â ÙÙÙ Ø¨ÙØ¹ÙØ¯Ù â ÙÙÙ ÙÙØ¨ÙÙÙ", "https://archive.org/details/tagweed_713"], ["Ø£Ø­ÙØ§Ù Ø§ÙÙÙÙ Ø§ÙØ³Ø§ÙÙØ© ÙØ§ÙØºÙØ©", "13-17 / 18+", "ÙØ¹Ø±ÙØ© Ø¥Ø®ÙØ§Ø¡ Ø§ÙÙÙÙ ÙØ¥Ø¯ØºØ§ÙÙØ§ ÙØ¥Ø¸ÙØ§Ø±ÙØ§ ÙÙÙØ¯Ø§Ø± Ø§ÙØºÙØ©.", "Ø´Ø±Ø­ Ø§ÙØ£Ø­ÙØ§Ù Ø§ÙØ«ÙØ§Ø«Ø©. Ø£ÙØ«ÙØ© ÙØ±Ø¢ÙÙØ©. ØªØ¯Ø±ÙØ¨ Ø¹ÙÙ Ø²ÙÙ Ø§ÙØºÙØ©. ØªÙÙÙÙ.", "ØªÙØ±ÙÙÙÙÙÙÙ Ø¨ÙØ­ÙØ¬ÙØ§Ø±ÙØ©Ù â ÙÙÙÙÙ ÙÙÙØ§ â Ø£ÙÙÙØ¹ÙÙÙØªÙ", "https://archive.org/details/tagweed_713"], ["Ø³ÙØ±Ø© Ø§ÙÙØ§ØªØ­Ø© â ÙØ±Ø§Ø¡Ø© ÙØ­ÙØ¸ ÙØªØ¬ÙÙØ¯", "ÙÙ Ø§ÙÙØ¦Ø§Øª", "ÙØ±Ø§Ø¡Ø© Ø§ÙÙØ§ØªØ­Ø© ÙØ±Ø§Ø¡Ø© ØµØ­ÙØ­Ø© ÙØ¬ÙØ¯Ø© ÙØ­ÙØ¸ÙØ§ ÙÙÙÙ ÙØ¹Ø§ÙÙÙØ§ Ø¥Ø¬ÙØ§ÙÙØ§.", "Ø§Ø³ØªÙØ§Ø¹ ÙØªÙØ§ÙØ© Ø§ÙØ­ØµØ±Ù. ØªÙÙÙÙ Ø¢ÙØ© Ø¢ÙØ©. ØªØµØ­ÙØ­ Ø§ÙÙØ®Ø§Ø±Ø¬. Ø´Ø±Ø­ ÙØ¹ÙÙ ÙÙ Ø¢ÙØ© Ø¨Ø§Ø®ØªØµØ§Ø±. ØªØ³ÙÙØ¹ ÙØ§ÙÙ.", "Ø¨ÙØ³ÙÙÙ Ø§ÙÙÙÙÙÙ Ø§ÙØ±ÙÙØ­ÙÙÙÙ°ÙÙ Ø§ÙØ±ÙÙØ­ÙÙÙÙ Û Ø§ÙÙØ­ÙÙÙØ¯Ù ÙÙÙÙÙÙÙ Ø±ÙØ¨ÙÙ Ø§ÙÙØ¹ÙØ§ÙÙÙÙÙÙÙ", "https://everyayah.com/"], ["ÙØµØ§Ø± Ø§ÙØ³ÙØ± â Ø§ÙØ¥Ø®ÙØ§Øµ ÙØ§ÙÙÙÙ ÙØ§ÙÙØ§Ø³", "4-6 / 7-9", "Ø­ÙØ¸ Ø§ÙØ³ÙØ± Ø§ÙØ«ÙØ§Ø« ÙÙØ±Ø§Ø¡ØªÙØ§ Ø¨Ø§ÙØªØ¬ÙÙØ¯ Ø§ÙØ£Ø³Ø§Ø³Ù.", "ØªÙÙÙÙ ÙØªØ±Ø¯ÙØ¯ Ø¬ÙØ§Ø¹Ù ÙÙØ±Ø¯Ù. Ø±Ø¨Ø· ÙÙ Ø³ÙØ±Ø© Ø¨ÙØ¹ÙØ§ÙØ§. ØªØ³ÙÙØ¹ ÙØªØ³ÙØ³Ù ÙØ¹Ø´ÙØ§Ø¦Ù.", "ÙÙÙÙ ÙÙÙÙ Ø§ÙÙÙÙÙÙ Ø£ÙØ­ÙØ¯Ù â ÙÙÙÙ Ø£ÙØ¹ÙÙØ°Ù Ø¨ÙØ±ÙØ¨ÙÙ Ø§ÙÙÙÙÙÙÙÙ â ÙÙÙÙ Ø£ÙØ¹ÙÙØ°Ù Ø¨ÙØ±ÙØ¨ÙÙ Ø§ÙÙÙÙØ§Ø³Ù", "https://everyayah.com/"], ["Ø¬Ø²Ø¡ Ø¹Ù â Ø®Ø·Ø© Ø§ÙØ­ÙØ¸ ÙØ§ÙÙØ±Ø§Ø¬Ø¹Ø©", "10-12 / 13-17", "Ø­ÙØ¸ Ø¬Ø²Ø¡ Ø¹Ù Ø¨Ø®Ø·Ø© Ø³Ø¨Ù ÙØ³Ø¨ÙÙ ÙÙÙØ²Ù Ø¯ÙÙ ÙØ³ÙØ§Ù.", "ØªØ­Ø¯ÙØ¯ ÙØ±Ø¯ Ø§ÙØ­ÙØ¸ Ø§ÙÙÙÙÙ. ÙØ±Ø§Ø¬Ø¹Ø© ÙØ±ÙØ¨Ø© ÙØ¨Ø¹ÙØ¯Ø©. Ø§Ø®ØªØ¨Ø§Ø± Ø£Ø³Ø¨ÙØ¹Ù ØªØ±Ø§ÙÙÙ. ÙØªØ§Ø¨Ø¹Ø© ÙÙ Ø¬Ø¯ÙÙ Ø§ÙØ­ØµØµ.", "Ø§ÙÙØ¨Ø£ â Ø§ÙÙØ§Ø²Ø¹Ø§Øª â Ø¹Ø¨Ø³ â Ø§ÙØªÙÙÙØ±", "https://quran.com/"], ["Ø§ÙÙÙÙ ÙØ§ÙØ§Ø¨ØªØ¯Ø§Ø¡ ÙØ¹ÙØ§ÙØ§Øª Ø§ÙÙØµØ­Ù", "13-17 / 18+", "ÙØ¹Ø±ÙØ© Ø¹ÙØ§ÙØ§Øª Ø§ÙÙÙÙ ÙÙ Ø§ÙÙØµØ­Ù ÙØ£Ø­ÙØ§Ù Ø§ÙÙÙÙ Ø¹ÙÙ Ø£ÙØ§Ø®Ø± Ø§ÙÙÙÙ.", "Ø´Ø±Ø­ Ø§ÙØ¹ÙØ§ÙØ§Øª: Ù ÙØ§ Ø¬ ØµÙÙ ÙÙÙ. ØªØ·Ø¨ÙÙ Ø¹ÙÙ ØµÙØ­Ø© ÙÙ Ø§ÙÙØµØ­Ù. ØªØ¯Ø±ÙØ¨ ÙÙÙ ÙØ§Ø¨ØªØ¯Ø§Ø¡. ØªÙÙÙÙ.", "Û Û Û Û Û â Ø§ÙÙÙÙ Ø¹ÙÙ Ø§ÙØ³ÙÙÙ ÙØ§ÙØ±ÙÙ ÙØ§ÙØ¥Ø´ÙØ§Ù", "https://archive.org/details/altajweedalmoswar"]];
const CURRICULUM_LIBRARY={
"4-6":[["Letters & sounds",["Arabic alphabet song & shapes","Letters Ø§ Ø¨ Øª Ø« with pictures","Letters Ø¬ Ø­ Ø® Ø¯ Ø°","Letters Ø± Ø² Ø³ Ø´"]],["First reading",["Short vowels: fatha","Kasra & damma","Joining two letters","Reading simple words"]],["Short surahs",["Al-Fatiha memorization","Al-Ikhlas & Al-Falaq","An-Nas & Al-Kawthar","Revision & listening"]],["Daily Islam",["Daily duas","Wudu steps (fun)","Prayer movements","Islamic manners stories"]]],
"7-9":[["Noorani Qaida 1",["Letters & articulation points","Short vowels","Tanween","Long vowels (madd)"]],["Noorani Qaida 2",["Sukoon","Shadda","Lam shamsiyya & qamariyya","Reading full sentences"]],["Memorization",["Juz Amma: An-Nas to Al-Fil","Juz Amma: Al-Humaza to At-Takathur","Juz Amma: Al-Qaria to Ad-Duha","Revision & tests"]],["Tajweed basics",["Noon sakinah rules intro","Madd rules intro","Qalqalah","Waqf signs"]]],
"10-12":[["Fluent reading",["Reading Juz Amma fluently","Reading short surahs with tajweed","Speed & accuracy drills","Common reading mistakes"]],["Tajweed",["Noon sakinah & tanween","Meem sakinah","Madd types","Makharij & sifat"]],["Memorization",["Juz Amma complete","Juz Tabarak","Revision system (sabaq/sabqi/manzil)","Memorization tests"]],["Understanding",["Meanings of Juz Amma","Stories of the prophets","Daily duas with meanings","Islamic values"]]],
"13-17":[["Recitation",["Tajweed applied: full rules","Recitation of Al-Baqarah selections","Waqf & ibtida","Voice & performance"]],["Memorization",["Memorization plan: 1 page/day","Juz 1-5","Revision & mutashabihat","Cumulative tests"]],["Qur'anic Arabic",["Common Qur'anic words","Grammar basics from verses","Understanding Al-Fatiha deeply","Short surah tafseer"]]],
"18+":[["Reading from zero",["Alphabet & sounds","Vowels & joining","Noorani Qaida complete","Reading Al-Fatiha correctly"]],["Tajweed",["Makharij al-huroof","Noon & meem sakinah","Madd & qalqalah","Waqf signs & rules"]],["Memorization",["Juz Amma","Al-Mulk, Al-Kahf, Ya-Sin","Personal memorization plan","Revision & retention"]],["Understanding",["Qur'anic Arabic vocabulary","Tafseer of short surahs","Seerah essentials"]]]};

/* ---------- i18n / public page ---------- */

/* Defined before any use: typeof on a later const throws (TDZ) and
   previously crashed page init before session restore could run. */
/* soft gold light line around each home card label */
function cardLight(){ return '<svg class="light-line card-light" aria-hidden="true">'+["tail","mid","head"].map(n=>`<rect class="ll-${n}" width="100%" height="100%" rx="17" pathLength="100"/>`).join("")+'</svg>'; }
const HOME_NAV=[["assets/card-subscribe-3.webp","Ø§Ø´ØªØ±Ù Ø§ÙØ¢Ù","Subscribe now","subscribe"],["assets/card-courses-3.webp","Ø¯ÙØ±Ø§ØªÙØ§","Our courses","courses"],["assets/card-vision-2.webp","ÙÙ ÙØ­Ù","About us","vision"]];
const HARD_I18N={"Ø§ÙØ¥Ø¯Ø§Ø±Ø© â Ø§Ø®ØªØ± Ø§ÙÙØ³Ù":"Administration â choose a section","ÙØ³Ù Ø§ÙÙØ¹ÙÙÙÙ ÙØ§ÙØ¥Ø¯Ø§Ø±Ø©":"Teachers & administration","Ø§ÙØ·ÙØ§Ø¨ ÙØ§ÙÙØªØ§Ø¨Ø¹Ø©":"Students & follow-up","Ø¥ÙØ´Ø§Ø¡ Ø­Ø³Ø§Ø¨Ø§Øª":"Create accounts","ÙØ§Ø¹Ø¯Ø© Ø¨ÙØ§ÙØ§Øª Ø§ÙÙØ¹ÙÙÙÙ ÙØ§ÙØ·ÙØ§Ø¨":"Teachers & students database","Ø·ÙØ¨Ø§Øª Ø§ÙÙØ¹ÙÙÙÙ":"Teacher applications","Ø·ÙØ§Ø¨ Ø§ÙÙØ¹ÙÙÙÙ":"Teachers' students","Ø§ÙØ¥Ø­ØµØ§Ø¦ÙØ§Øª ÙØ§ÙÙØ§ÙÙØ©":"Statistics & finance","Ø­Ø³Ø§Ø¨ Ø§ÙÙØ¹ÙÙÙÙ":"Teacher pay","Ø§ÙØ¥Ø­ØµØ§Ø¦ÙØ§Øª":"Statistics","Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ø§ÙÙÙÙØ¹":"Site settings","Ø·ÙØ§Ø¨ Ø¬Ø¯Ø¯":"New students","Ø·ÙØ§Ø¨ ØªÙ Ø¥Ø­Ø§ÙØªÙÙ ÙÙÙ ÙØ´ØªØ±ÙÙØ§":"Referred, not subscribed","Ø§ÙÙØªØ§Ø¨Ø¹Ø©":"Follow-up","Ø¨ÙØ§ÙØ§Øª":"Records","Ø±Ø³Ø§Ø¦Ù Ø¬Ø§ÙØ²Ø©":"Ready messages","ÙÙÙØ¹Ù":"My site","Ø§Ø®ØªØ± ÙØ§ ÙÙØ§Ø³Ø¨Ù":"Choose what you need","ÙÙ ÙØ§ ØªØ­ØªØ§Ø¬Ù ÙØªØ¹ÙÙÙ Ø§ÙÙØ±Ø¢Ù":"Everything you need to learn the Qur'an","ØªØ³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ":"Sign in","Ø®Ø±ÙØ¬":"Sign out","Ø­Ø°Ù":"Delete","ÙØ¸Ø±Ø© Ø¹Ø§ÙØ©":"Overview","Ø±Ø¨Ø· Ø¨ÙØ¹ÙÙ":"Link teacher","Ø¨Ø¯Ø¡ Ø§ÙØ¯Ø±Ø³":"Start lesson","Ø§ÙØ·ÙØ§Ø¨":"Students","ÙÙ Ø§ÙÙØ¦Ø§Øª Ø§ÙØ¹ÙØ±ÙØ©":"All age groups","ÙØªØµÙ Ø¨ÙØ§Ø¹Ø¯Ø© Ø§ÙØ¨ÙØ§ÙØ§Øª":"Connected to the academy database","Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù":"Rattil Quran Academy","ØªØ¹ÙÙÙ Ø§ÙÙØ±Ø¢Ù ÙÙØ¹Ø±Ø¨ ÙØ§ÙØ¹Ø¬Ù":"Quran Education for Arabs and Non-Arabs"};
function translateHardcoded(){
  const rev={}; Object.entries(HARD_I18N).forEach(([a,e])=>rev[e]=a);
  const map=lang==="en"?HARD_I18N:rev;
  document.querySelectorAll("body *").forEach(el=>{ if(el.children.length||el.hasAttribute("data-keep-en")) return; const tx=el.textContent.trim();
    for(const [k,v] of Object.entries(map)){ if(tx===k||tx.endsWith(" "+k)){ el.textContent=tx.replace(k,v); break; } } });
  const g=document.getElementById("homeNavGrid");
  if(g) g.innerHTML=HOME_NAV.map(([ic,ar,en,id])=>`<button type="button" class="card" data-home-nav="${id}" style="text-align:center;cursor:pointer;font-size:18px"><img src="${ic}" alt="" style="width:100%;height:130px;object-fit:cover;border-radius:12px;margin-bottom:10px"><strong>${lang==="ar"?ar:en}${cardLight()}</strong></button>`).join("");
}

/* ---------- country dial-code picker (flag + name + code) ---------- */
const COUNTRY_DIAL="AF:93 AL:355 DZ:213 AS:1684 AD:376 AO:244 AI:1264 AQ:672 AG:1268 AR:54 AM:374 AW:297 AU:61 AT:43 AZ:994 BS:1242 BH:973 BD:880 BB:1246 BY:375 BE:32 BZ:501 BJ:229 BM:1441 BT:975 BO:591 BQ:599 BA:387 BW:267 BR:55 IO:246 BN:673 BG:359 BF:226 BI:257 KH:855 CM:237 CA:1 KY:1345 CF:236 TD:235 CL:56 CN:86 CX:61 CC:61 CO:57 KM:269 CG:242 CD:243 CK:682 CR:506 CI:225 HR:385 CU:53 CW:599 CY:357 CZ:420 DK:45 DJ:253 DM:1767 DO:1809 EC:593 EG:20 SV:503 GQ:240 ER:291 EE:372 SZ:268 ET:251 FK:500 FO:298 FJ:679 FI:358 FR:33 GF:594 PF:689 GA:241 GM:220 GE:995 DE:49 GH:233 GI:350 GR:30 GL:299 GD:1473 GP:590 GU:1671 GT:502 GG:44 GN:224 GW:245 GY:592 HT:509 HN:504 HK:852 HU:36 IS:354 IN:91 ID:62 IR:98 IQ:964 IE:353 IM:44 IL:972 IT:39 JM:1876 JP:81 JE:44 JO:962 KZ:7 KE:254 KI:686 KP:850 KR:82 KW:965 KG:996 LA:856 LV:371 LB:961 LS:266 LR:231 LY:218 LI:423 LT:370 LU:352 MO:853 MG:261 MW:265 MY:60 MV:960 ML:223 MT:356 MH:692 MQ:596 MR:222 MU:230 YT:262 MX:52 FM:691 MD:373 MC:377 MN:976 ME:382 MS:1664 MA:212 MZ:258 MM:95 NA:264 NR:674 NP:977 NL:31 NC:687 NZ:64 NI:505 NE:227 NG:234 NU:683 NF:672 MK:389 MP:1670 NO:47 OM:968 PK:92 PS:970 PA:507 PG:675 PY:595 PE:51 PH:63 PN:64 PL:48 PT:351 PR:1787 QA:974 RE:262 RO:40 RU:7 RW:250 BL:590 SH:290 KN:1869 LC:1758 MF:590 PM:508 VC:1784 WS:685 SM:378 ST:239 SA:966 SN:221 RS:381 SC:248 SL:232 SG:65 SX:1721 SK:421 SI:386 SB:677 SO:252 ZA:27 SS:211 ES:34 LK:94 SD:249 SR:597 SJ:47 SE:46 CH:41 SY:963 TW:886 TJ:992 TZ:255 TH:66 TL:670 TG:228 TK:690 TO:676 TT:1868 TN:216 TR:90 TM:993 TC:1649 TV:688 UG:256 UA:380 AE:971 GB:44 US:1 UY:598 UZ:998 VU:678 VA:379 VE:58 VN:84 VG:1284 VI:1340 WF:681 EH:212 YE:967 ZM:260 ZW:263 AX:358 XK:383".split(" ").map(x=>x.split(":"));
function flagEmoji(iso){ return iso.replace(/./g,c=>String.fromCodePoint(127397+c.charCodeAt(0))); }
/* country pickers for the trial form: saved as the English country name */
function buildCountryLists(){
  const make=l=>{ try{ return new Intl.DisplayNames([l],{type:"region"}); }catch(_){ return null; } };
  const en=make("en"), local=make(lang==="ar"?"ar":"en");
  const list=COUNTRY_DIAL.map(([iso])=>({iso,value:(en&&en.of(iso))||iso,name:(local&&local.of(iso))||iso}))
    .sort((a,b)=>a.name.localeCompare(b.name,lang==="ar"?"ar":"en"));
  document.querySelectorAll("select[data-country-list]").forEach(sel=>{ const prev=sel.value;
    sel.innerHTML=`<option value="">${lang==="ar"?"Ø§Ø®ØªØ± Ø§ÙØ¯ÙÙØ©":"Choose a country"}</option>`+list.map(c=>`<option value="${esc(c.value)}" data-iso="${c.iso}">${flagEmoji(c.iso)} ${esc(c.name)}</option>`).join("");
    sel.value=prev; });
}
function buildCountryCodes(){
  buildCountryLists();
  const sels=document.querySelectorAll("[data-country-code]"); if(!sels.length) return;
  let names=null; try{ names=new Intl.DisplayNames([lang==="ar"?"ar":"en"],{type:"region"}); }catch(_){}
  const list=COUNTRY_DIAL.map(([iso,dial])=>({iso,dial,name:(names&&names.of(iso))||iso}))
    .sort((a,b)=>a.name.localeCompare(b.name,lang==="ar"?"ar":"en"));
    sels.forEach(sel=>{
    const prev=sel.dataset.iso||sel.selectedOptions[0]?.dataset.iso||"";
    sel.innerHTML=`<option value="" data-iso="">${lang==="ar"?"ÙÙØ¯ Ø§ÙØ¯ÙÙØ©":"Code"}</option>`+list.map(c=>`<option value="${c.dial}" data-iso="${c.iso}">${flagEmoji(c.iso)} +${c.dial} ${esc(c.name)}</option>`).join("");
    sel.required=!!sel.parentNode.querySelector("input")?.required;
    const opt=[...sel.options].find(o=>o.dataset.iso===prev)||sel.options[0];
    if(opt){ sel.selectedIndex=opt.index; sel.dataset.iso=opt.dataset.iso; }
    sel.setAttribute("aria-label",lang==="ar"?"Ø§Ø®ØªØ± Ø§ÙØ¯ÙÙØ© ÙÙÙØ¯ Ø§ÙØ§ØªØµØ§Ù":"Choose country and dial code");
    sel.onchange=()=>{ sel.dataset.iso=sel.selectedOptions[0]?.dataset.iso||""; };
  });
}
/* choosing the country fills its dial code */
document.addEventListener("change",e=>{ const c=e.target; if(!c||c.name!=="residence_country") return;
  const iso=c.selectedOptions[0]?.dataset.iso, sel=c.form&&c.form.querySelector('[name="whatsapp_country"]'); if(!iso||!sel) return;
  const opt=[...sel.options].find(o=>o.dataset.iso===iso); if(opt){ sel.selectedIndex=opt.index; sel.dataset.iso=iso; } });
const latinDigits=v=>String(v||"").replace(/[Ù -Ù©]/g,d=>d.charCodeAt(0)-1632).replace(/[Û°-Û¹]/g,d=>d.charCodeAt(0)-1776);
/* WhatsApp fields take a number only: letters used to pass and reach the admin as "-" */
document.addEventListener("input",e=>{ const i=e.target; if(!i||!/^(parent_)?whatsapp$/.test(i.name||"")||i.closest("#siteSettingsForm")) return;
  const v=latinDigits(i.value).trim(), ok=!v||(/^[0-9+() .-]+$/.test(v)&&v.replace(/[^0-9]/g,"").length>=6);
  i.setCustomValidity(ok?"":(lang==="ar"?"Ø£Ø¯Ø®Ù Ø±ÙÙ ÙØ§ØªØ³Ø§Ø¨ ØµØ­ÙØ­ÙØ§Ø Ø£Ø±ÙØ§Ù ÙÙØ·.":"Enter a valid WhatsApp number, digits only.")); });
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
function arText(){ return {"Rattil Quran Academy": "Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù", "Teaching the Qur'an to Arabs and Non-Arabs": "ØªØ¹ÙÙÙ Ø§ÙÙØ±Ø¢Ù ÙÙØ¹Ø±Ø¨ ÙØ§ÙØ¹Ø¬Ù", "Rattil Quran Academy logo": "Ø´Ø¹Ø§Ø± Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù", "Rattil Quran Academy â Online Qur'an Classes for Arabs and Non-Arabs": "Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù â Ø­ØµØµ ÙØ±Ø¢Ù Ø£ÙÙÙØ§ÙÙ ÙÙØ¹Ø±Ø¨ ÙØ§ÙØ¹Ø¬Ù", "Country code": "ÙÙØ¯ Ø§ÙØ¯ÙÙØ©", "e.g. Monday 6pm your time": "ÙØ«Ø§Ù: Ø§ÙØ§Ø«ÙÙÙ Ù¦ ÙØ³Ø§Ø¡Ù Ø¨ØªÙÙÙØªÙ", "Coupon code": "ÙÙØ¯ Ø§ÙØ®ØµÙ", "Placement test": "Ø§Ø®ØªØ¨Ø§Ø± ØªØ­Ø¯ÙØ¯ Ø§ÙÙØ³ØªÙÙ", "Can you read Arabic letters?": "ÙÙ ØªØ³ØªØ·ÙØ¹ ÙØ±Ø§Ø¡Ø© Ø§ÙØ­Ø±ÙÙ Ø§ÙØ¹Ø±Ø¨ÙØ©Ø", "No, I am a complete beginner": "ÙØ§Ø Ø£ÙØ§ ÙØ¨ØªØ¯Ø¦ ØªÙØ§ÙÙØ§", "Yes, slowly with spelling": "ÙØ¹ÙØ Ø¨Ø¨Ø·Ø¡ ÙØ¨Ø§ÙØªÙØ¬Ù", "Yes, I read the Qur'an and want Tajweed / memorization": "ÙØ¹ÙØ Ø£ÙØ±Ø£ Ø§ÙÙØ±Ø¢Ù ÙØ£Ø±ÙØ¯ Ø§ÙØªØ¬ÙÙØ¯ Ø£Ù Ø§ÙØ­ÙØ¸", "Show my level": "Ø§Ø¹Ø±Ù ÙØ³ØªÙØ§Ù", "Do I need to know Arabic before the free trial?": "ÙÙ ÙÙØ²Ù Ø£Ù Ø£Ø¹Ø±Ù Ø§ÙØ¹Ø±Ø¨ÙØ© ÙØ¨Ù Ø§ÙØ­ØµØ© Ø§ÙØªØ¬Ø±ÙØ¨ÙØ©Ø", "No. We start from the basics if you are a beginner, or tailor your plan if you already read and want to improve pronunciation and Tajweed.": "ÙØ§. ÙØ¨Ø¯Ø£ ÙÙ Ø§ÙØ£Ø³Ø§Ø³ÙØ§Øª Ø¥Ù ÙÙØª ÙØ¨ØªØ¯Ø¦ÙØ§Ø Ø£Ù ÙØ¶Ø¹ ÙÙ Ø®Ø·Ø© ÙÙØ§Ø³Ø¨Ø© Ø¥Ù ÙÙØª ØªÙØ±Ø£ ÙØªØ±ÙØ¯ ØªØ­Ø³ÙÙ Ø§ÙÙØ·Ù ÙØ§ÙØªØ¬ÙÙØ¯.", "How do I see class times in my local time zone?": "ÙÙÙ Ø£Ø¹Ø±Ù ÙÙØ§Ø¹ÙØ¯ Ø§ÙØ­ØµØµ Ø¨ØªÙÙÙØª Ø¨ÙØ¯ÙØ", "Your dashboard and reminder messages automatically show times in your local time zone.": "ÙÙØ­Ø© Ø­Ø³Ø§Ø¨Ù ÙØ±Ø³Ø§Ø¦Ù Ø§ÙØªØ°ÙÙØ± ØªØ¹Ø±Ø¶ Ø§ÙÙÙØ§Ø¹ÙØ¯ Ø¨ØªÙÙÙØª Ø¨ÙØ¯Ù ØªÙÙØ§Ø¦ÙÙØ§.", "What if I am late or need to reschedule?": "ÙØ§Ø°Ø§ ÙÙ ØªØ£Ø®Ø±Øª Ø£Ù Ø§Ø­ØªØ¬Øª ÙØªØºÙÙØ± Ø§ÙÙÙØ¹Ø¯Ø", "Let us know in advance through your account or WhatsApp so we can help reschedule based on our class policy.": "Ø£Ø¨ÙØºÙØ§ ÙØ³Ø¨ÙÙØ§ ÙÙ Ø­Ø³Ø§Ø¨Ù Ø£Ù Ø¹Ø¨Ø± WhatsApp ÙÙØ³Ø§Ø¹Ø¯Ù ÙÙ ØªØºÙÙØ± Ø§ÙÙÙØ¹Ø¯ Ø­Ø³Ø¨ Ø³ÙØ§Ø³Ø© Ø§ÙØ­ØµØµ.", "How do I join a class? Do I need software?": "ÙÙÙ Ø£Ø¯Ø®Ù Ø§ÙØ­ØµØ©Ø ÙÙÙ Ø£Ø­ØªØ§Ø¬ Ø¥ÙÙ Ø¨Ø±ÙØ§ÙØ¬Ø", "Log in 3 minutes early and click Join Class â your class meets on the method you chose in the form â Google Meet or Zoom only â and the class link is sent to your email.": "Ø³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ ÙØ¨Ù Ø§ÙÙÙØ¹Ø¯ Ø¨Ø«ÙØ§Ø« Ø¯ÙØ§Ø¦Ù ÙØ§Ø¶ØºØ· Ø¹ÙÙ Ø¯Ø®ÙÙ Ø§ÙØ­ØµØ©. ØªÙØ¹ÙØ¯ Ø§ÙØ­ØµØ© Ø¹ÙÙ Ø§ÙÙØ³ÙÙØ© Ø§ÙØªÙ Ø§Ø®ØªØ±ØªÙØ§ ÙÙ Ø§ÙÙÙÙØ°Ø¬ (Google Meet Ø£Ù Zoom ÙÙØ·)Ø ÙÙØµÙÙ Ø±Ø§Ø¨Ø·ÙØ§ Ø¹ÙÙ Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ.", "What if my internet drops during class?": "ÙØ§Ø°Ø§ ÙÙ Ø§ÙÙØ·Ø¹ Ø§ÙØ¥ÙØªØ±ÙØª Ø£Ø«ÙØ§Ø¡ Ø§ÙØ­ØµØ©Ø", "Refresh the page or turn off your camera to save bandwidth, and contact us if the issue continues.": "Ø­Ø¯ÙØ« Ø§ÙØµÙØ­Ø© Ø£Ù Ø£ØºÙÙ Ø§ÙÙØ§ÙÙØ±Ø§ ÙØªÙÙÙØ± Ø§ÙØ¥ÙØªØ±ÙØªØ ÙØªÙØ§ØµÙ ÙØ¹ÙØ§ Ø¥Ù Ø§Ø³ØªÙØ±Øª Ø§ÙÙØ´ÙÙØ©.", "How do I submit recitation homework?": "ÙÙÙ Ø£Ø±Ø³Ù ÙØ§Ø¬Ø¨ Ø§ÙØªÙØ§ÙØ©Ø", "Record a short audio in the Recitation room section and send it to your teacher, then check your teacher's notes after the lesson.": "Ø³Ø¬ÙÙ ÙÙØ·Ø¹ÙØ§ ÙØµÙØ±ÙØ§ ÙÙ ØºØ±ÙØ© Ø§ÙØªØ³ÙÙØ¹ ÙØ£Ø±Ø³ÙÙ Ø¥ÙÙ ÙØ¹ÙÙÙØ Ø«Ù Ø±Ø§Ø¬Ø¹ ÙÙØ§Ø­Ø¸Ø§Øª ÙØ¹ÙÙÙ Ø¨Ø¹Ø¯ Ø§ÙØ­ØµØ©.", "How do I check my renewal date?": "ÙÙÙ Ø£Ø¹Ø±Ù ÙÙØ¹Ø¯ ØªØ¬Ø¯ÙØ¯ Ø§Ø´ØªØ±Ø§ÙÙØ", "Your profile shows your next renewal date and plan status, and you receive reminders before it is due.": "ÙØ¸ÙØ± ÙÙ Ø­Ø³Ø§Ø¨Ù ÙÙØ¹Ø¯ Ø§ÙØªØ¬Ø¯ÙØ¯ Ø§ÙÙØ§Ø¯Ù ÙØ­Ø§ÙØ© Ø§ÙØ¨Ø§ÙØ©Ø ÙØªØµÙÙ Ø±Ø³Ø§Ø¦Ù ØªØ°ÙÙØ± ÙØ¨Ù ÙÙØ¹Ø¯Ù.", "Class attendance & make-up policy": "Ø³ÙØ§Ø³Ø© Ø§ÙØ­Ø¶ÙØ± ÙØ§ÙØ­ØµØµ Ø§ÙØªØ¹ÙÙØ¶ÙØ©", "The teacher waits 10 minutes after the scheduled start. If you join within 10 minutes, the class runs for the remaining time. If you are more than 10 minutes late or absent without at least 4 hours' advance notice, the session counts as used. With at least 4 hours' notice, a make-up session is scheduled. If the teacher is more than 10 minutes late or unavailable, you receive a full make-up class free. Technical issues on the platform or teacher side are made up.": "ÙÙØªØ¸Ø± Ø§ÙÙØ¹ÙÙ Ù¡Ù  Ø¯ÙØ§Ø¦Ù Ø¨Ø¹Ø¯ ÙÙØ¹Ø¯ Ø§ÙØ¨Ø¯Ø¡. Ø¥Ø°Ø§ Ø¯Ø®ÙØª Ø®ÙØ§ÙÙØ§ ØªØ³ØªÙØ± Ø§ÙØ­ØµØ© ÙÙ Ø§ÙÙÙØª Ø§ÙÙØªØ¨ÙÙ. ÙØ¥Ø°Ø§ ØªØ£Ø®Ø±Øª Ø£ÙØ«Ø± ÙÙ Ù¡Ù  Ø¯ÙØ§Ø¦Ù Ø£Ù ØºØ¨Øª Ø¯ÙÙ Ø¥Ø¨ÙØ§Øº ÙØ¨Ù Ù¤ Ø³Ø§Ø¹Ø§Øª Ø¹ÙÙ Ø§ÙØ£ÙÙØ ØªÙØ­ØªØ³Ø¨ Ø§ÙØ­ØµØ©. ÙÙØ¹ Ø§ÙØ¥Ø¨ÙØ§Øº ÙØ¨Ù Ù¤ Ø³Ø§Ø¹Ø§Øª Ø¹ÙÙ Ø§ÙØ£ÙÙ ÙØ­Ø¯Ø¯ Ø­ØµØ© ØªØ¹ÙÙØ¶ÙØ©. ÙØ¥Ø°Ø§ ØªØ£Ø®Ø± Ø§ÙÙØ¹ÙÙ Ø£ÙØ«Ø± ÙÙ Ù¡Ù  Ø¯ÙØ§Ø¦Ù Ø£Ù ØªØ¹Ø°Ø± Ø­Ø¶ÙØ±ÙØ ØªØ­ØµÙ Ø¹ÙÙ Ø­ØµØ© ØªØ¹ÙÙØ¶ÙØ© ÙØ§ÙÙØ© ÙØ¬Ø§ÙÙØ§. ÙÙØ¹ÙÙØ¶ Ø£ÙØ¶ÙØ§ Ø§ÙØ£Ø¹Ø·Ø§Ù Ø§ÙÙÙÙØ© ÙÙ Ø¬ÙØ© Ø§ÙÙÙØµØ© Ø£Ù Ø§ÙÙØ¹ÙÙ.", "Baa (b)": "Ø¨Ø§Ø¡", "Taa (t)": "ØªØ§Ø¡", "Thaa (th)": "Ø«Ø§Ø¡", "Correct! Baa â one dot below. Well done.": "ØµØ­ÙØ­! Ø§ÙØ¨Ø§Ø¡ ØªØ­ØªÙØ§ ÙÙØ·Ø© ÙØ§Ø­Ø¯Ø©. Ø£Ø­Ø³ÙØª.", "Try again â look at the dots under the letter.": "Ø­Ø§ÙÙ ÙØ±Ø© Ø£Ø®Ø±ÙØ Ø§ÙØ¸Ø± Ø¥ÙÙ Ø§ÙÙÙØ· ØªØ­Øª Ø§ÙØ­Ø±Ù.", "Recitation room": "ØºØ±ÙØ© Ø§ÙØªØ³ÙÙØ¹", "Live class contact": "Ø§ÙØªÙØ§ØµÙ ÙÙ Ø§ÙØ­ØµØ© Ø§ÙÙØ¨Ø§Ø´Ø±Ø©", "Classes meet on": "ØªÙØ¹ÙØ¯ Ø§ÙØ­ØµØµ Ø¹ÙÙ", "or": "Ø£Ù", "only â whichever method the student chose in the trial / subscription form. The join button for that method appears in the student and teacher portals once the class link is added.": "ÙÙØ·Ø Ø­Ø³Ø¨ ÙØ§ Ø§Ø®ØªØ§Ø±Ù Ø§ÙØ·Ø§ÙØ¨ ÙÙ ÙÙÙØ°Ø¬ Ø§ÙØªØ¬Ø±Ø¨Ø© Ø£Ù Ø§ÙØ§Ø´ØªØ±Ø§Ù. ÙØ¸ÙØ± Ø²Ø± Ø§ÙØ¯Ø®ÙÙ ÙÙ Ø­Ø³Ø§Ø¨Ù Ø§ÙØ·Ø§ÙØ¨ ÙØ§ÙÙØ¹ÙÙ Ø¨Ø¹Ø¯ Ø¥Ø¶Ø§ÙØ© Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ©.", "Record your recitation": "Ø³Ø¬ÙÙ ØªÙØ§ÙØªÙ", "Record a short recitation and send it to your teacher for correction between lessons.": "Ø³Ø¬ÙÙ ØªÙØ§ÙØ© ÙØµÙØ±Ø© ÙØ£Ø±Ø³ÙÙØ§ Ø¥ÙÙ ÙØ¹ÙÙÙ ÙÙØµØ­Ø­ÙØ§ Ø¨ÙÙ Ø§ÙØ­ØµØµ.", "â Start recording": "â Ø§Ø¨Ø¯Ø£ Ø§ÙØªØ³Ø¬ÙÙ", "â  Stop": "â  Ø¥ÙÙØ§Ù", "Download recording": "ØªÙØ²ÙÙ Ø§ÙØªØ³Ø¬ÙÙ", "Send the file to your teacher on WhatsApp.": "Ø£Ø±Ø³Ù Ø§ÙÙÙÙ Ø¥ÙÙ ÙØ¹ÙÙÙ Ø¹Ø¨Ø± ÙØ§ØªØ³Ø§Ø¨.", "Quick phrases for teachers": "Ø¹Ø¨Ø§Ø±Ø§Øª Ø³Ø±ÙØ¹Ø© ÙÙÙØ¹ÙÙÙÙ", "Tap to copy:": "Ø§Ø¶ØºØ· ÙÙÙØ³Ø®:", "Repeat the verse slowly.": "Ø£Ø¹Ø¯ Ø§ÙØ¢ÙØ© Ø¨Ø¨Ø·Ø¡.", "Watch the kasrah (short i sound).": "Ø§ÙØªØ¨Ù ÙÙÙØ³Ø±Ø©.", "Excellent, may Allah bless you.": "ÙÙØªØ§Ø²Ø Ø¨Ø§Ø±Ù Ø§ÙÙÙ ÙÙÙ.", "Listen to the reciter and repeat.": "Ø§Ø³ØªÙØ¹ Ø¥ÙÙ Ø§ÙÙØ§Ø±Ø¦ ÙÙØ±Ø±.", "Slow down a little and read clearly.": "ØªÙÙÙÙ ÙÙÙÙÙØ§ ÙØ§ÙØ±Ø£ Ø¨ÙØ¶ÙØ­.", "Copied: ": "ØªÙ Ø§ÙÙØ³Ø®: ", "Quick post-session evaluation (under 2 minutes)": "ØªÙÙÙÙ Ø³Ø±ÙØ¹ Ø¨Ø¹Ø¯ Ø§ÙØ­ØµØ© (Ø£ÙÙ ÙÙ Ø¯ÙÙÙØªÙÙ)", "Student name": "Ø§Ø³Ù Ø§ÙØ·Ø§ÙØ¨", "Session date": "ØªØ§Ø±ÙØ® Ø§ÙØ­ØµØ©", "Session type": "ÙÙØ¹ Ø§ÙØ­ØµØ©", "Foundation & Reading": "Ø§ÙØªØ£Ø³ÙØ³ ÙØ§ÙÙØ±Ø§Ø¡Ø©", "New Memorization": "Ø­ÙØ¸ Ø¬Ø¯ÙØ¯", "Revision": "ÙØ±Ø§Ø¬Ø¹Ø©", "Recitation & Tajweed": "Ø§ÙØªÙØ§ÙØ© ÙØ§ÙØªØ¬ÙÙØ¯", "Overall": "Ø§ÙØªÙÙÙÙ Ø§ÙØ¹Ø§Ù", "Excellent â Strong mastery": "ÙÙØªØ§Ø² â Ø¥ØªÙØ§Ù ÙÙÙ", "Very Good â Minor focus needed": "Ø¬ÙØ¯ Ø¬Ø¯ÙØ§ â ÙØ­ØªØ§Ø¬ ØªØ±ÙÙØ²ÙØ§ Ø¨Ø³ÙØ·ÙØ§", "Fair â Needs more repetition": "ÙÙØ¨ÙÙ â ÙØ­ØªØ§Ø¬ ØªÙØ±Ø§Ø±ÙØ§ Ø£ÙØ«Ø±", "Needs Extra Practice": "ÙØ­ØªØ§Ø¬ ØªØ¯Ø±ÙØ¨ÙØ§ Ø¥Ø¶Ø§ÙÙÙØ§", "Recited today (surah & verses)": "ÙØ§ ØªÙÙÙ Ø§ÙÙÙÙ (Ø§ÙØ³ÙØ±Ø© ÙØ§ÙØ¢ÙØ§Øª)", "New memorization homework": "ÙØ§Ø¬Ø¨ Ø§ÙØ­ÙØ¸ Ø§ÙØ¬Ø¯ÙØ¯", "Revision homework": "ÙØ§Ø¬Ø¨ Ø§ÙÙØ±Ø§Ø¬Ø¹Ø©", "Focus points": "ÙÙØ§Ø· Ø§ÙØªØ±ÙÙØ²", "Letter Articulation (Makharij)": "ÙØ®Ø§Ø±Ø¬ Ø§ÙØ­Ø±ÙÙ", "Short & Long Vowels (Harakat & Madd)": "Ø§ÙØ­Ø±ÙØ§Øª ÙØ§ÙÙØ¯ÙØ¯", "Tajweed Rules (Ghunnah / Madd / Izhar / Ikhfa / Idgham / Qalqalah)": "Ø£Ø­ÙØ§Ù Ø§ÙØªØ¬ÙÙØ¯ (Ø§ÙØºÙØ© / Ø§ÙÙØ¯ / Ø§ÙØ¥Ø¸ÙØ§Ø± / Ø§ÙØ¥Ø®ÙØ§Ø¡ / Ø§ÙØ¥Ø¯ØºØ§Ù / Ø§ÙÙÙÙÙØ©)", "Stopping & Starting (Waqf & Ibtida)": "Ø§ÙÙÙÙ ÙØ§ÙØ§Ø¨ØªØ¯Ø§Ø¡", "Reading Pace â slower & clearer": "Ø³Ø±Ø¹Ø© Ø§ÙÙØ±Ø§Ø¡Ø© â Ø£Ø¨Ø·Ø£ ÙØ£ÙØ¶Ø­", "Extra teacher note": "ÙÙØ§Ø­Ø¸Ø© Ø¥Ø¶Ø§ÙÙØ© ÙÙ Ø§ÙÙØ¹ÙÙ", "Create evaluation message": "Ø¥ÙØ´Ø§Ø¡ Ø±Ø³Ø§ÙØ© Ø§ÙØªÙÙÙÙ", "Copy message": "ÙØ³Ø® Ø§ÙØ±Ø³Ø§ÙØ©", "Copied â": "ØªÙ Ø§ÙÙØ³Ø® â", "Al-Mulk 1-5": "Ø§ÙÙÙÙ Ù¡-Ù¥", "Al-Mulk 6-10": "Ø§ÙÙÙÙ Ù¦-Ù¡Ù ", "Juz Amma / Al-Mulk": "Ø¬Ø²Ø¡ Ø¹Ù / Ø§ÙÙÙÙ", "Juz Amma / Surah Al-Mulk / Level 1": "Ø¬Ø²Ø¡ Ø¹Ù / Ø³ÙØ±Ø© Ø§ÙÙÙÙ / Ø§ÙÙØ³ØªÙÙ Ø§ÙØ£ÙÙ", "Certificate of completion": "Ø´ÙØ§Ø¯Ø© Ø¥ØªÙØ§Ù", "Completed": "ÙØ§ Ø£ØªÙÙ Ø§ÙØ·Ø§ÙØ¨", "Create certificate": "Ø¥ÙØ´Ø§Ø¡ Ø§ÙØ´ÙØ§Ø¯Ø©", "Student": "Ø§ÙØ·Ø§ÙØ¨", "Quran level": "ÙØ³ØªÙÙ ÙÙ Ø§ÙÙØ±Ø¢Ù", "RATTIL QURAN ACADEMY": "Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù", "Certificate of Completion": "Ø´ÙØ§Ø¯Ø© Ø¥ØªÙØ§Ù", "This is to certify that": "ÙØ´ÙØ¯ Ø¨Ø£Ù", "has successfully completed": "ÙØ¯ Ø£ØªÙ Ø¨ÙØ¬Ø§Ø­", "May Allah bless your Quran journey": "Ø¨Ø§Ø±Ù Ø§ÙÙÙ ÙÙ Ø±Ø­ÙØªÙ ÙØ¹ Ø§ÙÙØ±Ø¢Ù", "Print / save as PDF": "Ø·Ø¨Ø§Ø¹Ø© / Ø­ÙØ¸ PDF", "Policies": "Ø§ÙØ³ÙØ§Ø³Ø§Øª", "Privacy Policy": "Ø³ÙØ§Ø³Ø© Ø§ÙØ®ØµÙØµÙØ©", "Terms & Conditions": "Ø§ÙØ´Ø±ÙØ· ÙØ§ÙØ£Ø­ÙØ§Ù", "Refund Policy": "Ø³ÙØ§Ø³Ø© Ø§ÙØ§Ø³ØªØ±Ø¯Ø§Ø¯", "We collect only the contact and learning information needed to run classes. Children's data is handled through parents/guardians. We do not sell personal data. Contact us on WhatsApp to access or delete your data.": "ÙØ¬ÙØ¹ ÙÙØ· Ø¨ÙØ§ÙØ§Øª Ø§ÙØªÙØ§ØµÙ ÙØ§ÙØªØ¹ÙÙÙ Ø§ÙÙØ§Ø²ÙØ© ÙØ¥Ø¯Ø§Ø±Ø© Ø§ÙØ­ØµØµ. ÙØªØ¹Ø§ÙÙ ÙØ¹ Ø¨ÙØ§ÙØ§Øª Ø§ÙØ£Ø·ÙØ§Ù ÙÙ Ø®ÙØ§Ù Ø£ÙÙÙØ§Ø¡ Ø§ÙØ£ÙÙØ±. ÙØ§ ÙØ¨ÙØ¹ Ø§ÙØ¨ÙØ§ÙØ§Øª Ø§ÙØ´Ø®ØµÙØ©. ØªÙØ§ØµÙ ÙØ¹ÙØ§ Ø¹ÙÙ WhatsApp ÙÙØ§Ø·ÙØ§Ø¹ Ø¹ÙÙ Ø¨ÙØ§ÙØ§ØªÙ Ø£Ù Ø­Ø°ÙÙØ§.", "Classes are one-to-one online, 30 minutes unless stated otherwise. Attendance and make-up rules follow the policy in the FAQ. Communication with teachers stays through official academy channels.": "Ø§ÙØ­ØµØµ ÙØ±Ø¯ÙØ© Ø¹Ø¨Ø± Ø§ÙØ¥ÙØªØ±ÙØªØ ÙØ¯ØªÙØ§ Ù£Ù  Ø¯ÙÙÙØ© ÙØ§ ÙÙ ÙÙØ°ÙØ± ØºÙØ± Ø°ÙÙ. ÙÙØ§Ø¹Ø¯ Ø§ÙØ­Ø¶ÙØ± ÙØ§ÙØªØ¹ÙÙØ¶ Ø­Ø³Ø¨ Ø§ÙØ³ÙØ§Ø³Ø© Ø§ÙÙØ°ÙÙØ±Ø© ÙÙ Ø§ÙØ£Ø³Ø¦ÙØ© Ø§ÙØ´Ø§Ø¦Ø¹Ø©. Ø§ÙØªÙØ§ØµÙ ÙØ¹ Ø§ÙÙØ¹ÙÙÙÙ ÙÙÙÙ Ø¹Ø¨Ø± ÙÙÙØ§Øª Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ© Ø§ÙØ±Ø³ÙÙØ©.", "Unused paid classes may be refunded or credited by contacting the academy on WhatsApp; completed classes are non-refundable. Quarterly, half-yearly and yearly plans are available on request with the same monthly class structure.": "ÙÙÙÙ Ø§Ø³ØªØ±Ø¯Ø§Ø¯ ÙÙÙØ© Ø§ÙØ­ØµØµ Ø§ÙÙØ¯ÙÙØ¹Ø© ØºÙØ± Ø§ÙÙØ³ØªØ®Ø¯ÙØ© Ø£Ù ØªØ±Ø­ÙÙÙØ§ Ø¨Ø§ÙØªÙØ§ØµÙ ÙØ¹ Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ© Ø¹ÙÙ WhatsAppØ Ø£ÙØ§ Ø§ÙØ­ØµØµ Ø§ÙÙÙØªÙÙØ© ÙÙØ§ ØªÙØ³ØªØ±Ø¯. ÙØªØªÙÙØ± Ø¹ÙØ¯ Ø§ÙØ·ÙØ¨ Ø¨Ø§ÙØ§Øª Ø±Ø¨Ø¹ Ø³ÙÙÙØ© ÙÙØµÙ Ø³ÙÙÙØ© ÙØ³ÙÙÙØ© Ø¨ÙÙØ³ ÙØ¸Ø§Ù Ø§ÙØ­ØµØµ Ø§ÙØ´ÙØ±Ù.", "Recording is not supported in this browser. Please open this page in Chrome or Edge, or send a voice note to your teacher on WhatsApp.": "Ø§ÙØªØ³Ø¬ÙÙ ØºÙØ± ÙØ¯Ø¹ÙÙ ÙÙ ÙØ°Ø§ Ø§ÙÙØªØµÙØ­. Ø§ÙØªØ­ Ø§ÙØµÙØ­Ø© ÙÙ Chrome Ø£Ù EdgeØ Ø£Ù Ø£Ø±Ø³Ù Ø±Ø³Ø§ÙØ© ØµÙØªÙØ© Ø¥ÙÙ ÙØ¹ÙÙÙ Ø¹ÙÙ WhatsApp.", "Allow microphone access when your browser asksâ¦": "Ø§Ø³ÙØ­ Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù Ø§ÙÙÙÙØ±ÙÙÙÙ Ø¹ÙØ¯ÙØ§ ÙØ·ÙØ¨ Ø§ÙÙØªØµÙØ­â¦", "Recording ready â listen above, or download it and send it to your teacher.": "Ø§ÙØªØ³Ø¬ÙÙ Ø¬Ø§ÙØ². Ø§Ø³ØªÙØ¹ Ø¥ÙÙÙ Ø¨Ø§ÙØ£Ø¹ÙÙØ Ø£Ù ÙØ²ÙÙÙ ÙØ£Ø±Ø³ÙÙ Ø¥ÙÙ ÙØ¹ÙÙÙ.", "Recordingâ¦ tap Stop when you finish.": "Ø¬Ø§Ø±Ù Ø§ÙØªØ³Ø¬ÙÙâ¦ Ø§Ø¶ØºØ· Ø¥ÙÙØ§Ù Ø¹ÙØ¯ Ø§ÙØ§ÙØªÙØ§Ø¡.", "Microphone permission was not given, so recording did not start. Allow the microphone in your browser settings and try again, or send a voice note to your teacher on WhatsApp.": "ÙÙ ÙÙØ³ÙØ­ Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù Ø§ÙÙÙÙØ±ÙÙÙÙ ÙÙÙ ÙØ¨Ø¯Ø£ Ø§ÙØªØ³Ø¬ÙÙ. Ø§Ø³ÙØ­ Ø¨Ù ÙÙ Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ø§ÙÙØªØµÙØ­ ÙØ­Ø§ÙÙ ÙØ±Ø© Ø£Ø®Ø±ÙØ Ø£Ù Ø£Ø±Ø³Ù Ø±Ø³Ø§ÙØ© ØµÙØªÙØ© Ø¥ÙÙ ÙØ¹ÙÙÙ Ø¹ÙÙ WhatsApp."}; }
function say(x){ return lang==="ar" ? (arText()[x]||x) : x; }
function localizeStatic(){
  const map=arText(), ar=lang==="ar", norm=s=>s.replace(/\s+/g," ").trim();
  document.title=say("Rattil Quran Academy â Online Qur'an Classes for Arabs and Non-Arabs");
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
  localStorage.setItem("turjuman-lang",lang); const lb=$("#langBtn"); if(lb){ lb.classList.remove("hidden"); lb.textContent = lang==="ar" ? "English" : "Ø§ÙØ¹Ø±Ø¨ÙØ©"; }
  const cards=(id,list,cls="")=>{ $(id).innerHTML=list.map(([h,p])=>`<div class="card ${cls}"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join(""); };
  renderPlans(); cards("#whyGrid",t().why); cards("#courseGrid",t().courseList);
  $("#ageGrid").innerHTML=t().ageList.map(([n,p])=>`<div class="card"><div class="age-num">${esc(n)}</div><p>${esc(p)}</p></div>`).join("");
  $("#demoHint").textContent = DEMO ? t().demoHint : "";
  document.querySelectorAll("[data-send]").forEach(b=>{ const wa=b.dataset.send==="wa"; b.innerHTML=sendIc(b.dataset.send,lang==="ar"?"Ø¥Ø±Ø³Ø§Ù":"Send"); b.setAttribute("aria-label",wa?t().sendWhats:t().sendEmail); });
  localStorage.setItem("turjuman-lang",lang); buildCountryCodes(); translateHardcoded(); syncContactNotes(); localizeStatic(); if(typeof syncAdhkar==="function") syncAdhkar();
}
$("#langBtn").onclick=()=>{ lang = lang==="ar"?"en":"ar"; applyLang(); if(me) renderPortal(); if(document.getElementById("readerSurah")) loadSurahList(); };
const langSel=$("#langSelect"); if(langSel){ langSel.value=lang; langSel.onchange=()=>{ lang=langSel.value; applyLang(); if(me) renderPortal(); if(document.getElementById("readerSurah")) loadSurahList(); }; }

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
     email is username@turjuman.local â a teacher typing his real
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
async function logout(){ if(!DEMO) await sb.auth.signOut(); sessionStorage.removeItem("turjuman-demo-user"); localStorage.removeItem("turjuman-profile"); me=null; adminNavKey=null; teacherSection=null; homeShownFor=null; stayPublic=false; sessionStorage.removeItem("turjuman-view"); dropPhotoCache(); showPublic(); }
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
    if(p&&p.active&&!me){ me=p; cacheProfile(p); return true; }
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
     that lock and deadlocks session restore â the page then looks signed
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
  return `<span class="muted">${m?(lang==="ar"?`Ø¨Ø§ÙØªØ¸Ø§Ø± Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ© Ø¹ÙÙ Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ (${methodName(m)})`:`Waiting for the class link by email (${methodName(m)})`):(lang==="ar"?"ÙÙ ÙØ®ØªØ± Ø§ÙØ·Ø§ÙØ¨ ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ Ø¨Ø¹Ø¯":"Student has not chosen a contact method yet")}</span>`; }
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
const tutSrc=id=>`assets/${id}-${TARLANG(id)}.mp4`;
function tutBtn(id){ if(!TUTORIALS[id]||SITE_SETTINGS.show_tutorials==="off") return "";
  return `<div class="tut-wrap"><button type="button" class="tut-btn" data-tut="${esc(id)}" aria-label="${esc(lang==="ar"?"Ø´Ø§ÙØ¯ Ø§ÙØ´Ø±Ø­":"Watch the tutorial")}"><span class="tut-tri"><svg viewBox="0 0 24 24" width="15" height="15" fill="#fff" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg></span><span class="tut-lbl">${lang==="ar"?"Ø´Ø±Ø­":"Watch"}</span></button></div>`; }
document.addEventListener("click",e=>{ const b=e.target.closest(".tut-btn"); if(!b) return;
  const wrap=b.closest(".tut-wrap"), next=wrap&&wrap.nextElementSibling;
  if(next&&next.classList.contains("tut-box")){ next.remove(); b.classList.remove("on"); return; }
  document.querySelectorAll(".tut-box").forEach(x=>x.remove()); document.querySelectorAll(".tut-btn.on").forEach(x=>x.classList.remove("on"));
  if(!wrap) return;
  const box=document.createElement("div"); box.className="tut-box";
  box.innerHTML=`<video src="${tutSrc(b.dataset.tut)}" controls autoplay playsinline preload="metadata"></video>`;
  wrap.after(box); b.classList.add("on"); const v=box.querySelector("video"); v.play().catch(()=>{}); });
function tutBtnPublic(id){ if(!TUTORIALS[id]||SITE_SETTINGS.show_tutorials==="off") return "";
  return `<div class="tut-wrap" data-for="${esc(id)}"><button type="button" class="tut-btn" data-tut="${esc(id)}" aria-label="شاهد الشرح · Watch the tutorial"><span class="tut-tri"><svg viewBox="0 0 24 24" width="15" height="15" fill="#fff" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg></span><span class="tut-lbl"><span class="tut-ar">شرح</span><span class="tut-en">Watch</span></span></button></div>`; }
function injectPublicTuts(){ [["#trial h2","video-1-trial"],["#subscribe h2","video-4-subscribe"]].forEach(function(pair){ const sel=pair[0], id=pair[1];
    const h=document.querySelector(sel); if(!h||!h.parentElement) return;
    const old=h.parentElement.querySelector(".tut-wrap[data-for=\""+id+"\"]"); if(old) old.remove();
    const box=document.createElement("div"); box.innerHTML=tutBtnPublic(id);
    if(box.firstElementChild) h.insertAdjacentElement("afterend", box.firstElementChild); }); }
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(injectPublicTuts, 400); });
else setTimeout(injectPublicTuts, 400);
function learnerJoinHtml(s,d){ const ar=lang==="ar";
  const l=(d.lessons||[]).find(l=>{ const u=urlMethod(l.meet_url), m=lessonMethod(s,l); return l.status==="live"&&isLiveNow(l)&&u&&(!m||u===m); });
  const done=!l&&(d.lessons||[]).some(x=>x.status==="ended"&&x.ended_at&&Date.now()-new Date(x.ended_at).getTime()<3600000);
  const tip=tutBtn("video-6-join");
  if(done) return `<div class="join-wrap"><button type="button" class="join-big done" disabled>${ar?"Ø§ÙØªÙØª Ø§ÙØ­ØµØ©":"Lesson ended"}</button></div>${tip}`;
  return (l?`<div class="join-wrap"><a class="join-big on" href="${esc(l.meet_url)}" target="_blank" rel="noopener">â¶\uFE0E ${ar?"Ø¯Ø®ÙÙ Ø§ÙØ­ØµØ© Ø§ÙØ¢Ù":"Join the lesson now"}</a></div>`
    :`<div class="join-wrap"><button type="button" class="join-big" disabled>${t().joinLesson}</button><p class="muted">${ar?"ÙØªÙØ¹ÙÙ Ø§ÙØ²Ø± Ø¹ÙØ¯ÙØ§ ÙØ±Ø³Ù Ø§ÙÙØ¹ÙÙ Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ©.":"The button turns on when your teacher sends the class link."}</p></div>`)+tip; }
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
    ?{subject:`Ø±Ø§Ø¨Ø· Ø­ØµØªÙ ÙÙ Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù â ${methodName(m)}`,
      text:`Ø§ÙØ³ÙØ§Ù Ø¹ÙÙÙÙ ${s.full_name||""}Ø Ø±Ø§Ø¨Ø· Ø­ØµØªÙ Ø¬Ø§ÙØ² â\n\n${msgBlock("Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù",[["Ø§ÙÙÙØ¹Ø¯",when],["Ø§ÙØ±Ø§Ø¨Ø·",url]])}`}
    :{subject:`Your Rattil Quran Academy class link â ${methodName(m)}`,
      text:`Assalamu alaikum ${s.full_name||""}, your class link is ready â\n\n${msgBlock("Rattil Quran Academy",[["Time",when],["Link",url]])}`}; }
/* "Send the link to the student" â TWO buttons, teacher chooses
   (Abu Aisha, 2026-12-28): email (mailto to the student's registered
   contact_email only) or WhatsApp (wa.me to the student's registered
   contact_phone only), never automatic and never the academy's/admin's
   own data. Both stay disabled with a VISIBLE note until a valid link
   for the student's chosen method is pasted and saved; a missing
   email/number disables only its own button, with its own note. */
function studentWaDigits(s){ let d=String(s.contact_phone||"").replace(/[^0-9]/g,"");
  if(d.startsWith("00")) d=d.slice(2);
  if(d.startsWith("0")){ const c=String(s.country||"");
    if(/saudi|Ø§ÙØ³Ø¹ÙØ¯ÙØ©/i.test(c)) d="966"+d.slice(1);
    else if(/egypt|ÙØµØ±/i.test(c)) d="20"+d.slice(1);
    else return ""; }
  return d.length>=8&&d.length<=15?d:""; }
/* Student details as a designed table in the teacher's card
   (Abu Aisha, 2026-12-28: Â«ØªÙØ§ØµÙÙ Ø§ÙØ·Ø§ÙØ¨ ÙØ´ Ø¸Ø§ÙØ±Ù ÙÙÙØ¹ÙÙ ÙÙÙ ÙÙ
   Ø¬Ø¯ÙÙØÂ»). Same academy-identity table as the send-to-teacher card.
   Values come automatically from the registered student/lesson data;
   a missing value says Â«ØºÙØ± ÙØ³Ø¬ÙÂ» explicitly. The student's password
   is never shown. */
function studentDetailsTableHtml(s,l){ const ar=lang==="ar";
  const missing=ar?"ØºÙØ± ÙØ³Ø¬Ù":"Not registered";
  const val=v=>{ v=String(v??"").trim(); return v?esc(v):`<span class="muted">${missing}</span>`; };
  const ltr=v=>{ v=String(v??"").trim(); return v?`<span dir="ltr">${esc(v)}</span>`:`<span class="muted">${missing}</span>`; };
  const m=lessonMethod(s,l);
  const age=s.age??s.age_group;
  const topic=s.course||s.plan||(l&&l.title&&l.title!==t().lessonDefault?l.title:"");
  const notes=String(s.notes||s.note||"").trim();
  const rows=[
    [ar?"Ø§ÙØ§Ø³Ù":"Name",val(s.full_name)],
    [ar?"Ø§ÙØ¹ÙØ±":"Age",val(age!=null&&age!==""?String(age):"")],
    [ar?"Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ":"Email",ltr(s.contact_email)],
    [ar?"ÙØ§ØªØ³Ø§Ø¨":"WhatsApp",ltr(s.contact_phone)],
    [ar?"ÙÙØ¶ÙØ¹ / Ø¨Ø§ÙØ© Ø§ÙØ­ØµØ©":"Class topic / plan",val(topic)],
    [ar?"ÙÙØ¹Ø¯ Ø§ÙØ­ØµØ©":"Class time",l&&l.starts_at?dual(l.starts_at,s):`<span class="muted">${missing}</span>`],
    [ar?"ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ":"Contact method",val(methodName(m))],
    ...(notes?[[ar?"ÙÙØ§Ø­Ø¸Ø§Øª":"Notes",esc(notes)]]:[]),
  ];
  return `<div class="teacher-data-wrap"><table class="teacher-data-table"><tbody>${rows.map(([k,v])=>`<tr><th scope="row">${esc(k)}</th><td>${v}</td></tr>`).join("")}</tbody></table></div>`; }
function sendLinkBtnsHtml(s,l,cls){ const m=lessonMethod(s,l);
  const url=l&&validMethodUrl(l.meet_url,m)?normalizeMeetUrl(l.meet_url):"";
  const email=String(s.contact_email||"").trim();
  const rawPhone=String(s.contact_phone||"").trim();
  const phone=studentWaDigits(s);
  /* v80 (Abu Aisha): the student's registered email/WhatsApp show
     automatically in the teacher's card â no manual entry â and the
     send buttons enable themselves once the class link is saved. */
  const contacts=`<span class="muted" style="display:block;margin-top:4px">${email?`ð§ <span dir="ltr">${esc(email)}</span>`:(lang==="ar"?"ð§ ÙØ§ ÙÙØ¬Ø¯ Ø¨Ø±ÙØ¯ ÙØ³Ø¬Ù ÙÙØ·Ø§ÙØ¨":"ð§ No student email registered")} Â· ${rawPhone?`ð¬ <span dir="ltr">${esc(rawPhone)}</span>`:(lang==="ar"?"ð¬ ÙØ§ ÙØ§ØªØ³Ø§Ø¨ ÙØ³Ø¬Ù ÙÙØ·Ø§ÙØ¨":"ð¬ No student WhatsApp registered")}</span>`;
  if(!url) return `<button type="button" class="send-ic ${cls||""}" aria-label="${t().sendToStudentEmail}"  disabled title="${esc(t().pasteFirst)}">${sendIc("mail",capOf("student"))}</button><button type="button" class="send-ic ${cls||""}" aria-label="${t().sendToStudentWhatsapp}"  disabled title="${esc(t().pasteFirst)}">${sendIc("wa",capOf("student"))}</button> <span class="muted">${lang==="ar"?"Ø§ÙØµÙ Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ© ÙØ§Ø­ÙØ¸Ù Ø£ÙÙÙØ§Ø ÙØ³ÙÙÙØ¹ÙÙÙ Ø§ÙØ¥Ø±Ø³Ø§Ù ØªÙÙØ§Ø¦ÙÙØ§ Ø¥ÙÙ Ø¨ÙØ§ÙØ§Øª Ø§ÙØ·Ø§ÙØ¨":"Paste and save the class link first â sending then enables automatically to the student's data"}</span>${contacts}`;
  const msg=studentLinkMsg(s,l,url);
  const emailBtn=email
    ?`<a class="send-ic ${cls||""}" aria-label="${t().sendToStudentEmail}"  href="mailto:${esc(email)}?subject=${encodeURIComponent(msg.subject)}&body=${encMsg(msg.text)}">${sendIc("mail",capOf("student"))}</a>`
    :`<button type="button" class="send-ic ${cls||""}" aria-label="${t().sendToStudentEmail}"  disabled title="${esc(t().noStudentEmail)}">${sendIc("mail",capOf("student"))}</button>`;
  const waBtn=phone
    ?`<a class="send-ic ${cls||""}" aria-label="${t().sendToStudentWhatsapp}"  target="_blank" rel="noopener" href="https://wa.me/${phone}?text=${encMsg(msg.text)}">${sendIc("wa",capOf("student"))}</a>`
    :`<button type="button" class="send-ic ${cls||""}" aria-label="${t().sendToStudentWhatsapp}"  disabled title="${esc(t().noStudentWhatsapp)}">${sendIc("wa",capOf("student"))}</button>`;
  const copyBtn=`<button type="button" class="btn outline ${cls||""}" data-copy-link-msg="${encodeURIComponent(msg.text)}">${lang==="ar"?"ÙØ³Ø® ÙØµ Ø§ÙØ±Ø³Ø§ÙØ©":"Copy message text"}</button>`;
  const notes=[email?"":t().noStudentEmail,phone?"":(rawPhone?(lang==="ar"?"Ø±ÙÙ Ø§ÙÙØ§ØªØ³Ø§Ø¨ Ø§ÙÙØ³Ø¬Ù ÙØ§ÙØµ ÙÙØ¯ Ø§ÙØ¯ÙÙØ©":"Registered WhatsApp is missing its country code"):t().noStudentWhatsapp)].filter(Boolean);
  return emailBtn+waBtn+copyBtn+(notes.length?` <span class="muted">${notes.map(esc).join(" Â· ")}</span>`:"")+contacts; }
/* Get-link button ONLY (no send button glued to it â the single send
   pair lives in the paste form below, so rows never duplicate).
   Attribute is data-get-class-link, NOT data-start-lesson: that name is
   the student-card "start lesson" button (value = student id) wired
   globally in wireStudentCards, and sharing it let that wiring
   overwrite this button's handler with the lesson id as a student id
   ("ÙØ´ Ø´ØºØ§ÙÙ"). */
function startBtnHtml(s,l,cls){ const m=lessonMethod(s,l);
  if(!m) return `<span class="muted">${lang==="ar"?"ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ ØºÙØ± ÙØ®ØªØ§Ø±Ø© Ø¨Ø¹Ø¯ â Ø­Ø¯ÙØ¯ÙØ§ ÙÙ Ø§Ø®ØªÙØ§Ø± Ø§ÙØ·Ø§ÙØ¨:":"Contact method not chosen yet â set it from the student's choice:"}</span><select data-method-select style="width:auto"><option value="meet">Google Meet</option><option value="zoom">Zoom</option></select><button type="button" class="btn small outline" data-save-method="${esc(s.id)}">${lang==="ar"?"Ø­ÙØ¸ Ø§ÙÙØ³ÙÙØ©":"Save method"}</button>`;
  const existing=l&&validMethodUrl(l.meet_url,m)?normalizeMeetUrl(l.meet_url):"";
  return `<button type="button" class="btn gold ${cls||""}" data-get-class-link="${l?esc(l.id):""}" data-platform="${m}" data-existing-url="${esc(existing)}" data-starts-at="${l&&l.starts_at?esc(l.starts_at):""}">${m==="zoom"?t().startZoom:t().startMeet}</button>`; }
/* the packages the administration types in the settings table; these are the starting values */
const BASE_PLANS=[
  {lessons:8,minutes:30,price:10},
  {lessons:12,minutes:30,price:15,top:true},
  {lessons:16,minutes:30,price:20}];
/* a package is named by its number of lessons */
const countName=p=>({ar:`${p.lessons} ${p.lessons>10?"Ø­ØµØ©":"Ø­ØµØµ"}`,en:`${p.lessons} Classes`});
function planRows(){ let x=null; try{ x=JSON.parse(SITE_SETTINGS.plans||""); }catch{} return (Array.isArray(x)&&x.length?x:BASE_PLANS).map(p=>({...p,...countName(p)})); }
function planLines(ar){ return planRows().map(p=>{ const week=Math.max(1,Math.round(p.lessons/4));
  return ar?[`${p.ar}${p.top?" â Ø§ÙØ£ÙØ«Ø± Ø§Ø®ØªÙØ§Ø±ÙØ§":""} â ${p.lessons} ${p.lessons>10?"Ø­ØµØ©":"Ø­ØµØµ"} Ø´ÙØ±ÙÙØ§ (${week===1?"Ø­ØµØ©":week===2?"Ø­ØµØªØ§Ù":week+" Ø­ØµØµ"} Ø£Ø³Ø¨ÙØ¹ÙÙØ§ Ã ${p.minutes} Ø¯ÙÙÙØ©)`,`$${p.price} / Ø´ÙØ±`]
    :[`${p.en}${p.top?" â Most Chosen":""} â ${p.lessons} classes/month (${week}/week Ã ${p.minutes} min)${p.note?" Â· "+p.note:""}`,`$${p.price} / month`]; }); }
function plansEditorHtml(){ const ar=lang==="ar";
  const num=(k,v,label)=>`<input type="number" inputmode="numeric" dir="ltr" min="1" step="1" data-plan-k="${k}" value="${esc(v)}" aria-label="${label}">`;
  return `<div class="wide plan-edit"><h4>${ar?"Ø§ÙØ¨Ø§ÙØ§Øª":"Packages"}</h4>
  <table><thead><tr><th>${ar?"Ø§ÙØ¨Ø§ÙØ©":"Package"}</th><th>${ar?"Ø§ÙØ­ØµØµ ÙÙ Ø§ÙØ´ÙØ±":"Lessons a month"}</th><th>${ar?"Ø§ÙØ³Ø¹Ø± ($)":"Price ($)"}</th></tr></thead><tbody>${planRows().map((p,i)=>`<tr data-plan-row="${i}"><th scope="row">${esc(ar?p.ar:p.en)}</th><td>${num("lessons",p.lessons,ar?"Ø§ÙØ­ØµØµ ÙÙ Ø§ÙØ´ÙØ±":"Lessons a month")}</td><td>${num("price",p.price,ar?"Ø§ÙØ³Ø¹Ø±":"Price")}</td></tr>`).join("")}</tbody></table>
  <input type="hidden" name="plans" value="${esc(SITE_SETTINGS.plans||"")}"></div>`; }
function wirePlansEditor(form){ const box=form&&form.querySelector(".plan-edit"); if(!box) return;
  box.oninput=()=>{ const base=planRows(); form.elements.plans.value=JSON.stringify([...box.querySelectorAll("[data-plan-row]")].map((tr,i)=>{ const row={...base[i]};
    tr.querySelectorAll("[data-plan-k]").forEach(inp=>{ const k=inp.dataset.planK; row[k]=inp.type==="number"?Math.max(1,Math.round(Number(inp.value))||base[i][k]):(inp.value.trim()||base[i][k]); }); return row; })); }; }
function planList(){ const raw=/^\s*\[/.test(SITE_SETTINGS.plans||"")?"":SITE_SETTINGS.plans||"";
  const list=raw.split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{const [n,pr]=l.split("|").map(x=>(x||"").trim());return [n,pr||""];});
  return list.length?list:[lang==="ar"?["Ø­ØµØ© ØªØ¬Ø±ÙØ¨ÙØ©","ÙØ¬Ø§ÙÙØ©"]:["Free Trial Class","Free"],...planLines(lang==="ar")]; }
const BANK={holder:"Mahmoud Mohamed Elmasry",iban:"SA3530100974016877752008",swift:"ARNBSARI"};
function bankText(){ return SITE_SETTINGS.bank_details||[BANK.holder,lang==="ar"?"Ø§ÙØ¨ÙÙ Ø§ÙØ¹Ø±Ø¨Ù Ø§ÙÙØ·ÙÙ":"Arab National Bank","IBAN: "+BANK.iban,"SWIFT: "+BANK.swift].filter(Boolean).join("\n"); }
/* bank details as one row per item, each with its own copy button (copies the value without the "IBAN:" label) */
function bankHtml(){ const copy=lang==="ar"?"ÙØ³Ø®":"Copy";
  return `<div class="bank-box" dir="ltr">${bankText().split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{ const m=l.match(/^([^:]{1,12}):\s*(.+)$/);
    return `<div class="bank-row"><span dir="auto">${m?`<small>${esc(m[1])}</small>`:""}<b>${esc(m?m[2]:l)}</b></span><button type="button" class="copy-btn" data-copy="${esc(m?m[2]:l)}">${copy}</button></div>`; }).join("")}</div>`; }
async function copyText(v,host){ try{ await navigator.clipboard.writeText(v); return true; }catch(_){
  const a=document.createElement("textarea"); a.value=v; a.setAttribute("readonly",""); a.style.cssText="position:fixed;opacity:0"; host.appendChild(a); a.select(); const ok=document.execCommand("copy"); a.remove(); return ok; } }
document.addEventListener("click",async e=>{ const b=e.target.closest("[data-copy]"); if(!b) return;
  if(await copyText(b.dataset.copy,b.parentNode)){ b.textContent=lang==="ar"?"â ØªÙ":"â"; b.classList.add("done");
    clearTimeout(b._t); b._t=setTimeout(()=>{ b.textContent=lang==="ar"?"ÙØ³Ø®":"Copy"; b.classList.remove("done"); },1800); } });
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
  const bank=bankText();
  box.innerHTML=`<strong>${esc(name.split(" â ")[0].split("â")[0].trim())} Â· <bdi>${esc(price)}</bdi></strong>
    ${bank?`<span>${t().bankTitle}</span>${bankHtml()}`:`<span>${t().payLater}</span>`}`;
}
/* receipt actions on a subscriber card: open, download, delete the file to free storage */
const receiptOf=plan=>(String(plan||"").match(/\| receipt:([0-9a-f-]+\/receipt\.[a-z0-9]+)/)||[])[1];
function receiptButtons(r){ const ar=lang==="ar", p=receiptOf(r.plan);
  if(!p) return / \| receipt:deleted/.test(r.plan||"")?`<span class="muted">${ar?"ØªÙ Ø­Ø°Ù ÙÙÙ Ø§ÙØ¥ÙØµØ§Ù":"Receipt file deleted"}</span>`:"";
  return `<span class="row receipt-row"><button type="button" class="btn small outline" data-receipt="${esc(p)}">ð ${ar?"Ø§ÙØ¥ÙØµØ§Ù":"Receipt"}</button><button type="button" class="btn small outline" data-receipt-get="${esc(p)}" data-name="${esc(r.name)}">â¬ ${ar?"ØªØ­ÙÙÙ Ø§ÙÙÙÙ":"Download file"}</button><button type="button" class="btn small outline receipt-del" data-receipt-del="${esc(r.id)}">ð ${ar?"Ø­Ø°Ù Ø§ÙÙÙÙ":"Delete file"}</button></span>`;
}
async function downloadReceipt(path,name){
  const file=`receipt-${String(name||"").trim().replace(/[\\/:*?"<>|]+/g,"").replace(/\s+/g,"-")}.${path.split(".").pop()}`;
  const {data,error}=DEMO?{error:true}:await sb.storage.from("receipts").createSignedUrl(path,600,{download:file});
  if(error||!data){ alert(lang==="ar"?"Ø§ÙÙÙÙ ØºÙØ± ÙÙØ¬ÙØ¯.":"File not found."); return; }
  const a=document.createElement("a"); a.href=data.signedUrl; a.download=file; document.body.append(a); a.click(); a.remove();
}
async function removeReceiptFile(path){
  if(DEMO) return;
  const {data,error}=await sb.storage.from("receipts").remove([path]);
  if(error) throw error;
  if(!data||!data.length) throw new Error(lang==="ar"?"ÙÙ ÙÙØ­Ø°Ù Ø§ÙÙÙÙ":"The file was not deleted");
}
document.addEventListener("click",async e=>{ const b=e.target.closest&&e.target.closest("[data-activate-student]"); if(!b) return; b.disabled=true;
  const id=b.dataset.activateStudent, subId=b.dataset.subId, paid_at=new Date().toISOString();
  try{ if(DEMO){ const d=demoDb(); const st=d.students.find(x=>x.id===id); if(st) st.status="active"; const r=(d.subs||[]).find(x=>String(x.id)===subId); if(r&&!r.paid_at) r.paid_at=paid_at; demoSave(d); }
    else { const sr=(window.ADMIN_SUBS||[]).find(x=>String(x.id)===subId), n=Number((String(sr?.plan||"").match(/(\d+)\s*(?:Ø­ØµØ©|Ø­ØµØµ|classes|lessons)/i)||[])[1])||null;
      const {error}=await sb.from("students").update(n?{status:"active",lessons_per_month:n}:{status:"active"}).eq("id",id); if(error) throw error;
      if(subId){ const {error:pe}=await sb.from("subscription_requests").update({paid_at}).eq("id",subId).is("paid_at",null); if(pe) throw pe; } }
    adminNavKey="subs"; await renderPortal(); }catch(err){ alert(err.message); b.disabled=false; } });
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-receipt-get]"); if(b) downloadReceipt(b.dataset.receiptGet,b.dataset.name); });
document.addEventListener("change",e=>{ if(e.target&&e.target.id==="subPlan") renderPayBox(); });
/* "fill in your details" turns the page into the form alone; the back button brings the plans back */
function subFormOnly(on){ const s=$("#subscribe"); if(!s) return; s.classList.toggle("form-only",on); $("#subscribeForm").classList.toggle("hidden",!on); $("#subPayBox").classList.toggle("hidden",!on);
  const b=$("#subBack"); if(b) b.textContent=lang==="ar"?"Ø§ÙØ¹ÙØ¯Ø© Ø¥ÙÙ Ø§ÙØ¨Ø§ÙØ§Øª":"Back to the plans"; }
window.addEventListener("hashchange",()=>subFormOnly(false));
document.addEventListener("click",e=>{ const x=e.target.closest&&e.target.closest("#subBack,#langBtn"); if(!x) return;
  if(x.id==="subBack"){ subFormOnly(false); return; }
  setTimeout(()=>{ const on=$("#subscribe").classList.contains("form-only"); if(on) renderPayBox(); subFormOnly(on); },0); });
/* the details as one WhatsApp message to the academy */
function subMessage(form,hasReceipt){ const f=new FormData(form), ar=lang==="ar", picked=n=>form.elements[n].selectedOptions[0]?.textContent||"";
  return (ar?"Ø§ÙØ³ÙØ§Ù Ø¹ÙÙÙÙØ Ø£Ø±Ø³ÙØª Ø·ÙØ¨ Ø§Ø´ØªØ±Ø§Ù.":"Assalamu alaikum, I sent a subscription request.")+"\n\n"+msgBlock(ar?"Ø·ÙØ¨Ù":"My request",[
    [ar?"Ø§ÙØ§Ø³Ù":"Name",f.get("name")],[ar?"Ø§ÙØ¨ÙØ¯":"Country",f.get("country")],[ar?"Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ":"Email",f.get("email")],
    [ar?"ÙØ§ØªØ³Ø§Ø¨ Ø§ÙØ·Ø§ÙØ¨":"Student WhatsApp",fullPhone(form,"whatsapp")],[ar?"ÙØ§ØªØ³Ø§Ø¨ ÙÙÙ Ø§ÙØ£ÙØ±":"Parent WhatsApp",fullPhone(form,"parent_whatsapp")],
    [ar?"Ø§ÙØ¯ÙØ±Ø©":"Course",f.get("course")],[ar?"Ø§ÙØ¨Ø§ÙØ©":"Plan",f.get("plan")],[ar?"Ø£ÙØ¶ÙÙ Ø§ÙØ¯Ø±Ø§Ø³Ø© ÙØ¹":"Teacher preference",picked("teacher_gender")],
    [ar?"ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ":"Contact method",methodName(methodOf(f.get("contact_method")))],
    [ar?"Ø¥ÙØµØ§Ù Ø§ÙØªØ­ÙÙÙ":"Receipt",hasReceipt?(ar?"Ø£Ø±ÙÙØªÙ ÙÙ Ø§ÙÙÙÙØ°Ø¬":"Attached in the form"):""]]); }
/* the receipt upload is for paid plans only, never for the free trial */
function syncReceipt(){ const box=$("#subReceipt"), sel=$("#subPlan"); if(!box||!sel) return;
  const paid=/\d/.test(String(sel.value).split(" â ").pop());
  box.hidden=!paid; const file=box.querySelector("input"); file.required=paid; if(!paid) file.value=""; sel.onchange=syncReceipt; }
/* receipts go to the private "receipts" bucket (supabase/receipts.sql): anyone can add, only the admin can open */
async function uploadReceipt(file){
  if(file.size>26214400) throw new Error(lang==="ar"?"Ø­Ø¬Ù Ø§ÙÙÙÙ Ø£ÙØ¨Ø± ÙÙ 25 ÙÙØ¬Ø§Ø¨Ø§ÙØª.":"The file is larger than 25 MB.");
  const ext=((file.name.match(/\.([a-z0-9]{1,5})$/i)||[])[1]||"bin").toLowerCase(), path=`${crypto.randomUUID()}/receipt.${ext}`;
  if(DEMO) return path;
  const {error}=await sb.storage.from("receipts").upload(path,file,{contentType:file.type||undefined}); if(error) throw error;
  return path;
}
async function openReceipt(path){
  const w=window.open("","_blank");
  const {data,error}=DEMO?{error:true}:await sb.storage.from("receipts").createSignedUrl(path,600);
  if(error||!data){ if(w) w.close(); alert(lang==="ar"?"Ø§ÙÙÙÙ ØºÙØ± ÙÙØ¬ÙØ¯.":"File not found."); return; }
  if(w) w.location=data.signedUrl; else location.href=data.signedUrl;
}
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-receipt]"); if(b) openReceipt(b.dataset.receipt); });
/* each package as a small table; a plan typed in another shape keeps its text in one row */
/* the weekly pace, shown under the package name */
function planDesc(name){ const p=planRows().find(x=>x.ar===name||x.en===name); if(!p) return ""; const w=Math.max(1,Math.round(p.lessons/4));
  return lang==="ar"?`${w===1?"Ø­ØµØ©":w===2?"Ø­ØµØªØ§Ù":w+" Ø­ØµØµ"} Ø£Ø³Ø¨ÙØ¹ÙÙØ§`:`${w} ${w===1?"class":"classes"} a week`; }
function planTableHtml(n,pr){ const ar=lang==="ar";
  const cut=n.indexOf(" â "), title=cut<0?n:n.slice(0,cut), detail=cut<0?"":n.slice(cut+3);
  const m=detail.match(/^(\d+)\s*(?:Ø­ØµØµ|Ø­ØµØ©|classes\/month)[^()]*\(\s*(\d+|Ø­ØµØªØ§Ù)[^Ã)]*Ã\s*(\d+)\s*(?:Ø¯ÙÙÙØ©|min)\)\s*(?:Â·\s*(.*))?$/);
  const counted=!!planDesc(title.split("â")[0].trim());
  const rows=m?[...(counted?[]:[[ar?"Ø§ÙØ­ØµØµ ÙÙ Ø§ÙØ´ÙØ±":"Classes per month",m[1]],[ar?"Ø§ÙØ­ØµØµ ÙÙ Ø§ÙØ£Ø³Ø¨ÙØ¹":"Classes per week",m[2]==="Ø­ØµØªØ§Ù"?"2":m[2]]]),[ar?"ÙØ¯Ø© Ø§ÙØ­ØµØ©":"Class length",(SITE_SETTINGS.lesson_minutes?lessonLen():m[3])+(ar?" Ø¯ÙÙÙØ©":" min")],...(m[4]&&!counted?[[ar?"Ø§ÙÙØ­ØªÙÙ":"Covers",m[4]]]:[])]
    :detail?[[ar?"Ø§ÙØªÙØ§ØµÙÙ":"Details",detail]]:[];
  if(pr) rows.push([ar?"Ø§ÙØ³Ø¹Ø±":"Price",pr]);
  const star=title.includes("â"), name=title.split("â")[0].trim(), tag=star?title.split("â")[1].trim():"";
  return `<table class="plan-table"><thead><tr><th colspan="2">${esc(name)}${tag?`<span class="plan-ribbon">${esc(tag)}</span>`:""}${planDesc(name)?`<small class="plan-desc">${esc(planDesc(name))}</small>`:""}</th></tr></thead><tbody>${rows.map(([k,v])=>`<tr><th scope="row">${esc(k)}</th><td><bdi>${esc(v)}</bdi></td></tr>`).join("")}</tbody></table>`; }
function renderPlans(){ const plans=planList();
  const g=$("#planGrid"); if(g){ g.innerHTML=plans.map(([n,pr],i)=>!/\d/.test(pr)?"":`<div class="card plan-card" data-plan="${i}">${planTableHtml(n,pr)}<span class="plan-lit"><button type="button" class="btn gold plan-btn">${/\d/.test(pr)?t().planBtn:t().planTrialBtn}</button>${cardLight().replace(/rx="17"/g,'rx="18"')}</span><div class="plan-pay" hidden></div></div>`).join("");
    g.querySelectorAll("[data-plan]").forEach(c=>c.onclick=e=>{ if(e.target.closest(".plan-pay")) return; openPlan(c,plans[+c.dataset.plan],+c.dataset.plan); }); }
  const sel=$("#subPlan"); if(sel) sel.innerHTML=paidPlans().map(([n,pr])=>`<option>${esc(n)}${pr?" â "+esc(pr):""}</option>`).join("");
  syncReceipt();
  const c=$("#subCourse"); if(c) c.innerHTML=t().courseList.map(([x])=>`<option>${esc(x)}</option>`).join(""); }
/* the academy name follows Â«Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ø§ÙÙÙÙØ¹Â»; the logo image keeps its own lettering */
function brandPairs(){ try{ const n=lessonLen(); const mins=n===30?[]:[["30-minute",n+"-minute"],["30 minutes unless",n+" minutes unless"],["Ù£Ù  Ø¯ÙÙÙØ©",n+" Ø¯ÙÙÙØ©"]];
  return [["brand_ar","Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù"],["brand_en","Rattil Quran Academy"]].map(([k,def])=>[def,String(SITE_SETTINGS[k]||"").trim()]).filter(([def,v])=>v&&v!==def).concat(mins); }catch{ return []; } }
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
/* every Â«send by WhatsApp / emailÂ» action shows the app's icon, with a word only to say who receives it */
let sendIcN=0;
function sendIc(kind,cap){ const svg=(document.querySelector(`a.ce[href*="${kind==="wa"?"wa.me":"mailto:"}"] svg`)?.outerHTML||"").replace(/wag/g,"wag-s"+(++sendIcN));
  return `<span class="si">${svg}</span>${cap?`<small>${cap}</small>`:""}`; }
const capOf=label=>/ÙØ¹ÙÙ|teacher/i.test(label)?(lang==="ar"?"Ø§ÙÙØ¹ÙÙ":"Teacher"):(lang==="ar"?"Ø§ÙØ·Ø§ÙØ¨":"Student");
/* Â«Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ø¥Ø¶Ø§ÙÙØ©Â»: open/close subscriptions, the trial buttons, lesson length and social links */
const SOCIAL=[["facebook","ÙÙØ³Ø¨ÙÙ","Facebook",'<rect width="48" height="48" rx="11" fill="#1877F2"/><path fill="#fff" d="M26.5 48V31h5.7l1-7h-6.7v-4.4c0-2 .9-3.8 3.9-3.8h3.1v-6s-2.8-.5-5.4-.5c-5.5 0-9 3.3-9 9.3V24H13v7h6.1v17z"/>'],
  ["instagram","Ø¥ÙØ³ØªØºØ±Ø§Ù","Instagram",'<defs><linearGradient id="igg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FEDA75"/><stop offset=".35" stop-color="#FA7E1E"/><stop offset=".65" stop-color="#D62976"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs><rect width="48" height="48" rx="11" fill="url(#igg)"/><g fill="none" stroke="#fff" stroke-width="3.5"><rect x="11" y="11" width="26" height="26" rx="8"/><circle cx="24" cy="24" r="6.5"/></g><circle cx="32" cy="16" r="2.4" fill="#fff"/>'],
  ["youtube","ÙÙØªÙÙØ¨","YouTube",'<rect width="48" height="48" rx="11" fill="#FF0000"/><path fill="#fff" d="M19 15l15 9-15 9z"/>'],
  ["tiktok","ØªÙÙ ØªÙÙ","TikTok",'<rect width="48" height="48" rx="11" fill="#010101"/><path fill="#fff" d="M27 9h5.2c.5 4.3 3 6.900 7.300 7.200v5.300c-2.700.100-5-.700-7.200-2.100v10.800c0 6.1-4.500 9.800-9.700 9.800-5.300 0-9.300-4-9.300-9.100 0-5.700 5-9.900 10.900-8.900v5.500c-2.600-.800-5.4.8-5.4 3.500 0 2.100 1.700 3.700 3.800 3.700 2.400 0 4.400-1.700 4.400-4.700z"/>']];
const lessonLen=()=>{ const n=Math.round(Number(SITE_SETTINGS.lesson_minutes)); return n>=15&&n<=180?n:30; };
const socialUrl=v=>{ v=String(v||"").trim(); if(!v) return ""; if(!/^https?:\/\//i.test(v)) v="https://"+v.replace(/^[a-z]+:\/*/i,""); return v; };
function closedNote(id,where,ar,en){ const host=document.querySelector(where); if(!host||document.getElementById(id)) return;
  const p=document.createElement("p"); p.id=id; p.className="card closed-note"; p.innerHTML=`<span class="b-ar">${ar}</span><span class="b-en">${en}</span>`; host.querySelector("h2")?.after(p); }
function applyExtras(){
  const root=document.documentElement;
  root.classList.toggle("no-subs",SITE_SETTINGS.accept_subs==="off");
  root.classList.toggle("no-trial",SITE_SETTINGS.show_trial==="off");
  root.classList.toggle("no-tutorials",SITE_SETTINGS.show_tutorials==="off");
  closedNote("subClosed","#subscribe","Ø§Ø³ØªÙØ¨Ø§Ù Ø§ÙØ§Ø´ØªØ±Ø§ÙØ§Øª ÙØªÙÙÙ Ø­Ø§ÙÙÙØ§.","Subscriptions are closed at the moment.");
  closedNote("trialClosed","#trial","Ø§ÙØ­ØµØ© Ø§ÙØªØ¬Ø±ÙØ¨ÙØ© ØºÙØ± ÙØªØ§Ø­Ø© Ø­Ø§ÙÙÙØ§.","The trial class is not available at the moment.");
  const row=document.querySelector(".ce-row"); if(!row) return;
  row.querySelectorAll(".ce-social").forEach(a=>a.remove());
  SOCIAL.forEach(([k,ar,en,svg])=>{ const url=socialUrl(SITE_SETTINGS["social_"+k]); if(!url) return;
    const a=document.createElement("a"); a.className="ce ce-social"; a.href=url; a.target="_blank"; a.rel="noopener"; a.setAttribute("aria-label",en); a.title=en;
    a.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${svg}</svg>`; row.appendChild(a); });
}
function extrasEditorHtml(){ const ar=lang==="ar";
  const sw=(k,label)=>`<label class="wide switch-row"><span>${label}</span><input type="checkbox" role="switch" class="switch" name="${k}" ${SITE_SETTINGS[k]==="off"?"":"checked"}></label>`;
  return `<h3 class="wide">${ar?"Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ø¥Ø¶Ø§ÙÙØ©":"Extra settings"}</h3>
    ${sw("show_tutorials",ar?"Ø¥Ø¸ÙØ§Ø± Ø£ÙÙÙÙØ§Øª Ø§ÙØ´Ø±Ø­ (Ø§ÙÙÙØ¯ÙÙÙØ§Øª)":"Show the tutorial buttons (videos)")}
    ${sw("accept_subs",ar?"Ø§Ø³ØªÙØ¨Ø§Ù Ø§ÙØ§Ø´ØªØ±Ø§ÙØ§Øª":"Accept subscriptions")}
    ${sw("show_trial",ar?"Ø¥Ø¸ÙØ§Ø± Ø²Ø± Ø§ÙØ­ØµØ© Ø§ÙØªØ¬Ø±ÙØ¨ÙØ©":"Show the trial class button")}
    <label class="wide"><span>${ar?"ÙØ¯Ø© Ø§ÙØ­ØµØ© (Ø¯ÙÙÙØ©)":"Lesson length (minutes)"}</span><input name="lesson_minutes" type="number" min="15" max="180" step="5" dir="ltr" value="${lessonLen()}"></label>
    ${SOCIAL.map(([k,a,e])=>`<label class="wide"><span>${ar?"Ø±Ø§Ø¨Ø· "+a:e+" link"}</span><input name="social_${k}" dir="ltr" inputmode="url" placeholder="https://" value="${esc(SITE_SETTINGS["social_"+k]||"")}"></label>`).join("")}
    <p class="muted wide">${ar?"ØªØ¸ÙØ± Ø£ÙÙÙÙØ© ÙÙ Ø±Ø§Ø¨Ø· Ø£Ø³ÙÙ Ø§ÙÙÙÙØ¹ Ø¹ÙØ¯ ÙØªØ§Ø¨ØªÙ ÙÙØ·.":"Each icon appears at the bottom of the site only when its link is filled."}</p>`; }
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
      if(digits!==prevWa && digits!=="966548797417") return;
      a.href=`https://wa.me/${CFG.WHATSAPP}`+(u.search||"");
      if(/\+?[0-9][0-9 ]{7,}/.test(a.textContent)) a.innerHTML=a.innerHTML.replace(/\+?[0-9][0-9 ]{7,}/,"+"+CFG.WHATSAPP); });
    document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{
      const addr=decodeURIComponent(a.getAttribute("href").slice(7).split("?")[0]).toLowerCase();
      if(addr!==prevEmail && addr!=="mahmoudm.elmasry93@gmail.com") return;
      const q=a.getAttribute("href").includes("?")?"?"+a.getAttribute("href").split("?").slice(1).join("?"):"";
      a.href="mailto:"+CFG.EMAIL+q;
      if(a.textContent.includes("@")) (a.querySelector("span")||a).textContent=CFG.EMAIL; });
    try{ injectPublicTuts(); }catch(_){}
    document.getElementById("announceBar")?.remove();
    if(SITE_SETTINGS.announcement){ const bar=document.createElement("div"); bar.id="announceBar";
      bar.style.cssText="background:var(--emerald);color:#fff;text-align:center;padding:10px 16px;font-weight:600";
      bar.textContent=SITE_SETTINGS.announcement; document.body.prepend(bar); }
    applyExtras();
    applyBrand();
  }catch{}
}
async function fetchAll(){
  if(DEMO){ const d=demoDb(); d.students.forEach((x,i)=>{ if(!x.student_no) x.student_no=i+1; }); return {requests:d.requests||[],users:d.users,students:d.students,trials:d.trials,teacherApps:d.teacherApps||[],allLessons:d.lessons||[],allHw:d.homework||[],allCurr:d.curriculum||[],allRatings:me.role==="admin"?(d.ratings||[]):[],ratingsError:null,paySettings:d.paySettings||[],payouts:d.payouts||[],subs:d.subs||[],records:d.records||[]}; }
  const [users,students,trials,teacherApps,allLessons,allHw,allCurr,allRatings,records,subs,paySettings,payouts]=await Promise.all([
    sb.from("profiles").select("*").order("created_at"),
    sb.from("students").select("*").order("created_at"),
    me.role==="admin"?sb.from("trial_requests").select("*").order("created_at",{ascending:false}):Promise.resolve({data:[]}),
    me.role==="admin"?sb.from("teacher_applications").select("*").order("created_at",{ascending:false}):Promise.resolve({data:[]}),
    sb.from("lessons").select("*"),sb.from("homework").select("*"),sb.from("curriculum_items").select("*"),
    /* v96: student ratings go to the administration only â a teacher
       never loads his students' ratings (RLS in ratings-v96.sql
       enforces the same server-side). */
    me.role==="admin"?sb.from("teacher_ratings").select("*").order("created_at",{ascending:false}):Promise.resolve({data:[],error:null}),
    me.role==="admin"?sb.from("account_records").select("*").order("created_at",{ascending:false}):Promise.resolve({data:[]}),
    me.role==="admin"?sb.from("subscription_requests").select("*").order("created_at",{ascending:false}):Promise.resolve({data:[]}),
    (me.role==="admin"||me.role==="teacher")?sb.from("teacher_pay_settings").select("*"):Promise.resolve({data:[]}),
    (me.role==="admin"||me.role==="teacher")?sb.from("teacher_payouts").select("*").order("paid_at",{ascending:false}):Promise.resolve({data:[]})]);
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
  return {requests:reqs.data||[],users:users.data||[],students:enrichedStudents,trials:trials.data||[],teacherApps:teacherApps.data||[],
    allLessons:allLessons.data||[],allHw:allHw.data||[],allCurr:allCurr.data||[],allRatings:allRatings.data||[],ratingsError:allRatings.error||null,records:records.data||[],subs:subs.data||[],paySettings:(paySettings&&paySettings.data)||[],payouts:(payouts&&payouts.data)||[]};
}
async function fetchStudentDetail(studentId){
  if(DEMO){ const d=demoDb(); const f=k=>(d[k]||[]).filter(x=>x.student_id===studentId);
    return {curriculum:f("curriculum"),exams:f("exams"),revision:f("revision"),attendance:f("attendance"),notes:f("notes"),lessons:f("lessons"),homework:f("homework"),videos:f("videos"),materials:f("materials"),reports:me.role==="admin"?f("reports"):me.role==="teacher"?f("reports").filter(x=>x.teacher_id===me.id):[],reportsError:null,myRatings:me.role==="student"?f("ratings"):[],myRatingsError:null,board:d.board&&d.board.student_id===studentId?d.board:{strokes:[]}}; }
  const q=(table,order)=>sb.from(table).select("*").eq("student_id",studentId).order(order);
  const [c,e,r,a,n,l,h,v,m,b,rp,rt]=await Promise.all([q("curriculum_items","sort"),q("exams","exam_date"),q("revision_items","created_at"),q("attendance","session_date"),q("progress_notes","created_at"),q("lessons","starts_at"),q("homework","created_at"),q("lesson_videos","created_at"),q("lesson_materials","created_at"),sb.from("whiteboards").select("*").eq("student_id",studentId).maybeSingle(),(me.role==="admin"||me.role==="teacher")?(()=>{let rq=sb.from("lesson_reports").select("*").eq("student_id",studentId); if(me.role==="teacher") rq=rq.eq("teacher_id",me.id); return rq.order("lesson_date",{ascending:false}).order("created_at",{ascending:false});})():Promise.resolve({data:[],error:null}),me.role==="student"?sb.from("teacher_ratings").select("*").eq("student_id",studentId).order("created_at",{ascending:false}):Promise.resolve({data:[],error:null})]);
  /* v95: lesson_reports needs reports-v95.sql run once; surface its
     error in the reports section instead of hiding it as empty.
     v97 (Abu Aisha): Â«ØªÙØ§Ø±ÙØ± Ø§ÙÙØ¹ÙÙ Ø§ÙÙÙ ÙÙØ¯Ø± ÙØ´ÙÙÙØ§ Ø§ÙØ§Ø¯Ø§Ø±Ù ÙÙØ·
     ÙØ§ÙÙØ¹ÙÙÂ» â admin + the report's own teacher ONLY. Student/parent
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
/* v90 (Abu Aisha 2026-12-28): Â«Ø§ÙØ³Ø¨ÙØ±Ù ÙØ´ Ø´ØºØ§ÙÙ ÙÙÙØ¹ÙÙÂ». Root cause:
   the teacher board required an assigned student, so a teacher with no
   students yet (Sara: 0) got only Â«ÙØ§ ÙÙØ¬Ø¯ Ø·ÙØ§Ø¨Â» and no board at all.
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
function boardHtml(canEdit){
  return `<div class="card" style="margin-bottom:14px"><h3>${t().board}</h3><p class="muted">${canEdit?t().boardHint:t().boardReadOnly}</p>
    ${canEdit?`<div class="row" style="margin-bottom:10px;flex-wrap:wrap">
      ${[["pen",t().pen],["eraser",t().eraser],["line",t().line],["rect",t().rect],["circle",t().circle]].map(([k,label])=>`<button type="button" class="btn small ${k==="pen"?"gold":"outline"}" data-tool="${k}">${label}</button>`).join("")}
      <label style="display:flex;align-items:center;gap:6px">${t().color} <input type="color" id="boardColor" value="#5E1A2C" style="width:44px;height:34px;padding:2px"></label>
      <label style="display:flex;align-items:center;gap:6px">${t().brush} <input type="range" id="boardSize" min="2" max="18" value="4"></label>
      <button type="button" class="btn small outline" id="boardUndo">${t().undo}</button>
      <button type="button" class="btn small outline" id="boardClear">${t().clearBoard}</button>
      <span class="muted small" id="boardStatus" role="status"></span></div>`:""}
    <canvas id="whiteboard" width="1200" height="800" style="display:block;width:100%;height:auto;background:#fff;border:2px solid var(--gold,#E39A2D);border-radius:12px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none"></canvas></div>`;
}
function wireBoard(root,opts){
  const canvas=root.querySelector("#whiteboard"); if(!canvas) return null;
  const ctx=canvas.getContext("2d");
  let strokes=Array.isArray(opts.strokes)?[...opts.strokes]:[];
  const local=opts.localKey?boardLocalLoad(opts.localKey):null;
  if(local&&local.strokes.length&&!strokes.length) strokes=[...local.strokes];
  let tool="pen", drawing=null, saveTimer=null;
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
    setStatus(lang==="ar"?"Ø¬Ø§Ø±Ù Ø§ÙØ­ÙØ¸â¦":"Savingâ¦");
    clearTimeout(saveTimer);
    saveTimer=setTimeout(async()=>{ try{ await opts.save(strokes);
        setStatus(lang==="ar"?"ØªÙ Ø§ÙØ­ÙØ¸ â":"Saved â"); }
      catch(err){ setStatus(lang==="ar"
        ?"ØªÙ Ø§ÙØ­ÙØ¸ Ø¹ÙÙ ÙØ°Ø§ Ø§ÙØ¬ÙØ§Ø² ÙÙØ· â ØªØ¹Ø°ÙØ± Ø§ÙØ­ÙØ¸ Ø¹ÙÙ Ø§ÙØ®Ø§Ø¯Ù: "+(err.message||err)
        :"Saved on this device only â server save failed: "+(err.message||err)); } },600); };
  if(local&&local.strokes.length&&opts.save) queueSave();
  if(opts.canEdit){
    root.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>{ tool=b.dataset.tool;
      root.querySelectorAll("[data-tool]").forEach(x=>x.className="btn small "+(x===b?"gold":"outline")); });
    const pos=e=>{ const r=canvas.getBoundingClientRect();
      return [Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))]; };
    const finish=()=>{ if(!drawing) return; strokes.push(drawing); drawing=null; redraw(); queueSave(); };
    canvas.addEventListener("pointerdown",e=>{ if(e.isPrimary===false||(e.pointerType==="mouse"&&e.button!==0)) return;
      e.preventDefault();
      try{ canvas.setPointerCapture(e.pointerId); }catch(_){}
      const [x,y]=pos(e);
      const color=tool==="eraser"?"#ffffff":(root.querySelector("#boardColor")?.value||"#5E1A2C");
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
  }
  return {getStrokes:()=>strokes,setStrokes:next=>{ strokes=Array.isArray(next)?next:[]; redraw(); }};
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
  return `<div class="card lesson-review"><h3>â¹ ${ar?"Ø§ÙØªÙØª Ø§ÙØ­ØµØ©Ø Ø±Ø§Ø¬Ø¹ Ø§ÙÙØ¯Ø©":"Lesson ended, check the duration"}</h3>
  <p>${fmtDT(l.started_at)} Â· ${ar?"Ø­Ø³Ø¨ Ø§ÙØ¹Ø¯ÙØ§Ø¯":"Timer"}: <bdi>${m} ${ar?"Ø¯ÙÙÙØ©":"min"}</bdi></p>
  <label><span>${ar?"ÙØ¯Ø© Ø§ÙØ­ØµØ© Ø¨Ø§ÙØ¯ÙØ§Ø¦Ù (Ø¹Ø¯ÙÙÙØ§ Ø¥Ù ÙÙ ØªÙÙ ØµØ­ÙØ­Ø©)":"Lesson minutes (correct them if needed)"}</span><input type="number" min="1" max="240" step="1" inputmode="numeric" dir="ltr" data-review-minutes="${esc(l.id)}" value="${m<=240?m:""}"></label>
  ${noSend?"":`<div class="row"><button type="button" class="btn gold" data-send-minutes="${esc(l.id)}">${ar?"Ø¥Ø±Ø³Ø§Ù ÙØ¯Ø© Ø§ÙØ­ØµØ© ÙÙØ¥Ø¯Ø§Ø±Ø©":"Send duration to administration"}</button></div>`}</div>`; }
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
  if(DEMO){ const d=demoDb(); const l=(d.lessons||[]).find(x=>x.id===id); if(!l) throw new Error(lang==="ar"?"Ø§ÙØ­ØµØ© ØºÙØ± ÙÙØ¬ÙØ¯Ø©":"Lesson not found"); Object.assign(l,patch); demoSave(d); return l; }
  const {data,error}=await sb.from("lessons").update(patch).eq("id",id).select("id,status");
  if(error) throw error;
  /* v98: an RLS-blocked update returns zero rows with NO error, so
     verify the row really changed (and to the requested status)
     instead of letting pause/end look like dead buttons. */
  if(!data||!data.length) throw new Error(lang==="ar"?"ÙÙ ÙØªÙ Ø§ÙØªÙÙÙØ°: ÙØ§ ØªÙØ¬Ø¯ ØµÙØ§Ø­ÙØ© ÙØªØ¹Ø¯ÙÙ ÙØ°Ù Ø§ÙØ­ØµØ© â Ø£Ø¨ÙØº Ø§ÙØ¥Ø¯Ø§Ø±Ø©":"Not saved: no permission to update this lesson â tell the administration");
  if(patch.status&&data[0].status!==patch.status) throw new Error(lang==="ar"?"ÙÙ ØªØªØºÙØ± Ø­Ø§ÙØ© Ø§ÙØ­ØµØ© â Ø­Ø§ÙÙ ÙØ±Ø© Ø£Ø®Ø±Ù Ø£Ù Ø£Ø¨ÙØº Ø§ÙØ¥Ø¯Ø§Ø±Ø©":"Lesson status did not change â try again or tell the administration");
  return data[0];
}
/* lesson times are stored as one moment (UTC). Every screen shows the viewer's own
   time with the city name; each account's zone is read from the device at login. */
const MYTZ=(()=>{ try{ return Intl.DateTimeFormat().resolvedOptions().timeZone||"Asia/Riyadh"; }catch{ return "Asia/Riyadh"; } })();
const CITIES={"Asia/Riyadh":["Ø§ÙØ±ÙØ§Ø¶","Riyadh"],"Africa/Cairo":["Ø§ÙÙØ§ÙØ±Ø©","Cairo"],"Asia/Dubai":["Ø¯Ø¨Ù","Dubai"],"Asia/Qatar":["Ø§ÙØ¯ÙØ­Ø©","Doha"],"Asia/Kuwait":["Ø§ÙÙÙÙØª","Kuwait"],"Asia/Bahrain":["Ø§ÙÙÙØ§ÙØ©","Manama"],"Asia/Muscat":["ÙØ³ÙØ·","Muscat"],"Asia/Amman":["Ø¹ÙÙØ§Ù","Amman"],"Asia/Beirut":["Ø¨ÙØ±ÙØª","Beirut"],"Asia/Damascus":["Ø¯ÙØ´Ù","Damascus"],"Asia/Baghdad":["Ø¨ØºØ¯Ø§Ø¯","Baghdad"],"Asia/Jerusalem":["Ø§ÙÙØ¯Ø³","Jerusalem"],"Asia/Hebron":["Ø§ÙØ®ÙÙÙ","Hebron"],"Asia/Gaza":["ØºØ²Ø©","Gaza"],"Asia/Aden":["Ø¹Ø¯Ù","Aden"],"Africa/Khartoum":["Ø§ÙØ®Ø±Ø·ÙÙ","Khartoum"],"Africa/Tripoli":["Ø·Ø±Ø§Ø¨ÙØ³","Tripoli"],"Africa/Tunis":["ØªÙÙØ³","Tunis"],"Africa/Algiers":["Ø§ÙØ¬Ø²Ø§Ø¦Ø±","Algiers"],"Africa/Casablanca":["Ø§ÙØ¯Ø§Ø± Ø§ÙØ¨ÙØ¶Ø§Ø¡","Casablanca"],"Europe/Istanbul":["Ø¥Ø³Ø·ÙØ¨ÙÙ","Istanbul"],"Europe/London":["ÙÙØ¯Ù","London"],"Europe/Dublin":["Ø¯Ø¨ÙÙ","Dublin"],"Europe/Paris":["Ø¨Ø§Ø±ÙØ³","Paris"],"Europe/Berlin":["Ø¨Ø±ÙÙÙ","Berlin"],"Europe/Madrid":["ÙØ¯Ø±ÙØ¯","Madrid"],"Europe/Rome":["Ø±ÙÙØ§","Rome"],"Europe/Amsterdam":["Ø£ÙØ³ØªØ±Ø¯Ø§Ù","Amsterdam"],"Europe/Brussels":["Ø¨Ø±ÙÙØ³Ù","Brussels"],"Europe/Vienna":["ÙÙÙÙØ§","Vienna"],"Europe/Stockholm":["Ø³ØªÙÙÙÙÙÙ","Stockholm"],"Europe/Moscow":["ÙÙØ³ÙÙ","Moscow"],"America/New_York":["ÙÙÙÙÙØ±Ù","New York"],"America/Chicago":["Ø´ÙÙØ§ØºÙ","Chicago"],"America/Denver":["Ø¯ÙÙØ±","Denver"],"America/Los_Angeles":["ÙÙØ³ Ø£ÙØ¬ÙÙØ³","Los Angeles"],"America/Toronto":["ØªÙØ±ÙØªÙ","Toronto"],"America/Sao_Paulo":["Ø³Ø§Ù Ø¨Ø§ÙÙÙ","Sao Paulo"],"Asia/Karachi":["ÙØ±Ø§ØªØ´Ù","Karachi"],"Asia/Kolkata":["ÙÙÙÙØ§ØªØ§","Kolkata"],"Asia/Calcutta":["ÙÙÙÙØ§ØªØ§","Kolkata"],"Asia/Dhaka":["Ø¯ÙØ§","Dhaka"],"Asia/Jakarta":["Ø¬Ø§ÙØ±ØªØ§","Jakarta"],"Asia/Kuala_Lumpur":["ÙÙØ§ÙØ§ÙÙØ¨ÙØ±","Kuala Lumpur"],"Asia/Singapore":["Ø³ÙØºØ§ÙÙØ±Ø©","Singapore"],"Australia/Sydney":["Ø³ÙØ¯ÙÙ","Sydney"]};
const cityOf=tz=>(CITIES[tz]||[])[lang==="ar"?0:1]||String(tz||"").split("/").pop().replace(/_/g," ");
const fmtIn=(iso,tz,opt)=>{ const o=opt||{weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}; const loc=lang==="ar"?"ar-EG":"en-GB";
  try{ return new Intl.DateTimeFormat(loc,{...o,timeZone:tz||MYTZ}).format(new Date(iso)); }catch{ return new Intl.DateTimeFormat(loc,o).format(new Date(iso)); } };
const zoneTag=tz=>lang==="ar"?`Ø¨ØªÙÙÙØª ${cityOf(tz||MYTZ)}`:`${cityOf(tz||MYTZ)} time`;
const myTag=()=>lang==="ar"?`Ø¨ØªÙÙÙØªÙ (${cityOf(MYTZ)})`:`your time (${cityOf(MYTZ)})`;
const fmtDT=iso=>`${fmtIn(iso)} ${myTag()}`;
/* the same moment on the other person's clock; empty when it reads the same or the zone is unknown */
const otherClock=(iso,tz)=>tz&&fmtIn(iso,tz)!==fmtIn(iso)?`${fmtIn(iso,tz)} (${cityOf(tz)})`:"";
/* for messages: the reader's time (or the sender's when unknown), then the other side's */
const msgWhen=(iso,toTz,otherTz)=>{ const a=toTz||MYTZ; let out=`${fmtIn(iso,a)} ${zoneTag(a)}`;
  if(otherTz&&otherTz!==a&&fmtIn(iso,otherTz)!==fmtIn(iso,a)) out+=` / ${fmtIn(iso,otherTz)} ${zoneTag(otherTz)}`; return out; };
const tzOf=id=>(ALL_USERS_CACHE.find(u=>u.id===id)||{}).timezone||null;
const COUNTRIES={"Asia/Riyadh":["Ø§ÙØ³Ø¹ÙØ¯ÙØ©","Saudi Arabia"],"Africa/Cairo":["ÙØµØ±","Egypt"],"Asia/Dubai":["Ø§ÙØ¥ÙØ§Ø±Ø§Øª","UAE"],"Asia/Qatar":["ÙØ·Ø±","Qatar"],"Asia/Kuwait":["Ø§ÙÙÙÙØª","Kuwait"],"Asia/Bahrain":["Ø§ÙØ¨Ø­Ø±ÙÙ","Bahrain"],"Asia/Muscat":["Ø¹ÙÙØ§Ù","Oman"],"Asia/Amman":["Ø§ÙØ£Ø±Ø¯Ù","Jordan"],"Asia/Beirut":["ÙØ¨ÙØ§Ù","Lebanon"],"Asia/Damascus":["Ø³ÙØ±ÙØ§","Syria"],"Asia/Baghdad":["Ø§ÙØ¹Ø±Ø§Ù","Iraq"],"Asia/Aden":["Ø§ÙÙÙÙ","Yemen"],"Africa/Khartoum":["Ø§ÙØ³ÙØ¯Ø§Ù","Sudan"],"Africa/Tripoli":["ÙÙØ¨ÙØ§","Libya"],"Africa/Tunis":["ØªÙÙØ³","Tunisia"],"Africa/Algiers":["Ø§ÙØ¬Ø²Ø§Ø¦Ø±","Algeria"],"Africa/Casablanca":["Ø§ÙÙØºØ±Ø¨","Morocco"],"Europe/Istanbul":["ØªØ±ÙÙØ§","Turkey"],"Europe/London":["Ø¨Ø±ÙØ·Ø§ÙÙØ§","UK"],"Europe/Dublin":["Ø£ÙØ±ÙÙØ¯Ø§","Ireland"],"Europe/Paris":["ÙØ±ÙØ³Ø§","France"],"Europe/Berlin":["Ø£ÙÙØ§ÙÙØ§","Germany"],"Europe/Madrid":["Ø¥Ø³Ø¨Ø§ÙÙØ§","Spain"],"Europe/Rome":["Ø¥ÙØ·Ø§ÙÙØ§","Italy"],"Europe/Amsterdam":["ÙÙÙÙØ¯Ø§","Netherlands"],"Europe/Brussels":["Ø¨ÙØ¬ÙÙØ§","Belgium"],"Europe/Vienna":["Ø§ÙÙÙØ³Ø§","Austria"],"Europe/Stockholm":["Ø§ÙØ³ÙÙØ¯","Sweden"],"Europe/Moscow":["Ø±ÙØ³ÙØ§","Russia"],"America/New_York":["Ø£ÙØ±ÙÙØ§","USA"],"America/Chicago":["Ø£ÙØ±ÙÙØ§","USA"],"America/Denver":["Ø£ÙØ±ÙÙØ§","USA"],"America/Los_Angeles":["Ø£ÙØ±ÙÙØ§","USA"],"America/Toronto":["ÙÙØ¯Ø§","Canada"],"America/Sao_Paulo":["Ø§ÙØ¨Ø±Ø§Ø²ÙÙ","Brazil"],"Asia/Karachi":["Ø¨Ø§ÙØ³ØªØ§Ù","Pakistan"],"Asia/Kolkata":["Ø§ÙÙÙØ¯","India"],"Asia/Calcutta":["Ø§ÙÙÙØ¯","India"],"Asia/Dhaka":["Ø¨ÙØºÙØ§Ø¯ÙØ´","Bangladesh"],"Asia/Jakarta":["Ø¥ÙØ¯ÙÙÙØ³ÙØ§","Indonesia"],"Asia/Kuala_Lumpur":["ÙØ§ÙÙØ²ÙØ§","Malaysia"],"Asia/Singapore":["Ø³ÙØºØ§ÙÙØ±Ø©","Singapore"],"Australia/Sydney":["Ø£Ø³ØªØ±Ø§ÙÙØ§","Australia"]};
const placeOf=tz=>{ const c=(COUNTRIES[tz]||[])[lang==="ar"?0:1]; return c&&c!==cityOf(tz)?`${cityOf(tz)}${lang==="ar"?"Ø ":", "}${c}`:cityOf(tz); };
const SHORT={weekday:"long",hour:"numeric",minute:"2-digit"};
/* one moment on both clocks: the viewer's and the other side's (student for staff, teacher for the student) */
function dual(iso,s,opt){ const ar=lang==="ar", staff=me&&(me.role==="teacher"||me.role==="admin"), tz=staff?tzOf(s&&s.profile_id):null;
  const box=(label,value)=>`<span class="tz-box"><small>${esc(label)}</small><b>${esc(value)}</b></span>`;
  if(!staff) return `<span class="tz2 one">${box(`${ar?"ØªÙÙÙØªÙ":"Your time"} Â· ${placeOf(MYTZ)}`,fmtIn(iso,MYTZ,opt))}</span>`;
  return `<span class="tz2">${box(`${ar?"ØªÙÙÙØªÙ":"Your time"} Â· ${placeOf(MYTZ)}`,fmtIn(iso,MYTZ,opt))}${box((ar?"ØªÙÙÙØª Ø§ÙØ·Ø§ÙØ¨":"Student's time")+(tz?` Â· ${placeOf(tz)}`:""), tz?fmtIn(iso,tz,opt):(ar?"ÙØ¸ÙØ± Ø¨Ø¹Ø¯ Ø¯Ø®ÙÙ Ø§ÙØ·Ø§ÙØ¨ Ø¥ÙÙ Ø­Ø³Ø§Ø¨Ù":"Shows after the student signs in"))}</span>`; }
/* the weekly pattern of a list of dates, one two-clock line per weekday and time */
const weeklyDual=(list,s)=>[...new Map(list.map(x=>[`${x.getDay()}-${x.getHours()}-${x.getMinutes()}`,x])).values()].map(x=>dual(x,s,SHORT)).join("");
const WEEKDAYS=()=>lang==="ar"?["Ø§ÙØ£Ø­Ø¯","Ø§ÙØ§Ø«ÙÙÙ","Ø§ÙØ«ÙØ§Ø«Ø§Ø¡","Ø§ÙØ£Ø±Ø¨Ø¹Ø§Ø¡","Ø§ÙØ®ÙÙØ³","Ø§ÙØ¬ÙØ¹Ø©","Ø§ÙØ³Ø¨Øª"]:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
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
async function createAccount(payload){
  if(DEMO){
    const d=demoDb();
    if(d.users.some(u=>u.username===payload.username)) throw new Error("Username already exists");
    const id="u-"+Date.now();
    d.users.push({id,username:payload.username,password:payload.password,role:payload.role,full_name:payload.full_name,active:true,email:payload.email||null,phone:payload.phone||null});
    if(payload.role==="student") d.students.push({id:"s-"+Date.now(),profile_id:id,full_name:payload.full_name,age:payload.age,age_group:ageGroupOf(payload.age),country:payload.country,course:payload.course,teacher_id:payload.teacher_id||null,parent_id:payload.parent_id||null,start_date:new Date().toISOString().slice(0,10),status:payload.status||"active",contact_method:payload.contact_method||null,contact_email:payload.contact_email||payload.email||null,contact_phone:payload.contact_phone||payload.phone||null});
    demoSave(d); return;
  }
  const {data,error}=await sb.functions.invoke("admin-create-user",{body:payload});
  const arErr=m=>{ const x=String(m||"");
    if(/already.*regist|already exists|duplicate/i.test(x)) return lang==="ar"?"ÙØ°Ø§ Ø§ÙØ­Ø³Ø§Ø¨ ÙÙØ¬ÙØ¯ ÙØ³Ø¨ÙÙØ§ Ø¨ÙÙØ³ Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù â ØºÙÙØ± Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ Ø£Ù Ø§Ø­Ø°Ù Ø§ÙØ­Ø³Ø§Ø¨ Ø§ÙÙØ¯ÙÙ Ø£ÙÙÙØ§":"An account with this username already exists â change the email or delete the old account first";
    if(/password/i.test(x)) return lang==="ar"?"Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù ÙØ±ÙÙØ¶: ÙØ¬Ø¨ Ø£Ù ÙØªÙÙÙ ÙÙ 8 Ø®Ø§ÙØ§Øª Ø¹ÙÙ Ø§ÙØ£ÙÙ":"Password rejected: at least 8 characters";
    if(/invalid username/i.test(x)) return lang==="ar"?"Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù Ø§ÙÙØ´ØªÙ ØºÙØ± ØµØ§ÙØ­ â Ø¬Ø±ÙØ¨ Ø¨Ø±ÙØ¯ÙØ§ Ø¨Ø­Ø±ÙÙ Ø¥ÙØ¬ÙÙØ²ÙØ©":"Derived username is invalid â try an email with Latin letters";
    return x; };
  if(error){ let msg=error.message; try{ const j=await error.context.json(); if(j?.error) msg=j.error; }catch(_){} throw new Error(arErr(msg)); }
  if(data?.error) throw new Error(arErr(data.error));
  /* v84: never show "account created" unless the function confirms
     the auth login account and profile really exist. */
  if(!data?.ok||!data?.profile_id) throw new Error(lang==="ar"?"ÙÙ ÙØªØ£ÙØ¯ Ø¥ÙØ´Ø§Ø¡ Ø­Ø³Ø§Ø¨ Ø§ÙØ¯Ø®ÙÙ â ÙÙ ÙÙÙØ´Ø£ Ø§ÙØ­Ø³Ø§Ø¨Ø Ø­Ø§ÙÙ ÙØ±Ø© Ø£Ø®Ø±Ù":"Login account creation was not confirmed â the account was not created, try again");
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
  $("#roleLabel").textContent=t().roles[me.role]; $("#welcomeTitle").textContent=`${t().welcome}${lang==="ar"?"Ø":","} ${me.full_name}`;
  $("#modeNote").textContent=DEMO?t().demoMode:t().liveMode; window.scrollTo(0,0); if(!VIEW_AS) showPhoto(); }
$("#logoutBtn").onclick=logout;
/* One sign-in for everyone (Abu Aisha, 2026-12-28): a single form â
   username + password â and each person is routed automatically to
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
const sideMenu=$("#sideMenu");
$("#menuBtn").onclick=()=>{ const ar=lang==="ar";
  sideMenu.dir=ar?"rtl":"ltr";
  $("#menuName").textContent=me?`${me.full_name}\n${t().roles[me.role]}`:"";
  $("#menuProfile").textContent=ar?"Ø§ÙÙÙÙ Ø§ÙØ´Ø®ØµÙ":"My profile";
  $("#menuHint").textContent=me?"":(ar?"Ø³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ ÙÙØªØ­ ÙÙÙÙ":"Sign in to open your profile");
  sideMenu.showModal(); showPhoto(); showPeople(); };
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
  else if(people.length){ const {data}=await sb.storage.from("avatars").createSignedUrls(people.map(p=>p.id+"/photo.jpg"),3600);
    (data||[]).forEach((d,i)=>{ if(d.signedUrl&&!d.error) urls[people[i].id]=d.signedUrl; }); }
  if(!me||me.id!==id) return;
  const title={teacher:me.role==="admin"?(ar?"Ø§ÙÙØ¹ÙÙÙÙ":"Teachers"):(ar?"Ø§ÙÙØ¹ÙÙ":"Your teacher"),student:me.role==="admin"?(ar?"Ø§ÙØ·ÙØ§Ø¨":"Students"):(ar?"Ø·ÙØ§Ø¨Ù":"Your students")};
  const tag=me.role==="admin"?"button":"div";
  box.innerHTML=groups.map(g=>{ const l=people.filter(p=>p.role===g); return l.length?`<h4>${title[g]}</h4>`+l.map(p=>`<${tag} class="person"${tag==="button"?` type="button" data-person="${esc(p.id)}"`:""}><span class="person-pic">${urls[p.id]?`<img src="${esc(urls[p.id])}" alt="">`:esc(String(p.full_name||"?").trim().charAt(0))}</span><span dir="auto">${esc(p.full_name)}</span>${tag==="button"?`<span class="person-go" aria-hidden="true">${ar?"â¹":"âº"}</span>`:""}</${tag}>`).join(""):""; }).join("");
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
  const mailIcon=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#1A73E8"/><rect x="10" y="14" width="28" height="20" rx="3" fill="#fff"/><path d="M11 16l13 10 13-10" fill="none" stroke="#1A73E8" stroke-width="2.6"/></svg>`;
  const btn=(href,icon,label)=>href?`<a class="pp-btn" href="${esc(href)}"${href.startsWith("https")?' target="_blank" rel="noopener"':""}>${icon}<span>${label}</span></a>`:`<span class="pp-btn pp-off">${icon}<span>${label}</span></span>`;
  let d=$("#personPage"); if(!d){ d=document.createElement("dialog"); d.id="personPage"; d.className="person-page"; document.body.appendChild(d); }
  d.dir=ar?"rtl":"ltr";
  d.innerHTML=`<div class="pp-head"><div class="pp-top"><button type="button" class="pp-back">${ar?"â Ø±Ø¬ÙØ¹":"â Back"}</button><strong dir="auto">${esc(p.full_name)}</strong><span class="pp-pic">${pic?`<img src="${esc(pic)}" alt="">`:esc(String(p.full_name||"?").trim().charAt(0))}</span></div>
  <div class="pp-actions">${btn(wa?"https://wa.me/"+wa:"",waIcon,ar?"ÙØ§ØªØ³Ø§Ø¨":"WhatsApp")}${btn(email?"mailto:"+email:"",mailIcon,ar?"Ø§ÙØ¨Ø±ÙØ¯":"Email")}</div></div>
  <p class="pp-note">${ar?(p.role==="teacher"?"ØµÙØ­Ø© Ø§ÙÙØ¹ÙÙ ÙÙØ§ ÙØ±Ø§ÙØ§ Â· ÙÙØ¹Ø±Ø¶ ÙÙØ·":"ØµÙØ­Ø© Ø§ÙØ·Ø§ÙØ¨ ÙÙØ§ ÙØ±Ø§ÙØ§ Â· ÙÙØ¹Ø±Ø¶ ÙÙØ·"):"Their own page as they see it. View only."}</p>
  <iframe class="pp-view" title="${esc(p.full_name)}" src="${esc(location.pathname+"?viewAs="+encodeURIComponent(p.id))}"></iframe>`;
  d.querySelector(".pp-back").onclick=()=>{ d.close(); d.innerHTML=""; };
  if(!d.open) d.showModal(); }
/* Inside that frame: the person's portal, read with the admin's session, with every write switched off. */
function makeReadOnly(){
  const msg=()=>lang==="ar"?"ÙÙØ¹Ø±Ø¶ ÙÙØ·":"View only";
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
  if(!p||(p.role!=="teacher"&&p.role!=="student")){ me=null; document.body.textContent=lang==="ar"?"ØªØ¹Ø°ÙØ± ÙØªØ­ Ø§ÙØµÙØ­Ø©":"Could not open this page"; return; }
  makeReadOnly(); me=p; document.body.classList.add("view-as"); showApp(); renderPortal(); }
function setPhoto(url){ const img=$("#menuPhoto"), ar=lang==="ar";
  img.hidden=!url; if(!url) img.removeAttribute("src"); else if(img.getAttribute("src")!==url) img.src=url;
  $("#menuPhotoBtn").hidden=!me;
  $("#menuPhotoText").textContent=url?(ar?"ØºÙÙØ± Ø§ÙØµÙØ±Ø©":"Change photo"):(ar?"Ø£Ø¶Ù ØµÙØ±ØªÙ":"Add your photo"); }
/* A copy of the signed-in user's own photo stays on this device so it shows at once;
   the stored photo is re-read in the background and the copy is updated. Cleared on sign-out. */
const photoCacheKey=id=>"rattil-avatar-cache-"+id;
function photoOwner(){ if(me) return me.id; if(DEMO) return null;
  try{ if(!authStorage.getItem("turjuman-auth-token")) return null;
    return JSON.parse(localStorage.getItem("turjuman-profile")||"null")?.id||null; }catch(_){ return null; } }
function keepPhoto(id,url){ try{ if(url) localStorage.setItem(photoCacheKey(id),url); else localStorage.removeItem(photoCacheKey(id)); }catch(_){} }
function dropPhotoCache(){ try{ Object.keys(localStorage).filter(k=>k.startsWith("rattil-avatar-cache-")).forEach(k=>localStorage.removeItem(k)); }catch(_){} setPhoto(""); }
async function showPhoto(){ const id=photoOwner(); if(!id){ setPhoto(""); return; }
  setPhoto(localStorage.getItem(DEMO?photoKey(id):photoCacheKey(id))||"");
  if(DEMO||!me) return;
  try{ const {data,error}=await sb.storage.from("avatars").createSignedUrl(id+"/photo.jpg",3600);
    let url="";
    if(data){ const res=await fetch(data.signedUrl+"&v="+Date.now(),{cache:"no-store"}); if(!res.ok) return;
      const blob=await res.blob();
      url=await new Promise((ok,no)=>{ const r=new FileReader(); r.onload=()=>ok(r.result); r.onerror=no; r.readAsDataURL(blob); }); }
    else if(!/not.?found/i.test(error?.message||"")) return;
    if(me&&me.id===id){ keepPhoto(id,url); setPhoto(url); } }catch(_){} }
async function squarePhoto(file){ const bmp=await createImageBitmap(file,{imageOrientation:"from-image"});
  const side=Math.min(bmp.width,bmp.height), c=document.createElement("canvas"); c.width=c.height=256;
  c.getContext("2d").drawImage(bmp,(bmp.width-side)/2,(bmp.height-side)/2,side,side,0,0,256,256);
  return c; }
$("#menuPhotoFile").onchange=async e=>{ const file=e.target.files[0]; e.target.value=""; if(!file||!me) return;
  const id=me.id, ar=lang==="ar", hint=$("#menuHint"); hint.textContent=ar?"Ø¬Ø§Ø±Ù Ø±ÙØ¹ Ø§ÙØµÙØ±Ø©â¦":"Uploadingâ¦";
  try{ const c=await squarePhoto(file);
    if(DEMO) localStorage.setItem(photoKey(id),c.toDataURL("image/jpeg",.85));
    else { const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.85));
      const {error}=await sb.storage.from("avatars").upload(id+"/photo.jpg",blob,{upsert:true,contentType:"image/jpeg"}); if(error) throw error; keepPhoto(id,c.toDataURL("image/jpeg",.85)); }
    hint.textContent=""; showPhoto(); }
  catch(err){ console.warn(err); hint.textContent=ar?"ØªØ¹Ø°ÙØ± Ø±ÙØ¹ Ø§ÙØµÙØ±Ø©Ø Ø¬Ø±ÙØ¨ ØµÙØ±Ø© Ø£Ø®Ø±Ù.":"Could not upload the photo. Try another one."; } };
$("#menuClose").onclick=()=>sideMenu.close();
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
const ADMIN_GROUP={subs:"students",trials:"students",current:"students",notsub:"students",teacherstudents:"teachers",pay:"teachers",ratings:"teachers",tform:"teachers",accounts:"accounts",create:"accounts",books:"books","g:students":"students","g:teachers":"teachers","g:accounts":"accounts"};
/* the students area has two tabs and every student is in exactly one: trial (requests and students
   who have not subscribed) or subscribed (sent the subscription form, or already active) */
const ADMIN_SECS={trials:["trials","current"],subs:["subs","current"]};
const secsOf=k=>ADMIN_SECS[k]||[k];
let ADMIN_STUDENT_LIST=null;
function markAdmin(k){ const g=ADMIN_GROUP[k]||"";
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
const AR_VALUES={active:"ÙØ´Ø·",trial:"ØªØ¬Ø±ÙØ¨Ù",trial_done:"Ø£ÙÙÙ Ø§ÙØªØ¬Ø±Ø¨Ø©",pending:"ÙÙ ÙØ¨Ø¯Ø£",in_progress:"Ø¬Ø§Ø±Ù",completed:"ÙÙØªÙÙ",
  Beginner:"ÙØ¨ØªØ¯Ø¦",Elementary:"Ø£Ø³Ø§Ø³Ù",Intermediate:"ÙØªÙØ³Ø·","Upper-intermediate":"ÙÙÙ Ø§ÙÙØªÙØ³Ø·",Advanced:"ÙØªÙØ¯Ù",
  "Fluent reading":"Ø§ÙÙØ±Ø§Ø¡Ø© Ø¨Ø·ÙØ§ÙØ©","Tajweed basics":"Ø£Ø³Ø§Ø³ÙØ§Øª Ø§ÙØªØ¬ÙÙØ¯","Memorization plan":"Ø®Ø·Ø© Ø§ÙØ­ÙØ¸","Revision routine":"ÙØ¸Ø§Ù Ø§ÙÙØ±Ø§Ø¬Ø¹Ø©"};
const arv=v=>lang==="ar"?(AR_VALUES[v]||v):v;
const localDay=v=>(v?new Date(v):new Date()).toLocaleDateString("en-CA");
const isRunning=l=>l.status==="live"||l.status==="break";
let ALL_REQUESTS=[];
async function renderPortal(){
  const box=$("#portalContent"); box.innerHTML=`<p class="muted">â¦</p>`;
  const {requests,users,students,trials,teacherApps,allLessons,allHw,allCurr,allRatings,ratingsError,records,subs,paySettings,payouts}=await fetchAll();
  ALL_USERS_CACHE=users; ALL_REQUESTS=requests||[]; rememberZone(users);
  ALL_USERS_CACHE=users; ALL_TEACHERS=users.filter(u=>u.role==="teacher"&&u.active!==false); window.ADMIN_SUBS=subs; ALL_LESSONS_CACHE=allLessons||[];
  const nameOf=id=>users.find(u=>u.id===id)?.full_name||"â";
  let visible=students;
  if(me.role==="teacher") visible=students.filter(s=>s.teacher_id===me.id);
  const trialSt=visible.filter(s=>s.status==="trial"), mainSt=visible.filter(s=>s.status==="active");
  if(me.role==="parent") visible=students.filter(s=>s.parent_id===me.id);
  if(me.role==="student") visible=students.filter(s=>s.profile_id===me.id);
  /* admin: no student is opened until one is picked, so no student's page follows every admin section */
  if(!selectedStudent || !visible.some(s=>s.id===selectedStudent)) selectedStudent=me.role==="admin"?null:(visible[0]?.id||null);
  /* Teacher portal (Abu Aisha 2026-12-28): ONLY these main sections â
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
    const main=(k,icon,label,on)=>`<button type="button" class="btn adm-main ${on?"active":""}" data-teacher-section="${k}"><span class="i">${ADMIN_ICONS[icon]}</span><span class="l">${label}</span></button>`;
    html+=`<div class="card adm" style="margin-bottom:16px"><button type="button" class="btn small outline hidden" id="teacherBack">${L("â Ø±Ø¬ÙØ¹","â Back")}</button><div class="adm-grid" data-teacher-home>
      ${main("mine","teacherstudents",L("Ø·ÙØ§Ø¨Ù","My students")+(running(visible)?` <span class="live-now"><i></i>${L("Ø§ÙØ­ØµØ© Ø¬Ø§Ø±ÙØ©","In progress")}</span>`:""),mine)}
      ${main("schedule","follow",L("Ø§ÙÙÙØ§Ø¹ÙØ¯","Schedule")+(waiting?` <span class="chip" style="background:#B3261E;color:#fff">${waiting}</span>`:""),teacherSection==="schedule")}
      ${main("materials","books",L("Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ©","Materials"),teacherSection==="materials")}
      ${main("board","guide",L("Ø§ÙØ³Ø¨ÙØ±Ø©","Board"),teacherSection==="board")}</div>
      <div class="row ${mine?"":"hidden"}" id="teacherStudentTabs" style="flex-wrap:wrap;gap:8px;margin-top:12px">
        ${secBtn("current",`${L("Ø·ÙØ§Ø¨ ÙØ´ØªØ±ÙÙÙ","Subscribed students")} (${mainSt.length})`)}${secBtn("trial",`${L("Ø·ÙØ§Ø¨ ØªØ¬Ø±ÙØ¨Ù","Trial students")} (${trialSt.length})`)}</div>
      <details data-teacher-home style="margin-top:12px"><summary>${L("Ø§ÙÙØ²ÙØ¯","More")}</summary><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px">
        ${secBtn("finance",L("Ø­Ø³Ø§Ø¨Ù","My pay"))}${secBtn("contact",t().contactAdmin)}</div></details>
    </div><div id="teacherSection"></div><div id="lessonClock"></div>`;
  } else {
    if(me.role==="admin") html+=adminHtml(users,students,trials,nameOf,teacherApps,{allLessons,allHw,allCurr,allRatings,ratingsError,records,subs,paySettings,payouts});
    const listTitle = me.role==="parent"?t().myChildren:t().students;
    if(me.role==="admin") html+=`<div class="hidden" data-admin-sec="current">`;
    if(me.role!=="student"){
      const hTag=me.role==="admin"?"div":"button";
      html+=`<${hTag} ${hTag==="button"?'type="button"':""} id="studentsToggle" class="btn" style="width:100%;padding:16px;font-size:1.15rem;margin:14px 0;background:linear-gradient(135deg,#5E1A2C,#5E1A2C);color:#F8F3E8;border:2px solid #E39A2D;border-radius:16px;${hTag==="div"?"display:block;text-align:center;cursor:default;pointer-events:none":""}">ð¥ ${listTitle} (${visible.length}) ${hTag==="button"?'<span id="studentsArrow">â¾</span>':""}</${hTag}>
        <div id="studentsPanel" class="${me.role==="admin"?"":"hidden"}"><div class="row" style="margin-bottom:12px">
        <select id="ageFilter" style="max-width:220px"><option value="">${t().allAges}</option>${["4-6","7-9","10-12","13-17","18+"].map(g=>`<option>${g}</option>`).join("")}</select></div>
        <div id="studentList">${studentCards(visible,nameOf)}</div></div>`;
    }
  }
  html+=`<div id="studentDetail"></div>`;
  if(me.role==="admin") html+=`</div>`;
  
  box.innerHTML=html;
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
      const head=$("#studentsToggle"); if(head) head.innerHTML=`ð¥ ${trial?(lang==="ar"?"ÙÙ Ø§ÙØ­ØµØ© Ø§ÙØªØ¬Ø±ÙØ¨ÙØ©":"In trial"):(lang==="ar"?"Ø§ÙØ·ÙØ§Ø¨ Ø§ÙÙØ´ØªØ±ÙÙÙ":"Subscribed students")} (${tabList().length})`;
      const pn=$("#studentsPanel"); if(pn) pn.classList.remove("hidden");
      const af=$("#ageFilter"); if(af) af.onchange=draw;
      draw(); };
    restoreAdmin();
  }
  const st=$("#studentsToggle"); if(st&&me.role!=="admin") st.onclick=()=>{ const pn=$("#studentsPanel"); pn.classList.toggle("hidden"); $("#studentsArrow").textContent=pn.classList.contains("hidden")?"â¾":"â´";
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
    if(!visible.some(s=>s.id===sid)) throw new Error(lang==="ar"?"ÙØ°Ø§ Ø§ÙØ·Ø§ÙØ¨ ÙÙØ³ ÙÙ Ø·ÙØ§Ø¨Ù":"This student is not assigned to you");
    if(DEMO){ const d=demoDb(); const before=(d.students||[]).length;
      d.students=(d.students||[]).filter(x=>x.id!==sid);
      ["lessons","homework","videos","materials"].forEach(k=>{ d[k]=(d[k]||[]).filter(x=>x.student_id!==sid); });
      demoSave(d);
      if(d.students.length===before) throw new Error(lang==="ar"?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: Ø§ÙØ·Ø§ÙØ¨ ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: student not found");
      return; }
    /* Remove the student's uploaded material files first (best effort),
       then child rows the teacher may delete, then the student row
       itself â scoped to teacher_id = me so another teacher's student
       can never be deleted here (RLS policy students_teacher_delete
       in migration.sql enforces the same server-side). Remaining child
       tables cascade from students. Session is never signed out. */
    try{ const {data:mats}=await sb.from("lesson_materials").select("file_path").eq("student_id",sid);
      const paths=(mats||[]).map(m=>m.file_path).filter(Boolean);
      if(paths.length) await sb.storage.from("materials").remove(paths); }catch(_){}
    for(const tbl of ["lessons","homework","whiteboards","lesson_materials","lesson_videos","memorization_progress"]){
      const {error}=await sb.from(tbl).delete().eq("student_id",sid);
      if(error&&!/does not exist|schema cache|PGRST205|42P01/i.test(String(error.message||error.code||""))) throw error; }
    const {data:del,error}=await sb.from("students").delete().eq("id",sid).eq("teacher_id",me.id).select();
    if(error) throw error;
    if(!del||!del.length) throw new Error(lang==="ar"?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: ÙØ§ ØµÙØ§Ø­ÙØ© Ø£Ù Ø§ÙØ·Ø§ÙØ¨ ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: no permission or student not found");
    const {data:sess}=await sb.auth.getSession();
    if(!sess.session){ const r=await sb.auth.refreshSession(); if(r.error||!r.data.session) throw new Error(lang==="ar"?"ØªÙ Ø­Ø°Ù Ø§ÙØ·Ø§ÙØ¨Ø ÙÙÙ Ø§ÙØ¬ÙØ³Ø© Ø§ÙØªÙØª â Ø³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ ÙØ±Ø© Ø£Ø®Ø±Ù":"Student deleted, but the session expired â please sign in again"); }
  }
  function armDeleteBtn(b,fn){
    b.onclick=async e=>{ e.preventDefault(); e.stopPropagation();
      if(!b.dataset.armed){ b.dataset.armed="1"; const old=b.textContent;
        b.textContent=lang==="ar"?"â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙÙØ­Ø°Ù Ø§ÙÙÙØ§Ø¦Ù":"â  Click again to delete";
        setTimeout(()=>{ if(b.dataset.armed){ delete b.dataset.armed; b.textContent=old; } },5000); return; }
      delete b.dataset.armed; b.disabled=true; b.textContent=lang==="ar"?"Ø¬Ø§Ø±Ù Ø§ÙØ­Ø°Ùâ¦":"Deletingâ¦";
      try{ await fn(); }catch(err){ b.disabled=false; b.textContent="ð "+t().deleteBtn; alert(err.message||err); } };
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
    const log=`<details class="card lesson-log"><summary>ð ${ar?"Ø¹Ø¯Ø§Ø¯ Ø§ÙØ­ØµØµ":"Lesson counter"} (${logged.length})</summary>
      ${logged.length?`<p class="lg-total">${ar?"Ø§ÙÙÙØ±Ø³Ù Ø¥ÙÙ Ø§ÙØ¥Ø¯Ø§Ø±Ø©":"Sent to administration"}: <bdi>${logged.reduce((n,l)=>n+lessonMinutes(l),0)} ${ar?"Ø¯ÙÙÙØ©":"min"}</bdi></p>`+logged.map(l=>{ const at=l.started_at||l.starts_at, mins=l.taught_minutes||timedMinutes(l);
        return `<div class="lg-row"><strong>${esc(name(l.student_id))}</strong><bdi>${mins?mins+(ar?" Ø¯ÙÙÙØ©":" min"):"â"}</bdi>
          <small>${esc(new Date(at).toLocaleDateString(ar?"ar-EG":"en-GB",{weekday:"short",day:"numeric",month:"short"}))} Â· <bdi>${esc(hhmm(at))}${l.ended_at?" - "+esc(hhmm(l.ended_at)):""}</bdi></small>
          <em class="${l.taught_minutes?"ok":""}">${l.taught_minutes?(ar?"ØªÙ Ø§ÙØ¥Ø±Ø³Ø§Ù â":"Sent â"):(ar?"ÙÙ ØªÙØ±Ø³Ù Ø¨Ø¹Ø¯":"Not sent yet")}</em></div>`; }).join("")
        :`<p class="muted">${ar?"ÙØ§ ØªÙØ¬Ø¯ Ø­ØµØµ ÙØ³Ø¬ÙØ© Ø¨Ø¹Ø¯":"No lessons recorded yet"}</p>`}</details>`;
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
    const sendRow=`<div class="tc-send"><span>${ar?"Ø¥Ø±Ø³Ø§Ù Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ© ÙÙØ·Ø§ÙØ¨":"Send the lesson link to the student"}</span>
      ${send(msg&&phone?`https://wa.me/${phone}?text=${encMsg(msg.text)}`:"","WhatsApp","WhatsApp")}${send(msg&&email?`mailto:${email}?subject=${encodeURIComponent(msg.subject)}&body=${encMsg(msg.text)}`:"","Gmail",ar?"Ø§ÙØ¨Ø±ÙØ¯":"Email")}</div>`;
    const run=(allLessons||[]).find(x=>x.student_id===s.id&&isTimed(x));
    /* one button, one cycle: start, end, send to the administration, then start again. A finished lesson must be sent first. */
    const pending=run?null:(allLessons||[]).filter(x=>x.student_id===s.id&&isUnsent(x)).sort((a,b)=>new Date(a.started_at)-new Date(b.started_at))[0];
    const reviews=(pending?[pending]:[]).map(x=>`<div class="clock-review">${reviewHtml(x,true)}
      <div class="row"><button type="button" class="btn small outline" data-continue="${esc(x.id)}">${ar?"Ø¶ØºØ·Øª Ø¨Ø§ÙØ®Ø·Ø£Ø Ø£ÙÙÙ Ø§ÙØ¹Ø¯Ù":"Stopped by mistake? Keep counting"}</button>${timedMinutes(x)<=1?`<button type="button" class="btn small outline" data-discard="${esc(x.id)}">${ar?"Ø¥ÙØºØ§Ø¡ ÙØ°Ù Ø§ÙØ­ØµØ©":"Discard"}</button>`:""}</div></div>`).join("");
    const clock=pending?`<button type="button" class="lesson-clock send" data-send-minutes="${esc(pending.id)}"><strong>${ar?"Ø¥Ø±Ø³Ø§Ù ÙÙØ¥Ø¯Ø§Ø±Ø©":"Send to administration"}</strong></button>`
      :`<button type="button" class="lesson-clock${run?" on":""}" data-tc="clock" aria-pressed="${!!run}">
        ${run?`<b class="lc-time" dir="ltr" data-timer-for="${esc(run.id)}">${fmtClock(elapsedSeconds(run))}</b>`:""}
        <strong>${run?(ar?"Ø¥ÙÙØ§Ø¡ Ø§ÙØ­ØµØ©":"End lesson"):(ar?"Ø§Ø¨Ø¯Ø£ Ø§ÙØ­ØµØ©":"Start lesson")}</strong></button>
      ${run&&url?`<a class="btn outline" href="${esc(url)}" target="_blank" rel="noopener">${joinLabel(url)}</a>`:""}`;
    const work=!m?`<label><span>${ar?"ÙØ§ ÙØ³ÙÙØ© Ø¯Ø®ÙÙ Ø§ÙØ·Ø§ÙØ¨Ø":"How will the student join?"}</span><select data-tc-method><option value="">${ar?"Ø§Ø®ØªØ±":"Choose"}</option><option value="meet">Google Meet</option><option value="zoom">Zoom</option></select></label>`
      :`<button type="button" class="btn outline" data-tc="create">${m==="zoom"?t().startZoom:t().startMeet}</button>
        <div class="tc-link"><input type="url" dir="ltr" data-tc-url value="${esc(url)}" aria-label="${methodName(m)}"><button type="button" class="btn" data-tc="save">${ar?"Ø­ÙØ¸":"Save"}</button></div>
        <p class="error" data-tc-error></p>
        ${sendRow}`;
    return `<div class="card tcard" data-tcard="${esc(s.id)}"><h3>${esc(s.full_name)}</h3>${tutBtn("video-3-teacher")}${run?`<p class="live-now" role="status"><i></i>${ar?"Ø§ÙØ­ØµØ© Ø¬Ø§Ø±ÙØ©":"Lesson in progress"}</p>`:""}${clock}${reviews}${work}
      <button type="button" class="btn small outline" data-teacher-reports="${esc(s.id)}">ð ${ar?"ØªÙØ§Ø±ÙØ±":"Reports"}</button>
      <details><summary>${ar?"Ø¨ÙØ§ÙØ§Øª Ø§ÙØ·Ø§ÙØ¨":"Student details"}</summary>${studentDetailsTableHtml(s,l)}<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-own-student="${esc(s.id)}">ð ${t().deleteBtn}</button></details></div>`;
  }
  async function markTrialDone(s){ if(s.status!=="trial") return;
    try{ if(DEMO){ const d=demoDb(); const st=d.students.find(x=>x.id===s.id); if(st){st.status="trial_done";st.trial_attended_at=new Date().toISOString();} demoSave(d); }
      else { const {error}=await sb.rpc("mark_trial_attended",{sid:s.id}); if(error) throw error; } }catch(err){ alert("ØªÙ Ø¥Ø±Ø³Ø§Ù Ø§ÙÙØ¯Ø© ÙÙÙ ØªØ¹Ø°ÙØ± ÙÙÙ Ø§ÙØ·Ø§ÙØ¨ ÙÙ Ø§ÙØªØ¬Ø±ÙØ¨Ù: "+err.message); } }
  function wireTeacherCards(sec){
    const ar=lang==="ar";
    const redraw=async()=>{ const y=scrollY; await renderPortal(); scrollTo(0,y); };
    clearInterval(cardTicker);
    cardTicker=setInterval(()=>{ const els=document.querySelectorAll("[data-timer-for]"); if(!els.length){ clearInterval(cardTicker); return; }
      els.forEach(el=>{ const x=(allLessons||[]).find(y=>y.id===el.dataset.timerFor); if(x) el.textContent=fmtClock(elapsedSeconds(x)); }); },1000);
    sec.querySelectorAll("[data-tcard]").forEach(card=>{
      const s=visible.find(x=>x.id===card.dataset.tcard), {l,m,url}=teacherCardData(s);
      const field=card.querySelector("[data-tc-url]"), errBox=card.querySelector("[data-tc-error]");
      const fail=(b,err)=>{ if(b) b.disabled=false; alert((ar?"ÙÙ ÙØªÙ Ø§ÙØªÙÙÙØ°: ":"Not done: ")+(err.message||err)); };
      const newLesson=extra=>addRow("lessons",{student_id:s.id,teacher_id:me.id,title:t().lessonDefault,starts_at:new Date().toISOString(),duration_minutes:lessonLen(),contact_method:m,...extra});
      /* a lesson row that has not started yet can take the link; an ended one never does */
      const open=l&&l.status!=="ended"?l:null;
      const act={
        create:()=>{ window.open(m==="zoom"?"https://zoom.us/start/videomeeting":"https://meet.google.com/new","_blank","noopener"); field.focus(); },
        save:async b=>{ const v=field.value.trim();
          if(!validMethodUrl(v,m)){ errBox.textContent=ar?`Ø§ÙØµÙ Ø±Ø§Ø¨Ø· ${methodName(m)} ØµØ­ÙØ­.`:`Paste a valid ${methodName(m)} link.`; return; }
          b.disabled=true;
          try{ const patch={meet_url:normalizeMeetUrl(v),contact_method:m,status:"live"};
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
        if(!(mins>=1&&mins<=240)){ inp.focus(); alert(ar?"Ø§ÙØªØ¨ Ø¯ÙØ§Ø¦Ù Ø§ÙØ­ØµØ© (ÙÙ 1 Ø¥ÙÙ 240)":"Enter the lesson minutes (1 to 240)"); return; }
        b.disabled=true;
        try{ await updateLesson(id,{taught_minutes:mins});
          await markTrialDone(s);
          alert(ar?`ØªÙ Ø§ÙØ¥Ø±Ø³Ø§Ù ÙÙØ¥Ø¯Ø§Ø±Ø©: ${mins} Ø¯ÙÙÙØ©`:`Sent to administration: ${mins} minutes`);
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
      alert(ar?"ØªÙ Ø­Ø°Ù Ø§ÙØ·Ø§ÙØ¨ â":"Student deleted â"); renderPortal(); }));
  }
  /* the teacher books lesson times for his own students */
  function wireTeacherSchedule(sec){
    const ar=lang==="ar";
    if(!visible.length){ sec.innerHTML=`<p class="muted">${ar?"ÙÙ ÙÙØ³ÙØ¯ Ø¥ÙÙÙ Ø·ÙØ§Ø¨ Ø¨Ø¹Ø¯.":"No students are assigned to you yet."}</p>`; return; }
    const booked=(allLessons||[]).filter(l=>l.status==="scheduled"&&new Date(l.starts_at)>Date.now()-3600000&&visible.some(s=>s.id===l.student_id))
      .sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at));
    const name=id=>visible.find(s=>s.id===id)?.full_name||"";
    const days=WEEKDAYS(), stu=id=>visible.find(s=>s.id===id);
    const pending=ALL_REQUESTS.filter(r=>r.status==="pending"&&visible.some(s=>s.id===r.student_id));
    const reqHtml=pending.map(r=>{ const times=(r.times||[]).map(x=>new Date(x)); if(!times.length) return "";
      return `<div class="card" style="margin-bottom:12px;border:2px solid #E39A2D"><h3>ð ${ar?"Ø·ÙØ¨ ÙÙØ§Ø¹ÙØ¯ ÙÙ":"Times requested by"} ${esc(name(r.student_id))}</h3>
        ${weeklyDual(times,stu(r.student_id))}
        <p class="muted">${times.length} ${ar?"Ø­ØµØµ":"lessons"} Â· ${esc(r.duration_minutes||30)} ${t().minutes} Â· ${ar?"Ø£ÙÙÙØ§":"first on"} ${esc(fmtIn(times[0],MYTZ,{day:"numeric",month:"long"}))}</p>
        <div class="row"><button type="button" class="btn gold" data-req-accept="${esc(r.id)}">â ${ar?"ÙØ¨ÙÙ":"Accept"}</button><button type="button" class="btn outline" data-req-edit="${esc(r.id)}">âï¸ ${ar?"ØªØ¹Ø¯ÙÙ":"Change"}</button></div>
        <form class="form hidden" data-req-form="${esc(r.id)}" style="margin-top:12px"><fieldset class="wide" style="border:0;padding:0;margin:0"><div class="row" style="flex-wrap:wrap;gap:8px">${days.map((d,i)=>`<label class="chip" style="display:inline-flex;flex-direction:row;gap:6px;align-items:center;margin:0"><input type="checkbox" name="day" value="${i}" style="width:auto" ${times.some(x=>x.getDay()===i)?"checked":""}>${d}</label>`).join("")}</div></fieldset>
        <label class="wide"><span>${ar?"Ø§ÙÙÙØª":"Time"} ${esc(myTag())}</span><input name="time" type="time" required value="${String(times[0].getHours()).padStart(2,"0")}:${String(times[0].getMinutes()).padStart(2,"0")}"></label>
        <div class="wide" data-preview></div>
        <div class="wide"><button class="btn gold">${ar?"Ø­ÙØ¸":"Save"}</button></div></form></div>`; }).join("");
    sec.innerHTML=reqHtml+`<details style="margin-bottom:14px"><summary>${ar?"â Ø¥Ø¶Ø§ÙØ© Ø­ØµØ© Ø¨ÙÙØ³Ù":"â Add a lesson yourself"}</summary><form id="teacherScheduleForm" class="card form" style="margin-top:10px">
      <label><span>${ar?"Ø§ÙØ·Ø§ÙØ¨":"Student"}</span><select name="student_id" required><option value="">${ar?"Ø§Ø®ØªØ± Ø§ÙØ·Ø§ÙØ¨":"Choose a student"}</option>${visible.map(s=>`<option value="${esc(s.id)}">${esc(s.full_name)}</option>`).join("")}</select></label>
      <label><span>${ar?"ÙÙØ¹Ø¯ Ø§ÙØ­ØµØ©":"Lesson date and time"}</span><input name="starts_at" type="datetime-local" required></label>
      <label><span>${ar?"ÙØ¯Ø© Ø§ÙØ­ØµØ© (Ø¨Ø§ÙØ¯ÙØ§Ø¦Ù)":"Duration (minutes)"}</span><select name="duration_minutes">${[...new Set([30,45,60,90,lessonLen()])].sort((a,b)=>a-b).map(m=>`<option ${m===lessonLen()?"selected":""}>${m}</option>`).join("")}</select></label>
      <div class="wide" id="teacherSchedulePreview"></div>
      <div class="wide row"><button class="btn gold">${ar?"Ø¥Ø¶Ø§ÙØ© Ø¥ÙÙ Ø§ÙØ¬Ø¯ÙÙ":"Add to the schedule"}</button><span class="error" id="teacherScheduleError"></span></div></form></details>
      <h3>${ar?"Ø¬Ø¯ÙÙ Ø§ÙØ­ØµØµ Ø§ÙÙØ§Ø¯ÙØ©":"Upcoming lessons"} (${booked.length})</h3>
      ${booked.length?booked.map(l=>`<div class="card" style="margin-bottom:10px"><h3>${esc(name(l.student_id))}</h3>
        ${dual(l.starts_at,stu(l.student_id))}<p class="muted">${esc(l.duration_minutes||45)} ${t().minutes}</p>
        <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-unschedule="${esc(l.id)}">ð ${t().deleteBtn}</button></div>`).join("")
        :`<p class="muted">${ar?"ÙØ§ ØªÙØ¬Ø¯ Ø­ØµØµ ÙØ¬Ø¯ÙÙØ©.":"No lessons scheduled."}</p>`}`;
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
      if(!(at>Date.now())){ err.textContent=ar?"Ø§Ø®ØªØ± ÙÙØ¹Ø¯ÙØ§ ÙÙ ÙÙØ¶Ù ÙÙØªÙ.":"Choose a time in the future."; return; }
      if(booked.some(l=>l.student_id===st.id&&new Date(l.starts_at).getTime()===at.getTime())){ err.textContent=ar?"ÙØ°Ø§ Ø§ÙÙÙØ¹Ø¯ ÙØ¶Ø§Ù ÙÙ ÙØ¨Ù ÙÙØ°Ø§ Ø§ÙØ·Ø§ÙØ¨.":"This time is already booked for this student."; return; }
      const btn=form.querySelector("button"); btn.disabled=true;
      try{ await addRow("lessons",{student_id:st.id,teacher_id:me.id,title:t().lessonDefault,starts_at:at.toISOString(),duration_minutes:Number(f.get("duration_minutes"))||30,meet_url:null,contact_method:methodOf(st.contact_method)||null,status:"scheduled"});
        await renderPortal(); }catch(ex){ btn.disabled=false; err.textContent=ex.message||ex; } };
    sec.querySelectorAll("[data-unschedule]").forEach(b=>armDeleteBtn(b,async()=>{ const id=b.dataset.unschedule;
      if(DEMO){ const d=demoDb(); d.lessons=(d.lessons||[]).filter(x=>x.id!==id); demoSave(d); }
      else{ const {data,error}=await sb.from("lessons").delete().eq("id",id).select("id"); if(error) throw error; if(!data||!data.length) throw new Error(ar?"ØªØ¹Ø°ÙØ± Ø­Ø°Ù Ø§ÙØ­ØµØ©.":"The lesson could not be deleted."); }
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
    const delBtn=(attr,id)=>`<button type="button" class="btn small" style="background:#B3261E;color:#fff" ${attr}="${esc(id)}">ð ${t().deleteBtn}</button>`;
    if(!teacherSection||teacherSection==="mine"){ sec.innerHTML=""; return; }
    if(teacherSection==="trial"||teacherSection==="current"){
      const list=teacherSection==="trial"?trialSt:mainSt;
      sec.innerHTML=list.length?`<div class="grid3">${list.map(teacherCardHtml).join("")}</div>`
        :`<p class="muted">${teacherSection==="trial"?t().noTrialStudents:t().noCurrentStudents}</p>`;
      wireTeacherCards(sec);
      return;
    }
    if(teacherSection==="schedule"){ wireTeacherSchedule(sec); return; }
    if(teacherSection==="finance"){
      const row=payRow(me,allLessons,students,paySettings,payouts);
      sec.innerHTML=`<h3>${lang==="ar"?"Ø­Ø³Ø§Ø¨Ù":"My pay"}</h3>${teacherPayHtml([row],false)}`;
      return;
    }
    if(teacherSection==="contact"){
      sec.innerHTML=adminContactHtml();
      return;
    }
    if(teacherSection==="board"){
      /* v90: the board works even with no students assigned yet â the
         teacher's own board is always available, student boards join
         the selector as students are assigned. */
      if(!selectedStudent||!visible.some(s=>s.id===selectedStudent)) selectedStudent=visible[0]?.id||null;
      sec.innerHTML=`<div class="card" style="margin-bottom:14px"><label><span>${t().boardStudent}</span>
        <select id="boardStudentSel">
          <option value="__own__" ${visible.length?"":"selected"}>${lang==="ar"?"Ø³Ø¨ÙØ±ØªÙ Ø§ÙØ®Ø§ØµØ©":"My own board"}</option>
          ${visible.map(s=>`<option value="${esc(s.id)}" ${s.id===selectedStudent?"selected":""}>${esc(s.full_name)}</option>`).join("")}
        </select></label>
        ${visible.length?"":`<p class="muted">${t().noStudentsYet} ${lang==="ar"?"Ø§Ø±Ø³Ù Ø¹ÙÙ Ø³Ø¨ÙØ±ØªÙ Ø§ÙØ®Ø§ØµØ© Ø¥ÙÙ Ø£Ù ÙÙØ³ÙØ¯ Ø¥ÙÙÙ Ø·Ø§ÙØ¨.":"Draw on your own board until a student is assigned to you."}</p>`}
        </div><div id="teacherBoardBox"></div>`;
      const sel=$("#boardStudentSel");
      const openBoard=async()=>{
        if(sel.value==="__own__"){
          $("#studentDetail").innerHTML="";
          const boxEl=$("#teacherBoardBox");
          boxEl.innerHTML=boardHtml(true);
          const own=await fetchTeacherBoard();
          wireBoard(boxEl,{strokes:own.strokes,canEdit:true,localKey:"teacher-"+me.id,save:saveTeacherBoard});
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
       "materials" storage bucket (20MB limit) â no new service. */
    const ids=visible.map(s=>s.id);
    let mats=[], matsError=null;
    /* v93: show the section immediately (never leave the previous
       section on screen while loading) â Sara had 0 students and
       Â«ÙØ¸ÙØ±Ø´Â»: the old trial list stayed visible during the fetch. */
    sec.innerHTML=`<h3>ð ${t().myMaterials}</h3><p class="muted">${lang==="ar"?"Ø¬Ø§Ø±Ù ØªØ­ÙÙÙ Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ©â¦":"Loading educational materialsâ¦"}</p>`;
    sec.scrollIntoView({behavior:"smooth",block:"start"});
    /* v89 (Abu Aisha, 2026-12-28): Â«Ø§Ø¹ÙÙÙ ÙÙ Ø§ÙØ§Ø¯Ø§Ø±Ù Ø²Ø± Ø§Ø³ÙÙ ØªØ­ÙÙÙ
       ÙØªØ¨Ø ÙÙØ§ Ø§Ø­ÙÙ ØªØ¸ÙØ± ØªÙÙØ§Ø¦ÙØ§ Ø¹ÙØ¯ Ø§ÙÙØ¹ÙÙÙÙ ÙØ§ÙÙÙ ÙÙØ§ Ø§ÙÙÙ
       ÙØ­ÙÙÙÙØ§Â». Admin-uploaded books are lesson_materials rows with
       student_id NULL (see admin-books-v89.sql); they merge into every
       teacher's Â«Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ©Â» list exactly like his own uploads.
       If the SQL has not run yet the query simply returns none. */
    if(DEMO) mats=(demoDb().materials||[]).filter(m=>ids.includes(m.student_id)||!m.student_id);
    else {
      /* v93: two plain queries merged â admin materials (student_id
         NULL) ALWAYS, even with 0 students, plus own students'
         materials. Errors are surfaced, never swallowed into an
         empty list (v92 ignored the error, so any RLS/query failure
         looked like Â«no materialsÂ»). */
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
    /* v93 keeps v92 list-first; v92 (Abu Aisha): Â«Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ© Ø§ÙÙÙØ§Ø¯ Ø§ÙÙÙ Ø§ÙØ¶Ø§ÙØªÂ» â added
       materials list first (admin + own, with count), then the
       Â«Ø¥Ø¶Ø§ÙØ© ÙÙØ§Ø¯ ØªØ¹ÙÙÙÙØ©Â» form. Admin materials have no delete
       button here; teacher deletes only his own (student_id set). */
    sec.innerHTML=`<h3>ð ${t().myMaterials} (${mats.length})</h3>`+(matsError?`<p class="error">${lang==="ar"?"ØªØ¹Ø°ÙØ± ØªØ­ÙÙÙ Ø¨Ø¹Ø¶ Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ©: ":"Could not load some educational materials: "}${esc(matsError.message||matsError)}</p>`:"")+`<p class="muted">${lang==="ar"?"ÙØ°Ù Ø§ÙÙÙØ§Ø¯ Ø§ÙÙØ¶Ø§ÙØ© ÙØ¹ÙÙØ§ â ÙÙØ§Ø¯ Ø§ÙØ¥Ø¯Ø§Ø±Ø© ÙÙÙØ§Ø¯Ù â ÙÙÙÙÙÙ Ø¥Ø¶Ø§ÙØ© ÙÙØ§Ø¯Ù ÙÙ ÙÙÙØ°Ø¬ Â«Ø¥Ø¶Ø§ÙØ© ÙÙØ§Ø¯ ØªØ¹ÙÙÙÙØ©Â» Ø¨Ø§ÙØ£Ø³ÙÙ.":"These are the materials actually added â administration materials and yours â and you can add yours from the âAdd Educational Materialsâ form below."}</p>`+(mats.length?mats.map(m=>`<div class="card" style="margin-bottom:10px">
      <h3>${esc(m.title)} <span class="chip">${esc(kindLabel[m.kind]||m.kind)}</span></h3>
      <p class="muted">${esc(visible.find(s=>s.id===m.student_id)?.full_name||"")}</p>
      ${m.kind==="text"?`<p style="white-space:pre-wrap">${esc(m.body||"")}</p>`:""}
      ${m.kind==="video"&&m.url&&ytId(m.url)?`<div style="position:relative;padding-top:56.25%"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(m.url)}?rel=0" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px"></iframe></div>`:""}
      ${m.kind==="link"&&m.url?`<a class="btn small gold" href="${esc(m.url)}" target="_blank" rel="noopener">${t().openMaterial}</a>`:""}
      <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">
      ${m.file_path?`<button type="button" class="btn small gold" data-open-own-material="${esc(m.id)}">${t().openMaterial}</button>`:""}
      ${m.student_id?delBtn("data-delete-own-material",m.id):""}
      </div><div id="tMatView-${esc(m.id)}" style="margin-top:10px"></div></div>`).join("")
      :`<p class="muted">${lang==="ar"?"ÙØ§ ÙÙØ§Ø¯ ØªØ¹ÙÙÙÙØ© ÙØ¶Ø§ÙØ© Ø¨Ø¹Ø¯.":"No educational materials added yet."}</p>`)+(`<form id="teacherMaterialForm" class="card form" style="margin-bottom:14px"><h3 class="wide">${t().addMaterial}</h3>
      ${visible.length?"":`<p class="muted wide">${lang==="ar"?"ÙÙØ§Ø¯ Ø§ÙØ¥Ø¯Ø§Ø±Ø© Ø¸Ø§ÙØ±Ø© Ø¨Ø§ÙØ£Ø¹ÙÙ ÙÙÙÙÙÙ ÙØªØ­ÙØ§ Ø§ÙØ¢Ù. Ø¥Ø¶Ø§ÙØ© ÙØ§Ø¯Ø© Ø¬Ø¯ÙØ¯Ø© ÙÙ Ø¹ÙØ¯Ù ØªØ­ØªØ§Ø¬ Ø¥ÙÙ Ø·Ø§ÙØ¨ ÙØ³ÙØ¯ Ø¥ÙÙÙ ØªØ±Ø¨Ø· Ø§ÙÙØ§Ø¯Ø© Ø¨Ù â Ø¹ÙØ¯ Ø¥Ø³ÙØ§Ø¯ Ø·Ø§ÙØ¨ Ø¥ÙÙÙ Ø³ÙÙÙØ¹ÙÙÙ Ø§ÙÙÙÙØ°Ø¬.":"Administration materials are listed above and open now. Adding your own material needs a student assigned to you to attach it to â this form activates as soon as a student is assigned."}</p>`}
      <label><span>${t().materialStudent}</span><select name="student_id" required ${visible.length?"":"disabled"}>${visible.length?visible.map(s=>`<option value="${esc(s.id)}">${esc(s.full_name)}</option>`).join(""):`<option value="">${lang==="ar"?"ÙØ§ Ø·ÙØ§Ø¨ ÙØ³ÙØ¯ÙÙ Ø¥ÙÙÙ Ø¨Ø¹Ø¯":"No students assigned yet"}</option>`}</select></label>
      <label><span>${t().title}</span><input name="title" required></label>
      <label><span>${t().materialKind}</span><select name="kind" id="tMatKind">
        <option value="pdf">${t().matBook}</option><option value="image">${t().matImage}</option>
        <option value="video">${t().matVideoFile}</option><option value="link">${t().matLink}</option></select></label>
      <label class="wide" id="tMatFileWrap"><span>${t().matFile}</span><input name="file" type="file" accept="application/pdf,image/*,video/*">
        <span class="muted">${t().materialFileHint}</span></label>
      <label class="wide hidden" id="tMatUrlWrap"><span>${lang==="ar"?"Ø§ÙØ±Ø§Ø¨Ø·":"Link"}</span><input name="url" dir="ltr" placeholder="https://â¦"></label>
      <div class="wide row"><button class="btn gold small" ${visible.length?"":"disabled"}>${t().uploadMaterial}</button><span class="error" id="tMatError"></span></div></form>`);
    const kindSel=$("#tMatKind");
    if(kindSel){ const sync=()=>{ const isUrl=kindSel.value==="video"||kindSel.value==="link"; $("#tMatUrlWrap").classList.toggle("hidden",!isUrl); const fw=$("#tMatFileWrap"); if(fw) fw.classList.toggle("hidden",kindSel.value==="link"); };
      kindSel.onchange=sync; sync(); }
    const form=$("#teacherMaterialForm");
    if(form) form.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(form);
      const sid=f.get("student_id"), kind=f.get("kind"), file=f.get("file"), url=String(f.get("url")||"").trim();
      try{
        if(!visible.some(s=>s.id===sid)) throw new Error(lang==="ar"?"Ø§Ø®ØªØ± Ø·Ø§ÙØ¨ÙØ§ ÙÙ Ø·ÙØ§Ø¨Ù":"Choose one of your students");
        let filePath=null;
        if(file&&file.size){
          if(file.size>20*1024*1024) throw new Error(t().fileTooBig);
          const okType=kind==="pdf"?file.type==="application/pdf":kind==="image"?file.type.startsWith("image/"):file.type.startsWith("video/");
          if(!okType) throw new Error(lang==="ar"?"ÙÙØ¹ Ø§ÙÙÙÙ ÙØ§ ÙÙØ§Ø³Ø¨ ÙÙØ¹ Ø§ÙÙØ§Ø¯Ø© Ø§ÙÙØ®ØªØ§Ø±":"File type does not match the chosen material type");
          if(DEMO) throw new Error("Demo mode: file upload needs the live site.");
          filePath=`${sid}/${Date.now()}-${file.name.replace(/[^A-Za-z0-9._-]/g,"_")}`;
          const {error:upErr}=await sb.storage.from("materials").upload(filePath,file);
          if(upErr) throw upErr;
        }
        if((kind==="pdf"||kind==="image")&&!filePath) throw new Error(lang==="ar"?"Ø§Ø®ØªØ± Ø§ÙÙÙÙ Ø£ÙÙÙØ§":"Choose the file first");
        if(kind==="link"&&!/^https?:\/\//i.test(url)) throw new Error(lang==="ar"?"Ø§ÙØµÙ Ø±Ø§Ø¨Ø· ÙØ§Ø¯Ø© ØµØ­ÙØ­ ÙØ¨Ø¯Ø£ Ø¨Ù https://":"Paste a valid material link starting with https://");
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
        const {data:del,error}=await sb.from("lesson_materials").delete().eq("id",m.id).eq("student_id",m.student_id).select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(lang==="ar"?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: ÙØ§ ØµÙØ§Ø­ÙØ© Ø£Ù Ø§ÙÙØ§Ø¯Ø© ØºÙØ± ÙÙØ¬ÙØ¯Ø©":"Not deleted: no permission or material not found"); }
      wireTeacherPortal(); }));
  }

  function wireStudentCards(){ const listBox=document.getElementById("studentList")||document; listBox.querySelectorAll("[data-delete-student]").forEach(b=>b.onclick=async e=>{ e.preventDefault(); e.stopPropagation();
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=lang==="ar"?"â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙÙØ­Ø°Ù Ø§ÙÙÙØ§Ø¦Ù":"â  Click again to delete"; setTimeout(()=>{delete b.dataset.armed;},5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=lang==="ar"?"Ø¬Ø§Ø±Ù Ø§ÙØ­Ø°Ùâ¦":"Deletingâ¦";
    const sid=b.dataset.deleteStudent;
    try{
      if(DEMO){ const d=demoDb(); const before=(d.students||[]).length;
        d.students=(d.students||[]).filter(x=>x.id!==sid); demoSave(d);
        if(d.students.length===before) throw new Error(lang==="ar"?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: Ø§ÙØ·Ø§ÙØ¨ ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: student not found"); }
      else{
        for(const tbl of ["lessons","homework","whiteboards","memorization_progress"]){
          const {error}=await sb.from(tbl).delete().eq("student_id",sid);
          if(error&&!/does not exist|schema cache|PGRST205|42P01/i.test(String(error.message||error.code||""))) throw error; }
        let {data:del,error}=await sb.from("students").delete().eq("id",sid).select();
        if(!error&&(!del||!del.length)){ const r2=await sb.from("trial_requests").delete().eq("id",sid).select(); del=r2.data; error=r2.error; }
        if(error) throw error;
        if(!del||!del.length) throw new Error(lang==="ar"?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: ÙØ§ ØµÙØ§Ø­ÙØ© Ø£Ù Ø§ÙØ·Ø§ÙØ¨ ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: no permission or student not found");
        /* Confirm the admin session survived the delete; refresh it if the
           token merely expired mid-delete. Never sign out here. */
        const {data:sess}=await sb.auth.getSession();
        if(!sess.session){ const r=await sb.auth.refreshSession(); if(r.error||!r.data.session) throw new Error(lang==="ar"?"ØªÙ Ø­Ø°Ù Ø§ÙØ·Ø§ÙØ¨Ø ÙÙÙ Ø§ÙØ¬ÙØ³Ø© Ø§ÙØªÙØª â Ø³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ ÙØ±Ø© Ø£Ø®Ø±Ù":"Student deleted, but the session expired â please sign in again"); }
      }
      const card=b.closest(".card")||b.parentElement; if(card) card.remove();
      /* do not leave the deleted student's details on screen */
      if(selectedStudent===sid){ selectedStudent=null; const det=document.getElementById("studentDetail"); if(det) det.innerHTML=""; }
      const tg=document.getElementById("studentsToggle");
      if(tg){ const n=parseInt((tg.textContent.match(/\((\d+)\)/)||[])[1]||"0",10);
        tg.innerHTML=tg.innerHTML.replace(/\(\d+\)/,"("+Math.max(0,n-1)+")"); }
      alert(lang==="ar"?"ØªÙ Ø­Ø°Ù Ø§ÙØ·Ø§ÙØ¨ â":"Student deleted â");
    }catch(err){ b.disabled=false; b.textContent="ð "+(lang==="ar"?"Ø­Ø°Ù":"Delete"); alert(err.message||err); }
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
let ALL_TEACHERS=[],ALL_LESSONS_CACHE=[],ALL_USERS_CACHE=[],ADMIN_PW={};
const subOf=s=>(window.ADMIN_SUBS||[]).find(r=>acceptedStudent(r,[s]));
const onTrial=s=>s.status==="trial"||s.status==="trial_done";
const inTrial=s=>onTrial(s)&&!subOf(s);
function lessonUseHtml(s,sr){ const ar=lang==="ar";
  const done=(ALL_LESSONS_CACHE||[]).filter(l=>l.student_id===s.id&&lessonMinutes(l)).sort((a,b)=>new Date(b.started_at||b.starts_at)-new Date(a.started_at||a.starts_at));
  if(!done.length) return "";
  const now=new Date(), used=done.filter(l=>{ const d=new Date(l.started_at||l.starts_at); return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear(); }).reduce((n,l)=>n+lessonMinutes(l),0);
  const count=Number(s.lessons_per_month)||Number((String(sr?.plan||"").match(/(\d+)\s*(?:Ø­ØµØµ|Ø­ØµØ©|classes)/)||[])[1])||0, total=count*30, min=ar?"Ø¯ÙÙÙØ©":"min";
  return `<p class="lesson-use"><strong>${ar?"Ø¢Ø®Ø± Ø­ØµØ©":"Last lesson"}:</strong> <bdi>${lessonMinutes(done[0])} ${min}</bdi><br><strong>${ar?"Ø§ÙÙØ³ØªØ®Ø¯Ù ÙØ°Ø§ Ø§ÙØ´ÙØ±":"Used this month"}:</strong> <bdi>${used}${total?(ar?" ÙÙ ":" of ")+total:""} ${min}</bdi></p>`; }
function studentCards(list,nameOf){
  if(!list.length) return `<p class="muted">${t().noData}</p>`;
  return `<div class="grid3">${list.map(s=>{
    const next=(ALL_LESSONS_CACHE||[]).filter(l=>l.student_id===s.id&&l.status==="scheduled"&&new Date(l.starts_at)>new Date()).sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at))[0];
    const admin=me&&me.role==="admin", sr=admin?subOf(s):null;
    return `<div class="card"><h3>${s.student_no?`<span class="chip">${lang==="ar"?"Ø±ÙÙ":"No."} ${esc(s.student_no)}</span> `:""}${esc(s.full_name)}</h3>
    ${admin&&onTrial(s)?`<div style="margin:10px 0">${s.non_subscription_reason?`<p class="muted">${lang==="ar"?"Ø³Ø¨Ø¨ Ø¹Ø¯Ù Ø§ÙØ§Ø´ØªØ±Ø§Ù":"Why not subscribed"}: ${esc(s.non_subscription_reason)}</p>`:""}<button type="button" class="btn small gold" data-activate-student="${s.id}" ${sr?`data-sub-id="${esc(sr.id)}"`:""}>${sr?(lang==="ar"?"â ÙØ¨ÙÙ Ø§ÙØ·Ø§ÙØ¨":"â Accept student"):(lang==="ar"?"Ø§Ø´ØªØ±ÙØ Ø§ÙÙÙÙ Ø¥ÙÙ Ø§ÙÙØ´ØªØ±ÙÙÙ":"Subscribed, move to subscribers")}</button></div>`:""}
    ${sr&&!onTrial(s)?`${acceptHtml(sr,ALL_USERS_CACHE,[s],u=>ADMIN_PW[String(u.username||"").toLowerCase()]||"")}<p class="muted">${esc(String(sr.plan||"").replace(/ \| receipt:[^ ]+/,""))}</p>${receiptButtons(sr)}`:""}
    ${sr&&onTrial(s)?`<p class="muted">${esc(String(sr.plan||"").replace(/ \| receipt:[^ ]+/,""))}</p>${receiptButtons(sr)}`:""}
    <p><span class="chip">${esc(s.age_group||"â")}</span> <span class="chip">${esc(s.course||"")}</span></p>
    <p class="muted">${t().age}: ${esc(s.age??"â")} Â· ${esc(s.country||"")} Â· ${t().status}: ${esc(arv(s.status||"active"))}</p>
    <p class="muted">${t().teacher}: ${esc(nameOf(s.teacher_id))}</p>
    ${admin?lessonUseHtml(s,sr):""}
    ${next?`<p><strong>${t().nextLessonAt}:</strong> ${esc(fmtDT(next.starts_at))} Â· ${esc(next.title||"")}</p>`:""}
    <div class="row"><button class="btn small gold" data-student="${s.id}">${t().overview}</button>
    ${me&&me.role==="admin"?`<button class="btn small" data-link-teacher="${s.id}">${t().linkTeacher}</button>`:""}
    ${me&&me.role==="teacher"?`<button class="btn small gold" data-start-lesson="${s.id}">${t().startLessonBtn}</button>`:""}
    ${me&&me.role==="admin"?`<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-student="${s.id}" data-student-name="${esc(s.full_name)}">ð ${lang==="ar"?"Ø­Ø°Ù":"Delete"}</button>`:""}</div>
    ${me&&me.role==="teacher"?`<p class="muted small">${t().joinEarly}</p>`:""}
    <div id="linkBox-${s.id}"></div></div>`;}).join("")}</div>`;
}
/* the student picks the weekly times; the teacher accepts or changes them */
function studentScheduleHtml(s,d){ const ar=lang==="ar", days=WEEKDAYS();
  const head=`<div class="card" id="scheduleCard" style="margin-top:14px;border:2px solid #E39A2D"><h3>ð ${ar?"ÙÙØ§Ø¹ÙØ¯ Ø­ØµØµÙ":"My lesson times"}</h3>${tutBtn("video-5-schedule")}`;
  if(!s.teacher_id) return head+`<p class="muted">${ar?"Ø³ØªØªÙÙÙ ÙÙ Ø§Ø®ØªÙØ§Ø± Ø§ÙÙÙØ§Ø¹ÙØ¯ Ø¨Ø¹Ø¯ ØªØ¹ÙÙÙ Ø§ÙÙØ¹ÙÙ.":"You can pick times once a teacher is assigned."}</p></div>`;
  const mine=ALL_REQUESTS.filter(r=>r.student_id===s.id), pend=mine.find(r=>r.status==="pending"), last=mine.filter(r=>r.status!=="pending").pop();
  const up=upcomingOf(d.lessons,s.id).sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at));
  const list=up.length?`<p style="margin-top:10px"><strong>${ar?"Ø­ØµØµÙ Ø§ÙÙØ§Ø¯ÙØ©":"Your coming lessons"} (${up.length})</strong></p>${weeklyDual(up.map(l=>new Date(l.starts_at)),s)}<p class="muted">${ar?"Ø£ÙØ±Ø¨ Ø­ØµØ©":"Next one"}: ${esc(fmtIn(up[0].starts_at,MYTZ,{weekday:"long",day:"numeric",month:"long"}))}</p>`:"";
  if(pend){ const times=(pend.times||[]).map(x=>new Date(x));
    return head+`<p>â³ <strong>${ar?"Ø£Ø±Ø³ÙÙØ§ ÙÙØ§Ø¹ÙØ¯Ù ÙÙÙØ¹ÙÙØ ÙÙÙ Ø§ÙØªØ¸Ø§Ø± ÙÙØ§ÙÙØªÙ.":"Your times were sent to your teacher. Waiting for approval."}</strong></p>${weeklyDual(times,s)}<p class="muted">${times.length} ${ar?"Ø­ØµØµØ Ø£ÙÙÙØ§":"lessons, first on"} ${esc(fmtIn(times[0],MYTZ,{day:"numeric",month:"long"}))}</p>
      <button type="button" class="btn small outline" id="cancelRequest">${ar?"ØªØºÙÙØ± Ø§ÙÙÙØ§Ø¹ÙØ¯":"Change my times"}</button></div>`; }
  const note=last&&up.length?`<p>${last.status==="accepted"?(ar?"â ÙØ§ÙÙ Ø§ÙÙØ¹ÙÙ Ø¹ÙÙ ÙÙØ§Ø¹ÙØ¯Ù.":"â Your teacher accepted your times."):(ar?"âï¸ Ø¹Ø¯ÙÙ Ø§ÙÙØ¹ÙÙ Ø§ÙÙÙØ§Ø¹ÙØ¯Ø ÙÙØ°Ù ÙÙ Ø§ÙÙÙØ§Ø¹ÙØ¯ Ø§ÙØ¬Ø¯ÙØ¯Ø©.":"âï¸ Your teacher changed the times. These are the new ones.")}</p>`:"";
  const left=quotaOf(s)-up.length;
  if(left<=0) return head+note+`<p class="muted">${ar?`ÙÙ Ø­ØµØµ Ø¨Ø§ÙØªÙ (${quotaOf(s)}) ÙØ¬Ø¯ÙÙØ©.`:`All ${quotaOf(s)} lessons of your package are scheduled.`}</p>${list}</div>`;
  return head+note+`<p class="muted">${ar?`Ø¨Ø§ÙØªÙ ${quotaOf(s)} Ø­ØµØ© ÙÙ Ø§ÙØ´ÙØ±Ø ÙØ¨ÙÙ ÙÙ ${left} ÙØªØ­Ø¯ÙØ¯ ÙÙØ§Ø¹ÙØ¯ÙØ§.`:`Your package has ${quotaOf(s)} lessons a month; ${left} still to schedule.`}</p>
    <form id="studentScheduleForm" class="form">
      <fieldset class="wide" style="border:0;padding:0;margin:0"><legend>${ar?`Ø§Ø®ØªØ± Ø§ÙØ£ÙØ§Ù (${Math.ceil(quotaOf(s)/4)} ÙØ­Ø¯ Ø£ÙØµÙ ÙÙ Ø§ÙØ£Ø³Ø¨ÙØ¹)`:`Pick days (up to ${Math.ceil(quotaOf(s)/4)} a week)`}</legend><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:6px">${days.map((x,i)=>`<label class="chip" style="display:inline-flex;flex-direction:row;gap:6px;align-items:center;margin:0"><input type="checkbox" name="day" value="${i}" style="width:auto">${x}</label>`).join("")}</div></fieldset>
      <label><span>${ar?"Ø§ÙÙÙØª":"Time"} ${esc(myTag())}</span><input name="time" type="time" required></label>
      <div class="wide" id="studentScheduleSum"></div>
      <div class="wide row"><button class="btn gold">${ar?"ØªØ£ÙÙØ¯":"Confirm"}</button><span class="error" id="studentScheduleError"></span></div></form>${list}</div>`; }
function wireStudentSchedule(s,d,nameOf){ const ar=lang==="ar";
  const redraw=()=>renderPortal();
  const cancel=$("#cancelRequest"); if(cancel) cancel.onclick=async()=>{ const r=ALL_REQUESTS.find(x=>x.student_id===s.id&&x.status==="pending"); cancel.disabled=true;
    try{ if(DEMO){ const dd=demoDb(); dd.requests=(dd.requests||[]).filter(x=>x.id!==r.id); demoSave(dd); }
      else{ const {error}=await sb.from("schedule_requests").delete().eq("id",r.id); if(error) throw error; } await redraw(); }catch(ex){ cancel.disabled=false; alert(ex.message||ex); } };
  const form=$("#studentScheduleForm"); if(!form) return;
  const err=$("#studentScheduleError"), sum=$("#studentScheduleSum"), maxDays=Math.ceil(quotaOf(s)/4);
  const up=upcomingOf(d.lessons,s.id), taken=new Set(up.map(l=>new Date(l.starts_at).getTime()));
  const slots=()=>{ const f=new FormData(form); return weeklySlots(f.getAll("day").map(Number),f.get("time"),localDay(),quotaOf(s)-up.length,taken); };
  form.oninput=e=>{ err.textContent="";
    if(e&&e.target.name==="day"&&form.querySelectorAll("[name=day]:checked").length>maxDays){ e.target.checked=false; err.textContent=ar?`Ø¨Ø§ÙØªÙ ØªØ³ÙØ­ Ø¨Ù ${maxDays} Ø£ÙØ§Ù ÙÙ Ø§ÙØ£Ø³Ø¨ÙØ¹.`:`Your package allows ${maxDays} days a week.`; }
    const list=slots(); sum.innerHTML=list.length?weeklyDual(list,s)+esc(ar?`${list.length} Ø­ØµØµØ Ø£ÙÙÙØ§ ${fmtIn(list[0],MYTZ,{day:"numeric",month:"long"})}.`:`${list.length} lessons, first on ${fmtIn(list[0],MYTZ,{day:"numeric",month:"long"})}.`):""; };
  form.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(form), list=slots();
    if(!f.getAll("day").length){ err.textContent=ar?"Ø§Ø®ØªØ± ÙÙÙÙØ§ ÙØ§Ø­Ø¯ÙØ§ Ø¹ÙÙ Ø§ÙØ£ÙÙ.":"Choose at least one day."; return; }
    if(!list.length) return; const btn=form.querySelector("button"); btn.disabled=true;
    const row={student_id:s.id,times:list.map(x=>x.toISOString()),duration_minutes:lessonLen(),status:"pending"};
    try{ if(DEMO){ const dd=demoDb(); dd.requests=dd.requests||[]; dd.requests.push({id:"r"+Date.now(),created_at:new Date().toISOString(),...row}); demoSave(dd); }
      else{ const {error}=await sb.from("schedule_requests").insert(row); if(error) throw error; } await redraw(); }catch(ex){ btn.disabled=false; err.textContent=ex.message||ex; } }; }
let homeShownFor=null;
function learnerNav(tabs){ const L=(a,e)=>lang==="ar"?a:e;
  const main=[["home","follow",L("Ø­ØµØªÙ","My lesson")],["homework","tpl",L("ÙØ§Ø¬Ø¨Ø§ØªÙ","Homework")],["materials","books",L("Ø§ÙÙÙØ§Ø¯","Materials")],["board","guide",L("Ø§ÙØ³Ø¨ÙØ±Ø©","Board")]];
  const rest=tabs.filter(([k])=>!main.some(m=>m[0]===k)).sort((a,b)=>(b[0]==="lessons")-(a[0]==="lessons")).map(([k,label])=>[k,k==="overview"?L("ÙÙÙÙ","My profile"):label]);
  if(me.role==="student") rest.push(["contact",t().contactAdmin]);
  if(currentTab!=="none") return `<div style="margin-bottom:12px"><button type="button" class="btn small outline" data-tab="none">${L("â Ø±Ø¬ÙØ¹","â Back")}</button></div>`;
  return `<div class="card adm" style="margin-bottom:16px"><div class="adm-grid">${main.map(([k,icon,label])=>`<button type="button" class="btn adm-main ${currentTab===k?"active":""}" data-tab="${k}"><span class="i">${ADMIN_ICONS[icon]}</span><span class="l">${label}</span></button>`).join("")}</div>
    <details style="margin-top:12px" ${rest.some(([k])=>k===currentTab)?"open":""}><summary>${L("Ø§ÙÙØ²ÙØ¯","More")}</summary><div class="tabs" style="margin-top:8px">${rest.map(([k,label])=>`<button class="tab ${currentTab===k?"active":""}" data-tab="${k}">${label}</button>`).join("")}</div></details></div>`; }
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
  const tabs=me.role==="teacher"?[]:[["overview",t().overview],["lessons",t().lessons],["homework",t().homework],["board",t().board],["materials",t().materials],...(canEdit?[["teacherLibrary",t().teacherLibrary],["readyLessons",t().readyLessons]]:[]),...(me.role==="admin"?[["reports",lang==="ar"?"ØªÙØ§Ø±ÙØ±":"Reports"]]:[])];
  let body="";
  if(currentTab==="overview") body=`<div class="card"><h3>${esc(s.full_name)}</h3>
    <p>${t().age}: ${esc(s.age)} Â· ${t().ageGroup}: ${esc(s.age_group)} Â· ${t().country}: ${esc(s.country||"â")}</p>
    <p>${t().course}: ${esc(s.course||"â")} Â· ${t().teacher}: ${esc(nameOf(s.teacher_id))} Â· ${t().parent}: ${esc(nameOf(s.parent_id))}</p>
    <p>${t().startDate}: ${esc(s.start_date||"â")} Â· ${t().status}: ${esc(arv(s.status||"active"))}</p></div>`;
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
      ${h.details?`<p>${esc(h.details)}</p>`:""}<p class="muted">${t().dueDate}: ${esc(h.due_date||"â")} Â· <span class="chip">${h.status==="done"?t().done:t().pendingHw}</span></p>
      ${h.status!=="done"?`<button class="btn gold small" data-hw-done="${h.id}">${t().markDone}</button>`:""}</div>`).join(""):`<p class="muted">${t().noData}</p>`);
  }
  if(currentTab==="level"){
    const scores=d.exams.map(e=>{const m=String(e.score||"").match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);return m?Number(m[1])/Number(m[2])*100:null;}).filter(v=>v!==null);
    const examAvg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):null;
    const att=d.attendance.length?Math.round(d.attendance.filter(a=>a.present).length/d.attendance.length*100):null;
    const overall=Math.round((pct+(examAvg??pct)+(att??pct))/3);
    const lvl=overall>=85?"Advanced":overall>=65?"Upper-intermediate":overall>=45?"Intermediate":overall>=25?"Elementary":"Beginner";
    const next=d.curriculum.find(c=>c.status!=="completed");
    const bar=(label,v)=>`<p><strong>${label}: ${v===null?"â":v+"%"}</strong></p><div class="progress"><div style="width:${v||0}%"></div></div>`;
    body=`<div class="card"><h3>${t().levelTitle}: ${arv(lvl)} (${overall}%)</h3>
      ${bar(t().curriculumProgress,pct)}${bar(t().examAvg,examAvg)}${bar(t().attendanceRate,att)}
      <p style="margin-top:12px"><strong>${t().nextMilestone}:</strong> ${esc(next?arv(next.title):"â")}</p>
      <p class="muted">${t().ageGroup}: ${esc(s.age_group)} Â· ${t().course}: ${esc(s.course||"â")}</p></div>`;
  }
  if(currentTab==="library"){
    body=Object.entries(CURRICULUM_LIBRARY).map(([grp,units])=>`<div class="card" style="margin-bottom:14px;${grp===s.age_group?"border:2px solid var(--gold,#E39A2D)":""}">
      <h3>${t().ageGroup} ${esc(grp)}${grp===s.age_group?` <span class="chip">${t().currentAgeGroup}</span>`:""}</h3>
      <p class="muted">${units.length} ${t().units} Â· ${units.reduce((n,u)=>n+u[1].length,0)} ${t().lessonsCount}</p>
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
      <button class="btn small gold" data-play-video="${esc(v.url)}">${t().play}</button></div>`).join("")}
    ${canEdit?`<form id="videoForm" class="form" style="margin-top:14px"><h4 class="wide">${t().addVideo}</h4>
      <label><span>${t().videoTitle}</span><input name="title" required></label>
      <label><span>${t().videoUrl}</span><input name="url" dir="ltr" placeholder="https://www.youtube.com/watch?v=â¦" required></label>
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
      <label class="wide hidden" data-mat="url"><span>${t().videoUrl}</span><input name="url" dir="ltr" placeholder="https://â¦"></label>
      <div class="wide row"><button class="btn gold small">${t().add}</button><span class="error" id="matError"></span></div></form>`:"")
    +((d.materials||[]).length?[...d.materials].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).map(m=>`<div class="card" style="margin-bottom:10px">
      <h3>${esc(m.title)} <span class="chip">${esc(kindLabel[m.kind]||m.kind)}</span></h3>
      ${m.kind==="text"?`<p style="white-space:pre-wrap">${esc(m.body||"")}</p>`:""}
      ${m.kind==="video"&&ytId(m.url)?`<div style="position:relative;padding-top:56.25%"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(m.url)}?rel=0" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px"></iframe></div>`:""}
      ${m.kind==="link"&&m.url?`<a class="btn small gold" href="${esc(m.url)}" target="_blank" rel="noopener">${t().openMaterial}</a>`:""}
      ${m.file_path?`<button class="btn small gold" data-open-material="${m.id}">${t().openMaterial}</button>`:""}
      ${canEdit?`<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-material="${m.id}">ð ${t().deleteBtn}</button>`:""}
      <div id="matView-${m.id}" style="margin-top:10px"></div>
      </div>`).join(""):`<p class="muted">${t().noData}</p>`);
  }
  if(currentTab==="teacherLibrary"&&canEdit){
    body=`<div class="card" style="margin-bottom:14px"><h3>${t().teacherLibrary}</h3>
      <input id="libSearch" placeholder="${t().searchLibrary}" style="width:100%"></div>
      <div class="card" style="margin-bottom:14px"><h3>${t().videoLibrary}</h3><div id="libPlayer" style="margin-bottom:12px"></div>
      ${STARTER_VIDEOS.map(([title,url])=>`<div class="row" style="justify-content:space-between;margin-bottom:8px" data-lib-item="${esc(title.toLowerCase())}"><span>${esc(title)}</span>
        <button class="btn small gold" data-lib-video="${esc(url)}">${t().play}</button></div>`).join("")}</div>`
    +TEACHER_LIBRARY.map(([cat,items])=>`<div class="card" style="margin-bottom:14px" data-lib-cat><h3>${esc(cat)}</h3>
      ${items.map(([title,desc,url])=>`<div class="row" style="justify-content:space-between;margin-bottom:10px" data-lib-item="${esc((title+" "+desc).toLowerCase())}">
        <span><strong>${esc(title)}</strong><br><span class="muted">${esc(desc)} Â· ${t().officialSource}</span></span>
        <a class="btn small gold" href="${esc(url)}" target="_blank" rel="noopener">${t().openMaterial}</a></div>`).join("")}</div>`).join("");
  }
  if(currentTab==="readyLessons"&&canEdit){
    body=`<div id="readyPlayer" style="margin-bottom:14px"></div>`+READY_LESSONS.map(([title,age,objective,steps,examples,url],i)=>`
    <div class="card" style="margin-bottom:14px"><h3>${i+1}. ${esc(title)}</h3>
      <p><span class="chip">${esc(age)}</span></p>
      <p><strong>${t().objective}:</strong> ${esc(objective)}</p>
      <p><strong>${t().lessonSteps}:</strong> ${esc(steps)}</p>
      <p><strong>${t().examples}:</strong> <span dir="rtl" style="font-size:1.15em">${esc(examples)}</span></p>
      <div class="row">
      ${ytId(url)?`<button class="btn small gold" data-ready-video="${esc(url)}">${t().play}</button>`
        :`<a class="btn small gold" href="${esc(url)}" target="_blank" rel="noopener">${t().openMaterial}</a>`}
      <button class="btn small outline" data-ready-homework="${i}">${t().assignHomework}</button>
      </div></div>`).join("");
  }
  if(currentTab==="reports"&&(me.role==="admin"||me.role==="teacher")){
    /* v95 (Abu Aisha): Â«Ø¨Ø¹Ø¯ ÙÙØ§ÙÙ Ø§ÙØ­ØµÙ ØªÙØ±ÙØ± Ø¹Ù Ø§ÙØ­ØµÙ ÙÙ Ø§ÙÙØ¹ÙÙ ÙÙ
       Ø¯Ø±Ø³ Ø§ÙÙ ÙÙØ·Ø§ÙØ¨ ÙÙØªØ¬Ø¯ÙÙ Ø¹ÙØ¯Ù ÙÙ Ø²Ø± Ø§Ø³ÙÙ ØªÙØ§Ø±ÙØ± ØªØ­Øª Ø§Ø³Ù ÙÙ
       Ø·Ø§ÙØ¨Â» + Â«ØªÙØ¶Ù ÙÙØ¬ÙØ¯ ÙØ§ØªØªØ­Ø°ÙØ´ Ø§ÙØ§ ÙÙØ§ Ø§ÙÙØ¹ÙÙ ÙØ­Ø°ÙÙØ§ Ø¨ÙÙØ³ÙÂ».
       Teacher writes after the lesson; reports stay listed newest
       first under the student; the ONLY delete is the report's own
       teacher, two clicks (RLS in reports-v95.sql enforces the same
       server-side).
       v97 (Abu Aisha): Â«ØªÙØ§Ø±ÙØ± Ø§ÙÙØ¹ÙÙ Ø§ÙÙÙ ÙÙØ¯Ø± ÙØ´ÙÙÙØ§ Ø§ÙØ§Ø¯Ø§Ø±Ù ÙÙØ·
       ÙØ§ÙÙØ¹ÙÙÂ» â admin reads only, the owning teacher reads/writes/
       deletes his own; student/parent get NO reports tab, NO fetch,
       and RLS denies them server-side. */
    const ar=lang==="ar";
    const rows=[...(d.reports||[])].sort((a,b)=>String(b.lesson_date||b.created_at||"").localeCompare(String(a.lesson_date||a.created_at||""))||String(b.created_at||"").localeCompare(String(a.created_at||"")));
    const ended=[...(d.lessons||[])].filter(l=>l.status==="ended").sort((a,b)=>new Date(b.starts_at)-new Date(a.starts_at));
    const pend=ended.find(l=>l.id===pendingReportLessonId)||ended[0]||null;
    const today=localDay();
    body=`<h3>ð ${ar?"ØªÙØ§Ø±ÙØ± Ø§ÙØ­ØµØµ":"Lesson reports"} â ${esc(s.full_name)} (${rows.length})</h3>`
    +(d.reportsError?`<p class="error">${ar?"ØªØ¹Ø°ÙØ± ØªØ­ÙÙÙ Ø§ÙØªÙØ§Ø±ÙØ± (ÙÙØ²Ù ØªØ´ØºÙÙ SQL Ø§ÙØªÙØ§Ø±ÙØ± ÙØ±Ø© ÙØ§Ø­Ø¯Ø© ÙØ¨Ù Ø§ÙÙØ´Ø±): ":"Could not load reports (the reports SQL must run once before publishing): "}${esc(d.reportsError.message||d.reportsError)}</p>`:"")
    +(me.role==="teacher"&&ended.some(l=>l.id===pendingReportLessonId)?`<form id="reportForm" class="card form" style="margin-bottom:14px"><h3 class="wide">${ar?"ØªÙØ±ÙØ± Ø­ØµØ© Ø¬Ø¯ÙØ¯":"New lesson report"}</h3>
      <label><span>${ar?"Ø§ÙØ­ØµØ©":"Lesson"}</span><select name="lesson_id" id="reportLessonSel">
        <option value="">${ar?"Ø¨Ø¯ÙÙ Ø­ØµØ© ÙØ­Ø¯Ø¯Ø©":"No specific lesson"}</option>
        ${ended.map(l=>`<option value="${esc(l.id)}" data-date="${esc(l.starts_at?localDay(l.starts_at):"")}" ${pend&&l.id===pend.id?"selected":""}>${esc(fmtDT(l.starts_at))} Â· ${esc(l.title||t().lessonDefault)}</option>`).join("")}
      </select></label>
      <label><span>${ar?"ØªØ§Ø±ÙØ® Ø§ÙØ­ØµØ©":"Lesson date"}</span><input name="lesson_date" id="reportDate" type="date" required value="${esc(pend&&pend.starts_at?localDay(pend.starts_at):today)}"></label>
      <label class="wide"><span>${ar?"ÙØ§Ø°Ø§ Ø¯Ø±ÙØ³Øª ÙÙØ·Ø§ÙØ¨Ø (ÙÙØ¶ÙØ¹ / Ø³ÙØ±Ø© / Ø¢ÙØ§Øª / ÙÙØ§Ø±Ø©)":"What did you teach? (topic / surah / verses / skill)"}</span><textarea name="taught" rows="3" required style="width:100%"></textarea></label>
      <label class="wide"><span>${ar?"ÙÙØ§Ø­Ø¸Ø§Øª":"Notes"}</span><textarea name="notes" rows="2" style="width:100%"></textarea></label>
      <label class="wide"><span>${ar?"Ø§ÙÙØ§Ø¬Ø¨ / Ø§ÙØ®Ø·ÙØ© Ø§ÙÙØ§Ø¯ÙØ©":"Homework / next step"}</span><textarea name="homework_next" rows="2" style="width:100%"></textarea></label>
      <div class="wide row"><button class="btn gold small">${ar?"Ø­ÙØ¸ Ø§ÙØªÙØ±ÙØ±":"Save report"}</button><span class="error" id="reportError"></span></div>
      <p class="muted wide">${ar?"ÙØ¨ÙÙ Ø§ÙØªÙØ±ÙØ± ÙØ­ÙÙØ¸ÙØ§ ÙÙØ§ ÙÙØ­Ø°Ù Ø¥ÙØ§ Ø¥Ø°Ø§ Ø­Ø°ÙØªÙ Ø¨ÙÙØ³Ù.":"The report stays saved and is only deleted if you delete it yourself."}</p></form>`:"")
    +(rows.length?rows.map(r=>`<div class="card" style="margin-bottom:10px">
      <h3>${esc(r.lesson_date||localDay(r.created_at))} <span class="muted">Â· ${esc(r.teacher_name||nameOf(r.teacher_id))}</span></h3>
      <p><strong>${ar?"Ø¯Ø±ÙØ³:":"Taught:"}</strong> <span style="white-space:pre-wrap">${esc(r.taught||"")}</span></p>
      ${r.notes?`<p><strong>${ar?"ÙÙØ§Ø­Ø¸Ø§Øª:":"Notes:"}</strong> <span style="white-space:pre-wrap">${esc(r.notes)}</span></p>`:""}
      ${r.homework_next?`<p><strong>${ar?"Ø§ÙÙØ§Ø¬Ø¨ / Ø§ÙØ®Ø·ÙØ© Ø§ÙÙØ§Ø¯ÙØ©:":"Homework / next step:"}</strong> <span style="white-space:pre-wrap">${esc(r.homework_next)}</span></p>`:""}
      ${me.role==="teacher"&&r.teacher_id===me.id?`<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-report="${esc(r.id)}">ð ${t().deleteBtn}</button>`:""}
      </div>`).join(""):`<p class="muted">${ar?"ÙØ§ ØªÙØ§Ø±ÙØ± Ø¨Ø¹Ø¯ ÙÙØ°Ø§ Ø§ÙØ·Ø§ÙØ¨.":"No reports yet for this student."}</p>`);
  }
  if(currentTab==="lessons"){
    const rows=[...(d.lessons||[])].sort((a,b)=>new Date(b.starts_at)-new Date(a.starts_at));
    body=(canEdit&&me.role!=="teacher"?`<form id="scheduleForm" class="card form" style="margin-bottom:14px"><h3 class="wide">${t().scheduleLesson}</h3>
      <label><span>${t().lessonTitle}</span><input name="title" placeholder="${esc(t().lessonDefault)}"></label>
      <label><span>${t().lessonTime} ${lang==="ar"?"Ø":","} ${esc(myTag())}</span><input name="starts_at" type="datetime-local" required></label>
      <label><span>${t().duration}</span><select name="duration_minutes">${[...new Set([30,45,60,90,lessonLen()])].sort((a,b)=>a-b).map(m=>`<option ${m===lessonLen()?"selected":""}>${m}</option>`).join("")}</select></label>
      <div class="wide"><button class="btn gold small">${t().scheduleLesson}</button></div></form>`:"")
    +(rows.length?rows.map(l=>`<div class="card" style="margin-bottom:10px"><h3>${esc(l.title||t().lessonDefault)}</h3>
      ${dual(l.starts_at,s)}<p>${esc(l.duration_minutes||45)} ${t().minutes} Â· <span class="chip">${esc(t()[l.status]||l.status)}</span></p>
      <div class="row">
      ${(l.status==="live"||l.status==="scheduled")?joinBtnHtml(s,l,"small"):""}
      ${canEdit&&me.role!=="teacher"&&l.status==="scheduled"?`<button class="btn small outline" data-cancel-lesson="${l.id}">${t().cancelLesson}</button>`:""}
      ${canEdit?`<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-lesson="${l.id}">ð ${t().deleteBtn}</button>`:""}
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
    sessionStorage.setItem("notified-"+nextLesson.id,"1"); new Notification(t().reminderSoon,{body:`${nextLesson.title||t().lessonDefault} Â· ${fmtDT(nextLesson.starts_at)}`});
  }
  /* ONE link-control block for the teacher (Abu Aisha 2026-12-28:
     "ÙÙÙ Ø²Ø±Ø§ÙØ± ÙÙØ±Ø±Ù"): get-link button for the student's chosen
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
      <label class="wide"><span id="meetFormLabel">${methodName(linkMethod)}</span><input name="meet_url" dir="ltr" value="${esc(linkExisting)}" placeholder="${linkMethod==="zoom"?"https://zoom.us/j/â¦":"https://meet.google.com/â¦"}" required></label>
      <div class="wide row">${startBtnHtml(s,linkLesson,"")}<button class="btn gold">${t().saveLink}</button><span id="meetSendWrap">${sendLinkBtnsHtml(s,linkLesson,"")}</span><span class="error" id="meetError"></span></div>
    </form>`
    :`<div class="row" style="margin-top:10px">${startBtnHtml(s,linkLesson,"")}</div>`;
  /* v98 (Abu Aisha): Â«Ø§ÙÙØ¹ÙÙ ÙØ´ Ø¨ÙØ¹Ø±Ù ÙØ¹ÙÙ Ø§ÙÙØ§Ù Ø§Ù Ø§ÙÙØ§Ø¡ ÙÙØ­ØµÙ ÙÙ
     Ø§ÙØ²Ø±Ø§ÙØ±Â». Root cause: pause/end rendered ONLY for live/break
     lessons, and a lesson only turns live when the teacher pastes +
     saves the meeting link â a scheduled lesson actually being taught
     (link created/joined but not saved) had NO pause/end buttons at
     all in the teacher view, and resume vanished in break without a
     valid meet_url. Pause/end now show for scheduled too, resume
     always shows in break, and the end handler no longer swallows
     failures silently (see handlers below). */
  const reviews=me.role==="teacher"?(d.lessons||[]).filter(isUnsent).map(reviewHtml).join(""):"";
  const lessonCard=reviews+`<div class="card" style="margin-top:18px;border:2px solid var(--gold,#E39A2D)">
    ${liveLesson?`<h3>${liveLesson.status==="break"?"â "+t().lessonBreak:liveLesson.started_at?"ð´ "+t().lessonLive:"ð "+(lang==="ar"?"Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ© Ø¬Ø§ÙØ²":"The class link is ready")}</h3><p>${esc(liveLesson.title||t().lessonDefault)}</p>${dual(liveLesson.starts_at,s)}
      ${isTimed(liveLesson)?`<p class="lesson-timer" dir="ltr" data-lesson-timer>${fmtClock(elapsedSeconds(liveLesson))}</p>`:""}
      <div class="row">${liveLesson.status==="live"&&!learner?joinBtnHtml(s,liveLesson,""):""}
      ${!liveLesson.started_at&&liveLesson.status==="live"?`${me.role==="teacher"?`<button type="button" class="btn gold" data-begin-lesson="${liveLesson.id}">â¶ ${t().startLesson}</button>`:""}`:""}${canEdit&&liveLesson.status==="live"&&liveLesson.started_at?`<button type="button" class="btn" data-break-lesson="${liveLesson.id}">${t().breakBtn}</button>`:""}${canEdit&&liveLesson.status==="break"?`<button type="button" class="btn gold" data-resume-lesson="${liveLesson.id}" data-url="${esc(liveLesson.meet_url||"")}">${t().resumeBtn}</button>`:""}${canEdit&&isTimed(liveLesson)?`<button type="button" class="btn outline" data-end-lesson="${liveLesson.id}">â¹ ${t().endLesson}</button>`:""}</div>`
    :nextLesson?`<h3>${soon?"â° ":""}${t().nextLesson}</h3><p><strong>${esc(nextLesson.title||t().lessonDefault)}</strong> Â· ${esc(nextLesson.duration_minutes||45)} ${t().minutes}</p>${dual(nextLesson.starts_at,s)}
      ${soon?`<p><strong>${t().reminderSoon}</strong></p>`:""}
      <div class="row">${learner?"":joinBtnHtml(s,nextLesson,"")}
      ${me.role==="teacher"?`<button type="button" class="btn gold" data-begin-lesson="${nextLesson.id}">â¶ ${t().startLesson}</button>`:""}
      <button class="btn small outline" data-ics="${nextLesson.id}">${t().addCalendar}</button></div>`
    :`<h3>${t().lessons}</h3><p class="muted">${canEdit?t().noUpcoming:t().lessonWaiting}</p><div class="row">${me.role==="teacher"?`<button type="button" class="btn gold" data-begin-lesson="${""}">â¶ ${t().startLesson}</button>`:""}</div>`}
    ${linkControls}
    ${s.status==="trial_done"&&(me.role==="student"||me.role==="parent")?`<form id="noSubForm" class="form" style="margin-top:12px">
      <p class="wide"><strong>We hope you enjoyed your free trial class ð¿</strong><br><span class="muted">If you are not ready to subscribe yet, tell us why â it helps us improve. / Ø¥Ø°Ø§ ÙÙ ØªÙÙ ÙØ³ØªØ¹Ø¯ÙØ§ ÙÙØ§Ø´ØªØ±Ø§Ù Ø¨Ø¹Ø¯Ø Ø£Ø®Ø¨Ø±ÙØ§ Ø¨Ø§ÙØ³Ø¨Ø¨.</span></p>
      <label class="wide"><span>Why haven't you subscribed yet? / ÙÙØ§Ø°Ø§ ÙÙ ØªØ´ØªØ±Ù Ø¨Ø¹Ø¯Ø</span><textarea name="reason" rows="3" required placeholder="e.g. price, timing, need to thinkâ¦">${esc(s.non_subscription_reason||"")}</textarea></label>
      <div class="wide row"><button class="btn gold">Send / Ø¥Ø±Ø³Ø§Ù</button><span class="muted" id="noSubNote"></span></div>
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
    f.meet_url.placeholder=platform==="zoom"?"https://zoom.us/j/â¦":"https://meet.google.com/â¦";
    const wrap=$("#meetSendWrap"); if(wrap) wrap.innerHTML=sendLinkBtnsHtml(s,{id:b.dataset.getClassLink||"",meet_url:b.dataset.existingUrl||"",contact_method:platform,starts_at:b.dataset.startsAt||""},"");
    const err=$("#meetError"); if(err) err.textContent="";
    const step=f.querySelector("p"); if(step) step.textContent=platform==="zoom"
      ?(lang==="ar"?"Ù¡) Ø³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ Ø¥ÙÙ Zoom ÙØ£ÙØ´Ø¦ Ø§Ø¬ØªÙØ§Ø¹ÙØ§ ÙÙØ±ÙÙØ§Ø Ø«Ù Ø§ÙØ³Ø® Ø±Ø§Ø¨Ø· Ø§ÙØ¯Ø¹ÙØ© (zoom.us/j/â¦). Ù¢) Ø§ÙØµÙÙ ÙÙØ§ ÙØ§Ø­ÙØ¸Ù. Ù£) Ø£Ø±Ø³ÙÙ Ø¥ÙÙ Ø§ÙØ·Ø§ÙØ¨ Ø¹Ø¨Ø± Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ Ø£Ù ÙØ§ØªØ³Ø§Ø¨.":"1) Sign in to Zoom, start an instant meeting and copy the invite link (zoom.us/j/â¦). 2) Paste it here and save it. 3) Send it with \u201cSend to the student by email\u201d or \u201cSend to the student on WhatsApp\u201d.")
      :(lang==="ar"?"Ù¡) ÙÙØªØ­ Google Meet â Ø£ÙØ´Ø¦ Ø§ÙØ§Ø¬ØªÙØ§Ø¹ ÙØ§ÙØ³Ø® Ø±Ø§Ø¨Ø·Ù (meet.google.com/xxx-xxxx-xxx). Ù¢) Ø§ÙØµÙÙ ÙÙØ§ ÙØ§Ø­ÙØ¸Ù. Ù£) Ø£Ø±Ø³ÙÙ Ø¥ÙÙ Ø§ÙØ·Ø§ÙØ¨ Ø¹Ø¨Ø± Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ Ø£Ù ÙØ§ØªØ³Ø§Ø¨.":"1) Google Meet opened â create the meeting and copy its link (meet.google.com/xxx-xxxx-xxx). 2) Paste it here and save it. 3) Send it with \u201cSend to the student by email\u201d or \u201cSend to the student on WhatsApp\u201d.");
  });
  const rf=$("#ratingForm");
  if(rf){ const ar=lang==="ar";
    rf.querySelectorAll("[data-star]").forEach(b=>b.onclick=()=>{
      const n=Number(b.dataset.star); rf.rating.value=n;
      rf.querySelectorAll("[data-star]").forEach(x=>x.textContent=Number(x.dataset.star)<=n?"â":"â");
      const sv=$("#starVal"); if(sv) sv.textContent=n+" / 5"; });
    rf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(rf);
      const rating=Number(f.get("rating")||0), lessonId=f.get("lesson_id")||null;
      const lesson=(d.lessons||[]).find(l=>l.id===lessonId);
      if(!(rating>=1&&rating<=5)){ $("#ratingNote2").textContent=ar?"Ø§Ø®ØªØ± Ø¹Ø¯Ø¯ Ø§ÙÙØ¬ÙÙ Ø£ÙÙÙØ§ (ÙÙ 1 Ø¥ÙÙ 5).":"Choose the stars first (1 to 5)."; return; }
      if(!lesson){ $("#ratingNote2").textContent=ar?"Ø§Ø®ØªØ± Ø§ÙØ­ØµØ© Ø£ÙÙÙØ§.":"Choose the class first."; return; }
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
      s.non_subscription_reason=reason; $("#noSubNote").textContent="Thank you, your message reached the administration. / ÙØµÙØª Ø±Ø³Ø§ÙØªÙ ÙÙØ¥Ø¯Ø§Ø±Ø©Ø Ø´ÙØ±ÙØ§ ÙÙ.";
    }catch(err){ $("#noSubNote").textContent=err.message; } };
  const mf=$("#meetForm");
  if(mf&&mf.meet_url) mf.meet_url.addEventListener("input",()=>{
    const wrap=$("#meetSendWrap"); if(!wrap) return;
    const platform=methodOf(mf.contact_method.value)||lessonMethod(s,null);
    const pasted=normalizeMeetUrl(mf.meet_url.value);
    if(validMethodUrl(pasted,platform))
      wrap.innerHTML=`<span class="muted">${lang==="ar"?"Ø§Ø¶ØºØ· Â«Ø­ÙØ¸ Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ©Â» Ø«Ù Ø£Ø±Ø³Ù:":"Tap \u201cSave the class link\u201d, then send:"}</span> ${sendLinkBtnsHtml(s,{meet_url:pasted,contact_method:platform,starts_at:linkLesson?linkLesson.starts_at:""},"")}`;
  });
  if(mf) mf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(mf);
    const url=normalizeMeetUrl(f.get("meet_url"));
    const platform=methodOf(f.get("contact_method"))||lessonMethod(s,null);
    if(!validMethodUrl(url,platform)){ const other=urlMethod(url);
      $("#meetError").textContent=other&&other!==platform
        ?(lang==="ar"?`ÙØ°Ø§ Ø±Ø§Ø¨Ø· ${methodName(other)}Ø ÙØ§ÙØ·Ø§ÙØ¨ Ø§Ø®ØªØ§Ø± ${methodName(platform)} â Ø§ÙØµÙ Ø±Ø§Ø¨Ø· ${methodName(platform)}.`:`That is a ${methodName(other)} link, but the student chose ${methodName(platform)} â paste a ${methodName(platform)} link.`)
        :(lang==="ar"?`Ø§ÙØµÙ Ø±Ø§Ø¨Ø· ${methodName(platform)} ØµØ­ÙØ­ â ÙÙØ°Ù Ø§ÙÙØ³ÙÙØ© Ø§ÙØªÙ Ø§Ø®ØªØ§Ø±ÙØ§ Ø§ÙØ·Ø§ÙØ¨.`:`Paste a valid ${methodName(platform)} link â that is the method the student chose.`);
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
        if(wrap) wrap.innerHTML=`<span class="muted">${t().linkSaved} ${lang==="ar"?"ÙØªÙØ¹ÙÙ Ø²Ø± Ø§ÙØ¯Ø®ÙÙ Ø¹ÙØ¯ Ø§ÙØ·Ø§ÙØ¨ â":"The student's join button is now on â"}</span> ${sendLinkBtnsHtml(s,lesson||{meet_url:url,contact_method:platform},"")}`; }
    }catch(err){ $("#meetError").textContent=err.message; } };
  /* v98: pause/end/resume share one guarded handler â every copy of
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
    if(!(mins>=1&&mins<=240)){ inp.focus(); alert(lang==="ar"?"Ø§ÙØªØ¨ Ø¯ÙØ§Ø¦Ù Ø§ÙØ­ØµØ© (ÙÙ 1 Ø¥ÙÙ 240)":"Enter the lesson minutes (1 to 240)"); return; }
    b.disabled=true;
    try{ await updateLesson(id,{taught_minutes:mins});
      alert(lang==="ar"?`ØªÙ Ø§ÙØ¥Ø±Ø³Ø§Ù ÙÙØ¥Ø¯Ø§Ø±Ø©: ${mins} Ø¯ÙÙÙØ©`:`Sent to administration: ${mins} minutes`);
      pendingReportLessonId=id; currentTab="reports"; renderStudentDetail(s,nameOf);
    }catch(err){ b.disabled=false; alert((lang==="ar"?"ÙÙ ÙØªÙ Ø§ÙØ¥Ø±Ø³Ø§Ù: ":"Not sent: ")+(err.message||err)); } });
  box.querySelectorAll("[data-begin-lesson]").forEach(b=>b.onclick=async()=>{ const id=b.dataset.beginLesson; b.disabled=true;
    try{ if(id) await updateLesson(id,startPatch());
      else await addRow("lessons",{student_id:s.id,teacher_id:me.id,title:t().lessonDefault,starts_at:new Date().toISOString(),duration_minutes:lessonLen(),contact_method:methodOf(s.contact_method)||null,...startPatch()});
      renderStudentDetail(s,nameOf); }
    catch(err){ b.disabled=false; alert((lang==="ar"?"ØªØ¹Ø°ÙØ± Ø¨Ø¯Ø¡ Ø§ÙØ­ØµØ©: ":"Could not start the lesson: ")+(err.message||err)); } });
  box.querySelectorAll("[data-end-lesson]").forEach(b=>b.onclick=async()=>{ const id=b.dataset.endLesson, old=b.textContent;
    setLessonBtns("data-end-lesson",id,true,lang==="ar"?"Ø¬Ø§Ø±Ù Ø¥ÙÙØ§Ø¡ Ø§ÙØ­ØµØ©â¦":"Ending lessonâ¦");
    try{ await updateLesson(id,endPatch(lessonById(id)));
      if(s.status==="trial"){ try{ if(DEMO){ const d=demoDb(); const st=d.students.find(x=>x.id===s.id); if(st){st.status="trial_done";st.trial_attended_at=new Date().toISOString();} demoSave(d); }
        else { const {error}=await sb.rpc("mark_trial_attended",{sid:s.id}); if(error) throw error; } s.status="trial_done"; }catch(err){ alert("Ø§ÙØªÙØª Ø§ÙØ­ØµØ© ÙÙÙ ØªØ¹Ø°ÙØ± ÙÙÙ Ø§ÙØ·Ø§ÙØ¨ ÙÙ Ø§ÙØªØ¬Ø±ÙØ¨Ù: "+err.message); } }
      renderStudentDetail(s,nameOf);
      if(me.role==="teacher") setTimeout(()=>$("#studentDetail")?.scrollIntoView({behavior:"smooth"}),300);
    }catch(err){ setLessonBtns("data-end-lesson",id,false,old);
      alert((lang==="ar"?"ØªØ¹Ø°ÙØ± Ø¥ÙÙØ§Ø¡ Ø§ÙØ­ØµØ©: ":"Could not end the lesson: ")+(err.message||err)); } });
  box.querySelectorAll("[data-break-lesson]").forEach(b=>b.onclick=async()=>{ const id=b.dataset.breakLesson, old=b.textContent;
    setLessonBtns("data-break-lesson",id,true,lang==="ar"?"Ø¬Ø§Ø±Ù Ø§ÙØ¥ÙÙØ§Ùâ¦":"Pausingâ¦");
    try{ if(window.__lessonWindow&&!window.__lessonWindow.closed) window.__lessonWindow.close(); }catch(_){}
    try{ await updateLesson(id,pausePatch()); renderStudentDetail(s,nameOf); }
    catch(err){ setLessonBtns("data-break-lesson",id,false,old);
      alert((lang==="ar"?"ØªØ¹Ø°ÙØ± Ø¥ÙÙØ§Ù Ø§ÙØ­ØµØ© ÙØ¤ÙØªÙØ§: ":"Could not pause the lesson: ")+(err.message||err)); } });
  box.querySelectorAll("[data-resume-lesson]").forEach(b=>b.onclick=async()=>{ const id=b.dataset.resumeLesson, old=b.textContent;
    setLessonBtns("data-resume-lesson",id,true,lang==="ar"?"Ø¬Ø§Ø±Ù Ø§ÙØ§Ø³ØªØ¦ÙØ§Ùâ¦":"Resumingâ¦");
    if(b.dataset.url) window.__lessonWindow=window.open(b.dataset.url,"_blank","noopener");
    try{ await updateLesson(id,resumePatch(lessonById(id))); renderStudentDetail(s,nameOf); }
    catch(err){ setLessonBtns("data-resume-lesson",id,false,old);
      alert((lang==="ar"?"ØªØ¹Ø°ÙØ± Ø§Ø³ØªØ¦ÙØ§Ù Ø§ÙØ­ØµØ©: ":"Could not resume the lesson: ")+(err.message||err)); } });
  box.querySelectorAll("[data-cancel-lesson]").forEach(b=>b.onclick=async()=>{ await updateLesson(b.dataset.cancelLesson,{status:"cancelled"}); renderStudentDetail(s,nameOf); });
  box.querySelectorAll("[data-delete-lesson]").forEach(b=>b.onclick=async e=>{ e.preventDefault();
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=lang==="ar"?"â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙÙØ­Ø°Ù Ø§ÙÙÙØ§Ø¦Ù":"â  Click again to delete";
      setTimeout(()=>{delete b.dataset.armed;},5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=lang==="ar"?"Ø¬Ø§Ø±Ù Ø§ÙØ­Ø°Ùâ¦":"Deletingâ¦";
    try{
      if(DEMO){ const dd=demoDb(); dd.lessons=(dd.lessons||[]).filter(x=>x.id!==b.dataset.deleteLesson); demoSave(dd); }
      else{ const {data:del,error}=await sb.from("lessons").delete().eq("id",b.dataset.deleteLesson).eq("student_id",s.id).select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(lang==="ar"?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: ÙØ§ ØµÙØ§Ø­ÙØ© Ø£Ù Ø§ÙØ­ØµØ© ØºÙØ± ÙÙØ¬ÙØ¯Ø©":"Not deleted: no permission or lesson not found"); }
      if(me.role==="teacher") renderPortal(); else renderStudentDetail(s,nameOf);
    }catch(err){ b.disabled=false; b.textContent="ð "+t().deleteBtn; alert(err.message||err); } });
  box.querySelectorAll("[data-ics]").forEach(b=>b.onclick=()=>{
    const l=(d.lessons||[]).find(x=>x.id===b.dataset.ics); if(!l) return;
    const dt=iso=>new Date(iso).toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
    const end=new Date(new Date(l.starts_at).getTime()+(l.duration_minutes||45)*60000).toISOString();
    const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Rattil Quran Academy//EN","BEGIN:VEVENT",`UID:${l.id}@turjuman-academy`,`DTSTAMP:${dt(new Date().toISOString())}`,`DTSTART:${dt(l.starts_at)}`,`DTEND:${dt(end)}`,`SUMMARY:${l.title||t().lessonDefault} â Rattil Quran Academy`,"BEGIN:VALARM","TRIGGER:-PT15M","ACTION:DISPLAY",`DESCRIPTION:${t().reminderSoon}`,"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
    const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([brandText(ics)],{type:"text/calendar"})); a.download="rattil-lesson.ics"; a.click(); });
  const sf=$("#scheduleForm");
  if(sf) sf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(sf);
    try{ await addRow("lessons",{student_id:s.id,teacher_id:s.teacher_id||me.id,title:f.get("title")||t().lessonDefault,
      starts_at:new Date(f.get("starts_at")).toISOString(),duration_minutes:Number(f.get("duration_minutes"))||45,meet_url:null,contact_method:methodOf(s.contact_method)||null,status:"scheduled"});
      renderStudentDetail(s,nameOf); }catch(err){ alert(err.message); } };
  const rpf=$("#reportForm");
  if(rpf){ const lsel=$("#reportLessonSel"), rdate=$("#reportDate");
    if(lsel&&rdate) lsel.onchange=()=>{ const o=lsel.selectedOptions[0]; if(o&&o.dataset.date) rdate.value=o.dataset.date; };
    rpf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(rpf);
      try{ await addRow("lesson_reports",{student_id:s.id,teacher_id:me.id,teacher_name:me.full_name||null,
        lesson_id:f.get("lesson_id")||null,lesson_date:f.get("lesson_date"),
        taught:String(f.get("taught")||"").trim(),notes:String(f.get("notes")||"").trim()||null,
        homework_next:String(f.get("homework_next")||"").trim()||null});
        pendingReportLessonId=null; renderStudentDetail(s,nameOf);
      }catch(err){ const el=$("#reportError"); if(el) el.textContent=err.message||err; } }; }
  box.querySelectorAll("[data-delete-report]").forEach(b=>b.onclick=async e=>{ e.preventDefault();
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=lang==="ar"?"â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙÙØ­Ø°Ù Ø§ÙÙÙØ§Ø¦Ù":"â  Click again to delete";
      setTimeout(()=>{ if(b.dataset.armed){ delete b.dataset.armed; b.textContent="ð "+t().deleteBtn; } },5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=lang==="ar"?"Ø¬Ø§Ø±Ù Ø§ÙØ­Ø°Ùâ¦":"Deletingâ¦";
    try{
      if(DEMO){ const dd=demoDb(); dd.reports=(dd.reports||[]).filter(x=>!(x.id===b.dataset.deleteReport&&x.teacher_id===me.id)); demoSave(dd); }
      else{ const {data:del,error}=await sb.from("lesson_reports").delete().eq("id",b.dataset.deleteReport).eq("teacher_id",me.id).select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(lang==="ar"?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: Ø§ÙØªÙØ±ÙØ± ÙÙØ³ ÙÙ Ø£Ù ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: not your report or not found"); }
      renderStudentDetail(s,nameOf);
    }catch(err){ b.disabled=false; b.textContent="ð "+t().deleteBtn; alert(err.message||err); } });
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
      canEdit,localKey:"student-"+s.id,save:canEdit?(st=>saveBoard(s.id,st)):null});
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
      if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=lang==="ar"?"â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙÙØ­Ø°Ù Ø§ÙÙÙØ§Ø¦Ù":"â  Click again to delete";
        setTimeout(()=>{delete b.dataset.armed;},5000); return; }
      delete b.dataset.armed; b.disabled=true;
      const m=(d.materials||[]).find(x=>x.id===b.dataset.deleteMaterial); if(!m) return;
      try{
        if(DEMO){ const dd=demoDb(); dd.materials=(dd.materials||[]).filter(x=>x.id!==m.id); demoSave(dd); }
        else{ if(m.file_path){ const {error:rmErr}=await sb.storage.from("materials").remove([m.file_path]); if(rmErr) throw rmErr; }
          const {data:del,error}=await sb.from("lesson_materials").delete().eq("id",m.id).eq("student_id",s.id).select();
          if(error) throw error;
          if(!del||!del.length) throw new Error(lang==="ar"?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù":"Not deleted"); }
        renderStudentDetail(s,nameOf);
      }catch(err){ b.disabled=false; b.textContent="ð "+t().deleteBtn; alert(err.message||err); } });
  }
  if(currentTab==="teacherLibrary"){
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
      await addRow("homework",{student_id:s.id,title:l[0],details:l[3],status:"pending"}); b.textContent=t().added; b.disabled=true; });
    box.querySelectorAll("[data-ready-curriculum]").forEach(b=>b.onclick=async()=>{
      const l=READY_LESSONS[Number(b.dataset.readyCurriculum)];
      await addRow("curriculum_items",{student_id:s.id,title:l[0],status:"pending",sort:d.curriculum.length}); b.textContent=t().added; b.disabled=true; });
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
    const avg=rs.length?(rs.reduce((a,r)=>a+Number(r.rating||0),0)/rs.length).toFixed(1):"â";
    const stars=rs.length?"â".repeat(Math.round(avg))+"â".repeat(5-Math.round(avg)):"";
    return `<div class="card"><h3>${esc(tc.full_name)}</h3>
      <p>${t().studentsWith} (${mine.length}): ${mine.map(x=>esc(x.full_name)).join("Ø ")||"â"}</p>
      <p>${t().lessonsDone}: ${ended} Â· ${t().lessonsCancelled}: ${cancelled} Â· ÙØ¬Ø¯ÙÙØ©: ${ls.filter(l=>l.status==="scheduled").length}</p>
      ${ls.filter(l=>l.status==="scheduled"||isLiveNow(l)).sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at)).slice(0,5).map(l=>`<p>${l.status==="live"?"ð´ Ø¬Ø§Ø±ÙØ© Ø§ÙØ¢Ù":l.status==="break"?"â Ø§Ø³ØªØ±Ø§Ø­Ø©":"ð ÙØ¬Ø¯ÙÙØ©"} Â· ${esc(students.find(x=>x.id===l.student_id)?.full_name||"")} Â· ${esc(fmtDT(l.starts_at))}${urlMethod(l.meet_url)?` Â· <a href="${esc(l.meet_url)}" target="_blank" rel="noopener">Ø±Ø§Ø¨Ø· ${methodName(urlMethod(l.meet_url))}</a>`:` Â· ${waitingLinkHtml(students.find(x=>x.id===l.student_id),l)}`}${l.status==="live"?` <button type="button" class="btn small" data-break-lesson-admin="${l.id}">â Ø§Ø³ØªØ±Ø§Ø­Ø©</button>`:""}${l.status==="break"?` <button type="button" class="btn small gold" data-resume-lesson-admin="${l.id}" data-paused-at="${esc(l.paused_at||"")}" data-paused="${Number(l.paused_seconds||0)}">â¶ Ø§Ø³ØªØ¦ÙØ§Ù</button>`:""}</p>`).join("")}
      <p>${t().commitment}: ${commit}%</p>${bar(commit)}
      <p>${t().hwRate}: ${hwPct}%</p>${bar(hwPct)}
    </div>`; }).join("");
  const unassigned=students.filter(x=>!x.teacher_id);
  return `<h3 style="margin-top:26px">${t().followUp}</h3>
    ${teachers.length?`<div class="grid3">${cards}</div>`:`<p class="muted">${t().noData}</p>`}
    ${unassigned.length?`<p class="muted">${t().noTeacher}: ${unassigned.map(x=>esc(x.full_name)).join("Ø ")}</p>`:""}`;
}


function teacherAppMeta(a){
  /* New 6-field applications pack certificates/age/qualification into
     the existing about column â no new DB columns needed. */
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
  return lang==="ar"?`${dec} Ø³Ø§Ø¹Ø© (${hh} Ø³ ${mm} Ø¯)`:`${dec} h (${hh}h ${mm}m)`;
}
function hourlyRateOf(teacherId,paySettings){
  const row=(paySettings||[]).find(x=>x.teacher_id===teacherId&&x.pay_type==="hourly");
  if(row&&Number(row.pay_value)>=0&&row.pay_value!==null&&row.pay_value!=="") return Number(row.pay_value);
  const local=hourlyRatesLocal()[teacherId];
  return local===undefined||local===null||local===""?null:Number(local);
}
/* teacher pay: hours gather from finished lessons until Â«ØªÙ Ø§ÙÙØ¨Ø¶Â»; the admin types the rate and may correct the hours */
function payRow(u,lessons,students,paySettings,payouts){
  const unpaid=teacherEndedLessons(u.id,lessons||[],students).filter(l=>!l.payout_id&&lessonMinutes(l));
  const set=(paySettings||[]).find(x=>x.teacher_id===u.id), rate=hourlyRateOf(u.id,paySettings);
  const auto=unpaid.reduce((n,l)=>n+lessonMinutes(l),0), adjust=Number(set&&set.adjust_minutes)||0;
  return {id:u.id,name:u.full_name,ids:unpaid.map(l=>l.id),auto,adjust,rate:rate>0?rate:null,paid:(payouts||[]).filter(x=>x.teacher_id===u.id).sort((a,b)=>String(b.paid_at).localeCompare(String(a.paid_at)))}; }
const dueMinutes=r=>Math.max(0,r.auto+r.adjust);
const hoursText=min=>String(Math.round(min/60*100)/100);
const money=(min,rate)=>rate?"$"+(Math.round(min/60*rate*100)/100):"â";
function teacherPayHtml(rows,editable){
  const ar=lang==="ar";
  if(!rows.length) return `<p class="muted">${ar?"ÙØ§ ÙØ¹ÙÙÙÙ Ø¨Ø¹Ø¯":"No teachers yet"}</p>`;
  return rows.map(r=>{ const min=dueMinutes(r);
    const box=(label,value,attr,step)=>`<label><span>${label}</span>${editable?`<input type="number" min="0" step="${step}" inputmode="decimal" dir="ltr" ${attr}="${esc(r.id)}" value="${value}">`:`<strong>${value===""?"â":value}</strong>`}</label>`;
    return `<div class="card pay-card" data-pay="${esc(r.id)}">${editable?`<h4>${esc(r.name)}</h4>`:""}
    <div class="pay-two">${box(ar?"Ø³Ø¹Ø± Ø§ÙØ³Ø§Ø¹Ø© ($)":"Hourly rate ($)",r.rate===null?"":r.rate,"data-pay-rate","0.5")}${box(ar?"Ø¹Ø¯Ø¯ Ø§ÙØ³Ø§Ø¹Ø§Øª":"Hours",hoursText(min),"data-pay-hours","0.25")}</div>
    <p class="pay-due"><span>${ar?"Ø§ÙØ¥Ø¬ÙØ§ÙÙ Ø§ÙÙØ³ØªØ­Ù":"Total due"}</span><b data-pay-total>${money(min,r.rate)}</b></p>
    ${editable?`<button type="button" class="btn gold" data-pay-done="${esc(r.id)}" ${min&&r.rate?"":"disabled"}>${ar?"ØªÙ Ø§ÙÙØ¨Ø¶":"Paid"}</button><p class="muted" data-pay-note role="status"></p>`:""}
    ${r.paid.length?`<details><summary>${ar?"Ø§ÙÙØ¯ÙÙØ¹Ø§Øª Ø§ÙØ³Ø§Ø¨ÙØ©":"Past payments"} (${r.paid.length})</summary>${r.paid.map(x=>`<p><bdi>${esc(fmtDT(x.paid_at))}</bdi> Â· <bdi>${hoursText(x.minutes)} ${ar?"Ø³Ø§Ø¹Ø©":"h"}</bdi> Â· <bdi>$${Number(x.amount)}</bdi></p>`).join("")}</details>`:""}
    </div>`; }).join("");
}
function wireTeacherPay(rows){
  const ar=lang==="ar";
  document.querySelectorAll("[data-pay]").forEach(card=>{ const r=rows.find(x=>x.id===card.dataset.pay); if(!r) return;
    const rate=card.querySelector("[data-pay-rate]"), hours=card.querySelector("[data-pay-hours]"), done=card.querySelector("[data-pay-done]"), note=card.querySelector("[data-pay-note]"); if(!done) return;
    const show=()=>{ card.querySelector("[data-pay-total]").textContent=money(dueMinutes(r),r.rate); done.disabled=!(dueMinutes(r)&&r.rate); delete done.dataset.armed; done.textContent=ar?"ØªÙ Ø§ÙÙØ¨Ø¶":"Paid"; };
    let queue=Promise.resolve();
    const save=()=>{ queue=queue.then(async()=>{ const row={teacher_id:r.id,pay_type:"hourly",pay_value:r.rate||0,adjust_minutes:r.adjust,updated_at:new Date().toISOString()};
      try{ if(DEMO){ const d=demoDb(); d.paySettings=(d.paySettings||[]).filter(x=>x.teacher_id!==r.id); d.paySettings.push(row); demoSave(d); }
        else { const {error}=await sb.from("teacher_pay_settings").upsert(row,{onConflict:"teacher_id"}); if(error) throw error; }
        note.textContent=ar?"ØªÙ Ø§ÙØ­ÙØ¸ â":"Saved â"; }
      catch(e){ note.textContent=(ar?"ÙÙ ÙØªÙ Ø§ÙØ­ÙØ¸: ":"Not saved: ")+e.message; } }); };
    rate.oninput=()=>{ const v=Number(rate.value); r.rate=v>0?v:null; show(); };
    hours.oninput=()=>{ const v=Number(hours.value); if(hours.value!==""&&v>=0){ r.adjust=Math.round(v*60)-r.auto; show(); } };
    rate.onchange=save; hours.onchange=save;
    done.onclick=async()=>{ const min=dueMinutes(r); if(!min||!r.rate) return;
      if(!done.dataset.armed){ done.dataset.armed="1"; done.textContent=(ar?"ØªØ£ÙÙØ¯: ":"Confirm: ")+money(min,r.rate); return; }
      done.disabled=true;
      try{ await queue;
        if(DEMO){ const d=demoDb(); const id="p"+Date.now(); d.payouts=d.payouts||[]; d.payouts.push({id,teacher_id:r.id,minutes:min,rate:r.rate,amount:Math.round(min/60*r.rate*100)/100,paid_at:new Date().toISOString()});
          (d.lessons||[]).forEach(l=>{ if(r.ids.includes(l.id)) l.payout_id=id; }); (d.paySettings||[]).forEach(x=>{ if(x.teacher_id===r.id) x.adjust_minutes=0; }); demoSave(d); }
        else { const {error}=await sb.rpc("pay_teacher",{p_teacher:r.id,p_lessons:r.ids,p_minutes:min,p_rate:r.rate}); if(error) throw error; }
        const y=scrollY; await renderPortal(); scrollTo(0,y); }
      catch(e){ done.disabled=false; note.textContent=(ar?"ÙÙ ÙØªÙ Ø§ÙØªØ³Ø¬ÙÙ: ":"Not recorded: ")+e.message; } };
  });
}

/* v86 (Abu Aisha, 2026-12-28): Â«Ø­Ø· ÙÙ Ø²Ø± Ø·ÙØ§Ø¨ Ø§ÙÙØ¹ÙÙÙÙ Ø¨Ø¯Ù Ø²Ø±
   Ø·ÙØ¨Ø§Øª Ø§ÙÙØ¹ÙÙÙÙØ Ø¹Ø´Ø§Ù Ø§Ø¹Ø±Ù ÙÙ ÙØ¹ÙÙ ÙØ¹Ø§Ù ÙÙ Ø·Ø§ÙØ¨Ø ÙØ¸ÙØ± ÙÙ Ø¬Ø¯ÙÙ
   ØªÙÙØ§Ø¦Ù Ø§ÙØ§Ù ÙÙ ÙØ¹ÙÙÂ». Designed table, one row per teacher with the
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
    ?`<p class="muted">${ar?"Ø·ÙØ§Ø¨ Ø¨ÙØ§ ÙØ¹ÙÙ":"Students with no teacher"} (${unassigned.length}): ${unassigned.map(esc).join(ar?"Ø ":", ")}</p>`:"";
  if(!teachers.length) return `<p class="muted">${ar?"ÙØ§ ÙØ¹ÙÙÙÙ Ø¨Ø¹Ø¯":"No teachers yet"}</p>`+unassignedNote;
  const head=ar?["Ø§Ø³Ù Ø§ÙÙØ¹ÙÙ","Ø¹Ø¯Ø¯ Ø§ÙØ·ÙØ§Ø¨","Ø£Ø³ÙØ§Ø¡ Ø§ÙØ·ÙØ§Ø¨"]:["Teacher name","Number of students","Student names"];
  const row=(name,names,strong)=>`<tr><td>${strong?`<strong>${esc(name)}</strong>`:esc(name)}</td>
    <td><strong>${names.length}</strong></td>
    <td>${names.length?names.map(esc).join(ar?"Ø ":", "):`<span class="muted">${ar?"ÙØ§ Ø·ÙØ§Ø¨ Ø¨Ø¹Ø¯":"No students yet"}</span>`}</td></tr>`;
  return `<div class="teacher-data-wrap finance-wrap"><table class="teacher-data-table finance-table ts-table">
  <colgroup><col class="ts-col-name"><col class="ts-col-count"><col class="ts-col-names"></colgroup>
  <thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>
  ${teachers.map(u=>row(u.full_name||"",namesOf((students||[]).filter(x=>x.teacher_id===u.id)),true)).join("")}
  ${unassigned.length?row(ar?"Ø·ÙØ§Ø¨ Ø¨ÙØ§ ÙØ¹ÙÙ":"Students with no teacher",unassigned,false):""}
  </tbody></table></div>
  <p class="muted">${ar?"Ø¹Ø¯Ø¯ Ø§ÙØ·ÙØ§Ø¨ ÙØ£Ø³ÙØ§Ø¤ÙÙ ÙØªØ­Ø³Ø¨Ø§Ù ØªÙÙØ§Ø¦ÙÙØ§ ÙÙ Ø¥Ø³ÙØ§Ø¯ Ø§ÙØ·ÙØ§Ø¨ Ø§ÙØ­Ø§ÙÙ ÙÙÙ ÙØ¹ÙÙ.":"Student counts and names are counted automatically from each teacher's current assigned students."}</p>`;
}
/* v96: admin-only Â«ØªÙÙÙÙØ§Øª Ø§ÙØ·ÙØ§Ø¨ ÙÙÙØ¹ÙÙÙÙÂ» â every student rating
   with student name, teacher name, stars, the student's own notes and
   date, newest first, plus a per-teacher average. No delete button:
   ratings stay unless Abu Aisha asks later (RLS also blocks delete). */
function ratingsHtml(users,students,an){
  const ar=lang==="ar";
  const rows=[...(an.allRatings||[])].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  const studentName=id=>students.find(x=>x.id===id)?.full_name||"â";
  const teacherName=id=>users.find(u=>u.id===id)?.full_name||"â";
  const lessonOf=id=>(an.allLessons||[]).find(l=>l.id===id)||null;
  const stars=n=>{const v=Math.max(0,Math.min(5,Number(n)||0));return "â".repeat(v)+"â".repeat(5-v);};
  const teachers=users.filter(u=>u.role==="teacher");
  const avgRows=teachers.map(tc=>{const rs=rows.filter(r=>r.teacher_id===tc.id);
    const avg=rs.length?(rs.reduce((a,r)=>a+Number(r.rating||0),0)/rs.length):null;
    return {name:tc.full_name,count:rs.length,avg};}).sort((a,b)=>(b.avg||0)-(a.avg||0));
  return `<h3 style="margin-top:26px">â­ ${ar?"ØªÙÙÙÙØ§Øª Ø§ÙØ·ÙØ§Ø¨ ÙÙÙØ¹ÙÙÙÙ":"Student ratings for teachers"} (${rows.length})</h3>
  ${an.ratingsError?`<p class="error">${ar?"ØªØ¹Ø°ÙØ± ØªØ­ÙÙÙ Ø§ÙØªÙÙÙÙØ§Øª (ÙÙØ²Ù ØªØ´ØºÙÙ SQL Ø§ÙØªÙÙÙÙØ§Øª ÙØ±Ø© ÙØ§Ø­Ø¯Ø© ÙØ¨Ù Ø§ÙÙØ´Ø±): ":"Could not load ratings (the ratings SQL must run once before publishing): "}${esc(an.ratingsError.message||an.ratingsError)}</p>`:""}
  <h4>${ar?"ÙØªÙØ³Ø· ÙÙ ÙØ¹ÙÙ":"Average per teacher"}</h4>
  ${avgRows.length?`<div class="teacher-data-wrap"><table class="teacher-data-table"><thead><tr><th>${ar?"Ø§ÙÙØ¹ÙÙ":"Teacher"}</th><th>${ar?"Ø§ÙÙØªÙØ³Ø·":"Average"}</th><th>${ar?"Ø¹Ø¯Ø¯ Ø§ÙØªÙÙÙÙØ§Øª":"Ratings"}</th></tr></thead><tbody>
    ${avgRows.map(r=>`<tr><td>${esc(r.name)}</td><td>${r.avg===null?"â":`<span style="color:#E39A2D;font-size:18px">${stars(Math.round(r.avg))}</span> ${r.avg.toFixed(1)} / 5`}</td><td>${r.count}</td></tr>`).join("")}
  </tbody></table></div>`:`<p class="muted">${t().noData}</p>`}
  <h4 style="margin-top:20px">${ar?"ÙÙ Ø§ÙØªÙÙÙÙØ§Øª â Ø§ÙØ£Ø­Ø¯Ø« Ø£ÙÙÙØ§":"All ratings â newest first"}</h4>
  ${rows.length?rows.map(r=>{const l=lessonOf(r.lesson_id);return `<div class="card" style="margin-bottom:10px">
    <p style="margin:0"><strong>${esc(studentName(r.student_id))}</strong> â ${ar?"Ø§ÙÙØ¹ÙÙ":"Teacher"}: <strong>${esc(teacherName(r.teacher_id))}</strong>
    <span style="color:#E39A2D;font-size:20px">${stars(r.rating)}</span> <strong>${Number(r.rating)||0} / 5</strong></p>
    ${r.note?`<p style="margin:6px 0;white-space:pre-line">ð ${esc(r.note)}</p>`:`<p class="muted" style="margin:6px 0">${ar?"Ø¨Ø¯ÙÙ ÙÙØ§Ø­Ø¸Ø§Øª":"No notes"}</p>`}
    <p class="muted" style="margin:0">${ar?"ØªØ§Ø±ÙØ® Ø§ÙØªÙÙÙÙ":"Rated"}: ${esc(localDay(r.created_at))}${l&&l.starts_at?` Â· ${ar?"Ø§ÙØ­ØµØ©":"Class"}: ${esc(fmtDT(l.starts_at))}`:""}</p>
  </div>`;}).join(""):`<p class="muted">${ar?"ÙØ§ ØªÙÙÙÙØ§Øª Ø¨Ø¹Ø¯ ÙÙ Ø§ÙØ·ÙØ§Ø¨.":"No student ratings yet."}</p>`}`;
}
const ADMIN_ICONS={"laptop": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" width=\"34\" height=\"34\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M2 19h20\"/></svg>", "create": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\" /><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\" /></svg>", "accounts": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /></svg>", "teacherstudents": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /><path d=\"M22 10v6\" /><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" /></svg>", "books": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M12 5v16\" /><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" /></svg>", "stats": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /><path d=\"M18 17V9\" /><path d=\"M13 17V5\" /><path d=\"M8 17v-3\" /></svg>", "settings": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /><circle cx=\"12\" cy=\"12\" r=\"3\" /></svg>", "trials": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /><path d=\"M20 2v4\" /><path d=\"M22 4h-4\" /><circle cx=\"4\" cy=\"20\" r=\"2\" /></svg>", "subs": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\" /><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\" /><path d=\"M6 14h2\" /></svg>", "notsub": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /><line x1=\"17\" x2=\"22\" y1=\"8\" y2=\"13\" /><line x1=\"22\" x2=\"17\" y1=\"8\" y2=\"13\" /></svg>", "follow": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 7h6v6\" /><path d=\"m22 7-8.5 8.5-5-5L2 17\" /></svg>", "ratings": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" /></svg>", "data": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" /></svg>", "tpl": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" /></svg>", "guide": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /><path d=\"M2 12h20\" /></svg>", "chev": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m15 18-6-6 6-6\" /></svg>"};
ADMIN_ICONS.pay='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2M6 6l9-3 1 3"/></svg>';
/* admin: send the teacher application form to a teacher by email */
ADMIN_ICONS.tform='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
const teacherFormUrl=email=>location.origin+location.pathname+"?teacher_email="+encodeURIComponent(email)+"#apply-teacher";
const teacherFormMsg=email=>`Ø§ÙØ³ÙØ§Ù Ø¹ÙÙÙÙ ÙØ±Ø­ÙØ© Ø§ÙÙÙ ÙØ¨Ø±ÙØ§ØªÙØ\nÙØ³Ø¹Ø¯ÙØ§ Ø·ÙØ¨ Ø§ÙØ¶ÙØ§ÙÙ Ø¥ÙÙ Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù.\n\nØ§ÙÙØ£ Ø§ÙØ¨ÙØ§ÙØ§Øª ÙØ§Ø±ÙØ¹ Ø§ÙÙØ±ÙÙØ§Øª ÙÙ Ø§ÙØ±Ø§Ø¨Ø· Ø«Ù Ø§Ø¶ØºØ· Â«Ø¥Ø±Ø³Ø§Ù Ø§ÙØ·ÙØ¨Â»:\n${teacherFormUrl(email)}\n\nâ Ø£ÙÙÙØ§: Ø§ÙØ¨ÙØ§ÙØ§Øª Ø§ÙÙØ·ÙÙØ¨Ø©\n1. Ø§ÙØ§Ø³Ù Ø§ÙÙØ§ÙÙ\n2. Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ\n3. Ø±ÙÙ Ø§ÙÙØ§ØªØ³Ø§Ø¨\n4. Ø§ÙØ´ÙØ§Ø¯Ø§Øª ÙØ§ÙØ¯ÙØ±Ø§Øª\n5. Ø§ÙØ¹ÙØ±\n6. Ø§ÙÙØ¤ÙÙ\n\nâ Ø«Ø§ÙÙÙØ§: Ø§ÙÙØ±ÙÙØ§Øª Ø§ÙÙØ·ÙÙØ¨Ø©\nâ ØµÙØ± Ø§ÙØ´ÙØ§Ø¯Ø§Øª\nâ Ø§ÙØ³ÙØ±Ø© Ø§ÙØ°Ø§ØªÙØ©\nâ ØªØ³Ø¬ÙÙ ØµÙØªÙ ÙØµÙØ± ÙÙ ØªÙØ§ÙØªÙ (Ø¯ÙÙÙØ© Ø¥ÙÙ Ø¯ÙÙÙØªÙÙ)\n\nØ¬Ø²Ø§Ù Ø§ÙÙÙ Ø®ÙØ±ÙØ§Ø\nØ¥Ø¯Ø§Ø±Ø© Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù`;
/* attachments go to the private "teacher-files" bucket (supabase/teacher_files.sql): anyone can add, only the admin can open */
async function uploadTeacherFiles(form,note){
  const ar=lang==="ar", list=[];
  form.querySelectorAll('input[type="file"]').forEach(i=>[...i.files].forEach((f,n)=>list.push([i.name,n,f])));
  if(list.some(([,,f])=>f.size>10485760)) throw new Error(ar?"Ø­Ø¬Ù Ø§ÙÙÙÙ Ø£ÙØ¨Ø± ÙÙ 10 ÙÙØ¬Ø§Ø¨Ø§ÙØª.":"A file is larger than 10 MB.");
  if(DEMO) return list.map(([k,n])=>k+"-"+(n+1));
  const dir=crypto.randomUUID(), paths=[];
  note.textContent=ar?"Ø¬Ø§Ø±Ù Ø±ÙØ¹ Ø§ÙÙØ±ÙÙØ§Øªâ¦":"Uploading filesâ¦";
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
  if(error||!data){ if(w) w.close(); alert(lang==="ar"?"Ø§ÙÙÙÙ ØºÙØ± ÙÙØ¬ÙØ¯.":"File not found."); return; }
  if(w) w.location=data.signedUrl; else location.href=data.signedUrl;
}
const teacherAbout=a=>{ const ar=lang==="ar", names={certs:ar?"Ø´ÙØ§Ø¯Ø©":"Certificate",cv:ar?"Ø§ÙØ³ÙØ±Ø© Ø§ÙØ°Ø§ØªÙØ©":"CV",audio:ar?"Ø§ÙØªÙØ§ÙØ©":"Recitation"};
  const lines=String(a.about||"").split("\n"), files=lines.filter(l=>l.startsWith("File: ")).map(l=>l.slice(6));
  return `<span class="muted" style="white-space:pre-line">${esc(lines.filter(l=>!l.startsWith("File: ")).map(l=>ar?l.replace(/^Certificates & courses:/,"Ø§ÙØ´ÙØ§Ø¯Ø§Øª ÙØ§ÙØ¯ÙØ±Ø§Øª:").replace(/^Age:/,"Ø§ÙØ¹ÙØ±:").replace(/^Qualification:/,"Ø§ÙÙØ¤ÙÙ:").replace(/^Ijazah: Yes$/,"Ø§ÙØ¥Ø¬Ø§Ø²Ø©: ÙØ¹Ù").replace(/^Ijazah: No$/,"Ø§ÙØ¥Ø¬Ø§Ø²Ø©: ÙØ§"):l).join("\n"))}</span>${files.length?`<br>${files.map(p=>{const k=(p.split("/").pop().match(/^[a-z]+/)||[""])[0];return `<button type="button" class="btn small outline" style="margin:6px 0 0 6px" data-tfile="${esc(p)}">${names[k]||esc(k)}</button>`;}).join("")}`:""}`; };
function teacherFormHtml(apps){
  const ar=lang==="ar";
  return `<div class="card hidden" data-admin-sec="tform" data-keep-en style="margin-bottom:16px"><h3>${ar?"Ø§Ø³ØªÙØ§Ø±Ø© Ø§ÙÙØ¹ÙÙ":"Teacher form"}</h3>
  <label><span>${ar?"Ø¨Ø±ÙØ¯ Ø§ÙÙØ¹ÙÙ":"Teacher's email"}</span><input id="tformEmail" type="email" dir="ltr" placeholder="name@example.com"></label>
  <div class="row" style="margin-top:12px"><button type="button" class="send-ic" data-tform="send" aria-label="${ar?"Ø¥Ø±Ø³Ø§Ù Ø¨Ø§ÙØ¨Ø±ÙØ¯":"Send by email"}">${sendIc("mail",ar?"Ø¥Ø±Ø³Ø§Ù":"Send")}</button></div>
  <p class="muted" id="tformNote">${ar?"ÙÙØªØ­ ØªØ·Ø¨ÙÙ Ø§ÙØ¨Ø±ÙØ¯ ÙØ¯ÙÙ ÙØ§ÙØ±Ø³Ø§ÙØ© Ø¬Ø§ÙØ²Ø©Ø Ø§Ø¶ØºØ· Â«Ø¥Ø±Ø³Ø§ÙÂ».":"Opens your email app with the message ready. Press send."}</p>
  <h4>${ar?"Ø§ÙØ§Ø³ØªÙØ§Ø±Ø§Øª Ø§ÙÙØ§Ø±Ø¯Ø©":"Received forms"} (${apps.length})</h4>
  ${apps.length?apps.map(a=>`<p style="border-top:1px solid var(--line);padding-top:10px"><strong>${esc(a.name)}</strong><br><span dir="ltr">${esc(a.email)}</span> Â· <span dir="ltr">${esc(a.whatsapp)}</span><br>${teacherAbout(a)}</p>`).join(""):`<p class="muted">${ar?"ÙØ§ ØªÙØ¬Ø¯ Ø§Ø³ØªÙØ§Ø±Ø§Øª Ø¨Ø¹Ø¯.":"No forms yet."}</p>`}
  </div>`;
}
async function teacherFormAction(kind){
  const inp=document.getElementById("tformEmail"), note=document.getElementById("tformNote"), ar=lang==="ar";
  const email=inp.value.trim();
  if(!email||!inp.checkValidity()){ note.textContent=ar?"Ø§ÙØªØ¨ Ø¨Ø±ÙØ¯ Ø§ÙÙØ¹ÙÙ Ø¨Ø´ÙÙ ØµØ­ÙØ­.":"Enter a valid email."; inp.focus(); return; }
  if(kind==="send"){ location.href=brandHref(`mailto:${encodeURIComponent(email).replace(/%40/g,"@")}?subject=${encodeURIComponent("Ø§Ø³ØªÙØ§Ø±Ø© Ø§ÙÙØ¹ÙÙ - Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù")}&body=${encodeURIComponent(teacherFormMsg(email))}`); return; }
  try{ await navigator.clipboard.writeText(teacherFormMsg(email)); note.textContent=ar?"ØªÙ Ø§ÙÙØ³Ø® â":"Copied â"; }
  catch(_){ note.textContent=teacherFormMsg(email); }
}
/* the link in that email opens the application with the teacher's email filled in */
(()=>{ const e=new URLSearchParams(location.search).get("teacher_email"), i=document.querySelector('#teacherForm [name="email"]'); if(e&&i) i.value=e; })();
/* accounts list: teachers first, then students, each under its own heading; the cards are unchanged */
const ACC_GROUPS=[["teacher","Ø§ÙÙØ¹ÙÙÙÙ","Teachers"],["student","Ø§ÙØ·ÙØ§Ø¨","Students"],["parent","Ø£ÙÙÙØ§Ø¡ Ø§ÙØ£ÙÙØ±","Parents"],["admin","Ø§ÙØ¥Ø¯Ø§Ø±Ø©","Administration"]];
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
function samePerson(a,b){ const first=x=>String(x.name||x.full_name||"").trim().toLowerCase().replace(/[Ø£Ø¥Ø¢]/g,"Ø§").replace(/Ø©/g,"Ù").split(/\s+/)[0]||"";
  const mail=x=>String(x.email||x.contact_email||"").trim().toLowerCase(), tel=x=>String(x.whatsapp||x.contact_phone||x.phone||"").replace(/\D/g,"").slice(-9);
  return !!first(a)&&first(a)===first(b)&&((!!mail(a)&&mail(a)===mail(b))||(tel(a).length>=7&&tel(a)===tel(b))); }
function acceptedStudent(r,students){ return students.find(s=>s.profile_id&&samePerson(r,s)); }
function acceptHtml(r,users,students,savedPw){
  const ar=lang==="ar", st=acceptedStudent(r,students);
  if(!st){
    const g=r.teacher_gender==="female"?(ar?"ÙØ¹ÙÙØ©":"a female teacher"):r.teacher_gender==="male"?(ar?"ÙØ¹ÙÙÙØ§":"a male teacher"):"";
    return `<div style="margin:10px 0"><button type="button" class="btn gold" data-accept="${esc(r.id)}">â ${ar?"ÙØ¨ÙÙ Ø§ÙØ·Ø§ÙØ¨":"Accept student"}</button>
      <div class="hidden" data-accept-box="${esc(r.id)}" style="margin-top:10px">${tutBtn("video-2-accept")}
        ${g?`<p class="muted">${ar?"Ø·ÙØ¨ Ø§ÙØ·Ø§ÙØ¨":"The student asked for"} ${g}.</p>`:""}
        <label><span>${ar?"Ø§ÙÙØ¹ÙÙ":"Teacher"}</span><select data-accept-teacher><option value="">${ar?"Ø§Ø®ØªØ± Ø§ÙÙØ¹ÙÙ":"Choose a teacher"}</option>${users.filter(u=>u.role==="teacher"&&u.active!==false).map(u=>`<option value="${esc(u.id)}">${esc(u.full_name)}</option>`).join("")}</select></label>
        <label><span>${ar?"Ø¹ÙØ± Ø§ÙØ·Ø§ÙØ¨":"Student's age"}</span><input type="number" min="3" max="99" data-accept-age></label>
        <p class="muted">${ar?"Ø³ÙÙØ¤ÙÙÙØ¯ Ø§ÙØ¯ÙØ¹Ø ÙÙÙÙØ´Ø£ Ø§ÙØ­Ø³Ø§Ø¨Ø ÙÙÙØ±Ø¨Ø· Ø§ÙØ·Ø§ÙØ¨ Ø¨Ø§ÙÙØ¹ÙÙ.":"This confirms payment, creates the account and links the teacher."}</p>
        <button type="button" class="btn gold small" data-accept-go="${esc(r.id)}">${ar?"ØªØ£ÙÙØ¯ Ø§ÙÙØ¨ÙÙ":"Confirm acceptance"}</button><p class="error" data-accept-error></p>
      </div></div>`;
  }
  const acc=users.find(u=>u.id===st.profile_id), tc=users.find(u=>u.id===st.teacher_id), pw=acc?savedPw(acc):"";
  const wa=(num,text)=>`https://wa.me/${String(num||"").replace(/[^0-9]/g,"")}?text=${encMsg(text)}`;
  const toStudent="Ø§ÙØ³ÙØ§Ù Ø¹ÙÙÙÙØ ØªÙ ÙØ¨ÙÙÙ ÙÙ Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù â\n\n"+"ð Ø¨ÙØ§ÙØ§Øª Ø¯Ø®ÙÙÙ\nâªï¸ Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù:\n"+(acc?.username||"")+"\nâªï¸ Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù:\n"+(pw||"")+(tc?.full_name?"\nâªï¸ Ø§ÙÙØ¹ÙÙ: "+tc.full_name:"")+"\nâªï¸ Ø§ÙÙÙÙØ¹: https://rattilquranacademy.pages.dev/";
  const toTeacher="Ø§ÙØ³ÙØ§Ù Ø¹ÙÙÙÙØ Ø£ÙØ³ÙØ¯ Ø¥ÙÙÙ Ø·Ø§ÙØ¨ Ø¬Ø¯ÙØ¯ â\n\n"+msgBlock("Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù",[["Ø§ÙØ·Ø§ÙØ¨",st.full_name],["Ø§ÙÙÙÙØ¹","https://rattilquranacademy.pages.dev/"]])+"\n\nØ³ÙØ®ØªØ§Ø± ÙÙØ§Ø¹ÙØ¯ÙØ ÙØªØµÙÙ ÙÙ Â«Ø§ÙÙÙØ§Ø¹ÙØ¯Â» ÙÙÙØ¨ÙÙ Ø£Ù Ø§ÙØªØ¹Ø¯ÙÙ.";
  return `<div style="margin:10px 0"><p><strong>${ar?"ØªÙ Ø§ÙÙØ¨ÙÙ":"Accepted"} Â· ${ar?"Ø§ÙÙØ¹ÙÙ":"Teacher"}: ${esc(tc?.full_name||"â")}</strong></p><div class="row">
    <a class="send-ic" aria-label="${ar?"Ø¥Ø±Ø³Ø§Ù Ø§ÙØ¨ÙØ§ÙØ§Øª ÙÙØ·Ø§ÙØ¨":"Send login to student"}" target="_blank" rel="noopener" href="${esc(wa(st.contact_phone||r.whatsapp,toStudent))}">${sendIc("wa",ar?"ÙÙØ·Ø§ÙØ¨":"Student")}</a>
    ${tc?`<a class="send-ic" aria-label="${ar?"Ø¥Ø¨ÙØ§Øº Ø§ÙÙØ¹ÙÙ":"Tell the teacher"}" target="_blank" rel="noopener" href="${esc(wa(tc.phone,toTeacher))}">${sendIc("wa",ar?"ÙÙÙØ¹ÙÙ":"Teacher")}</a>`:""}</div></div>`;
}
function wireAccept(users){
  const ar=lang==="ar";
  document.querySelectorAll("[data-accept]").forEach(b=>b.onclick=()=>document.querySelector(`[data-accept-box="${b.dataset.accept}"]`).classList.toggle("hidden"));
  document.querySelectorAll("[data-accept-go]").forEach(b=>b.onclick=async()=>{
    const r=(ADMIN_SUBS||[]).find(x=>String(x.id)===b.dataset.acceptGo), box=b.closest("[data-accept-box]"), err=box.querySelector("[data-accept-error]");
    const teacher=box.querySelector("[data-accept-teacher]").value, age=Number(box.querySelector("[data-accept-age]").value)||null;
    if(!r) return;
    if(!teacher){ err.textContent=ar?"Ø§Ø®ØªØ± Ø§ÙÙØ¹ÙÙ Ø£ÙÙÙØ§.":"Choose a teacher first."; return; }
    if(age!==null&&(age<3||age>99)){ err.textContent=ar?"Ø§ÙØ¹ÙØ± Ø¨ÙÙ 3 Ù99.":"Age must be 3 to 99."; return; }
    b.disabled=true; b.textContent=ar?"Ø¬Ø§Ø±Ù Ø§ÙÙØ¨ÙÙâ¦":"Workingâ¦";
    const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    const password=Array.from(crypto.getRandomValues(new Uint32Array(10)),n=>chars[n%chars.length]).join("");
    let username; do{ username="student"+(100+Math.floor(Math.random()*900)); }while(users.some(u=>u.username===username));
    const link={lessons_per_month:Number((String(r.plan||"").match(/(\d+)\s*(?:Ø­ØµØ©|Ø­ØµØµ|classes|lessons)/i)||[])[1])||null,status:"active",teacher_id:teacher,contact_method:r.contact_method||null,contact_email:r.email||null,contact_phone:r.whatsapp||null};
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
    }catch(e){ b.disabled=false; b.textContent=ar?"ØªØ£ÙÙØ¯ Ø§ÙÙØ¨ÙÙ":"Confirm acceptance";
      err.textContent=(created?(ar?`Ø£ÙÙØ´Ø¦ Ø§ÙØ­Ø³Ø§Ø¨ (${username} / ${password}) ÙÙÙ ÙÙØªÙÙ Ø§ÙÙØ¨ÙÙ: `:`Account created (${username} / ${password}) but not finished: `):"")+(e.message||e); }
  });
}
function adminHtml(users,students,trials,nameOf,teacherApps=[],an={}){
  trials=trials.filter(r=>!(an.subs||[]).some(x=>samePerson(x,r)));
  const finTeachers=users.filter(u=>u.role==="teacher");
  const finRows=finTeachers.map(u=>payRow(u,an.allLessons,students,an.paySettings,an.payouts));
  const statsHtml=`<div class="card hidden" data-admin-sec="stats" style="margin-bottom:16px"><h3>${lang==="ar"?"Ø§ÙØ¥Ø­ØµØ§Ø¦ÙØ§Øª":"Statistics"}</h3>
  <p>${lang==="ar"?"Ø§ÙÙØ¹ÙÙÙÙ":"Teachers"}: <strong>${finTeachers.length}</strong> Â· ${lang==="ar"?"Ø§ÙØ·ÙØ§Ø¨":"Students"}: <strong>${students.length}</strong> Â· ${lang==="ar"?"Ø·ÙØ¨Ø§Øª ØªØ¬Ø±ÙØ¨ÙØ© ØªÙØªØ¸Ø± ÙØ¹ÙÙÙØ§":"Free trial requests waiting for a teacher"}: <span class="chip" style="font-size:16px">${trials.filter(r=>!r.status||r.status==="new").length}</span> Â· ${lang==="ar"?"Ø·ÙØ§Ø¨ Ø¨ÙØ§ ÙØ¹ÙÙ":"Students with no teacher"}: <strong>${students.filter(x=>!x.teacher_id).length}</strong> Â· ${lang==="ar"?"Ø­ØµØµ ÙØ¬Ø¯ÙÙØ©":"Lessons scheduled"}: <strong>${(an.allLessons||[]).filter(l=>l.status==="scheduled").length}</strong> Â· ${lang==="ar"?"Ø­ØµØµ ÙÙØªÙÙØ©":"Lessons completed"}: <strong>${(an.allLessons||[]).filter(l=>l.status==="ended").length}</strong></p>
  </div>`
  +`<div class="card hidden" data-admin-sec="pay" style="margin-bottom:16px"><h3>${lang==="ar"?"Ø­Ø³Ø§Ø¨ Ø§ÙÙØ¹ÙÙÙÙ":"Teacher pay"}</h3>${tutBtn("video-7-pay")}
  ${teacherPayHtml(finRows,true)}
  </div>`;
  setTimeout(()=>wireTeacherPay(finRows),50);
  const opts=role=>users.filter(u=>u.role===role).map(u=>`<option value="${u.id}">${esc(u.full_name)}</option>`).join("");
  const recs=an.records||[];
  /* v85 (Abu Aisha, 2026-12-28): Â«Ø¹Ø§ÙØ² ÙÙØ§ Ø§ÙØ³Ø® Ø§ÙØ¨ÙØ§ÙØ§Øª Ø§ÙØ³Ø® Ø§ÙØ±ÙÙ
     Ø§ÙØ³Ø±Ù Ø¨Ø±Ø¯Ù ÙÙØ¸ÙØ±Â». Passwords saved at account creation in
     account_records (admin-only; fetchAll loads them only for admin)
     are shown in the admin accounts table/records and included in the
     Â«ÙØ³Ø® Ø¨ÙØ§ÙØ§ØªÂ» text. Never rendered in teacher/student portals. */
  const pwByUsername={}; recs.forEach(r=>{ const k=String(r.username||"").toLowerCase();
    if(k&&r.password&&!(k in pwByUsername)) pwByUsername[k]=r.password; });
  ADMIN_PW=pwByUsername;
  const savedPw=u=>pwByUsername[String(u.username||"").toLowerCase()]||"";
  const recordsHtml=`<div class="card hidden" id="recordsCard" style="margin-top:26px"><h3><span id="recordsCount">${t().recordsTitle} (${recs.length})</span></h3><p class="muted" id="recordsNote"></p>
    ${recs.length?recs.map(r=>`<p data-record-row><strong>${esc(r.full_name)}</strong> <span class="muted">(${esc(t().roles[r.role]||r.role)})</span><br>
      ${t().username}: <b dir="ltr">${esc(r.username)}</b> Â· ${t().password}: ${r.password?`<b dir="ltr">${esc(r.password)}</b>`:`<span class="muted">${lang==="ar"?"ØºÙØ± ÙØ­ÙÙØ¸ â Ø£ÙØ´Ø¦ Ø§ÙØ­Ø³Ø§Ø¨ ÙÙ Ø¬Ø¯ÙØ¯ Ø£Ù ØºÙÙØ±Ù":"Not saved â recreate the account or change it"}</span>`} Â· ${t().phone}: <b dir="ltr">${esc(r.phone||"â")}</b>
      <button type="button" class="btn small outline" data-copy-rec="${esc(r.full_name)}|${esc(r.username)}|${esc(r.password)}|${esc(r.phone||"")}">${t().copy}</button> <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-record="${esc(r.id||"")}" data-record-username="${esc(r.username)}" data-record-name="${esc(r.full_name)}">ð ${lang==="ar"?"Ø­Ø°Ù":"Delete"}</button></p>`).join(""):`<p class="muted">${t().noData}</p>`}
  </div>`;
  const siteUrl=location.origin+location.pathname;
  const L=(ar,en)=>lang==="ar"?ar:en;
  const main=(g,icon,label)=>`<button type="button" class="btn admin-nav-btn adm-main" data-admin-group="${g}"><span class="i">${ADMIN_ICONS[icon]}</span><span class="l">${label}</span></button>`;
  const tab=(id,label)=>`<button type="button" class="btn small outline" data-admin-nav="${id}">${label}</button>`;
  const group=(g,items)=>`<div class="row hidden" data-admin-tabs="${g}" style="flex-wrap:wrap;gap:8px;margin-top:12px">${items}</div>`;
  return `<div class="card adm" style="margin-bottom:16px"><h3 data-admin-home>${L("Ø§ÙØ¥Ø¯Ø§Ø±Ø©","Administration")}</h3><button type="button" class="btn small outline hidden" data-admin-back>${L("â Ø±Ø¬ÙØ¹","â Back")}</button>
  <div class="adm-grid" data-admin-home>${main("students","accounts",L("Ø§ÙØ·ÙØ§Ø¨","Students"))}${main("teachers","teacherstudents",L("Ø§ÙÙØ¹ÙÙÙÙ","Teachers"))}${main("accounts","laptop",L("Ø§ÙØ­Ø³Ø§Ø¨Ø§Øª","Accounts"))}${main("books","books",L("Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ©","Materials"))}</div>
  ${group("students",tab("subs",L("Ø·ÙØ§Ø¨ ÙØ´ØªØ±ÙÙÙ","Subscribed students"))+tab("trials",L("Ø·ÙØ§Ø¨ ØªØ¬Ø±ÙØ¨Ù","Trial students")))}
  ${group("teachers",tab("teacherstudents",L("Ø·ÙØ§Ø¨ Ø§ÙÙØ¹ÙÙÙÙ","Their students"))+tab("pay",L("Ø§ÙØ­Ø³Ø§Ø¨ Ø§ÙÙØ§ÙÙ","Pay"))+tab("tform",L("Ø§Ø³ØªÙØ§Ø±Ø© Ø§ÙÙØ¹ÙÙ","Teacher form")))}
  ${group("accounts",tab("accounts",L("ÙÙ Ø§ÙØ­Ø³Ø§Ø¨Ø§Øª","All accounts"))+tab("create",L("Ø¥ÙØ´Ø§Ø¡ Ø­Ø³Ø§Ø¨","New account")))}
  <details data-admin-home style="margin-top:12px"><summary>${L("Ø§ÙÙØ²ÙØ¯","More")}</summary><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px">${tab("settings",L("Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ø§ÙÙÙÙØ¹","Site settings"))}</div></details>
  </div>`+teacherFormHtml(teacherApps)+statsHtml+`<div class="row hidden" style="margin-bottom:14px"><button type="button" class="btn gold" id="dataBtn">${t().dataBtn}</button></div>
  ${recordsHtml}
  <div class="card hidden" data-admin-sec="create"><h3>${t().createAccount}</h3>
  <form id="createForm" class="form">
    <label><span>${t().role}</span><select name="role" id="roleSel"><option value="teacher">${t().teacher}</option><option value="student">${t().students}</option><option value="parent">${t().parent}</option><option value="admin">${t().roles.admin}</option><option value="coordinator">Booking coordinator / ÙÙØ³Ù Ø§ÙØ­Ø¬Ø²</option><option value="supervisor">Supervisor / ÙØ´Ø±Ù</option></select></label>
    <label><span id="createNameLabel">${t().fullName}</span><input name="full_name" required autocomplete="name"></label>
    <label id="usernameLabel"><span>${t().username}</span><input name="username" required dir="ltr" autocomplete="off" pattern="[a-zA-Z0-9_.-]+"></label>
    <label><span>${t().password}</span><span class="row"><input name="password" id="passInput" required minlength="8" autocomplete="new-password" style="flex:1"><button type="button" class="btn small outline" id="genPass">${t().genPass}</button></span></label>
    <label><span id="createEmailLabel">${lang==="ar"?"Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ (ÙØ¥Ø±Ø³Ø§Ù Ø§ÙØªØ£ÙÙØ¯Ø§Øª)":"Email (for confirmations)"}</span><input name="email" type="email" dir="ltr" placeholder="name@example.com" autocomplete="email"></label>
    <label><span id="createPhoneLabel">${t().phone}</span><span class="phone-row" dir="ltr"><select class="country-code" name="phone_country" data-country-code aria-label="Country code"></select><input name="phone" autocomplete="tel" inputmode="tel" dir="ltr" placeholder="5xxxxxxxx"></span></label>
    <label class="student-only hidden"><span>${t().age}</span><input name="age" type="number" min="3" max="99"></label>
    <label class="student-only hidden"><span>${t().country}</span><input name="country"></label>
    <label class="student-only hidden"><span>${t().course}</span><select name="course">${t().courseList.map(([c])=>`<option>${esc(c)}</option>`).join("")}</select></label>
    <label class="student-only hidden"><span>${t().teacher}</span><select name="teacher_id"><option value="">â</option>${opts("teacher")}</select></label>
    <label class="student-only hidden"><span>${t().parent}</span><select name="parent_id"><option value="">â</option>${opts("parent")}</select></label>
    <label class="student-only hidden"><span>${lang==="ar"?"ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ (Ø§Ø®ØªÙØ§Ø± Ø§ÙØ·Ø§ÙØ¨)":"Contact method (student's choice)"}</span><select name="contact_method"><option value="meet">Google Meet</option><option value="zoom">Zoom</option></select></label>
    <label class="student-only hidden"><span>Ø­Ø§ÙØ© Ø§ÙØ·Ø§ÙØ¨</span><select name="status"><option value="trial">Ø·Ø§ÙØ¨ ØªØ¬Ø±ÙØ¨Ù (ÙÙØ­Ø§Ù ÙÙÙØ¹ÙÙ)</option><option value="active">Ø·Ø§ÙØ¨ Ø£Ø³Ø§Ø³Ù</option></select></label>
    <div class="wide row"><button class="btn gold">${t().createAccount}</button><span class="error" id="createError"></span></div>
    <div class="wide hidden" id="loginCard"></div>
  </form></div>
  <div class="card hidden" data-admin-sec="settings" style="margin-top:26px"><h3>${t().siteSettings}</h3>
  <form id="settingsForm" class="form">
    <label><span>${t().setWhatsapp}</span><input name="whatsapp" dir="ltr" value="${esc(SITE_SETTINGS.whatsapp||CFG.WHATSAPP||"")}"></label>
    <label><span>${t().setEmail}</span><input name="email" type="email" dir="ltr" value="${esc(SITE_SETTINGS.email||CFG.EMAIL||"")}"></label>
    <label><span>${t().setBrandEn}</span><input name="brand_en" dir="ltr" value="${esc(SITE_SETTINGS.brand_en||"Rattil Quran Academy")}"></label>
    <label><span>${t().setBrandAr}</span><input name="brand_ar" value="${esc(SITE_SETTINGS.brand_ar||"Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù")}"></label>
    <label class="wide"><span>${t().setAnnouncement}</span><input name="announcement" value="${esc(SITE_SETTINGS.announcement||"")}"></label>
    <label class="wide"><span>${t().setBank}</span><textarea name="bank_details" rows="5" dir="auto" style="width:100%">${esc(bankText())}</textarea></label>
    ${plansEditorHtml()}
    ${extrasEditorHtml()}
    <div class="wide row"><button class="btn gold">${t().saveSettings}</button><span class="muted" id="settingsNote"></span></div>
  </form></div>
  <div class="hidden" data-admin-sec="follow">${followUpHtml(users,students,an)}</div>
  
  <div class="hidden" data-admin-sec="accounts"><h3 style="margin-top:26px"><span id="accountsCount">${t().users} (${users.length})</span></h3>
  <p class="muted" id="accountsNote"></p>
  <div class="accounts-list">${accountsByRole(users).map((u,i,list)=>accountsHead(u,list[i-1],list)+`<div class="account-card"><div class="acc-head"><span class="acc-name">${esc(u.full_name)}</span><span class="muted">${esc(t().roles[u.role]||u.role)} Â· ${u.active?t().active:t().inactive}</span></div><div class="acc-meta">${(u.phone||(an.records||[]).find(r=>r.username===u.username)?.phone)?`<span>${t().phone}: <b dir="ltr">${esc(u.phone||(an.records||[]).find(r=>r.username===u.username).phone)}</b></span>`:""}<span>${t().username}: <b dir="ltr">${esc(u.username)}</b></span><span>${t().password}: ${u.role==="admin"?`<span class="muted">â</span>`:savedPw(u)?`<b dir="ltr" data-pw-display>${esc(savedPw(u))}</b>`:`<span class="muted" data-pw-display>${lang==="ar"?"ØºÙØ± ÙØ­ÙÙØ¸":"Not saved"}</span>`}</span></div><div class="acc-actions">${(u.role==="teacher"||u.role==="student")?`<button type="button" class="btn small gold" style="white-space:nowrap" data-copy-teacher="${esc(encodeURIComponent(JSON.stringify({role:u.role,name:u.full_name||"",username:u.username||"",password:savedPw(u),email:u.email||u.contact_email||"",phone:u.phone||u.whatsapp||""})))}">ð ${lang==="ar"?"ÙØ³Ø®":"Copy"}</button><button type="button" class="btn small outline" style="white-space:nowrap;min-height:40px" data-reset-pw-toggle="${esc(u.id)}">ð ${lang==="ar"?"ØªØºÙÙØ± Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù":"Change password"}</button>`:""}${(u.role==="admin"||(me&&u.id===me.id))?`<span class="muted" title="${lang==="ar"?"Ø­Ø³Ø§Ø¨ Ø§ÙØ¥Ø¯Ø§Ø±Ø© ÙØ­ÙÙ ÙÙ Ø§ÙØ­Ø°Ù":"Admin account is protected"}">ð</span>`:`<button type="button" class="btn small" style="background:#B3261E;color:#fff;white-space:nowrap;min-height:40px" data-delete-account="${esc(u.id)}" data-username="${esc(u.username)}" data-full-name="${esc(u.full_name||"")}" data-role="${esc(u.role||"")}" data-linked-students="${students.filter(x=>x.teacher_id===u.id||x.parent_id===u.id).length}" data-linked-lessons="${(an.allLessons||[]).filter(x=>x.teacher_id===u.id).length}">ð ${lang==="ar"?"Ø­Ø°Ù":"Delete"}</button>`}</div>${(u.role==="teacher"||u.role==="student")?`<div class="hidden" data-reset-pw-panel="${esc(u.id)}" style="margin-top:10px"><div class="row" style="flex-wrap:wrap;gap:8px"><input type="text" dir="ltr" autocomplete="off" minlength="8" data-reset-pw-input placeholder="${lang==="ar"?"Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù Ø§ÙØ¬Ø¯ÙØ¯ (8 Ø®Ø§ÙØ§Øª Ø¹ÙÙ Ø§ÙØ£ÙÙ)":"New password (at least 8 characters)"}" style="flex:1;min-width:180px;min-height:40px"><button type="button" class="btn small outline" data-reset-pw-gen>${t().genPass}</button><button type="button" class="btn small gold" data-reset-pw-save="${esc(u.id)}" data-username="${esc(u.username)}" data-full-name="${esc(u.full_name||"")}" data-role="${esc(u.role||"")}" data-phone="${esc(u.phone||u.whatsapp||"")}">${lang==="ar"?"Ø­ÙØ¸ Ø§ÙØ±ÙÙ Ø§ÙØ¬Ø¯ÙØ¯":"Save new password"}</button></div><p class="muted" data-reset-pw-note style="margin:6px 0 0"></p></div>`:""}</div>`).join("")}</div>
  </div><div class="hidden" data-admin-sec="trials"><h3 style="margin-top:26px"><span id="trialsCount">${t().newStudents} (${trials.filter(r=>!r.status||r.status==="new").length})</span></h3>
  <p class="muted" id="trialsNote"></p>
  ${trials.filter(r=>!r.status||r.status==="new").length?`<div class="grid3">${trials.filter(r=>!r.status||r.status==="new").map(r=>`<div class="card"><strong>${esc(r.name)}</strong>
    <p class="muted">${[r.age,r.country,r.course,localDay(r.created_at)].filter(Boolean).map(esc).join(" Â· ")}</p>
    ${r.email?`<p dir="ltr">${esc(r.email)}</p>`:""}${r.whatsapp?`<p dir="ltr">${esc(r.whatsapp)}</p>`:""}
    ${(()=>{const mt=trialMeta(r);const nm=v=>v==="ar"?(lang==="ar"?"Ø¹Ø±Ø¨Ù":"Arabic"):(lang==="ar"?"Ø¥ÙØ¬ÙÙØ²Ù":"English");return `<p>ð ${lang==="ar"?"ÙØºØ© Ø§ÙÙÙÙØ¹":"Site language"}: ${nm(mt.siteLang)}${mt.contactMethod?`<br>ð¹ ${lang==="ar"?"ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ Ø§ÙØªÙ Ø§Ø®ØªØ§Ø±ÙØ§ Ø§ÙØ·Ø§ÙØ¨":"Student's chosen contact method"}: <strong>${methodName(mt.contactMethod)}</strong>`:""}</p>`;})()}
    ${(()=>{const nt=trialMeta(r).notes;return nt?`<p>ð ${lang==="ar"?"ÙÙØ§Ø­Ø¸Ø§Øª":"Notes"}: ${esc(nt)}</p>`:"";})()}
    ${trialMsgHtml(r.message)}
    <div class="row">
      ${r.whatsapp?`<a class="send-ic" aria-label="${lang==="ar"?"ÙØ§ØªØ³Ø§Ø¨: ØªØ£ÙÙØ¯ Ø§ÙØ­Ø¬Ø²":"WhatsApp: booking confirmation"}" target="_blank" rel="noopener" href="https://wa.me/${String(r.whatsapp).replace(/[^0-9]/g,"")}?text=${encMsg(bookingConfirmMsg(r).text)}">${sendIc("wa",lang==="ar"?"ØªØ£ÙÙØ¯":"Confirm")}</a>`:""}
      ${(()=>{const m=String(r.message||"").match(/Parent WhatsApp:\s*(\+[0-9]+)/);return m?`<a class="btn small outline" target="_blank" rel="noopener" href="https://wa.me/${m[1].replace(/[^0-9]/g,"")}?text=${encMsg(bookingConfirmMsg(r).text)}">${lang==="ar"?"ÙØ§ØªØ³Ø§Ø¨ ÙÙÙ Ø§ÙØ£ÙØ±":"Parent WhatsApp"} ${esc(m[1])}</a>`:"";})()}
      ${r.email?`<a class="send-ic" aria-label="${lang==="ar"?"Ø§ÙØ¨Ø±ÙØ¯: ØªØ£ÙÙØ¯ Ø§ÙØ­Ø¬Ø²":"Email: booking confirmation"}" href="mailto:${esc(r.email)}?subject=${encodeURIComponent(bookingConfirmMsg(r).subject)}&body=${encMsg(bookingConfirmMsg(r).text)}">${sendIc("mail",lang==="ar"?"ØªØ£ÙÙØ¯":"Confirm")}</a>`:""}
      <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-trial="${esc(r.id)}" data-trial-name="${esc(r.name)}">ð ${lang==="ar"?"Ø­Ø°Ù":"Delete"}</button>
    </div>
    <form class="form assign-form" data-trial='${esc(JSON.stringify({id:r.id,name:r.name,age:r.age,country:r.country,course:r.course,email:r.email||"",whatsapp:r.whatsapp||"",timezone:trialMeta(r).timezone,site_language:trialMeta(r).siteLang,study_language:trialMeta(r).studyLang,message:r.message||"",contact_method:trialMeta(r).contactMethod||""}))}' style="margin-top:10px">
      <label><span>${t().chooseTeacher}</span><select name="teacher_id" required><option value="">â</option>${opts("teacher")}</select></label>
      <label><span>${t().chooseTime} ${lang==="ar"?"Ø":","} ${esc(myTag())}</span><input name="starts_at" type="datetime-local" required></label>
      <label><span>${lang==="ar"?"ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ (Ø§Ø®ØªÙØ§Ø± Ø§ÙØ·Ø§ÙØ¨)":"Contact method (student's choice)"}</span><select name="contact_method" required><option value="meet" ${trialMeta(r).contactMethod==="zoom"?"":"selected"}>Google Meet</option><option value="zoom" ${trialMeta(r).contactMethod==="zoom"?"selected":""}>Zoom</option></select></label>
      <div class="wide"><button class="btn gold small">${t().assignSend}</button></div>
      <div class="wide assign-result"></div>
    </form></div>`).join("")}</div>`:`<p class="muted">${t().noData}</p>`}
  </div><div class="hidden" data-admin-sec="subs"><h3 style="margin-top:26px"><span id="subsCount">${lang==="ar"?"Ø¨Ø§ÙØªØ¸Ø§Ø± Ø§ÙÙØ¨ÙÙ":"Waiting for acceptance"} (${(an.subs||[]).filter(r=>!acceptedStudent(r,students)).length})</span></h3>
  <p class="muted">${lang==="ar"?"ÙØ¸ÙØ± ÙÙØ§ ØªÙÙØ§Ø¦ÙÙØ§ ÙÙ Ø·Ø§ÙØ¨ ÙØ±Ø³Ù ÙÙÙØ°Ø¬ Ø§ÙØ§Ø´ØªØ±Ø§Ù. Ø§Ø¶ØºØ· Â«ÙØ¨ÙÙ Ø§ÙØ·Ø§ÙØ¨Â» Ø¨Ø¹Ø¯ ÙØµÙÙ Ø§ÙØªØ­ÙÙÙØ Ø£Ù Ø§Ø­Ø°Ù ÙÙ ÙÙ ÙØ¯ÙØ¹.":"Every student who sends the subscription form appears here. Press âAccept studentâ once the transfer arrives, or delete those who did not pay."}</p>
  <p class="muted" id="subsNote"></p>
  ${(an.subs||[]).some(r=>!acceptedStudent(r,students))?`<div class="grid3">${(an.subs||[]).filter(r=>!acceptedStudent(r,students)).map(r=>`<div class="card"><strong>${esc(r.name)}</strong>${acceptHtml(r,users,students,savedPw)}
    <p><span class="sub-state${r.paid_at?" paid":""}">${r.paid_at?(lang==="ar"?"â ØªÙ Ø§ÙØ¯ÙØ¹":"â Paid"):(lang==="ar"?"â³ ÙÙ ÙÙØ¤ÙÙÙØ¯ Ø§ÙØ¯ÙØ¹":"â³ Payment not confirmed")}</span></p>
    <p class="muted">${esc(String(r.plan||"").replace(/ \| receipt:[^ ]+/,""))} Â· ${esc(r.course||"")} Â· ${esc(r.country||"")} Â· ${esc(localDay(r.created_at))}</p>
    ${r.email?`<p dir="ltr">${esc(r.email)}</p>`:""}${r.whatsapp?`<p dir="ltr">${esc(r.whatsapp)}</p>`:""}
    <div class="row">${r.whatsapp?`<a class="send-ic" aria-label="${lang==="ar"?"ÙØ§ØªØ³Ø§Ø¨":"WhatsApp"}" target="_blank" rel="noopener" href="https://wa.me/${String(r.whatsapp).replace(/[^0-9]/g,"")}">${sendIc("wa","")}</a>`:""}${r.email?`<a class="send-ic" aria-label="${lang==="ar"?"Ø§ÙØ¨Ø±ÙØ¯":"Email"}" href="mailto:${esc(r.email)}">${sendIc("mail","")}</a>`:""}<button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-sub="${esc(r.id)}" data-sub-name="${esc(r.name)}">ð ${lang==="ar"?"Ø­Ø°Ù":"Delete"}</button><button type="button" class="btn small outline" data-sub-paid="${esc(r.id)}">${r.paid_at?(lang==="ar"?"Ø¥ÙØºØ§Ø¡ ØªØ£ÙÙØ¯ Ø§ÙØ¯ÙØ¹":"Undo payment"):(lang==="ar"?"ØªØ£ÙÙØ¯ Ø§ÙØ¯ÙØ¹":"Confirm payment")}</button>${receiptButtons(r)}</div>
  </div>`).join("")}</div>`:`<p class="muted">${t().noData}</p>`}
  </div><div class="hidden" data-admin-sec="teacherstudents"><h3 style="margin-top:26px">${lang==="ar"?"Ø·ÙØ§Ø¨ Ø§ÙÙØ¹ÙÙÙÙ":"Teachers' students"} (${finTeachers.length})</h3>
  ${teacherStudentsTableHtml(users,students)}
  </div><div class="hidden" data-admin-sec="books"><h3 style="margin-top:26px">${lang==="ar"?"ð Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ©":"ð Educational Materials"}</h3>
  <p class="muted">${lang==="ar"?"ÙØ°Ù Ø§ÙÙÙØ§Ø¯ Ø§ÙÙØ¶Ø§ÙØ© ÙØ¹ÙÙØ§Ø ÙÙÙ ÙØ§Ø¯Ø© ØªØ¶ÙÙÙØ§ ÙÙØ§ ØªØ¸ÙØ± ØªÙÙØ§Ø¦ÙÙØ§ ÙØ¬ÙÙØ¹ Ø§ÙÙØ¹ÙÙÙÙ ÙÙ Â«Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ©Â» Ø¯ÙÙ Ø£Ù Ø®Ø·ÙØ© ÙÙÙÙ.":"These are the materials actually added; anything you add here appears automatically for every teacher under âEducational Materialsâ."}</p>
  <h3 style="margin-top:20px">${lang==="ar"?"Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ© Ø§ÙÙØ¶Ø§ÙØ©":"Added educational materials"} (<span id="aBooksCount">â¦</span>)</h3>
  <div id="adminBooksList"><p class="muted">â¦</p></div>
  <div class="card" style="margin-top:26px"><h3>${lang==="ar"?"â Ø¥Ø¶Ø§ÙØ© ÙÙØ§Ø¯ ØªØ¹ÙÙÙÙØ©":"â Add Educational Materials"}</h3>
  <form id="adminBookForm" class="form">
    <label><span>${t().title}</span><input name="title" required></label>
    <label><span>${t().materialKind}</span><select name="kind" id="aBookKind"><option value="pdf">${t().matBook}</option><option value="link">${t().matLink}</option><option value="image">${t().matImage}</option><option value="video">${t().matVideoFile}</option></select></label>
    <label class="wide" id="aBookFileWrap"><span>${t().matFile}</span><input name="file" type="file" accept="application/pdf,image/*,video/*"><span class="muted">${t().materialFileHint}</span></label>
    <label class="wide hidden" id="aBookUrlWrap"><span>${lang==="ar"?"Ø±Ø§Ø¨Ø· Ø§ÙÙØ§Ø¯Ø©":"Material link"}</span><input name="url" dir="ltr" placeholder="https://â¦"></label>
    <div class="wide row"><button class="btn gold small">${lang==="ar"?"Ø¥Ø¶Ø§ÙØ© Ø§ÙÙØ§Ø¯Ø©":"Add material"}</button><span class="error" id="aBookError"></span><span class="muted" id="aBookNote"></span></div>
  </form></div></div>`;
}
function wireAdmin(users=[]){
  /* v89: admin books â lesson_materials rows with student_id NULL,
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
    }catch(err){ list.innerHTML=`<p class="error">${aBookAr?"ØªØ¹Ø°ÙØ± ØªØ­ÙÙÙ ÙØ§Ø¦ÙØ© Ø§ÙÙÙØ§Ø¯ Ø§ÙØªØ¹ÙÙÙÙØ© â Ø´ØºÙÙ Ø£ÙÙÙØ§ ÙÙÙ admin-books-v89.sql ÙÙ Supabase: ":"Could not load educational materials â run admin-books-v89.sql in Supabase first: "}${esc(err.message||err)}</p>`; return; }
    const cnt=document.getElementById("aBooksCount"); if(cnt) cnt.textContent=books.length;
    const kindLabel={pdf:t().matBook,link:t().matLink,image:t().matImage,video:t().matVideoFile,text:t().matText};
    list.innerHTML=books.length?books.map(m=>`<div class="card" style="margin-bottom:10px">
      <h3>${esc(m.title)} <span class="chip">${esc(kindLabel[m.kind]||m.kind)}</span></h3>
      <p class="muted">${esc(localDay(m.created_at))}</p>
      <div class="row" style="flex-wrap:wrap;gap:6px">
      ${m.url?`<a class="btn small gold" href="${esc(m.url)}" target="_blank" rel="noopener">${t().openMaterial}</a>`:""}
      ${m.file_path?`<button type="button" class="btn small gold" data-open-admin-book="${esc(m.id)}">${t().openMaterial}</button>`:""}
      <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-admin-book="${esc(m.id)}">ð ${t().deleteBtn}</button>
      </div><div id="aBookView-${esc(m.id)}" style="margin-top:10px"></div></div>`).join("")
      :`<p class="muted">${aBookAr?"ÙØ§ ÙÙØ§Ø¯ ØªØ¹ÙÙÙÙØ© ÙØ¶Ø§ÙØ© Ø¨Ø¹Ø¯.":"No educational materials added yet."}</p>`;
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
      if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=aBookAr?"â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙÙØ­Ø°Ù Ø§ÙÙÙØ§Ø¦Ù":"â  Click again to delete";
        setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent="ð "+t().deleteBtn; } },5000); return; }
      delete b.dataset.armed; b.disabled=true; b.textContent=aBookAr?"Ø¬Ø§Ø±Ù Ø§ÙØ­Ø°Ùâ¦":"Deletingâ¦";
      try{
        const m=books.find(x=>x.id===b.dataset.deleteAdminBook); if(!m) return;
        if(DEMO){ const d=demoDb(); d.materials=(d.materials||[]).filter(x=>x.id!==m.id); demoSave(d); }
        else{
          if(m.file_path){ const {error:rmErr}=await sb.storage.from("materials").remove([m.file_path]); if(rmErr) throw rmErr; }
          const {data:del,error}=await sb.from("lesson_materials").delete().eq("id",m.id).is("student_id",null).select();
          if(error) throw error;
          if(!del||!del.length) throw new Error(aBookAr?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: ÙØ§ ØµÙØ§Ø­ÙØ© Ø£Ù Ø§ÙÙØ§Ø¯Ø© ØºÙØ± ÙÙØ¬ÙØ¯Ø©":"Not deleted: no permission or material not found"); }
        loadAdminBooks();
      }catch(err){ b.disabled=false; b.textContent="ð "+t().deleteBtn; alert(err.message||err); } });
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
      if(kind==="link"){ if(!/^https?:\/\//i.test(url)) throw new Error(aBookAr?"Ø§ÙØµÙ Ø±Ø§Ø¨Ø· ÙØ§Ø¯Ø© ØµØ­ÙØ­ ÙØ¨Ø¯Ø£ Ø¨Ù https://":"Paste a valid material link starting with https://"); }
      else{
        if(!file||!file.size) throw new Error(aBookAr?"Ø§Ø®ØªØ± ÙÙÙ Ø§ÙÙØ§Ø¯Ø© Ø£ÙÙÙØ§":"Choose the material file first");
        if(file.size>20*1024*1024) throw new Error(t().fileTooBig);
        const okType=kind==="pdf"?file.type==="application/pdf":kind==="image"?file.type.startsWith("image/"):file.type.startsWith("video/");
        if(!okType) throw new Error(aBookAr?"ÙÙØ¹ Ø§ÙÙÙÙ ÙØ§ ÙÙØ§Ø³Ø¨ ÙÙØ¹ Ø§ÙÙØ§Ø¯Ø© Ø§ÙÙØ®ØªØ§Ø±":"File type does not match the chosen type");
        if(DEMO) throw new Error("Demo mode: file upload needs the live site.");
        filePath=`admin-books/${Date.now()}-${file.name.replace(/[^A-Za-z0-9._-]/g,"_")}`;
        const {error:upErr}=await sb.storage.from("materials").upload(filePath,file);
        if(upErr) throw upErr;
      }
      try{ await addRow("lesson_materials",{student_id:null,title:f.get("title"),kind,
        body:null,url:kind==="link"?url:null,file_path:filePath}); }
      catch(err){ if(filePath&&!DEMO) await sb.storage.from("materials").remove([filePath]).catch(()=>{});
        throw new Error((aBookAr?"ÙÙ ØªÙØ­ÙØ¸ Ø§ÙÙØ§Ø¯Ø© â Ø´ØºÙÙ Ø£ÙÙÙØ§ ÙÙÙ admin-books-v89.sql ÙÙ Supabase. Ø§ÙØ³Ø¨Ø¨: ":"Material was not saved â run admin-books-v89.sql in Supabase first. Reason: ")+(err.message||err)); }
      aBookForm.reset(); if(aBookKind){ aBookKind.value="pdf"; aBookKind.onchange(); }
      note.textContent=aBookAr?"ØªÙØª Ø¥Ø¶Ø§ÙØ© Ø§ÙÙØ§Ø¯Ø© â ÙØ¸ÙØ±Øª ÙØ¬ÙÙØ¹ Ø§ÙÙØ¹ÙÙÙÙ":"Material added â and now shows for every teacher";
      loadAdminBooks();
    }catch(err){ errBox.textContent=err.message||err; } };
  loadAdminBooks();
  /* v85: Â«ÙØ³Ø® Ø¨ÙØ§ÙØ§ØªÂ» beside every teacher/student â formatted text
     ready to send, including the saved password itself (Abu Aisha:
     Â«Ø§ÙØ³Ø® Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù Ø¨Ø±Ø¯Ù ÙÙØ¸ÙØ±Â»). Accounts created before v85 may
     have no saved password; the text says so plainly. */
  document.querySelectorAll("[data-copy-teacher]").forEach(b=>b.onclick=async()=>{
    const ar=lang==="ar"; let d={}; try{d=JSON.parse(decodeURIComponent(b.dataset.copyTeacher||"{}"));}catch(_){}
    const pw=d.password||(ar?"ØºÙØ± ÙØ­ÙÙØ¸ â Ø£ÙØ´Ø¦ Ø§ÙØ­Ø³Ø§Ø¨ ÙÙ Ø¬Ø¯ÙØ¯ Ø£Ù ØºÙÙØ±Ù":"Not saved â recreate the account or change it");
    const nameLabel=d.role==="student"?(ar?"Ø§Ø³Ù Ø§ÙØ·Ø§ÙØ¨":"Student name"):(ar?"Ø§Ø³Ù Ø§ÙÙØ¹ÙÙ":"Teacher name");
    const text=(ar?"Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù":"Rattil Quran Academy")+"\n\n"+msgBlock(ar?"Ø¨ÙØ§ÙØ§Øª Ø§ÙØ­Ø³Ø§Ø¨":"Account data",[
      [nameLabel,d.name||""],[ar?"Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù":"Username",d.username||""],[ar?"Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù":"Password",pw],
      [ar?"Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ":"Email",d.email||(ar?"ØºÙØ± ÙØ³Ø¬Ù":"Not registered")],
      [ar?"ÙØ§ØªØ³Ø§Ø¨":"WhatsApp",d.phone||(ar?"ØºÙØ± ÙØ³Ø¬Ù":"Not registered")],
      [ar?"Ø±Ø§Ø¨Ø· Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ©":"Academy link","https://rattilquranacademy.pages.dev/"]]);
    try{ await navigator.clipboard.writeText(text); }
    catch(_){ const ta=document.createElement("textarea"); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(__){} ta.remove(); }
    const old=b.textContent; b.textContent=ar?"ØªÙ Ø§ÙÙØ³Ø® â":"Copied â"; setTimeout(()=>{if(b.isConnected)b.textContent=old;},2000); });
  /* v88 (Abu Aisha, 2026-12-28): accounts created before v85 show
     Â«Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù: ØºÙØ± ÙØ­ÙÙØ¸Â» (Â«ÙØ´ Ø¨ÙØ¸ÙØ± Ø¨Ø±Ø¯ÙÂ»). Â«ð ØªØºÙÙØ± Ø§ÙØ±ÙÙ
     Ø§ÙØ³Ø±ÙÂ» in each teacher/student card sets a NEW login password via
     the admin-create-user edge function (action:"reset_password",
     added in v88 â the function must be redeployed for this to work)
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
    if(password.length<8){ say(ar?"ÙØ¬Ø¨ Ø£Ù ÙØªÙÙÙ Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù ÙÙ 8 Ø®Ø§ÙØ§Øª Ø¹ÙÙ Ø§ÙØ£ÙÙ":"Password must be at least 8 characters"); return; }
    if(password!==password.trim()){ say(ar?"ÙØ¬Ø¨ Ø£ÙØ§ ÙØ¨Ø¯Ø£ Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù Ø£Ù ÙÙØªÙÙ Ø¨ÙØ³Ø§ÙØ©":"Password must not start or end with a space"); return; }
    const userId=b.dataset.resetPwSave, username=b.dataset.username||"";
    b.disabled=true; const oldLabel=b.textContent; b.textContent=ar?"Ø¬Ø§Ø±Ù Ø§ÙØ­ÙØ¸â¦":"Savingâ¦"; say("");
    try{
      let recordSaved=false;
      if(DEMO){ const d=demoDb(); const u=(d.users||[]).find(x=>String(x.id)===String(userId));
        if(!u) throw new Error(ar?"Ø§ÙØ­Ø³Ø§Ø¨ ØºÙØ± ÙÙØ¬ÙØ¯":"Account not found");
        u.password=password;
        d.records=d.records||[]; const rec=d.records.find(r=>String(r.username||"").toLowerCase()===username.toLowerCase());
        if(rec) rec.password=password; else d.records.unshift({id:"r"+Date.now(),full_name:b.dataset.fullName||"",username,password,phone:b.dataset.phone||null,role:b.dataset.role||""});
        demoSave(d); recordSaved=true; }
      else{
        const {data,error}=await sb.functions.invoke("admin-create-user",{body:{action:"reset_password",user_id:userId,username,password}});
        if(error){ let msg=error.message; try{ const j=await error.context.json(); if(j?.error) msg=j.error; }catch(_){}
          if(/invalid role|invalid username|full name/i.test(String(msg))) throw new Error(ar?"ÙÙ ØªÙØ­Ø¯ÙÙØ« Ø¯Ø§ÙØ© ØªØºÙÙØ± Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù Ø¹ÙÙ Ø§ÙØ®Ø§Ø¯Ù Ø¨Ø¹Ø¯ â ÙÙ ÙØªØºÙØ± Ø§ÙØ±ÙÙ":"The password-reset function is not updated on the server yet â nothing was changed");
          throw new Error(msg); }
        if(data?.error) throw new Error(data.error);
        if(!data?.ok||data?.reset!==true) throw new Error(ar?"ÙÙ ÙØªØ£ÙØ¯ ØªØºÙÙØ± Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù â ÙÙ ÙÙØ­ÙØ¸ Ø´ÙØ¡Ø Ø­Ø§ÙÙ ÙØ±Ø© Ø£Ø®Ø±Ù":"Password change was not confirmed â nothing was saved, try again");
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
            throw new Error(ar?"ØªØºÙÙØ± Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù ÙÙ Ø­Ø³Ø§Ø¨ Ø§ÙØ¯Ø®ÙÙØ ÙÙÙ ØªØ¹Ø°ÙØ± Ø­ÙØ¸Ù ÙÙ Ø¨ÙØ§ÙØ§Øª Ø§ÙØªØ³Ø¬ÙÙ â Ø§ÙØ³Ø®Ù ÙÙ Ø§ÙØ®Ø§ÙØ© Ø§ÙØ¢Ù ÙØ¨Ù Ø¥ØºÙØ§Ù Ø§ÙØµÙØ­Ø©":"The login password was changed, but saving it to the records failed â copy it from the field now");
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
      say(ar?`â Ø§ØªØºÙÙØ± Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù ÙÙ${b.dataset.fullName||username} ÙØªÙ Ø­ÙØ¸Ù â Ø²Ø± Â«ÙØ³Ø®Â» Ø³ÙÙØ³Ø®Ù Ø§ÙØ¢Ù`:`â Password changed and saved for ${b.dataset.fullName||username} â the Copy button copies it now`);
      if(inp) inp.value=password;
    }catch(err){ say((ar?"ØªØ¹Ø°ÙØ± ØªØºÙÙØ± Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù: ":"Could not change password: ")+err.message); }
    finally{ b.disabled=false; b.textContent=oldLabel; }
  });
  /* v66: two-click delete in every admin list that lacked one â
     teacher applications, subscription requests, account records and
     finance rows (trial/new students, not-subscribed, accounts and
     student cards already had theirs). Deletes only the intended row,
     updates the counter/list at once, never signs the admin out. */
  const wireDelete=(sel,opt)=>document.querySelectorAll(sel).forEach(b=>b.onclick=async e=>{
    e.preventDefault(); e.stopPropagation(); const ar=lang==="ar";
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=ar?"â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙÙØ­Ø°Ù Ø§ÙÙÙØ§Ø¦Ù":"â  Click again to delete permanently";
      setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent="ð "+(ar?"Ø­Ø°Ù":"Delete"); } },5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=ar?"Ø¬Ø§Ø±Ù Ø§ÙØ­Ø°Ùâ¦":"Deletingâ¦";
    const note=opt.note?document.getElementById(opt.note):null;
    try{
      if(opt.before) await opt.before(b);
      if(DEMO){ const d=demoDb(); const before=(d[opt.demo]||[]).length;
        d[opt.demo]=(d[opt.demo]||[]).filter(x=>String(x.id)!==String(opt.id(b))&&x.username!==opt.id(b));
        if(d[opt.demo].length===before) throw new Error(ar?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: Ø§ÙØ³Ø¬Ù ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: record not found");
        demoSave(d); }
      else{
        let q=sb.from(opt.table).delete();
        q=opt.byUsername&&!opt.id(b)?q.eq("username",b.dataset.recordUsername):q.eq("id",opt.id(b));
        const {data:del,error}=await q.select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(ar?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: ÙØ§ ØµÙØ§Ø­ÙØ© Ø£Ù Ø§ÙØ³Ø¬Ù ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: no permission or record not found");
        const {data:sess}=await sb.auth.getSession();
        if(!sess.session){ const r=await sb.auth.refreshSession(); if(r.error||!r.data.session) throw new Error(ar?"ØªÙ Ø§ÙØ­Ø°ÙØ ÙÙÙ Ø§ÙØ¬ÙØ³Ø© Ø§ÙØªÙØª â Ø³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ ÙØ±Ø© Ø£Ø®Ø±Ù":"Deleted, but the session expired â please sign in again"); }
      }
      const row=b.closest(opt.row||".card")||b.parentElement; if(row) row.remove();
      const cnt=opt.count?document.getElementById(opt.count):null;
      if(cnt) cnt.textContent=cnt.textContent.replace(/\(\d+\)/,m=>"("+Math.max(0,parseInt(m.slice(1),10)-1)+")");
      if(opt.after) opt.after();
      if(note) note.textContent=(ar?opt.okAr:opt.okEn)+" "+opt.name(b);
      else if(opt.alert) alert((ar?opt.okAr:opt.okEn)+" "+opt.name(b));
    }catch(err){ b.disabled=false; b.textContent="ð "+(ar?"Ø­Ø°Ù":"Delete");
      if(note) note.textContent=(ar?"ØªØ¹Ø°ÙØ± Ø§ÙØ­Ø°Ù: ":"Could not delete: ")+err.message; else alert(err.message); }
  });
  document.querySelectorAll("[data-sub-paid]").forEach(b=>b.onclick=async()=>{
    const r=(ADMIN_SUBS||[]).find(x=>String(x.id)===b.dataset.subPaid); if(!r) return; const paid_at=r.paid_at?null:new Date().toISOString(); b.disabled=true;
    try{ if(DEMO){ const d=demoDb(); const x=(d.subs||[]).find(x=>String(x.id)===b.dataset.subPaid); if(x) x.paid_at=paid_at; demoSave(d); }
      else{ const {data,error}=await sb.from("subscription_requests").update({paid_at}).eq("id",r.id).select(); if(error) throw error; if(!data||!data.length) throw new Error(lang==="ar"?"ÙÙ ÙÙØ­ÙØ¸ Ø§ÙØªØºÙÙØ±":"Not saved"); }
      r.paid_at=paid_at; const card=b.closest(".card"), st=card.querySelector(".sub-state"), ar=lang==="ar";
      st.classList.toggle("paid",!!paid_at); st.textContent=paid_at?(ar?"â ØªÙ Ø§ÙØ¯ÙØ¹":"â Paid"):(ar?"â³ ÙÙ ÙÙØ¤ÙÙÙØ¯ Ø§ÙØ¯ÙØ¹":"â³ Payment not confirmed");
      b.textContent=paid_at?(ar?"Ø¥ÙØºØ§Ø¡ ØªØ£ÙÙØ¯ Ø§ÙØ¯ÙØ¹":"Undo payment"):(ar?"ØªØ£ÙÙØ¯ Ø§ÙØ¯ÙØ¹":"Confirm payment");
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
    const ar=lang==="ar", idle="ð "+(ar?"Ø­Ø°Ù Ø§ÙÙÙÙ":"Delete file");
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=ar?"â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙÙØ­Ø°Ù Ø§ÙÙÙØ§Ø¦Ù":"â  Click again to delete permanently";
      setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent=idle; } },5000); return; }
    const r=(ADMIN_SUBS||[]).find(x=>String(x.id)===b.dataset.receiptDel), path=r&&receiptOf(r.plan); if(!path) return;
    delete b.dataset.armed; b.disabled=true; b.textContent=ar?"Ø¬Ø§Ø±Ù Ø§ÙØ­Ø°Ùâ¦":"Deletingâ¦";
    try{
      await removeReceiptFile(path);
      const plan=String(r.plan).replace(`receipt:${path}`,"receipt:deleted");
      if(DEMO){ const d=demoDb(); const x=(d.subs||[]).find(x=>String(x.id)===String(r.id)); if(x) x.plan=plan; demoSave(d); }
      else{ const {error}=await sb.from("subscription_requests").update({plan}).eq("id",r.id); if(error) throw error; }
      r.plan=plan; b.closest(".receipt-row").outerHTML=receiptButtons(r);
      const note=$("#subsNote"); if(note) note.textContent=(ar?"ØªÙ Ø­Ø°Ù ÙÙÙ Ø§ÙØ¥ÙØµØ§Ù â ":"Receipt file deleted â ")+r.name;
    }catch(err){ b.disabled=false; b.textContent=idle; alert((ar?"ØªØ¹Ø°ÙØ± Ø§ÙØ­Ø°Ù: ":"Could not delete: ")+err.message); }
  });
  /* removing a subscriber also removes their receipt file, so nothing is left filling the storage */
  document.querySelectorAll("[data-delete-sub]").forEach(b=>b.dataset.receiptPath=receiptOf(((ADMIN_SUBS||[]).find(x=>String(x.id)===b.dataset.deleteSub)||{}).plan)||"");
  wireDelete("[data-delete-sub]",{table:"subscription_requests",demo:"subs",id:b=>b.dataset.deleteSub,name:b=>b.dataset.subName,note:"subsNote",count:"subsCount",okAr:"ØªÙ Ø­Ø°Ù Ø·ÙØ¨ Ø§ÙØ§Ø´ØªØ±Ø§Ù ÙÙØ§Ø¦ÙÙØ§ â",okEn:"Subscription request deleted permanently â",before:b=>b.dataset.receiptPath?removeReceiptFile(b.dataset.receiptPath).catch(()=>{}):null});
  wireDelete("[data-delete-record]",{table:"account_records",demo:"records",byUsername:true,id:b=>b.dataset.deleteRecord,name:b=>b.dataset.recordName,note:"recordsNote",count:"recordsCount",row:"[data-record-row]",okAr:"ØªÙ Ø­Ø°Ù Ø³Ø¬Ù Ø§ÙØ¨ÙØ§ÙØ§Øª ÙÙØ§Ø¦ÙÙØ§ â (Ø§ÙØ­Ø³Ø§Ø¨ ÙÙØ³Ù ÙÙ ÙÙØ­Ø°ÙØ Ø­Ø°ÙÙ ÙÙ Â«ÙØ§Ø¹Ø¯Ø© Ø¨ÙØ§ÙØ§Øª Ø§ÙÙØ¹ÙÙÙÙ ÙØ§ÙØ·ÙØ§Ø¨Â»)",okEn:"Record deleted permanently â (the account itself was not deleted; delete it from Teachers & students database)"});
  document.querySelectorAll("[data-delete-trial]").forEach(b=>b.onclick=async()=>{
    const ar=lang==="ar";
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=ar?"â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙÙØ­Ø°Ù Ø§ÙÙÙØ§Ø¦Ù":"â  Click again to delete permanently";
      setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent="ð "+(ar?"Ø­Ø°Ù":"Delete"); } },5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=ar?"Ø¬Ø§Ø±Ù Ø§ÙØ­Ø°Ùâ¦":"Deletingâ¦";
    const note=document.getElementById("trialsNote");
    try{
      if(DEMO){ const d=demoDb(); const before=(d.trials||[]).length;
        d.trials=(d.trials||[]).filter(x=>x.id!==b.dataset.deleteTrial);
        if(d.trials.length===before) throw new Error(ar?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: Ø§ÙØ·ÙØ¨ ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: request not found");
        demoSave(d); }
      else{
        const {data,error}=await sb.rpc("delete_trial_request",{p_id:b.dataset.deleteTrial});
        if(error) throw error;
        if(data!==true) throw new Error(ar?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: ÙØ§ ØµÙØ§Ø­ÙØ© Ø£Ù Ø§ÙØ·ÙØ¨ ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: no permission or request not found");
      }
      const card=b.closest(".card"); if(card) card.remove();
      const cnt=document.getElementById("trialsCount");
      if(cnt){ const n=parseInt((cnt.textContent.match(/\((\d+)\)/)||[])[1]||"0",10);
        cnt.textContent=`${t().newStudents} (${Math.max(0,n-1)})`; }
      if(note) note.textContent=(ar?"ØªÙ Ø­Ø°Ù Ø·ÙØ¨ Ø§ÙØ­ØµØ© Ø§ÙØªØ¬Ø±ÙØ¨ÙØ© ÙÙØ§Ø¦ÙÙØ§ â ":"Trial request deleted permanently â ")+b.dataset.trialName;
    }catch(err){ b.disabled=false; b.textContent="ð "+(ar?"Ø­Ø°Ù":"Delete");
      if(note) note.textContent=(ar?"ØªØ¹Ø°ÙØ± Ø­Ø°Ù Ø§ÙØ·ÙØ¨: ":"Could not delete request: ")+err.message; else alert(err.message); }
  });
  /* v83 (Abu Aisha, 2026-12-28): Â«Ø²Ø± Ø§ÙØ­Ø°Ù ÙØ´ Ø´ØºØ§Ù Ø¬ÙØ¨ ÙÙØ§ Ø§Ø­Ø¨ Ø§Ø­Ø°Ù
     ÙØ¹ÙÙÂ». The old handler was bound per-render, its only feedback was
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
      b.textContent=ar?`â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙØ­Ø°Ù ${name} ÙÙØ§Ø¦ÙÙØ§`:`â  Click again to permanently delete ${name}`;
      const note0=document.getElementById("accountsNote");
      if(note0&&(linkedS||linkedL)) note0.textContent=ar
        ?`ØªÙØ¨ÙÙ: ${name} ÙØ±ØªØ¨Ø· Ø¨Ù ${linkedS} Ø·Ø§ÙØ¨ Ù${linkedL} Ø­ØµØ© â Ø¹ÙØ¯ Ø§ÙØ­Ø°Ù Ø³ÙÙÙÙ Ø§Ø±ØªØ¨Ø§Ø·ÙÙ Ø¨Ø§ÙÙØ¹ÙÙ (ÙÙÙ ÙÙØ­Ø°ÙÙØ§) ÙÙÙÙÙÙ Ø¥Ø³ÙØ§Ø¯ÙÙ ÙÙØ¹ÙÙ Ø¢Ø®Ø±.`
        :`Note: ${name} is linked to ${linkedS} student(s) and ${linkedL} lesson(s) â they will be unlinked (not deleted) and can be reassigned.`;
      setTimeout(()=>{ if(b.isConnected&&b.dataset.armed){ delete b.dataset.armed; b.textContent="ð "+(ar?"Ø­Ø°Ù":"Delete"); } },8000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=ar?"Ø¬Ø§Ø±Ù Ø§ÙØ­Ø°Ùâ¦":"Deletingâ¦";
    const note=document.getElementById("accountsNote");
    const show=(msg)=>{ if(note){ note.textContent=msg; note.scrollIntoView({behavior:"smooth",block:"center"}); } alert(msg); };
    try{
      let partial=false;
      if(DEMO){ const d=demoDb(); const before=d.users.length;
        d.users=d.users.filter(u=>u.id!==b.dataset.deleteAccount);
        if(d.users.length===before) throw new Error(ar?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: Ø§ÙØ­Ø³Ø§Ø¨ ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: account not found");
        d.students=(d.students||[]).map(x=>x.teacher_id===b.dataset.deleteAccount?{...x,teacher_id:null}:x);
        demoSave(d); }
      else{
        let edgeOk=false, edgeErr=null;
        try{
          const invoke=sb.functions.invoke("admin-create-user",{body:{action:"delete_user",user_id:b.dataset.deleteAccount,username:b.dataset.username}});
          const timeout=new Promise((_,rej)=>setTimeout(()=>rej(new Error(ar?"Ø§ÙØªÙØª ÙÙÙØ© Ø¯Ø§ÙØ© Ø§ÙØ­Ø°Ù":"Delete function timed out")),25000));
          const {data,error}=await Promise.race([invoke,timeout]);
          if(error){ let msg=error.message; try{ const j=await error.context.clone().json(); if(j?.error) msg=j.error; }catch(_){} throw new Error(msg); }
          if(data?.error) throw new Error(data.error);
          if(!data?.ok||!data?.deleted) throw new Error(ar?"ÙÙ ÙØªØ£ÙØ¯ Ø­Ø°Ù Ø§ÙØ­Ø³Ø§Ø¨":"Account deletion was not confirmed");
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
          /* v96: student ratings are never deleted here â they stay
             for the administration even if a teacher account goes. */
          const {data:del,error:delErr}=await sb.from("profiles").delete().eq("id",uid).neq("role","admin").select();
          if(delErr) throw new Error((ar?"ØªØ¹Ø°ÙØ± Ø­Ø°Ù Ø§ÙØ­Ø³Ø§Ø¨: ":"Could not delete account: ")+(edgeErr?edgeErr.message+" â ":"")+delErr.message);
          if(!del||!del.length) throw new Error(ar?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: ÙØ§ ØµÙØ§Ø­ÙØ© Ø£Ù Ø§ÙØ­Ø³Ø§Ø¨ ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: no permission or account not found");
          partial=true;
        }
        const {data:gone}=await sb.from("profiles").select("id").eq("id",b.dataset.deleteAccount).maybeSingle();
        if(gone) throw new Error(ar?"Ø§ÙØ­Ø³Ø§Ø¨ ÙØ§ Ø²Ø§Ù ÙÙØ¬ÙØ¯ÙØ§ Ø¨Ø¹Ø¯ ÙØ­Ø§ÙÙØ© Ø§ÙØ­Ø°Ù â Ø­Ø§ÙÙ ÙØ±Ø© Ø£Ø®Ø±Ù Ø£Ù Ø£Ø±Ø³Ù ØµÙØ±Ø© ÙÙØ´Ø§Ø´Ø©":"Account still exists after the delete attempt â try again or send a screenshot");
        const {data:sess}=await sb.auth.getSession();
        if(!sess.session){ const r=await sb.auth.refreshSession(); if(r.error||!r.data.session) throw new Error(ar?"ØªÙ Ø­Ø°Ù Ø§ÙØ­Ø³Ø§Ø¨Ø ÙÙÙ Ø§ÙØ¬ÙØ³Ø© Ø§ÙØªÙØª â Ø³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ ÙØ±Ø© Ø£Ø®Ø±Ù":"Account deleted, but the session expired â please sign in again"); }
      }
      const row=b.closest(".account-card"); if(row) row.remove();
      recountAccounts();
      show(partial
        ?(ar?`ØªÙØª Ø¥Ø²Ø§ÙØ© ${name} ÙÙ Ø§ÙÙÙØ§Ø¦Ù â ÙÙÙ ÙÙ ÙØªØ£ÙØ¯ Ø­Ø°Ù Ø­Ø³Ø§Ø¨ Ø§ÙØ¯Ø®ÙÙ ÙÙØ³Ù â Ø¥Ø°Ø§ Ø¸ÙØ± ÙØ±Ø© Ø£Ø®Ø±Ù ÙØ£Ø±Ø³Ù ØµÙØ±Ø© ÙÙØ´Ø§Ø´Ø©`:`${name} was removed from the lists â but the login account deletion was not confirmed`)
        :(ar?`ØªÙ Ø­Ø°Ù Ø§ÙØ­Ø³Ø§Ø¨ ÙÙØ§Ø¦ÙÙØ§ â ${name}`:`Account deleted permanently â ${name}`));
    }catch(err){ b.disabled=false; b.textContent="ð "+(ar?"Ø­Ø°Ù":"Delete");
      show((ar?"ØªØ¹Ø°ÙØ± Ø­Ø°Ù Ø§ÙØ­Ø³Ø§Ø¨: ":"Could not delete account: ")+(err.message||err)); }
  }); }
  document.querySelectorAll("[data-break-lesson-admin]").forEach(b=>b.onclick=async()=>{ b.disabled=true;
    try{ if(window.__lessonWindow&&!window.__lessonWindow.closed) window.__lessonWindow.close(); }catch(_){}
    try{ await updateLesson(b.dataset.breakLessonAdmin,pausePatch()); renderPortal(); }
    catch(err){ alert("ØªØ¹Ø°ÙØ± Ø¨Ø¯Ø¡ Ø§ÙØ§Ø³ØªØ±Ø§Ø­Ø©: "+err.message); b.disabled=false; } });
  document.querySelectorAll("[data-resume-lesson-admin]").forEach(b=>b.onclick=async()=>{ b.disabled=true;
    try{ await updateLesson(b.dataset.resumeLessonAdmin,resumePatch({paused_at:b.dataset.pausedAt,paused_seconds:b.dataset.paused})); renderPortal(); }
    catch(err){ alert("ØªØ¹Ø°ÙØ± Ø§Ø³ØªØ¦ÙØ§Ù Ø§ÙØ­ØµØ©: "+err.message); b.disabled=false; } });
  const roleSel=$("#roleSel");
  /* v79 (Abu Aisha, 2026-12-28): creating a teacher asks only for
     Ø§ÙØ§Ø³ÙØ Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±ÙØ Ø§ÙØ¥ÙÙÙÙØ Ø§ÙÙØ§ØªØ³ â no separate username field
     (derived automatically from the email) and no extra fields. The
     email/WhatsApp entered here are saved on the teacher's record so
     Â«Ø¥Ø±Ø³Ø§Ù Ø§ÙØ¨ÙØ§ÙØ§Øª ÙÙÙØ¹ÙÙÂ» works immediately without re-typing. */
  const sync=()=>{ const isTeacher=roleSel.value==="teacher", ar=lang==="ar";
    document.querySelectorAll(".student-only").forEach(el=>el.classList.toggle("hidden",roleSel.value!=="student"));
    const form=$("#createForm"); if(!form) return;
    const userLabel=$("#usernameLabel"), userInput=form.querySelector('[name="username"]');
    if(userLabel) userLabel.classList.toggle("hidden",isTeacher);
    if(userInput){ userInput.required=!isTeacher; if(isTeacher) userInput.value=""; }
    const nameLabel=$("#createNameLabel"), emailLabel=$("#createEmailLabel"), phoneLabel=$("#createPhoneLabel");
    if(nameLabel) nameLabel.textContent=isTeacher?(ar?"Ø§ÙØ§Ø³Ù":"Name"):t().fullName;
    if(emailLabel) emailLabel.textContent=isTeacher?(ar?"Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ":"Email"):(ar?"Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ (ÙØ¥Ø±Ø³Ø§Ù Ø§ÙØªØ£ÙÙØ¯Ø§Øª)":"Email (for confirmations)");
    if(phoneLabel) phoneLabel.textContent=isTeacher?(ar?"ÙØ§ØªØ³Ø§Ø¨":"WhatsApp"):t().phone;
    const emailInput=form.querySelector('[name="email"]'), phoneInput=form.querySelector('[name="phone"]');
    if(emailInput) emailInput.required=isTeacher;
    if(phoneInput) phoneInput.required=isTeacher;
    buildCountryCodes(); };
  roleSel.onchange=sync; sync();
  $("#genPass").onclick=()=>{ const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    $("#passInput").value=Array.from({length:12},()=>chars[Math.floor(Math.random()*chars.length)]).join(""); };
  const sf=$("#settingsForm"); wirePlansEditor(sf);
  if(sf) sf.onsubmit=async e=>{ e.preventDefault(); const f=new FormData(sf);
    const rows=["whatsapp","email","brand_en","brand_ar","announcement","bank_details","plans","accept_subs","show_trial","show_tutorials","lesson_minutes","social_facebook","social_instagram","social_youtube","social_tiktok"].map(k=>({key:k,value:k==="bank_details"&&String(f.get(k)||"").replace(/\r/g,"").trim()===(SITE_SETTINGS.bank_details?null:bankText())?"":String(f.get(k)||"").trim(),updated_at:new Date().toISOString()}));
    rows.forEach(r=>{ if(r.key==="accept_subs"||r.key==="show_trial"||r.key==="show_tutorials") r.value=f.get(r.key)?"on":"off"; });
    const oldLen=lessonLen();
    const {error}=await sb.from("site_settings").upsert(rows,{onConflict:"key"});
    $("#settingsNote").textContent=error?error.message:t().settingsSaved;
    if(!error){ const renamed=rows.some(r=>r.key.startsWith("brand_")&&r.value!==String(SITE_SETTINGS[r.key]||""));
      rows.forEach(r=>SITE_SETTINGS[r.key]=r.value); if(renamed||lessonLen()!==oldLen){ setTimeout(()=>location.reload(),900); return; } await loadSettings(); renderPlans(); } };
  document.querySelectorAll("[data-cv]").forEach(b=>b.onclick=async()=>{
    const {data,error}=await sb.storage.from("teacher-cvs").createSignedUrl(b.dataset.cv,3600);
    if(error){ alert(error.message); return; } window.open(data.signedUrl,"_blank"); });
  document.querySelectorAll("[data-delete-notsub]").forEach(b=>b.onclick=async e=>{ e.preventDefault(); e.stopPropagation();
    const ar=lang==="ar";
    if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=ar?"â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙÙØ­Ø°Ù Ø§ÙÙÙØ§Ø¦Ù":"â  Click again to delete permanently";
      setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent="ð "+(ar?"Ø­Ø°Ù":"Delete"); } },5000); return; }
    delete b.dataset.armed; b.disabled=true; b.textContent=ar?"Ø¬Ø§Ø±Ù Ø§ÙØ­Ø°Ùâ¦":"Deletingâ¦";
    const sid=b.dataset.deleteNotsub; const note=document.getElementById("notsubNote");
    try{
      if(DEMO){ const d=demoDb(); const before=(d.students||[]).length;
        d.students=(d.students||[]).filter(x=>x.id!==sid); demoSave(d);
        if(d.students.length===before) throw new Error(ar?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: Ø§ÙØ·Ø§ÙØ¨ ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: student not found"); }
      else{
        for(const tbl of ["lessons","homework","whiteboards","memorization_progress"]){
          const {error}=await sb.from(tbl).delete().eq("student_id",sid);
          if(error&&!/does not exist|schema cache|PGRST205|42P01/i.test(String(error.message||error.code||""))) throw error; }
        const {data:del,error}=await sb.from("students").delete().eq("id",sid).select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(ar?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: ÙØ§ ØµÙØ§Ø­ÙØ© Ø£Ù Ø§ÙØ·Ø§ÙØ¨ ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: no permission or student not found");
        /* Confirm the admin session survived the delete; never sign out here. */
        const {data:sess}=await sb.auth.getSession();
        if(!sess.session){ const r=await sb.auth.refreshSession(); if(r.error||!r.data.session) throw new Error(ar?"ØªÙ Ø­Ø°Ù Ø§ÙØ·Ø§ÙØ¨Ø ÙÙÙ Ø§ÙØ¬ÙØ³Ø© Ø§ÙØªÙØª â Ø³Ø¬ÙÙ Ø§ÙØ¯Ø®ÙÙ ÙØ±Ø© Ø£Ø®Ø±Ù":"Student deleted, but the session expired â please sign in again"); }
      }
      const card=b.closest(".card"); if(card) card.remove();
      const cnt=document.getElementById("notsubCount");
      if(cnt){ const n=parseInt((cnt.textContent.match(/\((\d+)\)/)||[])[1]||"0",10);
        cnt.textContent=cnt.textContent.replace(/\(\d+\)/,"("+Math.max(0,n-1)+")"); }
      if(note) note.textContent=(ar?"ØªÙ Ø­Ø°Ù Ø§ÙØ·Ø§ÙØ¨ ÙÙØ§Ø¦ÙÙØ§ â ":"Student deleted permanently â ")+b.dataset.studentName;
    }catch(err){ b.disabled=false; b.textContent="ð "+(ar?"Ø­Ø°Ù":"Delete");
      if(note) note.textContent=(ar?"ØªØ¹Ø°ÙØ± Ø­Ø°Ù Ø§ÙØ·Ø§ÙØ¨: ":"Could not delete student: ")+err.message; else alert(err.message); }
  });
  document.querySelectorAll(".assign-form").forEach(form=>form.onsubmit=async e=>{ e.preventDefault();
    const r=JSON.parse(form.dataset.trial); const f=new FormData(form); const out=form.querySelector(".assign-result");
    const submitBtn=form.querySelector('button[type="submit"],button:not([type])');
    if(submitBtn&&submitBtn.disabled) return; if(submitBtn) submitBtn.disabled=true;
    const username=((r.name||"student").toLowerCase().replace(/[^a-z0-9]+/g,"").slice(0,12)||"student")+Math.floor(100+Math.random()*900);
    const password="Tq"+Math.random().toString(36).slice(2,8)+Math.floor(10+Math.random()*90);
    try{
      const teacherId=f.get("teacher_id");
      if(!teacherId) throw new Error("Ø§Ø®ØªØ± Ø§ÙÙØ¹ÙÙ Ø£ÙÙÙØ§ ÙØ¨Ù Ø¥Ø­Ø§ÙØ© Ø§ÙØ·Ø§ÙØ¨");
      out.innerHTML="<p>Ø¬Ø§Ø±Ù Ø¥Ø­Ø§ÙØ© Ø§ÙØ·Ø§ÙØ¨ ÙÙÙØ¹ÙÙâ¦</p>";
      const startsAt=new Date(f.get("starts_at"));
      if(!f.get("starts_at")||isNaN(startsAt)) throw new Error(lang==="ar"?"Ø§Ø®ØªØ± ÙÙØ¹Ø¯ Ø§ÙØ­ØµØ© Ø£ÙÙÙØ§ ÙØ¨Ù ØªØ­ÙÙÙ Ø§ÙØ·Ø§ÙØ¨ ÙÙÙØ¹ÙÙ":"Choose the class date & time before assigning the student to the teacher");
      const contactMethod=methodOf(f.get("contact_method"))||methodOf(r.contact_method)||"meet";
      const created=await createAccount({role:"student",full_name:r.name,username,password,age:Number(r.age)||null,country:r.country||null,course:r.course||null,teacher_id:teacherId,parent_id:null,status:"trial",contact_phone:r.whatsapp||null,contact_email:r.email||null,contact_method:contactMethod});
      if(!DEMO){ try{ await sb.from("account_records").insert({full_name:r.name,username,password,phone:r.whatsapp||null,role:"student"}); }catch(_){}
        let studentId=created?.student_id||null;
        if(!studentId&&created?.profile_id){ const {data:byProfile}=await sb.from("students").select("id").eq("profile_id",created.profile_id).maybeSingle(); studentId=byProfile?.id||null; }
        if(!studentId){ const {data:prof}=await sb.from("profiles").select("id").eq("username",username).maybeSingle();
          if(prof){ const {data:byProfile}=await sb.from("students").select("id").eq("profile_id",prof.id).maybeSingle(); studentId=byProfile?.id||null; } }
        if(!studentId) throw new Error("ØªÙ Ø¥ÙØ´Ø§Ø¡ Ø­Ø³Ø§Ø¨ Ø§ÙØ·Ø§ÙØ¨ ÙÙÙ ØªØ¹Ø°ÙØ± Ø§ÙØ¹Ø«ÙØ± Ø¹ÙÙ ÙÙÙÙ ÙØ¥Ø­Ø§ÙØªÙ ÙÙÙØ¹ÙÙ â Ø±Ø§Ø¬Ø¹ ÙØ§Ø¦ÙØ© Ø§ÙØ·ÙØ§Ø¨ ÙØ§Ø±Ø¨Ø·Ù Ø¨ÙØ¹ÙÙ ÙÙ Ø²Ø± Â«Ø±Ø¨Ø· Ø¨ÙØ¹ÙÙÂ»");
        const {data:linked,error:linkErr}=await sb.from("students").update({status:"trial",teacher_id:teacherId,contact_phone:r.whatsapp||null,contact_email:r.email||null,contact_method:contactMethod}).eq("id",studentId).select("id,full_name,status,teacher_id").single();
        if(linkErr) throw new Error("ØªØ¹Ø°ÙØ±Øª Ø¥Ø­Ø§ÙØ© Ø§ÙØ·Ø§ÙØ¨ ÙÙÙØ¹ÙÙ: "+linkErr.message);
        if(!linked||linked.teacher_id!==teacherId||linked.status!=="trial") throw new Error("ÙÙ ØªØªØ£ÙØ¯ Ø¥Ø­Ø§ÙØ© Ø§ÙØ·Ø§ÙØ¨ ÙÙÙØ¹ÙÙ ÙÙ ÙØ§Ø¹Ø¯Ø© Ø§ÙØ¨ÙØ§ÙØ§Øª");
        window.__trialRoom="";
        const {data:lesson,error:lessonErr}=await sb.from("lessons").insert({student_id:studentId,teacher_id:teacherId,title:t().lessonDefault,starts_at:startsAt.toISOString(),duration_minutes:lessonLen(),meet_url:null,contact_method:contactMethod,status:"scheduled"}).select("id,student_id,teacher_id,starts_at,contact_method,status").single();
        if(lessonErr) throw new Error("ØªÙ Ø±Ø¨Ø· Ø§ÙØ·Ø§ÙØ¨ Ø¨Ø§ÙÙØ¹ÙÙØ ÙÙÙ ØªØ¹Ø°ÙØ±Øª Ø¬Ø¯ÙÙØ© Ø§ÙØ­ØµØ© ÙÙÙ ÙÙØªÙÙ Ø§ÙØªØ­ÙÙÙ: "+lessonErr.message);
        if(r.id){ const {data:trialUpd,error:trialErr}=await sb.from("trial_requests").update({status:"assigned"}).eq("id",r.id).select("id,status").maybeSingle();
          if(trialErr) throw new Error("ØªÙ Ø±Ø¨Ø· Ø§ÙØ·Ø§ÙØ¨ ÙØ§ÙØ­ØµØ© Ø¨Ø§ÙÙØ¹ÙÙØ ÙÙÙ ØªØ¹Ø°ÙØ± ØªØ­Ø¯ÙØ« Ø·ÙØ¨ Ø§ÙØ­Ø¬Ø² ÙÙÙ ÙÙØªÙÙ Ø§ÙØªØ­ÙÙÙ: "+trialErr.message);
          if(!trialUpd||trialUpd.status!=="assigned") throw new Error("ØªÙ Ø±Ø¨Ø· Ø§ÙØ·Ø§ÙØ¨ ÙØ§ÙØ­ØµØ© Ø¨Ø§ÙÙØ¹ÙÙØ ÙÙÙ ÙÙ ÙØªØ£ÙØ¯ ØªØ­Ø¯ÙØ« Ø·ÙØ¨ Ø§ÙØ­Ø¬Ø² ÙÙ ÙØ§Ø¹Ø¯Ø© Ø§ÙØ¨ÙØ§ÙØ§Øª"); }
        /* v77: re-read from the database before claiming success â the
           student must already sit in this teacher's account (trial
           list) with this scheduled lesson, method and time. */
        const {data:verifyStudent,error:verifyErr}=await sb.from("students").select("id,full_name,status,teacher_id,contact_method").eq("id",studentId).maybeSingle();
        if(verifyErr) throw new Error("ØªØ¹Ø°ÙØ± Ø§ÙØªØ£ÙØ¯ ÙÙ ÙØµÙÙ Ø§ÙØ·Ø§ÙØ¨ ÙØ­Ø³Ø§Ø¨ Ø§ÙÙØ¹ÙÙ: "+verifyErr.message);
        if(!verifyStudent||verifyStudent.teacher_id!==teacherId||verifyStudent.status!=="trial"||methodOf(verifyStudent.contact_method)!==contactMethod)
          throw new Error("ÙÙ ÙØªØ£ÙØ¯ ÙØµÙÙ Ø§ÙØ·Ø§ÙØ¨ ÙØ­Ø³Ø§Ø¨ Ø§ÙÙØ¹ÙÙ ÙÙ ÙØ§Ø¹Ø¯Ø© Ø§ÙØ¨ÙØ§ÙØ§Øª â ÙÙ ÙÙØ¹Ø±Ø¶ ØªØ£ÙÙØ¯ ÙØ¬Ø§Ø­");
        const {data:verifyLesson,error:verifyLessonErr}=await sb.from("lessons").select("id,student_id,teacher_id,starts_at,contact_method,status").eq("id",lesson.id).maybeSingle();
        if(verifyLessonErr) throw new Error("ØªØ¹Ø°ÙØ± Ø§ÙØªØ£ÙØ¯ ÙÙ Ø­ØµØ© Ø§ÙØ·Ø§ÙØ¨ Ø¹ÙØ¯ Ø§ÙÙØ¹ÙÙ: "+verifyLessonErr.message);
        if(!verifyLesson||verifyLesson.student_id!==studentId||verifyLesson.teacher_id!==teacherId||verifyLesson.status!=="scheduled"||methodOf(verifyLesson.contact_method)!==contactMethod||new Date(verifyLesson.starts_at).getTime()!==startsAt.getTime())
          throw new Error("ÙÙ ØªØªØ£ÙØ¯ Ø­ØµØ© Ø§ÙØ·Ø§ÙØ¨ Ø¹ÙØ¯ Ø§ÙÙØ¹ÙÙ ÙÙ ÙØ§Ø¹Ø¯Ø© Ø§ÙØ¨ÙØ§ÙØ§Øª â ÙÙ ÙÙØ¹Ø±Ø¶ ØªØ£ÙÙØ¯ ÙØ¬Ø§Ø­");
      }
      const when=fmtDT(startsAt);
      const teacherName2=form.querySelector('select[name="teacher_id"] option:checked')?.textContent?.trim()||"";
      /* the student reads one clock only; the trial student has never logged in, so the sender's city is named */
      const studentWhen=msgWhen(startsAt,null,null), teacherWhen=msgWhen(startsAt,tzOf(teacherId),MYTZ);
      const conf=assignmentConfirmMsg(r,studentWhen,username,password,"",teacherName2,contactMethod);
      const msg=conf.text;
      const tc=await resolveTeacherContact(teacherId,teacherName2);
      const tconf=teacherAssignMsg(r,teacherWhen,"",tc.name||teacherName2,contactMethod,{username:tc.username,password:tc.password});
      const ar=lang==="ar";
      /* v77 (Abu Aisha, 2026-12-28): after assigning a student to a
         teacher, Abu Aisha himself sends the data with one of two big
         buttons â email or WhatsApp. Nothing is sent automatically. */
      const waBtn=(num,text,label,big)=>num?`<a class="send-ic" aria-label="${label}" target="_blank" rel="noopener" href="https://wa.me/${String(num).replace(/[^0-9]/g,"")}?text=${encMsg(text)}">${sendIc("wa",capOf(label))}</a>`:`<span><button type="button" class="send-ic" aria-label="${label}" disabled>${sendIc("wa",capOf(label))}</button><span class="muted" style="display:block">${ar?"â ï¸ ÙØ§ ÙÙØ¬Ø¯ Ø±ÙÙ ÙØ§ØªØ³Ø§Ø¨ ÙØ³Ø¬Ù ÙÙØ°Ø§ Ø§ÙÙØ¹ÙÙ":"â ï¸ No WhatsApp number registered for this teacher"}</span></span>`;
      const mailBtn=(addr,subject,text,label,cls="",big)=>addr?`<a class="send-ic ${cls}" aria-label="${label}" href="mailto:${esc(addr)}?subject=${encodeURIComponent(subject)}&body=${encMsg(text)}">${sendIc("mail",capOf(label))}</a>`:`<span><button type="button" class="send-ic" aria-label="${label}" disabled>${sendIc("mail",capOf(label))}</button><span class="muted" style="display:block">${ar?"â ï¸ ÙØ§ ÙÙØ¬Ø¯ Ø¨Ø±ÙØ¯ Ø¥ÙÙØªØ±ÙÙÙ ÙØ³Ø¬Ù ÙÙØ°Ø§ Ø§ÙÙØ¹ÙÙ":"â ï¸ No email registered for this teacher"}</span></span>`;
      out.innerHTML=`<p><strong>â ${ar?`ØªÙ ØªØ­ÙÙÙ Ø§ÙØ·Ø§ÙØ¨ ${esc(r.name)} Ø¥ÙÙ Ø­Ø³Ø§Ø¨ Ø§ÙÙØ¹ÙÙ ${esc(tc.name||teacherName2)} Ø¹ÙÙ ÙÙÙØ¹ Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ©Ø ÙØ³ÙØ¸ÙØ± Ø¹ÙØ¯Ù ÙØ¨Ø§Ø´Ø±Ø© ÙÙ Â«Ø·ÙØ§Ø¨ Ø§ÙØ­ØµØµ Ø§ÙØªØ¬Ø±ÙØ¨ÙØ©Â» Ø¨Ø­ØµØªÙ ÙÙÙØ¹Ø¯ÙØ§ ÙÙØ³ÙÙØªÙØ§.`:`Student ${esc(r.name)} has been assigned to teacher ${esc(tc.name||teacherName2)}'s account on the academy website and will appear directly under âTrial class studentsâ with the class, its time and contact method.`} ${t().confirmReady}</strong></p>
        <p>ÙÙØ¹Ø¯ Ø§ÙØ­ØµØ©: <strong>${esc(when)}</strong> Â· ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ Ø§ÙØªÙ Ø§Ø®ØªØ§Ø±ÙØ§ Ø§ÙØ·Ø§ÙØ¨: <strong>${methodName(contactMethod)}</strong> Â· Ø¨Ø§ÙØªØ¸Ø§Ø± Ø±Ø§Ø¨Ø· ${methodName(contactMethod)} (Ø§ÙÙØ¹ÙÙ ÙØ¶ÙÙÙ ÙÙ Ø²Ø± Â«Ø¥ÙØ´Ø§Ø¡ Ø±Ø§Ø¨Ø·Â» ÙÙØ±Ø³ÙÙ ÙÙØ·Ø§ÙØ¨ Ø¨Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ Ø£Ù ÙØ§ØªØ³Ø§Ø¨)</p>
        <div class="card" style="margin-top:10px"><strong>${ar?"ð¤ Ø¥Ø±Ø³Ø§Ù Ø§ÙØ¨ÙØ§ÙØ§Øª ÙÙÙØ¹ÙÙ":"ð¤ Send the data to the teacher"}: ${esc(tc.name||teacherName2)}</strong>
          <p class="muted">${ar?"Ø§Ø®ØªØ± Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ Ø£Ù ÙØ§ØªØ³Ø§Ø¨ ÙØ§Ø¶ØºØ· Ø¨ÙÙØ³Ù ÙØ¥Ø±Ø³Ø§Ù Ø¨ÙØ§ÙØ§Øª Ø§ÙØ·Ø§ÙØ¨ ÙØ§ÙØ­ØµØ© Ø¥ÙÙ Ø§ÙÙØ¹ÙÙ.":"Choose email or WhatsApp and press it yourself to send the student and class data to the teacher."}</p>
          <div class="teacher-data-wrap"><table class="teacher-data-table"><tbody>${tconf.rows.map(([k,v])=>`<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table></div>
          <p style="margin-top:10px"><strong>${ar?"Ø¨Ø±ÙØ¯ Ø§ÙÙØ¹ÙÙ":"Teacher email"}:</strong> ${tc.email?`<span dir="ltr">${esc(tc.email)}</span>`:`<span class="muted">${ar?"ØºÙØ± ÙØ³Ø¬Ù â â ï¸ ÙØ§ ÙÙØ¬Ø¯ Ø¨Ø±ÙØ¯ Ø¥ÙÙØªØ±ÙÙÙ ÙØ³Ø¬Ù ÙÙØ°Ø§ Ø§ÙÙØ¹ÙÙØ Ø³Ø¬ÙÙÙ ÙÙ Ø¨ÙØ§ÙØ§ØªÙ Ø£ÙÙÙØ§":"Not registered â â ï¸ no email registered for this teacher; add it to the teacher's records first"}</span>`}<br>
          <strong>${ar?"ÙØ§ØªØ³Ø§Ø¨ Ø§ÙÙØ¹ÙÙ":"Teacher WhatsApp"}:</strong> ${tc.phone?`<span dir="ltr">${esc(tc.phone)}</span>`:`<span class="muted">${ar?"ØºÙØ± ÙØ³Ø¬Ù â â ï¸ ÙØ§ ÙÙØ¬Ø¯ Ø±ÙÙ ÙØ§ØªØ³Ø§Ø¨ ÙØ³Ø¬Ù ÙÙØ°Ø§ Ø§ÙÙØ¹ÙÙØ Ø³Ø¬ÙÙÙ ÙÙ Ø¨ÙØ§ÙØ§ØªÙ Ø£ÙÙÙØ§":"Not registered â â ï¸ no WhatsApp number registered for this teacher; add it to the teacher's records first"}</span>`}</p>
          <p class="muted">${ar?"Ø£ÙÙØ¯ Ø¹ÙÙ Ø§ÙÙØ¹ÙÙ Ø¨ÙÙØ³Ù ÙÙ Ø§ÙØ²Ø±ÙÙ Ø¨Ø§ÙØ£Ø³ÙÙ:":"Confirm with the teacher yourself using the two buttons below:"}</p>
          ${tc.email&&tc.password?`<p class="muted">${ar?"Ø³ÙØªØ¶ÙÙ Ø§ÙØ¨Ø±ÙØ¯ Ø±Ø§Ø¨Ø· Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ© ÙØ§Ø³Ù ÙØ³ØªØ®Ø¯Ù Ø§ÙÙØ¹ÙÙ ÙÙÙÙØ© ÙØ±ÙØ±Ù (ÙÙÙØ© Ø§ÙÙØ±ÙØ± ØºÙØ± Ø¸Ø§ÙØ±Ø© ÙÙØ§).":"The email will include the academy link and the teacher's username and password (the password is not shown here)."}</p>`:""}
          ${tc.email&&!tc.password?`<label>${ar?"ÙÙÙØ© ÙØ±ÙØ± Ø§ÙÙØ¹ÙÙ (Ø§Ø®ØªÙØ§Ø±Ù â ÙÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ ÙÙØ·)":"Teacher password (optional â for the email only)"}<input type="password" class="teacher-pass-input" autocomplete="off" placeholder="${ar?"Ø§ÙØªØ¨ ÙÙÙØ© ÙØ±ÙØ± Ø§ÙÙØ¹ÙÙ ÙÙØ§ ÙØ¨Ù Ø¥Ø±Ø³Ø§Ù Ø§ÙØ¨Ø±ÙØ¯":"Type the teacher's password here before sending the email"}"></label>
          <p class="muted">${ar?"â ï¸ ÙÙÙØ© ÙØ±ÙØ± ÙØ°Ø§ Ø§ÙÙØ¹ÙÙ ØºÙØ± ÙØ­ÙÙØ¸Ø© ÙÙ Ø¨ÙØ§ÙØ§Øª Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ©Ø ÙÙÙ ØªØ¸ÙØ± ÙÙ Ø§ÙØ¨Ø±ÙØ¯ Ø¥ÙØ§ Ø¥Ø°Ø§ ÙØªØ¨ØªÙØ§ ÙÙØ§. ÙØ§ ØªÙØªØ¨Ù ÙÙØ¶ÙÙÙÙ ÙÙ ÙØµ Ø§ÙØ¨Ø±ÙØ¯ ÙÙØ·Ø ÙÙØ§ ÙÙØ­ÙØ¸ ÙÙ ÙØ§Ø¹Ø¯Ø© Ø§ÙØ¨ÙØ§ÙØ§ØªØ ÙÙÙÙØ³Ø­ ÙÙ Ø§ÙØ®Ø§ÙØ© Ø¨Ø¹Ø¯ Ø¶ØºØ· Ø¥Ø±Ø³Ø§Ù.":"â ï¸ This teacher's password is not saved in the academy records, so it will only appear in the email if you type it here. What you type is included in the email text only, is not saved to the database, and is cleared from this field after you press send."}</p>`:""}
          <div class="row">${mailBtn(tc.email,tconf.subject,tconf.emailText,ar?"Ø¥Ø±Ø³Ø§Ù Ø§ÙØ¨ÙØ§ÙØ§Øª ÙÙÙØ¹ÙÙ Ø¨Ø§ÙØ¨Ø±ÙØ¯":"Send the data to the teacher by email","teacher-mail-btn",true)}${waBtn(tc.phone,tconf.text,ar?"Ø¥Ø±Ø³Ø§Ù Ø§ÙØ¨ÙØ§ÙØ§Øª ÙÙÙØ¹ÙÙ Ø¹Ø¨Ø± ÙØ§ØªØ³Ø§Ø¨":"Send the data to the teacher on WhatsApp",true)}</div>
        </div>
        <div class="card" style="margin-top:10px"><strong>${ar?"âï¸ ØªØ£ÙÙØ¯ ÙÙØ·Ø§ÙØ¨":"âï¸ Confirmation to the student"}: ${esc(r.name)}</strong>
          <p dir="ltr">ð± ${r.whatsapp?esc(r.whatsapp):(ar?"ÙØ§ Ø±ÙÙ ÙØ³Ø¬Ù":"No number registered")}</p>
          <p dir="ltr">âï¸ ${r.email?esc(r.email):(ar?"ÙØ§ ÙÙØ¬Ø¯ Ø¨Ø±ÙØ¯ ÙØ³Ø¬Ù":"No email registered")}</p>
          <div class="row">${r.whatsapp?waBtn(r.whatsapp,msg,ar?"Ø¥Ø±Ø³Ø§Ù ØªØ£ÙÙØ¯ ÙØ§ØªØ³Ø§Ø¨ ÙÙØ·Ø§ÙØ¨":"Send WhatsApp confirmation to student"):""}${r.email?mailBtn(r.email,conf.subject,msg,ar?"Ø¥Ø±Ø³Ø§Ù Ø§ÙØªØ£ÙÙØ¯ ÙÙØ·Ø§ÙØ¨ Ø¨Ø§ÙØ¨Ø±ÙØ¯":"Send email confirmation to student"):""}</div>
        </div>`;
      const passInput=out.querySelector(".teacher-pass-input"), teacherMail=out.querySelector(".teacher-mail-btn");
      if(passInput&&teacherMail){ const syncTeacherMail=()=>{ const m=teacherAssignMsg(r,teacherWhen,"",tc.name||teacherName2,contactMethod,{username:tc.username,password:passInput.value});
          teacherMail.href=`mailto:${tc.email}?subject=${encodeURIComponent(m.subject)}&body=${encMsg(m.emailText)}`; };
        passInput.addEventListener("input",syncTeacherMail);
        teacherMail.addEventListener("click",()=>setTimeout(()=>{ passInput.value=""; syncTeacherMail(); },0)); }
    }catch(err){ if(submitBtn) submitBtn.disabled=false;
      out.innerHTML=`<p class="error">â ï¸ ${lang==="ar"?"ÙÙ ÙÙØªÙÙ ØªØ­ÙÙÙ Ø§ÙØ·Ø§ÙØ¨ ÙÙÙØ¹ÙÙ: ":"The student was not assigned to the teacher: "}${esc(err.message)}</p>`; } });
  const db=$("#dataBtn"); if(db) db.onclick=()=>{ const c=$("#recordsCard"); c.classList.toggle("hidden"); if(!c.classList.contains("hidden")) c.scrollIntoView({behavior:"smooth"}); };
  document.querySelectorAll("[data-copy-rec]").forEach(b=>b.onclick=async()=>{ const [n,u,pw,ph]=b.dataset.copyRec.split("|");
    await navigator.clipboard.writeText(`${t().brand}\n${location.href}\n${t().fullName}: ${n}\n${t().username}: ${u}\n${t().password}: ${u.role==="admin"?`<span class="muted">â</span>`:savedPw(u)?`<b dir="ltr">${esc(savedPw(u))}</b>`:`<span class="muted">${lang==="ar"?"ØºÙØ± ÙØ­ÙÙØ¸":"Not saved"}</span>`}\n${t().phone}: ${ph}`); b.textContent=t().copied; });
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
      if(!String(f.get("full_name")||"").trim()){ $("#createError").textContent=ar?"Ø§ÙØªØ¨ Ø§Ø³Ù Ø§ÙÙØ¹ÙÙ Ø£ÙÙÙØ§":"Enter the teacher's name first"; return; }
      if(String(f.get("password")||"")!==String(f.get("password")||"").trim()){ $("#createError").textContent=ar?"ÙÙ Ø£ÙÙ Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù Ø£Ù Ø¢Ø®Ø±Ù ÙØ³Ø§ÙØ© â Ø§Ø­Ø°ÙÙØ§ ÙÙØªÙÙÙ Ø§ÙÙØ¹ÙÙ ÙÙ Ø§ÙØ¯Ø®ÙÙ":"The password has a leading/trailing space â remove it so the teacher can sign in with it"; return; }
      if(String(f.get("password")||"").length<8){ $("#createError").textContent=ar?"ÙØ¬Ø¨ Ø£Ù ÙØªÙÙÙ Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù ÙÙ 8 Ø®Ø§ÙØ§Øª Ø¹ÙÙ Ø§ÙØ£ÙÙ â Ø£Ù Ø§Ø¶ØºØ· Â«ØªÙÙÙØ¯ ÙÙÙØ© Ø³Ø±Â»":"The password must be at least 8 characters â or press âGenerate passwordâ"; return; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ $("#createError").textContent=ar?"Ø§ÙØªØ¨ Ø¨Ø±ÙØ¯ Ø§ÙÙØ¹ÙÙ Ø¨Ø´ÙÙ ØµØ­ÙØ­Ø ÙØ«Ù name@example.com â Ø³ÙÙØ¶Ø§Ù ØªÙÙØ§Ø¦ÙÙØ§ ÙØªØ±Ø³Ù Ø¥ÙÙÙ":"Enter a valid teacher email, like name@example.com â it is saved automatically so you can send to it"; return; }
      const digits=String(phone||"").replace(/[^0-9]/g,"");
      if(!phone||digits.length<8||digits.length>15){ $("#createError").textContent=ar?"Ø§ÙØªØ¨ Ø±ÙÙ ÙØ§ØªØ³Ø§Ø¨ Ø§ÙÙØ¹ÙÙ Ø¨Ø´ÙÙ ØµØ­ÙØ­ ÙØ§Ø®ØªØ± Ø±ÙØ² Ø§ÙØ¯ÙÙØ© â Ø³ÙÙØ¶Ø§Ù ØªÙÙØ§Ø¦ÙÙØ§ ÙØªØ±Ø³Ù Ø¥ÙÙÙ":"Enter a valid teacher WhatsApp number and choose the country code â it is saved automatically so you can send to it"; return; }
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
    if(payload.role==="student"&&payload.status==="trial"&&!payload.teacher_id){ $("#createError").textContent="Ø§Ø®ØªØ± Ø§ÙÙØ¹ÙÙ Ø£ÙÙÙØ§ ÙÙÙØ­Ø§Ù Ø¥ÙÙÙ Ø§ÙØ·Ø§ÙØ¨ Ø§ÙØªØ¬Ø±ÙØ¨Ù ÙÙØ¸ÙØ± Ø¹ÙØ¯Ù"; return; }
    try{ const createdAcc=await createAccount(payload);
      if(!DEMO&&payload.role==="student"&&createdAcc?.student_id){ const {error:linkErr}=await sb.from("students").update({status:payload.status,teacher_id:payload.teacher_id,contact_method:payload.contact_method||null,contact_email:payload.contact_email||null,contact_phone:payload.contact_phone||null}).eq("id",createdAcc.student_id); if(linkErr) throw new Error("ØªÙ Ø¥ÙØ´Ø§Ø¡ Ø§ÙØ­Ø³Ø§Ø¨ ÙÙÙ ØªØ¹Ø°ÙØ±Øª Ø¥Ø­Ø§ÙØªÙ ÙÙÙØ¹ÙÙ: "+linkErr.message); }
      if(!DEMO){ try{ await sb.from("account_records").insert({full_name:payload.full_name,username:payload.username,password:payload.password,phone:payload.phone,role:payload.role}) /* v85: password saved in the admin-only record so Â«ÙØ³Ø® Ø¨ÙØ§ÙØ§ØªÂ» can copy and show it later (Abu Aisha's request) */; }catch(_){}
        /* v79: the teacher's email/WhatsApp must land on profiles (what
           resolveTeacherContact reads first) even when the edge function
           returns no profile_id â fall back to lookup by username. */
        let profileId=createdAcc?.profile_id||null;
        if(!profileId&&(payload.email||payload.phone)){ try{ const {data:prof}=await sb.from("profiles").select("id").eq("username",payload.username).maybeSingle(); profileId=prof?.id||null; }catch(_){} }
        if(profileId&&(payload.email||payload.phone)){ const patch={}; if(payload.phone) patch.phone=payload.phone; if(payload.email) patch.email=payload.email;
          const {error:profErr}=await sb.from("profiles").update(patch).eq("id",profileId);
          if(profErr&&payload.role==="teacher") throw new Error((ar?"ØªÙ Ø¥ÙØ´Ø§Ø¡ Ø­Ø³Ø§Ø¨ Ø§ÙÙØ¹ÙÙØ ÙÙÙ ØªØ¹Ø°ÙØ± Ø­ÙØ¸ Ø§ÙØ¨Ø±ÙØ¯/Ø§ÙÙØ§ØªØ³Ø§Ø¨ ÙÙ Ø¨ÙØ§ÙØ§ØªÙ: ":"Teacher account created, but saving the email/WhatsApp to the teacher's record failed: ")+profErr.message); } }
      const card=$("#loginCard"); card.classList.remove("hidden");
      /* v82: the success card stays visible until Abu Aisha closes it
         himself â no auto re-render that hides it before copying.
         v85: the password is also saved in the admin-only record. */
      const cardText=t().brand+"\n\n"+msgBlock(ar?"Ø¨ÙØ§ÙØ§Øª Ø§ÙØ­Ø³Ø§Ø¨":"Account data",[
        [payload.role==="student"?(ar?"Ø§Ø³Ù Ø§ÙØ·Ø§ÙØ¨":"Student name"):(ar?"Ø§Ø³Ù Ø§ÙÙØ¹ÙÙ":"Teacher name"),payload.full_name],
        [ar?"Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù ÙÙØ¯Ø®ÙÙ (Ø£Ù Ø¨Ø±ÙØ¯Ù Ø§ÙØ¥ÙÙØªØ±ÙÙÙ)":"Login username (or your email)",payload.username],
        [ar?"Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù":"Password",payload.password],
        ...(payload.role==="teacher"?[[ar?"Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ":"Email",payload.email||""],[ar?"ÙØ§ØªØ³Ø§Ø¨":"WhatsApp",payload.phone||""]]:[]),
        [ar?"Ø±Ø§Ø¨Ø· Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ©":"Academy link","https://rattilquranacademy.pages.dev/"]]);
      card.innerHTML=`<div class="card"><strong>â ${ar?"ØªÙ Ø¥ÙØ´Ø§Ø¡ Ø§ÙØ­Ø³Ø§Ø¨":"Account created"} â ${t().loginCard}</strong><br>${ar?"Ø§ÙØ§Ø³Ù":"Name"}: <b>${esc(payload.full_name)}</b><br>${t().username}: <b dir="ltr">${esc(payload.username)}</b><br>${ar?"Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù":"Password"}: <b dir="ltr">${esc(payload.password)}</b>${payload.role==="teacher"?`<br>${ar?"Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙ":"Email"}: <b dir="ltr">${esc(payload.email||"")}</b><br>${ar?"ÙØ§ØªØ³Ø§Ø¨":"WhatsApp"}: <b dir="ltr">${esc(payload.phone||"")}</b><br><span class="muted">${ar?"Ø£ÙØ¶ÙÙØª ØªÙÙØ§Ø¦ÙÙØ§ Ø¥ÙÙ Ø¨ÙØ§ÙØ§Øª Ø§ÙÙØ¹ÙÙ â Ø³ØªØ¬Ø¯ÙØ§ Ø¬Ø§ÙØ²Ø© ÙÙ Â«Ø¥Ø±Ø³Ø§Ù Ø§ÙØ¨ÙØ§ÙØ§Øª ÙÙÙØ¹ÙÙÂ» Ø¹ÙØ¯ ØªØ­ÙÙÙ Ø·Ø§ÙØ¨ Ø¥ÙÙÙØ ÙÙÙ Ø²Ø± Â«ÙØ³Ø® Ø¨ÙØ§ÙØ§ØªÂ» Ø¨Ø¬Ø§ÙØ¨ Ø§ÙÙØ¹ÙÙ ÙÙ Â«ÙØ§Ø¹Ø¯Ø© Ø¨ÙØ§ÙØ§Øª Ø§ÙÙØ¹ÙÙÙÙ ÙØ§ÙØ·ÙØ§Ø¨Â». Ø­ÙÙØ¸ Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù ÙÙ Ø¨ÙØ§ÙØ§Øª Ø§ÙØªØ³Ø¬ÙÙ ÙØ¯Ù Ø§ÙØ¥Ø¯Ø§Ø±Ø©Ø ÙØ²Ø± Â«ÙØ³Ø® Ø¨ÙØ§ÙØ§ØªÂ» Ø¨Ø¬Ø§ÙØ¨ Ø§ÙÙØ¹ÙÙ ÙÙØ³Ø®Ù ÙÙØ¸ÙØ±Ù ÙÙ Ø£Ù ÙÙØª.":"Saved automatically to the teacher's record â ready in âSend the data to the teacherâ, and the âCopy dataâ button beside the teacher copies and shows the password any time."}</span>`:""}<br>
      <span class="row"><button type="button" class="btn small gold" id="copyCard">ð ${ar?"ÙØ³Ø® Ø¨ÙØ§ÙØ§Øª":"Copy data"}</button>${payload.role==="teacher"&&payload.email?`<a class="send-ic" aria-label="${ar?"Ø¥Ø±Ø³Ø§Ù Ø§ÙØ¨ÙØ§ÙØ§Øª ÙÙÙØ¹ÙÙ Ø¨Ø§ÙØ¨Ø±ÙØ¯":"Send data to teacher by email"}" href="mailto:${esc(payload.email)}?subject=${encodeURIComponent(ar?"Ø¨ÙØ§ÙØ§Øª Ø­Ø³Ø§Ø¨Ù ÙÙ Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù":"Your Rattil Quran Academy account")}&body=${encMsg(cardText)}">${sendIc("mail",ar?"ÙÙÙØ¹ÙÙ":"Teacher")}</a>`:""}${payload.role==="teacher"&&payload.phone?`<a class="send-ic" aria-label="${ar?"Ø¥Ø±Ø³Ø§Ù Ø§ÙØ¨ÙØ§ÙØ§Øª ÙÙÙØ¹ÙÙ Ø¹Ø¨Ø± ÙØ§ØªØ³Ø§Ø¨":"Send data to teacher on WhatsApp"}" target="_blank" rel="noopener" href="https://wa.me/${String(payload.phone).replace(/[^0-9]/g,"")}?text=${encMsg(cardText)}">${sendIc("wa",ar?"ÙÙÙØ¹ÙÙ":"Teacher")}</a>`:""}<button type="button" class="btn small" id="closeLoginCard">${ar?"ØªÙ â Ø¥ØºÙØ§Ù":"Done â close"}</button></span></div>`;
      card.scrollIntoView({behavior:"smooth",block:"center"});
      $("#copyCard").onclick=async()=>{ try{ await navigator.clipboard.writeText(cardText); }
        catch(_){ const ta=document.createElement("textarea"); ta.value=cardText; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(__){} ta.remove(); }
        $("#copyCard").textContent=ar?"ØªÙ Ø§ÙÙØ³Ø® â":"Copied â"; };
      $("#closeLoginCard").onclick=()=>{ card.classList.add("hidden"); card.innerHTML=""; renderPortal(); };
    }catch(err){ $("#createError").textContent=err.message; } };
}


/* ---------- ready confirmation messages (manual send, student site language) ---------- */
function trialMeta(r){ const m=String((r&&r.message)||"");
  const grab=l=>{const h=m.match(new RegExp("^"+l+":\\s*(.+)$","mi"));const v=h?h[1].trim():"";return v&&v!=="-"?v:"";};
  const site=(r&&r.site_language)||grab("Site language")||grab("ÙØºØ© Ø§ÙÙÙÙØ¹");
  const study=(r&&r.study_language)||grab("Study language")||grab("ÙØºØ© Ø§ÙØ¯Ø±Ø§Ø³Ø©");
  return {contactMethod:methodOf(r&&r.contact_method)||methodOf(grab("Contact method")),
    siteLang:/^ar/i.test(site)?"ar":"en",
    studyLang:/^(ar|arabic|Ø¹Ø±Ø¨Ù)/i.test(study)?"ar":(/^(en|english|Ø¥ÙØ¬ÙÙØ²Ù)/i.test(study)?"en":""),
    preferredTimes:grab("Class appointment")||grab("Preferred times"),timezone:grab("Timezone"),
    notes:(()=>{const h=m.match(/^Notes:\s*([\s\S]*)$/mi);return h?h[1].trim():"";})()}; }
async function resolveTeacherContact(teacherId,fallbackName){
  /* The teacher's own registered contact data only â never site settings/admin. */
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
    [ar?"Ø§ÙØ·Ø§ÙØ¨":"Student",r.name||""],
    ...(r.age?[[ar?"Ø§ÙØ¹ÙØ±":"Age",String(r.age)]]:[]),
    ...(r.course?[[ar?"Ø§ÙØ¯ÙØ±Ø© / ÙÙØ¶ÙØ¹ Ø§ÙØ­ØµØ©":"Course / class topic",r.course]]:[]),
    ...(r.country?[[ar?"Ø§ÙØ¨ÙØ¯":"Country",r.country]]:[]),
    [ar?"ÙÙØ¹Ø¯ Ø§ÙØ­ØµØ©":"Date & time",when],
    [ar?"Ø§ÙÙØ¯Ø©":"Duration",ar?"30 Ø¯ÙÙÙØ©":"30 minutes"],
    [ar?"ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ":"Contact method",method],
    ...(room?[[ar?"Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ©":"Class link",room]]:[]),
    [ar?"Ø§ÙÙØ¹ÙÙ":"Teacher",teacherName||""],
  ];
  const loginRows=[
    ...(cred.username?[[ar?"Ø§Ø³Ù ÙØ³ØªØ®Ø¯Ù Ø§ÙÙØ¹ÙÙ":"Teacher username",cred.username]]:[]),
    [ar?"Ø±Ø§Ø¨Ø· Ø§ÙØ£ÙØ§Ø¯ÙÙÙØ©":"Academy link","https://rattilquranacademy.pages.dev/"],
  ];
  const rows=[...baseRows,...loginRows];
  /* v77 (Abu Aisha, 2026-12-28 17:41): the data that actually reaches
     the teacher must itself be a formatted table, not only the admin
     preview. mailto/wa.me are plain text (no HTML table), so the
     message carries a fixed-width text table: a clean frame, a
     header row, and Â«label â valueÂ» rows with the label column
     padded to one width and long values wrapped under the value
     column (URLs/long tokens are never broken). WhatsApp gets the
     table in a monospace block so the columns line up; email keeps
     the same frame without backticks. Arabic lines start with a
     right-to-left mark so label â value order survives in plain
     text. Honest limit: in a proportional email font the pipes may
     not align perfectly â the frame and row order still read as a
     table on mobile. */
  const head=ar?`Ø§ÙØ³ÙØ§Ù Ø¹ÙÙÙÙ ${teacherName||""}Ø Ø£ÙØ³ÙØ¯Øª Ø¥ÙÙÙ Ø­ØµØ© ØªØ¬Ø±ÙØ¨ÙØ© â`:`Assalamu alaikum ${teacherName||""}, a new trial class is yours â`;
  const short=[[ar?"Ø§ÙØ·Ø§ÙØ¨":"Student",(r.name||"")+(r.age?` (${r.age} ${ar?"Ø³ÙØ©":"years"})`:"")],[ar?"Ø§ÙØ¯ÙØ±Ø©":"Course",r.course],[ar?"Ø§ÙÙÙØ¹Ø¯":"Time",when],[ar?"ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ":"Contact method",method],[ar?"Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ©":"Class link",room]];
  const next=room?"":(ar?`\n\nØ£Ø¶Ù Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ© ÙÙ ØµÙØ­ØªÙ ÙØ£Ø±Ø³ÙÙ Ø¥ÙÙ Ø§ÙØ·Ø§ÙØ¨.`:`\n\nAdd the class link from your page and send it to the student.`);
  const block=list=>msgBlock(ar?"Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù":"Rattil Quran Academy",list);
  const text=`${head}\n\n${block(short)}${next}`;
  const emailText=`${head}\n\n${block([...short,[ar?"Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù":"Username",cred.username],[ar?"ÙÙÙØ© Ø§ÙØ³Ø±":"Password",cred.password],[ar?"Ø§ÙÙÙÙØ¹":"Website","https://rattilquranacademy.pages.dev/"]])}${next}`;
  return {subject:ar?"Ø¥Ø³ÙØ§Ø¯ Ø­ØµØ© ØªØ¬Ø±ÙØ¨ÙØ© Ø¬Ø¯ÙØ¯Ø© â Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù":"New trial class assigned â Rattil Quran Academy",
    text,emailText,rows};
}
function bookingConfirmMsg(r){ const mt=trialMeta(r), times=mt.preferredTimes, m=mt.contactMethod?methodName(mt.contactMethod):"";
  if(mt.siteLang==="ar") return {subject:"ØªÙ Ø­Ø¬Ø² Ø­ØµØªÙ Ø§ÙØªØ¬Ø±ÙØ¨ÙØ© â Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù",text:
`Ø§ÙØ³ÙØ§Ù Ø¹ÙÙÙÙ ${r.name||""}Ø Ø§Ø³ØªÙÙÙØ§ Ø­Ø¬Ø² Ø­ØµØªÙ Ø§ÙØªØ¬Ø±ÙØ¨ÙØ© â

${msgBlock("Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù",[["Ø§ÙÙÙØª Ø§ÙØ°Ù Ø§Ø®ØªØ±ØªÙ",times],["ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ",m]])}

Ø³ÙØ±Ø³Ù Ø¥ÙÙÙ Ø§ÙÙÙØ¹Ø¯ Ø§ÙÙØ¤ÙØ¯ ÙØ§Ø³Ù Ø§ÙÙØ¹ÙÙ ÙØ±ÙØ¨ÙØ§Ø Ø¥Ù Ø´Ø§Ø¡ Ø§ÙÙÙ.`};
  return {subject:"Your free trial class is booked â Rattil Quran Academy",text:
`Assalamu alaikum ${r.name||""}, we received your free trial booking â

${msgBlock("Rattil Quran Academy",[["Your chosen time",times],["Contact method",m]])}

We will send you the confirmed time and your teacher's name soon, in sha Allah.`}; }
function assignmentConfirmMsg(r,when,username,password,room,teacherName,contactMethod){ const mt=trialMeta(r), method=methodName(methodOf(contactMethod))||"Google Meet";
  if(mt.siteLang==="ar") return {subject:"ØªÙ ØªØ£ÙÙØ¯ ÙÙØ¹Ø¯ Ø­ØµØªÙ Ø§ÙØªØ¬Ø±ÙØ¨ÙØ© â Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù",text:
`Ø§ÙØ³ÙØ§Ù Ø¹ÙÙÙÙ ${r.name||""}Ø ØªØ£ÙØ¯ ÙÙØ¹Ø¯ Ø­ØµØªÙ Ø§ÙØªØ¬Ø±ÙØ¨ÙØ© â

${msgBlock("Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù",[["Ø§ÙÙÙØ¹Ø¯",when],["Ø§ÙÙØ¹ÙÙ",teacherName],["Ø±Ø§Ø¨Ø· Ø§ÙØ­ØµØ©",room||`ÙØµÙÙ Ø±Ø§Ø¨Ø· ${method} ÙØ¨Ù Ø§ÙØ­ØµØ©`],["Ø§ÙÙÙÙØ¹",location.origin+location.pathname],["Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù",username],["Ø§ÙØ±ÙÙ Ø§ÙØ³Ø±Ù",password]])}`};
  return {subject:"Your free trial class is confirmed â Rattil Quran Academy",text:
`Assalamu alaikum ${r.name||""}, your free trial class is confirmed â

${msgBlock("Rattil Quran Academy",[["Time",when],["Teacher",teacherName],["Class link",room||`Your ${method} link arrives before the class`],["Website",location.origin+location.pathname],["Username",username],["Password",password]])}`}; }

/* Mandatory contact-method choice (Meet/Zoom only): as soon as the
   student picks one, tell them the class link will be sent by email. */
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
  const names={"Student gender":ar?"Ø§ÙØ¬ÙØ³":"Gender","Class appointment":ar?"Ø§ÙÙÙØ¹Ø¯ Ø§ÙÙØ·ÙÙØ¨":"Preferred time","Country of origin":ar?"Ø¨ÙØ¯ Ø§ÙØ£ØµÙ":"Country of origin"};
  const lines=String(msg||"").replace(/\nNotes:[\s\S]*$/,"").split("\n").filter(l=>!/^(Country of residence|Contact method|Site language):/.test(l))
    .map(l=>{ const m=l.match(/^([^:]+):\s*(.*)$/); if(!m||!names[m[1]]) return esc(l); const v=!ar&&m[1]==="Student gender"?(m[2]==="Ø£ÙØ«Ù"?"Female":"Male"):m[2]; return `${names[m[1]]}: <bdi>${esc(v)}</bdi>`; }).filter(Boolean);
  return lines.length?`<p>${lines.join("<br>")}</p>`:""; }
function trialDetails(f,form){ const notes=String(f.get("notes")||"").trim();
  return [`Country of residence: ${f.get("residence_country")||"-"}`,
 `Student gender: ${f.get("student_gender")==="female"?"Ø£ÙØ«Ù":"Ø°ÙØ±"}`,
 ...(f.get("origin_country")?[`Country of origin: ${f.get("origin_country")}`]:[]),
`Contact method: ${methodName(methodOf(f.get("contact_method")))||"-"}`,`Site language: ${lang}`,`Class appointment: ${f.get("times")||"-"}`,
 ...(notes?[`Notes: ${notes}`]:[])].join("\n"); }
function trialText(){ const form=$("#trialForm"); const f=new FormData(form); const ar=lang==="ar";
  const notes=String(f.get("notes")||"").trim();
  return (ar?"Ø§ÙØ³ÙØ§Ù Ø¹ÙÙÙÙØ Ø£Ø±ÙØ¯ Ø­ØµØ© ØªØ¬Ø±ÙØ¨ÙØ© ÙØ¬Ø§ÙÙØ©.":"Assalamu alaikum, I would like a free trial class.")+"\n\n"+msgBlock(ar?"Ø·ÙØ¨Ù":"My request",[
    [ar?"Ø§ÙØ§Ø³Ù":"Name",f.get("name")],[ar?"Ø§ÙØ¬ÙØ³":"Gender",f.get("student_gender")==="female"?(ar?"Ø£ÙØ«Ù":"Female"):(ar?"Ø°ÙØ±":"Male")],[ar?"Ø§ÙØ¹ÙØ±":"Age",f.get("age")],[ar?"Ø§ÙØ¨ÙØ¯":"Country",f.get("residence_country")],
    [ar?"ÙØ§ØªØ³Ø§Ø¨":"WhatsApp",fullPhone(form,"whatsapp")],[ar?"ÙØ§ØªØ³Ø§Ø¨ ÙÙÙ Ø§ÙØ£ÙØ±":"Parent WhatsApp",fullPhone(form,"parent_whatsapp")],
    [ar?"Ø§ÙØ¨Ø±ÙØ¯":"Email",f.get("email")],[ar?"Ø§ÙØ¯ÙØ±Ø©":"Course",f.get("course")],[ar?"Ø§ÙÙÙØ¹Ø¯ Ø§ÙÙÙØ§Ø³Ø¨":"Preferred time",f.get("times")],
    [ar?"ÙØ³ÙÙØ© Ø§ÙØªÙØ§ØµÙ":"Contact method",methodName(methodOf(f.get("contact_method")))],[ar?"Ø§ÙÙØ¹ÙÙ":"Teacher",f.get("teacher_gender")==="male"?(ar?"ÙØ¹ÙÙ":"Male"):f.get("teacher_gender")==="female"?(ar?"ÙØ¹ÙÙØ©":"Female"):""]]); }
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
  try{ await saveTrial(); }catch(err){ $("#trialNote").textContent=(lang==="ar"?"ØªØ¹Ø°ÙØ± Ø­ÙØ¸ Ø§ÙØ­Ø¬Ø²: ":"Could not save your booking: ")+err.message; trialSending=false; return; }
  const url=`https://wa.me/${CFG.WHATSAPP}?text=${encMsg(trialText())}`;
  window.open(url,"_blank");
  const again=document.createElement("a"); again.className="btn outline"; again.href=url; again.target="_blank"; again.rel="noopener";
  again.textContent=lang==="ar"?"ÙÙ ÙÙÙØªØ­ ÙØ§ØªØ³Ø§Ø¨Ø Ø§Ø¶ØºØ· ÙÙØ§":"WhatsApp did not open? Tap here";
  $("#trialNote").append(document.createElement("br"),again);
  clearSentForm(e.target); trialSending=false; };
$("#trialEmail").onclick=async()=>{ if(!$("#trialForm").reportValidity()) return;
  let saved=true; try{ await saveTrial(); }catch(err){ saved=false; console.warn(err); }
  location.href=brandHref(`mailto:${CFG.EMAIL}?subject=${encodeURIComponent(lang==="ar"?"Ø·ÙØ¨ Ø­ØµØ© ØªØ¬Ø±ÙØ¨ÙØ© ÙØ¬Ø§ÙÙØ© â Ø£ÙØ§Ø¯ÙÙÙØ© Ø±ØªÙ Ø§ÙÙØ±Ø¢Ù":"Free trial class â Rattil Quran Academy")}&body=${encMsg(trialText())}`);
  if(saved) clearSentForm($("#trialForm")); };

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
    note.innerHTML=`<div class="card"><strong>${t().subDone}</strong><br><a class="btn outline" href="${url}" target="_blank" rel="noopener">${lang==="ar"?"ÙÙ ÙÙÙØªØ­ ÙØ§ØªØ³Ø§Ø¨Ø Ø§Ø¶ØºØ· ÙÙØ§":"WhatsApp did not open? Tap here"}</a></div>`;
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
      throw new Error(lang==="ar"?"Ø§ÙÙØ£ Ø§ÙØ®Ø§ÙØ§Øª Ø§ÙØ³Ø¨Ø¹ ÙÙÙØ§: Ø§ÙØ§Ø³ÙØ Ø§ÙØ¨Ø±ÙØ¯ Ø§ÙØ¥ÙÙØªØ±ÙÙÙØ ÙØ§ØªØ³Ø§Ø¨Ø Ø§ÙØ´ÙØ§Ø¯Ø§Øª ÙØ§ÙØ¯ÙØ±Ø§ØªØ Ø§ÙØ¹ÙØ±Ø Ø§ÙÙØ¤ÙÙØ Ø§ÙØ¥Ø¬Ø§Ø²Ø©.":"Please fill in all seven fields: name, email, WhatsApp, certificates & courses, age, qualification, and Ijazah.");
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
     must never stop session restore â that previously left a signed-in
     admin looking signed out after every reload. */
  try{ applyLang(); }catch(_){}
  try{ if(!VIEW_AS) showPhoto(); }catch(_){}
  /* Restore the session before loading settings: a settings query first
     races Supabase auth initialization and can make getSession() miss
     the stored session, showing the public page as if signed out. */
  try{ await restoreSession(); }catch(_){}
  try{ if(VIEW_AS) await enterViewAs(); else if(me) resumeView(); else showPublic(); }catch(_){ if(VIEW_AS) document.body.textContent=""; }
  try{ loadSettings(); }catch(_){}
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
  if("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js?v=91").catch(()=>{});
  const sel=document.getElementById("readerSurah"); if(!sel) return;
  loadSurahList();
  document.getElementById("toggleTrans").onclick=()=>{showTrans=!(showTrans??lang!=="ar");renderReader();};
  document.getElementById("toggleTranslit").onclick=()=>{showTranslit=!(showTranslit??lang!=="ar");renderReader();};
  document.getElementById("fontPlus").onclick=()=>{readerFont=Math.min(48,readerFont+3);renderReader();};
  document.getElementById("fontMinus").onclick=()=>{readerFont=Math.max(20,readerFont-3);renderReader();};
  document.querySelectorAll(".quiz-opt").forEach(b=>b.onclick=()=>{
    document.getElementById("quizMsg").textContent=b.dataset.ok==="1"?say("Correct! Baa â one dot below. Well done."):say("Try again â look at the dots under the letter.");});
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
    recSay("Allow microphone access when your browser asksâ¦");
    try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      rec=new MediaRecorder(stream); chunks=[];
      rec.ondataavailable=e=>chunks.push(e.data);
      rec.onstop=()=>{const blob=new Blob(chunks,{type:"audio/webm"});const url=URL.createObjectURL(blob);
        document.getElementById("recAudio").src=url;
        const dl=document.getElementById("recDownload"); dl.href=url; dl.classList.remove("hidden");
        stream.getTracks().forEach(t=>t.stop()); recSay("Recording ready â listen above, or download it and send it to your teacher.");};
      rec.start(); rs.disabled=true; rp.disabled=false; recSay("Recordingâ¦ tap Stop when you finish.");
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
    box.innerHTML=`<p><strong>Money in:</strong> $${inn.toFixed(2)} Â· <strong>Paid out to teachers:</strong> $${out.toFixed(2)} Â· <strong>Balance:</strong> $${(inn-out).toFixed(2)}</p>
    <p><strong>Due within 7 days / overdue:</strong> ${soon.length}</p>
    <p><strong>Teacher pay systems:</strong> ${(settings||[]).map(x=>`${x.pay_type} = ${x.pay_value}`).join(" Â· ")||"none set yet"}</p>
    ${(rows||[]).slice(0,10).map(r=>`<div data-fin-row>${r.record_type==="student_payment"?"â¬ In":"â¬ Out"} $${Number(r.amount).toFixed(2)} â ${esc(r.note||"")} ${r.due_date?"Â· due "+r.due_date:""} <button type="button" class="btn small" style="background:#B3261E;color:#fff" data-delete-fin="${esc(r.id)}">ð ${lang==="ar"?"Ø­Ø°Ù":"Delete"}</button></div>`).join("")}`;
    box.querySelectorAll("[data-delete-fin]").forEach(b=>b.onclick=async()=>{
      const ar=lang==="ar";
      if(!b.dataset.armed){ b.dataset.armed="1"; b.textContent=ar?"â  Ø§Ø¶ØºØ· ÙØ±Ø© Ø£Ø®Ø±Ù ÙÙØ­Ø°Ù Ø§ÙÙÙØ§Ø¦Ù":"â  Click again to delete permanently";
        setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.textContent="ð "+(ar?"Ø­Ø°Ù":"Delete"); } },5000); return; }
      delete b.dataset.armed; b.disabled=true; b.textContent=ar?"Ø¬Ø§Ø±Ù Ø§ÙØ­Ø°Ùâ¦":"Deletingâ¦";
      try{
        const {data:del,error}=await sb.from("finance_records").delete().eq("id",b.dataset.deleteFin).select();
        if(error) throw error;
        if(!del||!del.length) throw new Error(ar?"ÙÙ ÙØªÙ Ø§ÙØ­Ø°Ù: ÙØ§ ØµÙØ§Ø­ÙØ© Ø£Ù Ø§ÙØ³Ø¬Ù ØºÙØ± ÙÙØ¬ÙØ¯":"Not deleted: no permission or record not found");
        loadFinance();
      }catch(err){ b.disabled=false; b.textContent="ð "+(ar?"Ø­Ø°Ù":"Delete"); alert((ar?"ØªØ¹Ø°ÙØ± Ø­Ø°Ù Ø³Ø¬Ù Ø§ÙÙØ§ÙÙØ©: ":"Could not delete finance record: ")+err.message); }
    });
  }catch(e){ box.textContent="Finance tables are being set up."; }
}
document.addEventListener("click",async e=>{
  const cp=e.target.closest&&e.target.closest("[data-copy-link-msg]");
  if(cp){ const text=decodeURIComponent(cp.dataset.copyLinkMsg||"");
    try{ await navigator.clipboard.writeText(text); }
    catch(_){ const ta=document.createElement("textarea"); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(__){} ta.remove(); }
    const old=cp.textContent; cp.textContent=lang==="ar"?"ØªÙ Ø§ÙÙØ³Ø® â":"Copied â"; setTimeout(()=>{cp.textContent=old;},2000); return; }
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
    const el=document.querySelector(`[data-admin-sec="${k}"]`); if(el) el.scrollIntoView({behavior:"smooth",block:"start"});
    return; }
  if(e.target.id==="dueCalc"){
    const lessons=Number(document.getElementById("dueLessons").value||0), mins=Number(document.getElementById("dueMins").value||30);
    const paid=Number(document.getElementById("duePaid").value||0), ded=Number(document.getElementById("dueDeduct").value||0);
    const type=document.getElementById("payType").value, val=Number(document.getElementById("payValue").value||0);
    let gross= type==="percent" ? paid*val/100 : type==="fixed_lesson" ? lessons*val : val;
    const net=Math.max(0,gross-ded), hours=(lessons*mins/60).toFixed(1);
    document.getElementById("dueResult").innerHTML=`Ø¹Ø¯Ø¯ Ø§ÙØ³Ø§Ø¹Ø§Øª ÙØ°Ø§ Ø§ÙØ´ÙØ±: <strong>${hours} Ø³Ø§Ø¹Ø©</strong> (${lessons} Ø­ØµØ©) Â· Ø§ÙÙØ³ØªØ­Ù ÙØ¨Ù Ø§ÙØ®ØµÙ: <strong>$${gross.toFixed(2)}</strong> Â· Ø®ØµÙÙØ§Øª: <strong>$${ded.toFixed(2)}</strong> (${esc(document.getElementById("dueReason").value)}) Â· <strong>Ø§ÙØµØ§ÙÙ Ø§ÙÙØ³ØªØ­Ù: $${net.toFixed(2)}</strong>`;
    const amt=document.getElementById("finAmount"); if(amt) amt.value=net.toFixed(2);
    const note=document.getElementById("finNote"); if(note) note.value=`${lessons} lessons Â· ${hours}h Â· deduct $${ded} (${document.getElementById("dueReason").value})`;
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
  g.innerHTML=HOME_NAV.map(([ic,ar,en,id])=>`<button type="button" class="card" data-home-nav="${id}" style="text-align:center;cursor:pointer;font-size:18px"><img src="${ic}" alt="" style="width:100%;height:130px;object-fit:cover;border-radius:12px;margin-bottom:10px"><strong>${lang==="ar"?ar:en}${cardLight()}</strong></button>`).join("");
  /* v110: each button opens its own page showing only its content */
  const back=document.createElement("div"); back.className="panel-back hidden";
  back.innerHTML='<button type="button"><span class="b-en">\u2190 Back to menu</span><span class="b-ar">\u2192 Ø±Ø¬ÙØ¹ ÙÙÙØ§Ø¦ÙØ©</span></button>';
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
  {ar:"Ø³Ø¨Ø­Ø§Ù Ø§ÙÙÙ",en:"SubhanAllah",meaning:"Glory be to Allah"},
  {ar:"Ø§ÙØ­ÙØ¯ ÙÙÙ",en:"Alhamdulillah",meaning:"All praise is due to Allah"},
  {ar:"Ø§ÙÙÙ Ø£ÙØ¨Ø±",en:"Allahu Akbar",meaning:"Allah is the Greatest"},
  {ar:"Ø£Ø³ØªØºÙØ± Ø§ÙÙÙ",en:"Astaghfirullah",meaning:"I seek Allah's forgiveness"}
];
/* v116: the four adhkar run as one strip at the very top of the page, moving right to left. */
function syncAdhkar(){
  const box=document.getElementById("adhkarBox"); if(!box) return;
  const ar=lang==="ar";
  box.setAttribute("aria-label",ar?"Ø£Ø°ÙØ§Ø±":"Adhkar");
  const items=copy=>ADHKAR.map(d=>`<span class="adhkar-item"${copy?' aria-hidden="true"':""} dir="${ar?"rtl":"ltr"}">${ar?`<b>${d.ar}</b>`:`<b>${d.en}</b><small>${d.meaning}</small>`}</span><i aria-hidden="true">Û</i>`).join("");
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
