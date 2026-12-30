const CONTACTS = {
  owner1: "https://wa.me/918492986304?text=Hi%2C%20I%20want%20to%20join%20a%20HADSAN%20SCRIMX%20scrim.",
  owner2: "https://wa.me/916006802972?text=Hi%2C%20I%20want%20to%20join%20a%20HADSAN%20SCRIMX%20scrim.",
  email: "mailto:hassaankada@gmail.com?subject=HADSAN%20SCRIMX%20scrim%20enquiry"
};
const initialScrims = [
 {name:"NIGHT OWLS — DAILY SCRIMS",host:"NOVA ESPORTS",mode:"TPP",map:"Erangel",slots:"16 teams",time:"8:00 PM IST",prize:"₹100",status:"CONFIRMED"},
 {name:"CLUTCH POINTS PRACTICE",host:"VORTEX X",mode:"FPP",map:"Miramar",slots:"20 teams",time:"9:00 PM IST",prize:"₹200",status:"CONFIRMED"},
 {name:"GRIND TO GLORY #12",host:"RAVEN CORE",mode:"TPP",map:"Sanhok",slots:"25 teams",time:"7:30 PM IST",prize:"₹300",status:"CONFIRMED"},
 {name:"WEEKEND PRO LOBBY",host:"APEX UNIT",mode:"TPP",map:"Erangel",slots:"16 teams",time:"10:00 PM IST",prize:"₹500",status:"CONFIRMED"},
 {name:"FPP AIM & ROTATE",host:"VORTEX X",mode:"FPP",map:"Miramar",slots:"20 teams",time:"6:30 PM IST",prize:"₹100",status:"CONFIRMED"},
 {name:"RISING STARS SCRIM",host:"NOVA ESPORTS",mode:"TPP",map:"Livik",slots:"25 teams",time:"8:30 PM IST",prize:"₹200",status:"CONFIRMED"}
];
let scrims = [...initialScrims, ...JSON.parse(localStorage.getItem("hadsan-scrimx-scrims") || "[]")];
let activeFilter = "all";
const grid = document.getElementById("scrimGrid");
function escapeHTML(s) {
 return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function render() {
 const q = document.getElementById("scrimSearch").value.toLowerCase();
 const list = scrims.filter(s => (activeFilter === "all" || s.mode === activeFilter) && [s.name,s.host,s.map].join(" ").toLowerCase().includes(q));
 grid.innerHTML = list.length ? list.map(s => `
 <article class="scrim-card">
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
