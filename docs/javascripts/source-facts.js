// Stars and forks for both header repositories, cached for the session.
// The theme's own fetch is not used: it waits for a GitHub cookie consent
// the consent dialog does not offer.
(function () {
  var byRepo = {};
  document.querySelectorAll(".nx-source").forEach(function (link) {
    var repo = link.href.replace(/^https:\/\/github\.com\//, "").replace(/\/$/, "");
    (byRepo[repo] = byRepo[repo] || []).push(link);
  });
  function round(n) { return n > 999 ? (n / 1000).toFixed(n > 99999 ? 0 : 1) + "k" : String(n); }
  function show(links, facts) {
    links.forEach(function (link) {
      var list = link.querySelector(".md-source__facts");
      if (!list || list.querySelector(".md-source__fact--stars")) return;
      [["stars", facts.stars], ["forks", facts.forks]].forEach(function (f) {
        var li = document.createElement("li");
        li.className = "md-source__fact md-source__fact--" + f[0];
        li.textContent = round(f[1]);
        list.appendChild(li);
      });
    });
  }
  Object.keys(byRepo).forEach(function (repo) {
    var links = byRepo[repo];
    var key = "nx-source:" + repo;
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(key)); } catch (e) {}
    if (cached) { show(links, cached); return; }
    fetch("https://api.github.com/repos/" + repo)
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (d) {
        var facts = { stars: d.stargazers_count, forks: d.forks_count };
        try { sessionStorage.setItem(key, JSON.stringify(facts)); } catch (e) {}
        show(links, facts);
      })
      .catch(function () {});
  });
})();
