/* Student Hub site app: central config, announcement banner, hero photo slideshow,
   Student Opportunity Finder, event capture. Edit SITE_CONFIG to change messaging. */
var SITE_CONFIG = {
  announce: {
    enabled: true,
    arrow: "\u279C",
    message: "ADMISSIONS CLOSING SOON \u2014 REGISTER TODAY",
    repeatsPerHalf: 4,
    speedSeconds: 26
  },
  hero: {
    secondsPerSlide: 7,
    slides: [
      { src: "assets/campus_manchester.jpg",  city: "Manchester",  sub: "Manchester Metropolitan University, Business School" },
      { src: "assets/campus_birmingham.jpg",  city: "Birmingham",  sub: "University of Birmingham, Library" },
      { src: "assets/campus_leeds.jpg",       city: "Leeds",       sub: "University of Leeds, Esther Simpson Building" },
      { src: "assets/campus_nottingham.jpg",  city: "Nottingham",  sub: "University of Nottingham, Geospatial Building" },
      { src: "assets/campus_bristol.jpg",     city: "Bristol",     sub: "University of Bristol, Temple Quarter Enterprise Campus" },
      { src: "assets/campus_newcastle.jpg",   city: "Newcastle",   sub: "Newcastle University, Frederick Douglass Centre" }
    ]
  },
  funding: { single: 11000, family: 15000 }
};

