var SUPPORTED_LANGS = ["tr", "en", "de", "ar"];
var ACTIVE_LANG = "tr";

var I18N_TEXT = {
  tr: {
    dir: "ltr",
    nav: {
      home: "Anasayfa",
      about: "Hakkımızda",
      treatments: "Tedaviler",
      aesthetic: "Estetik",
      contact: "İletişim",
      appointment: "Randevu",
      cta: "Randevu Oluştur"
    },
    footer: {
      rights: "NovaCare Sağlık. Tüm hakları saklıdır.",
      tagline: "Modern, sade ve SEO odaklı sağlık içerik platformu."
    },
    home: {
      badge: "7/24 Güvenli Sağlık Desteği",
      title: "Sağlığınızı modern bir deneyimle takip eden dijital doktor platformu.",
      desc: "NovaCare ile hızlı randevu oluşturabilir, tedavi başlıklarını kategori yapısı içinde inceleyebilir ve estetik uygulamalar hakkında güvenilir bilgiye tek noktadan ulaşabilirsiniz.",
      start: "Hemen Başla",
      explore: "Tedavileri İncele",
      quickTitle: "Hızlı Randevu",
      quickDesc: "1 dakikada randevu talebinizi oluşturun.",
      quickSubmit: "Randevuyu Tamamla"
    },
    forms: {
      fullName: "Ad Soyad",
      gsm: "GSM",
      gsmLong: "GSM Numarası",
      date: "Tarih",
      time: "Saat",
      email: "E-posta",
      topic: "Talep Konusu",
      note: "Kısa Not (Opsiyonel)",
      submit: "Randevuyu Gönder",
      success: "Talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.",
      placeholderName: "Örn. Ayşe Yılmaz",
      placeholderPhone: "05xx xxx xx xx"
    },
    chatbot: {
      toggle: "Asistan",
      title: "NovaCare Asistan",
      inputPlaceholder: "Sorunuzu yazın...",
      send: "Gönder",
      close: "Kapat",
      welcome: "Merhaba, size randevu, tedavi, estetik veya iletişim konularında yardımcı olabilirim.",
      replyAppointment: "Randevu için ad, GSM, tarih ve saat bilgisi yeterli. İsterseniz `Randevu` sayfasından hemen oluşturabilirsiniz.",
      replyTreatments: "Tedaviler sayfasında kategori ve alt kategori yapısıyla detayları adım adım inceleyebilirsiniz.",
      replyAesthetic: "Estetik sayfasında uygulama başlıklarını görebilir, burun estetiği için öncesi-sonrası detay sayfasını açabilirsiniz.",
      replyContact: "İletişim sayfasında form, telefon ve e-posta bilgileri bulunuyor. Talebinizi hızlıca iletebilirsiniz.",
      replyHours: "Mesaj bırakabilirsiniz, ekip en kısa sürede dönüş sağlar.",
      replyThanks: "Rica ederim. Başka bir konuda da yardımcı olabilirim.",
      fallback: "Bu konuda yardımcı olabilirim: randevu, tedaviler, estetik detayları veya iletişim bilgileri."
    }
  },
  en: {
    dir: "ltr",
    nav: {
      home: "Home",
      about: "About",
      treatments: "Treatments",
      aesthetic: "Aesthetics",
      contact: "Contact",
      appointment: "Appointment",
      cta: "Create Appointment"
    },
    footer: {
      rights: "NovaCare Health. All rights reserved.",
      tagline: "Modern, minimal, and SEO-focused healthcare content platform."
    },
    home: {
      badge: "24/7 Secure Health Support",
      title: "A digital doctor platform tracking your health with a modern experience.",
      desc: "With NovaCare, you can create quick appointments, browse treatment topics in category structure, and access reliable aesthetic information in one place.",
      start: "Start Now",
      explore: "Explore Treatments",
      quickTitle: "Quick Appointment",
      quickDesc: "Create your appointment request in 1 minute.",
      quickSubmit: "Complete Appointment"
    },
    forms: {
      fullName: "Full Name",
      gsm: "Mobile",
      gsmLong: "Mobile Number",
      date: "Date",
      time: "Time",
      email: "Email",
      topic: "Request Topic",
      note: "Short Note (Optional)",
      submit: "Send Appointment",
      success: "Your request has been received. We will contact you shortly.",
      placeholderName: "E.g. Ayse Yilmaz",
      placeholderPhone: "+90 5xx xxx xx xx"
    },
    chatbot: {
      toggle: "Assistant",
      title: "NovaCare Assistant",
      inputPlaceholder: "Type your question...",
      send: "Send",
      close: "Close",
      welcome: "Hello, I can help with appointments, treatments, aesthetics, and contact information.",
      replyAppointment: "For appointment requests, full name, mobile number, date, and time are enough. You can create one on the Appointment page.",
      replyTreatments: "On the Treatments page, you can review details step by step with category and sub-category structure.",
      replyAesthetic: "On the Aesthetics page, you can view applications and open the before/after nose aesthetics detail page.",
      replyContact: "Contact page includes form, phone, and email details. You can send your request quickly.",
      replyHours: "You can leave a message anytime; the team will respond as soon as possible.",
      replyThanks: "You're welcome. I can also help with another topic.",
      fallback: "I can help with appointments, treatments, aesthetic details, or contact information."
    }
  },
  de: {
    dir: "ltr",
    nav: {
      home: "Startseite",
      about: "Über uns",
      treatments: "Behandlungen",
      aesthetic: "Ästhetik",
      contact: "Kontakt",
      appointment: "Termin",
      cta: "Termin erstellen"
    },
    footer: {
      rights: "NovaCare Gesundheit. Alle Rechte vorbehalten.",
      tagline: "Moderne, klare und SEO-orientierte Gesundheitsplattform."
    },
    home: {
      badge: "24/7 Sichere Gesundheitsunterstützung",
      title: "Eine digitale Arztplattform für eine moderne Gesundheitsreise.",
      desc: "Mit NovaCare können Sie schnell Termine erstellen, Behandlungsthemen in Kategorien prüfen und verlässliche Ästhetik-Informationen erhalten.",
      start: "Jetzt starten",
      explore: "Behandlungen ansehen",
      quickTitle: "Schnelltermin",
      quickDesc: "Erstellen Sie Ihre Anfrage in 1 Minute.",
      quickSubmit: "Termin abschließen"
    },
    forms: {
      fullName: "Vor- und Nachname",
      gsm: "Mobil",
      gsmLong: "Mobilnummer",
      date: "Datum",
      time: "Uhrzeit",
      email: "E-Mail",
      topic: "Anfragethema",
      note: "Kurze Notiz (Optional)",
      submit: "Termin senden",
      success: "Ihre Anfrage wurde erhalten. Wir melden uns in Kürze.",
      placeholderName: "z. B. Ayse Yilmaz",
      placeholderPhone: "+90 5xx xxx xx xx"
    },
    chatbot: {
      toggle: "Assistent",
      title: "NovaCare Assistent",
      inputPlaceholder: "Frage eingeben...",
      send: "Senden",
      close: "Schließen",
      welcome: "Hallo, ich helfe bei Terminen, Behandlungen, Ästhetik und Kontakt.",
      replyAppointment: "Für eine Terminanfrage reichen Name, Mobilnummer, Datum und Uhrzeit.",
      replyTreatments: "Auf der Seite Behandlungen finden Sie Details in Kategorien und Unterkategorien.",
      replyAesthetic: "Auf der Ästhetik-Seite finden Sie Anwendungen und die Vorher/Nachher-Detailseite.",
      replyContact: "Die Kontaktseite enthält Formular, Telefon und E-Mail.",
      replyHours: "Sie können jederzeit eine Nachricht hinterlassen; das Team meldet sich schnell zurück.",
      replyThanks: "Gern geschehen. Ich kann bei weiteren Themen helfen.",
      fallback: "Ich kann bei Terminen, Behandlungen, Ästhetik-Details oder Kontaktinformationen helfen."
    }
  },
  ar: {
    dir: "rtl",
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      treatments: "العلاجات",
      aesthetic: "التجميل",
      contact: "التواصل",
      appointment: "موعد",
      cta: "إنشاء موعد"
    },
    footer: {
      rights: "نوفاكير الصحية. جميع الحقوق محفوظة.",
      tagline: "منصة صحية حديثة وبسيطة وتركز على تحسين الظهور في البحث."
    },
    home: {
      badge: "دعم صحي آمن على مدار الساعة",
      title: "منصة طبيب رقمية تتابع صحتك بتجربة حديثة.",
      desc: "مع NovaCare يمكنك إنشاء موعد سريع، واستعراض العلاجات حسب الفئات، والوصول إلى معلومات تجميلية موثوقة من مكان واحد.",
      start: "ابدأ الآن",
      explore: "استعرض العلاجات",
      quickTitle: "موعد سريع",
      quickDesc: "أنشئ طلب موعدك خلال دقيقة واحدة.",
      quickSubmit: "إتمام الموعد"
    },
    forms: {
      fullName: "الاسم الكامل",
      gsm: "الجوال",
      gsmLong: "رقم الجوال",
      date: "التاريخ",
      time: "الوقت",
      email: "البريد الإلكتروني",
      topic: "موضوع الطلب",
      note: "ملاحظة قصيرة (اختياري)",
      submit: "إرسال الموعد",
      success: "تم استلام طلبك. سنتواصل معك قريبًا.",
      placeholderName: "مثال: عائشة يلماز",
      placeholderPhone: "+90 5xx xxx xx xx"
    },
    chatbot: {
      toggle: "المساعد",
      title: "مساعد NovaCare",
      inputPlaceholder: "اكتب سؤالك...",
      send: "إرسال",
      close: "إغلاق",
      welcome: "مرحبًا، يمكنني مساعدتك بخصوص المواعيد والعلاجات والتجميل ووسائل التواصل.",
      replyAppointment: "لحجز موعد يكفي الاسم ورقم الجوال والتاريخ والوقت.",
      replyTreatments: "في صفحة العلاجات يمكنك مراجعة التفاصيل ضمن فئات وفئات فرعية.",
      replyAesthetic: "في صفحة التجميل ستجد العناوين الرئيسية وصفحة مقارنة قبل/بعد لعملية الأنف.",
      replyContact: "صفحة التواصل تتضمن النموذج ورقم الهاتف والبريد الإلكتروني.",
      replyHours: "يمكنك ترك رسالة في أي وقت وسيتم الرد عليك بأسرع وقت.",
      replyThanks: "على الرحب والسعة. يمكنني المساعدة في موضوع آخر أيضًا.",
      fallback: "يمكنني مساعدتك في المواعيد أو العلاجات أو تفاصيل التجميل أو معلومات التواصل."
    }
  }
};

