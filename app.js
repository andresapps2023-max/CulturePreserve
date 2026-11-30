/* =========================================================================
   CULTURE PRESERVE — APP
   -------------------------------------------------------------------------
   Reads window.SITE (from content.js) and builds every page.
   You normally DON'T need to edit this file. Change words in content.js
   and looks in css/style.css.

   Pages are chosen by the part of the URL after "#":
     #/                    home (lead story, latest, playlist, artists)
     #/section/video       all stories of one type (video/interview/article)
     #/section/playlist    the playlist page
     #/artist/mothwire     everything about one artist
     #/story/low-orbit     one story (id from content.js)
   This "hash routing" means the whole site is one index.html, which works
   on GitHub Pages with no setup.
   ========================================================================= */

(function () {
  "use strict";

  const SITE = window.SITE;
  const view = document.getElementById("view");

  /* ---------- Helpers -------------------------------------------------- */

  // Escape text so characters like < or & show up literally.
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // "MOTHWIRE" -> "mothwire", "Glass Pigeon" -> "glass-pigeon"
  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  // "2026-10-20" -> "October 20, 2026" (parsed as a local date, no timezone shift)
  function niceDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-US", {
      month: "long", day: "numeric", year: "numeric"
    });
  }

  // 75 -> "1:15"
  function clock(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  }

  // Stories sorted newest first.
  const stories = SITE.stories.slice().sort((a, b) => b.date.localeCompare(a.date));

  function typeLabel(type) {
    return (SITE.typeLabels && SITE.typeLabels[type]) || type;
  }

  /* ---------- Reusable pieces ------------------------------------------ */

  // "INTERVIEW · MOTHWIRE" label; the artist part links to the artist page.
  function kicker(s) {
    return `<p class="kicker">${esc(typeLabel(s.type))} · <a href="#/artist/${slug(s.artist)}">${esc(s.artist)}</a></p>`;
  }

  function badge(s) {
    if (s.type === "video") return `<span class="badge">▶ Watch</span>`;
    if (s.type === "interview") return `<span class="badge">▶ Interview</span>`;
    return "";
  }

  function card(s) {
    return `
      <article class="card">
        <a href="#/story/${esc(s.id)}" class="media-wrap">
          <img src="${esc(s.image)}" alt="" loading="lazy">${badge(s)}
        </a>
        ${kicker(s)}
        <h3><a href="#/story/${esc(s.id)}">${esc(s.title)}</a></h3>
        <p class="dek">${esc(s.dek || "")}</p>
        <time class="date" datetime="${esc(s.date)}">${niceDate(s.date)}</time>
      </article>`;
  }

  function grid(list) {
    if (!list.length) return `<p class="empty">Nothing here yet.</p>`;
    return `<div class="grid">${list.map(card).join("")}</div>`;
  }

  function sectionHead(title, linkHref, linkText) {
    const link = linkHref ? `<a href="${linkHref}" class="label">${esc(linkText)} →</a>` : "";
    return `<div class="section-head"><h2>${esc(title)}</h2>${link}</div>`;
  }

  function playlistBlock() {
    const pl = SITE.playlist;
    const items = pl.tracks.map((t, i) => `
      <li data-track="${i}">
        <button type="button" aria-label="Play ${esc(t.title)} by ${esc(t.artist)}">
          <span class="n">${String(i + 1).padStart(2, "0")}</span>
          <span><span class="tt">${esc(t.title)}</span><span class="tn">${esc(t.note || "")}</span></span>
          <span class="ta">${esc(t.artist)}</span>
        </button>
      </li>`).join("");
    return `<p class="playlist-intro">${esc(pl.intro || "")}</p><ol class="tracks">${items}</ol>`;
  }

  // Turns the "body" list from content.js into HTML.
  function renderBody(lines) {
    let html = "", inList = false;
    (lines || []).forEach(line => {
      const isItem = line.startsWith("- ");
      if (inList && !isItem) { html += "</ul>"; inList = false; }
      if (line.startsWith("## ")) html += `<h3>${line.slice(3)}</h3>`;
      else if (line.startsWith("> ")) html += `<blockquote><p>“${line.slice(2)}”</p></blockquote>`;
      else if (isItem) {
        if (!inList) { html += "<ul>"; inList = true; }
        html += `<li>${line.slice(2)}</li>`;
      } else html += `<p>${line}</p>`;
    });
    if (inList) html += "</ul>";
    return html;
  }

  /* ---------- Pages ---------------------------------------------------- */

  function homePage() {
    const [lead, ...rest] = stories;
    const artists = [...new Set(stories.map(s => s.artist))].sort();

    return `
      <section class="lead">
        <a href="#/story/${esc(lead.id)}" class="lead-media media-wrap">
          <img src="${esc(lead.image)}" alt="">${badge(lead)}
        </a>
        <div>
          ${kicker(lead)}
          <h2><a href="#/story/${esc(lead.id)}">${esc(lead.title)}</a></h2>
          <p class="dek">${esc(lead.dek || "")}</p>
          <time class="date" datetime="${esc(lead.date)}">${niceDate(lead.date)}</time>
        </div>
      </section>

      ${sectionHead("Latest")}
      ${grid(rest)}

      ${sectionHead(SITE.playlist.title, "#/section/playlist", "Playlist")}
      ${playlistBlock()}

      ${sectionHead("Artists")}
      <ul class="artists">
        ${artists.map(a => {
          const n = stories.filter(s => s.artist === a).length;
          return `<li><a href="#/artist/${slug(a)}">${esc(a)} <span class="count">${n}</span></a></li>`;
        }).join("")}
      </ul>`;
  }

  function sectionPage(type) {
    if (type === "playlist") {
      return `<h1 class="page-title">${esc(SITE.playlist.title)}</h1>
              <div style="margin-top:32px">${playlistBlock()}</div>`;
    }
    const sec = SITE.sections.find(s => s.id === type);
    const title = sec ? sec.label : typeLabel(type);
    return `<h1 class="page-title">${esc(title)}</h1>
            ${sectionHead("All " + title.toLowerCase())}
            ${grid(stories.filter(s => s.type === type))}`;
  }

  function artistPage(artistSlug) {
    const list = stories.filter(s => slug(s.artist) === artistSlug);
    if (!list.length) return notFound();
    const name = list[0].artist;
    const songs = SITE.playlist.tracks
      .map((t, i) => ({ t, i }))
      .filter(x => slug(x.t.artist) === artistSlug);
    const songBtns = songs.map(x =>
      `<li data-track="${x.i}"><button type="button"><span class="n">♪</span><span><span class="tt">${esc(x.t.title)}</span><span class="tn">${esc(x.t.note || "")}</span></span><span class="ta">Play</span></button></li>`
    ).join("");

    return `
      <p class="label">Artist</p>
      <h1 class="page-title">${esc(name)}</h1>
      ${songs.length ? sectionHead("Listen") + `<ol class="tracks">${songBtns}</ol>` : ""}
      ${sectionHead("Everything on " + name)}
      ${grid(list)}`;
  }

  function storyPage(id) {
    const s = stories.find(x => x.id === id);
    if (!s) return notFound();

    let media = "";
    if (s.video) {
      media = `<div class="story-media"><video controls playsinline preload="metadata" poster="${esc(s.image)}" src="${esc(s.video)}"></video></div>`;
    } else if (s.image) {
      media = `<div class="story-media"><img src="${esc(s.image)}" alt=""></div>`;
    }
    const caption = s.location ? `<p class="caption">${esc(s.location)}</p>` : `<div style="height:36px"></div>`;

    let content = "";
    if (s.transcript) {
      content = `
        <div class="transcript">
          <p class="label">Transcript · click a line to jump there</p>
          <ol>${s.transcript.map(l => `
            <li data-t="${l.t}" class="${l.who === "Q" ? "q" : ""}">
              <button type="button">
                <span class="t">${clock(l.t)}</span>
                <span class="who">${esc(l.who)}</span>
                <span class="said">${esc(l.said)}</span>
              </button>
            </li>`).join("")}
          </ol>
        </div>`;
    }
    if (s.body) content += `<div class="prose">${renderBody(s.body)}</div>`;
    if (s.credits) content += `<p class="credits">${esc(s.credits)}</p>`;

    const more = stories.filter(x => x.artist === s.artist && x.id !== s.id).slice(0, 3);

    return `
      <header class="story-head">
        ${kicker(s)}
        <h1>${esc(s.title)}</h1>
        ${s.dek ? `<p class="dek">${esc(s.dek)}</p>` : ""}
        <time class="date" datetime="${esc(s.date)}">${niceDate(s.date)}</time>
      </header>
      ${media}
      ${caption}
      ${content}
      ${more.length ? sectionHead("More from " + s.artist, "#/artist/" + slug(s.artist), "All") + grid(more) : ""}`;
  }

  function notFound() {
    return `<h1 class="page-title">Not found</h1><p><a href="#/">← Back to the front page</a></p>`;
  }

  /* ---------- Router: picks the page from the URL ----------------------- */

  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    let html, title = SITE.name, current = "";

    if (parts[0] === "story") {
      html = storyPage(parts[1]);
      const s = stories.find(x => x.id === parts[1]);
      if (s) { title = s.title + " — " + SITE.name; current = s.type; }
    } else if (parts[0] === "section") {
      html = sectionPage(parts[1]); current = parts[1];
    } else if (parts[0] === "artist") {
      html = artistPage(parts[1]);
    } else {
      html = homePage();
    }

    view.innerHTML = html;
    document.title = title;
    window.scrollTo(0, 0);

    document.querySelectorAll("#sections a").forEach(a => {
      a.toggleAttribute("aria-current", a.dataset.id === current);
      if (a.dataset.id === current) a.setAttribute("aria-current", "page");
    });

    wireTranscript();
    markPlaying();
  }

  /* ---------- Interview transcript: click a line to seek ---------------- */

  function wireTranscript() {
    const video = view.querySelector(".story-media video");
    const lines = [...view.querySelectorAll(".transcript li")];
    if (!video || !lines.length) return;

    lines.forEach(li => li.querySelector("button").addEventListener("click", () => {
      video.currentTime = Number(li.dataset.t);
      video.play();
      video.scrollIntoView({ behavior: "smooth", block: "center" });
    }));

    // Highlight the line currently being spoken.
    video.addEventListener("timeupdate", () => {
      let active = null;
      lines.forEach(li => { if (Number(li.dataset.t) <= video.currentTime) active = li; });
      lines.forEach(li => li.classList.toggle("active", li === active));
    });

    // Pause the music if a video starts.
    video.addEventListener("play", () => audio.pause());
  }

  /* ---------- Playlist player (keeps playing between pages) ------------- */

  const audio = new Audio();
  audio.preload = "none";
  let current = -1;

  const el = id => document.getElementById(id);
  const player = el("player");

  function playTrack(i) {
    const tracks = SITE.playlist.tracks;
    if (!tracks.length) return;
    current = (i + tracks.length) % tracks.length;
    const t = tracks[current];
    audio.src = t.src;
    audio.play();
    el("player-title").textContent = t.title;
    el("player-artist").textContent = t.artist;
    player.hidden = false;
    document.body.classList.add("has-player");
    markPlaying();
  }

  function markPlaying() {
    view.querySelectorAll(".tracks li").forEach(li => {
      li.classList.toggle("playing", Number(li.dataset.track) === current && !audio.paused);
    });
  }

  // Any song button anywhere on the page.
  view.addEventListener("click", e => {
    const li = e.target.closest(".tracks li");
    if (!li) return;
    const i = Number(li.dataset.track);
    if (i === current && !audio.paused) audio.pause();
    else if (i === current) audio.play();
    else playTrack(i);
  });

  el("player-toggle").addEventListener("click", () => audio.paused ? audio.play() : audio.pause());
  el("player-next").addEventListener("click", () => playTrack(current + 1));
  el("player-line").addEventListener("click", e => {
    if (!audio.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  });

  audio.addEventListener("timeupdate", () => {
    el("player-time").textContent = clock(audio.currentTime);
    el("player-fill").style.width = audio.duration ? (audio.currentTime / audio.duration * 100) + "%" : "0";
  });
  audio.addEventListener("play",  () => { el("player-toggle").textContent = "Pause"; markPlaying(); });
  audio.addEventListener("pause", () => { el("player-toggle").textContent = "Play";  markPlaying(); });
  audio.addEventListener("ended", () => playTrack(current + 1));

  /* ---------- Fill in the fixed parts (header + footer) ------------------ */

  function fillChrome() {
    el("site-name").textContent = SITE.name;
    el("tagline").textContent = SITE.tagline;
    el("issue").textContent = SITE.issue || "";
    el("dateline").textContent = new Date().toLocaleDateString("en-US", {
      weekday: "long", month: "long", day: "numeric", year: "numeric"
    });

    el("sections").innerHTML = SITE.sections
      .map(s => `<a href="#/section/${esc(s.id)}" data-id="${esc(s.id)}">${esc(s.label)}</a>`)
      .join("");

    el("footer-name").textContent = SITE.name;
    el("about").textContent = SITE.about;
    el("email").textContent = SITE.email;
    el("email").href = "mailto:" + SITE.email;
    el("links").innerHTML = (SITE.links || [])
      .map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`)
      .join(" · ");
    el("copyright").textContent = SITE.copyright;
  }

  fillChrome();
  window.addEventListener("hashchange", route);
  route();
})();
