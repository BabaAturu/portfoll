'use strict';

// Translations object
const translations = {
  am: {
    name: "ልዑል ፈረደ",
    title: "ሶፍትዌር መሃንዲስ",
    show_contacts: "አድራሻዎችን አሳይ",
    email: "ኢሜይል",
    phone: "ስልክ",
    birthday: "የልደት ቀን",
    birthday_val: "ሰኔ 16, 1992",
    location: "አድራሻ",
    location_val: "አርባ ምንጭ፣ ደቡብ ኢትዮጵያ",
    nav: ["ስለ እኔ", "ልምድ", "ስራዎች", "ብሎግ", "አድራሻ"],
    about_title: "ስለ እኔ",
    about_text: [
      "እኔ በአርባ ምንጭ፣ ኢትዮጵያ የምገኝ ሁለገብ የሶፍትዌር መሃንዲስ ስሆን፣ ውስብስብ የሆኑ የዌብ እና የሞባይል መተግበሪያዎችን በመገንባት ከፍተኛ ልምድ አለኝ። የስራ ልምዴ ዲጂታል ምርት ልማትን፣ የፈጠራ ጥበባትን እና የፋይናንስ ቴክኖሎጂን ያጠቃልላል።",
      "ከኮዲንግ ባለፈ፣ ፕሮፌሽናል ግራፊክ ዲዛይነር፣ የቪዲዮ ኤዲተር እና የፈጠራ ስራዎችን እሰራለሁ። እንዲሁም በዲጂታል ማርኬቲንግ እና በፋይናንሻል ትሬዲንግ ያለኝን የቴክኒክ ክህሎት በመጠቀም መረጃን መሰረት ያደረጉ መሳሪያዎችን እና ማራኪ ዲጂታል ይዘቶችን እሰራለሁ። አዳዲስ ሀሳቦችን በኢንጂነሪንግ እና በፈጠራ ጥበብ ወደ እውነት ለመቀየር እተጋለሁ።"
    ],
    stats: ["ዓመታት ልምድ", "የተጠናቀቁ ስራዎች", "ደስተኛ ደንበኞች"],
    service_title: "ምን እሰራለሁ?",
    services: [
      { title: "የዌብ መተግበሪያ ልማት", text: "ዘመናዊ ፍሬምዎርኮችን በመጠቀም ሚዛናዊ እና ፈጣን የሆኑ የዌብ መተግበሪያዎችን እሰራለሁ።" },
      { title: "የሞባይል መተግበሪያ ልማት", text: "ለiOS እና Android የሚሆኑ ጥራት ያላቸው እና ለአጠቃቀም ምቹ የሆኑ መተግበሪያዎችን እሰራለሁ።" },
      { title: "ግራፊክስ እና ብራንዲንግ", text: "ማራኪ የሆኑ ምስሎችን እና ለብራንድዎ መለያ የሚሆኑ ዲዛይኖችን አዘጋጃለሁ።" },
      { title: "ቪዲዮ እና ሙዚቃ ዝግጅት", text: "ፕሮፌሽናል የቪዲዮ ኤዲቲንግ እና የድምፅ ቅንብር ስራዎችን አከናውናለሁ።" },
      { title: "ዲጂታል ማርኬቲንግ", text: "የእርስዎን የኢንተርኔት ተደራሽነት ለማሳደግ መረጃን መሰረት ያደረጉ ስልቶችን እጠቀማለሁ።" },
      { title: "ፊንቴክ እና ትሬዲንግ", text: "አውቶሜትድ የትሬዲንግ መሳሪያዎችን እና የፋይናንስ ገበያ ትንተናዎችን እሰራለሁ።" }
    ],
    resume_title: "የሥራ ልምድ",
    download_cv: "ሲቪ አውርድ",
    education: "ትምህርት",
    edu_degree: "ቢ.ኤስ.ሲ በሶፍትዌር መሃንዲስ",
    edu_desc: "አርባ ምንጭ ዩኒቨርሲቲ። በመተግበሪያ ልማት፣ በሲስተም አርክቴክቸር እና በUI/UX ምርምር ላይ ያተኮረ።",
    experience_title: "የስራ ልምድ",
    exp_list: [
      { title: "ፉል ስታክ ዴቨሎፐር (ፍሪላንስ)", date: "2014 — አሁን", desc: "በተለያዩ የዌብ ልማት ፕሮጀክቶች ላይ መስራት፣ በተለይም የኢ-ኮሜርስ እና አውቶሜትድ የትሬዲንግ መሳሪያዎች ላይ።" },
      { title: "ኢንተርን ሶፍትዌር ኢንጂነር", date: "2013 — 2014", desc: "የሞባይል መተግበሪያዎችን በማልማት እና የዳታቤዝ አፈጻጸምን በማሻሻል ላይ ማገዝ።" }
    ],
    certifications_title: "ሰርቲፊኬቶች",
    cert_list: [
      { title: "AWS Certified Cloud Practitioner", desc: "ስለ AWS ክላውድ ሲስተም፣ ደህንነት እና መሠረተ ልማት መሰረታዊ እውቀት።" },
      { title: "Meta Front-End Developer Professional Certificate", desc: "በReact፣ UI/UX ዲዛይን እና በዘመናዊ የዌብ ልማት ቴክኖሎጂዎች ላይ የተሟላ ስልጠና።" }
    ],
    skills_title: "ችሎታዎቼ",
    skills_list: [
      "ቋንቋዎች: Java, Python, JavaScript, Dart",
      "ፍሬምዎርኮች: Spring Boot, React, Flutter, Node.js",
      "መሳሪያዎች: Git, Docker, AWS",
      "ግራፊክ ዲዛይን እና ቪዲዮ ኤዲቲንግ"
    ],
    clients_title: "ደንበኞች",
    portfolio_title: "ስራዎች",
    filter_items: ["ሁሉም", "ዌብ ዲዛይን", "መተግበሪያዎች", "ዌብ ልማት", "የፈጠራ ስራዎች"],
    projects: [
      { title: "Market2U", category: "ዌብ ልማት", desc: "ለሀገር ውስጥ ገበያ የሚሆን የኢ-ኮሜርስ ዌብሳይት።", fullDesc: "ለሀገር ውስጥ ገበያ የሚሆን የኢ-ኮሜርስ ዌብሳይት። Spring Boot እና React በመጠቀም የተሰራ ሲሆን አስተማማኝ የክፍያ ስርዓት እና የትዕዛዝ መከታተያ አለው።" },
      { title: "Personal Finance Tracker", category: "መተግበሪያዎች", desc: "የሰዎችን ገቢና ወጪ ለመከታተል የሚረዳ መተግበሪያ።", fullDesc: "የሰዎችን ገቢና ወጪ በቀላሉ ለመከታተል የሚረዳ በFlutter የተሰራ የሞባይል መተግበሪያ። መረጃዎችን በFirebase ላይ ያስቀምጣል እንዲሁም የገንዘብ እንቅስቃሴን በግራፍ ያሳያል።" },
      { title: "Crypto Trader (Automated)", category: "መተግበሪያዎች", desc: "ያለኝን ስልት (Strategy) በመጠቀም በPython የተሰራ አውቶሜትድ ትሬዲንግ ቦታ።", fullDesc: "ያለኝን ስልት (Strategy) በመጠቀም በPython የተሰራ አውቶሜትድ ትሬዲንግ ቦት። የገበያ መረጃዎችን በመተንተን ራሱ የሽያጭ እና የግዢ ትዕዛዞችን ያስተላልፋል።" },
      { title: "Graphics & Branding", category: "የፈጠራ ስራዎች", desc: "ማራኪ የሆኑ ምስሎችን እና ለብራንድዎ መለያ የሚሆኑ ዲዛይኖችን አዘጋጃለሁ።", fullDesc: "ለተለያዩ ድርጅቶች የተሰሩ የሎጎ፣ የብሮሹር እና የሶሻል ሚዲያ ዲዛይኖች ስብስብ።" },
      { title: "Video Editing & Motion", category: "የፈጠራ ስራዎች", desc: "ፕሮፌሽናል የቪዲዮ ኤዲቲንግ እና የድምፅ ቅንብር ስራዎችን አከናውናለሁ።", fullDesc: "ከፍተኛ ጥራት ያላቸው የቪዲዮ ኤዲቲንግ፣ የሞሽን ግራፊክስ እና የቪジュアル ኢፌክት ስራዎች ስብስብ።" }
    ],
    testimonials_title: "ምስክርነቶች",
    testimonials: [
      { name: "አቶ ካሳሁን", text: "ልዑል የድርጅታችንን ዌብሳይት እንዲሰራ ቀጥረነው ነበር። በስራው በጣም ተደስተናል፤ ሰፊ ልምድ ያለው እና የደንበኞችን ፍላጎት በሚገባ የሚረዳ ባለሙያ ነው።" },
      { name: "ወይዘሮ ማህደር", text: "ልዑል ሁለገብ ችሎታ ያለው መሃንዲስ ነው። የሞባይል መተግበሪያችንን ከመስራት ባለፈ ብራንዲንግ እና የቪዲዮ ስራዎቻችንን በሚገባ ተወጥቷል።" },
      { name: "አቶ ታደለ", text: "በቪዲዮ ኤዲቲንግ ስራው በጣም ረክተናል። ለዲጂታል ማርኬቲንግ የሚሆኑ ምርጥ ስራዎችን ሰርቶልናል።" }
    ],
    blog_posts: [
      { category: "ትሬዲንግ", title: "የክሪፕቶ ትሬዲንግ ስልቴ (Strategy)", text: "በPython የተሰራ አውቶሜትድ ቦት በመጠቀም እንዴት ገበያውን መተንተን እንደሚቻል።", fullText: "በPython የተሰራ አውቶሜትድ ቦት በመጠቀም እንዴት ገበያውን መተንተን እና ትርፋማ መሆን እንደሚቻል የሚገልጽ አጭር መጣጥፍ። ይህ ሲስተም ቴክኒካል ኢንዲኬተሮችን በመጠቀም በራሱ ውሳኔ ይሰጣል።", date: "መጋቢት 11, 2016" },
      { category: "ቴክኖሎጂ", title: "ዘመናዊ የዌብ መተግአሪያዎችን መገንባት", text: "ከፍተኛ አፈጻጸም ያላቸውን የዌብ መተግበሪያዎች እንዴት መገንባት እንደሚቻል።", fullText: "ከፍተኛ አፈጻጸም ያላቸውን የዌብ መተግበሪያዎች እንዴት መገንባት እንደሚቻል የሚዳስስ። በዚህ ጽሁፍ ውስጥ ስለ React፣ Node.js እና የክላውድ ቴክኖሎጂዎች በሰፊው ተብራርቷል።", date: "የካቲት 7, 2016" }
    ],
    copyright: "&copy; 2024 ልዑል ፈረደ። መብቱ በህግ የተጠበቀ ነው።",
    contact_title: "አድራሻ",
    form_title: "መልእክት ይላኩ",
    form_btn: "መልእክት ላክ",
    fullname_placeholder: "ሙሉ ስም",
    email_placeholder: "ኢሜይል አድራሻ",
    message_placeholder: "መልእክትዎ..."
  },
  en: {
    name: "Leul Ferede",
    title: "Software Engineer",
    show_contacts: "Show Contacts",
    email: "Email",
    phone: "Phone",
    birthday: "Birthday",
    birthday_val: "June 23, 2000",
    location: "Location",
    location_val: "Arba Minch, Ethiopia",
    nav: ["About", "Resume", "Portfolio", "Blog", "Contact"],
    about_title: "About Me",
    about_text: [
      "I am a versatile Software Engineer based in Arba Minch, Ethiopia, with extensive experience in building complex web and mobile applications. My background includes digital product development, creative arts, and financial technology.",
      "Beyond coding, I am a professional graphic designer, video editor, and creative. I also leverage my technical skills in digital marketing and financial trading to develop data-driven tools and engaging digital content. I strive to transform innovative ideas into reality through engineering and creativity."
    ],
    stats: ["Years Experience", "Projects Completed", "Happy Clients"],
    service_title: "What I'm Doing",
    services: [
      { title: "Web Development", text: "I build scalable and fast web applications using modern frameworks." },
      { title: "Mobile Development", text: "I create high-quality, user-friendly applications for both iOS and Android." },
      { title: "Graphics & Branding", text: "I design attractive visuals and branding identities for businesses." },
      { title: "Video & Music Production", text: "I provide professional video editing and audio production services." },
      { title: "Digital Marketing", text: "I use data-driven strategies to expand your online presence." },
      { title: "FinTech & Trading", text: "I develop automated trading tools and financial analysis systems." }
    ],
    resume_title: "Resume",
    download_cv: "Download CV",
    education: "Education",
    edu_degree: "B.Sc. in Software Engineering",
    edu_desc: "Arba Minch University. Focused on application development, system architecture, and UI/UX research.",
    experience_title: "Experience",
    exp_list: [
      { title: "Full Stack Developer (Freelance)", date: "2022 — Present", desc: "Working on various projects including e-commerce platforms and automated trading tools using modern technologies like React, Node.js, and Python." },
      { title: "Intern Software Engineer", date: "2021 — 2022", desc: "Assisted in developing mobile applications and optimizing database queries for performance at local tech startups." }
    ],
    certifications_title: "Certifications",
    cert_list: [
      { title: "AWS Certified Cloud Practitioner", desc: "Foundational knowledge of AWS Cloud platform, security, and infrastructure." },
      { title: "Meta Front-End Developer Professional Certificate", desc: "Comprehensive training in React, UI/UX design, and modern front-end workflows." }
    ],
    skills_title: "My Skills",
    skills_list: [
      "Languages: Java, Python, JavaScript, Dart",
      "Frameworks: Spring Boot, React, Flutter, Node.js",
      "Tools: Git, Docker, AWS",
      "Graphic Design & Video Editing"
    ],
    clients_title: "Clients",
    portfolio_title: "Portfolio",
    filter_items: ["All", "Web design", "Applications", "Web development", "Creative Work"],
    projects: [
      { title: "Market2U", category: "Web Development", desc: "E-commerce website for the local market.", fullDesc: "E-commerce website for the local market. Built with Spring Boot and React, featuring secure payment and order tracking." },
      { title: "Personal Finance Tracker", category: "Applications", desc: "An app to help people track their income and expenses.", fullDesc: "A mobile application built with Flutter to help users easily track income and expenses. It stores data on Firebase and visualizes finances with graphs." },
      { title: "Crypto Trader (Automated)", category: "Applications", desc: "Automated trading bot built with Python using my custom strategy.", fullDesc: "Automated trading bot built with Python. It analyzes market data and automatically executes buy and sell orders based on custom strategies." },
      { title: "Graphics & Branding", category: "Creative Work", desc: "Designing compelling visual identities and marketing assets.", fullDesc: "A collection of logo, brochure, and social media designs created for various companies." },
      { title: "Video Editing & Motion", category: "Creative Work", desc: "Professional video editing and sound design for digital content.", fullDesc: "A reel showcasing high-quality video editing, motion graphics, and visual effects work." }
    ],
    testimonials_title: "Testimonials",
    testimonials: [
      { name: "Mr. Kassahun", text: "We hired Leul to build our company website. We are very happy with the work; he is a professional with extensive experience." },
      { name: "Mrs. Mahder", text: "Leul is a versatile engineer. In addition to our mobile app, he handled our branding and video work perfectly." },
      { name: "Mr. Tadele", text: "We are very satisfied with his video editing work. He produced excellent materials for our digital marketing." }
    ],
    blog_posts: [
      { category: "Trading", title: "My Crypto Trading Strategy", text: "How to analyze the market using an automated Python bot.", fullText: "A short article on how to analyze the market and be profitable using an automated Python bot. This system uses technical indicators to make decisions independently.", date: "March 20, 2024" },
      { category: "Technology", title: "Building Scalable Web Applications", text: "Exploring how to build high-performance and scalable web applications.", fullText: "Exploring how to build high-performance and scalable web applications. This article covers React, Node.js, and cloud technologies in depth.", date: "Feb 15, 2024" }
    ],
    copyright: "&copy; 2024 Leul Ferede. All rights reserved.",
    contact_title: "Contact",
    form_title: "Get in Touch",
    form_btn: "Send Message",
    fullname_placeholder: "Full name",
    email_placeholder: "Email address",
    message_placeholder: "Your Message"
  }
};

