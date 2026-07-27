/* ===================== DATA ===================== */

const NAV_LINKS = ['Home', 'About', 'Courses', 'Why Us', 'Test Series', 'Results', 'Testimonials', 'Contact'];

const HERO_TAGS = ['ICSE', 'ISC', 'CBSE', 'WB', 'BBA', 'BCA', 'B.Tech', 'B.Sc', 'B.A', 'B.Com', 'MBA', 'MCA', 'JEE Main', 'JEE Advanced', 'NEET'];

const HERO_STATS = [
  { value: '30+', label: 'Years Experience' },
  { value: '3 Lakh+', label: 'Students Taught' },
  { value: '15–20', label: 'Yrs Avg Faculty Exp' },
  { value: '26 Lakhs+', label: 'Expert Tutors' },
];

const ICONS = {
  award: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  graduationCap: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
  users: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  clock: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  monitor: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  home: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  bookOpen: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  target: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  atom: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/></svg>',
  calculator: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/></svg>',
  mapPin: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  check: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  fileText: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z"/><polyline points="14 2 14 8 20 8"/></svg>',
  barChart: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
  trophy: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M17 4h3a2 2 0 0 1-2 4M7 4H4a2 2 0 0 0 2 4"/></svg>',
  lightbulb: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M15.09 14c.18-.98.65-1.74 1.41-2.5A6 6 0 1 0 8 11.5c.55.6.98 1.15 1.5 2.5"/></svg>',
  star: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="0"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12"/></svg>',
  quote: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>',
  mail: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
};

const ABOUT_ITEMS = [
  { icon: 'award', title: '31 Years of Excellence', desc: 'A trusted name in education since 1995.' },
  { icon: 'graduationCap', title: 'Highly Qualified Teachers', desc: 'Faculty with 15-20 years experience.' },
  { icon: 'users', title: 'One-to-One Teaching', desc: 'Personalized attention for every student.' },
  { icon: 'clock', title: 'Flexible Timings', desc: 'Classes as per your schedule.' },
  { icon: 'monitor', title: 'Online + Offline', desc: 'Choose your preferred learning mode.' },
  { icon: 'home', title: 'Home Tutors', desc: 'Expert teachers at your doorstep.' },
  { icon: 'bookOpen', title: 'Experienced Faculty', desc: 'Average 15-20 years of teaching experience.' },
  { icon: 'target', title: 'Result Oriented', desc: '95%+ success rate across all programs.' },
];

const COURSE_CATEGORIES = [
  { group: 'School Classes', icon: 'bookOpen', courses: ['Nursery', 'Primary (1-5)', 'Middle School (6-8)', 'Secondary (9-10)', 'Higher Secondary (11-12)'] },
  { group: 'Graduation & Professional', icon: 'graduationCap', courses: ['B.Tech', 'BCA', 'B.Com', 'B.Sc', 'B.A.', 'Engineering Subjects'] },
  { group: 'Competitive Exams', icon: 'atom', courses: ['JEE Main', 'JEE Advanced', 'NEET', 'WBJEE', 'CAT', 'CA Foundation'] },
  { group: 'Foundation & More', icon: 'calculator', courses: ['Foundation', 'Olympiad', 'Boards', 'Mock Exams'] },
];

const TUITION_MODES = [
  { icon: 'home', title: 'Offline Home Tuition', desc: 'Expert teachers visit your home for personalized one-on-one teaching sessions. Learn in the comfort of your own space.', features: ['One-on-One Attention', 'At Your Doorstep', 'Flexible Scheduling', 'All Subjects Covered'] },
  { icon: 'monitor', title: 'Online Classes', desc: 'High-quality live interactive classes from anywhere. Same expert teachers, same personalized attention — just online.', features: ['Live Interactive Sessions', 'Learn from Anywhere', 'Screen Sharing & Whiteboard', 'Recorded Sessions Available'] },
];

const TUITION_HIGHLIGHTS = [
  { icon: 'mapPin', label: 'Available Across Kolkata', sub: 'All areas covered' },
  { icon: 'clock', label: 'Flexible Timings', sub: 'Morning to evening slots' },
  { icon: 'users', label: 'Expert Faculty', sub: '15-20 years experience' },
];