/* ---------- shared catalogue (verified against the live prospectus & timetable data) ---------- */
var COURSES = [
 { name:"BSc (Hons) Accounting & Financial Management", level:"BA & BSc (Hons)", years:"4 years", inst:"Canterbury Christ Church University", instNote:"", tags:["accounting","business","management"], ambitions:["grow","career","job"], who:"For people who want to handle money, budgets and business decisions with confidence — whether that leads to an accountancy role, a finance function, or running your own books properly.", skills:"Financial accounting, management accounting, budgeting and forecasting, business law basics, using financial data to make decisions.", next:"Progression could include professional accountancy study, finance roles, or using the grounding to run your own business finances.", entry:"Degree routes start from a foundation year — Level 3 qualifications help, and our team maps your exact route on your callback. HND routes accept 2+ years' work experience instead of qualifications." },
 { name:"BSc (Hons) Construction Management", level:"BA & BSc (Hons)", years:"4 years", inst:"Bath Spa University", instNote:"", tags:["construction","management"], ambitions:["skill","career","owner"], who:"For people already working on sites or in trades who want to move up to running projects, and career-changers who want a structured, in-demand industry.", skills:"Project planning and control, construction technology, site management, health and safety law, cost and contract management.", next:"Progression could include site or project management roles, or chartered-construction study routes after graduating.", entry:"Includes a foundation year — no A-Levels required to start. Team confirms your exact route on your callback." },
 { name:"BSc (Hons) AI in Business", level:"BA & BSc (Hons)", years:"4 years", inst:"", instNote:"Awarding institution shown on your prospectus — we confirm the exact university at your callback.", tags:["business","tech"], ambitions:["business","owner","job"], who:"For people who want to understand how AI is changing companies — and be the person in the room who knows how to use it, whether employed or building something of their own.", skills:"AI fundamentals for business, data-driven decision making, automation of business processes, digital strategy, ethics of AI.", next:"Progression could include digital transformation roles, consulting, or applying AI tools inside your own business.", entry:"Degree routes start from a foundation year — our team maps your exact route on your callback." },
 { name:"BSc (Hons) Business and Tourism", level:"BA & BSc (Hons)", years:"4 years", inst:"Canterbury Christ Church University", instNote:"", tags:["business","tourism"], ambitions:["job","career","business"], who:"For people drawn to hospitality, travel and events who want the business engine behind them — operations, marketing, customer strategy.", skills:"Tourism and hospitality operations, marketing, customer experience management, event planning, business fundamentals.", next:"Progression could include management roles across hotels, travel, events and visitor attractions, or your own venture in the sector.", entry:"Degree routes start from a foundation year — our team maps your exact route on your callback." },
 { name:"BA (Hons) Global Business and Entrepreneurship", level:"BA & BSc (Hons)", years:"4 years", inst:"", instNote:"Awarding institution shown on your prospectus — we confirm the exact university at your callback.", tags:["business","entrepreneurship"], ambitions:["founder","business"], who:"For people with a business idea — or the ambition to have one — who want planning, funding and growth skills around real entrepreneurship.", skills:"Business planning, opportunity evaluation, entrepreneurial finance, marketing and sales, operations for early-stage ventures.", next:"Progression could include starting your own venture, self-employment, or startup-support roles. See our Student Toolkit for Start Up Loans and GOV.UK business support.", entry:"Degree routes start from a foundation year — our team maps your exact route on your callback." },
 { name:"BA (Hons) Global Business Management", level:"BA & BSc (Hons)", years:"4 years", inst:"University of Suffolk", instNote:"", tags:["business","management"], ambitions:["owner","grow","career"], who:"For people already running something — or managing a team — who want the full management toolkit: strategy, people, money and international trade.", skills:"Strategy, leadership, operations, international business, financial management, people management.", next:"Progression could include senior management roles, growing an existing business, or postgraduate study such as an MSc.", entry:"Also available as a Level 4 direct entry route if you already hold a Level 3 — our team confirms your route. Foundation-year entry needs no A-Levels." },
 { name:"BA (Hons) Computing", level:"BA & BSc (Hons)", years:"4 years", inst:"Bath Spa University", instNote:"", tags:["tech"], ambitions:["job","skill","career"], who:"For career-changers and upskillers who want practical computing ability — software, systems and data — that employers can actually use.", skills:"Programming, software development lifecycle, databases, networks and security fundamentals, problem solving with code.", next:"Progression could include developer, analyst or support roles, or combining technical skills with business study like our AI in Business degree.", entry:"Includes a foundation year — no A-Levels required to start." },
 { name:"BA (Hons) Project Management", level:"BA & BSc (Hons)", years:"4 years", inst:"Bath Spa University", instNote:"", tags:["management","business"], ambitions:["career","management"], who:"For people who already get things done at work and want the formal skills and credibility behind the title — planning, budgets, stakeholders, delivery.", skills:"Project planning, risk and stakeholder management, budgeting, Agile and traditional delivery methods, leading project teams.", next:"Progression could include project and programme roles across industries, or postgraduate study such as an MSc in Project Management.", entry:"Includes a foundation year — no A-Levels required to start." },
 { name:"BA (Hons) Applied Business Psychology", level:"BA & BSc (Hons)", years:"4 years", inst:"", instNote:"Awarding institution shown on your prospectus — we confirm the exact university at your callback.", tags:["psychology","business"], ambitions:["career","management"], who:"For people who want to understand what makes teams, customers and organisations tick — useful for management, HR, marketing and service roles.", skills:"Consumer and organisational psychology, communication, motivation and behaviour, research methods, people-centred problem solving.", next:"Progression could include people, marketing and operations roles, or further psychology study.", entry:"Degree routes start from a foundation year — our team maps your exact route on your callback." },
 { name:"BA (Hons) Psychology with Counselling", level:"BA & BSc (Hons)", years:"4 years", inst:"Bath Spa University", instNote:"", tags:["psychology","health"], ambitions:["fresh","career","skill"], who:"For people who want to understand people — and possibly build a helping career — while studying part-time around life.", skills:"Core psychology, counselling approaches, listening and communication skills, research and ethics, mental-health literacy.", next:"Progression could include further counselling or psychology training, and support roles across health, education and community services.", entry:"Includes an integrated foundation year — no A-Levels required to start." },
 { name:"HND in Business", level:"HND/HNC", years:"2 years", inst:"Pearson", instNote:"", tags:["business","management"], ambitions:["fresh","job","founder","grow"], who:"The fastest credible route into business study for adults: two years, two days a week, no formal qualifications needed if you have qualifying work experience.", skills:"Business environment, marketing, finance, managing people, business strategy — a practical, employer-focused curriculum.", next:"Progression usually continues to the final year of a related degree (a 'top-up'), or straight into supervisory and management-track roles.", entry:"No qualifications needed with 2+ years' work experience (proof requested). GCSEs or a Level 3 also work — the team confirms your route." },
 { name:"HNC/HND in Healthcare Practice for England", level:"HND/HNC", years:"2 years", inst:"Pearson", instNote:"", tags:["health"], ambitions:["fresh","skill","job"], who:"For people who want a caring, structured career in health and social care — including those returning to education after time away.", skills:"Person-centred care practice, safeguarding, health and wellbeing, professional values, work-based learning.", next:"Progression could include healthcare assistant and support roles, degree top-ups in health-related subjects, or further professional training.", entry:"No qualifications needed with 2+ years' work experience (proof requested). The team confirms placement and DBS requirements at your callback." },
 { name:"HND in Digital Technologies", level:"HND/HNC", years:"2 years", inst:"Pearson", instNote:"", tags:["tech"], ambitions:["job","skill","career"], who:"For people who want a technical career without a four-year commitment — including specialisms like cyber security.", skills:"Networking, security fundamentals, programming, data and cloud basics, professional practice.", next:"Progression could include IT support, security and analyst-track roles, or a degree top-up in computing.", entry:"No qualifications needed with 2+ years' work experience (proof requested). GCSEs also fine." },
 { name:"HND in Construction (Construction Management)", level:"HND/HNC", years:"2 years", inst:"Pearson", instNote:"", tags:["construction","management"], ambitions:["skill","job","career"], who:"For site-experienced people who want the management credential in two years instead of four.", skills:"Construction technology, site management, estimating, contract administration, health and safety management.", next:"Progression could include site management roles or a degree top-up in construction management.", entry:"No qualifications needed with 2+ years' work experience (proof requested)." },
 { name:"MSc Global Business", level:"Postgraduate (MSc)", years:"Postgraduate", inst:"Bath Spa University", instNote:"", tags:["business","management"], ambitions:["career","grow"], who:"For graduates stepping up to international management. Shown on our current prospectus — ask about entry requirements on your callback.", skills:"Global strategy, cross-border operations, leadership, international marketing and finance.", next:"Progression could include international management roles or further research study.", entry:"Usually a first degree is required — the team confirms your eligibility." },
 { name:"MSc Project Management", level:"Postgraduate (MSc)", years:"Postgraduate", inst:"Bath Spa University", instNote:"", tags:["management"], ambitions:["career","management"], who:"For graduates who want project leadership as their career. Shown on our current prospectus — ask about entry requirements on your callback.", skills:"Advanced project control, programme management, risk, procurement and leadership.", next:"Progression could include senior project and programme roles.", entry:"Usually a first degree is required — the team confirms your eligibility." }
];
var COURSE_MAP = {}; COURSES.forEach(function(c,i){ COURSE_MAP[c.name]=i; });

