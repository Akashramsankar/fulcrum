/* Workshop games: the six games, their icon tiles and today's status, used to
   dress every link from one game to another: the Today page's "More from the
   workshop" row, the More games sheet and the win screen's links. A link is
   matched by its address, so the markup only needs the plain link. Progress is
   read from the other games' saved stats (they share this origin), the same way
   the Ash Solves landing page does. Keep this file identical in every repo,
   like css/workshop.css. */
(function () {
  "use strict";
  var DAY = 86400000;
  var pad = function (n) { return String(n).padStart(2, "0"); };
  var ymd = function (d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  var read = function (k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  // Same day maths as each game, so "#N" and "solved today" match what the game shows.
  var dayFrom = function (y, m, d) { return Math.floor((new Date() - new Date(y, m, d)) / DAY); };
  var dayUTC = function (y, m, d) {
    var n = new Date();
    return Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(y, m, d)) / DAY);
  };
  // Typeset, Currents, Cascade, Fulcrum and Pathword share one stats shape: {lastWonDay}.
  var fromStats = function (key, day) {
    var s = read(key) || {};
    return { num: day + 1, solved: s.lastWonDay === day };
  };

  // mark: the icon motif, the same drawing as the game's favicon and app icon (52x52 tile).
  var GAMES = {
    typeset: { name: "Typeset", color: "#FFC83D",
      state: function () { return fromStats("typeset_stats", dayFrom(2026, 8, 14)); },
      mark: '<rect x="6.9" y="6.9" width="11" height="11" rx="2.2" fill="#FFFDF8" stroke="#17140F" stroke-width="2.4"/><rect x="20.5" y="6.9" width="11" height="11" rx="2.2" fill="#FFFDF8" stroke="#17140F" stroke-width="2.4"/><rect x="34.1" y="6.9" width="11" height="11" rx="2.2" fill="#17140F" stroke="#17140F" stroke-width="2.4"/><rect x="6.9" y="20.5" width="11" height="11" rx="2.2" fill="#FFFDF8" stroke="#17140F" stroke-width="2.4"/><rect x="20.5" y="20.5" width="11" height="11" rx="2.2" fill="#FFFDF8" stroke="#17140F" stroke-width="2.4"/><rect x="34.1" y="20.5" width="11" height="11" rx="2.2" fill="#FFFDF8" stroke="#17140F" stroke-width="2.4"/><rect x="6.9" y="34.1" width="11" height="11" rx="2.2" fill="#17140F" stroke="#17140F" stroke-width="2.4"/><rect x="20.5" y="34.1" width="11" height="11" rx="2.2" fill="#FFFDF8" stroke="#17140F" stroke-width="2.4"/><rect x="34.1" y="34.1" width="11" height="11" rx="2.2" fill="#FFFDF8" stroke="#17140F" stroke-width="2.4"/>' },
    pathword: { name: "Pathword", color: "#A78BFA",
      state: function () { return fromStats("pathword_stats_v1", dayFrom(2026, 10, 11)); },
      mark: '<path d="M21 17V31H36V43" fill="none" stroke="#17140F" stroke-width="2.2" stroke-dasharray="2.4 3" stroke-linecap="round"/><path d="M6 26H14.5M27.5 26H46M6 38H29.5M42.5 38H46" stroke="#17140F" stroke-width="4.6" stroke-linecap="round"/><circle cx="21" cy="11" r="6.6" fill="#FFFDF8" stroke="#17140F" stroke-width="2.8"/>' },
    cascade: { name: "Cascade", color: "#2EC4B6",
      state: function () { return fromStats("cascade_stats", dayFrom(2026, 9, 27)); },
      mark: '<rect x="8" y="7" width="13" height="13" rx="2.6" fill="#FFFDF8" stroke="#17140F" stroke-width="2.6"/><rect x="27" y="15" width="13" height="13" rx="2.6" fill="#FFFDF8" stroke="#17140F" stroke-width="2.6"/><circle cx="26" cy="33" r="3.4" fill="none" stroke="#17140F" stroke-width="2.6"/><path d="M16.5 36h19l3.2 10.5H13.3z" fill="#17140F" stroke="#17140F" stroke-width="2" stroke-linejoin="round"/>' },
    fulcrum: { name: "Fulcrum", color: "#B8E04A",
      state: function () { return fromStats("fulcrum_stats", dayUTC(2026, 10, 24)); },
      mark: '<g transform="rotate(-14 26 26)"><rect x="5" y="25" width="42" height="4.8" rx="2.4" fill="#17140F"/><rect x="8.5" y="12.5" width="12.5" height="12.5" rx="2.6" fill="#FFFDF8" stroke="#17140F" stroke-width="2.6"/><rect x="32" y="17" width="8" height="8" rx="2" fill="#17140F"/></g><path d="M26 30.5L35 46H17z" fill="#FFFDF8" stroke="#17140F" stroke-width="2.8" stroke-linejoin="round"/>' },
    currents: { name: "Currents", color: "#6E9BFF",
      state: function () { return fromStats("currents_stats", dayFrom(2026, 5, 14)); },
      mark: '<path d="M14 14H38V38H14" fill="none" stroke="#17140F" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M14 14H38V38H14" fill="none" stroke="#FFC83D" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><rect x="7.5" y="7.5" width="13" height="13" rx="3" fill="#FFFDF8" stroke="#17140F" stroke-width="2.6"/><rect x="31.5" y="7.5" width="13" height="13" rx="3" fill="#FFFDF8" stroke="#17140F" stroke-width="2.6"/><rect x="31.5" y="31.5" width="13" height="13" rx="3" fill="#FFFDF8" stroke="#17140F" stroke-width="2.6"/><rect x="7.5" y="31.5" width="13" height="13" rx="3" fill="#FFFDF8" stroke="#17140F" stroke-width="2.6"/>' },
    tumbler: { name: "Tumbler", color: "#FF7AB6",
      state: function () {
        var t = read("tumblerGame_" + ymd(new Date()));
        return { num: dayFrom(2025, 10, 26) + 1, solved: !!(t && (t.cashWon > 0 || t.won)) };
      },
      mark: '<path d="M16.5 24V17.5a9.5 9.5 0 0 1 19 0V24" fill="none" stroke="#17140F" stroke-width="4.4" stroke-linecap="round"/><rect x="9" y="22.5" width="34" height="24" rx="4.5" fill="#FFFDF8" stroke="#17140F" stroke-width="3"/><circle cx="26" cy="32" r="3.6" fill="#17140F"/><path d="M24.4 33.5h3.2l.9 7.3h-5z" fill="#17140F"/>' }
  };

  var find = function (href) {
    var m = /akashramsankar\.github\.io\/([^/?#]+)/i.exec(href || "");
    return m ? GAMES[m[1].toLowerCase()] : null;
  };
  var state = function (g) { try { return g.state(); } catch (e) { return { num: 0, solved: false }; } };
  var tile = function (g, cls) {
    return '<span class="wk-tile ' + cls + '" aria-hidden="true"><svg viewBox="0 0 52 52">' + g.mark + "</svg></span>";
  };
  var badge = function (s) {
    return s.solved ? '<span class="wk-st done" aria-hidden="true">✓</span>'
         : s.num > 0 ? '<span class="wk-st" aria-hidden="true">#' + s.num + "</span>" : "";
  };
  var label = function (g, s) { return g.name + (s.solved ? ", solved today" : s.num > 0 ? ", puzzle " + s.num : ""); };

  function dress() {
    // Today page: one small card per game, in the space the letter marks had.
    document.querySelectorAll("a.more-game").forEach(function (a) {
      var g = find(a.href); if (!g) return;
      var s = state(g);
      a.classList.add("wk-card");
      a.style.setProperty("--m", g.color);
      a.innerHTML = tile(g, "more-mark") + '<span class="wk-name">' + g.name + "</span>" + badge(s);
      a.setAttribute("aria-label", label(g, s));
    });
    // More games sheet: the icon tile in place of the line icon, status by the title.
    document.querySelectorAll("a.game-card").forEach(function (a) {
      var g = find(a.href); if (!g) return;
      var s = state(g);
      a.style.setProperty("--m", g.color);
      var mark = a.querySelector(".game-card-mark");
      if (mark && !mark.classList.contains("wk-tile")) mark.outerHTML = tile(g, "game-card-mark");
      var title = a.querySelector(".game-card-title");
      if (title) {
        var old = title.querySelector(".wk-st"); if (old) old.remove();
        title.insertAdjacentHTML("beforeend", badge(s));
      }
    });
    // Win screen: a pill with the icon, the name and the status.
    document.querySelectorAll("a.win-game-link").forEach(function (a) {
      var g = find(a.href); if (!g) return;
      var s = state(g);
      a.classList.add("wk-link");
      a.style.setProperty("--m", g.color);
      a.innerHTML = tile(g, "wk-mini") + '<span class="wk-name">' + g.name + "</span>" + badge(s);
      a.setAttribute("aria-label", label(g, s));
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", dress); else dress();
  // Back from another game's tab: show what was solved there.
  document.addEventListener("visibilitychange", function () { if (!document.hidden) dress(); });
  window.addEventListener("pageshow", dress);
  window.WorkshopGames = { refresh: dress };
})();
