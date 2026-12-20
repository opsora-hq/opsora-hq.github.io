/* EDIT THESE VALUES BEFORE PUBLISHING. Keep private contact details out of public repositories if preferred. */
const PORTFOLIO_CONFIG = {
  email: "your.email@example.com",
  linkedin: "https://www.linkedin.com/in/your-linkedin/",
  github: "https://github.com/your-github-username"
};

const languageToggle = document.getElementById('languageToggle');
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.main-nav');
let currentLanguage = 'en';

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  languageToggle.textContent = language === 'ar' ? 'EN' : 'AR';
}

// Start in English; users can switch to Arabic at any time.
setLanguage('en');

languageToggle.addEventListener('click', () => {
  setLanguage(currentLanguage === 'ar' ? 'en' : 'ar');
});

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const emailLink = document.getElementById('emailLink');
const linkedinLink = document.getElementById('linkedinLink');
emailLink.href = `mailto:${PORTFOLIO_CONFIG.email}`;
linkedinLink.href = PORTFOLIO_CONFIG.linkedin;
document.getElementById('year').textContent = new Date().getFullYear();

// Avoid accidental dead-end links until real contact details are entered.
if (PORTFOLIO_CONFIG.email.includes('your.email')) {
  emailLink.addEventListener('click', (event) => {
    event.preventDefault();
    alert(currentLanguage === 'ar' ? 'أضف بريدك الإلكتروني في ملف script.js قبل النشر.' : 'Add your email in script.js before publishing.');
  });
}
if (PORTFOLIO_CONFIG.linkedin.includes('your-linkedin')) {
  linkedinLink.addEventListener('click', (event) => {
    event.preventDefault();
    alert(currentLanguage === 'ar' ? 'أضف رابط LinkedIn الخاص بك في ملف script.js قبل النشر.' : 'Add your LinkedIn URL in script.js before publishing.');
  });
}
