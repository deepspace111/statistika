// אווירת דצמבר: חורף, חנוכה, עץ אשוח, ספירה לסילבסטר ויום הולדת.
// נטען מ-waytosee.js (מערכת העצבים המרכזית), ופועל רק בחודש דצמבר.
// בינואר הכול נעלם מעצמו. כדי לכבות לגמרי: לשנות את WTS_DECEMBER_ON ל-false.
(function () {
  var WTS_DECEMBER_ON = true;
  if (!WTS_DECEMBER_ON) return;

  var now = new Date();
  if (now.getMonth() !== 11) return; // רק בדצמבר
  var year = now.getFullYear();
  var day = now.getDate();
  var hour = now.getHours();

  // חנוכה: הערב שבו מדליקים את הנר הראשון, לפי שנה (נר חדש נדלק כל ערב מ-16:00)
  var HANUKKAH_FIRST_EVENING = { 2026: 4 };
  // יום ההולדת: 22 בדצמבר, וא׳ בטבת (בשנת 2026 הוא חל ב-11 בדצמבר)
  var BIRTHDAYS = { all: [22], 2026: [11] };
  // א׳ בטבת מתחיל בשקיעה של היום הקודם. בשנת 2026: 10 בדצמבר, בערך ב-16:40
  var TEVET1_EVENING = { 2026: [10, 16, 40] };

  function candlesTonight() {
    var first = HANUKKAH_FIRST_EVENING[year];
    if (!first) return 0;
    var n = day - first + (hour >= 16 ? 1 : 0);
    if (n < 1) return 0;
    if (n > 8) return day <= first + 8 ? 8 : 0; // הנר השמיני דולק עד סוף החג
    return n;
  }
  // לפני החג: החנוכייה מוצגת כבויה. אחרי החג: היא כבר לא מוצגת
  function hanukkahOver() {
    var first = HANUKKAH_FIRST_EVENING[year];
    return !first || day > first + 8;
  }
  var isBirthday = BIRTHDAYS.all.concat(BIRTHDAYS[year] || []).indexOf(day) !== -1;

  var css = [
    // בדצמבר השלג מחליף את הגשם שברקע. בינואר הגשם חוזר מעצמו
    ".rain{display:none !important}",
    ".wts-dec-snow{position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden}",
    ".wts-dec-flake{position:absolute;top:-10px;border-radius:50%;background:#9fb0c4;opacity:.35;animation:wtsDecFall linear infinite}",
    "body.learning-mode .wts-dec-flake{background:#e8eef6;opacity:.28}",
    "@keyframes wtsDecFall{to{transform:translate(var(--drift),105vh)}}",
    ".wts-dec-lights{position:absolute;top:0;left:0;right:0;height:26px;pointer-events:none;z-index:3}",
    ".wts-dec-lights svg{width:100%;height:100%;display:block}",
    ".wts-dec-lights .wire{stroke:#8b6b4a;stroke-width:1;fill:none;opacity:.45}",
    ".wts-dec-lights .bulb{opacity:.55;animation:wtsDecTwinkle 5s ease-in-out infinite}",
    "@keyframes wtsDecTwinkle{0%,100%{opacity:.35}50%{opacity:.8}}",
    ".wts-dec-corner{position:absolute;top:18px;right:76px;z-index:3;display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:none;opacity:.8}",
    ".wts-dec-corner.left{right:auto;left:76px}",
    "@media (max-width:700px){.wts-dec-corner.left{left:48px;right:auto;flex-direction:column;align-items:flex-end;gap:2px}.wts-dec-corner.left .wts-dec-notes{align-items:flex-end}}",
    ".wts-dec-corner .row{display:flex;align-items:flex-end;gap:10px}",
    ".wts-dec-corner svg{display:block}",
    ".wts-dec-corner .flame{animation:wtsDecFlicker 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}",
    "@keyframes wtsDecFlicker{0%,100%{transform:scale(1,1)}50%{transform:scale(.9,1.12)}}",
    ".wts-dec-clock{font-family:'JetBrains Mono',monospace;direction:ltr;unicode-bidi:isolate;display:inline-block}",
    ".wts-dec-note{font-size:11px;color:var(--text-dim);letter-spacing:.3px;white-space:nowrap}",
    ".wts-dec-notes{display:flex;flex-direction:column;align-items:center;gap:2px}",
    ".wts-dec-spacer{display:none}",
    // סימן קטן במקום הספירה ל־א׳ בטבת: מופיע לאט וזוהר בעדינות, בלי להסביר
    ".wts-dec-mark{display:inline-flex;align-items:center;gap:6px;color:#d9b44a;font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:2px;direction:ltr;opacity:0;animation:wtsDecMarkIn 2.5s ease-out forwards,wtsDecMarkGlow 4s ease-in-out 2.5s infinite}",
    ".wts-dec-mark .star{display:inline-block;animation:wtsDecStar 6s linear infinite}",
    "@keyframes wtsDecMarkIn{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}",
    "@keyframes wtsDecMarkGlow{0%,100%{text-shadow:0 0 0 rgba(217,180,74,0)}50%{text-shadow:0 0 8px rgba(217,180,74,.65)}}",
    "@keyframes wtsDecStar{to{transform:rotate(360deg)}}",
    // בטלפון: הכול נכנס לפס דק אחד מעל הכותרת, והעמוד יורד קצת כדי לפנות לו מקום
    "@media (max-width:700px){" +
      ".wts-dec-spacer{display:block;height:50px}" +
      ".wts-dec-corner{top:12px;right:48px;flex-direction:column;align-items:flex-start;gap:2px}" +
      ".wts-dec-corner svg{height:22px;width:auto}" +
      ".wts-dec-notes{align-items:flex-start}" +
      ".wts-dec-note{font-size:10px}" +
    "}",
    "@media (max-width:380px){.wts-dec-note{font-size:9px;letter-spacing:0}}",
    "@media (prefers-reduced-motion:reduce){.wts-dec-snow{display:none}.wts-dec-lights .bulb,.wts-dec-corner .flame{animation:none}}"
  ].join("\n");

  var BULB_COLORS = ["#c9a227", "#7a8a3a", "#8b5e3c", "#e2c46a"];
  var GOLD = "#d9b44a";

  function build() {
    if (document.getElementById("wtsDecember")) return;
    var style = document.createElement("style");
    style.id = "wtsDecember";
    style.textContent = css;
    document.head.appendChild(style);

    var spacer = document.createElement("div");
    spacer.className = "wts-dec-spacer";
    spacer.setAttribute("aria-hidden", "true");
    document.body.insertBefore(spacer, document.body.firstChild);

    // שלג עדין: מעט פתיתים, איטיים ושקופים
    var snow = document.createElement("div");
    snow.className = "wts-dec-snow";
    snow.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 26; i++) {
      var f = document.createElement("span");
      f.className = "wts-dec-flake";
      var size = 2 + Math.random() * 3;
      f.style.width = f.style.height = size + "px";
      f.style.left = Math.random() * 100 + "vw";
      f.style.setProperty("--drift", (Math.random() * 60 - 30) + "px");
      f.style.animationDuration = (14 + Math.random() * 14) + "s";
      f.style.animationDelay = (-Math.random() * 28) + "s";
      snow.appendChild(f);
    }
    document.body.appendChild(snow);

    // שרשרת אורות חמים בראש העמוד (ביום ההולדת כולם בצבע זהב)
    var lights = document.createElement("div");
    lights.className = "wts-dec-lights";
    lights.setAttribute("aria-hidden", "true");
    var N = 24, s = '<svg viewBox="0 0 1000 26" preserveAspectRatio="none">';
    s += '<path class="wire" d="M0 4 ';
    for (var k = 0; k < N; k++) {
      var x0 = k * 1000 / N, x1 = (k + 1) * 1000 / N;
      s += "Q" + ((x0 + x1) / 2) + " 18 " + x1 + " 4 ";
    }
    s += '"/>';
    for (var b = 0; b < N; b++) {
      var cx = (b + 0.5) * 1000 / N;
      var color = isBirthday ? GOLD : BULB_COLORS[b % BULB_COLORS.length];
      s += '<ellipse class="bulb" cx="' + cx + '" cy="12.5" rx="3.2" ry="4" fill="' + color + '" style="animation-delay:' + (-(b * 0.7) % 5) + 's"/>';
    }
    s += "</svg>";
    lights.innerHTML = s;
    document.body.appendChild(lights);

    // פינה ימנית: עץ אשוח, ומתחתיו שורה קטנה. החנוכייה בפינה השמאלית
    var corner = document.createElement("div");
    corner.className = "wts-dec-corner";
    corner.setAttribute("aria-hidden", "true");
    var row = '<div class="row">';

    var candles = candlesTonight();
    var h = "";
    if (!hanukkahOver()) {
      h = '<svg width="56" height="33" viewBox="0 0 74 44">';
      h += '<path d="M8 30 Q37 44 66 30" stroke="#8b6b4a" stroke-width="1.6" fill="none"/>';
      h += '<line x1="37" y1="30" x2="37" y2="42" stroke="#8b6b4a" stroke-width="1.6"/>';
      h += '<line x1="28" y1="42" x2="46" y2="42" stroke="#8b6b4a" stroke-width="1.6"/>';
      // שמונה נרות ושמש באמצע, גבוה יותר. כמו בחנוכייה אמיתית, הנרות שדולקים הם הימניים
      var xs = [66, 59, 52, 45, 29, 22, 15, 8];
      for (var c = 0; c < 8; c++) {
        h += '<line x1="' + xs[c] + '" y1="18" x2="' + xs[c] + '" y2="30" stroke="#c9b48a" stroke-width="2.6"/>';
        if (c < candles) {
          h += '<ellipse class="flame" cx="' + xs[c] + '" cy="14" rx="2" ry="3.6" fill="#d9a03a" style="animation-delay:' + (-c * 0.3) + 's"/>';
        }
      }
      h += '<line x1="37" y1="10" x2="37" y2="30" stroke="#c9b48a" stroke-width="2.6"/>';
      if (candles > 0) h += '<ellipse class="flame" cx="37" cy="6" rx="2" ry="3.6" fill="#d9a03a"/>';
      h += "</svg>";
    }
    var tevet = TEVET1_EVENING[year];
    var tevetStart = tevet ? new Date(year, 11, tevet[0], tevet[1], tevet[2]).getTime() : 0;
    var tevetEnd = tevetStart ? tevetStart + 24 * 3600 * 1000 : 0;
    var showTevet = tevetStart && Date.now() < tevetEnd;
    if (h || showTevet) {
      var left = document.createElement("div");
      left.className = "wts-dec-corner left";
      left.setAttribute("aria-hidden", "true");
      left.innerHTML = (h ? '<div class="row">' + h + "</div>" : "") +
        (showTevet ? '<div class="wts-dec-notes"><div class="wts-dec-note" id="wtsDecTevet"></div></div>' : "");
      document.body.appendChild(left);
    }

    var t = '<svg width="26" height="35" viewBox="0 0 34 46">';
    t += '<polygon points="17,4 30,20 4,20" fill="#6f7f3a"/>';
    t += '<polygon points="17,12 32,30 2,30" fill="#66763a"/>';
    t += '<polygon points="17,20 34,40 0,40" fill="#5d6c35"/>';
    t += '<rect x="14.5" y="40" width="5" height="5" fill="#8b5e3c"/>';
    t += '<polygon points="17,0 18.4,3 17,5 15.6,3" fill="' + GOLD + '"/>';
    var dots = [[13, 17], [21, 22], [10, 27], [24, 33], [15, 36], [8, 37]];
    dots.forEach(function (d, j) {
      t += '<circle class="bulb" cx="' + d[0] + '" cy="' + d[1] + '" r="1.3" fill="' + BULB_COLORS[j % 4] + '"/>';
    });
    t += "</svg>";
    row += t + "</div>";

    var html = row + '<div class="wts-dec-notes">';
    html += '<div class="wts-dec-note" id="wtsDecCount"></div></div>';
    corner.innerHTML = html;
    document.body.appendChild(corner);

    // ספירה לאחור לשנה החדשה, עם שניות, לפי השעון של המבקר
    var target = new Date(year + 1, 0, 1, 0, 0, 0).getTime();
    var countEl = document.getElementById("wtsDecCount");
    var pad = function (v) { return (v < 10 ? "0" : "") + v; };
    function countdown(toMs, label) {
      var left = Math.floor((toMs - Date.now()) / 1000);
      var d = Math.floor(left / 86400), hh = Math.floor(left % 86400 / 3600),
          mm = Math.floor(left % 3600 / 60), ss = left % 60;
      var clock = '<span class="wts-dec-clock">' + pad(hh) + ":" + pad(mm) + ":" + pad(ss) + "</span>";
      var days = d === 0 ? "" : (d === 1 ? "יום אחד ו־" : d + " ימים ו־");
      return "עוד " + days + clock + " ל־" + label;
    }
    var tevetEl = document.getElementById("wtsDecTevet");
    function tick() {
      var now = Date.now();
      countEl.innerHTML = target - now <= 0 ? (year + 1) + " ✨" : countdown(target, year + 1);
      if (tevetEl) {
        if (now >= tevetEnd) tevetEl.textContent = "";
        else if (now >= tevetStart) {
          if (!tevetEl.getAttribute("data-mark")) {
            tevetEl.setAttribute("data-mark", "1");
            tevetEl.innerHTML = '<span class="wts-dec-mark"><span class="star">✦</span>50<span class="star">✦</span></span>';
          }
        }
        else tevetEl.innerHTML = countdown(tevetStart, "א׳ בטבת");
      }
      setTimeout(tick, 1000 - (Date.now() % 1000));
    }
    tick();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
