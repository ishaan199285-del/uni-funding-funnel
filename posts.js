const PLATFORMS = ["TikTok", "Instagram", "YouTube", "Facebook", "X", "LinkedIn", "WhatsApp"];
const WEEK = [{"date": "2026-12-22", "dow": "Tue 22 Dec", "angle": "No qualifications needed"}, {"date": "2026-12-23", "dow": "Wed 23 Dec", "angle": "2 days a week / 4 hours"}, {"date": "2026-12-24", "dow": "Thu 24 Dec", "angle": "Career change at 18-40"}, {"date": "2026-12-25", "dow": "Fri 25 Dec", "angle": "Parents & couples funding"}, {"date": "2026-12-26", "dow": "Sat 26 Dec", "angle": "Deadline urgency"}, {"date": "2026-12-27", "dow": "Sun 27 Dec", "angle": "Course showcase"}, {"date": "2026-12-28", "dow": "Mon 28 Dec", "angle": "Funding up to £11,000"}];
const POSTS = [
 {
  "id": "tue-tiktok",
  "date": "2026-12-22",
  "platform": "TikTok",
  "hook": "Two years of work beats three A-Levels. Here.",
  "body": "We take adults whose school years didn't go to plan. Two years of relevant work experience stands in for GCSEs and A-Levels on our funded two-year HND routes. Up to £11,000 towards tuition.\n\nTell us your job title in the comments and we'll tell you if it counts.",
  "tags": [
   "#Manchester",
   "#HND",
   "#NoGCSEsNeeded",
   "#AdultEducation"
  ],
  "img": "assets/tik1.jpg"
 },
 {
  "id": "tue-instagram",
  "date": "2026-12-22",
  "platform": "Instagram",
  "hook": "The route your school never mentioned.",
  "body": "If you left school without the paperwork, you were taught to believe the door was closed.\n\nIt isn't. On our funded two-year HND routes, two years of work experience carries the same weight as formal qualifications. £11,000 towards tuition, classes two days a week, February intake enrolling now.\n\nTell us your job title in the comments and we'll tell you whether it counts.",
  "tags": [
   "#Manchester",
   "#FundedDegrees",
   "#AdultEducation",
   "#HND"
  ],
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-youtube",
  "date": "2026-12-22",
  "platform": "YouTube",
  "hook": "No GCSEs? The funded degree route explained (2027 entry)",
  "body": "A clear walkthrough of how adults enter a funded degree without GCSEs or A-Levels. We cover: how two years of relevant work experience replaces Level 3 qualifications on our two-year HND routes, what the £11,000 tuition funding covers, and the weekly time commitment.\n\nApplications for February 2027 are open now; apply in two minutes at funded-degrees-manchester.vercel.app. Summer 2027 entry is also open.",
  "tags": [
   "#AdultEducation",
   "#Manchester",
   "#HND",
   "#NoQualifications"
  ],
  "img": "assets/yt1.jpg"
 },
 {
  "id": "tue-facebook",
  "date": "2026-12-22",
  "platform": "Facebook",
  "hook": "Did anyone ever explain this option to you?",
  "body": "Most people we speak to were never told there's a route into a degree without GCSEs or A-Levels. On our funded two-year HND programmes, two years of relevant work experience does the job instead. Tuition funding up to £11,000, classes two days a week.\n\nIf that's you, or someone you know, tell us your job title below and we'll confirm whether it qualifies.",
  "tags": [
   "#Manchester",
   "#FundedCourses",
   "#AdultEducation"
  ],
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-x",
  "date": "2026-12-22",
  "platform": "X",
  "hook": "A-Levels are one door. Not the only door.",
  "body": "Two years of relevant work experience replaces GCSEs and A-Levels on our funded two-year HND routes. £11,000 tuition funding. February 2027 intake enrolling.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#HND",
   "#AdultEducation"
  ],
  "img": "assets/yt1.jpg"
 },
 {
  "id": "tue-linkedin",
  "date": "2026-12-22",
  "platform": "LinkedIn",
  "hook": "The most overlooked entry route into UK higher education",
  "body": "Many capable professionals assume a missing Level 3 qualification locks them out of a degree permanently. It doesn't.\n\nOur funded two-year HND routes treat two years of relevant work experience as the qualifying entry route, with up to £11,000 tuition funding and a two-day-a-week delivery model built around full-time employment.\n\nApplications for February 2027 are open. funded-degrees-manchester.vercel.app",
  "tags": [
   "#HigherEducation",
   "#WorkforceDevelopment",
   "#AdultEducation",
   "#Manchester"
  ],
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-whatsapp",
  "date": "2026-12-22",
  "platform": "WhatsApp",
  "hook": "Quick one about your job",
  "body": "Hi! Two years of work experience can replace GCSEs and A-Levels on our funded two-year HND courses — up to £11,000 towards tuition, classes two days a week. What's your current job title? We'll tell you straight away whether it qualifies. Feb 2027 intake is enrolling now.",
  "tags": [
   "#FundedCourses",
   "#Manchester",
   "#HND"
  ],
  "img": "assets/day1.jpg"
 },
 {
  "id": "wed-tiktok",
  "date": "2026-12-23",
  "platform": "TikTok",
  "hook": "You only need two free days a week.",
  "body": "Monday to Saturday, pick the two days that fit around your job. Funded degrees and HND routes, up to £11,000 towards tuition. Your job keeps its hours; you get the qualification. February intake is closing soon.",
  "tags": [
   "#Manchester",
   "#StudyWhileWorking",
   "#FundedCourses"
  ],
  "img": "assets/tik2.jpg"
 },
 {
  "id": "wed-instagram",
  "date": "2026-12-23",
  "platform": "Instagram",
  "hook": "Two days a week. That's the whole commitment.",
  "body": "Every funded degree and HND route we offer runs classes on just two days a week, Monday to Saturday, so a full-time job and a degree can actually coexist.\n\nUp to £11,000 towards tuition. February 2027 intake closing soon, Summer 2027 open.\n\nSave this one for when you're ready to look at the timetable.",
  "tags": [
   "#Manchester",
   "#StudyAndWork",
   "#FundedDegrees",
   "#TwoDaysAWeek"
  ],
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-youtube",
  "date": "2026-12-23",
  "platform": "YouTube",
  "hook": "How full-time workers fit a degree into 2 days a week",
  "body": "A realistic look at the weekly commitment. Our funded degree and HND routes run two days a week, Monday to Saturday, so study fits around employment rather than replacing it. We also cover what the £11,000 tuition funding covers and how the February 2027 intake timeline works.\n\nApply in two minutes at funded-degrees-manchester.vercel.app.",
  "tags": [
   "#AdultLearners",
   "#Manchester",
   "#Degree"
  ],
  "img": "assets/yt2.jpg"
 },
 {
  "id": "wed-facebook",
  "date": "2026-12-23",
  "platform": "Facebook",
  "hook": "Could you free up two days a week?",
  "body": "That's genuinely all our funded degree and HND timetable asks. Two days a week, Monday to Saturday, around full-time work. Tuition funding up to £11,000.\n\nWhat days would actually work for you? Tell us in the comments and we'll check which routes run them.",
  "tags": [
   "#Manchester",
   "#FundedDegrees",
   "#AdultLearners"
  ],
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-x",
  "date": "2026-12-23",
  "platform": "X",
  "hook": "A degree in two days a week. The job stays.",
  "body": "Funded degrees and HNDs, classes two days a week Mon–Sat, up to £11,000 tuition funding. February intake closes soon.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/yt2.jpg"
 },
 {
  "id": "wed-linkedin",
  "date": "2026-12-23",
  "platform": "LinkedIn",
  "hook": "Flexibility in higher education is a design decision",
  "body": "Adult learners don't drop out because the content is hard. They drop out when the timetable fights the job that pays the bills.\n\nOur funded degree and HND routes are built the other way round: two days a week, Monday to Saturday, with up to £11,000 tuition funding. February 2027 entry is open.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#HigherEducation",
   "#AdultLearning",
   "#WorkforceSkills"
  ],
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-whatsapp",
  "date": "2026-12-23",
  "platform": "WhatsApp",
  "hook": "The two-day timetable",
  "body": "Quick one: our funded degrees and HNDs run classes just two days a week (Mon–Sat), so your job carries on as normal. Tuition funding up to £11,000. February intake is filling up — want me to check which days are still free?",
  "tags": [
   "#FundedDegrees",
   "#Manchester"
  ],
  "img": "assets/day2.jpg"
 },
 {
  "id": "thu-tiktok",
  "date": "2026-12-24",
  "platform": "TikTok",
  "hook": "18 or 38: the route doesn't care.",
  "body": "Whether you're planning your first career or resetting at 38, funded degree and HND routes exist for exactly this. Two days a week, up to £11,000 funding, February enrolling. Age isn't the barrier. Waiting is.",
  "tags": [
   "#CareerChange",
   "#Manchester",
   "#FundedCourses"
  ],
  "img": "assets/tik3.jpg"
 },
 {
  "id": "thu-instagram",
  "date": "2026-12-24",
  "platform": "Instagram",
  "hook": "It's not too late. It's February.",
  "body": "Every year thousands of adults in their late twenties, thirties and forties start degrees they once assumed they'd missed.\n\nOur funded routes are built for exactly that: ages 18 to 40 across Greater Manchester, classes two days a week, tuition funding up to £11,000.\n\nFebruary intake closes soon. Summer 2027 is open if you need a later start.",
  "tags": [
   "#CareerChange",
   "#Manchester",
   "#AdultEducation",
   "#FundedDegrees"
  ],
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-youtube",
  "date": "2026-12-24",
  "platform": "YouTube",
  "hook": "Changing career with a funded degree: what it actually takes",
  "body": "For 18 to 40 year olds across Greater Manchester considering a restart: what a funded degree or HND route involves, how two years of work experience can be your entry qualification, and why the two-day-a-week timetable exists.\n\nFebruary 2027 intake closing soon. Apply at funded-degrees-manchester.vercel.app.",
  "tags": [
   "#CareerChange",
   "#Manchester",
   "#AdultEducation"
  ],
  "img": "assets/yt3.jpg"
 },
 {
  "id": "thu-facebook",
  "date": "2026-12-24",
  "platform": "Facebook",
  "hook": "The career you want isn't behind you.",
  "body": "Whether you're starting out at 18 or changing direction at 40, our funded degree and HND routes are built for adults across Greater Manchester — two days a week, tuition funding up to £11,000.\n\nWhat would you retrain as? Say it below; we'll tell you which route covers it.",
  "tags": [
   "#CareerChange",
   "#Manchester",
   "#FundedCourses"
  ],
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-x",
  "date": "2026-12-24",
  "platform": "X",
  "hook": "Career change, funded.",
  "body": "Funded degrees and HNDs for ages 18 to 40 across Greater Manchester. Two years of work experience can be your entry qualification. February intake closing.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#CareerChange",
   "#Manchester"
  ],
  "img": "assets/yt3.jpg"
 },
 {
  "id": "thu-linkedin",
  "date": "2026-12-24",
  "platform": "LinkedIn",
  "hook": "Career change has a wider age window than most people believe",
  "body": "The assumption that retraining belongs to the young costs the UK economy capable people every year.\n\nOur funded degree and HND routes serve 18 to 40 year olds across Greater Manchester, with tuition funding of up to £11,000 and a two-day-a-week model that keeps employment intact.\n\nFebruary 2027 applications are reviewed the same day they arrive.",
  "tags": [
   "#CareerDevelopment",
   "#LifelongLearning",
   "#Manchester"
  ],
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-whatsapp",
  "date": "2026-12-24",
  "platform": "WhatsApp",
  "hook": "Thinking about a change?",
  "body": "If you've been thinking about a career change, this is a good moment: funded degrees and HNDs for 18–40s, two days a week, tuition funding up to £11,000. February intake is closing soon. What field were you considering?",
  "tags": [
   "#CareerChange",
   "#Manchester"
  ],
  "img": "assets/day3.jpg"
 },
 {
  "id": "fri-tiktok",
  "date": "2026-12-25",
  "platform": "TikTok",
  "hook": "Studying as a couple changes the number: £15,000.",
  "body": "Couples studying together and parents with children can access tuition funding of up to £15,000 on our funded degree and HND routes. Two days a week, February enrolling now. Family is not a reason to wait.",
  "tags": [
   "#Parents",
   "#FundedCourses",
   "#Manchester"
  ],
  "img": "assets/tik4.jpg"
 },
 {
  "id": "fri-instagram",
  "date": "2026-12-25",
  "platform": "Instagram",
  "hook": "The funding goes up when family is involved.",
  "body": "Couples studying together and parents with children can access tuition funding of up to £15,000 on our funded degree and HND routes.\n\nClasses two days a week around school runs and shifts. February 2027 intake enrolling; Summer 2027 open.\n\nSend this to the person you'd do it with.",
  "tags": [
   "#ParentsCanStudy",
   "#Manchester",
   "#FundedDegrees",
   "#Family"
  ],
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-youtube",
  "date": "2026-12-25",
  "platform": "YouTube",
  "hook": "Funding for parents and couples: up to £15,000 explained",
  "body": "How tuition funding of up to £15,000 works for couples studying together and parents with children on our funded degree and HND routes, including the two-day-a-week timetable and the February 2027 application window.\n\nApply in two minutes at funded-degrees-manchester.vercel.app.",
  "tags": [
   "#StudentFunding",
   "#Parents",
   "#Manchester"
  ],
  "img": "assets/yt4.jpg"
 },
 {
  "id": "fri-facebook",
  "date": "2026-12-25",
  "platform": "Facebook",
  "hook": "Tag the person you'd study with.",
  "body": "Couples and parents qualify for tuition funding of up to £15,000 on our funded degree and HND routes — two days a week, built around family life.\n\nTag them below and we'll send you both the details.",
  "tags": [
   "#Family",
   "#FundedDegrees",
   "#Manchester"
  ],
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-x",
  "date": "2026-12-25",
  "platform": "X",
  "hook": "Couples and parents: funding goes up to £15,000.",
  "body": "Tuition funding up to £15,000 for couples and parents on funded degree and HND routes. Two days a week. February enrolling.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#Parents",
   "#Funding"
  ],
  "img": "assets/yt4.jpg"
 },
 {
  "id": "fri-linkedin",
  "date": "2026-12-25",
  "platform": "LinkedIn",
  "hook": "Why family status belongs in the funding conversation",
  "body": "Funding design that ignores family circumstances excludes precisely the people most motivated to retrain.\n\nOn our funded degree and HND routes, couples studying together and parents with children can access tuition funding of up to £15,000, delivered around a two-day-a-week timetable. February 2027 entry is open.",
  "tags": [
   "#SocialMobility",
   "#HigherEducation",
   "#FamilyPolicy"
  ],
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-whatsapp",
  "date": "2026-12-25",
  "platform": "WhatsApp",
  "hook": "Good news for you two",
  "body": "If you and your partner (or you as a parent) have been putting study off: couples and parents can access tuition funding of up to £15,000 on our funded routes. Classes two days a week. February intake is enrolling — want me to check what you'd both qualify for?",
  "tags": [
   "#Family",
   "#FundedCourses"
  ],
  "img": "assets/day4.jpg"
 },
 {
  "id": "sat-tiktok",
  "date": "2026-12-26",
  "platform": "TikTok",
  "hook": "The February intake doesn't wait.",
  "body": "Applications for February 2027 are being reviewed the same day they arrive. Two minutes to apply, and two years of work experience can be your entry qualification. Summer 2027 stays open if February passes you by — but why would it?",
  "tags": [
   "#ApplyNow",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/tik5.jpg"
 },
 {
  "id": "sat-instagram",
  "date": "2026-12-26",
  "platform": "Instagram",
  "hook": "Two minutes today beats a whole year of waiting.",
  "body": "The February 2027 intake is closing. Applying takes about two minutes, applications are reviewed the same day, and the sooner you're in, the sooner two days a week becomes your normal.\n\nSummer 2027 remains open, but February people finish first.\n\nLink in bio.",
  "tags": [
   "#Deadline",
   "#Manchester",
   "#FundedDegrees",
   "#ApplyNow"
  ],
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-youtube",
  "date": "2026-12-26",
  "platform": "YouTube",
  "hook": "February 2027 intake: what to know before it closes",
  "body": "A short guide to the February 2027 application window: eligibility for 18–40s across Greater Manchester, how two years of work experience can replace formal qualifications, the same-day application review, and what Summer 2027 entry means if February doesn't fit.\n\nApply at funded-degrees-manchester.vercel.app.",
  "tags": [
   "#Applications",
   "#Manchester",
   "#AdultEducation"
  ],
  "img": "assets/yt5.jpg"
 },
 {
  "id": "sat-facebook",
  "date": "2026-12-26",
  "platform": "Facebook",
  "hook": "One weekend, one application.",
  "body": "It takes about two minutes. Applications are reviewed the same day. February 2027 is closing and Summer 2027 is open if you need more time.\n\nWhich would you rather be doing next February: applying, or already studying?",
  "tags": [
   "#ApplyNow",
   "#Manchester",
   "#FundedCourses"
  ],
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-x",
  "date": "2026-12-26",
  "platform": "X",
  "hook": "February closes. Summer waits.",
  "body": "Applications reviewed the same day. Apply in two minutes: funded-degrees-manchester.vercel.app\n\nFebruary 2027 intake closing; Summer 2027 open.",
  "tags": [
   "#ApplyNow"
  ],
  "img": "assets/yt5.jpg"
 },
 {
  "id": "sat-linkedin",
  "date": "2026-12-26",
  "platform": "LinkedIn",
  "hook": "Same-day application review, and why it matters",
  "body": "Waiting weeks for an admissions decision is one of the quietest reasons adults abandon a return to education.\n\nOur February 2027 applications are reviewed the same day they arrive, with funded degree and HND places available across Greater Manchester. Summer 2027 entry remains open for those who need a later start.",
  "tags": [
   "#Admissions",
   "#HigherEducation"
  ],
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-whatsapp",
  "date": "2026-12-26",
  "platform": "WhatsApp",
  "hook": "Before February closes",
  "body": "Heads up: the February 2027 intake is closing and applications are reviewed the same day. It takes about two minutes. If you'd rather start in Summer 2027 instead, that's open too — but shall I get your February application started?",
  "tags": [
   "#ApplyNow"
  ],
  "img": "assets/day5.jpg"
 },
 {
  "id": "sun-tiktok",
  "date": "2026-12-27",
  "platform": "TikTok",
  "hook": "Ten degrees. Four HNDs. Pick your field.",
  "body": "Business. Computing. Health and social care. Engineering. Ten BA/BSc (Hons) routes and four HNDs across four institutions — Manchester, Birmingham, Leeds and London. All funded, all two days a week.\n\nComment the field you'd pick.",
  "tags": [
   "#Courses",
   "#Manchester",
   "#Degrees"
  ],
  "img": "assets/tik6.jpg"
 },
 {
  "id": "sun-instagram",
  "date": "2026-12-27",
  "platform": "Instagram",
  "hook": "The full list, in one post.",
  "body": "Ten BA/BSc (Hons) degrees and four HND routes across four institutions — Manchester, Birmingham, Leeds and London.\n\nBusiness and management. Computing. Health and social care. Engineering and more. All funded, all delivered two days a week.\n\nComment your field and we'll send the route that fits.",
  "tags": [
   "#CourseList",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-youtube",
  "date": "2026-12-27",
  "platform": "YouTube",
  "hook": "Every funded course we offer: degrees and HNDs for 2027",
  "body": "The complete list: ten BA/BSc (Hons) routes and four HND programmes across four institutions in Manchester, Birmingham, Leeds and London. Each one funded, each delivered two days a week for adults aged 18 to 40.\n\nFebruary 2027 intake closing soon. Full course list at funded-degrees-manchester.vercel.app.",
  "tags": [
   "#CourseGuide",
   "#HigherEducation"
  ],
  "img": "assets/yt6.jpg"
 },
 {
  "id": "sun-facebook",
  "date": "2026-12-27",
  "platform": "Facebook",
  "hook": "Which of these would you actually study?",
  "body": "Ten BA/BSc (Hons) degrees and four HND routes across four institutions — Manchester, Birmingham, Leeds, London. Business, computing, health and social care, engineering and more, all funded, all two days a week.\n\nComment the one you'd pick and we'll send the details.",
  "tags": [
   "#Courses",
   "#Manchester"
  ],
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-x",
  "date": "2026-12-27",
  "platform": "X",
  "hook": "Ten degrees, four HNDs, four cities.",
  "body": "Manchester, Birmingham, Leeds, London. Business, computing, health and social care, engineering and more. All funded, two days a week.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#Courses",
   "#HigherEducation"
  ],
  "img": "assets/yt6.jpg"
 },
 {
  "id": "sun-linkedin",
  "date": "2026-12-27",
  "platform": "LinkedIn",
  "hook": "A course portfolio built around the region's skills gaps",
  "body": "Our ten BA/BSc (Hons) routes and four HND programmes span business, computing, health and social care and engineering, delivered across four institutions in Manchester, Birmingham, Leeds and London.\n\nEvery route is funded and scheduled two days a week for working adults. February 2027 entry is open.",
  "tags": [
   "#SkillsGap",
   "#HigherEducation",
   "#Workforce"
  ],
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-whatsapp",
  "date": "2026-12-27",
  "platform": "WhatsApp",
  "hook": "The course list",
  "body": "Here's the short version of our list: 10 BA/BSc (Hons) degrees + 4 HND routes across Manchester, Birmingham, Leeds and London — business, computing, health and social care, engineering and more. All funded, two days a week. Which field interests you? I'll send that course's details.",
  "tags": [
   "#Courses"
  ],
  "img": "assets/day6.jpg"
 },
 {
  "id": "mon-tiktok",
  "date": "2026-12-28",
  "platform": "TikTok",
  "hook": "Where the £11,000 actually goes.",
  "body": "Tuition funding of up to £11,000 goes directly against your course fees — not into your hands, not a loan you chase. Two days a week, apply in two minutes. February intake is closing.",
  "tags": [
   "#Funding",
   "#Manchester",
   "#FundedCourses"
  ],
  "img": "assets/tik7.jpg"
 },
 {
  "id": "mon-instagram",
  "date": "2026-12-28",
  "platform": "Instagram",
  "hook": "How the funding actually works.",
  "body": "Up to £11,000 towards tuition on our funded degree and HND routes (£15,000 for couples and parents). It goes against your course fees, so you're not carrying the full cost alone.\n\nClasses two days a week. February 2027 closing, Summer 2027 open.\n\nQuestions about eligibility? That's what the comments are for.",
  "tags": [
   "#StudentFunding",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-youtube",
  "date": "2026-12-28",
  "platform": "YouTube",
  "hook": "Tuition funding up to £11,000: who qualifies and how it's applied",
  "body": "A plain explanation of the tuition funding on our funded degree and HND routes: up to £11,000 against course fees, up to £15,000 for couples and parents, who qualifies (ages 18–40, Greater Manchester), and how two years of work experience can serve as your entry qualification.\n\nFebruary 2027 intake closing. Apply at funded-degrees-manchester.vercel.app.",
  "tags": [
   "#StudentFunding",
   "#Explained"
  ],
  "img": "assets/yt7.jpg"
 },
 {
  "id": "mon-facebook",
  "date": "2026-12-28",
  "platform": "Facebook",
  "hook": "The money question, answered plainly.",
  "body": "The most common question we get: does the funding cover my fees? Up to £11,000 of tuition funding goes directly against your course fees — £15,000 for couples and parents. Two days a week, February closing.\n\nAsk yours below; we answer every one.",
  "tags": [
   "#Funding",
   "#Manchester"
  ],
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-x",
  "date": "2026-12-28",
  "platform": "X",
  "hook": "£11,000 against your fees. Not a loan to chase.",
  "body": "Tuition funding up to £11,000 (£15,000 couples/parents) on funded degree and HND routes. Two days a week, February closing.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#Funding",
   "#Manchester"
  ],
  "img": "assets/yt7.jpg"
 },
 {
  "id": "mon-linkedin",
  "date": "2026-12-28",
  "platform": "LinkedIn",
  "hook": "Funding clarity beats urgency in adult recruitment",
  "body": "The question adults ask first is never 'when does the course start'. It's 'what will this cost me'.\n\nOur answer: tuition funding of up to £11,000 applied directly against course fees, £15,000 for couples and parents, on funded degree and HND routes delivered two days a week. February 2027 applications are reviewed the same day.",
  "tags": [
   "#HigherEducation",
   "#StudentFinance"
  ],
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-whatsapp",
  "date": "2026-12-28",
  "platform": "WhatsApp",
  "hook": "Your funding questions",
  "body": "People ask us this daily: does the funding cover the fees? Up to £11,000 goes straight against tuition (£15,000 for couples and parents), on funded degree and HND routes, two days a week. February intake is closing — happy to check what you'd qualify for if you tell me your situation.",
  "tags": [
   "#Funding"
  ],
  "img": "assets/day7.jpg"
 }
];