/**
 * Language switching logic
 */
const langButtons = document.querySelectorAll('.lang-switcher button');
let currentLang = localStorage.getItem('selectedLang') || 'am';

const updateLanguage = (lang) => {
  currentLang = lang;
  localStorage.setItem('selectedLang', lang);
  const t = translations[lang];

  document.querySelector('.name').textContent = t.name;
  document.querySelector('.sidebar .title').textContent = t.title;
  document.querySelector('.info_more-btn span').textContent = t.show_contacts;

  const contactTitles = document.querySelectorAll('.contact-title');
  if(contactTitles.length > 0) {
    contactTitles[0].textContent = t.email;
    contactTitles[1].textContent = t.phone;
    contactTitles[2].textContent = t.birthday;
    contactTitles[3].textContent = t.location;
  }

  document.querySelector('time[datetime="2000-06-23"]').textContent = t.birthday_val;
  document.querySelector('address').textContent = t.location_val;

  const navLinks = document.querySelectorAll('[data-nav-link]');
  navLinks.forEach((link, i) => { if(t.nav[i]) link.textContent = t.nav[i]; });

  document.querySelectorAll('.article-title').forEach(el => {
    const page = el.closest('article').dataset.page;
    if (page === 'ስለ እኔ' || page === 'About') el.textContent = t.about_title;
    if (page === 'ልምድ' || page === 'Resume') el.textContent = t.resume_title;
    if (page === 'ስራዎች' || page === 'Portfolio') el.textContent = t.portfolio_title;
    if (page === 'ብሎግ' || page === 'Blog') el.textContent = t.nav[3];
    if (page === 'አድራሻ' || page === 'Contact') el.textContent = t.contact_title;
  });

  // Update About Text
  const aboutParas = document.querySelectorAll('.about-text p');
  aboutParas.forEach((p, i) => { if(t.about_text[i]) p.textContent = t.about_text[i]; });

  // Update Stats
  const statsTexts = document.querySelectorAll('.p.stats-text');
  statsTexts.forEach((st, i) => { if(t.stats[i]) st.textContent = t.stats[i]; });

  document.querySelector('.service-title').textContent = t.service_title;

  // Update Services
  const serviceItems = document.querySelectorAll('.service-item');
  serviceItems.forEach((item, i) => {
    if(t.services[i]) {
      item.querySelector('.service-item-title').textContent = t.services[i].title;
      item.querySelector('.service-item-text').textContent = t.services[i].text;
    }
  });

  document.querySelector('.testimonials-title').textContent = t.testimonials_title;
  document.querySelector('.clients-title').textContent = t.clients_title;

  document.querySelector('.form-btn span').textContent = t.form_btn;
  document.querySelector('.form-title').textContent = t.form_title;
  document.querySelector('.skills-title').textContent = t.skills_title;

  // Update Resume Timeline
  document.getElementById('edu-title').textContent = t.education;
  document.getElementById('exp-title').textContent = t.experience_title;
  document.getElementById('cert-title').textContent = t.certifications_title;

  const eduDegree = document.querySelector('.timeline-item-title');
  if(eduDegree) eduDegree.textContent = t.edu_degree;
  const eduDesc = document.querySelector('.timeline-text');
  if(eduDesc) eduDesc.textContent = t.edu_desc;

  // Update Experience Timeline
  document.getElementById('exp-1-title').textContent = t.exp_list[0].title;
  document.getElementById('exp-1-desc').textContent = t.exp_list[0].desc;
  document.getElementById('exp-2-title').textContent = t.exp_list[1].title;
  document.getElementById('exp-2-desc').textContent = t.exp_list[1].desc;

  // Update Certifications Timeline
  document.getElementById('cert-1-title').textContent = t.cert_list[0].title;
  document.getElementById('cert-1-desc').textContent = t.cert_list[0].desc;
  document.getElementById('cert-2-title').textContent = t.cert_list[1].title;
  document.getElementById('cert-2-desc').textContent = t.cert_list[1].desc;

  const skillItems = document.querySelectorAll('.skills-item .h5');
  skillItems.forEach((item, index) => { if (t.skills_list[index]) item.textContent = t.skills_list[index]; });

  const filterBtns = document.querySelectorAll('[data-filter-btn]');
  filterBtns.forEach((btn, i) => { if(t.filter_items[i]) btn.textContent = t.filter_items[i]; });

  // Update Projects
  const projectItems = document.querySelectorAll('[data-project-item]');
  projectItems.forEach((item, i) => {
    if(t.projects[i]) {
      item.querySelector('.project-title').textContent = t.projects[i].title;
      item.querySelector('.project-category').textContent = t.projects[i].category;
      item.querySelector('.project-desc').textContent = t.projects[i].desc;
      item.querySelector('.hidden-data').dataset.fullDesc = t.projects[i].fullDesc;
    }
  });

  // Update Testimonials
  const testimonialItems = document.querySelectorAll('[data-testimonials-item]');
  testimonialItems.forEach((item, i) => {
    if(t.testimonials[i]) {
      item.querySelector('[data-testimonials-title]').textContent = t.testimonials[i].name;
      item.querySelector('[data-testimonials-text] p').textContent = t.testimonials[i].text;
    }
  });

  // Update Blog Posts
  const blogItems = document.querySelectorAll('[data-blog-item]');
  blogItems.forEach((item, i) => {
    if(t.blog_posts[i]) {
      item.querySelector('.blog-category').textContent = t.blog_posts[i].category;
      item.querySelector('.blog-item-title').textContent = t.blog_posts[i].title;
      item.querySelector('.blog-text').textContent = t.blog_posts[i].text;
      item.querySelector('time').textContent = t.blog_posts[i].date;
      item.dataset.fullText = t.blog_posts[i].fullText;
    }
  });

  // Update Copyright & Resume Download Button
  document.querySelector('.copyright').innerHTML = t.copyright;
  const downloadCvBtns = document.querySelectorAll('[download] span');
  downloadCvBtns.forEach(btn => btn.textContent = t.download_cv);

  document.querySelector('input[name="fullname"]').placeholder = t.fullname_placeholder;
  document.querySelector('input[name="email"]').placeholder = t.email_placeholder;
  document.querySelector('textarea[name="message"]').placeholder = t.message_placeholder;

  langButtons.forEach(btn => {
    btn.style.color = btn.textContent.toLowerCase().includes(lang === 'am' ? 'amh' : 'eng') ? 'var(--orange-yellow-crayola)' : 'var(--light-gray)';
  });
};

