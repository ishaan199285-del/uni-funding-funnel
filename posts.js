const PLATFORMS = ["TikTok", "Instagram", "YouTube", "Facebook", "X", "LinkedIn", "WhatsApp"];
const WEEK = [{"date": "2026-12-22", "dow": "Tue 22 Dec", "angle": "No qualifications needed"}, {"date": "2026-12-23", "dow": "Wed 23 Dec", "angle": "2 days a week / 4 hours"}, {"date": "2026-12-24", "dow": "Thu 24 Dec", "angle": "Career change at 18-40"}, {"date": "2026-12-25", "dow": "Fri 25 Dec", "angle": "Parents & couples funding"}, {"date": "2026-12-26", "dow": "Sat 26 Dec", "angle": "Deadline urgency"}, {"date": "2026-12-27", "dow": "Sun 27 Dec", "angle": "Course showcase"}, {"date": "2026-12-28", "dow": "Mon 28 Dec", "angle": "Funding up to £11,000"}];
const POSTS = [
 {
  "id": "tue-tiktok",
  "date": "2026-12-22",
  "platform": "TikTok",
  "hook": "Your job title could be worth a degree.",
  "body": "Here is what most people are never told: two years of work experience can replace GCSEs and A-Levels on our funded two-year HND routes. Tuition funding of up to £11,000, classes just two days a week, and the February intake is closing. Send us your job title in a message and we will tell you whether it qualifies.",
  "tags": [
   "#Manchester",
   "#FundedCourses",
   "#HND",
   "#NoQualificationsNeeded"
  ],
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-instagram",
  "date": "2026-12-22",
  "platform": "Instagram",
  "hook": "They said you needed A-Levels. You needed two years of work.",
  "body": "On our funded HND routes, two years of relevant work experience takes the place of formal qualifications. Up to £11,000 towards your tuition, and classes two days a week so your job stays intact. February intake closing soon; Summer 2027 open. The application takes two minutes: link in bio.",
  "tags": [
   "#Manchester",
   "#FundedDegrees",
   "#AdultEducation",
   "#HND",
   "#NoQualificationsNeeded"
  ],
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-youtube",
  "date": "2026-12-22",
  "platform": "YouTube",
  "hook": "No GCSEs, no A-Levels, no problem. Here is the route nobody mentions.",
  "body": "Two years of relevant work experience replaces Level 3 qualifications on our funded two-year HND routes, with tuition funding of up to £11,000 and classes only two days a week. We walk through exactly how the work-experience route works and how to check whether your job qualifies. February intake closing soon. Apply in two minutes at funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#FundedCourses",
   "#HND",
   "#CareerChange"
  ],
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-facebook",
  "date": "2026-12-22",
  "platform": "Facebook",
  "hook": "You left school without qualifications. University was never off the table.",
  "body": "If GCSEs and A-Levels passed you by, you have probably assumed the degree route was closed. It is not. On our funded two-year HND programmes, two years of relevant work experience counts as your entry route, so the career you built on the job becomes your ticket into higher education. Tuition funding covers up to £11,000, and up to £15,000 if you apply as a couple or as a parent. Classes run two days a week, Monday to Saturday, around work and family. February intake closing soon; Summer 2027 applications are also open. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#FundedDegrees",
   "#HND",
   "#AdultEducation"
  ],
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-x",
  "date": "2026-12-22",
  "platform": "X",
  "hook": "Two years of work experience is a qualification here. Up to £11,000 funding. February closes soon.",
  "body": "Funded two-year HND routes for adults across Greater Manchester. Apply: funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#FundedCourses",
   "#HND"
  ],
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-linkedin",
  "date": "2026-12-22",
  "platform": "LinkedIn",
  "hook": "The most overlooked entry route into higher education is already on your CV.",
  "body": "Many capable professionals assume a missing Level 3 qualification locks them out of a degree. Our two-year HND routes treat two years of relevant work experience as the equivalent entry route, with tuition funding of up to £11,000 and a timetable of two days a week built around full-time employment. For employers, this is also a way to formalise the skills your team already has. February intake closing soon; Summer 2027 open. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#AdultEducation",
   "#HigherEducation",
   "#CareerDevelopment"
  ],
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-whatsapp",
  "date": "2026-12-22",
  "platform": "WhatsApp",
  "hook": "No GCSEs needed. Two years' work experience qualifies you.",
  "body": "Funded two-year HNDs, tuition funding up to £11,000, classes two days a week. February intake closing soon. Apply in two minutes: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/day1.jpg"
 },
 {
  "id": "wed-tiktok",
  "date": "2026-12-23",
  "platform": "TikTok",
  "hook": "A degree you can hold down a job at the same time.",
  "body": "Classes run just two days a week, Monday to Saturday, on every funded degree and HND route we offer, with tuition funding of up to £11,000. February intake closing soon. If you have been putting study off because of work, this timetable was designed for exactly that problem.",
  "tags": [
   "#Manchester",
   "#StudyWhileWorking",
   "#FundedCourses",
   "#HND"
  ],
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-instagram",
  "date": "2026-12-23",
  "platform": "Instagram",
  "hook": "Two days a week. That is the whole commitment.",
  "body": "Funded degrees and HNDs with classes two days a week, Monday to Saturday, and up to £11,000 towards tuition. Keep the job, keep the income, add the qualification. February intake closing soon; apply via the link in bio.",
  "tags": [
   "#Manchester",
   "#FundedDegrees",
   "#StudyAndWork",
   "#AdultEducation"
  ],
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-youtube",
  "date": "2026-12-23",
  "platform": "YouTube",
  "hook": "How people with full-time jobs study for a degree in 2 days a week.",
  "body": "Every funded degree and HND route runs classes just two days a week, Monday to Saturday, so study fits around employment and family. Tuition funding up to £11,000. February intake closing soon. Full course list and application at funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#FundedCourses",
   "#StudyWhileWorking"
  ],
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-facebook",
  "date": "2026-12-23",
  "platform": "Facebook",
  "hook": "Working full time is not a reason to delay a degree. It is the reason this timetable exists.",
  "body": "Our funded degree and HND courses run two days a week, Monday to Saturday, so your job, your income and your family keep their space. Tuition funding of up to £11,000, and up to £15,000 for couples or parents. February intake closing soon; Summer 2027 open. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#FundedDegrees",
   "#StudyWhileWorking"
  ],
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-x",
  "date": "2026-12-23",
  "platform": "X",
  "hook": "A funded degree in two days a week. February intake closes soon.",
  "body": "Funded degrees and HNDs, tuition funding up to £11,000. Apply: funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#FundedCourses"
  ],
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-linkedin",
  "date": "2026-12-23",
  "platform": "LinkedIn",
  "hook": "Flexibility in higher education is a design decision. Here is what it looks like.",
  "body": "Our funded degree and HND programmes run two days a week, Monday to Saturday, deliberately built around full-time employment and family commitments, with tuition funding of up to £11,000. Adult learners should not have to choose between income and qualification; this timetable exists so they do not have to. February intake closing soon; Summer 2027 open. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#LifelongLearning",
   "#HigherEducation"
  ],
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-whatsapp",
  "date": "2026-12-23",
  "platform": "WhatsApp",
  "hook": "Degree in 2 days a week. Your job stays on.",
  "body": "Funded degrees and HNDs, tuition funding up to £11,000. February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/day2.jpg"
 },
 {
  "id": "thu-tiktok",
  "date": "2026-12-24",
  "platform": "TikTok",
  "hook": "18 or 40: the funded route does not ask your age. It asks your goal.",
  "body": "Whether you are 18 and planning ahead or 40 and resetting, funded degree and HND routes exist for exactly this. Classes two days a week, tuition funding up to £11,000, February intake closing soon. Message us your goal and we will map the route to it.",
  "tags": [
   "#Manchester",
   "#CareerChange",
   "#FundedCourses"
  ],
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-instagram",
  "date": "2026-12-24",
  "platform": "Instagram",
  "hook": "It is not too late. It is February.",
  "body": "Aged 18 to 40 and ready for something different? Funded degrees and HNDs, tuition funding up to £11,000, classes two days a week. February intake closing soon; Summer 2027 open. Link in bio.",
  "tags": [
   "#Manchester",
   "#CareerChange",
   "#AdultEducation",
   "#FundedDegrees"
  ],
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-youtube",
  "date": "2026-12-24",
  "platform": "YouTube",
  "hook": "Changing career with a funded degree: what it actually takes.",
  "body": "For 18 to 40 year olds across Greater Manchester: funded degrees and HNDs, classes two days a week, tuition funding up to £11,000. February intake closing soon. Apply at funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#CareerChange"
  ],
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-facebook",
  "date": "2026-12-24",
  "platform": "Facebook",
  "hook": "The career you want is not behind you. It is two days a week away.",
  "body": "Whether you are starting out at 18 or changing direction at 40, our funded degree and HND routes are built for adults across Greater Manchester. Tuition funding of up to £11,000 (up to £15,000 for couples or parents), classes two days a week, Monday to Saturday. February intake closing soon; Summer 2027 also open. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#CareerChange",
   "#FundedDegrees"
  ],
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-x",
  "date": "2026-12-24",
  "platform": "X",
  "hook": "Career change, funded. Degrees and HNDs for ages 18 to 40.",
  "body": "Tuition funding up to £11,000. February intake closes soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#CareerChange"
  ],
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-linkedin",
  "date": "2026-12-24",
  "platform": "LinkedIn",
  "hook": "Career change has a wider age window than most people believe.",
  "body": "Our funded degree and HND routes serve 18 to 40 year olds across Greater Manchester, with tuition funding of up to £11,000 and classes two days a week to fit around existing employment. A planned change of direction at 40 is not a risk; drifting without a plan is. February intake closing soon; Summer 2027 open. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#CareerDevelopment",
   "#AdultEducation"
  ],
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-whatsapp",
  "date": "2026-12-24",
  "platform": "WhatsApp",
  "hook": "Career change? Ages 18-40, funded, 2 days a week.",
  "body": "Tuition funding up to £11,000. February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/day3.jpg"
 },
 {
  "id": "fri-tiktok",
  "date": "2026-12-25",
  "platform": "TikTok",
  "hook": "Studying as a couple or a parent changes the number: £15,000.",
  "body": "Couples studying together and parents with children can access tuition funding of up to £15,000 on our funded degree and HND routes, with classes two days a week so childcare keeps its space. February intake closing soon. Message us for an eligibility check.",
  "tags": [
   "#Manchester",
   "#FundingSupport",
   "#FundedCourses"
  ],
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-instagram",
  "date": "2026-12-25",
  "platform": "Instagram",
  "hook": "The funding goes up when family is involved. Up to £15,000.",
  "body": "Tuition funding up to £15,000 for couples and parents on our funded degree and HND routes. Classes two days a week, around childcare and work. February intake closing soon. Link in bio.",
  "tags": [
   "#Manchester",
   "#FundedDegrees",
   "#FamilyFirst",
   "#FundingSupport"
  ],
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-youtube",
  "date": "2026-12-25",
  "platform": "YouTube",
  "hook": "Why couples and parents qualify for more funding. Up to £15,000.",
  "body": "Our funded degree and HND routes offer tuition funding of up to £15,000 for couples or parents, with classes two days a week. February intake closing soon. Check your eligibility at funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#FundingSupport"
  ],
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-facebook",
  "date": "2026-12-25",
  "platform": "Facebook",
  "hook": "Family is not a barrier to study. In funding terms, it is an advantage.",
  "body": "Applying as a couple or as a parent raises available tuition funding to £15,000 on our funded degree and HND routes. Classes run two days a week, Monday to Saturday, around childcare and work. February intake closing soon; Summer 2027 also open. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#FundedDegrees",
   "#Families"
  ],
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-x",
  "date": "2026-12-25",
  "platform": "X",
  "hook": "Couples and parents: tuition funding rises to £15,000.",
  "body": "Funded degrees and HNDs, classes two days a week. February closes soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#FundingSupport"
  ],
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-linkedin",
  "date": "2026-12-25",
  "platform": "LinkedIn",
  "hook": "Higher education funding recognises family circumstances. Know the threshold.",
  "body": "Couples and parents applying through our funded degree and HND routes can access tuition funding of up to £15,000, with classes two days a week, Monday to Saturday, built around childcare and employment. February intake closing soon; Summer 2027 open. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#AdultEducation",
   "#WideningParticipation"
  ],
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-whatsapp",
  "date": "2026-12-25",
  "platform": "WhatsApp",
  "hook": "Couples and parents: funding up to £15,000.",
  "body": "Funded degrees and HNDs, 2 days a week. February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/day4.jpg"
 },
 {
  "id": "sat-tiktok",
  "date": "2026-12-26",
  "platform": "TikTok",
  "hook": "The February intake has a finish line, and it is close.",
  "body": "Places on our funded degree and HND routes for February are limited and applications close soon. Tuition funding up to £11,000, classes two days a week. Apply today at funded-degrees-manchester.vercel.app, or message us to check your eligibility first.",
  "tags": [
   "#Manchester",
   "#ApplyNow",
   "#FundedCourses"
  ],
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-instagram",
  "date": "2026-12-26",
  "platform": "Instagram",
  "hook": "Last places for February.",
  "body": "Applications for the February intake on our funded degree and HND routes close soon. Tuition funding up to £11,000, classes two days a week. Apply via the link in bio today.",
  "tags": [
   "#Manchester",
   "#ApplyNow",
   "#FundedDegrees"
  ],
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-youtube",
  "date": "2026-12-26",
  "platform": "YouTube",
  "hook": "February intake: applications close soon. Here is what to do today.",
  "body": "If you want a February start on a funded degree or HND, apply now while places remain. Tuition funding up to £11,000, classes two days a week. Applications are reviewed the same day they arrive. Apply in two minutes at funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#ApplyNow"
  ],
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-facebook",
  "date": "2026-12-26",
  "platform": "Facebook",
  "hook": "February places are allocated, not reserved. Same-day review, closing soon.",
  "body": "The February intake on our funded degree and HND routes is closing soon. Tuition funding of up to £11,000 (up to £15,000 for couples or parents), classes two days a week, Monday to Saturday. Applications are reviewed the same day they arrive, so the earlier yours lands, the earlier you have your answer. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#ApplyNow",
   "#FundedDegrees"
  ],
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-x",
  "date": "2026-12-26",
  "platform": "X",
  "hook": "February intake closing soon. Applications reviewed same day.",
  "body": "Funded degrees and HNDs, tuition funding up to £11,000. Apply today: funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#ApplyNow"
  ],
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-linkedin",
  "date": "2026-12-26",
  "platform": "LinkedIn",
  "hook": "A note for anyone considering a February start: the window is narrow.",
  "body": "Places on our funded degree and HND routes for the February intake are limited. Tuition funding of up to £11,000 is available and classes run two days a week, Monday to Saturday. Applications are reviewed the same day they arrive. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#HigherEducation",
   "#ApplyNow"
  ],
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-whatsapp",
  "date": "2026-12-26",
  "platform": "WhatsApp",
  "hook": "February closing soon. Same-day review.",
  "body": "Funded degrees and HNDs. Apply now: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/day5.jpg"
 },
 {
  "id": "sun-tiktok",
  "date": "2026-12-27",
  "platform": "TikTok",
  "hook": "Ten honours degrees. Four HND routes. One two-minute application.",
  "body": "Accounting and Financial Management, AI in Business, Construction Management, Psychology with Counselling, plus HNDs in Business, Cyber Security, Health and Social Care and Construction. All funded, all two days a week. February intake closing soon. Full list at funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#Courses",
   "#FundedDegrees"
  ],
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-instagram",
  "date": "2026-12-27",
  "platform": "Instagram",
  "hook": "Your options, in one place.",
  "body": "BA and BSc (Hons) degrees across business, computing, construction and psychology, plus two-year HND routes in business, digital technologies, health and construction. Tuition funding up to £11,000. February intake closing soon; Summer 2027 open. Full list via the link in bio.",
  "tags": [
   "#Manchester",
   "#StudyOptions",
   "#FundedDegrees"
  ],
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-youtube",
  "date": "2026-12-27",
  "platform": "YouTube",
  "hook": "Every course, explained in one place.",
  "body": "Browse BA and BSc (Hons) degrees and two-year HND routes across business, computing, construction, health and psychology. Tuition funding up to £11,000, classes two days a week. February intake closing soon. Full course list at funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#Courses"
  ],
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-facebook",
  "date": "2026-12-27",
  "platform": "Facebook",
  "hook": "Ten degree routes, four institutions, one application.",
  "body": "Four-year BA and BSc (Hons) routes including Accounting and Financial Management, AI in Business, Business and Tourism, Global Business Management, Computing, Project Management, Applied Business Psychology and Psychology with Counselling. Two-year HND routes in Business, Healthcare Practice, Digital Technologies and Construction Management. Tuition funding up to £11,000 (£15,000 for couples or parents), classes two days a week. February intake closing soon. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#Courses",
   "#FundedDegrees"
  ],
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-x",
  "date": "2026-12-27",
  "platform": "X",
  "hook": "10 BA/BSc routes. 4 HND routes. 4 institutions. 1 application.",
  "body": "Tuition funding up to £11,000. February closes soon. Course list: funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#Courses"
  ],
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-linkedin",
  "date": "2026-12-27",
  "platform": "LinkedIn",
  "hook": "One prospectus, four established institutions.",
  "body": "Our students choose from BA and BSc (Hons) routes across accounting, computing, construction and psychology, and two-year HND routes across business, digital technologies, healthcare and construction, with tuition funding of up to £11,000 and classes two days a week. February intake closing soon; Summer 2027 open. Full list: https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#HigherEducation"
  ],
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-whatsapp",
  "date": "2026-12-27",
  "platform": "WhatsApp",
  "hook": "10 degrees + 4 HNDs, 4 institutions, all funded.",
  "body": "February intake closing soon. Full list and apply: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/day6.jpg"
 },
 {
  "id": "mon-tiktok",
  "date": "2026-12-28",
  "platform": "TikTok",
  "hook": "Someone else can pay up to £11,000 of your tuition. Check if that is you.",
  "body": "Tuition funding of up to £11,000 is available on our degree and HND routes for eligible applicants, and up to £15,000 for couples or parents. Classes two days a week, February intake closing soon. Message us and we will check what you qualify for.",
  "tags": [
   "#Manchester",
   "#Funding",
   "#FundedDegrees"
  ],
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-instagram",
  "date": "2026-12-28",
  "platform": "Instagram",
  "hook": "Up to £11,000 towards your degree.",
  "body": "Tuition funding up to £11,000 for eligible applicants on our funded degree and HND routes, with up to £15,000 for couples and parents. Classes two days a week. February intake closing soon. Link in bio.",
  "tags": [
   "#Manchester",
   "#Funding",
   "#AdultEducation",
   "#FundedDegrees"
  ],
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-youtube",
  "date": "2026-12-28",
  "platform": "YouTube",
  "hook": "How the £11,000 tuition funding actually works.",
  "body": "Tuition funding of up to £11,000 is available on our funded degree and HND routes for eligible applicants, with up to £15,000 for couples or parents. Classes two days a week. February intake closing soon. Check your route at funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#Funding"
  ],
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-facebook",
  "date": "2026-12-28",
  "platform": "Facebook",
  "hook": "What the funding covers, and how to find out what you would get.",
  "body": "Eligible applicants on our funded degree and HND routes can receive tuition funding of up to £11,000, and up to £15,000 for couples or parents. Classes run two days a week, Monday to Saturday. February intake closing soon; Summer 2027 applications open. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#Funding",
   "#FundedDegrees"
  ],
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-x",
  "date": "2026-12-28",
  "platform": "X",
  "hook": "Tuition funding up to £11,000. £15,000 for couples and parents.",
  "body": "Funded degrees and HNDs. February closes soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#Funding"
  ],
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-linkedin",
  "date": "2026-12-28",
  "platform": "LinkedIn",
  "hook": "Tuition funding of up to £11,000 is available on our degree and HND routes.",
  "body": "For eligible applicants across Greater Manchester, with classes two days a week, Monday to Saturday. February intake closing soon; Summer 2027 applications open. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": [
   "#Manchester",
   "#Funding",
   "#HigherEducation"
  ],
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-whatsapp",
  "date": "2026-12-28",
  "platform": "WhatsApp",
  "hook": "Tuition funding up to £11,000. Check your eligibility.",
  "body": "Funded degrees and HNDs, February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": [],
  "img": "assets/day7.jpg"
 }
];
