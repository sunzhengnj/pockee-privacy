(() => {
  const supportedLanguages = ["zh-Hans", "zh-Hant", "en", "ja", "ko"];
  const pageName = document.body.dataset.page || "privacy";

  function normalizeLanguage(value) {
    const language = (value || "").toLowerCase();
    if (language.startsWith("zh-hant") || language.startsWith("zh-tw") || language.startsWith("zh-hk")) {
      return "zh-Hant";
    }
    if (language.startsWith("zh")) return "zh-Hans";
    if (language.startsWith("ja")) return "ja";
    if (language.startsWith("ko")) return "ko";
    if (language.startsWith("en")) return "en";
    return "zh-Hans";
  }

  const params = new URLSearchParams(window.location.search);
  const language = normalizeLanguage(params.get("lang") || navigator.language);
  const content = window.PockeeLegalContent?.[language];
  const page = content?.pages?.[pageName];

  if (!content || !page) return;

  document.documentElement.lang = language;
  document.title = `${page.title} - Pockee`;

  function pageURL(name) {
    const files = {
      privacy: "./index.html",
      terms: "./terms.html",
      support: "./support.html",
      deleteAccount: "./delete-account.html"
    };
    const url = new URL(files[name], window.location.href);
    url.searchParams.set("lang", language);
    return `${url.pathname}${url.search}`;
  }

  function renderRichText(text) {
    return text
      .replaceAll("{privacyURL}", pageURL("privacy"))
      .replaceAll("{termsURL}", pageURL("terms"))
      .replaceAll("{supportURL}", pageURL("support"))
      .replaceAll("{deleteURL}", pageURL("deleteAccount"));
  }

  document.querySelectorAll("[data-copy]").forEach((element) => {
    const key = element.dataset.copy;
    if (content.shared[key]) element.textContent = content.shared[key];
  });

  document.getElementById("hero-title").textContent = page.title;
  document.getElementById("hero-intro").textContent = page.intro;
  document.getElementById("hero-date").textContent = page.date;
  document.getElementById("page-eyebrow").textContent = page.eyebrow;

  const notice = document.getElementById("page-notice");
  if (page.notice) {
    notice.hidden = false;
    notice.innerHTML = `<p>${renderRichText(page.notice)}</p>`;
  }

  const navigation = [
    ["privacy", "navPrivacy"],
    ["terms", "navTerms"],
    ["support", "navSupport"],
    ["deleteAccount", "navDelete"]
  ];

  const nav = document.getElementById("page-nav");
  nav.setAttribute("aria-label", content.shared.navLabel);
  navigation.forEach(([name, label]) => {
    const link = document.createElement("a");
    link.href = pageURL(name);
    link.textContent = content.shared[label];
    if (name === pageName) link.setAttribute("aria-current", "page");
    nav.appendChild(link);
  });

  const article = document.getElementById("legal-content");
  page.sections.forEach((section) => {
    const wrapper = document.createElement("section");
    wrapper.className = "legal-section";

    const heading = document.createElement("h2");
    heading.textContent = section.title;
    wrapper.appendChild(heading);

    (section.paragraphs || []).forEach((paragraph) => {
      const element = document.createElement("p");
      element.innerHTML = renderRichText(paragraph);
      wrapper.appendChild(element);
    });

    if (section.list) {
      const list = document.createElement(section.ordered ? "ol" : "ul");
      section.list.forEach((item) => {
        const element = document.createElement("li");
        element.innerHTML = renderRichText(item);
        list.appendChild(element);
      });
      wrapper.appendChild(list);
    }

    if (section.actions) {
      const actions = document.createElement("div");
      actions.className = "contact-actions";
      section.actions.forEach((action, index) => {
        const link = document.createElement("a");
        link.className = index === 0 ? "button" : "button button--secondary";
        link.href = renderRichText(action.href);
        link.textContent = action.label;
        actions.appendChild(link);
      });
      wrapper.appendChild(actions);
    }

    article.appendChild(wrapper);
  });

  const languageSelect = document.getElementById("language-select");
  languageSelect.value = supportedLanguages.includes(language) ? language : "zh-Hans";
  languageSelect.addEventListener("change", (event) => {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", event.target.value);
    window.location.assign(url);
  });

  const footerLinks = document.getElementById("footer-links");
  [["privacy", "navPrivacy"], ["terms", "navTerms"], ["support", "navSupport"]].forEach(([name, label]) => {
    const link = document.createElement("a");
    link.href = pageURL(name);
    link.textContent = content.shared[label];
    footerLinks.appendChild(link);
  });
})();
