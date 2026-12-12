// חסימה כוללת: הכללים גרים ב-waytosee-gate.js (באותה תיקייה), ונטענים מכאן מיד.
if (document.currentScript) {
  const gateSrc = document.currentScript.src.replace(/waytosee\.js(\?.*)?$/, "waytosee-gate.js");
  document.write('<script src="' + gateSrc + '"><\/script>');
}

// אווירת דצמבר: הקישוטים גרים ב-waytosee-december.js (באותה תיקייה), ופועלים רק בדצמבר.
if (document.currentScript) {
  const decSrc = document.currentScript.src.replace(/waytosee\.js(\?.*)?$/, "waytosee-december.js");
  document.write('<script src="' + decSrc + '"><\/script>');
}

// קנה מידה למסכי מחשב רחבים: הקוד גר ב-waytosee-scale.js (באותה תיקייה),
// ונטען מכאן מיד, לפני שהעמוד מוצג.
if (!window.__wtsScaleReady && document.currentScript) {
  const scaleSrc = document.currentScript.src.replace(/waytosee\.js(\?.*)?$/, "waytosee-scale.js");
  document.write('<script src="' + scaleSrc + '"><\/script>');
}

document.addEventListener("DOMContentLoaded", () => {
  // שורת זכויות יוצרים בסוף כל דף שמחובר למערכת העצבים המרכזית.
  // יושבת בסוף התוכן (לא מקובעת למסך), כך שהיא זזה עם הגלילה ולא מכסה טקסט.
  // שלוחה (למשל research.js) יכולה להחליף את השם דרך window.waytoseeCopyrightOwner.
  // נוצרת לפני עטיפת הספרות, כדי שגם השנה תקבל את פונט הספרות של האתר.
  // מוצגת רק בעמוד תחומי הדעת (professions.html).
  const isTopicsPage = /\/professions(\.html)?$/.test(location.pathname);
  if (isTopicsPage && !document.getElementById("wtsCopyright")) {
    const copyright = document.createElement("footer");
    copyright.id = "wtsCopyright";
    copyright.className = "wts-copyright";
    copyright.setAttribute("dir", "ltr");
    const owner = window.waytoseeCopyrightOwner || "WayToSee";
    copyright.textContent = "\u00A9 2026 " + owner;
    document.body.appendChild(copyright);
  }

  // ספרות בפונט JetBrains Mono בכל האתר - כל רצף ספרות בטקסט עוטף ב-<span class="wts-digit">
  // (בתוך גרפי SVG - ב-<tspan>). העיצוב עצמו גר ב-waytosee.css (.wts-digit).
  // לא נוגעים בתוך script / style / textarea / code / pre, ולא עוטפים פעמיים.
  // וגם לא בתוך נוסחאות (<math>): שם הספרות נשארות בגופן המתמטי של הנוסחה.
  (function wrapDigits(root) {
    if (!root) return;
    const SVG_NS = "http://www.w3.org/2000/svg";
    const DIGITS = /\d+(?:[.,:]\d+)*%?/g;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!/\d/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest("script, style, textarea, code, pre, noscript, math, .wts-digit")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const text = node.nodeValue;
      const inSvg = node.parentElement.namespaceURI === SVG_NS;
      const fragment = document.createDocumentFragment();
      let last = 0;
      text.replace(DIGITS, (match, offset) => {
        if (offset > last) fragment.appendChild(document.createTextNode(text.slice(last, offset)));
        const wrap = inSvg ? document.createElementNS(SVG_NS, "tspan") : document.createElement("span");
        wrap.setAttribute("class", "wts-digit");
        wrap.textContent = match;
        fragment.appendChild(wrap);
        last = offset + match.length;
        return match;
      });
      if (last < text.length) fragment.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(fragment, node);
    });
  })(document.body);


  // רקע "גשם" עדין - רק בעמודים שכוללים ב-HTML <div class="rain" id="rain">.
  // ה-CSS (.rain / .drop / @keyframes rain) גר ב-waytosee.css; כאן רק יוצרים
  // את 150 הטיפות בפעם הראשונה שהעמוד נטען.
  const rainContainer = document.getElementById("rain");
  if (rainContainer && !rainContainer.dataset.waytoseeRainReady) {
    rainContainer.dataset.waytoseeRainReady = "true";
    for (let i = 0; i < 150; i++) {
      const drop = document.createElement("div");
      drop.classList.add("drop");
      drop.style.left = Math.random() * 100 + "vw";
      drop.style.top = Math.random() * -120 + "vh";
      drop.style.animationDuration = (5.2 + Math.random() * 7.2) + "s";
      drop.style.opacity = 0.07 + Math.random() * 0.14;
      drop.style.height = 46 + Math.random() * 95 + "px";
      drop.style.animationDelay = Math.random() * -8 + "s";
      rainContainer.appendChild(drop);
    }
  }

  const skipFocusSetup = window.waytoseeSkipFocusSetup === true;
  const mainScript =
    document.querySelector('script[src$="waytosee.js"]');
  const homeAddress = window.waytoseeHomeOverride || (mainScript
    ? new URL("index.html", mainScript.src).href
    : "../index.html");
  let homeButton = document.getElementById("homeBtn");
  if (!homeButton) {
    homeButton = document.createElement("a");
    homeButton.id = "homeBtn";
    document.body.appendChild(homeButton);
  }
  homeButton.innerHTML = `<svg viewBox="0 0 100 78" width="30" height="24" fill="currentColor" aria-hidden="true">
    <polygon class="home-seg home-seg-1" points="50.00,14.00 32.85,43.70 40.39,45.15 50.00,28.50"/>
    <polygon class="home-seg home-seg-2" points="21.42,63.50 55.72,63.50 53.20,56.25 33.98,56.25"/>
    <polygon class="home-seg home-seg-3" points="78.58,63.50 61.43,33.80 56.41,39.60 66.02,56.25"/>
  </svg>`;
  homeButton.href = homeAddress;

  // מפת ההורים של כל דף במבנה האתר - מרוכזת כאן במקום אחד ("מערכת העצבים
  // המרכזית") במקום שכל דף יצטרך להצהיר על ההורה שלו בנפרד. המפתח הוא
  // הנתיב היחסי לתיקיית השורש של האתר (איפה ש-waytosee.js נמצא, באותיות
  // קטנות), הערך הוא הנתיב היחסי לאותה תיקיית שורש של דף ה"הורה".
  const PARENT_MAP = {
    "professions.html": "index.html",
    "intro.html": "professions.html",
    "statistika/statistika.html": "professions.html",
    "statistika/statistika-descriptive.html": "statistika/statistika.html",
    "statistika/statistika-probability-topics.html": "statistika/statistika.html",
    "statistika/statistika-introduction.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-scales.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-data-display.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-mean.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-median.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-mode.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-dispersion.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-relative.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-quartiles.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-zscores.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-shape.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-ztable.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-loss.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-weighted.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-covariance.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-pearson.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-regression.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-spearman.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-cramer.html": "statistika/statistika-descriptive.html",
    "statistika/statistika-sets.html": "statistika/statistika-probability-topics.html",
    "statistika/statistika-combinatorics.html": "statistika/statistika-probability-topics.html",
    "statistika/statistika-probability.html": "statistika/statistika-probability-topics.html",
    "statistika/statistika-conditional.html": "statistika/statistika-probability-topics.html",
    "statistika/statistika-independence.html": "statistika/statistika-probability-topics.html",
    "statistika/statistika-bayes.html": "statistika/statistika-probability-topics.html",
    "statistika/statistika-random-variable.html": "statistika/statistika-probability-topics.html",
    "statistika/statistika-expectation.html": "statistika/statistika-probability-topics.html",
    "philosophia/philosophia-introduction.html": "professions.html",
    "psychologia/psychologia-introduction.html": "professions.html",
    "astrophysica/astrophysica-introduction.html": "professions.html",
    "ai/ai-introduction.html": "professions.html",
    "arp/arp.html": "intro.html",
    "tcp/tcp.html": "intro.html",
    "udp/udp.html": "intro.html",
    "ports/ports.html": "intro.html",
    "dns/dns.html": "intro.html",
    "gateway/gateway.html": "intro.html",
    "icmp/icmp.html": "intro.html",
    "dhcp/dhcp.html": "intro.html",
    "ip/ip.html": "intro.html",
    "subnet/index.html": "intro.html",
    "nat/index.html": "intro.html",
    "internet/internet.html": "intro.html",
    "ccna-introduction/ccna-introduction.html": "intro.html",
  };

  // נתיב הדף הנוכחי יחסית לתיקיית השורש של האתר
  const rootDirURL = mainScript ? new URL(".", mainScript.src) : null;
  // כתובת בלי ".html" בסוף (למשל waytosee.io/ip/ip, כפי שהאתר החי מאפשר) מושלמת ל-ip/ip.html,
  // כדי שכפתור הבית וכפתור "הנושא הבא" יזהו את העמוד גם כשנכנסים אליו כך
  let currentRelativePath = rootDirURL
    ? decodeURIComponent(location.pathname.slice(rootDirURL.pathname.length)).toLowerCase()
    : "";
  if (currentRelativePath && !currentRelativePath.endsWith("/") &&
      !/\.[a-z0-9]+$/.test(currentRelativePath.split("/").pop())) {
    currentRelativePath += ".html";
  }

  // כפתור הבית עולה שלב אחד קבוע במבנה האתר (לא תלוי בהיסטוריית דפדפן,
  // כדי שזה יעבוד תמיד באותו אופן, גם אם נכנסו ישר לעמוד). ההורה נקבע
  // לפי PARENT_MAP למעלה, או לפי window.waytoseeParentOverride אם הוצהר
  // ידנית בעמוד מסוים (נתיב יחסי לשורש האתר). אם אין הורה ידוע - חוזרים
  // להיסטוריית הדפדפן כברירת מחדל (למשל בעמוד "המרחב").
  const parentRelativePath =
    window.waytoseeParentOverride || PARENT_MAP[currentRelativePath] || null;
  const parentAddress = parentRelativePath
    ? (rootDirURL ? new URL(parentRelativePath, rootDirURL).href : parentRelativePath)
    : null;
  homeButton.addEventListener("click", (e) => {
    e.preventDefault();
    if (parentAddress) {
      window.location.href = parentAddress;
    } else if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = homeAddress;
    }
  });

  // כפתור "הנושא הבא" - המשולש ההפוך (עומד על קודקודו) בפינה השמאלית התחתונה.
  // כל פרק הוא רשימה לפי הסדר הפדגוגי. בעמוד האחרון בפרק הכפתור מוביל לעמוד
  // הנושאים של הפרק (ולא שלב אחורה). תחנות חשיבה ועמודי משנה חוזרים לעמוד האב שלהם.
  // נתיבים יחסיים לתיקיית השורש של האתר, בדיוק כמו שמות התיקיות (האתר החי מבחין
  // בין אותיות גדולות לקטנות). ההשוואה לעמוד הנוכחי נעשית באותיות קטנות.
  const NEXT_CHAPTERS = [
    { // סטטיסטיקה תיאורית
      home: "statistika/statistika-descriptive.html",
      pages: [
        "statistika/statistika-introduction.html",
        "statistika/statistika-scales.html",
        "statistika/statistika-data-display.html",
        "statistika/statistika-mean.html",
        "statistika/statistika-median.html",
        "statistika/statistika-mode.html",
        "statistika/statistika-dispersion.html",
        "statistika/statistika-relative.html",
        "statistika/statistika-quartiles.html",
        "statistika/statistika-zscores.html",
        "statistika/statistika-shape.html",
        "statistika/statistika-ztable.html",
        "statistika/statistika-loss.html",
        "statistika/statistika-weighted.html",
        "statistika/statistika-covariance.html",
        "statistika/statistika-pearson.html",
        "statistika/statistika-regression.html",
        "statistika/statistika-spearman.html",
        "statistika/statistika-cramer.html",
      ],
    },
    { // הסתברות
      home: "statistika/statistika-probability-topics.html",
      pages: [
        "statistika/statistika-sets.html",
        "statistika/statistika-combinatorics.html",
        "statistika/statistika-probability.html",
        "statistika/statistika-conditional.html",
        "statistika/statistika-independence.html",
        "statistika/statistika-bayes.html",
        "statistika/statistika-random-variable.html",
        "statistika/statistika-expectation.html",
      ],
    },
    { // רשתות: כתובת ← זיהוי הרשת המקומית ← MAC ← ARP ← שער יציאה ← DHCP ← ...
      home: "intro.html",
      pages: [
        "ccna-introduction/ccna-introduction.html",
        "internet/internet.html",
        "ip/ip.html",
        "subnet/index.html",
        "MAC/mac.html",
        "ARP/arp.html",
        "Gateway/gateway.html",
        "DHCP/dhcp.html",
        "ICMP/icmp.html",
        "TCP/tcp.html",
        "UDP/udp.html",
        "Ports/ports.html",
        "DNS/dns.html",
        "NAT/index.html",
      ],
    },
    { // בינה מלאכותית
      home: "ai/ai.html",
      pages: [
        "ai/ai-introduction.html",
        "ai/ai-consciousness-ethics.html",
        "ai/ai-waytohear.html",
        "ai/ai-self-research.html",
        "ai/ai-waytoplay.html",
      ],
    },
    // פרקים של עמוד אחד (עדיין אין להם עמוד נושאים): מובילים לעמוד התחומים, עם כיתוב
    { home: "professions.html", homeLabel: "לעמוד התחומים", pages: ["philosophia/philosophia-introduction.html"] },
    { home: "professions.html", homeLabel: "לעמוד התחומים", pages: ["psychologia/psychologia-introduction.html"] },
    { home: "professions.html", homeLabel: "לעמוד התחומים", pages: ["astrophysica/astrophysica-introduction.html"] },
  ];
  // תחנות חשיבה ועמודי משנה: חוזרים לעמוד האב
  const NEXT_RETURN = {
    "statistika/statistika-thinking-sd.html": "statistika/statistika-dispersion.html",
    "statistika/statistika-thinking-z.html": "statistika/statistika-zscores.html",
    "statistika/statistika-thinking-demorgan.html": "statistika/statistika-sets.html",
    "statistika/statistika-thinking-factorial.html": "statistika/statistika-combinatorics.html",
    "statistika/statistika-thinking-baserate.html": "statistika/statistika-bayes.html",
    "statistika/statistika-thinking-spearman.html": "statistika/statistika-spearman.html",
    "statistika/statistika-thinking-weighted.html": "statistika/statistika-weighted.html",
    "statistika/statistika-thinking-expectation.html": "statistika/statistika-expectation.html",
    "ai/ai-self-research-log.html": "ai/ai-self-research.html",
  };

  // כתובת שנגמרת ב-/ (למשל subnet/) היא בעצם index.html שבתוכה
  const nextLookupPath = currentRelativePath === "" || currentRelativePath.endsWith("/")
    ? currentRelativePath + "index.html"
    : currentRelativePath;
  let nextTarget = NEXT_RETURN[nextLookupPath] || null;
  let nextLabel = "";
  if (!nextTarget) {
    for (const chapter of NEXT_CHAPTERS) {
      const i = chapter.pages.findIndex((p) => p.toLowerCase() === nextLookupPath);
      if (i === -1) continue;
      if (i < chapter.pages.length - 1) {
        nextTarget = chapter.pages[i + 1];
      } else {
        nextTarget = chapter.home;
        nextLabel = chapter.homeLabel || "";
      }
      break;
    }
  }
  if (nextTarget && rootDirURL) {
    const nextButton = document.createElement("a");
    nextButton.id = "nextBtn";
    nextButton.href = new URL(nextTarget, rootDirURL).href;
    nextButton.setAttribute("aria-label", nextLabel || "לנושא הבא");
    nextButton.innerHTML = `<svg viewBox="0 0 100 78" width="30" height="24" fill="currentColor" aria-hidden="true">
    <g transform="rotate(180 50 38.75)">
      <polygon class="home-seg home-seg-1" points="50.00,14.00 32.85,43.70 40.39,45.15 50.00,28.50"/>
      <polygon class="home-seg home-seg-2" points="21.42,63.50 55.72,63.50 53.20,56.25 33.98,56.25"/>
      <polygon class="home-seg home-seg-3" points="78.58,63.50 61.43,33.80 56.41,39.60 66.02,56.25"/>
    </g>
  </svg>` + (nextLabel ? `<span class="next-label">${nextLabel}</span>` : "");
    document.body.appendChild(nextButton);
  }

  const currentFile = (location.pathname.split("/").pop() || "").toLowerCase();

  // כפתור מעבר לעמוד "המרחב" - בכל עמוד חוץ מעמוד הנושאים (intro.html) ועמוד המקצועות (professions.html)
  // בתוך המרחב עצמו - אותו כפתור (שלוש הנקודות) נשאר מוצג, אבל לחיצה עליו חוזרת אחורה
  // בדיוק כמו כפתור הבית - כניסה למרחב ויציאה ממנו באותו כפתור
  if (currentFile !== "intro.html" && currentFile !== "professions.html") {
    let spaceButton = document.getElementById("spaceBtn");
    if (!spaceButton) {
      spaceButton = document.createElement("a");
      spaceButton.id = "spaceBtn";
      spaceButton.setAttribute("aria-label", "המרחב");
      spaceButton.innerHTML = `<svg viewBox="0 0 64 24" width="30" height="14" aria-hidden="true">
        <circle class="space-dot space-dot-3" cx="10" cy="12" r="5" opacity="0.35"/>
        <circle class="space-dot space-dot-2" cx="32" cy="12" r="5" opacity="0.65"/>
        <circle class="space-dot space-dot-1" cx="54" cy="12" r="5" opacity="1"/>
      </svg>`;
      document.body.appendChild(spaceButton);
    }
    if (currentFile === "merchav.html") {
      spaceButton.href = homeAddress;
      spaceButton.addEventListener("click", (e) => {
        e.preventDefault();
        if (window.history.length > 1) {
          window.history.back();
        } else {
          window.location.href = homeAddress;
        }
      });
    } else {
      spaceButton.href = mainScript
        ? new URL("merchav.html", mainScript.src).href
        : "../merchav.html";
    }
  }

  // טלפון: הכפתורים הצפים נעלמים בזמן גלילה (למעלה או למטה), וחוזרים
  // רגע אחרי שהטקסט נעצר. כך הם לא מסתירים טקסט בזמן קריאה, ותמיד זמינים
  // כשעוצרים, גם בסוף העמוד (שם צריך את "הנושא הבא"). במחשב ובטאבלט - אין שינוי.
  const phoneScreen = window.matchMedia("(max-width: 600px), (max-height: 500px)");
  let scrollStopTimer = null;
  let lastScrollAt = 0;
  function showFloats() {
    clearTimeout(scrollStopTimer);
    document.body.classList.remove("floats-hidden");
  }
  function showFloatsSoon(delay) {
    clearTimeout(scrollStopTimer);
    scrollStopTimer = setTimeout(showFloats, delay);
  }
  window.addEventListener("scroll", () => {
    if (!phoneScreen.matches) { showFloats(); return; }
    lastScrollAt = Date.now();
    document.body.classList.add("floats-hidden");
    showFloatsSoon(250);
  }, { passive: true });
  // גיבוי, כדי שהכפתורים תמיד יחזרו: כשהדפדפן מודיע שהגלילה נגמרה,
  // וכשהאצבע עוזבת את המסך
  window.addEventListener("scrollend", showFloats);
  window.addEventListener("touchend", () => showFloatsSoon(400), { passive: true });

  // פחות רגישים בטלפון: לחיצה שמגיעה מיד אחרי גלילה (למשל נגיעה כדי לעצור
  // את הגלילה) לא מפעילה את הכפתורים
  document.addEventListener("click", (e) => {
    if (!phoneScreen.matches) return;
    if (!e.target.closest || !e.target.closest("#homeBtn, #nextBtn, #spaceBtn")) return;
    if (Date.now() - lastScrollAt < 400) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);

  let flickerTimeout = null;

  // מספר הפעימות בכל הבהוב: תמיד פעימה אחת.
  // (בעבר: 1, 2 או 3 פעימות בסדר אקראי.)
  function nextFlashCount() {
    return 1;
  }

  // אילו רכיבים מהבהבים: כל רכיב בתוכן העמוד שיש בו טקסט ישיר, חוץ מכותרות,
  // גרפים (svg), כפתורים ושדות, ורכיבים שכבר יש להם אנימציה משלהם.
  // .container / .grid - התוכן ברוב העמודים. .research-log - יומני המחקר (למשל המעבדה של WayToPlay).
  // (בלי המרחב ובלי תחנות החשיבה - שם אין הבהוב.)
  const FLASH_AREAS = ".container, .grid, .research-log";
  const FLASH_SKIP = "h1, h2, h3, h4, h5, h6, svg, script, style, button, input, textarea, select, .page-title";
  function flashTargets() {
    const targets = [];
    document.querySelectorAll(FLASH_AREAS).forEach((area) => {
      if (area.parentElement && area.parentElement.closest(FLASH_AREAS)) return;
      area.querySelectorAll("*").forEach((el) => {
        if (el.closest(FLASH_SKIP)) return;
        const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim());
        if (!hasText) return;
        const anim = getComputedStyle(el).animationName;
        if (anim && anim !== "none" && !el.classList.contains("wts-flash")) return;
        targets.push(el);
      });
    });
    return targets;
  }

  function scheduleFlicker() {
    // הבהוב מהיר כמו התחשמלות: כל פעימה קצרה וקבועה, ורק מספר הפעימות משתנה.
    // בטלפון הפעימה קצת ארוכה יותר, כדי שתיראה.
    const isPhone = window.matchMedia("(max-width: 600px), (max-height: 500px)").matches;
    const cycleMs = isPhone ? 100 : 80;
    const count = nextFlashCount(); // פעימה אחת
    const root = document.documentElement;
    root.style.setProperty("--flash-cycle", cycleMs + "ms");
    root.style.setProperty("--flash-count", count);
    const targets = flashTargets();
    targets.forEach((el) => el.classList.remove("wts-flash"));
    void root.offsetWidth; // מאפס את האנימציה כדי שתתחיל מחדש
    targets.forEach((el) => el.classList.add("wts-flash"));
    setTimeout(() => targets.forEach((el) => el.classList.remove("wts-flash")), cycleMs * count);
    const nextDelay = 12000 + Math.random() * 15400; // בין 12 ל-27.4 שניות, אקראי בכל פעם. מרווח מינימלי של 12 שניות, כדי שלא יהיו הבהובים צפופים
    flickerTimeout = setTimeout(scheduleFlicker, nextDelay);
  }

  function stopFlicker() {
    if (flickerTimeout) {
      clearTimeout(flickerTimeout);
      flickerTimeout = null;
    }
  }

  // ההבהוב פועל בכל עמוד שנמצא במצב כהה, גם בעמודים שמנהלים את כפתור
  // מפתח הפה בעצמם (כמו ARP והאינטרנט): עוקבים אחרי הקלאס learning-mode.
  // בעמודים עם כפתור מפתח הפה המרכזי, ההבהוב רק במצב "כהה + רעש":
  // בלחיצה השנייה, כשהרעש נפסק, גם ההבהוב נפסק (flickerAllowed נקבע ב-applyMode).
  let flickerAllowed = true;
  function syncFlicker() {
    const dark = document.body.classList.contains("learning-mode") && flickerAllowed;
    if (dark && !flickerTimeout) scheduleFlicker();
    if (!dark && flickerTimeout) stopFlicker();
  }
  new MutationObserver(syncFlicker).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  syncFlicker();

  if (skipFocusSetup) return;
  let focusButton = document.getElementById("focusBtn");
  if (!focusButton) {
    focusButton = document.createElement("button");
    focusButton.className = "focus-toggle";
    focusButton.id = "focusBtn";
    document.body.appendChild(focusButton);
  }
  const clefAddress = mainScript
    ? new URL("waytosee-clef.png", mainScript.src).href
    : "../waytosee-clef.png";
  focusButton.innerHTML = `<img src="${clefAddress}" alt="מפתח פה">`;
  let brownNoise = document.getElementById("brownNoise");
  if (!brownNoise) {
    brownNoise = document.createElement("audio");
    brownNoise.id = "brownNoise";
    brownNoise.loop = true;
    brownNoise.preload = "auto";
    const scriptPath = mainScript
      ? mainScript.getAttribute("src")
      : "../waytosee.js";
    brownNoise.src = scriptPath.replace("waytosee.js", "brown-noise.mp3");
    document.body.appendChild(brownNoise);
  }
  function fadeAudio(audio, targetVolume, duration) {
    const steps = 24;
    const startVolume = audio.volume;
    const difference = targetVolume - startVolume;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      audio.volume = Math.max(0, Math.min(1, startVolume + difference * (step / steps)));
      if (step >= steps) {
        clearInterval(interval);
        audio.volume = targetVolume;
        if (targetVolume === 0) {
          audio.pause();
        }
      }
    }, duration / steps);
  }
  function startBrownNoise() {
    if (!brownNoise) return;
    brownNoise.volume = 0;
    brownNoise
      .play()
      .then(() => {
        fadeAudio(brownNoise, 0.60, 1600);
      })
      .catch((error) => {
        console.warn("שגיאת שמע:", error.message, brownNoise.src);
      });
  }
  function stopBrownNoise() {
    if (!brownNoise) return;
    fadeAudio(brownNoise, 0, 900);
  }

  // כפתור תודעת למידה (מפתח פה) עובר בין שלושה מצבים, בסבב:
  // "off"   = מצב רגיל (בהיר)
  // "on"    = כהה + רעש
  // "quiet" = כהה בלי רעש
  // לחיצה: רגיל → כהה + רעש → כהה בלי רעש → רגיל
  const MODE_ORDER = ["off", "on", "quiet"];
  let currentMode = localStorage.getItem("waytoseeLearningMode");
  if (!MODE_ORDER.includes(currentMode)) currentMode = "off";

  function applyMode(mode, previousMode) {
    const isDark = mode !== "off";
    const wasDark = previousMode !== undefined && previousMode !== "off";
    const wasNoise = previousMode === "on";
    flickerAllowed = mode === "on";
    document.body.classList.toggle("learning-mode", isDark);
    // תמונת הרקע מופיעה רק במצב "כהה + רעש". במעבר ל"כהה בלי רעש" היא נעלמת בהדרגה, כמו הרעש
    document.body.classList.toggle("lbg-on", mode === "on");
    // במצב "כהה בלי רעש" גם הגשם נעלם (העיצוב ב-waytosee.css)
    document.body.classList.toggle("mode-quiet", mode === "quiet");
    syncFlicker();
    focusButton.classList.toggle("active", isDark);
    if (mode === "on" && !wasNoise) startBrownNoise();
    if (mode !== "on" && wasNoise) stopBrownNoise();
  }

  applyMode(currentMode);
  focusButton.addEventListener("click", () => {
    const previousMode = currentMode;
    currentMode = MODE_ORDER[(MODE_ORDER.indexOf(currentMode) + 1) % MODE_ORDER.length];
    localStorage.setItem("waytoseeLearningMode", currentMode);
    applyMode(currentMode, previousMode);
  });

  // ===== קערה טיבטית בתחנות החשיבה =====
  // כשחלק חדש בנוסחה נדלק (בעמוד שיש בו formulaBar), מתנגנת מכה על קערה.
  // רק במצב "כהה + רעש". בזמן שהקערה מהדהדת הרעש החום יורד לחצי, ואז חוזר בהדרגה.
  const formulaBar = document.getElementById("formulaBar");
  if (formulaBar) {
    const bowlPath = mainScript
      ? mainScript.getAttribute("src")
      : "../waytosee.js";
    const bowlSrc = bowlPath.replace("waytosee.js", "tibet-bowl.mp3");
    const BOWL_VOLUME = 0.55;   // עוצמת הקערה
    const NOISE_NORMAL = 0.60;  // עוצמת הרעש הרגילה (כמו ב-startBrownNoise)
    const NOISE_DUCKED = 0.30;  // עוצמת הרעש בזמן הקערה
    let rampTimer = null;
    let restoreTimer = null;
    let lastKey = null;

    // הקערה מתנגנת דרך Web Audio ולא דרך תגית audio חדשה בכל מכה:
    // בנייד (בעיקר iPhone) הדפדפן מסרב לנגן צליל חדש בזמן גלילה,
    // אבל מנוע שמע שנפתח פעם אחת בלחיצה (למשל על המפתח) ממשיך לעבוד גם אחר כך.
    let ctx = null;
    let bowlBuffer = null;
    let bowlGain = null; // העוצמה של המכה שמתנגנת עכשיו
    function unlockAudio() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ctx) {
        ctx = new AC();
        fetch(bowlSrc)
          .then(r => r.arrayBuffer())
          .then(data => new Promise((ok, fail) => ctx.decodeAudioData(data, ok, fail)))
          .then(buffer => { bowlBuffer = buffer; })
          .catch(error => console.warn("שגיאת שמע (קערה):", error && error.message, bowlSrc));
      }
      if (ctx.state === "suspended") ctx.resume();
    }
    ["pointerdown", "touchend", "click", "keydown"].forEach(type => {
      document.addEventListener(type, unlockAudio, { capture: true, passive: true });
    });
    // במחשב הדפדפן לפעמים מרשה צליל גם בלי לחיצה (למשל כשהרעש החום כבר מתנגן מעצמו),
    // אז מנסים לפתוח את מנוע השמע כבר עכשיו
    unlockAudio();

    // שינוי עוצמה הדרגתי של הרעש, שאפשר לעצור באמצע
    // (ב-iPhone הדפדפן לא מאפשר לשנות עוצמה של תגית audio, אז שם הרעש פשוט נשאר כמו שהוא)
    function rampNoise(target, duration) {
      clearInterval(rampTimer);
      const steps = 30;
      const start = brownNoise.volume;
      let step = 0;
      rampTimer = setInterval(() => {
        if (currentMode !== "on") { clearInterval(rampTimer); return; }
        step++;
        brownNoise.volume = Math.max(0, Math.min(1, start + (target - start) * (step / steps)));
        if (step >= steps) clearInterval(rampTimer);
      }, duration / steps);
    }

    // דרך גיבוי: תגית audio רגילה (עובדת במחשב גם כשמנוע השמע עוד לא נפתח)
    let fallbackBowl = null;
    function playFallback() {
      if (fallbackBowl) {
        const old = fallbackBowl;
        let v = old.volume;
        const fade = setInterval(() => {
          v -= 0.05;
          if (v <= 0) { clearInterval(fade); old.pause(); return; }
          old.volume = v;
        }, 20);
      }
      fallbackBowl = new Audio(bowlSrc);
      fallbackBowl.volume = BOWL_VOLUME;
      fallbackBowl.play().catch(() => {});
    }

    function playBowl() {
      if (currentMode !== "on" || !brownNoise || brownNoise.paused) return;
      if (ctx && ctx.state === "suspended") ctx.resume();
      if (!ctx || !bowlBuffer || ctx.state !== "running") {
        playFallback();
        rampNoise(NOISE_DUCKED, 600);
        clearTimeout(restoreTimer);
        restoreTimer = setTimeout(() => rampNoise(NOISE_NORMAL, 3000), 4000);
        return;
      }
      const now = ctx.currentTime;
      // מכה קודמת שעוד מהדהדת דועכת מהר, כדי שלא ייווצר בלגן
      if (bowlGain) {
        bowlGain.gain.cancelScheduledValues(now);
        bowlGain.gain.setValueAtTime(bowlGain.gain.value, now);
        bowlGain.gain.linearRampToValueAtTime(0, now + 0.25);
      }
      const source = ctx.createBufferSource();
      source.buffer = bowlBuffer;
      const gain = ctx.createGain();
      gain.gain.value = BOWL_VOLUME;
      source.connect(gain).connect(ctx.destination);
      source.start();
      bowlGain = gain;
      rampNoise(NOISE_DUCKED, 600);
      clearTimeout(restoreTimer);
      restoreTimer = setTimeout(() => rampNoise(NOISE_NORMAL, 3000), 4000);
    }

    const observer = new MutationObserver(() => {
      const activeCard = document.querySelector(".sym.on");
      const key = activeCard ? activeCard.dataset.k : null;
      if (key && key !== lastKey) playBowl();
      lastKey = key;
    });
    // מה שכבר דולק כשהעמוד נטען לא משמיע צליל: מתחילים להקשיב רק אחרי שהעמוד סיים להדליק
    setTimeout(() => {
      const firstCard = document.querySelector(".sym.on");
      lastKey = firstCard ? firstCard.dataset.k : null;
      document.querySelectorAll(".sym").forEach(card => {
        observer.observe(card, { attributes: true, attributeFilter: ["class"] });
      });
    }, 0);
  }
});

