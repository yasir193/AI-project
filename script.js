"use strict";

// التنقل بين الصفحات باستخدام الرابط، مع دعم أزرار الرجوع والتقدم.
const pages = [...document.querySelectorAll("[data-page]")];
const navLinks = [...document.querySelectorAll("[data-nav]")];
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const pagination = document.getElementById("pagination");

function closeMenu() {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.querySelector(".sr-only").textContent = "فتح القائمة";
}

function setPaginationLink(id, page) {
  const link = document.getElementById(id);
  link.hidden = !page;
  if (!page) return;
  link.href = page.dataset.page === "home" ? "#/" : `#/${page.dataset.page}`;
  link.querySelector("strong").textContent = page.dataset.title;
}

function renderPage(moveFocus = false) {
  const hash = window.location.hash;
  const route = hash.replace(/^#\/?/, "").replace(/\/$/, "") || "home";
  const current = pages.find(page => page.dataset.page === route) || pages[0];

  if (route !== current.dataset.page) {
    history.replaceState(null, "", "#/");
  }

  pages.forEach(page => { page.hidden = page !== current; });
  navLinks.forEach(link => {
    const active = link.dataset.nav === current.dataset.page;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  document.title = `${current.dataset.title} | التسلسل الهيكلي لتقنيات الذكاء الاصطناعي`;
  const index = pages.indexOf(current);
  pagination.hidden = index === 0;
  setPaginationLink("prev-page", pages[index - 1]);
  setPaginationLink("next-page", pages[index + 1]);
  closeMenu();

  if (moveFocus) {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("main").focus({ preventScroll: true });
  }
}

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.querySelector(".sr-only").textContent = open ? "إغلاق القائمة" : "فتح القائمة";
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mainNav.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});

mainNav.addEventListener("click", event => {
  if (event.target.closest("a")) closeMenu();
});

document.getElementById("skip-link").addEventListener("click", () => {
  document.getElementById("main").focus();
});

window.addEventListener("hashchange", () => renderPage(true));
renderPage();

// مثال البرمجة التقليدية: قواعد مكتوبة صراحةً.
const ruleForm = document.getElementById("rule-form");
const ruleEmail = document.getElementById("rule-email");
const ruleResult = document.getElementById("rule-result");
const spamKeywords = ["لقد ربحت جائزة", "أرسل كلمة المرور", "مجاناً"];

function normalizeArabic(text) {
  return text.toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/\s+/g, " ")
    .trim();
}

document.querySelectorAll("[data-rule-example]").forEach(button => {
  button.addEventListener("click", () => {
    ruleEmail.value = button.dataset.ruleExample;
    ruleEmail.setCustomValidity("");
    ruleResult.hidden = true;
    ruleEmail.focus();
  });
});

ruleEmail.addEventListener("input", () => {
  ruleEmail.setCustomValidity("");
  ruleResult.hidden = true;
});

ruleForm.addEventListener("submit", event => {
  event.preventDefault();
  const text = normalizeArabic(ruleEmail.value);
  ruleResult.hidden = true;
  if (!text) {
    ruleEmail.setCustomValidity("اكتب نص الرسالة أولًا.");
    ruleEmail.reportValidity();
    return;
  }

  const matches = spamKeywords.filter(keyword => text.includes(normalizeArabic(keyword)));
  ruleResult.replaceChildren();
  const title = document.createElement("strong");
  const detail = document.createElement("span");

  if (matches.length) {
    title.textContent = "رسالة مزعجة (Spam)";
    detail.textContent = `تحققت القاعدة بسبب وجود: ${matches.map(word => `«${word}»`).join("، ")}.`;
  } else {
    title.textContent = "رسالة عادية (Not Spam)";
    detail.textContent = "لم تنطبق أي من القواعد المكتوبة. قد تكون الرسالة مزعجة بالفعل إذا استخدمت كلمات لا تغطيها هذه القواعد.";
  }

  ruleResult.className = `result ${matches.length ? "spam" : "ok"}`;
  ruleResult.append(title, detail);
  ruleResult.hidden = false;
});

ruleForm.addEventListener("reset", () => {
  ruleEmail.setCustomValidity("");
  ruleResult.hidden = true;
});