document.addEventListener("DOMContentLoaded", function () {
  var currentPage = document.body.getAttribute("data-page");
  var navLinks = document.querySelectorAll(".nav-link[data-page]");

  navLinks.forEach(function (link) {
    if (link.getAttribute("data-page") === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  updateCurrentYearNodes();

  var dateInputs = document.querySelectorAll('input[type="date"]');
  if (dateInputs.length) {
    var today = new Date().toISOString().split("T")[0];
    dateInputs.forEach(function (input) {
      if (!input.min) {
        input.min = today;
      }
    });
  }

  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  buildDynamicToc();
  initBeforeAfterSliders();
  initLanguageSupport();
  initChatbotAssistant();

  var forms = document.querySelectorAll("form[data-demo-form]");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.classList.add("was-validated");

      if (!form.checkValidity()) {
        return;
      }

      var message =
        form.getAttribute("data-success-message") ||
        I18N_TEXT[ACTIVE_LANG].forms.success;

      var notice = form.querySelector(".form-notice");
      if (!notice) {
        notice = document.createElement("div");
        notice.className = "alert alert-success mt-3 py-2 form-notice";
        form.appendChild(notice);
      }

      notice.textContent = message;
      form.reset();
      form.classList.remove("was-validated");
    });
  });
});

function initLanguageSupport() {
  var lang = getInitialLanguage();
  injectLanguageSwitchers(lang);
  applyLanguage(lang);
}

