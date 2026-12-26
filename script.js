const YOUTUBE_CHANNEL_ID = "UCZwasI73iaDkpdTcsWhVphQ";
const tabs = [...document.querySelectorAll(".tab")];
const panels = [...document.querySelectorAll(".panel")];

function switchTab(name) {
  tabs.forEach(tab => {
    const selected = tab.dataset.tab === name;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  panels.forEach(panel => {
    const selected = panel.id === `panel-${name}`;
    panel.hidden = !selected;
    panel.classList.toggle("active", selected);
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => switchTab(tab.dataset.tab));
  tab.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus();
    switchTab(tabs[next].dataset.tab);
  });
});
document.getElementById("year").textContent = new Date().getFullYear();

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("de-DE",{day:"2-digit",month:"long",year:"numeric"}).format(date);
}
function renderVideos(items) {
  const grid = document.getElementById("video-grid");
  if (!items.length) {
    grid.innerHTML = '<p class="status">Noch keine öffentlichen Videos gefunden.</p>';
    return;
  }
  grid.innerHTML = items.map(video => {
    const videoId = video.guid?.split(":").pop() || video.link?.split("v=").pop();
    const thumbnail = video.thumbnail || (videoId ? `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg` : "");
    const title = escapeHTML(video.title || "YouTube-Video");
    const link = escapeHTML(video.link || `https://www.youtube.com/watch?v=${videoId}`);
    return `<a class="video-card" href="${link}" target="_blank" rel="noopener noreferrer">
      <div class="thumbnail-wrap"><img class="thumbnail" src="${thumbnail}" alt="Thumbnail: ${title}" loading="lazy"></div>
      <h2 class="video-title">${title}</h2><p class="video-date">${escapeHTML(formatDate(video.pubDate))}</p>
    </a>`;
  }).join("");
}
async function loadVideos() {
  const grid = document.getElementById("video-grid");
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(YOUTUBE_CHANNEL_ID)}`;
  const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`;
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("Feed konnte nicht geladen werden.");
    const data = await response.json();
    if (data.status !== "ok") throw new Error(data.message || "YouTube-Feed nicht verfügbar.");
    renderVideos((data.items || []).slice(0,12));
  } catch (error) {
    grid.innerHTML = '<p class="status">Die Videos konnten gerade nicht geladen werden. Besuche den Kanal direkt auf YouTube.</p>';
    console.error(error);
  }
}
loadVideos();