// أمثلة توضح تأثير جودة البيانات.
const qualityExamples = {
  good: {
    rows: [
      ["لقد ربحت جائزة مالية", "Spam", "تسمية صحيحة"],
      ["موعد تسليم الواجب غدًا", "Not Spam", "تسمية صحيحة"],
      ["أرسل كلمة المرور لتأكيد حسابك", "Spam", "تسمية صحيحة"],
      ["ملخص اجتماع الفريق", "Not Spam", "تسمية صحيحة"]
    ],
    description: "البيانات الصحيحة والمتوازنة تمكّن النموذج من تعلم أنماط مفيدة، مما يرفع غالبًا دقة التصنيف على الرسائل الجديدة."
  },
  wrong: {
    rows: [
      ["لقد ربحت جائزة مالية", "Not Spam", "تسمية خاطئة"],
      ["موعد تسليم الواجب غدًا", "Spam", "تسمية خاطئة"],
      ["أرسل كلمة المرور لتأكيد حسابك", "Spam", "تسمية صحيحة"],
      ["ملخص اجتماع الفريق", "Not Spam", "تسمية صحيحة"]
    ],
    description: "التسميات الخاطئة تجعل النموذج يتعلم علاقات غير صحيحة، فتزداد أخطاء التصنيف وتنخفض الدقة. يعالج المبرمج ذلك بمراجعة التسميات وتصحيحها."
  },
  missing: {
    rows: [
      ["(رسالة فارغة)", "Spam", "محتوى مفقود"],
      ["موعد تسليم الواجب غدًا", "Not Spam", "تسمية صحيحة"],
      ["موعد تسليم الواجب غدًا", "Not Spam", "رسالة مكررة"],
      ["أرسل كلمة المرور لتأكيد حسابك", "—", "تسمية مفقودة"]
    ],
    description: "البيانات الناقصة تقلل المعلومات المتاحة للتعلم، والتكرار يجعل النموذج يميل إلى الرسائل المتكررة. ينظف المبرمج البيانات قبل التدريب ويحذف التكرارات."
  },
  biased: {
    rows: [
      ["موعد تسليم الواجب غدًا", "Not Spam", "رسائل دراسية"],
      ["مراجعة درس العلوم اليوم", "Not Spam", "رسائل دراسية"],
      ["اجتماع المعلم صباح الأحد", "Not Spam", "رسائل دراسية"],
      ["لقد ربحت جائزة مالية", "Spam", "نوع واحد من الرسائل المزعجة"]
    ],
    description: "عندما تمثل البيانات نوعًا محدودًا من الرسائل، يضعف أداء النموذج مع اللغات والأنواع التي لم يتعلم منها. كما يؤدي عدم توازن التصنيفات إلى انحياز النموذج نحو التصنيف الأكثر تكرارًا."
  }
};

