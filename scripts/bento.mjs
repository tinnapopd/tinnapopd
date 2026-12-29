import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const login = process.env.PROFILE_LOGIN;
const token = process.env.GITHUB_TOKEN;
if (!login || !token) throw new Error("PROFILE_LOGIN and GITHUB_TOKEN are required");

const query = `query($login: String!) { user(login: $login) { contributionsCollection {
  contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }`;
const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ query, variables: { login } }),
});
const json = await res.json();
if (!res.ok || json.errors) throw new Error(`GitHub API ${res.status}: ${JSON.stringify(json.errors ?? json)}`);
const cal = json.data.user.contributionsCollection.contributionCalendar;
const days = cal.weeks.flatMap((w) => w.contributionDays);
const total = cal.totalContributions.toLocaleString("en-US");

// Images in a README cannot load web fonts, so each SVG embeds the ones it uses.
const fonts = JSON.parse(readFileSync(new URL("fonts.json", import.meta.url)));
const css = `.w{animation:w 4s ease-in-out infinite alternate}@keyframes w{60%{opacity:1}to{opacity:.15}}
.c{animation:c 1.1s steps(2) infinite}@keyframes c{to{opacity:0}}
.s{animation:s 3s ease-in-out infinite alternate}@keyframes s{to{transform:translateY(-4px);opacity:.45}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}`;
function save(name, w, h, body) {
  const faces = Object.entries(fonts).filter(([k]) => body.includes(`font-family="${k}"`))
    .map(([k, v]) => `@font-face{font-family:"${k}";src:url(data:font/woff2;base64,${v})}`).join("");
  writeFileSync(`assets/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><style>${faces}${css}</style>${body}</svg>\n`);
}

const range = (n) => [...Array(n).keys()];
const t = (x, y, s, font, size, fill, extra = "") => `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" fill="${fill}" ${extra}>${s}</text>`;
const wrap = (x, y, lines, font, size, fill, lh) => lines.map((l, i) => t(x, y + i * lh, l, font, size, fill)).join("");
const DEEP="#123e4a",INK="#0d2f39",PRI="#2a7a7a",MINT="#7fd1b9",MIST="#ddf1eb",SAND="#f6f3ee",Q="#a5c9c4";
const cell=(x,y,w,h,f=DEEP)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}"/>`, lab=(x,y,s,c=Q)=>t(x,y,s,"mono",11.5,c);
const arrow=(x,y,c,s)=>`<path d="M${x} ${y}l${s} ${-s}m${-s*.8} 0h${s*.8}v${s*.8}" fill="none" stroke="${c}" stroke-width="2.4"/>`;
const chips=(x,y,max,list,on=[])=>{let cx=x,cy=y;return list.map(n=>{const w=Math.round(n.length*7.7+(max>600?20:22));if(cx+w>max){cx=x;cy+=42}const o=`<rect x="${cx}" y="${cy}" width="${w}" height="33" rx="16.500" fill="${on.includes(n)?MINT:PRI}"/>`+t(cx+w/2,cy+22,n,"hanb",14.5,on.includes(n)?INK:"#fff",'text-anchor="middle"');cx+=w+8;return o}).join("")};