const WHY_US_REASONS = ['31 Years Experience', '3,00,000+ Students Taught', 'Teachers with 15–20 Years Experience', 'Free Demo Classes', 'Individual Attention', 'Weekly Progress Report', 'Doubt Solving', 'Test Series', 'Mock Exams', 'Online Classes', 'Offline Home Tuition', 'Competitive Exam Preparation', 'Affordable Fees'];

const EXAMS = ['JEE Main', 'JEE Advanced', 'NEET', 'WBJEE', 'Boards'];

const TEST_SERIES_FEATURES = [
  { icon: 'fileText', label: 'Online Tests' },
  { icon: 'barChart', label: 'Performance Analytics' },
  { icon: 'trophy', label: 'AIR Ranking' },
  { icon: 'lightbulb', label: 'Detailed Solutions' },
  { icon: 'clock', label: 'Timed Mock Tests' },
  { icon: 'target', label: 'PYQ Practice' },
];

const RESULTS_STATS = [
  { value: 30, suffix: '+', label: 'Years' },
  { value: 300000, suffix: '+', label: 'Students', display: '3 Lakhs+' },
  { value: 95, suffix: '%', label: 'Success Rate' },
  { value: 100, suffix: '+', label: 'Expert Tutors' },
];

const TESTIMONIALS = [
  { name: 'Ananya Sharma', role: 'JEE Advanced Qualified', text: 'Educare HomeTutor completely changed my preparation strategy. The one-on-one sessions helped me understand concepts deeply.', rating: 5 },
  { name: 'Rajesh Kumar', role: 'Parent', text: 'My daughter scored 98% in boards thanks to the excellent teachers. The weekly progress reports kept us informed.', rating: 5 },
  { name: 'Priya Singh', role: 'NEET Qualified', text: 'The best decision I made was to join Educare. Their experienced faculty made biology and chemistry so easy to grasp.', rating: 5 },
  { name: 'Suresh Patel', role: 'Parent', text: 'Flexible timings and home tuition made it so convenient. The quality of teaching is unmatched.', rating: 5 },
  { name: 'Arjun Das', role: 'WBJEE Top 500', text: 'The test series and mock exams prepared me perfectly for WBJEE. Got rank under 500!', rating: 5 },
  { name: 'Meera Gupta', role: 'Class 10 Topper', text: 'Individual attention from my tutor helped me score 97% in class 10 boards. Forever grateful to Educare!', rating: 5 },
];

const GALLERY_PHOTOS = [
  { src: 'https://images.fillout.com/orgid-685643/flowpublicid-nhs5dtortr/widgetid-default/vS5b8DZRduzZDKbiyfJCe2/pasted-image-1784874361720-6xre5lkk.jpg', alt: 'Educare Home Tutors' },
  { src: 'https://images.fillout.com/orgid-685643/flowpublicid-nhs5dtortr/widgetid-default/dzU7dVMouViUmBtnqJpeyD/pasted-image-1784874361793-th8h9eia.jpg', alt: 'Educare Home Tutors' },
  { src: 'https://images.fillout.com/orgid-685643/flowpublicid-nhs5dtortr/widgetid-default/6hsWisixaFnnWYg55EdTZi/pasted-image-1784874386987-0k5ne0d3.jpg', alt: 'Educare Home Tutors' },
];

const FAQS = [
  { q: 'How do I book a free demo class?', a: 'Simply fill out the form on our website or call us. Our team will schedule a demo class within 24 hours.' },
  { q: 'What subjects do you offer tuition for?', a: 'We offer all subjects from Nursery to Graduation including JEE, NEET, WBJEE, CUET and other competitive exam preparation.' },
  { q: 'Are your tutors experienced?', a: 'Yes, all our tutors have 15-20 years of average teaching experience and are highly qualified.' },
  { q: 'Do you provide online classes?', a: 'Yes, we offer both online and offline home tuition as per your convenience.' },
  { q: 'What are the fees?', a: 'Our fees are affordable and vary by class, subject and mode. Contact us for a personalized quote.' },
  { q: 'How is progress tracked?', a: 'We provide weekly progress reports, regular tests and parent-teacher meetings to ensure student growth.' },
];

const FOOTER_COURSES = ['Nursery - Class 12', 'JEE Main & Advanced', 'NEET', 'WBJEE', 'CUET', 'Graduation'];
const FOOTER_LINKS = ['Home', 'About', 'Courses', 'Test Series', 'Results', 'Contact'];

/* ===================== RENDER HELPERS ===================== */

function slugify(l) {
  return l.toLowerCase().replace(' ', '-');
}