langButtons.forEach(btn => {
  btn.addEventListener('click', () => updateLanguage(btn.textContent.toLowerCase().includes('amh') ? 'am' : 'en'));
});


/**
 * Theme Switching Logic
 */
const themeBtn = document.querySelector("[data-theme-btn]");
const htmlElement = document.documentElement;
const themeIcon = themeBtn.querySelector("ion-icon");

const toggleTheme = () => {
  const currentTheme = htmlElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  htmlElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  // Update Icon
  themeIcon.setAttribute("name", newTheme === "dark" ? "moon-outline" : "sunny-outline");
};

themeBtn.addEventListener("click", toggleTheme);

// Initialize Theme
const savedTheme = localStorage.getItem("theme") || "dark";
htmlElement.setAttribute("data-theme", savedTheme);
themeIcon.setAttribute("name", savedTheme === "dark" ? "moon-outline" : "sunny-outline");


/**
 * Scroll Reveal Animation
 */
const revealElements = document.querySelectorAll(".reveal");

const scrollReveal = function () {
  for (let i = 0, len = revealElements.length; i < len; i++) {
    const isElementOnScreen = revealElements[i].getBoundingClientRect().top < window.innerHeight / 1.15;

    if (isElementOnScreen) {
      revealElements[i].classList.add("active");
    } else {
      revealElements[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", scrollReveal);
window.addEventListener("load", scrollReveal);


/**
 * Modal logic
 */
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text] p");
const modalGithub = document.querySelector("[data-modal-github]");
const modalLive = document.querySelector("[data-modal-live]");
const projectLinksContainer = document.querySelector(".project-modal-links");

const toggleModal = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// Project Modal Activation
const projectItemsList = document.querySelectorAll("[data-project-item]");
projectItemsList.forEach(item => {
  item.addEventListener("click", function () {
    const img = this.querySelector("img").src;
    const title = this.querySelector(".project-title").textContent;
    const hiddenData = this.querySelector(".hidden-data");
    const fullDesc = hiddenData.dataset.fullDesc;
    const github = hiddenData.dataset.github;
    const live = hiddenData.dataset.live;

    modalImg.src = img;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modalText.textContent = fullDesc;

    projectLinksContainer.style.display = "flex";
    if (github && github !== "#") {
      modalGithub.href = github;
      modalGithub.style.display = "flex";
    } else {
      modalGithub.style.display = "none";
    }

    if (live && live !== "#") {
      modalLive.href = live;
      modalLive.style.display = "flex";
    } else {
      modalLive.style.display = "none";
    }

    toggleModal();
  });
});

// Testimonial Modal Activation
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
testimonialsItem.forEach(item => {
  item.addEventListener("click", function () {
    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-title]").textContent;
    modalTitle.textContent = this.querySelector("[data-testimonials-title]").textContent;
    modalText.textContent = this.querySelector("[data-testimonials-text]").textContent;

    projectLinksContainer.style.display = "none";

    toggleModal();
  });
});

// Blog Modal Activation
const blogItemsList = document.querySelectorAll("[data-blog-item]");
blogItemsList.forEach(item => {
  item.addEventListener("click", function () {
    const img = this.querySelector("img").src;
    const title = this.querySelector(".blog-item-title").textContent;
    const fullText = this.dataset.fullText;

    modalImg.src = img;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modalText.textContent = fullText;

    projectLinksContainer.style.display = "none";

    toggleModal();
  });
});

modalCloseBtn.addEventListener("click", toggleModal);
overlay.addEventListener("click", toggleModal);


/**
 * Slider logic for Testimonials and Clients
 */
const slideContainer = (listEl) => {
  let scrollAmount = 0;
  setInterval(() => {
    const step = 320;
    const maxScroll = listEl.scrollWidth - listEl.clientWidth;
    scrollAmount += step;
    if (scrollAmount > maxScroll) scrollAmount = 0;
    listEl.scrollTo({ left: scrollAmount, behavior: "smooth" });
  }, 5000);
};

const testimonialsList = document.querySelector("[data-testimonials-list]");
const clientsList = document.querySelector(".clients-list");

if(testimonialsList) slideContainer(testimonialsList);
if(clientsList) slideContainer(clientsList);


/**
 * Filter logic
 */
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {
  filterItems.forEach(item => {
    const category = item.dataset.category;
    const isAll = selectedValue === "all" || selectedValue === "ሁሉም";

    const mapping = {
      "ዌብ ልማት": "web development",
      "መተግበሪያዎች": "applications",
      "ዌብ ዲዛይን": "web design",
      "የፈጠራ ስራዎች": "creative work",
      "web development": "web development",
      "applications": "applications",
      "web design": "web design",
      "creative work": "creative work"
    };

    if (isAll || selectedValue === category || mapping[selectedValue] === category) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

filterBtn.forEach(btn => {
  btn.addEventListener("click", function () {
    let selectedValue = this.textContent.trim().toLowerCase();
    filterFunc(selectedValue);
    filterBtn.forEach(el => el.classList.remove("active"));
    this.classList.add("active");
  });
});


/**
 * Sidebar & Navigation
 */
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");
if (sidebarBtn) sidebarBtn.addEventListener("click", () => sidebar.classList.toggle("active"));

const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach((link, index) => {
  link.addEventListener("click", function () {
    const pagesList = ['About', 'Resume', 'Portfolio', 'Blog', 'Contact'];
    pages.forEach((page, i) => {
      if (pagesList[index] === page.dataset.page) {
        page.classList.add("active");
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        page.classList.remove("active");
      }
    });
    navigationLinks.forEach(navLink => navLink.classList.remove("active"));
    this.classList.add("active");
  });
});


/**
 * Form validation
 */
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

if(form) {
  formInputs.forEach(input => {
    input.addEventListener("input", () => {
      form.checkValidity() ? formBtn.removeAttribute("disabled") : formBtn.setAttribute("disabled", "");
    });
  });
}

/**
 * Stats Counter Animation
 */
const statsNumbers = document.querySelectorAll(".stats-number");

const startCounter = (el) => {
  const target = +el.innerText.replace('+', '');
  const speed = 200;
  const updateCount = () => {
    const current = +el.innerText.replace('+', '');
    const increment = target / speed;
    if (current < target) {
      el.innerText = Math.ceil(current + increment) + '+';
      setTimeout(updateCount, 1);
    } else {
      el.innerText = target + '+';
    }
  };
  updateCount();
};

const statsSection = document.querySelector(".stats");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      statsNumbers.forEach(num => startCounter(num));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

if(statsSection) observer.observe(statsSection);

// Initialize Language
updateLanguage(currentLang);