function getInitialLanguage() {
  var stored = localStorage.getItem("novacare_lang");
  if (stored && SUPPORTED_LANGS.indexOf(stored) >= 0) {
    return stored;
  }

  var browser = (navigator.language || "tr").slice(0, 2).toLowerCase();
  if (SUPPORTED_LANGS.indexOf(browser) >= 0) {
    return browser;
  }

  return "tr";
}

function injectLanguageSwitchers(initialLang) {
  var navActionButtons = document.querySelectorAll(
    ".navbar .btn-brand.ms-lg-3"
  );

  navActionButtons.forEach(function (button) {
    var parent = button.parentElement;
    if (!parent || parent.querySelector(".lang-switcher")) {
      return;
    }

    var wrapper = document.createElement("div");
    wrapper.className = "lang-switcher me-lg-2";

    var select = document.createElement("select");
    select.className = "form-select form-select-sm";
    select.setAttribute("aria-label", "Language selector");
    select.innerHTML =
      '<option value="tr">TR</option>' +
      '<option value="en">EN</option>' +
      '<option value="de">DE</option>' +
      '<option value="ar">AR</option>';
    select.value = initialLang;

    select.addEventListener("change", function () {
      applyLanguage(select.value);
      syncLanguageSwitcherValues(select.value);
    });

    wrapper.appendChild(select);
    parent.insertBefore(wrapper, button);
  });
}