function renderNav() {
  const desktop = document.getElementById('nav-links-desktop');
  const mobile = document.getElementById('nav-links-mobile');

  NAV_LINKS.forEach((l) => {
    const btnDesktop = document.createElement('button');
    btnDesktop.className = 'px-3 py-1.5 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-all';
    btnDesktop.textContent = l;
    btnDesktop.dataset.scrollTo = slugify(l);
    desktop.appendChild(btnDesktop);

    const btnMobile = document.createElement('button');
    btnMobile.className = 'text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all text-sm';
    btnMobile.textContent = l;
    btnMobile.dataset.scrollTo = slugify(l);
    mobile.appendChild(btnMobile);
  });

  const enrollBtn = document.createElement('button');
  enrollBtn.className = 'mt-2 px-5 py-3 bg-primary text-white text-sm font-semibold rounded-full';
  enrollBtn.textContent = 'Enroll Now';
  enrollBtn.dataset.scrollTo = 'contact';
  mobile.appendChild(enrollBtn);
}

function renderHero() {
  const tags = document.getElementById('hero-tags');
  HERO_TAGS.forEach((t) => {
    const span = document.createElement('span');
    span.className = 'px-3 py-1 rounded-full bg-white/10 text-white/80 border border-white/10';
    span.textContent = t;
    tags.appendChild(span);
  });

  const stats = document.getElementById('hero-stats');
  HERO_STATS.forEach((s) => {
    const div = document.createElement('div');
    div.className = 'glass rounded-2xl p-5 text-center hover:bg-white/15 transition-all';
    div.innerHTML = `<div class="text-2xl md:text-3xl font-black text-white mb-1">${s.value}</div><div class="text-white/60 font-bold text-base">${s.label}</div>`;
    stats.appendChild(div);
  });
}

function renderAbout() {
  const grid = document.getElementById('about-grid');
  ABOUT_ITEMS.forEach((item, i) => {
    const div = document.createElement('div');
    div.setAttribute('data-reveal', '');
    div.dataset.delay = i * 80;
    div.className = 'group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300';
    div.innerHTML = `
      <div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all text-primary group-hover:text-white">${ICONS[item.icon]}</div>
      <h3 class="font-bold text-foreground mb-2">${item.title}</h3>
      <p class="text-sm text-muted-foreground">${item.desc}</p>`;
    grid.appendChild(div);
  });
}

function renderCourses() {
  const grid = document.getElementById('courses-grid');
  COURSE_CATEGORIES.forEach((cat, i) => {
    const div = document.createElement('div');
    div.setAttribute('data-reveal', i % 2 === 0 ? 'fade-left' : 'fade-right');
    div.dataset.delay = i * 100;
    div.className = 'p-8 rounded-3xl bg-card border border-border hover:border-primary/30 hover:shadow-xl transition-all';
    div.innerHTML = `
      <div class="flex items-center gap-3 mb-6">
        <div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">${ICONS[cat.icon]}</div>
        <h3 class="text-xl font-bold">${cat.group}</h3>
      </div>
      <div class="flex flex-wrap gap-2">
        ${cat.courses.map((c) => `<span class="px-4 py-2 rounded-full text-sm bg-muted hover:bg-primary hover:text-primary-foreground transition-all cursor-default font-medium">${c}</span>`).join('')}
      </div>`;
    grid.appendChild(div);
  });
}

