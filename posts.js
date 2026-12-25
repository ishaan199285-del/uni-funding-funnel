const PLATFORMS = ["TikTok", "Instagram", "YouTube", "Facebook", "X", "LinkedIn", "WhatsApp"];
const WEEK = [{"date": "2026-12-22", "dow": "Tue 22 Dec", "angle": "No qualifications needed"}, {"date": "2026-12-23", "dow": "Wed 23 Dec", "angle": "2 days a week"}, {"date": "2026-12-24", "dow": "Thu 24 Dec", "angle": "Career change at 18-40"}, {"date": "2026-12-25", "dow": "Fri 25 Dec", "angle": "Parents & couples funding"}, {"date": "2026-12-26", "dow": "Sat 26 Dec", "angle": "Deadline urgency"}, {"date": "2026-12-27", "dow": "Sun 27 Dec", "angle": "Course showcase"}, {"date": "2026-12-28", "dow": "Mon 28 Dec", "angle": "Funding up to \u00a311,000"}];
const POSTS = [
 {
  "id": "tue-tiktok",
  "date": "2026-12-22",
  "platform": "TikTok",
  "hook": "No A-Levels? Good. You're exactly who this route was built for.",
  "body": "Two years in any real job can stand in for GCSEs and A-Levels on the adult entry route to a funded degree. It isn't a loophole, it's the official pathway universities built for experienced adults, and it comes with up to £11,000 towards tuition.\n\nYour job title might already qualify you. Drop it in the comments and we'll tell you straight.",
  "tags": [
   "#NoALevelsNeeded",
   "#AdultEntry",
   "#ManchesterDegrees",
   "#FundedDegrees",
   "#WorkExperience"
  ],
  "img": "assets/tue-tiktok.jpg"
 },
 {
  "id": "tue-instagram",
  "date": "2026-12-22",
  "platform": "Instagram",
  "hook": "You didn't fail school. School just measured the wrong thing.",
  "body": "Two years of real work experience replaces GCSEs and A-Levels on the adult entry route. Degrees and HNDs in Manchester, with up to £11,000 towards tuition and classes just two days a week.\n\nThe door you thought was closed was never locked.",
  "tags": [
   "#Manchester",
   "#AdultEducation",
   "#DegreeRoute",
   "#FundedDegrees",
   "#CareerGrowth"
  ],
  "img": "assets/tue-instagram.jpg"
 },
 {
  "id": "tue-youtube",
  "date": "2026-12-22",
  "platform": "YouTube",
  "hook": "The degree route schools never mentioned (and why that matters at 25, 32 or 40)",
  "body": "Most people believe the only road to a degree runs through A-Levels. For adults there is a second road: two years of work experience counts as your entry qualification on funded HND and degree routes in Manchester.\n\nUp to £11,000 towards tuition. Classes two days a week so the job stays. February intake closing soon; Summer 2027 still open.\n\nCheck if your work history qualifies in two minutes: funded-degrees-manchester.vercel.app",
  "tags": [
   "#AdultLearner",
   "#DegreeWithoutALevels",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/tue-youtube.jpg"
 },
 {
  "id": "tue-facebook",
  "date": "2026-12-22",
  "platform": "Facebook",
  "hook": "Quick question. How long have you actually worked?",
  "body": "If the answer is two years or more, that can replace GCSEs and A-Levels on the adult entry route to a funded degree. It's an official pathway, not a favour: universities built it for people whose experience outweighs their paperwork.\n\nTuition funding up to £11,000. Classes two days a week so the job stays. February intake closing, applications reviewed the same day.\n\nCheck your eligibility in two minutes: funded-degrees-manchester.vercel.app",
  "tags": [
   "#NoGCSEsNeeded",
   "#Manchester",
   "#AdultEducation",
   "#FundedDegree",
   "#WorkExperience"
  ],
  "img": "assets/tue-facebook.jpg"
 },
 {
  "id": "tue-x",
  "date": "2026-12-22",
  "platform": "X",
  "hook": "A-Levels are one door. Two years of work is the other.",
  "body": "Both open onto the same funded degrees. Up to £11,000 towards tuition, classes two days a week, February intake closing.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#AdultLearner",
   "#DegreeRoute",
   "#Manchester"
  ],
  "img": "assets/tue-x.jpg"
 },
 {
  "id": "tue-linkedin",
  "date": "2026-12-22",
  "platform": "LinkedIn",
  "hook": "The most undervalued qualification in UK admissions is work experience.",
  "body": "Two years of sustained employment can stand in for GCSEs and A-Levels on adult entry routes to funded HND and degree programmes. For employers, this is how capable team members — warehouse leads, care seniors, site supervisors, salon managers — become degree-qualified without stepping out of work.\n\nUp to £11,000 towards tuition. Two contact days a week. February intake closing, same-day application review.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#WorkforceDevelopment",
   "#AdultEducation",
   "#Manchester",
   "#EmployeeDevelopment"
  ],
  "img": "assets/tue-linkedin.jpg"
 },
 {
  "id": "tue-whatsapp",
  "date": "2026-12-22",
  "platform": "WhatsApp",
  "hook": "Two minutes, and this might change the maths:",
  "body": "Two years of work experience counts as your entry route to a funded degree. No GCSEs, no A-Levels, no retakes. Up to £11,000 towards tuition, classes just two days a week.\n\nCheck it here: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/tue-whatsapp.jpg"
 },
 {
  "id": "wed-tiktok",
  "date": "2026-12-23",
  "platform": "TikTok",
  "hook": "Two days a week. That's the entire commitment.",
  "body": "Monday to Saturday, you pick your two. The job stays, the wage stays, the degree still happens. Up to £11,000 towards tuition on funded routes in Manchester.\n\nFebruary intake is closing. Two-minute application, same-day review.",
  "tags": [
   "#TwoDaysAWeek",
   "#ManchesterDegrees",
   "#WorkAndStudy",
   "#FundedDegrees"
  ],
  "img": "assets/wed-tiktok.jpg"
 },
 {
  "id": "wed-instagram",
  "date": "2026-12-23",
  "platform": "Instagram",
  "hook": "Tuesday and Saturday. That's the whole trade.",
  "body": "A degree on two contact days a week — Monday to Saturday, whatever fits your rota. The job stays. The wage stays. Tuition funding up to £11,000.\n\nFebruary intake closing soon: funded-degrees-manchester.vercel.app",
  "tags": [
   "#WorkAndStudy",
   "#Manchester",
   "#FundedDegrees",
   "#PartTimeDegree"
  ],
  "img": "assets/wed-instagram.jpg"
 },
 {
  "id": "wed-youtube",
  "date": "2026-12-23",
  "platform": "YouTube",
  "hook": "How a full-time worker fits a degree into two days a week",
  "body": "The honest version: classes run Monday to Saturday and you attend two of those days. The route was designed that way on purpose, so nobody has to choose between a wage and a qualification.\n\nUp to £11,000 towards tuition. February intake closing, Summer 2027 open.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#WorkAndStudy",
   "#AdultLearner",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/wed-youtube.jpg"
 },
 {
  "id": "wed-facebook",
  "date": "2026-12-23",
  "platform": "Facebook",
  "hook": "You don't need to quit the job. You need two days.",
  "body": "Funded degrees in Manchester run on two contact days a week, Monday to Saturday. Most applicants keep the job they have while they study — that's the design, not a compromise.\n\nUp to £11,000 towards tuition. February intake closing, applications reviewed the same day.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#PartTimeStudy",
   "#Manchester",
   "#WorkAndStudy",
   "#FundedDegrees"
  ],
  "img": "assets/wed-facebook.jpg"
 },
 {
  "id": "wed-x",
  "date": "2026-12-23",
  "platform": "X",
  "hook": "The real maths: five days earning, two days studying.",
  "body": "Nobody should have to pick between the two. Up to £11,000 towards tuition, February intake closing.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#WorkAndStudy",
   "#FundedDegrees",
   "#Manchester"
  ],
  "img": "assets/wed-x.jpg"
 },
 {
  "id": "wed-linkedin",
  "date": "2026-12-23",
  "platform": "LinkedIn",
  "hook": "Degrees that fit working patterns keep people in work.",
  "body": "Adult routes built around two contact days a week exist because the alternative — study or job, pick one — pushes exactly the people employers need most out of education. Funded HND and degree routes in Manchester run Monday to Saturday, two days per week, with up to £11,000 towards tuition.\n\nIf you lead a team, this is worth forwarding. February intake closing.",
  "tags": [
   "#WorkforcePlanning",
   "#AdultEducation",
   "#Manchester",
   "#Upskilling"
  ],
  "img": "assets/wed-linkedin.jpg"
 },
 {
  "id": "wed-whatsapp",
  "date": "2026-12-23",
  "platform": "WhatsApp",
  "hook": "If your week is already full, this is the part that matters:",
  "body": "Funded degrees here run two days a week, Monday to Saturday — you pick which two. The job stays. Funding up to £11,000.\n\nFebruary is nearly closed: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/wed-whatsapp.jpg"
 },
 {
  "id": "thu-tiktok",
  "date": "2026-12-24",
  "platform": "TikTok",
  "hook": "18 or 38. The entry route doesn't care.",
  "body": "Career change isn't a young person's game. Two years of work experience counts as your qualification, funding goes up to £11,000, and classes run two days a week while you keep the current job until the new one starts.\n\nFebruary intake closing. Two-minute application.",
  "tags": [
   "#CareerChange",
   "#ManchesterDegrees",
   "#AdultLearner",
   "#NewChapter"
  ],
  "img": "assets/thu-tiktok.jpg"
 },
 {
  "id": "thu-instagram",
  "date": "2026-12-24",
  "platform": "Instagram",
  "hook": "The career you'd have chosen. You can still start it.",
  "body": "Two years of work experience replaces GCSEs and A-Levels. Funding up to £11,000. Classes two days a week while the job you have pays the bills until the new career begins.\n\nFebruary intake closing: funded-degrees-manchester.vercel.app",
  "tags": [
   "#CareerChange",
   "#Manchester",
   "#FundedDegrees",
   "#AdultLearner"
  ],
  "img": "assets/thu-instagram.jpg"
 },
 {
  "id": "thu-youtube",
  "date": "2026-12-24",
  "platform": "YouTube",
  "hook": "From the job you fell into, to the career you'd have chosen",
  "body": "Most careers happen by accident — a vacancy, a paycheque, a decade. The honest way out isn't dramatic either: pick a subject, apply through the adult entry route, and study two days a week while the old job pays until the new one replaces it.\n\nUp to £11,000 towards tuition. February intake closing, Summer 2027 open.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#CareerChange",
   "#AdultEducation",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/thu-youtube.jpg"
 },
 {
  "id": "thu-facebook",
  "date": "2026-12-24",
  "platform": "Facebook",
  "hook": "Ten years for someone else's business plan. Two years for yours.",
  "body": "A funded degree in Manchester runs two days a week, with up to £11,000 towards tuition — and two years of work experience stands in for the qualifications you think you're missing.\n\nFebruary intake is closing. Applications reviewed the same day.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#CareerChange",
   "#Manchester",
   "#FundedDegrees",
   "#SecondCareer"
  ],
  "img": "assets/thu-facebook.jpg"
 },
 {
  "id": "thu-x",
  "date": "2026-12-24",
  "platform": "X",
  "hook": "A career change needs one thing most people never book: a start date.",
  "body": "February intake, closing now. £11,000 funding. Two days a week.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#CareerChange",
   "#FundedDegrees",
   "#Manchester"
  ],
  "img": "assets/thu-x.jpg"
 },
 {
  "id": "thu-linkedin",
  "date": "2026-12-24",
  "platform": "LinkedIn",
  "hook": "Second careers are now the norm, not the exception.",
  "body": "The average working adult changes direction several times. The barrier is rarely ambition — it's the belief that they lack the entry qualifications. Two years of work experience replaces GCSEs and A-Levels on funded adult routes, with up to £11,000 towards tuition and two contact days a week.\n\nManchester. February intake closing. Same-day review.",
  "tags": [
   "#CareerDevelopment",
   "#AdultEducation",
   "#LifelongLearning",
   "#Manchester"
  ],
  "img": "assets/thu-linkedin.jpg"
 },
 {
  "id": "thu-whatsapp",
  "date": "2026-12-24",
  "platform": "WhatsApp",
  "hook": "Thinking about a change? Here's the honest version:",
  "body": "Two years of work experience counts as your entry route. Funding up to £11,000. Two days a week of classes, so the current job carries you until the new one starts.\n\nFebruary is closing: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/thu-whatsapp.jpg"
 },
 {
  "id": "fri-tiktok",
  "date": "2026-12-25",
  "platform": "TikTok",
  "hook": "Tag the person you'd actually study with.",
  "body": "Couples and parents get a bigger funding band: up to £15,000, not £11,000. Same degrees, same two-day week — the number changes because family does.\n\nFebruary intake closing. Two-minute application.",
  "tags": [
   "#ParentsWhoStudy",
   "#FundedDegrees",
   "#Manchester",
   "#StudyTogether",
   "#FamilyFirst"
  ],
  "img": "assets/fri-tiktok.jpg"
 },
 {
  "id": "fri-instagram",
  "date": "2026-12-25",
  "platform": "Instagram",
  "hook": "Studying as a couple changes the number: £15,000.",
  "body": "Funding for parents and couples runs to £15,000. Two days a week of classes. Degrees and HNDs in Manchester.\n\nFebruary intake closing: funded-degrees-manchester.vercel.app",
  "tags": [
   "#StudyTogether",
   "#ParentsWhoStudy",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/fri-instagram.jpg"
 },
 {
  "id": "fri-youtube",
  "date": "2026-12-25",
  "platform": "YouTube",
  "hook": "Funding for parents and couples: how the £15,000 actually works",
  "body": "The plain version: single applicants can access up to £11,000 towards tuition, and the band rises to £15,000 where a partner or children are involved — because the cost of studying as a family is genuinely higher, and the funding recognises it.\n\nClasses run two days a week. February intake closing, Summer 2027 open.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#ParentsWhoStudy",
   "#FundingExplained",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/fri-youtube.jpg"
 },
 {
  "id": "fri-facebook",
  "date": "2026-12-25",
  "platform": "Facebook",
  "hook": "Do it together. The funding is bigger for two.",
  "body": "Couples and parents qualify for up to £15,000 towards tuition — above the standard £11,000 — on funded degree and HND routes in Manchester. Classes run two days a week, and both of you can study on the same pattern.\n\nFebruary intake closing, same-day review.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#FamilyFunding",
   "#ParentsWhoStudy",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/fri-facebook.jpg"
 },
 {
  "id": "fri-x",
  "date": "2026-12-25",
  "platform": "X",
  "hook": "Couples and parents: the funding band is £15,000, not £11,000.",
  "body": "Nobody tells you that, because most university marketing assumes you're 18. February intake closing.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#ParentsWhoStudy",
   "#FundedDegrees",
   "#Manchester"
  ],
  "img": "assets/fri-x.jpg"
 },
 {
  "id": "fri-linkedin",
  "date": "2026-12-25",
  "platform": "LinkedIn",
  "hook": "Why family status belongs in the funding conversation",
  "body": "Adult provision that ignores household reality loses the exact applicants it was built for. Where a partner or children are involved, the tuition funding band rises to £15,000 (from £11,000), reflecting the true cost of studying as a family — with two contact days a week preserving earning capacity.\n\nManchester. February intake closing.",
  "tags": [
   "#AccessToEducation",
   "#AdultEducation",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/fri-linkedin.jpg"
 },
 {
  "id": "fri-whatsapp",
  "date": "2026-12-25",
  "platform": "WhatsApp",
  "hook": "Good news for you two:",
  "body": "Couples and parents get the bigger funding band — up to £15,000, not £11,000. Same degrees, same two-day week.\n\nFebruary is nearly closed: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/fri-whatsapp.jpg"
 },
 {
  "id": "sat-tiktok",
  "date": "2026-12-26",
  "platform": "TikTok",
  "hook": "The February intake doesn't wait for a New Year's resolution.",
  "body": "February places are closing now. Two years of work experience counts as your entry route, funding runs to £11,000 (£15,000 for couples and parents), and classes are two days a week.\n\nTwo-minute application. Same-day review. funded-degrees-manchester.vercel.app",
  "tags": [
   "#FebruaryIntake",
   "#Deadline",
   "#ManchesterDegrees",
   "#FundedDegrees"
  ],
  "img": "assets/sat-tiktok.jpg"
 },
 {
  "id": "sat-instagram",
  "date": "2026-12-26",
  "platform": "Instagram",
  "hook": "There's a version of you that starts in February.",
  "body": "And one that starts 'eventually'. The February intake is closing; Summer 2027 opens next. Two years of work experience counts, funding up to £11,000, classes two days a week.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#FebruaryIntake",
   "#Manchester",
   "#FundedDegrees",
   "#DecisionTime"
  ],
  "img": "assets/sat-instagram.jpg"
 },
 {
  "id": "sat-youtube",
  "date": "2026-12-26",
  "platform": "YouTube",
  "hook": "What missing the February intake actually costs (and what it doesn't)",
  "body": "It doesn't cost you the degree — Summer 2027 is open. What it costs you is time: roughly six months between a February start and a Summer start, on a route where two years of work experience already counts as your qualification.\n\nFebruary is closing now. Two-minute application, same-day review, funding up to £11,000.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#FebruaryIntake",
   "#AdultLearner",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/sat-youtube.jpg"
 },
 {
  "id": "sat-facebook",
  "date": "2026-12-26",
  "platform": "Facebook",
  "hook": "You've thought about this for years. February gives it a deadline.",
  "body": "And a deadline is the only thing that has ever moved it. The February intake is closing: two years of work experience counts as your entry route, funding up to £11,000 (£15,000 for couples and parents), classes two days a week.\n\nApplications reviewed the same day — apply today, know today.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#FebruaryIntake",
   "#Manchester",
   "#FundedDegrees",
   "#NoMoreWaiting"
  ],
  "img": "assets/sat-facebook.jpg"
 },
 {
  "id": "sat-x",
  "date": "2026-12-26",
  "platform": "X",
  "hook": "New Year's resolutions get cancelled. Enrolments don't.",
  "body": "February intake closing: £11,000 funding, two days a week, two-minute application.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#FebruaryIntake",
   "#FundedDegrees",
   "#Manchester"
  ],
  "img": "assets/sat-x.jpg"
 },
 {
  "id": "sat-linkedin",
  "date": "2026-12-26",
  "platform": "LinkedIn",
  "hook": "Intake planning: why February starters finish before the January starters catch up",
  "body": "Adult learners who wait for 'the right time' typically lose six months per postponement. The February intake is closing now; the next opens for Summer 2027. Two years of work experience replaces GCSEs and A-Levels, funding runs to £11,000, and two contact days a week preserve earning capacity.\n\nSame-day application review for February applicants.",
  "tags": [
   "#FebruaryIntake",
   "#AdultEducation",
   "#Manchester",
   "#LifelongLearning"
  ],
  "img": "assets/sat-linkedin.jpg"
 },
 {
  "id": "sat-whatsapp",
  "date": "2026-12-26",
  "platform": "WhatsApp",
  "hook": "Straight one: February is closing, Summer 2027 is next.",
  "body": "Same person, same degree — six months later. Two years of work counts, funding up to £11,000, two days a week. Two-minute application, reviewed same day.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/sat-whatsapp.jpg"
 },
 {
  "id": "sun-tiktok",
  "date": "2026-12-27",
  "platform": "TikTok",
  "hook": "Which one would you actually finish? Start that one.",
  "body": "Fourteen funded routes: BA (Hons) Global Business Management, BSc (Hons) Computing, BSc (Hons) Accounting & Financial Management, BA (Hons) Psychology with Counselling, BSc (Hons) Construction Management — plus HND and HNC pathways.\n\nFunding up to £11,000. February intake closing. funded-degrees-manchester.vercel.app",
  "tags": [
   "#CourseGuide",
   "#ManchesterDegrees",
   "#FundedDegrees",
   "#BusinessManagement",
   "#Computing"
  ],
  "img": "assets/sun-tiktok.jpg"
 },
 {
  "id": "sun-instagram",
  "date": "2026-12-27",
  "platform": "Instagram",
  "hook": "Ten degrees. Four HNDs. One decision.",
  "body": "Business Management, Computing, Accounting & Financial Management, Psychology with Counselling, Construction Management, Project Management and more — all funded routes with up to £11,000 towards tuition, two days a week in Manchester.\n\nFebruary intake closing: funded-degrees-manchester.vercel.app",
  "tags": [
   "#CourseShowcase",
   "#ManchesterDegrees",
   "#FundedDegrees",
   "#Psychology",
   "#Computing"
  ],
  "img": "assets/sun-instagram.jpg"
 },
 {
  "id": "sun-youtube",
  "date": "2026-12-27",
  "platform": "YouTube",
  "hook": "The funded routes in Manchester, in plain terms",
  "body": "Fourteen ways in: BA and BSc (Hons) degrees including Global Business Management, Computing, Accounting & Financial Management, Psychology with Counselling, Construction Management, Project Management and Business & Tourism — plus HND and HNC pathways for people who want the fastest credible route.\n\nTwo days a week. Up to £11,000 towards tuition. February intake closing, Summer 2027 open.\n\nFull course list: funded-degrees-manchester.vercel.app",
  "tags": [
   "#CourseGuide",
   "#HND",
   "#ManchesterDegrees",
   "#FundedDegrees"
  ],
  "img": "assets/sun-youtube.jpg"
 },
 {
  "id": "sun-facebook",
  "date": "2026-12-27",
  "platform": "Facebook",
  "hook": "Not sure which course? Answer this instead: which job do you want in three years?",
  "body": "The course follows the job. Business Management for the management ladder. Computing for tech. Accounting & Financial Management for the numbers. Psychology with Counselling for the people work. Construction Management for the sites. Fourteen funded routes, two days a week, up to £11,000 towards tuition.\n\nFebruary intake closing — we'll help you match the course to the job.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#CareerCourses",
   "#ManchesterDegrees",
   "#FundedDegrees",
   "#CourseGuide"
  ],
  "img": "assets/sun-facebook.jpg"
 },
 {
  "id": "sun-x",
  "date": "2026-12-27",
  "platform": "X",
  "hook": "Fourteen funded routes. The right one is the one you'd finish.",
  "body": "Computing. Business Management. Accounting & Finance. Psychology with Counselling. Construction Management. HNDs too. £11,000 funding.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#CourseShowcase",
   "#FundedDegrees",
   "#Manchester"
  ],
  "img": "assets/sun-x.jpg"
 },
 {
  "id": "sun-linkedin",
  "date": "2026-12-27",
  "platform": "LinkedIn",
  "hook": "Choosing a course is a hiring decision, not a personality test.",
  "body": "Start from the destination role and work backwards: management ladders point to BA (Hons) Global Business Management; technical careers to BSc (Hons) Computing; finance to Accounting & Financial Management; people-focused work to Psychology with Counselling; site careers to Construction Management. Fourteen funded routes across BA/BSc (Hons), HND and HNC, two contact days a week, up to £11,000 towards tuition.\n\nFebruary intake closing.",
  "tags": [
   "#TalentDevelopment",
   "#AdultEducation",
   "#Manchester",
   "#CourseGuide"
  ],
  "img": "assets/sun-linkedin.jpg"
 },
 {
  "id": "sun-whatsapp",
  "date": "2026-12-27",
  "platform": "WhatsApp",
  "hook": "If you're not sure which course, start from the job, not the title:",
  "body": "Management — Business Management. Tech — Computing. Numbers — Accounting & Finance. People — Psychology with Counselling. Sites — Construction Management.\n\nFourteen funded routes, £11,000 funding, two days a week. February is closing: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/sun-whatsapp.jpg"
 },
 {
  "id": "mon-tiktok",
  "date": "2026-12-28",
  "platform": "TikTok",
  "hook": "£11,000. That's the number nobody believes until they check.",
  "body": "Tuition funding up to £11,000 on funded degree and HND routes in Manchester — £15,000 for couples and parents. Two years of work experience counts as your entry route. Classes two days a week.\n\nTwo-minute application, same-day review. funded-degrees-manchester.vercel.app",
  "tags": [
   "#FundingExplained",
   "#FundedDegrees",
   "#Manchester",
   "#TuitionFunding"
  ],
  "img": "assets/mon-tiktok.jpg"
 },
 {
  "id": "mon-instagram",
  "date": "2026-12-28",
  "platform": "Instagram",
  "hook": "How a degree becomes £0 upfront.",
  "body": "Funding covers up to £11,000 of tuition (£15,000 for couples and parents). Two years of work experience counts as your entry qualification. Classes two days a week.\n\nFebruary intake closing — check what you'd get: funded-degrees-manchester.vercel.app",
  "tags": [
   "#TuitionFunding",
   "#FundedDegrees",
   "#Manchester",
   "#ZeroUpfront"
  ],
  "img": "assets/mon-instagram.jpg"
 },
 {
  "id": "mon-youtube",
  "date": "2026-12-28",
  "platform": "YouTube",
  "hook": "Where the £11,000 comes from — and why most people never ask",
  "body": "The plain version: funded degree and HND routes in Manchester carry tuition funding of up to £11,000 per person, rising to £15,000 where a partner or children are involved. The money exists. The gap is that most adults assume they don't qualify and never check.\n\nTwo years of work experience counts as your entry route. February intake closing, two-minute application, same-day review.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#FundingExplained",
   "#AdultLearner",
   "#Manchester",
   "#FundedDegrees"
  ],
  "img": "assets/mon-youtube.jpg"
 },
 {
  "id": "mon-facebook",
  "date": "2026-12-28",
  "platform": "Facebook",
  "hook": "You don't need savings to start. You need a two-minute check.",
  "body": "Tuition funding runs up to £11,000 on funded degree and HND routes — £15,000 for couples and parents. Two years of work experience stands in for GCSEs and A-Levels. Classes two days a week so the wage continues.\n\nFebruary intake closing, applications reviewed the same day.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#FundingExplained",
   "#Manchester",
   "#FundedDegrees",
   "#AdultEducation"
  ],
  "img": "assets/mon-facebook.jpg"
 },
 {
  "id": "mon-x",
  "date": "2026-12-28",
  "platform": "X",
  "hook": "The funding exists. The reason most adults don't get it: they never ask.",
  "body": "Up to £11,000 towards tuition. £15,000 for couples and parents. Two-minute check.\n\nfunded-degrees-manchester.vercel.app",
  "tags": [
   "#FundingExplained",
   "#FundedDegrees",
   "#Manchester"
  ],
  "img": "assets/mon-x.jpg"
 },
 {
  "id": "mon-linkedin",
  "date": "2026-12-28",
  "platform": "LinkedIn",
  "hook": "Tuition funding is under-claimed by exactly the people it was designed for.",
  "body": "Funded adult routes in Manchester carry up to £11,000 towards tuition per learner (£15,000 where a partner or children are involved). The structural reason uptake lags: adults filter themselves out before eligibility is ever tested. Two years of work experience already replaces GCSEs and A-Levels on the entry route.\n\nFebruary intake closing. Same-day review.",
  "tags": [
   "#AccessToEducation",
   "#FundingExplained",
   "#Manchester",
   "#AdultEducation"
  ],
  "img": "assets/mon-linkedin.jpg"
 },
 {
  "id": "mon-whatsapp",
  "date": "2026-12-28",
  "platform": "WhatsApp",
  "hook": "The number that changes decisions: £11,000.",
  "body": "Tuition funding up to £11,000 (£15,000 for couples and parents) on funded degrees and HNDs. Two years of work counts as your entry route. Two days a week.\n\nCheck yours in two minutes: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/mon-whatsapp.jpg"
 }
];
