const PLATFORMS = ["TikTok", "Instagram", "YouTube", "Facebook", "X", "LinkedIn", "WhatsApp"];
const WEEK = [{"date": "2026-12-22", "dow": "Tue 22 Dec", "angle": "No qualifications needed"}, {"date": "2026-12-23", "dow": "Wed 23 Dec", "angle": "2 days a week / 4 hours"}, {"date": "2026-12-24", "dow": "Thu 24 Dec", "angle": "Career change at 18-40"}, {"date": "2026-12-25", "dow": "Fri 25 Dec", "angle": "Parents & couples funding"}, {"date": "2026-12-26", "dow": "Sat 26 Dec", "angle": "Deadline urgency"}, {"date": "2026-12-27", "dow": "Sun 27 Dec", "angle": "Course showcase"}, {"date": "2026-12-28", "dow": "Mon 28 Dec", "angle": "Funding up to £11,000"}];
const POSTS = [
 {
  "id": "tue-tiktok",
  "date": "2026-12-22",
  "platform": "TikTok",
  "hook": "Two years of work experience can be your qualification.",
  "body": "Our funded two-year HND routes accept two years of relevant work experience in place of GCSEs and A-Levels. Tuition funding of up to £11,000 and classes only two days a week. The February intake is closing soon. Send us your job title and we will confirm whether it qualifies.",
  "tags": "#Manchester #FundedCourses #HND #StudyInManchester",
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-instagram",
  "date": "2026-12-22",
  "platform": "Instagram",
  "hook": "A degree route without formal qualifications.",
  "body": "Two years of relevant work experience can take you directly onto a funded two-year HND. Tuition funding up to £11,000. February intake closing soon; Summer 2027 applications open. Apply via the link in bio.",
  "tags": "#Manchester #FundedDegrees #HND #AdultEducation",
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-youtube",
  "date": "2026-12-22",
  "platform": "YouTube",
  "hook": "No qualifications? You can still study, funded.",
  "body": "Two years of relevant work experience replaces Level 3 qualifications on our two-year HND routes. Tuition funding of up to £11,000. February intake closing soon. Apply in two minutes at funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #FundedCourses #HND",
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-facebook",
  "date": "2026-12-22",
  "platform": "Facebook",
  "hook": "No formal qualifications? You may still be eligible.",
  "body": "If you have two years of work experience, you could start a funded two-year HND without GCSEs or A-Levels. Tuition funding of up to £11,000 (up to £15,000 for couples or parents). Classes run two days a week, Monday to Saturday, designed to fit around work and family. February intake closing soon; Summer 2027 applications also open. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #FundedDegrees #HND",
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-x",
  "date": "2026-12-22",
  "platform": "X",
  "hook": "Two years of work experience can replace GCSEs and A-Levels.",
  "body": "Funded two-year HND routes, tuition funding up to £11,000. February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #FundedCourses",
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-linkedin",
  "date": "2026-12-22",
  "platform": "LinkedIn",
  "hook": "University without formal qualifications: how Greater Manchester's work experience routes work.",
  "body": "Many capable adults assume university is closed to them without formal qualifications. It is not. Our two-year HND routes accept two years of relevant work experience in place of Level 3 qualifications, with tuition funding of up to £11,000. Classes run two days a week, Monday to Saturday, around work and family commitments. February intake closing soon; Summer 2027 applications open. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #AdultEducation #HigherEducation",
  "img": "assets/day1.jpg"
 },
 {
  "id": "tue-whatsapp",
  "date": "2026-12-22",
  "platform": "WhatsApp",
  "hook": "No qualifications needed*",
  "body": "Funded HND degrees with classes only two days a week. February intake closing soon. Apply in two minutes: funded-degrees-manchester.vercel.app\n*Applies to HND routes with qualifying work experience.",
  "tags": "",
  "img": "assets/day1.jpg"
 },
 {
  "id": "wed-tiktok",
  "date": "2026-12-23",
  "platform": "TikTok",
  "hook": "Study around your job, not instead of it.",
  "body": "Our degree and HND courses run just two days a week, Monday to Saturday, with funded places and tuition support of up to £11,000. The February intake is closing soon. Ideal if you are working full time or raising a family.",
  "tags": "#Manchester #StudyWhileWorking #FundedCourses #HND",
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-instagram",
  "date": "2026-12-23",
  "platform": "Instagram",
  "hook": "Two days a week. That is the commitment.",
  "body": "Funded degrees and HNDs with classes two days a week, Monday to Saturday, and tuition funding up to £11,000. February intake closing soon. Apply via the link in bio.",
  "tags": "#Manchester #FundedDegrees #StudyAndWork",
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-youtube",
  "date": "2026-12-23",
  "platform": "YouTube",
  "hook": "Two days a week, funded.",
  "body": "Classes run two days a week on all our funded degree and HND routes, so you can keep working while you study. Tuition funding up to £11,000. February intake closing soon. Apply in two minutes at funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #FundedCourses",
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-facebook",
  "date": "2026-12-23",
  "platform": "Facebook",
  "hook": "Working full time? You can still study.",
  "body": "Our funded degree and HND courses run two days a week, Monday to Saturday, so study fits around your job and your family. Tuition funding of up to £11,000 (up to £15,000 for couples or parents). February intake closing soon; Summer 2027 applications open. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #FundedDegrees",
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-x",
  "date": "2026-12-23",
  "platform": "X",
  "hook": "Two days a week is all it takes.",
  "body": "Funded degrees and HNDs, tuition funding up to £11,000. February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #FundedCourses",
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-linkedin",
  "date": "2026-12-23",
  "platform": "LinkedIn",
  "hook": "Studying alongside full-time work is possible.",
  "body": "Our funded degree and HND programmes run two days a week, Monday to Saturday, designed around employment and family commitments, with tuition funding of up to £11,000. February intake closing soon; Summer 2027 applications open. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #LifelongLearning #HigherEducation",
  "img": "assets/day2.jpg"
 },
 {
  "id": "wed-whatsapp",
  "date": "2026-12-23",
  "platform": "WhatsApp",
  "hook": "Classes just two days a week.",
  "body": "Funded degrees and HNDs, February intake closing soon. Apply in two minutes: funded-degrees-manchester.vercel.app",
  "tags": "",
  "img": "assets/day2.jpg"
 },
 {
  "id": "thu-tiktok",
  "date": "2026-12-24",
  "platform": "TikTok",
  "hook": "Thinking about a career change?",
  "body": "Whether you are 18 or 40, a funded degree or two-year HND can be the reset you have been planning. Classes two days a week, tuition funding up to £11,000, and the February intake is closing soon. Message us and we will map your route.",
  "tags": "#Manchester #CareerChange #FundedCourses",
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-instagram",
  "date": "2026-12-24",
  "platform": "Instagram",
  "hook": "It is not too late to retrain.",
  "body": "Aged 18 to 40 and ready for a change? Funded degrees and HNDs with tuition funding up to £11,000 and classes two days a week. February intake closing soon; Summer 2027 open. Apply via the link in bio.",
  "tags": "#Manchester #CareerChange #AdultEducation",
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-youtube",
  "date": "2026-12-24",
  "platform": "YouTube",
  "hook": "A funded route into your next career.",
  "body": "For 18 to 40 year olds across Greater Manchester: funded degrees and HNDs, classes two days a week, tuition funding up to £11,000. February intake closing soon. Apply at funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #CareerChange",
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-facebook",
  "date": "2026-12-24",
  "platform": "Facebook",
  "hook": "Ready for a career change?",
  "body": "Whether you are starting out at 18 or changing direction at 40, our funded degree and HND routes are built for adults across Greater Manchester. Tuition funding of up to £11,000 (up to £15,000 for couples or parents), classes two days a week, Monday to Saturday. February intake closing soon; Summer 2027 also open. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #CareerChange #FundedDegrees",
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-x",
  "date": "2026-12-24",
  "platform": "X",
  "hook": "Career change, funded.",
  "body": "Degrees and HNDs for 18 to 40 year olds, tuition funding up to £11,000. February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #CareerChange",
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-linkedin",
  "date": "2026-12-24",
  "platform": "LinkedIn",
  "hook": "Career change has a wider age window than most people think.",
  "body": "Our funded degree and HND routes serve 18 to 40 year olds across Greater Manchester, with tuition funding of up to £11,000 and classes two days a week to fit around existing work. February intake closing soon; Summer 2027 applications open. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #CareerDevelopment #AdultEducation",
  "img": "assets/day3.jpg"
 },
 {
  "id": "thu-whatsapp",
  "date": "2026-12-24",
  "platform": "WhatsApp",
  "hook": "Thinking of a career change?",
  "body": "Funded degrees and HNDs for ages 18 to 40, classes two days a week. February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": "",
  "img": "assets/day3.jpg"
 },
 {
  "id": "fri-tiktok",
  "date": "2026-12-25",
  "platform": "TikTok",
  "hook": "Funding works differently for couples and parents.",
  "body": "Couples studying together and parents with children can access tuition funding of up to £15,000 on our funded degree and HND routes. Classes run two days a week so study fits around childcare. February intake is closing soon. Message us for an eligibility check.",
  "tags": "#Manchester #FundingSupport #FundedCourses",
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-instagram",
  "date": "2026-12-25",
  "platform": "Instagram",
  "hook": "Up to £15,000 for couples and parents.",
  "body": "Tuition funding up to £15,000 is available on our funded degree and HND routes for couples and parents. Classes two days a week, around childcare and work. February intake closing soon. Apply via the link in bio.",
  "tags": "#Manchester #FundedDegrees #FamilyFirst",
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-youtube",
  "date": "2026-12-25",
  "platform": "YouTube",
  "hook": "Funding up to £15,000 for couples and parents.",
  "body": "Our funded degree and HND routes offer tuition funding of up to £15,000 for couples or parents, with classes two days a week. February intake closing soon. Check your eligibility at funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #FundingSupport",
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-facebook",
  "date": "2026-12-25",
  "platform": "Facebook",
  "hook": "Support designed for families.",
  "body": "If you are applying as a couple or as a parent, tuition funding of up to £15,000 is available on our funded degree and HND routes. Classes run two days a week, Monday to Saturday, around childcare and work commitments. February intake closing soon; Summer 2027 applications also open. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #FundedDegrees #Families",
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-x",
  "date": "2026-12-25",
  "platform": "X",
  "hook": "Couples and parents can access tuition funding of up to £15,000.",
  "body": "Funded degrees and HNDs, classes two days a week. February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #FundingSupport",
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-linkedin",
  "date": "2026-12-25",
  "platform": "LinkedIn",
  "hook": "Higher education funding recognises family circumstances.",
  "body": "Couples and parents applying through our funded degree and HND routes can access tuition funding of up to £15,000, with classes two days a week, Monday to Saturday, to fit around childcare and employment. February intake closing soon; Summer 2027 applications open. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #AdultEducation #WideningParticipation",
  "img": "assets/day4.jpg"
 },
 {
  "id": "fri-whatsapp",
  "date": "2026-12-25",
  "platform": "WhatsApp",
  "hook": "Up to £15,000 funding for couples and parents.",
  "body": "Funded degrees and HNDs, classes two days a week. February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": "",
  "img": "assets/day4.jpg"
 },
 {
  "id": "sat-tiktok",
  "date": "2026-12-26",
  "platform": "TikTok",
  "hook": "The February intake is closing.",
  "body": "Places on our funded degree and HND routes for the February intake are limited and applications close soon. Tuition funding up to £11,000, classes two days a week. Apply today at funded-degrees-manchester.vercel.app or message us to check your eligibility.",
  "tags": "#Manchester #ApplyNow #FundedCourses",
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-instagram",
  "date": "2026-12-26",
  "platform": "Instagram",
  "hook": "Last places for February.",
  "body": "Applications for the February intake on our funded degree and HND routes close soon. Tuition funding up to £11,000, classes two days a week. Apply via the link in bio today.",
  "tags": "#Manchester #ApplyNow #FundedDegrees",
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-youtube",
  "date": "2026-12-26",
  "platform": "YouTube",
  "hook": "February intake: applications closing soon.",
  "body": "If you want a February start on a funded degree or HND, apply now while places remain. Tuition funding up to £11,000, classes two days a week. Apply in two minutes at funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #ApplyNow",
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-facebook",
  "date": "2026-12-26",
  "platform": "Facebook",
  "hook": "February places are limited.",
  "body": "The February intake on our funded degree and HND routes is closing soon. Tuition funding of up to £11,000 (up to £15,000 for couples or parents), classes two days a week, Monday to Saturday. Applications are reviewed the same day they arrive. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #ApplyNow #FundedDegrees",
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-x",
  "date": "2026-12-26",
  "platform": "X",
  "hook": "February intake closing soon.",
  "body": "Funded degrees and HNDs across Greater Manchester, tuition funding up to £11,000. Apply today: funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #ApplyNow",
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-linkedin",
  "date": "2026-12-26",
  "platform": "LinkedIn",
  "hook": "A note for anyone considering a February start: applications are closing soon.",
  "body": "Places on our funded degree and HND routes for the February intake are limited. Tuition funding of up to £11,000 is available and classes run two days a week, Monday to Saturday. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #HigherEducation #ApplyNow",
  "img": "assets/day5.jpg"
 },
 {
  "id": "sat-whatsapp",
  "date": "2026-12-26",
  "platform": "WhatsApp",
  "hook": "February intake closing soon, limited places.",
  "body": "Funded degrees and HNDs. Apply now: funded-degrees-manchester.vercel.app",
  "tags": "",
  "img": "assets/day5.jpg"
 },
 {
  "id": "sun-tiktok",
  "date": "2026-12-27",
  "platform": "TikTok",
  "hook": "Ten honours degrees. Four institutions. One application.",
  "body": "Choose from BA and BSc (Hons) routes including Accounting and Financial Management, AI in Business, Construction Management and Psychology with Counselling, or two-year HNDs in Business, Cyber Security, Health and Social Care and Construction. All funded, all two days a week. February intake closing soon.",
  "tags": "#Manchester #Courses #FundedDegrees",
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-instagram",
  "date": "2026-12-27",
  "platform": "Instagram",
  "hook": "Your options, in one place.",
  "body": "BA and BSc (Hons) degrees across business, computing, construction and psychology, plus two-year HND routes in business, digital technologies, health and construction. Tuition funding up to £11,000. February intake closing soon; Summer 2027 open. Full list via the link in bio.",
  "tags": "#Manchester #StudyOptions #FundedDegrees",
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-youtube",
  "date": "2026-12-27",
  "platform": "YouTube",
  "hook": "Every course, explained.",
  "body": "Browse BA and BSc (Hons) degrees and two-year HND routes across business, computing, construction, health and psychology. Tuition funding up to £11,000, classes two days a week. February intake closing soon. Full course list at funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #Courses",
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-facebook",
  "date": "2026-12-27",
  "platform": "Facebook",
  "hook": "Explore the full course list.",
  "body": "Four-year BA and BSc (Hons) routes including Accounting and Financial Management, AI in Business, Business and Tourism, Global Business Management, Computing, Project Management, Applied Business Psychology and Psychology with Counselling. Two-year HND routes in Business, Healthcare Practice, Digital Technologies and Construction Management. Tuition funding up to £11,000 (£15,000 for couples or parents), classes two days a week. February intake closing soon. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #Courses #FundedDegrees",
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-x",
  "date": "2026-12-27",
  "platform": "X",
  "hook": "10 BA/BSc (Hons) routes, 4 HND routes, 4 awarding institutions.",
  "body": "Tuition funding up to £11,000. February intake closing soon. Course list: funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #Courses",
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-linkedin",
  "date": "2026-12-27",
  "platform": "LinkedIn",
  "hook": "One prospectus, four established institutions.",
  "body": "Our students choose from BA and BSc (Hons) routes across accounting, computing, construction and psychology, and two-year HND routes across business, digital technologies, healthcare and construction, with tuition funding of up to £11,000 and classes two days a week. February intake closing soon; Summer 2027 applications open. Full list: https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #HigherEducation",
  "img": "assets/day6.jpg"
 },
 {
  "id": "sun-whatsapp",
  "date": "2026-12-27",
  "platform": "WhatsApp",
  "hook": "10 degree routes and 4 HND routes across 4 institutions, all funded.",
  "body": "February intake closing soon. Full list and apply: funded-degrees-manchester.vercel.app",
  "tags": "",
  "img": "assets/day6.jpg"
 },
 {
  "id": "mon-tiktok",
  "date": "2026-12-28",
  "platform": "TikTok",
  "hook": "Your tuition could be covered.",
  "body": "Tuition funding of up to £11,000 is available on our degree and HND routes for eligible applicants. Classes two days a week, February intake closing soon. Message us to check what you qualify for.",
  "tags": "#Manchester #Funding #FundedDegrees",
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-instagram",
  "date": "2026-12-28",
  "platform": "Instagram",
  "hook": "Up to £11,000 towards your degree.",
  "body": "Tuition funding up to £11,000 is available for eligible applicants on our funded degree and HND routes. Classes two days a week. February intake closing soon. Apply via the link in bio.",
  "tags": "#Manchester #Funding #AdultEducation",
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-youtube",
  "date": "2026-12-28",
  "platform": "YouTube",
  "hook": "How the £11,000 tuition funding works.",
  "body": "Tuition funding of up to £11,000 is available on our funded degree and HND routes for eligible applicants, with up to £15,000 for couples or parents. Classes two days a week. February intake closing soon. Check your route at funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #Funding",
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-facebook",
  "date": "2026-12-28",
  "platform": "Facebook",
  "hook": "What the funding covers.",
  "body": "Eligible applicants on our funded degree and HND routes can receive tuition funding of up to £11,000, and up to £15,000 for couples or parents. Classes run two days a week, Monday to Saturday. February intake closing soon; Summer 2027 applications open. Apply at https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #Funding #FundedDegrees",
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-x",
  "date": "2026-12-28",
  "platform": "X",
  "hook": "Tuition funding up to £11,000.",
  "body": "Funded degree and HND routes for eligible applicants. February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #Funding",
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-linkedin",
  "date": "2026-12-28",
  "platform": "LinkedIn",
  "hook": "Tuition funding of up to £11,000 is available on our degree and HND routes.",
  "body": "For eligible applicants across Greater Manchester, with classes two days a week, Monday to Saturday. February intake closing soon; Summer 2027 applications open. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #Funding #HigherEducation",
  "img": "assets/day7.jpg"
 },
 {
  "id": "mon-whatsapp",
  "date": "2026-12-28",
  "platform": "WhatsApp",
  "hook": "Tuition funding up to £11,000 for eligible applicants.",
  "body": "Funded degrees and HNDs, February intake closing soon. Apply: funded-degrees-manchester.vercel.app",
  "tags": "",
  "img": "assets/day7.jpg"
 }
];