function renderTuition() {
  const grid = document.getElementById('tuition-grid');
  TUITION_MODES.forEach((m, i) => {
    const div = document.createElement('div');
    div.setAttribute('data-reveal', '');
    div.dataset.delay = i * 150;
    div.className = 'p-8 md:p-10 rounded-3xl bg-card border border-border hover:border-primary/30 hover:shadow-xl transition-all group';
    div.innerHTML = `
      <div class="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all text-primary">${ICONS[m.icon]}</div>
      <h3 class="text-2xl font-bold mb-3">${m.title}</h3>
      <p class="text-muted-foreground mb-6 leading-relaxed">${m.desc}</p>
      <div class="grid grid-cols-2 gap-3">
        ${m.features.map((f) => `<div class="flex items-center gap-2 text-sm"><div class="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div><span class="text-muted-foreground font-medium">${f}</span></div>`).join('')}
      </div>`;
    grid.appendChild(div);
  });

  const highlights = document.getElementById('tuition-highlights');
  TUITION_HIGHLIGHTS.forEach((item) => {
    const div = document.createElement('div');
    div.className = 'flex items-center gap-4 p-5 rounded-2xl bg-muted/50 border border-border';
    div.innerHTML = `
      <div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">${ICONS[item.icon]}</div>
      <div><div class="font-bold text-sm">${item.label}</div><div class="text-xs text-muted-foreground">${item.sub}</div></div>`;
    highlights.appendChild(div);
  });
}

function renderWhyUs() {
  const grid = document.getElementById('why-us-grid');
  WHY_US_REASONS.forEach((r, i) => {
    const div = document.createElement('div');
    div.setAttribute('data-reveal', '');
    div.dataset.delay = i * 50;
    div.className = 'flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/40 hover:bg-white/10 transition-all';
    div.innerHTML = `
      <div class="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">${ICONS.check}</div>
      <span class="text-sm font-medium text-white/90">${r}</span>`;
    grid.appendChild(div);
  });
}

function renderTestSeries() {
  const examTags = document.getElementById('exam-tags');
  EXAMS.forEach((e) => {
    const span = document.createElement('span');
    span.className = 'px-5 py-2.5 rounded-full bg-primary/10 text-primary font-semibold text-sm border border-primary/20';
    span.textContent = e;
    examTags.appendChild(span);
  });

  const features = document.getElementById('test-series-features');
  TEST_SERIES_FEATURES.forEach((f, i) => {
    const div = document.createElement('div');
    div.setAttribute('data-reveal', 'scale');
    div.dataset.delay = i * 80;
    div.className = 'p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-all text-center relative overflow-hidden';
    div.innerHTML = `
      <div class="w-14 h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4 text-primary">${ICONS[f.icon]}</div>
      <h3 class="font-bold">${f.label}</h3>`;
    features.appendChild(div);
  });
}

function renderResults() {
  const grid = document.getElementById('results-grid');
  RESULTS_STATS.forEach((s, i) => {
    const div = document.createElement('div');
    div.setAttribute('data-reveal', '');
    div.dataset.delay = i * 100;
    div.className = 'text-center p-8 rounded-3xl bg-white/5 border border-white/10 text-xl';
    const valueHtml = s.display
      ? s.display
      : `<span class="counter" data-target="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</span>`;
    div.innerHTML = `
      <div class="text-4xl md:text-5xl font-black text-primary mb-2">${valueHtml}</div>
      <div class="text-white/60 font-medium">${s.label}</div>`;
    grid.appendChild(div);
  });
}

function renderTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  TESTIMONIALS.forEach((t, i) => {
    const div = document.createElement('div');
    div.setAttribute('data-reveal', '');
    div.dataset.delay = i * 80;
    div.className = 'p-6 rounded-2xl bg-card border border-border hover:shadow-xl transition-all relative';
    div.innerHTML = `
      <div class="absolute top-4 right-4 text-primary/10">${ICONS.quote}</div>
      <div class="flex gap-0.5 mb-4">${Array.from({ length: t.rating }).map(() => ICONS.star).join('')}</div>
      <p class="text-muted-foreground text-sm mb-6 leading-relaxed">"${t.text}"</p>
      <div><div class="font-bold text-sm">${t.name}</div><div class="text-xs text-muted-foreground">${t.role}</div></div>`;
    grid.appendChild(div);
  });
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  GALLERY_PHOTOS.forEach((photo, i) => {
    const div = document.createElement('div');
    div.setAttribute('data-reveal', 'scale');
    div.dataset.delay = i * 100;
    div.className = 'group cursor-pointer overflow-hidden rounded-2xl border border-border bg-card hover:shadow-xl transition-all';
    div.innerHTML = `<div class="aspect-[4/3] overflow-hidden"><img src="${photo.src}" alt="${photo.alt}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" /></div>`;
    div.addEventListener('click', () => openLightbox(photo.src));
    grid.appendChild(div);
  });
}

function renderFaq() {
  const list = document.getElementById('faq-list');
  FAQS.forEach((f, i) => {
    const item = document.createElement('div');
    item.className = 'faq-item border border-border rounded-xl px-6 overflow-hidden';
    item.innerHTML = `
      <button type="button" class="faq-question w-full text-left font-semibold text-sm py-4 flex items-center justify-between gap-4">
        <span>${f.q}</span>
        <svg class="faq-chevron flex-shrink-0" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="faq-answer text-muted-foreground text-sm">${f.a}</div>`;
    item.querySelector('.faq-question').addEventListener('click', () => {
      item.classList.toggle('open');
    });
    list.appendChild(item);
  });
}

