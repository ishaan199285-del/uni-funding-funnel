const PLATFORMS = ["TikTok", "Instagram", "YouTube", "Facebook", "X", "LinkedIn", "WhatsApp"];
const WEEK = [{"date": "2026-12-22", "dow": "Tue 22 Dec", "angle": "No qualifications needed"}, {"date": "2026-12-23", "dow": "Wed 23 Dec", "angle": "2 days a week / 4 hours"}, {"date": "2026-12-24", "dow": "Thu 24 Dec", "angle": "Career change at 18-40"}, {"date": "2026-12-25", "dow": "Fri 25 Dec", "angle": "Parents & couples funding"}, {"date": "2026-12-26", "dow": "Sat 26 Dec", "angle": "Deadline urgency"}, {"date": "2026-12-27", "dow": "Sun 27 Dec", "angle": "Course showcase"}, {"date": "2026-12-28", "dow": "Mon 28 Dec", "angle": "Funding up to £11,000"}];
const POSTS = [
 {
  "id": "tue-tiktok",
  "date": "2026-12-22",
  "platform": "TikTok",
  "hook": "GCSEs? We don’t need them.",
  "body": "2 years of work experience is your way in. Our funded 2-year HND routes accept work experience instead of qualifications, with up to £11,000 funding and classes just 2 days a week. February intake is closing soon. Duet us with your job title and we’ll tell you if it counts.",
  "tags": "#Manchester #Oldham #Bolton #FundedCourses #HND #NoQualificationsNeeded #StudyManchester #Rochdale",
  "variants": [
   {
    "hook": "Your job title could be your qualification.",
    "body": "Warehouse, care, retail, construction — 2 years of it counts as your way into a funded 2-year HND. Up to £11,000 funding, classes 2 days a week. February intake closing soon.",
    "tags": "#Manchester #Oldham #Bolton #FundedCourses #HND"
   },
   {
    "hook": "POV: you thought uni wasn’t for you.",
    "body": "No GCSEs needed when you’ve got 2 years’ work experience. Funded HND routes, up to £11,000, 2 days a week on campus. February closing soon.",
    "tags": "#Manchester #FundedCourses #HND #StudyManchester",
    "img": "assets/campus_poster.jpg"
   }
  ],
  "status": "redone",
  "decision": "redo"
 },
 {
  "id": "tue-ig",
  "date": "2026-12-22",
  "platform": "Instagram",
  "hook": "Think you need qualifications to get a degree? Wrong.",
  "body": "2 years' work experience can take you straight onto a funded 2-year HND. Up to £11,000 funding. February intake closing soon, Summer 2027 open. Tap the link in bio to apply.",
  "tags": "#ManchesterStudents #StudyManchester #Oldham #Bolton #Rochdale #FundedCourses #DegreeWithoutALevels",
  "img": "assets/flyer.jpg",
  "variants": [
   {
    "hook": "Work experience > qualifications.",
    "body": "Our funded HND routes swap qualifications for 2 years' work experience. £11,000 funding. February intake closing soon, Summer 2027 open. Link in bio.",
    "tags": "#ManchesterStudents #FundedCourses #HND"
   },
   {
    "hook": "The degree they said you couldn’t get.",
    "body": "No Level 3? No problem — 2 years of work experience takes you straight onto a funded 2-year HND. February closing soon. Link in bio.",
    "tags": "#Oldham #Bolton #FundedCourses #DegreeWithoutALevels",
    "img": "assets/campus_poster.jpg"
   }
  ]
 },
 {
  "id": "tue-yt",
  "date": "2026-12-22",
  "platform": "YouTube",
  "hook": "No Qualifications? You can still study — funded.",
  "body": "2 years' work experience can replace qualifications on our 2-year HND routes. Funding up to £11,000. February intake closing soon — apply in 2 minutes at funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #Oldham #Bolton #FundedCourses",
  "variants": [
   {
    "hook": "How to get a funded degree with NO qualifications.",
    "body": "The 2-year HND route explained: 2 years' work experience, £11,000 funding, classes 2 days a week. February intake closing soon — apply in 2 minutes.",
    "tags": "#Manchester #FundedCourses #HND"
   },
   {
    "hook": "£11,000 funding, no GCSEs, 2 days a week.",
    "body": "The degree route for working people across Greater Manchester. February closing soon — apply in 2 minutes at funded-degrees-manchester.vercel.app.",
    "tags": "#Oldham #Bolton #FundedCourses"
   }
  ]
 },
 {
  "id": "tue-fb",
  "date": "2026-12-22",
  "platform": "Facebook",
  "hook": "No qualifications? No problem.",
  "body": "If you've got 2 years of work experience, you could start a funded 2-year HND without needing GCSEs or A-Levels. Funding up to £11,000 (up to £15,000 for couples or parents). Classes just 2 days a week, Monday to Saturday, so it fits around work and family. February intake is closing soon — Summer 2027 applications also open. Apply in 2 minutes: https://funded-degrees-manchester.vercel.app",
  "tags": "Groups: Manchester · Oldham · Bolton community groups",
  "img": "assets/flyer.jpg",
  "variants": [
   {
    "hook": "Been working since school? That counts.",
    "body": "2 years of work experience can replace qualifications on our funded 2-year HND routes. Up to £11,000 funding, or £15,000 for couples and parents. 2 days a week, Monday to Saturday. February intake closing soon. Apply: https://funded-degrees-manchester.vercel.app",
    "tags": "Groups: Manchester · Oldham · Bolton community groups",
    "img": "assets/campus_poster.jpg"
   },
   {
    "hook": "Funded degrees for people without A-Levels.",
    "body": "Our HND routes accept 2 years' work experience instead of qualifications. £11,000 funding. Classes 2 days a week. February closing soon, Summer 2027 open. Apply in 2 minutes: https://funded-degrees-manchester.vercel.app",
    "tags": "Groups: Manchester · Oldham · Bolton community groups"
   }
  ]
 },
 {
  "id": "tue-x",
  "date": "2026-12-22",
  "platform": "X",
  "hook": "No GCSEs? 2 years' work experience counts instead.",
  "body": "Funded 2-year HND routes. Up to £11k funding. February intake closing soon. Apply in 2 minutes 👇 funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #Oldham #Bolton",
  "variants": [
   {
    "hook": "No qualifications needed. Really.",
    "body": "2 years' work experience = your ticket onto a funded 2-year HND. Up to £11k. February closing soon. funded-degrees-manchester.vercel.app",
    "tags": "#Manchester #FundedCourses"
   },
   {
    "hook": "£11,000 funding. No GCSEs. 2 days a week.",
    "body": "The HND route Greater Manchester's workers are using to get degrees. February closing soon. funded-degrees-manchester.vercel.app",
    "tags": "#Oldham #Bolton #Manchester"
   }
  ]
 },
 {
  "id": "tue-li",
  "date": "2026-12-22",
  "platform": "LinkedIn",
  "hook": "University without qualifications: how Greater Manchester's work experience routes work.",
  "body": "Many people assume university is closed to them without qualifications. It isn't. Our 2-year HND routes accept 2 years' relevant work experience in place of Level 3 qualifications — and tuition funding of up to £11,000 can cover the cost. Classes run 2 days a week, Monday to Saturday, designed around work and family commitments. February intake closing soon; Summer 2027 applications open. Apply: https://funded-degrees-manchester.vercel.app",
  "tags": "#Manchester #HND #AdultEducation",
  "variants": [
   {
    "hook": "The qualification gap is a myth. Here's the route.",
    "body": "2 years of relevant work experience can replace Level 3 qualifications on our funded HND routes, with up to £11,000 tuition funding. 2 days a week on campus, built around work and family. February closing soon. Apply: https://funded-degrees-manchester.vercel.app",
    "tags": "#Manchester #HND"
   },
   {
    "hook": "Upskilling Greater Manchester's workforce.",
    "body": "For anyone in work without formal qualifications: our 2-year HND routes convert experience into a funded degree pathway. £11,000 funding, 2 study days a week. February closing soon. https://funded-degrees-manchester.vercel.app",
    "tags": "#AdultEducation #Manchester"
   }
  ]
 },
 {
  "id": "tue-wa",
  "date": "2026-12-22",
  "platform": "WhatsApp",
  "hook": "No qualifications needed* — 2 years' work experience counts.",
  "body": "Funded HND degrees, study just 2 days a week. February intake closing soon. Apply in 2 mins: funded-degrees-manchester.vercel.app",
  "tags": "*HND routes with qualifying work experience",
  "img": "assets/flyer.jpg",
  "variants": [
   {
    "hook": "Your job counts. Your degree is funded.",
    "body": "2 years' work experience = entry to a funded 2-year HND. 2 days a week. February closing soon: funded-degrees-manchester.vercel.app",
    "tags": "*HND routes with qualifying work experience"
   },
   {
    "hook": "£11,000 funding — no GCSEs needed*",
    "body": "Funded HND degrees, 2 days a week study around work. February intake closing soon. funded-degrees-manchester.vercel.app",
    "tags": "*HND routes with qualifying work experience",
    "img": "assets/campus_poster.jpg"
   }
  ]
 }
];
