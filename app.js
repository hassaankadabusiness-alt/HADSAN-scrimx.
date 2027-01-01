const CONTACTS = {
  owner1: "https://wa.me/918492986304?text=Hi%2C%20I%20want%20to%20join%20a%20HADSAN%20SCRIMX%20scrim.",
  owner2: "https://wa.me/916006802972?text=Hi%2C%20I%20want%20to%20join%20a%20HADSAN%20SCRIMX%20scrim.",
  email: "mailto:hassaankada@gmail.com?subject=HADSAN%20SCRIMX%20scrim%20enquiry"
};
const initialScrims = [
 {name:"NIGHT OWLS — DAILY SCRIMS",host:"NOVA ESPORTS",mode:"TPP",map:"Erangel",slots:"16 teams",time:"8:00 PM IST",prize:"₹100",status:"SAMPLE"},
 {name:"CLUTCH POINTS PRACTICE",host:"VORTEX X",mode:"TPP",map:"Miramar",slots:"20 teams",time:"9:00 PM IST",prize:"₹200",status:"SAMPLE"},
 {name:"GRIND TO GLORY #12",host:"RAVEN CORE",mode:"TPP",map:"Sanhok",slots:"25 teams",time:"7:30 PM IST",prize:"₹300",status:"SAMPLE"},
 {name:"WEEKEND PRO LOBBY",host:"APEX UNIT",mode:"TPP",map:"Erangel",slots:"16 teams",time:"10:00 PM IST",prize:"₹500",status:"SAMPLE"},
 {name:"MIRAMAR TPP SCRIM",host:"VORTEX X",mode:"TPP",map:"Miramar",slots:"20 teams",time:"6:30 PM IST",prize:"₹100",status:"SAMPLE"},
 {name:"RISING STARS SCRIM",host:"NOVA ESPORTS",mode:"TPP",map:"Livik",slots:"25 teams",time:"8:30 PM IST",prize:"₹200",status:"SAMPLE"}
];
function loadSavedDrafts() {
  try {
    const saved = JSON.parse(localStorage.getItem("hadsan-scrimx-scrims") || "[]");
    return Array.isArray(saved) ? saved.filter(item => item && typeof item === "object") : [];
  } catch {
    return [];
  }
}
let savedDrafts = loadSavedDrafts();
let scrims = [...initialScrims, ...savedDrafts];
let activeFilter = "all";
const SCRIM_MAP_IMAGES = {Erangel:"https://suvamthakur.github.io/Battlegrounds-Mobile-India/images/erangle.png",Miramar:"https://suvamthakur.github.io/Battlegrounds-Mobile-India/images/miramar.png",Sanhok:"https://suvamthakur.github.io/Battlegrounds-Mobile-India/images/sanhok.png",Livik:"https://suvamthakur.github.io/Battlegrounds-Mobile-India/images/livik.png",Rondo:"https://suvamthakur.github.io/Battlegrounds-Mobile-India/images/erangle.png"};
const grid = document.getElementById("scrimGrid");
function escapeHTML(s) {
 return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function render() {
 const q = document.getElementById("scrimSearch").value.toLowerCase();
 const list = scrims.filter(s => (activeFilter === "all" || s.mode === activeFilter) && (s.mode || "TPP") === "TPP" && [s.name,s.host,s.map].join(" ").toLowerCase().includes(q));
 grid.innerHTML = list.length ? list.map(s => `
 <article class="scrim-card" style="--scrim-map-image:url('${SCRIM_MAP_IMAGES[s.map] || SCRIM_MAP_IMAGES.Erangel}')">
  <div class="scrim-top"><span>◈ ${escapeHTML(s.mode)} / ${escapeHTML(String(s.map).toUpperCase())}</span><span class="scrim-demo">${escapeHTML(s.status || "OPEN")}</span></div>
  <h3>${escapeHTML(s.name)}</h3><div class="scrim-host">HOSTED BY <b>${escapeHTML(s.host)}</b></div>
  <div class="scrim-prize">PRIZE POOL: ${escapeHTML(s.prize || "Confirm with host")}</div>
  <div class="scrim-date">${escapeHTML(s.date || "Date to be confirmed")}</div><div class="scrim-meta"><span>◷ <b>${escapeHTML(s.time)}</b></span><span>▦ ${escapeHTML(s.slots)}</span></div>
  <div class="scrim-actions"><a href="${CONTACTS.owner1}" target="_blank" rel="noopener">JOIN — WHATSAPP 1 ↗</a><a href="${CONTACTS.owner2}" target="_blank" rel="noopener">WHATSAPP 2 ↗</a><a href="${CONTACTS.email}">EMAIL SCRIMX ↗</a></div>
 </article>`).join("") : '<div class="empty">No scrims found. Try another search or filter.</div>';
}
document.querySelectorAll("#scrimTabs button").forEach(b => b.addEventListener("click", () => {
 document.querySelectorAll("#scrimTabs button").forEach(x => x.classList.remove("selected"));
 b.classList.add("selected"); activeFilter = b.dataset.filter; render();
}));
document.getElementById("scrimSearch").addEventListener("input", render);
const modal = document.getElementById("modal");
function showModal(){modal.classList.add("show");}
function hideModal(){modal.classList.remove("show");}
document.getElementById("openCreate").onclick = showModal;
document.getElementById("openCreate2").onclick = showModal;
document.getElementById("closeModal").onclick = hideModal;
modal.addEventListener("click",e=>{if(e.target===modal)hideModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")hideModal();});
document.getElementById("scrimForm").addEventListener("submit",e=>{
 e.preventDefault();
 const d=Object.fromEntries(new FormData(e.target));
 const s={...d,status:"DRAFT"};
 scrims.unshift(s);
 localStorage.setItem("hadsan-scrimx-scrims",JSON.stringify(scrims.slice(initialScrims.length)));
 render();e.target.reset();hideModal();
 const toast=document.getElementById("toast");
 toast.textContent="DRAFT SAVED IN THIS BROWSER — NOT PUBLIC YET";
 toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),3200);
});
document.getElementById("menuBtn").addEventListener("click",()=>document.querySelector(".topbar nav").classList.toggle("open"));
document.querySelectorAll(".topbar nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".topbar nav").classList.remove("open")));
render();
document.getElementById("joinForm").addEventListener("submit", e => {
 e.preventDefault();
 const d = Object.fromEntries(new FormData(e.target));
 const message = [
  "Hi HADSAN SCRIMX! I want to request a scrim slot.",
  "Team: " + d.team,
  "Captain/contact: " + d.captain,
  "Scrim: " + d.scrim,
  "Mode: " + d.mode,
  d.message ? "Message: " + d.message : ""
 ].filter(Boolean).join("\n");
 const url = "https://wa.me/918492986304?text=" + encodeURIComponent(message);
 window.open(url, "_blank", "noopener,noreferrer");
});

/* Player and team registration */
const registrationForm = document.getElementById("recruitmentForm");
const registrationTypeInput = document.getElementById("registrationType");
const playerFields = document.getElementById("playerFields");
const teamFields = document.getElementById("teamFields");
function setRegistrationType(type) {
  registrationTypeInput.value = type;
  playerFields.hidden = type !== "player";
  teamFields.hidden = type !== "team";
  playerFields.querySelectorAll("input,select,textarea").forEach(el => el.required = type === "player" && ["ign","playerContact"].includes(el.name));
  teamFields.querySelectorAll("input,select,textarea").forEach(el => el.required = type === "team" && ["teamName","manager","teamContact","openRoles"].includes(el.name));
  document.querySelectorAll("[data-register-type]").forEach(btn => btn.classList.toggle("selected", btn.dataset.registerType === type));
}
document.querySelectorAll("[data-register-type]").forEach(btn => btn.addEventListener("click", () => setRegistrationType(btn.dataset.registerType)));
document.querySelectorAll("[data-open-type]").forEach(link => link.addEventListener("click", () => setRegistrationType(link.dataset.openType)));
setRegistrationType("player");
const mapImageByName = {
  Erangel: "https://suvamthakur.github.io/Battlegrounds-Mobile-India/images/erangle.png",
  Miramar: "https://suvamthakur.github.io/Battlegrounds-Mobile-India/images/miramar.png",
  Sanhok: "https://suvamthakur.github.io/Battlegrounds-Mobile-India/images/sanhok.png",
  Livik: "https://suvamthakur.github.io/Battlegrounds-Mobile-India/images/livik.png"
};
const mapSelect = document.getElementById("preferredMap");
function updateRegistrationMap() {
  const name = mapSelect.value;
  document.getElementById("registrationMapImage").src = mapImageByName[name];
  document.getElementById("registrationMapImage").alt = name + " map preview";
  document.getElementById("registrationMapName").textContent = name.toUpperCase();
}
mapSelect.addEventListener("change", updateRegistrationMap);
updateRegistrationMap();
registrationForm.addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(registrationForm));
  const lines = ["HADSAN SCRIMX — " + (data.registrationType === "player" ? "PLAYER LOOKING FOR A TEAM" : "TEAM LOOKING FOR PLAYERS")];
  if (data.registrationType === "player") {
    lines.push("BGMI IGN: " + data.ign, "Contact: " + data.playerContact, "Preferred role: " + data.role, "Experience: " + (data.experience || "Not provided"));
  } else {
    lines.push("Team: " + data.teamName, "Manager/captain: " + data.manager, "Contact: " + data.teamContact, "Players needed: " + data.playersNeeded, "Open roles: " + data.openRoles, "Requirements: " + (data.requirements || "Not provided"));
  }
  lines.push("Preferred map: " + data.preferredMap);
  if (data.message) lines.push("Additional message: " + data.message);
  window.open("https://wa.me/918492986304?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener,noreferrer");
});