function syncLanguageSwitcherValues(lang) {
  document
    .querySelectorAll(".lang-switcher .form-select")
    .forEach(function (select) {
      select.value = lang;
    });
}

function applyLanguage(lang) {
  if (SUPPORTED_LANGS.indexOf(lang) < 0) {
    lang = "tr";
  }

  ACTIVE_LANG = lang;
  localStorage.setItem("novacare_lang", lang);

  var t = I18N_TEXT[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;

  setTextAll('.nav-link[data-page="home"]', t.nav.home);
  setTextAll('.nav-link[data-page="about"]', t.nav.about);
  setTextAll('.nav-link[data-page="treatments"]', t.nav.treatments);
  setTextAll('.nav-link[data-page="aesthetic"]', t.nav.aesthetic);
  setTextAll('.nav-link[data-page="contact"]', t.nav.contact);
  setTextAll('.nav-link[data-page="appointment"]', t.nav.appointment);
  setTextAll(".navbar .btn-brand.ms-lg-3", t.nav.cta);

  var footerSpans = document.querySelectorAll("footer .container > span");
  if (footerSpans.length >= 2) {
    footerSpans[0].innerHTML =
      '© <span id="currentYear"></span> ' + t.footer.rights;
    footerSpans[1].textContent = t.footer.tagline;
  }
  updateCurrentYearNodes();

  applySharedFormTranslations(t);
  applyPageTranslations(t);
  updateChatbotLanguage();
}

function applySharedFormTranslations(t) {
  setLabelText("quickName", t.forms.fullName);
  setLabelText("quickPhone", t.forms.gsmLong);
  setLabelText("quickDate", t.forms.date);
  setLabelText("quickTime", t.forms.time);
  setPlaceholder("quickName", t.forms.placeholderName);
  setPlaceholder("quickPhone", t.forms.placeholderPhone);

  setLabelText("fullName", t.forms.fullName);
  setLabelText("phone", t.forms.gsm);
  setLabelText("date", t.forms.date);
  setLabelText("time", t.forms.time);
  setLabelText("email", t.forms.email);
  setLabelText("topic", t.forms.topic);
  setLabelText("note", t.forms.note);

  setLabelText("noseName", t.forms.fullName);
  setLabelText("nosePhone", t.forms.gsm);
  setLabelText("noseDate", t.forms.date);
  setLabelText("noseTime", t.forms.time);

  setPlaceholder("fullName", t.forms.placeholderName);
  setPlaceholder("phone", t.forms.placeholderPhone);
  setPlaceholder("noseName", t.forms.placeholderName);
  setPlaceholder("nosePhone", t.forms.placeholderPhone);

  setTextBySelector(".quick-appointment-card button[type='submit']", t.home.quickSubmit);
  setTextBySelector(".appointment-card button[type='submit']", t.forms.submit);

  document.querySelectorAll("form[data-demo-form]").forEach(function (form) {
    form.setAttribute("data-success-message", t.forms.success);
  });
}

function applyPageTranslations(t) {
  var page = document.body.getAttribute("data-page");

  if (page === "home") {
    setHtmlBySelector(
      ".hero .soft-badge",
      '<i class="bi bi-shield-check"></i> ' + t.home.badge
    );
    setTextBySelector(".hero h1", t.home.title);
    setTextBySelector(".hero h1 + p", t.home.desc);
    setTextBySelector(".hero a.btn.btn-brand[href='randevu.html']", t.home.start);
    setTextBySelector(".hero a.btn.btn-ghost[href='tedaviler.html']", t.home.explore);
    setTextBySelector(".quick-appointment-card h2", t.home.quickTitle);
    setTextBySelector(".quick-appointment-card p.text-muted-custom", t.home.quickDesc);
  }
}

function setTextAll(selector, text) {
  var nodes = document.querySelectorAll(selector);
  nodes.forEach(function (node) {
    node.textContent = text;
  });
}

function setTextBySelector(selector, text) {
  var node = document.querySelector(selector);
  if (node) {
    node.textContent = text;
  }
}

function setHtmlBySelector(selector, html) {
  var node = document.querySelector(selector);
  if (node) {
    node.innerHTML = html;
  }
}

function setLabelText(forId, text) {
  var label = document.querySelector('label[for="' + forId + '"]');
  if (label) {
    label.textContent = text;
  }
}

function setPlaceholder(id, value) {
  var input = document.getElementById(id);
  if (input) {
    input.placeholder = value;
  }
}

function updateCurrentYearNodes() {
  document.querySelectorAll("#currentYear").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });
}

