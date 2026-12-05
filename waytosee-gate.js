// חסימה כוללת של האתר: רק פרק הסטטיסטיקה פתוח.
// כל עמוד אחר (גם בכניסה מקישור ישיר) מעביר מיד לעמוד תחומי הדעת.
// פתוחים תמיד: עמוד הבית, עמוד תחומי הדעת, המרחב, וכל העמודים בתיקיית statistika.
// כדי לבטל את החסימה: לשנות את WTS_GATE_ON ל-false.
(function () {
  var WTS_GATE_ON = false;
  if (!WTS_GATE_ON) return;
  var script = document.currentScript;
  if (!script) return;
  var root = new URL(".", script.src);
  if (location.pathname.indexOf(root.pathname) !== 0) return;
  var rel = decodeURIComponent(location.pathname.slice(root.pathname.length)).toLowerCase();
  var open = ["", "index", "index.html", "professions", "professions.html", "merchav", "merchav.html"];
  if (open.indexOf(rel) !== -1 || rel.indexOf("statistika/") === 0) return;
  document.documentElement.style.visibility = "hidden";
  location.replace(new URL("professions.html", root).href);
})();