// ===== תחנות חשיבה: הנוסחה הדבוקה וההסברים =====
// פועל בכל עמוד שיש בו formulaBar (נוסחה שנשארת למעלה) וכרטיסי הסבר (.sym).
// בזמן הגלילה נדלק הסבר אחד, ואיתו החלק שלו בנוסחה.
// ההסבר הדולק הוא תמיד הסבר שגלוי כולו: ברגע שהסבר מתחיל להיחתך
// מאחורי החלק הקבוע, הוא נכבה וההסבר הבא נדלק.
// במסך רחב (מעל 600px) כל מה שמעל הקו שמתחת למשפט הפתיחה נשאר קבוע:
// הכותרת, הנוסחה ומשפט הפתיחה (העיצוב ב-waytosee.css, body.station-fixed).
// בנייד רק הנוסחה נשארת למעלה, כדי שיישאר מקום להסברים.
// חלק בנוסחה עם data-also="..." נדלק גם עם ההסבר שהשם שלו כתוב שם
// (למשל בתוחלת: x ו-μ נדלקים גם עם "כמה רחוק הערך").
document.addEventListener("DOMContentLoaded", () => {
  const bar = document.getElementById("formulaBar");
  if (!bar) return;
  const parts = bar.querySelectorAll(".part");
  const cards = Array.from(document.querySelectorAll(".sym"));
  if (!cards.length) return;
  const spacer = document.getElementById("endSpacer");
  const head = document.querySelector(".room-head");
  const leadEl = bar.nextElementSibling;
  const lead = leadEl && leadEl.classList.contains("lead") ? leadEl : null;
  if (lead) lead.classList.add("station-lead");
  const LINE_GAP = 40;

  function isFixed() {
    return document.body.classList.contains("station-fixed");
  }
  // החלק התחתון של מה שנשאר קבוע למעלה: הקו שמתחת למשפט הפתיחה, או בנייד תחתית הנוסחה
  function edge() {
    return (isFixed() ? lead : bar).getBoundingClientRect();
  }
  function layout() {
    document.body.classList.toggle("station-fixed", !!(head && lead && window.innerWidth > 600));
    // גבהים מדויקים (עם שברים), כדי שהחלקים הקבועים ייצמדו זה לזה בלי חפיפה ובלי רווח
    const z = zoomFactor();
    document.documentElement.style.setProperty("--head-h", (isFixed() ? head.getBoundingClientRect().height / z : 0) + "px");
  }

  function light(key) {
    bar.classList.toggle("has-active", !!key);
    parts.forEach(p => {
      const also = (p.dataset.also || "").split(" ");
      p.classList.toggle("on", !!key && (p.dataset.k === key || also.includes(key)));
    });
    cards.forEach(c => c.classList.toggle("on", c.dataset.k === key));
  }

  // במסך רחב האתר מוגדל (zoom), ומדידות המסך מגיעות כבר מוגדלות
  function zoomFactor() {
    return parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
  }

  function setBarHeight() {
    document.documentElement.style.setProperty("--bar-h", (bar.getBoundingClientRect().height / zoomFactor()) + "px");
    // הקו הקבוע מתחת לנוסחה מתיישר בדיוק עם הקווים של הכרטיסים
    const z = zoomFactor();
    const b = bar.getBoundingClientRect();
    const c = cards[0].getBoundingClientRect();
    bar.style.setProperty("--line-l", ((c.left - b.left) / z) + "px");
    bar.style.setProperty("--line-r", ((b.right - c.right) / z) + "px");
  }

  // בסוף העמוד יש מרווח בדיוק בגודל הנדרש, כדי שגם הכרטיס האחרון יוכל לעלות עד הקו
  function fitSpacer() {
    layout();
    setBarHeight();
    if (!spacer) return;
    spacer.style.height = "0px";
    const z = zoomFactor();
    const last = cards[cards.length - 1];
    // כשמגיעים לסוף העמוד, החלק הקבוע תופס את כל הגובה הזה מלמעלה
    let fixedH = bar.getBoundingClientRect().height;
    if (isFixed()) {
      fixedH += head.getBoundingClientRect().height + lead.getBoundingClientRect().height
        + (parseFloat(getComputedStyle(lead).marginTop) || 0) * z;
    }
    const line = fixedH + LINE_GAP * z;
    const below = document.documentElement.scrollHeight - (last.getBoundingClientRect().top + window.scrollY);
    spacer.style.height = Math.max(0, (window.innerHeight - line - below + 2) / z) + "px";
  }

  // "קו קריאה" קבוע, ממש מתחת לנוסחה: כרטיס נדלק כשהראש שלו מגיע לקו.
  // אם הכרטיס הזה כבר נחתך מאחורי הנוסחה, נדלק הכרטיס שאחריו.
  function update() {
    // בנייד, בראש העמוד עוד שום הסבר לא דולק. במסך רחב ההסבר הראשון כבר מחכה מתחת לקו
    if (!isFixed() && window.scrollY < 40) { light(null); return; }
    const barBottom = edge().bottom;
    const line = barBottom + LINE_GAP * zoomFactor();
    let index = -1;
    cards.forEach((c, i) => { if (c.getBoundingClientRect().top <= line) index = i; });
    if (index === -1) { light(null); return; }
    // "נחתך" = גם הכותרת שלו כבר נכנסת מאחורי החלק הקבוע (הריווח הריק בראש הכרטיס לא נחשב)
    const card = cards[index];
    const title = card.querySelector("h2") || card;
    if (title.getBoundingClientRect().top < barBottom - 1 && cards[index + 1]) index++;
    light(cards[index].dataset.k);
  }

  // סימן רחב מהעמודה שלו מוקטן בדיוק כמה שצריך, כדי שלא יעלה על הכותרת וההסבר
  function fitGlyphs() {
    document.querySelectorAll(".sym .glyph").forEach(g => {
      const m = g.querySelector("math");
      if (!m) return;
      m.style.fontSize = "";
      const room = g.getBoundingClientRect().width;
      const w = m.getBoundingClientRect().width;
      if (w > room) m.style.fontSize = (room / w * 0.96) + "em";
    });
  }

  // הנוסחה עם המספרים (אם יש) מוקטנת בדיוק כמה שצריך כדי להיכנס בשורה אחת
  const nums = bar.querySelector(".formula-nums");
  function fitNums() {
    if (!nums) return;
    nums.style.fontSize = "";
    const cs = getComputedStyle(bar);
    const z = zoomFactor();
    let room = bar.clientWidth * z - (parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)) * z;
    if (cs.display === "flex") {
      // לצד הנוסחה עם האותיות: המקום שנשאר אחריה ואחרי הרווח ביניהן
      const letters = Array.from(bar.children).find(el => el.tagName.toLowerCase() === "math" && el !== nums);
      if (letters) room -= letters.getBoundingClientRect().width + (parseFloat(cs.columnGap) || 0) * z;
    }
    // רוחב התוכן עצמו: נוסחה לא נשברת לשורות, אז מה שלא נכנס גולש החוצה (scrollWidth)
    const w = Math.max(nums.getBoundingClientRect().width, nums.scrollWidth * z);
    const base = parseFloat(getComputedStyle(nums).fontSize);
    if (w > room) nums.style.fontSize = (base * room / w * 0.97) + "px";
  }
  function fitAll() { fitNums(); fitSpacer(); update(); fitGlyphs(); }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", fitAll);
  window.addEventListener("load", fitAll);
  if (document.fonts) document.fonts.ready.then(fitAll);
  fitNums();
  fitSpacer();
  update();
  fitGlyphs();
});