function renderFooter() {
  document.getElementById('footer-courses').innerHTML = FOOTER_COURSES.map((c) => `<li class="hover:text-primary transition-colors cursor-pointer">${c}</li>`).join('');
  document.getElementById('footer-links').innerHTML = FOOTER_LINKS.map((l) => `<li class="hover:text-primary transition-colors cursor-pointer" data-scroll-to="${slugify(l)}">${l}</li>`).join('');
  document.getElementById('footer-year').textContent = new Date().getFullYear();
  document.querySelectorAll('#footer-links li').forEach((li) => {
    li.addEventListener('click', () => scrollToSection(li.dataset.scrollTo));
  });
}

/* ===================== BEHAVIOR ===================== */

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
  closeMobileMenu();
}

function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
  document.getElementById('icon-menu').classList.remove('hidden');
  document.getElementById('icon-close').classList.add('hidden');
}

function setupScrollButtons() {
  document.body.addEventListener('click', (e) => {
    const target = e.target.closest('[data-scroll-to]');
    if (target) scrollToSection(target.dataset.scrollTo);
  });
}

function setupNavbarScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.remove('bg-transparent');
      nav.classList.add('bg-black/80', 'backdrop-blur-xl', 'shadow-2xl');
    } else {
      nav.classList.add('bg-transparent');
      nav.classList.remove('bg-black/80', 'backdrop-blur-xl', 'shadow-2xl');
    }
  });
}

function setupMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    iconMenu.classList.toggle('hidden', isOpen);
    iconClose.classList.toggle('hidden', !isOpen);
  });
}

function setupScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    bar.style.width = pct + '%';
  });
}

function setupFloatingTopButton() {
  const btn = document.getElementById('scroll-top-btn');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.remove('hidden');
      btn.classList.add('flex');
    } else {
      btn.classList.add('hidden');
      btn.classList.remove('flex');
    }
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function setupRevealAnimations() {
  const items = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          setTimeout(() => el.classList.add('is-visible'), delay);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => observer.observe(el));
}

function setupCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const duration = 2000;
        let start = null;
        function step(ts) {
          if (!start) start = ts;
          const progress = Math.min((ts - start) / duration, 1);
          el.textContent = Math.floor(progress * target) + suffix;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.3 }
  );
  counters.forEach((el) => observer.observe(el));
}

function openLightbox(src) {
  const lightbox = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = src;
  lightbox.classList.add('open');
}

function setupLightbox() {
  const lightbox = document.getElementById('lightbox');
  document.getElementById('lightbox-close').addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });
}

function showToast(message, type) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

function setupContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    if (!data.studentName || !data._class || !data.whatsApp) {
      showToast('Please fill required fields', 'error');
      return;
    }

    submitBtn.disabled = true;

    const msg =
      `*New Demo Class Enquiry*%0A%0A` +
      `*Student Name:* ${encodeURIComponent(data.studentName)}%0A` +
      `*Parent Name:* ${encodeURIComponent(data.parentName || '')}%0A` +
      `*Class:* ${encodeURIComponent(data._class)}%0A` +
      `*Board:* ${encodeURIComponent(data.board || '')}%0A` +
      `*City:* ${encodeURIComponent(data.city || '')}%0A` +
      `*Locality:* ${encodeURIComponent(data.locality || '')}%0A` +
      `*WhatsApp No:* ${encodeURIComponent(data.whatsApp)}%0A` +
      `*Mode:* ${encodeURIComponent(data.mode || 'Not specified')}`;

    window.open(`https://wa.me/919051673936?text=${msg}`, '_blank');
    showToast('Enquiry submitted! We will contact you soon.', 'success');
    form.reset();
    submitBtn.disabled = false;
  });
}

/* ===================== INIT ===================== */

document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderHero();
  renderAbout();
  renderCourses();
  renderTuition();
  renderWhyUs();
  renderTestSeries();
  renderResults();
  renderTestimonials();
  renderGallery();
  renderFaq();
  renderFooter();

  setupScrollButtons();
  setupNavbarScroll();
  setupMobileMenu();
  setupScrollProgress();
  setupFloatingTopButton();
  setupLightbox();
  setupContactForm();

  setupRevealAnimations();
  setupCounters();
});