/* ---------- announcement banner ---------- */
(function(){
  var cfg=SITE_CONFIG.announce, host=document.getElementById('aband');
  if(!host||!cfg.enabled) return;
  var track=document.createElement('div'); track.className='atrack';
  var half=document.createElement('span'); half.className='ahalf';
  for(var r=0;r<cfg.repeatsPerHalf;r++){
    var item=document.createElement('span'); item.className='aitem';
    var a=document.createElement('span'); a.className='aarrow'; a.setAttribute('aria-hidden','true'); a.textContent=cfg.arrow;
    var t=document.createElement('span'); t.textContent=' '+cfg.message+' ';
    item.appendChild(a); item.appendChild(t); half.appendChild(item);
  }
  track.appendChild(half); track.appendChild(half.cloneNode(true));
  track.style.animationDuration=cfg.speedSeconds+'s';
  host.appendChild(track);
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){ host.classList.add('nomove'); }
})();

/* ---------- hero photo slideshow (UK university cities) ---------- */
(function(){
  var stack=document.getElementById('herostack'); if(!stack) return;
  var cfg=SITE_CONFIG.hero, reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var slides=[], cur=0, timer=null, running=!reduced;
  cfg.slides.forEach(function(s,idx){
    var d=document.createElement('div'); d.className='hslide'+(idx===0?' on':'');
    var im=document.createElement('img');
    im.alt=''; im.setAttribute('aria-hidden','true'); im.decoding='async';
    if(idx===0){ im.src=s.src; if('fetchPriority' in im) im.fetchPriority='high'; }
    else { im.loading='lazy'; im.setAttribute('data-src',s.src); }
    var lab=document.createElement('div'); lab.className='citylabel';
    var b=document.createElement('b'); b.textContent=s.city;
    lab.appendChild(b);
    if(s.sub){ var sp=document.createElement('span'); sp.textContent=s.sub; lab.appendChild(sp); }
    d.appendChild(im); d.appendChild(lab); stack.appendChild(d);
    slides.push({el:d,img:im,label:s.city,bad:false,loaded:idx===0});
    im.addEventListener('error',function(){ slides[idx].bad=true; d.classList.remove('on'); d.style.display='none'; if(idx===cur)advance(); });
  });
  function prime(i){ var s=slides[i]; if(s&&!s.loaded&&s.img.hasAttribute('data-src')){ s.img.src=s.img.getAttribute('data-src'); s.img.removeAttribute('data-src'); s.loaded=true; } }
  function show(i,user){
    var n=slides.length;
    slides.forEach(function(s,k){ s.el.classList.toggle('on',k===i); });
    cur=(i+n)%n; prime(cur); dots(cur);
    if(user)restart();
  }
  function advance(){ var n=slides.length; for(var k=1;k<=n;k++){ var j=(cur+k)%n; if(!slides[j].bad){ show(j); return; } } }
  function restart(){ if(timer)clearTimeout(timer); if(!running) return; timer=setTimeout(advance, cfg.secondsPerSlide*1000); }
  /* dots */
  var dotsEl=document.getElementById('hdots');
  slides.forEach(function(s,idx){ if(s.bad) return; var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Show scene '+(idx+1)+': '+s.label); b.addEventListener('click',function(){ show(idx,true); }); dotsEl.appendChild(b); });
  function dots(i){ var bs=dotsEl.querySelectorAll('button'); bs.forEach(function(b,k){ b.classList.toggle('on',k===i); b.setAttribute('aria-current',k===i?'true':'false'); }); }
  var pp=document.getElementById('hpause');
  function setRunning(r){ running=r; pp.textContent=r?'\u23F8':'\u25B6'; pp.setAttribute('aria-label',r?'Pause slideshow':'Play slideshow'); if(r){restart();}else{ if(timer)clearTimeout(timer); } }
  if(pp){ pp.addEventListener('click',function(){ setRunning(!running); }); if(reduced){ setRunning(false); } }
  /* swipe */
  var tx=0; stack.addEventListener('touchstart',function(e){ tx=e.changedTouches[0].clientX; },{passive:true});
  stack.addEventListener('touchend',function(e){ var dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>42){ dx<0?advance():show(cur-1,true); } },{passive:true});
  stack.setAttribute('tabindex','0');
  stack.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'){advance();} else if(e.key==='ArrowLeft'){show(cur-1,true);} });
  /* only run when visible + tab active */
  if('IntersectionObserver' in window){ new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ if(running){restart();} } else { if(timer)clearTimeout(timer); } }); },{threshold:.25}).observe(stack); }
  document.addEventListener('visibilitychange',function(){ if(document.hidden){ if(timer)clearTimeout(timer); } else if(running){ restart(); } });
  prime(0); dots(0); if(running) restart();
})();

