const LANGUAGE_STORAGE_KEY = 'portfolio-language';

function getStoredLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return saved === 'pt' || saved === 'en' ? saved : 'en';
  } catch {
    return 'en';
  }
}

function storeLanguage(language) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

function setLanguage(language) {
  const normalized = language === 'pt' ? 'pt' : 'en';
  const htmlKey = normalized === 'pt' ? 'ptHtml' : 'enHtml';
  const ariaKey = normalized === 'pt' ? 'ptAria' : 'enAria';

  document.querySelectorAll('[data-en][data-pt]').forEach(element => {
    const value = element.dataset[normalized];
    if (value === undefined) return;

    if (element.tagName === 'META') {
      element.setAttribute('content', value);
    } else if (element.tagName === 'TITLE') {
      document.title = value;
    } else {
      element.textContent = value;
    }
  });

  document.querySelectorAll('[data-en-html][data-pt-html]').forEach(element => {
    const value = element.dataset[htmlKey];
    if (value !== undefined) element.innerHTML = value;
  });

  document.querySelectorAll('[data-en-aria][data-pt-aria]').forEach(element => {
    const value = element.dataset[ariaKey];
    if (value !== undefined) element.setAttribute('aria-label', value);
  });

  document.querySelectorAll('.language-button').forEach(button => {
    const isActive = button.dataset.language === normalized;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  document.documentElement.lang = normalized === 'pt' ? 'pt-PT' : 'en';
  storeLanguage(normalized);
}

function initLanguageSwitcher() {
  const languageButtons = document.querySelectorAll('.language-button');
  if (!languageButtons.length) return;

  languageButtons.forEach(button => {
    button.addEventListener('click', () => {
      setLanguage(button.dataset.language);
    });
  });

  setLanguage(getStoredLanguage());
}

function initPage() {
  initLanguageSwitcher();

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  // Reveal elements gently as they enter the viewport.
  const revealItems = document.querySelectorAll('.timeline-item, .project-placeholder, .about-grid');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => {
      item.classList.add('reveal');
      observer.observe(item);
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPage);
} else {
  initPage();
}