function initChatbotAssistant() {
  if (document.querySelector("[data-chatbot-widget]")) {
    return;
  }

  var widget = document.createElement("div");
  widget.className = "chatbot-widget";
  widget.setAttribute("data-chatbot-widget", "");
  widget.innerHTML =
    '<button type="button" class="chatbot-toggle" data-chatbot-toggle><i class="bi bi-chat-dots-fill"></i><span data-chatbot-toggle-text></span></button>' +
    '<section class="chatbot-panel" data-chatbot-panel>' +
    '<header class="chatbot-header">' +
    '<div class="chatbot-title" data-chatbot-title></div>' +
    '<button type="button" class="chatbot-close" data-chatbot-close aria-label="Close">×</button>' +
    "</header>" +
    '<div class="chatbot-messages" data-chatbot-messages></div>' +
    '<form class="chatbot-form" data-chatbot-form>' +
    '<input type="text" class="chatbot-input" data-chatbot-input>' +
    '<button type="submit" class="chatbot-send" data-chatbot-send></button>' +
    "</form>" +
    "</section>";

  document.body.appendChild(widget);

  var toggleBtn = widget.querySelector("[data-chatbot-toggle]");
  var panel = widget.querySelector("[data-chatbot-panel]");
  var closeBtn = widget.querySelector("[data-chatbot-close]");
  var form = widget.querySelector("[data-chatbot-form]");
  var input = widget.querySelector("[data-chatbot-input]");

  toggleBtn.addEventListener("click", function () {
    panel.classList.toggle("is-open");

    if (panel.classList.contains("is-open")) {
      if (!panel.getAttribute("data-chatbot-welcomed")) {
        appendChatbotMessage(I18N_TEXT[ACTIVE_LANG].chatbot.welcome, "bot");
        panel.setAttribute("data-chatbot-welcomed", "1");
      }
      input.focus();
    }
  });

  closeBtn.addEventListener("click", function () {
    panel.classList.remove("is-open");
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var value = input.value.trim();

    if (!value) {
      return;
    }

    appendChatbotMessage(value, "user");

    var reply = getChatbotReply(value, ACTIVE_LANG);
    window.setTimeout(function () {
      appendChatbotMessage(reply, "bot");
    }, 240);

    input.value = "";
  });

  updateChatbotLanguage();
}

function updateChatbotLanguage() {
  var widget = document.querySelector("[data-chatbot-widget]");
  if (!widget) {
    return;
  }

  var t = I18N_TEXT[ACTIVE_LANG].chatbot;
  setTextBySelector("[data-chatbot-toggle-text]", t.toggle);
  setTextBySelector("[data-chatbot-title]", t.title);
  setTextBySelector("[data-chatbot-send]", t.send);

  var closeBtn = widget.querySelector("[data-chatbot-close]");
  if (closeBtn) {
    closeBtn.setAttribute("aria-label", t.close);
  }

  var input = widget.querySelector("[data-chatbot-input]");
  if (input) {
    input.placeholder = t.inputPlaceholder;
  }
}

function appendChatbotMessage(text, type) {
  var messages = document.querySelector("[data-chatbot-messages]");
  if (!messages) {
    return;
  }

  var item = document.createElement("div");
  item.className = "chatbot-msg " + (type === "user" ? "user" : "bot");
  item.textContent = text;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
}