document.querySelectorAll("[data-quality]").forEach(button => {
  button.addEventListener("click", () => {
    const example = qualityExamples[button.dataset.quality];
    const body = document.getElementById("quality-body");
    body.replaceChildren();

    example.rows.forEach(row => {
      const tr = document.createElement("tr");
      row.forEach((value, index) => {
        const td = document.createElement("td");
        if (index === 1) {
          const bdi = document.createElement("bdi");
          bdi.textContent = value;
          td.append(bdi);
        } else {
          td.textContent = value;
        }
        tr.append(td);
      });
      body.append(tr);
    });

    document.getElementById("quality-description").textContent = example.description;
    document.querySelectorAll("[data-quality]").forEach(item => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
  });
});

// رسم الوصلات بين طبقات الشبكة العصبية.
const networkLayers = [...document.querySelectorAll(".network-layer")];
const networkLines = document.getElementById("network-lines");

for (let i = 0; i < networkLayers.length - 1; i++) {
  const from = networkLayers[i].querySelectorAll("circle");
  const to = networkLayers[i + 1].querySelectorAll("circle");
  from.forEach(start => {
    to.forEach(end => {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", start.getAttribute("cx"));
      line.setAttribute("y1", start.getAttribute("cy"));
      line.setAttribute("x2", end.getAttribute("cx"));
      line.setAttribute("y2", end.getAttribute("cy"));
      networkLines.append(line);
    });
  });
}

const layerDescriptions = {
  input: "تستقبل طبقة الإدخال تمثيلًا رقميًا للرسالة، مثل عدد مرات ظهور كلمات معينة وعدد الروابط فيها.",
  hidden: "تعالج الطبقات المخفية الأرقام باستخدام الأوزان ودوال التنشيط. تتعلم الطبقات المتعاقبة تركيبات وأنماطًا أكثر تعقيدًا تساعد على التمييز بين الرسائل.",
  output: "تقدم طبقة الإخراج توقع الشبكة، مثل احتمال أن تكون الرسالة مزعجة (Spam) أو عادية (Not Spam)."
};

function selectLayer(layer) {
  networkLayers.forEach(group => group.classList.toggle("dimmed", group.dataset.layer !== layer));
  document.querySelectorAll("[data-layer-button]").forEach(button => {
    const active = button.dataset.layerButton === layer;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.getElementById("layer-result").textContent = layerDescriptions[layer];
}

document.querySelectorAll("[data-layer-button]").forEach(button => {
  button.addEventListener("click", () => selectLayer(button.dataset.layerButton));
});
networkLayers.forEach(group => {
  group.addEventListener("click", () => selectLayer(group.dataset.layer));
});
selectLayer("input");

// استطلاع اختياري: حفظ محلي دون إرسال بيانات إلى خادم.
const surveyForm = document.getElementById("survey-form");
const surveyStatus = document.getElementById("survey-status");
const surveyKey = "ai-project-survey";
const surveyQuestions = {
  usage: { title: "مدى استخدام أدوات GenAI", options: ["دائمًا", "أحيانًا", "لا أستخدمها"] },
  purpose: { title: "أكثر استخدام", options: ["فهم الدروس", "الكتابة والتلخيص", "كتابة الكود", "لا أستخدمها"] },
  verify: { title: "التحقق من صحة المخرجات", options: ["دائمًا", "أحيانًا", "نادرًا", "لا أستخدمها"] }
};
let surveyResponses = [];

try {
  const saved = JSON.parse(localStorage.getItem(surveyKey) || "[]");
  if (Array.isArray(saved)) {
    surveyResponses = saved.filter(response =>
      response && Object.entries(surveyQuestions).every(([key, question]) =>
        question.options.includes(response[key])
      )
    );
  }
} catch {
  surveyResponses = [];
}

function saveSurvey() {
  try {
    localStorage.setItem(surveyKey, JSON.stringify(surveyResponses));
    return true;
  } catch {
    return false;
  }
}

function renderSurvey() {
  const results = document.getElementById("survey-results");
  const bars = document.getElementById("survey-bars");
  results.hidden = surveyResponses.length === 0;
  document.getElementById("survey-count").textContent = `عدد الإجابات: ${surveyResponses.length}`;
  bars.replaceChildren();

  Object.entries(surveyQuestions).forEach(([key, question]) => {
    const group = document.createElement("div");
    group.className = "survey-group";
    const heading = document.createElement("h4");
    heading.textContent = question.title;
    group.append(heading);

    question.options.forEach(option => {
      const count = surveyResponses.filter(response => response[key] === option).length;
      const percent = surveyResponses.length ? Math.round(count / surveyResponses.length * 100) : 0;
      const row = document.createElement("div");
      row.className = "bar-row";

      const label = document.createElement("span");
      label.textContent = option;
      const track = document.createElement("div");
      track.className = "bar-track";
      const fill = document.createElement("div");
      fill.className = "bar-fill";
      fill.style.width = `${percent}%`;
      track.append(fill);
      const value = document.createElement("span");
      value.textContent = `${count} (${percent}%)`;
      row.append(label, track, value);
      group.append(row);
    });
    bars.append(group);
  });
}

surveyForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(surveyForm);
  const response = {};
  Object.keys(surveyQuestions).forEach(key => { response[key] = data.get(key); });
  surveyResponses.push(response);
  const saved = saveSurvey();
  surveyStatus.textContent = saved
    ? "شكرًا لمشاركتك! تم حفظ إجابتك في هذا المتصفح."
    : "تم تسجيل إجابتك لهذه الجلسة فقط، لأن المتصفح لا يسمح بالحفظ المحلي.";
  surveyForm.reset();
  renderSurvey();
});

document.getElementById("clear-survey").addEventListener("click", () => {
  surveyResponses = [];
  const saved = saveSurvey();
  surveyStatus.textContent = saved ? "تم مسح نتائج الاستطلاع." : "تم مسح النتائج من الجلسة الحالية، وتعذر تحديث التخزين المحلي.";
  renderSurvey();
});
renderSurvey();

// قائمة التحقق من مخرجات الذكاء الاصطناعي التوليدي.
const verificationChecks = [...document.querySelectorAll(".verification-list input")];
verificationChecks.forEach(check => {
  check.addEventListener("change", () => {
    const completed = verificationChecks.filter(item => item.checked).length;
    document.getElementById("verification-progress").style.width = `${completed / verificationChecks.length * 100}%`;
    document.getElementById("verification-status").textContent =
      completed === verificationChecks.length
        ? "أكملت جميع خطوات التحقق. يمكنك الآن تقييم مدى صلاحية المخرج للاستخدام."
        : `أكملت ${completed} من ${verificationChecks.length} خطوات.`;
  });
});