/* ---------- Student Opportunity Finder ---------- */
(function(){
  var root=document.getElementById('finder'); if(!root) return;
  var ICONS={fresh:'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 5h-2v5.6l4.3 2.5 1-1.7-3.3-1.9Z',
    founder:'M13 2 3 14h7v8h2v-8h7Zm3 14h2v6h-2Zm4 3h2v3h-2Z',
    grow:'M4 20h16v-2H4Zm2-4 3-4 3 2 4-6 2 1.5-5.2 7L9.7 13 8 15.5Z',
    job:'M10 3h4a2 2 0 0 1 2 2v2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2Zm0 4h4V5h-4Z',
    career:'M4 18h6v-8H4Zm10 0h6V8h-6Zm0-12v2H4v2h16V6Z',
    skill:'M12 2 4 6v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6Zm-1.2 12.5-2.3-2.3 1.4-1.4.9.9 3.3-3.3 1.4 1.4Z',
    mgmt:'M16 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm0 2c-2.7 0-6 1.3-6 4v2h6v-2a5 5 0 0 1 2.2-3.9A9 9 0 0 0 8 13Zm8 0c-1 0-2.1.2-3 .6A5 5 0 0 1 15 17v2h6v-2c0-2.7-3.3-4-6-4Z',
    back:'M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7v3l4-4-4-4Zm-2 5v6h5v-2h-3V8Z',
    explore:'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm3.5 14.5L11 12l-4.5-1.5L8 6l4.5 4.5Z'};
  var AMB=[
    {id:'fresh',   label:'I want a fresh start.',              icon:'fresh'},
    {id:'founder', label:'I want to start my own business.',   icon:'founder'},
    {id:'grow',    label:'I want to grow my existing business.',icon:'grow'},
    {id:'job',     label:'I want a better job.',               icon:'job'},
    {id:'career',  label:'I want to progress in my career.',   icon:'career'},
    {id:'skill',   label:'I want to learn a practical skill.', icon:'skill'},
    {id:'mgmt',    label:'I want to move into management.',    icon:'mgmt'},
    {id:'back',    label:"I'm returning to education.",        icon:'back'},
    {id:'explore', label:"I'm not sure yet. I want to explore my options.", icon:'explore'}
  ];
  var QS=[
    {id:'work',   label:'Are you currently employed?', options:[['yes','Yes'],['no','No'],['self','I run my own business']], all:true},
    {id:'return', label:'Are you completely new to education, or returning after a break?', options:[['new','Completely new'],['back','Returning after a break'],['studying','I studied recently']], all:true},
    {id:'flex',   label:'Would flexible study matter to you? (2 days a week, Mon\u2013Sat)', options:[['yes','Yes, that matters'],['no','Not important']], all:true},
    {id:'support',label:'Would financial or learning support be important to you?', options:[['yes','Yes'],['no','Not important']], all:true},
    {id:'staff',  label:'Do you already employ people?', options:[['yes','Yes'],['no','Not yet']], ask:['grow']}
  ];
  var RECS={
    fresh:['HND in Business','BA (Hons) Global Business Management','BA (Hons) Psychology with Counselling'],
    founder:['BA (Hons) Global Business and Entrepreneurship','HND in Business','BSc (Hons) AI in Business'],
    grow:['BA (Hons) Global Business Management','BSc (Hons) Accounting & Financial Management','HND in Business'],
    job:['HND in Business','HND in Digital Technologies','BA (Hons) Computing'],
    career:['BA (Hons) Project Management','BSc (Hons) Accounting & Financial Management','HND in Business'],
    skill:['HND in Construction (Construction Management)','HNC/HND in Healthcare Practice for England','BSc (Hons) Construction Management'],
    mgmt:['BA (Hons) Project Management','HND in Business','BA (Hons) Global Business Management'],
    back:['HND in Business','BA (Hons) Global Business Management','BA (Hons) Psychology with Counselling'],
    explore:[]
  };
  var WHY={
    'HND in Business':{fresh:'Two years, two days a week, and no formal qualifications needed with qualifying work experience — the most direct reset we offer.',back:'Built for adults returning after time away: small steps, 2 days a week, and a recognised Level 5 qualification in two years.',job:'The fastest credible business credential for people moving up without stopping work.',founder:'Covers marketing, finance and strategy — the toolkit most first-time founders are missing.',grow:'Sharpen strategy, people and money skills around the business you already run.',career:'Adds a recognised management credential to your experience.',skill:'A practical, employer-focused curriculum rather than abstract theory.',mgmt:'Step one towards formal management responsibility.'},
    'BA (Hons) Global Business Management':{fresh:'A full degree with a foundation year, so you can start with no A-Levels and finish with a BA (Hons).',back:'Foundation-year entry is designed for people restarting study.',grow:'Strategy, leadership and international trade — the skills for scaling what you have built.',owner:'Strategy, leadership and international trade — the skills for scaling what you have built.',career:'A full honours degree that opens senior management doors.'},
    'BA (Hons) Global Business and Entrepreneurship':{founder:'Purpose-built around planning, funding and launching real ventures.',business:'Purpose-built around planning, funding and launching real ventures.'},
    'BSc (Hons) AI in Business':{founder:'Learn to use AI the way growing businesses now need — automation, data and digital strategy.',job:'AI skills are becoming the differentiator in business roles.'},
    'BSc (Hons) Accounting & Financial Management':{grow:'Know your numbers: budgeting, forecasting and financial control for your own business or an employer.',career:'Finance literacy is the qualification gap that holds back most operational careers.',management:'Adds finance to your management toolkit.'},
    'BA (Hons) Project Management':{career:'Turns "the person who gets it done" into a formally qualified project professional.',mgmt:'Management delivery skills with a recognised degree behind them.'},
    'HND in Digital Technologies':{job:'Two years to a technical credential employers recognise — including cyber security specialisms.',skill:'Hands-on tech skills without a four-year commitment.'},
    'BA (Hons) Computing':{job:'A full computing degree from a foundation year — no A-Levels needed to start.',skill:'Programming, systems and data, taught from scratch.'},
    'HND in Construction (Construction Management)':{skill:'Turns site experience into a management credential in two years.',career:'The step from trades to running sites.'},
    'BSc (Hons) Construction Management':{skill:'A four-year route from no A-Levels to construction management.',career:'The step from trades to running projects.'},
    'HNC/HND in Healthcare Practice for England':{skill:'Practical, work-based health and social care training with flexible study.',fresh:'A structured, caring career direction with two days a week of study.',back:'Work-based learning suits people restarting after time away.'},
    'BA (Hons) Psychology with Counselling':{fresh:'Understand people, rebuild confidence, and open helping-profession doors.',skill:'Counselling-approach skills useful across people-facing careers.'}
  };
  function el(id){ return document.getElementById(id); }
  var grid=el('fgrid'), qwrap=el('fqwrap'), recs=el('frecs');
  var state={ambition:null, answers:{}, skipped:[]};
  try{ var p=new URLSearchParams(location.search); var a=p.get('ambition'); if(a&&AMB.some(function(x){return x.id===a;})){ state.ambition=a; setTimeout(function(){ pickAmbition(a); },0);} }catch(e){}
  AMB.forEach(function(a){
    var b=document.createElement('button'); b.type='button'; b.className='fcard';
    b.innerHTML='<span class="fic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+ICONS[a.icon]+'"/></svg></span><span class="flabel">'+a.label+'</span>';
    b.addEventListener('click',function(){ track('finder_ambition',{ambition:a.id}); pickAmbition(a.id); });
    grid.appendChild(b);
  });
  function pickAmbition(id){
    state.ambition=id;
    el('fstep1').hidden=true; el('fstep2').hidden=false;
    qwrap.innerHTML='';
    var qs=QS.filter(function(q){ return q.all || (q.ask&&q.ask.indexOf(id)>-1); });
    qs.forEach(function(q){
      var box=document.createElement('div'); box.className='fq';
      var lab=document.createElement('div'); lab.className='fqlabel'; lab.textContent=q.label; box.appendChild(lab);
      var row=document.createElement('div'); row.className='fqr';
      q.options.forEach(function(o){
        var c=document.createElement('button'); c.type='button'; c.className='fchip'; c.textContent=o[1];
        c.addEventListener('click',function(){ track('finder_answer',{question:q.id,answer:o[0]}); state.answers[q.id]=o[0]; row.querySelectorAll('.fchip').forEach(function(x){x.classList.remove('picked');}); c.classList.add('picked'); });
        row.appendChild(c);
      });
      var skip=document.createElement('button'); skip.type='button'; skip.className='fskip'; skip.textContent='Skip this question';
      skip.addEventListener('click',function(){ state.skipped.push(q.id); row.querySelectorAll('.fchip').forEach(function(x){x.classList.remove('picked');}); skip.classList.add('done'); });
      box.appendChild(row); box.appendChild(skip); qwrap.appendChild(box);
    });
    var nb=document.createElement('button'); nb.type='button'; nb.className='btn'; nb.textContent='Show me my options \u2192';
    nb.addEventListener('click',function(){ el('fstep2').hidden=true; el('fstep3').hidden=false; buildRecs(); recs.scrollIntoView({behavior:'smooth',block:'start'}); });
    qwrap.appendChild(nb);
  }
  function buildRecs(){
    recs.innerHTML='';
    el('fstep4').hidden=false;
    var list=RECS[state.ambition]||[];
    if(!list.length){
      recs.innerHTML='<div class="frec"><p>You told us you\u2019re not sure yet — that\u2019s a completely normal place to start. Two good ways forward:</p><ul><li>Explore the full course list on our <a href="courses.html">courses page</a> — you can filter by the career you want.</li><li>Request a callback and an adviser will map your options with you over the phone. No pressure, no commitment.</li></ul><a class="btn" href="#apply" data-rec="explore">Request a callback \u2192</a></div>';
      bindRec('explore','Not sure yet — explore my options'); return;
    }
    list.forEach(function(name){
      var c=COURSES[COURSE_MAP[name]]; if(!c) return;
      var d=document.createElement('div'); d.className='frec';
      var inst=c.inst?('<b>Awarded by '+c.inst+'</b>'):('<b>'+c.instNote+'</b>');
      d.innerHTML='<h4>'+c.name+'</h4><p class="fmeta"><span>'+c.level+'</span><span>'+c.years+'</span><span>2 days a week \u00b7 Mon\u2013Sat</span></p><p>'+inst+'</p><p><b>Why this fits:</b> '+(WHY[name]&&WHY[name][state.ambition]?WHY[name][state.ambition]:'A strong match for what you told us you want to achieve.')+'</p><p class="fskills">'+c.skills+'</p><p class="fnext"><b>Where it could lead:</b> '+c.next+'</p><p class="ffund">Funding: up to \u00a3'+SITE_CONFIG.funding.single.toLocaleString('en-GB')+' single / \u00a3'+SITE_CONFIG.funding.family.toLocaleString('en-GB')+' couple or with children, subject to eligibility \u2014 confirmed at enrolment.</p><a class="btn" href="#apply" data-rec="'+name.replace(/"/g,'')+'">Enquire about this course \u2192</a>';
      recs.appendChild(d);
    });
    bindRec(null,null);
  }
  function bindRec(_,__){
    recs.querySelectorAll('a[data-rec]').forEach(function(a){
      a.addEventListener('click',function(){ track('finder_enquiry_click',{course:a.getAttribute('data-rec')}); prefillForm(a.getAttribute('data-rec')); });
    });
  }
  function prefillForm(courseName){
    var f=document.querySelector('form.formcard'); if(!f) return;
    var amb=(AMB.find(function(x){return x.id===state.ambition;})||{label:''}).label.replace(/^I /,'You ');
    var ai=f.querySelector('[name=Ambition]'); if(ai) ai.value=state.ambition||'';
    var notes=f.querySelector('[name="Finder notes"]');
    if(notes){
      var lines=['Ambition: '+(state.ambition||'not specified')];
      Object.keys(state.answers).forEach(function(k){ var q=QS.find(function(x){return x.id===k;}); lines.push(q.label+' — '+(q.options.filter(function(o){return o[0]===state.answers[k];})[0]||['',''])[1]); });
      if(state.skipped.length) lines.push('Skipped: '+state.skipped.join(', '));
      notes.value=lines.join(' | ');
    }
    var sel=f.querySelector('select[name=course]');
    if(sel&&courseName&&courseName!=='explore'){
      var opt=Array.prototype.find.call(sel.options,function(o){ return o.textContent.indexOf(courseName.split(' (')[0])>-1 || o.textContent===courseName; });
      if(opt) sel.value=opt.value||opt.textContent;
    }
    var msg=f.querySelector('[name=message]');
    if(msg&&!msg.value){
      msg.value='Via Student Opportunity Finder. Goal: '+(state.ambition||'exploring options')+'. I\u2019d like to talk about my options and funding.';
    }
    track('finder_form_prefilled',{course:courseName||'explore'});
  }
  /* enquiry-kind chips at step 4 */
  var kinds=document.querySelectorAll('#fkind button');
  kinds.forEach(function(k){ k.addEventListener('click',function(){ kinds.forEach(function(x){x.classList.remove('picked');}); k.classList.add('picked'); var f=document.querySelector('form.formcard'); var m=f&&f.querySelector('[name=message]'); if(m&&!m.value){ m.value='Request: '+k.getAttribute('data-kind')+'.'; } }); });
})();

/* ---------- lightweight first-party event capture ---------- */
var __SH_EVENTS=[];
function track(name,data){
  __SH_EVENTS.push({e:name,d:data||{},ts:new Date().toISOString()});
  try{ sessionStorage.setItem('sh_events',JSON.stringify(__SH_EVENTS.slice(-40))); }catch(err){}
}
(function(){
  document.querySelectorAll('[data-cta]').forEach(function(a){ a.addEventListener('click',function(){ track('cta_click',{cta:a.getAttribute('data-cta')}); }); });
  document.querySelectorAll('.fcalc input,.fcalc select').forEach(function(i){ i.addEventListener('change',function(){ track('calc_used',{calc:i.closest('.fcalc').id}); },{once:true}); });
  var f=document.querySelector('form.formcard');
  if(f){ f.addEventListener('submit',function(ev){
      try{
        var ev=[]; try{ ev=JSON.parse(sessionStorage.getItem('sh_events')||'[]'); }catch(e){}
        var j=f.querySelector('[name="Finder tracking"]');
        if(!j){ j=document.createElement('input'); j.type='hidden'; j.name='Finder tracking'; f.appendChild(j); }
        j.value=JSON.stringify({events:ev.slice(-12)});
      }catch(e){}
      if(f.__native) return;
      ev.preventDefault();
      var o={}; new FormData(f).forEach(function(v,k){ if(typeof v==='string') o[k]=v; });
      var q=new URLSearchParams(location.search); var ls='';
      try{ ls=localStorage.getItem('enq_src')||''; }catch(e){}
      o.page=location.pathname+location.search;
      o.utm={ source:q.get('utm_source')||ls||'', medium:q.get('utm_medium')||'', campaign:q.get('utm_campaign')||'', content:q.get('utm_content')||'' };
      o.ref=document.referrer||'';
      var b=f.querySelector('button[type=submit]'); if(b){ b.disabled=true; b.textContent='Sending\u2026'; }
      fetch('/api/enquiry',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(o) })
        .then(function(r){ return r.json().then(function(j){ return {ok:r.ok, j:j}; }); })
        .then(function(x){ if(x.ok && x.j && x.j.ok){ location.href='/index.html?thanks=1'; } else { native(); } })
        .catch(native);
      function native(){ f.__native=true; f.submit(); }
  },true); }
  /* lazy-load below-the-fold images */
  document.querySelectorAll('img').forEach(function(img,k){ if(k>2){ img.loading='lazy'; } });
})();