function getChatbotReply(message, lang) {
  var t = I18N_TEXT[lang].chatbot;
  var q = normalizeMessage(message);

  if (hasKeyword(q, ["randevu", "appointment", "termin", "موعد"])) {
    return t.replyAppointment;
  }

  if (hasKeyword(q, ["tedavi", "treatment", "behandlung", "علاج", "category"])) {
    return t.replyTreatments;
  }

  if (hasKeyword(q, ["estetik", "aesthetic", "ästhetik", "تجميل", "before", "after", "öncesi", "sonrası"])) {
    return t.replyAesthetic;
  }

  if (hasKeyword(q, ["iletişim", "contact", "kontakt", "تواصل", "telefon", "email", "mail"])) {
    return t.replyContact;
  }

  if (hasKeyword(q, ["saat", "hour", "hours", "zeit", "وقت"])) {
    return t.replyHours;
  }

  if (hasKeyword(q, ["teşekkür", "thanks", "danke", "شكرا"])) {
    return t.replyThanks;
  }

  return t.fallback;
}

function normalizeMessage(text) {
  return text
    .toString()
    .toLowerCase()
    .replace(/[]/g, " ")
    .trim();
}

function hasKeyword(text, keywords) {
  return keywords.some(function (word) {
    return text.indexOf(word) >= 0;
  });
}

function buildDynamicToc() {
  var tocNodes = document.querySelectorAll("[data-toc-target]");
  if (!tocNodes.length) {
    return;
  }

  var slugCount = {};

  tocNodes.forEach(function (node) {
    var targetSelector = node.getAttribute("data-toc-target");
    if (!targetSelector) {
      return;
    }

    var contentRoot = document.querySelector(targetSelector);
    if (!contentRoot) {
      return;
    }

    var headings = contentRoot.querySelectorAll("h2, h3, h4, h5, h6");
    if (!headings.length) {
      return;
    }

    var listRoot = document.createElement("ul");
    listRoot.className = "toc-list";

    var level = 2;
    var stack = [listRoot];

    headings.forEach(function (heading) {
      var headingLevel = parseInt(heading.tagName.charAt(1), 10);

      if (headingLevel > level + 1) {
        headingLevel = level + 1;
      }

      if (!heading.id) {
        heading.id = uniqueSlug(heading.textContent || "baslik", slugCount);
      }

      while (headingLevel > level) {
        var parentList = stack[stack.length - 1];
        var parentItem = parentList.lastElementChild;
        if (!parentItem) {
          break;
        }

        var nestedList = document.createElement("ul");
        parentItem.appendChild(nestedList);
        stack.push(nestedList);
        level += 1;
      }

      while (headingLevel < level && stack.length > 1) {
        stack.pop();
        level -= 1;
      }

      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = "#" + heading.id;
      link.textContent = heading.textContent.trim();
      item.appendChild(link);
      stack[stack.length - 1].appendChild(item);
    });

    var title = document.createElement("h3");
    title.className = "h6 mb-3";
    title.textContent =
      node.getAttribute("data-toc-title") || "İçindekiler";

    node.innerHTML = "";
    node.appendChild(title);
    node.appendChild(listRoot);
  });
}

function initBeforeAfterSliders() {
  var sliders = document.querySelectorAll("[data-before-after]");
  if (!sliders.length) {
    return;
  }

  sliders.forEach(function (slider) {
    var range = slider.querySelector("[data-ba-range]");
    var afterLayer = slider.querySelector("[data-ba-after]");
    var divider = slider.querySelector("[data-ba-divider]");

    if (!range || !afterLayer || !divider) {
      return;
    }

    var updatePosition = function (value) {
      var safeValue = Math.max(0, Math.min(100, Number(value)));
      afterLayer.style.width = safeValue + "%";
      divider.style.left = safeValue + "%";
    };

    updatePosition(range.value || 50);
    range.addEventListener("input", function () {
      updatePosition(range.value);
    });
  });
}

function uniqueSlug(text, registry) {
  var base = text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\u00C7\u00E7]/g, "c")
    .replace(/[\u011E\u011F]/g, "g")
    .replace(/[\u0130\u0131]/g, "i")
    .replace(/[\u00D6\u00F6]/g, "o")
    .replace(/[\u015E\u015F]/g, "s")
    .replace(/[\u00DC\u00FC]/g, "u")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  var key = base || "baslik";

  if (!registry[key]) {
    registry[key] = 1;
    return key;
  }

  registry[key] += 1;
  return key + "-" + registry[key];
}