let b=cell(0,0,528,256,MINT)+`<g fill="none" stroke="${DEEP}" stroke-opacity=".13" stroke-width="1.500">${range(6).map(i=>`<circle cx="528" cy="256" r="${70+i*38}"/>`).join("")}</g>`;
b=`<clipPath id="h"><rect width="528" height="256" rx="14"/></clipPath><g clip-path="url(#h)">${b}</g>`+wrap(26,92,["HELLO, I'M","TINNAPOP."],"cond",80,DEEP,74)+t(28,206,"Computer science master's student at Chulalongkorn","hanb",18,DEEP)+t(28,231,"I build software, and put AI in it where it helps","han",16.5,DEEP);
b+=`<clipPath id="d"><rect x="540" width="306" height="256" rx="14"/></clipPath><g clip-path="url(#d)">${cell(540,0,306,256)}
<g transform="translate(0 -9)"><rect x="566" y="26" width="112" height="98" rx="8" fill="${INK}"/><circle cx="650" cy="52" r="12" fill="${SAND}"/><circle cx="645" cy="49" r="11" fill="${INK}"/><g fill="${PRI}"><rect x="572" y="92" width="16" height="32"/><rect x="591" y="78" width="14" height="46"/><rect x="608" y="98" width="20" height="26"/><rect x="631" y="84" width="13" height="40"/><rect x="647" y="100" width="25" height="24"/></g><g fill="${MINT}">${[[595,84],[600,94],[576,98],[635,90],[652,106],[613,104]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="3" height="4" class="w" style="animation-delay:-${i*.9}s"/>`).join("")}</g><path d="M622 26v98M566 76h112" stroke="${DEEP}" stroke-width="4"/><rect x="566" y="26" width="112" height="98" rx="8" fill="none" stroke="${MIST}" stroke-width="4"/>
</g><path d="M712 50h108M712 50v5h108v-5" stroke="${MIST}" stroke-width="4" fill="none"/><g><rect x="720" y="16" width="13" height="34" fill="${MINT}"/><rect x="735" y="22" width="10" height="28" fill="${SAND}"/><rect x="747" y="12" width="15" height="38" fill="${PRI}"/><path d="M768 49l10-32 11 4-9 28Z" fill="${MINT}"/></g><path d="M800 50h16l-3-13h-10Z" fill="${SAND}"/><path d="M808 38q-12-8-8-20 9 6 8 20 1-14 11-17 1 12-11 17" fill="${MINT}"/>
<rect x="540" y="212" width="306" height="44" fill="${PRI}"/><rect x="540" y="212" width="306" height="5" fill="${MINT}" opacity=".6"/>
<g transform="translate(12 0)"><rect x="628" y="122" width="146" height="86" rx="8" fill="${SAND}"/><rect x="635" y="129" width="132" height="72" rx="4" fill="${INK}"/>${[[0,44,MINT],[10,66,MIST],[10,38,"#5fb0a6"],[20,58,MINT],[10,28,MIST],[0,18,"#5fb0a6"]].map(([i,w,c],k)=>`<rect x="${644+i}" y="${137+k*10}" width="${w}" height="4" rx="2" fill="${c}"/>`).join("")}<rect x="668" y="187" width="6" height="7" fill="${MINT}" class="c"/><path d="M612 208h178l8 9H604Z" fill="${MIST}"/>
</g><path d="M572 176h32v28q0 9-9 9h-14q-9 0-9-9Z" fill="${SAND}"/><path d="M604 183h6q7 0 7 8t-7 8h-6" fill="none" stroke="${SAND}" stroke-width="4"/><g fill="none" stroke="${MIST}" stroke-width="2.500" stroke-linecap="round" class="s"><path d="M582 168q-5-7 0-13t0-13"/><path d="M594 168q-5-7 0-13t0-13"/></g></g>`;
const mon={}; days.forEach(d=>{const k=d.date.slice(0,7);mon[k]=(mon[k]||0)+d.contributionCount}); const mv=Object.values(mon).slice(-12),mx=Math.max(...mv);
b+=cell(0,268,250,176)+lab(20,298,"LAST YEAR ON GITHUB")+t(18,364,total,"cond",72,MINT)+t(20,388,"contributions, by month","han",15,MIST)+mv.map((v,i)=>{const h=Math.max(2,Math.sqrt(v/mx)*30);return `<rect x="${20+i*17.6}" y="${430-h}" width="13" height="${h.toFixed(1)}" rx="2" fill="${i==mv.length-1?MINT:PRI}"/>`}).join("");
b+=cell(262,268,266,176,SAND)+lab(282,298,"STUDYING NOW",PRI)+`<g transform="translate(486 294)"><path d="M-24 0L0-11 24 0 0 11Z" fill="${DEEP}"/><path d="M-13 6v10q13 8 26 0V6L0 12Z" fill="${PRI}"/><path d="M20 2v16" stroke="${DEEP}" stroke-width="2"/><circle cx="20" cy="20" r="3" fill="${DEEP}"/></g>`+wrap(280,348,["MASTER'S IN","COMPUTER SCIENCE"],"cond",33,DEEP,35)+t(282,420,"Chulalongkorn University","hanb",16,PRI);
b+=cell(540,268,306,176)+lab(560,298,"BUILDING NOW")+`<g transform="translate(808 306)"><path d="M0 8V-8" stroke="${MINT}" stroke-width="3" stroke-linecap="round"/><path d="M0-4q-18 0-18-18 18 0 18 18Q0-16 14-18q2 14-14 14" fill="${MINT}"/><path d="M-16 9h32" stroke="${Q}" stroke-width="3" stroke-linecap="round"/></g>`+t(558,370,"SOMETHING NEW","cond",46,SAND)+wrap(560,400,["A product I'm co-founding, not out yet.","I'll share it when it's ready."],"han",15.5,Q,23);
b+=cell(0,456,528,150)+lab(20,486,"THE ROAD SO FAR")+`<path d="M34 526H508" stroke="${PRI}" stroke-width="3"/><circle cx="34" cy="526" r="7.500" fill="${DEEP}" stroke="${MINT}" stroke-width="3"/><circle cx="204" cy="526" r="9" fill="${MINT}"/><circle cx="386" cy="526" r="9" fill="${MINT}"/>`+[[24,"AI engineer",["2022 - 2026"]],[194,"Master's student",["Computer science,","Chulalongkorn, now"]],[376,"Co-founder",["a new company,","launching later"]]].map(([x,a,l])=>t(x,558,a,"hanb",16.5,"#fff")+wrap(x,577,l,"han",14,Q,17)).join("");
b+=cell(540,456,306,150)+lab(560,486,"TOOLS I USE")+chips(560,502,832,["Python","TypeScript","Docker","PostgreSQL","Rust"]);

mkdirSync("assets", { recursive: true });
save("about", 846, 618, b);
save("enjoy", 540, 104, cell(0,0,528,104)+lab(20,30,"WHAT I ENJOY IN SOFTWARE")+chips(20,46,512,["System design","Developer tools","Clean APIs","Applied AI"],["System design"]));
save("hello", 306, 104, cell(0,0,306,104,MINT)+lab(20,30,"COFFEE OR CODE?",DEEP)+t(18,79,"SAY HELLO","cond",46,DEEP)+arrow(254,78,DEEP,24));
