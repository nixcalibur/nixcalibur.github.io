import { LANG_ORDER, translations, type Lang } from '../data/i18n';

const STORAGE_KEY = 'mc_lang';

export function getLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (saved && LANG_ORDER.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export function t(key: string, lang: Lang = getLang()): string {
  return translations[lang]?.[key] ?? translations.en[key] ?? key;
}

function sanitizeI18nNode(node: Node): Node | null {
  if (node.nodeType === Node.TEXT_NODE) {
    return document.createTextNode(node.textContent ?? '');
  }
  if (node.nodeType === Node.ELEMENT_NODE) {
    const src = node as Element;
    if (src.tagName.toLowerCase() === 'a') {
      const a = document.createElement('a');
      const href = src.getAttribute('href') ?? '';
      if (/^(https?:\/\/|\/)/i.test(href)) {
        a.setAttribute('href', href);
      }
      const cls = src.getAttribute('class');
      if (cls) {
        a.setAttribute('class', cls);
      }
      const target = src.getAttribute('target');
      if (target === '_blank') {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      } else {
        const rel = src.getAttribute('rel');
        if (rel) {
          a.setAttribute('rel', rel);
        }
      }
      a.textContent = src.textContent ?? '';
      return a;
    }
    return document.createTextNode(src.textContent ?? '');
  }
  return null;
}

function setSafeI18nContent(el: HTMLElement, value: string): void {
  if (!value.includes('<')) {
    el.textContent = value;
    return;
  }
  const doc = new DOMParser().parseFromString(value, 'text/html');
  const nodes: Node[] = [];
  doc.body.childNodes.forEach((child) => {
    const safe = sanitizeI18nNode(child);
    if (safe) nodes.push(safe);
  });
  el.replaceChildren(...nodes);
}

export function applyTranslations(lang: Lang): void {
  document.documentElement.lang = lang;

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key) {
      el.textContent = t(key, lang);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (key) {
      setSafeI18nContent(el, t(key, lang));
    }
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-title]').forEach((el) => {
    const key = el.dataset.i18nTitle;
    if (key) {
      el.title = t(key, lang);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (key) {
      el.setAttribute('aria-label', t(key, lang));
    }
  });

  document.querySelectorAll<HTMLElement>('[data-lang-toggle]').forEach((btn) => {
    btn.title = t('lang.toggleTitle', lang);
    btn.dataset.lang = lang;
  });
}

export function setLang(lang: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }
  applyTranslations(lang);
  window.dispatchEvent(new CustomEvent('mc:langchange', { detail: { lang } }));
}

export function cycleLang(): Lang {
  const current = getLang();
  const next = LANG_ORDER[(LANG_ORDER.indexOf(current) + 1) % LANG_ORDER.length];
  setLang(next);
  return next;
}

export function initLangSwitcher(): Lang {
  const current = getLang();
  applyTranslations(current);

  document.querySelectorAll<HTMLElement>('[data-lang-toggle]').forEach((btn) => {
    if (btn.dataset.langBound === '1') return;
    btn.dataset.langBound = '1';
    btn.addEventListener('click', () => {
      cycleLang();
    });
  });

  return current;
}
