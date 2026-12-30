/* =====================================================================
   Masjid As-Siddiq · public site script
   ---------------------------------------------------------------------
   1. SITE: the content the committee edits (contact, map, links, AJK, gallery)
   2. Helpers, contact links, mobile menu
   3. Prayer times + "Next prayer" countdown (JAKIM e-Solat, zone in SITE)
   4. News, activities (ACT), slideshow, Tadarus tracker, e-Khairat, QR, form
   5. Gallery + lightbox, social, committee tree
   6. Page router and BM/EN language switch
   Parallax and the glass navbar live in effects.js; the admin portal in admin.js.
   Text in two languages is written [English, Bahasa Melayu]; L() picks one.
   ===================================================================== */
{
window.MAS=window.MAS||{hooks:[]};const MAS=window.MAS;
MAS.logo='assets/images/logo.webp';

/* =====================================================================
   KANDUNGAN YANG BOLEH DIKEMAS KINI OLEH AJK (NFR-06)
   Tukar nilai di bawah sahaja: nombor, pautan borang, QR, lokasi dan AJK.
   Semua pautan luar mesti bermula dengan https:// (NFR-05).
   ===================================================================== */
const SITE={
 /* Alamat & telefon: Portal Masjid JAKIM (SISMIM) kod 0809127. Koordinat: Jejak Masjid. Zon waktu solat: JAKIM e-Solat PRK05. */
 address:'Taman Iskandar Perdana, Bandar Seri Iskandar, 32610 Seri Iskandar, Perak',
 lat:4.352916,lng:100.9654364,
 prayerZone:'PRK05',
 phone:'+60192929524',phoneLabel:'019-292 9524',
 whatsapp:'60123456789',whatsappLabel:'012-345 6789',                /* CONTOH: tukar kepada nombor WhatsApp rasmi */
 email:'pejabat@masjid-assiddiq.example',                             /* CONTOH */
 feedbackFormUrl:'https://docs.google.com/forms/',   /* borang Cadangan/Aduan (Google Form) */
 tadarusFormUrl:'https://docs.google.com/forms/',    /* borang pendaftaran Tadarus Challenge */
 tadarusGroupUrl:'https://chat.whatsapp.com/',       /* kumpulan WhatsApp Tadarus Challenge */
 qrImage:'',                                         /* URL gambar QR rasmi (PNG/SVG); kosong = QR contoh */
 bank:'Maybank',account:'5621 0000 1234',
 social:[['facebook','Facebook','#1565d8',['Masjid As-Siddiq Seri Iskandar: announcements, events & photos','Masjid As-Siddiq Seri Iskandar: pengumuman, program & foto'],'https://www.facebook.com/masjidassiddiq.seriiskandar/']],
 /* Tambah Instagram/YouTube/TikTok di sini jika masjid ada akaun rasmi. */
 links:[['JAKIM e-Solat','https://www.e-solat.gov.my/'],['JAKIM','https://www.islam.gov.my/'],['Portal Masjid JAKIM','https://masjid.islam.gov.my/maklumatDetailMS/1/0809127'],['Jabatan Mufti Negeri Perak','https://mufti.perak.gov.my/'],['Majlis Daerah Perak Tengah','https://www.mdpt.gov.my/']],
 /* Galeri foto (bahagian "Galeri" di laman utama). img = nama fail tanpa saiz: tool images.mjs menghasilkan
    assets/images/<img>-600.webp dan -1200.webp. alt = [penerangan EN, penerangan BM]: tukar apabila foto sebenar dimasukkan.
    Photo gallery: replace the photo files (see README), then update each alt text to describe the real photo. */
 gallery:[
  {img:'gallery-01',alt:['The main entrance of Masjid As-Siddiq','Pintu masuk utama Masjid As-Siddiq']},
  {img:'gallery-02',alt:['The congregation in the main prayer hall','Jemaah di dewan solat utama']},
  {img:'gallery-03',alt:['A talk at the minbar after Friday prayer','Tazkirah di mimbar selepas solat Jumaat']},
  {img:'gallery-04',alt:['Friday congregation in the prayer hall','Jemaah solat Jumaat di dewan solat']},
  {img:'gallery-05',alt:['A children\'s class in the prayer hall','Kelas kanak-kanak di dewan solat']},
  {img:'gallery-06',alt:['Simulasi Haji Cilik: children practise the hajj rites','Simulasi Haji Cilik: kanak-kanak berlatih manasik haji']},
  {img:'gallery-07',alt:['Community iftar in Ramadan','Iftar bersama qariah pada bulan Ramadan']},
  {img:'gallery-08',alt:['Volunteers serving food for iftar','Sukarelawan mengagihkan juadah berbuka puasa']}],
 /* Carta organisasi AJK. n = nama, r = [jawatan EN, jawatan BM], g = 'm' lelaki / 'f' perempuan (untuk gambar ganti),
    photo = gambar: 'assets/images/ajk/nama.webp' (600×600) atau URL https:// (kosong = gambar ganti),
    c = jawatan di bawahnya, group = kotak kumpulan ahli. */
 session:'2026/2027',
 ajk:{n:'Haji Rahman bin Yusof',r:['Chairman','Pengerusi'],g:'m',photo:'',c:[
  {n:'Haji Kamarul bin Hassan',r:['Deputy Chairman','Timbalan Pengerusi'],g:'m',photo:'',c:[
   {n:'Encik Faizal bin Omar',r:['Secretary','Setiausaha'],g:'m',photo:'',c:[
    {n:'Encik Amirul bin Daud',r:['Assistant Secretary','Penolong Setiausaha'],g:'m',photo:''}]},
   {n:'Puan Aminah binti Ismail',r:['Treasurer','Bendahari'],g:'f',photo:'',c:[
    {n:'Puan Rohani binti Salleh',r:['Assistant Treasurer','Penolong Bendahari'],g:'f',photo:''}]},
   {group:['Committee members','Ahli Jawatankuasa'],c:[
    {n:'Ustaz Firdaus bin Ibrahim',r:['Education & Dakwah','Biro Pendidikan & Dakwah'],g:'m',photo:''},
    {n:'Encik Rahim bin Mahmud',r:['Welfare & e-Khairat','Biro Kebajikan & e-Khairat'],g:'m',photo:''},
    {n:'Encik Zulkifli bin Razak',r:['Facilities & Development','Biro Pembangunan & Fasiliti'],g:'m',photo:''},
    {n:'Encik Hafiz bin Sulaiman',r:['Youth & Sports','Biro Belia & Sukan'],g:'m',photo:''},
    {n:'Puan Salmah binti Hamzah',r:['Muslimat','Biro Muslimat'],g:'f',photo:''},
    {n:'Encik Shahrul bin Abdullah',r:['Economy & Waqf','Biro Ekonomi & Wakaf'],g:'m',photo:''}]}]}]},
 officers:[
  {n:'Ustaz Hakim bin Yusof',r:['Chief imam','Imam Besar'],g:'m',photo:''},
  {n:'Ustaz Ahmad bin Omar',r:['Imam','Imam Rawatib'],g:'m',photo:''},
  {n:'Encik Ismail bin Daud',r:['Bilal','Bilal'],g:'m',photo:''},
  {n:'Encik Roslan bin Hassan',r:['Siak','Siak'],g:'m',photo:''}]
};

const I={"whatsapp": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z", "tiktok": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "facebook": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z", "instagram": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077", "youtube": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "x": "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"};
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
/* Laman ini dalam Bahasa Melayu sahaja. Teks dalam skrip masih ditulis [en, ms]; L() memilih versi BM. */
const lang='ms';MAS.lang='ms';
const L=x=>Array.isArray(x)?x[1]:x;
const ic=(n,c='')=>`<svg viewBox="0 0 24 24" ${c} aria-hidden="true"><path d="${I[n]}"/></svg>`;
const ln=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const EXT='target="_blank" rel="noopener noreferrer"';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^https:\/\//.test(u)?u:'#';
/* images may be https:// URLs or files inside this site's assets/ folder */
const safeImg=u=>typeof u==='string'&&(/^https:\/\//.test(u)||/^assets\/[\w\-\/.]+\.(webp|jpe?g|png|avif)$/i.test(u))?u:'';
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)};
const arrow=ln('<path d="M5 12h14M13 6l6 6-6 6"/>');
const calm=matchMedia('(prefers-reduced-motion: reduce)');

/* contact, map and form links from SITE */
const q=SITE.lat+','+SITE.lng,wa=t=>`https://wa.me/${SITE.whatsapp}${t?'?text='+encodeURIComponent(t):''}`;
const setA=(id,href,txt)=>{const a=$(id);a.href=href;if(txt!==undefined)a.textContent=txt};
setA('#cphone','tel:'+SITE.phone,SITE.phoneLabel);
setA('#cwa',wa(),SITE.whatsappLabel);
setA('#cmail','mailto:'+SITE.email,SITE.email);
setA('#gmaps','https://www.google.com/maps/dir/?api=1&destination='+q);
setA('#waze','https://waze.com/ul?ll='+q+'&navigate=yes');
setA('#gform',safe(SITE.feedbackFormUrl));setA('#tdreg',safe(SITE.tadarusFormUrl));setA('#tdgroup',safe(SITE.tadarusGroupUrl));
$('#addr').textContent=SITE.address;$('#bank').textContent=SITE.bank;$('#acct').textContent=SITE.account;
$('#sessyr').textContent=SITE.session;
$('#mapf').src='https://www.google.com/maps?q='+q+'&output=embed';
$('#agin').insertAdjacentHTML('beforeend',SITE.links.map(([n,u])=>`<a href="${safe(u)}" ${EXT}>${n}${ln('<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>')}</a>`).join(''));

/* menu (mobile) */
const m=$('#menu'),Lk=$('#links');
const closeMenu=()=>{Lk.classList.remove('open');m.setAttribute('aria-expanded',false)};
m.addEventListener('click',()=>{const o=Lk.classList.toggle('open');m.setAttribute('aria-expanded',o)});
Lk.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&Lk.classList.contains('open')){closeMenu();m.focus()}});
addEventListener('click',e=>{if(Lk.classList.contains('open')&&!e.target.closest('.nbar'))closeMenu()});

/* ---------- scenery: a night/dawn/dusk sky over the mosque silhouette (logo roof: two-tier pyramid + minaret) ---------- */
let sid=0;
const SKY={
 night:{top:'#07110d',mid:'#0f2a22',hz:'#2f5c4a',glow:'#f5b544',moon:1,stars:70},
 dusk:{top:'#120f1c',mid:'#4a2a2a',hz:'#e0812f',glow:'#ffb45a',sun:1,stars:12},
 dawn:{top:'#0b1024',mid:'#2b2f5c',hz:'#c97a6a',glow:'#ffcf8a',moon:1,stars:30},
 gold:{top:'#14130c',mid:'#3d3214',hz:'#d9a441',glow:'#ffd27a',sun:1,stars:0},
 deep:{top:'#04070f',mid:'#0d1630',hz:'#26406e',glow:'#9fb7ff',moon:1,stars:120}};
const mosque=(win)=>`<g fill="currentColor">
 <rect x="560" y="790" width="200" height="110"/><rect x="1430" y="770" width="170" height="130"/>
 <rect x="1460" y="742" width="110" height="28"/>
 <rect x="770" y="470" width="34" height="430"/><rect x="756" y="540" width="62" height="14" rx="3"/><rect x="760" y="628" width="54" height="10" rx="3"/>
 <path d="M760 470h54l-27-58z"/><rect x="785" y="370" width="4" height="44"/>
 <rect x="890" y="700" width="520" height="200"/>
 <path d="M850 704h600l-150-112H1000z"/><rect x="1010" y="566" width="280" height="30"/>
 <path d="M992 570h316l-96-74h-124z"/><rect x="1118" y="470" width="64" height="30"/>
 <path d="M1108 474h84l-42-38z"/><rect x="1148" y="380" width="4" height="60"/>
 <path d="M0 900V872c120-10 260 8 420-6s300 6 470 2v32z"/></g>
 <g fill="${win}">${[0,1,2,3,4,5].map(k=>`<path d="M${935+k*78} 840v-52a14 14 0 0 1 28 0v52z"/>`).join('')}<rect x="1040" y="576" width="220" height="10" rx="3" opacity=".7"/><rect x="1130" y="480" width="40" height="10" rx="3" opacity=".7"/>${[0,1,2].map(k=>`<rect x="${1478+k*34}" y="800" width="16" height="30" rx="8"/>`).join('')}<rect x="782" y="590" width="10" height="20" rx="5"/></g>`;
const crescent=(x,y,r,c,id)=>`<mask id="cm${id}"><rect x="${x-r*2}" y="${y-r*2}" width="${r*4}" height="${r*4}" fill="#fff"/><circle cx="${x+r*.42}" cy="${y-r*.2}" r="${r*.86}" fill="#000"/></mask><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" mask="url(#cm${id})"/>`;
const scene=(kind='night',cls='scene')=>{const s=SKY[kind]||SKY.night,id=++sid;let seed=id*97+kind.length*13;const r=()=>(seed=(seed*9301+49297)%233280)/233280;
 const st=Array.from({length:s.stars},()=>`<circle cx="${(r()*1600).toFixed(0)}" cy="${(r()*560).toFixed(0)}" r="${(r()*1.6+.4).toFixed(1)}" opacity="${(r()*.6+.3).toFixed(2)}"/>`).join('');
 return `<svg class="${cls}" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false" style="color:#040806">
 <defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.top}"/><stop offset=".62" stop-color="${s.mid}"/><stop offset="1" stop-color="${s.hz}"/></linearGradient>
 <radialGradient id="gl${id}" cx=".72" cy=".86" r=".55"><stop offset="0" stop-color="${s.glow}" stop-opacity=".55"/><stop offset="1" stop-color="${s.glow}" stop-opacity="0"/></radialGradient></defs>
 <rect width="1600" height="900" fill="url(#sk${id})"/><rect width="1600" height="900" fill="url(#gl${id})"/>
 <g fill="#fff">${st}</g>
 ${s.moon?crescent(1330,270,40,'#fbe7b5',id):''}${s.sun?`<circle cx="1180" cy="700" r="120" fill="${s.glow}" opacity=".55"/>`:''}
 <g style="color:#040806">${crescent(787,360,9,'#f5b544',id+'a')}${crescent(1150,372,10,'#f5b544',id+'b')}${mosque(s.glow)}</g></svg>`};
/* (the home hero now uses a photo; scene() still draws the Activities backgrounds) */

/* ---------- prayer times + "Next prayer" countdown ---------- */
/* Waktu simpanan zon PRK05 bertarikh 19 Dis 2026 (JAKIM e-Solat); diganti dengan waktu hari ini daripada e-Solat apabila laman dibuka. */
let P=[['Subuh','06:04'],['Syuruk','07:14'],['Zohor','13:16'],['Asar','16:39'],['Maghrib','19:12'],['Isyak','20:27']],ptLive=null;
const drawPtNote=()=>{const z=SITE.prayerZone;$('#ptnote').innerHTML=ptLive?L([`Zone ${z} (Seri Iskandar) from <a href="https://www.e-solat.gov.my/" ${EXT}>JAKIM e-Solat</a>, ${ptLive}.`,`Zon ${z} (Seri Iskandar) daripada <a href="https://www.e-solat.gov.my/" ${EXT}>JAKIM e-Solat</a>, ${ptLive}.`]):L([`Stored zone ${z} times for 19 Dec 2026. Could not reach JAKIM e-Solat.`,`Waktu simpanan zon ${z} bagi 19 Dis 2026. Tidak dapat menghubungi JAKIM e-Solat.`])};
fetch('https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat&period=today&zone='+SITE.prayerZone).then(r=>r.json()).then(j=>{const t=j&&j.prayerTime&&j.prayerTime[0];if(!t||!t.fajr)return;
 P=[['Subuh',t.fajr],['Syuruk',t.syuruk],['Zohor',t.dhuhr],['Asar',t.asr],['Maghrib',t.maghrib],['Isyak',t.isha]].map(([a,b])=>[a,b.slice(0,5)]);ptLive=t.date;tick.force=1;tick();drawPtNote()}).catch(()=>{});
const fmt=t=>{let[h,mm]=t.split(':').map(Number);return `${(h%12)||12}:${String(mm).padStart(2,'0')}`};
const ampm=t=>{const h=+t.split(':')[0];return lang==='ms'?(h<12?'pagi':h<14?'tgh':h<19?'ptg':'mlm'):(h<12?'am':'pm')};
const drawDate=()=>{const n=new Date(),loc=lang==='ms'?'ms-MY':'en-MY';let hij='';
 try{hij=new Intl.DateTimeFormat(loc+'-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(n)}catch(e){}
 $('#today').textContent=n.toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long'})+(hij?' · '+hij:'')};
/* The countdown works from today's times in P (above). Syuruk is sunrise, not a prayer, so it is shown in the
   list but skipped as "next prayer". On Fridays Zohor is labelled Jumaat. After Isyak the next prayer is
   tomorrow's Subuh (today's time is used as the estimate until the page reloads tomorrow). */
const at=(t,addDays=0)=>{const[h,mm]=t.split(':').map(Number),d=new Date();d.setHours(h,mm,0,0);d.setDate(d.getDate()+addDays);return d};
const pname=(n,d)=>n==='Zohor'&&d.getDay()===5?'Jumaat':n;
const pad2=x=>String(x).padStart(2,'0');
let lastKey='',lastSr='';
const tick=()=>{
 const now=new Date(),list=P.map(([n,t],i)=>({n,t,i,d:at(t)})),pr=list.filter(x=>x.n!=='Syuruk');
 let next=pr.find(x=>x.d>now),prev=[...pr].reverse().find(x=>x.d<=now);const tmr=!next;
 if(tmr)next={...pr[0],d:at(pr[0].t,1)};
 if(!prev){const z=pr[pr.length-1];prev={...z,d:at(z.t,-1)}}
 const s=Math.max(0,Math.floor((next.d-now)/1000)),hh=s/3600|0,mi=(s%3600)/60|0,se=s%60;
 const name=pname(next.n,next.d);
 $('#nname').textContent=name;
 $('#ntime').textContent=fmt(next.t)+' '+ampm(next.t)+(tmr?' · '+L(['tomorrow','esok']):'');
 $('#ch').textContent=pad2(hh);$('#cm').textContent=pad2(mi);$('#cs').textContent=pad2(se);
 $('#nprog').style.transform='scaleX('+Math.min(1,Math.max(0,(now-prev.d)/(next.d-prev.d))).toFixed(4)+')';   /* share of time passed since the last prayer */
 /* screen-reader sentence, refreshed once a minute rather than every second */
 const sr=L([`Next prayer: ${name} at ${fmt(next.t)} ${ampm(next.t)}, in ${hh} hours ${mi} minutes.`,`Solat seterusnya: ${name} pada ${fmt(next.t)} ${ampm(next.t)}, lagi ${hh} jam ${mi} minit.`]);
 if(sr!==lastSr){lastSr=sr;$('#nsr').textContent=sr}
 /* redraw the times list only when the highlighted prayer or the passed set changes */
 const key=next.i+'|'+list.filter(x=>x.d<=now).length+'|'+lang+(tmr?'t':'');
 if(key!==lastKey||tick.force){lastKey=key;tick.force=0;
  $('#times').innerHTML=list.map(x=>{const on=x.i===next.i,past=!tmr&&x.d<=now,cls=[on?'on':'',past?'past':'',x.n==='Syuruk'?'sun':''].join(' ').trim();
   return `<li${cls?` class="${cls}"`:''}${on?` aria-current="time" data-next="${L(['Next','Seterusnya'])}"`:''}><small>${pname(x.n,now)}</small><b>${fmt(x.t)}</b></li>`}).join('')}
};

/* announcements */
const MO={Dec:'Dis',Jan:'Jan'};
const A=[['18','Dec',['Urgent','Segera'],['Friday prayer: overflow parking at the school field','Solat Jumaat: parkir tambahan di padang sekolah'],['Due to roadworks, please use the SK field next door from 12:30 pm. Volunteers will guide traffic.','Disebabkan kerja jalan raya, sila gunakan padang SK bersebelahan mulai 12:30 tengah hari. Sukarelawan akan mengawal trafik.'],1],
['21','Dec',['Programme','Program'],['Ceramah perdana: Preparing for Ramadan','Ceramah perdana: Persediaan menyambut Ramadan'],['Guest speaker after Maghrib. Registration for the Tadarus Challenge opens the same night.','Penceramah jemputan selepas Maghrib. Pendaftaran Tadarus Challenge dibuka pada malam yang sama.']],
['27','Dec',['Gotong-royong','Gotong-royong'],['Mosque cleaning day','Hari gotong-royong membersihkan masjid'],['Join us at 8:00 am to clean the main hall and compound before the new year.','Sertai kami jam 8:00 pagi untuk membersihkan dewan solat utama dan kawasan masjid sebelum tahun baharu.']],
['03','Jan',['e-Khairat','e-Khairat'],['2027 contributions now open','Caruman 2027 kini dibuka'],['Renew your household membership at the office or via DuitNow.','Perbaharui keahlian isi rumah anda di pejabat atau melalui DuitNow.']]];
const YR={Dec:2026,Jan:2027},MN={Dec:12,Jan:1};
const drawAnn=()=>{$('#ann').innerHTML=A.map(([d,mo,t,h,p,hot])=>`<article><time datetime="${YR[mo]}-${String(MN[mo]).padStart(2,'0')}-${d}"><b>${+d}</b>${lang==='ms'?MO[mo]:mo}</time><div><span class="label${hot?' hot':''}">${L(t)}</span><h3>${L(h)}</h3><p>${L(p)}</p></div></article>`).join('')};

/* ---------- activities ----------
   Aktiviti sebenar daripada hantaran Facebook rasmi masjid (2024). Butiran yang tidak dinyatakan dalam hantaran ditanda "(contoh)".
   Teks ditulis dalam BM sahaja (L() memulangkan rentetan biasa tanpa ubah).
   k = kategori (kuliah, kelas, khas); day, time, loc, sub = maklumat kad;
   img = gambar kad 1200×900 ('assets/images/aktiviti-*-1200.webp' atau URL https://); alt = penerangan gambar;
   poster = poster asal, dipaparkan penuh dalam tetingkap butiran; fb = tarikh hantaran Facebook sumber;
   desc = penerangan; info = [[label, nilai], ...] untuk tetingkap butiran;
   sky = latar lukisan jika tiada img (night, dusk, dawn, gold, deep); link = buka halaman lain dan bukan tetingkap butiran;
   hero = dipaparkan dalam slaid sorotan (perlu badge, h, desc, stat); bg = gambar latar slaid jika img ialah poster. */
const ACT=[
 {k:'kuliah',t:'Daurah Khas Maulidurrasul 1446H',day:'Sabtu, 28 Sep 2024',iso:'2024-09-28',time:'8:30 pagi – 4:00 petang',loc:'Masjid As-Siddiq',sub:'Ustaz Dr. Abdullaah bin Jalil, Pensyarah Kanan USIM',
  img:'assets/images/aktiviti-daurah-maulid-1200.webp',poster:'assets/images/aktiviti-daurah-maulid-poster.webp',alt:'Poster Daurah Khas Maulidurrasul 1446H bersama Ustaz Dr. Abdullaah bin Jalil',fb:'4 Sep 2024',
  hero:1,bg:'assets/images/band-interior-1600.webp',badge:'Daurah sehari',h:['Mengenal Kelebihan','Rasulullah ﷺ.'],
  desc:'Daurah sehari kitab Bidayatus Sul fi Tafdhil ar-Rasul bersama Ustaz Dr. Abdullaah bin Jalil, Pensyarah Kanan USIM dan Felo Nadwah Ahli Sunnah Wal Jamaah, Jabatan Mufti Negeri Perak.',
  stat:{k:'Yuran pengajian',v:'Percuma',d:'Kitab dijual pada hari daurah, RM50. Pendaftaran ditutup 27 Sep 2024.',f:'Sabtu · 8:30 pagi – 4:00 petang'},
  info:[['Kitab','Bidayatus Sul fi Tafdhil ar-Rasul (Permulaan Asas bagi Mengenal Kelebihan Rasulullah ﷺ)'],['Penyampai','Ustaz Dr. Abdullaah bin Jalil, Pensyarah Kanan USIM; Felo Nadwah Ahli Sunnah Wal Jamaah, Jabatan Mufti Negeri Perak'],['Yuran','Percuma. Kitab RM50, dijual pada hari daurah'],['Pendaftaran','Melalui WhatsApp atau imbas QR pada poster. Tutup 27 Sep 2024']]},
 {k:'kuliah',t:'Tazkirah Subuh Khas',day:'Khamis, 4 Julai 2024',iso:'2024-07-04',time:'Selepas Subuh',loc:'Dewan solat utama (contoh)',sub:'Al-Allamah Syeikh Muhammad Nuruddin Marbu al-Banjari al-Makki',
  img:'assets/images/aktiviti-tazkirah-subuh-1200.webp',poster:'assets/images/aktiviti-tazkirah-subuh-poster.webp',alt:'Poster Tazkirah Subuh Khas bersama Syeikh Muhammad Nuruddin Marbu al-Banjari al-Makki',fb:'3 Julai 2024',
  desc:'Tazkirah khas selepas solat Subuh bersama Al-Allamah Syeikh Muhammad Nuruddin Marbu al-Banjari al-Makki. Disiarkan secara langsung di saluran media sosial masjid.',
  info:[['Penceramah','Al-Allamah Syeikh Muhammad Nuruddin Marbu al-Banjari al-Makki'],['Tajuk','Akan dimaklumkan (contoh)'],['Siaran langsung','Facebook Live, YouTube dan X: Masjid As-Siddiq Taman Iskandar Perdana']]},
 {k:'khas',t:'Pelupusan al-Quran & kitab agama',day:'22 – 29 Jun 2024',iso:'2024-06-29',time:'8:00 – 11:00 pagi',loc:'Pejabat masjid (contoh)',sub:'RM6 sekilogram, tiada had minimum',
  img:'assets/images/aktiviti-pelupusan-quran-1200.webp',poster:'assets/images/aktiviti-pelupusan-quran-poster.webp',alt:'Poster Pelupusan al-Quran, kitab agama dan kertas yang mengandungi ayat suci',fb:'21 Jun 2024',
  desc:'Masjid menerima al-Quran, kitab agama dan kertas yang mengandungi ayat suci untuk dilupuskan mengikut syariat Islam, dengan upah yang berpatutan.',
  info:[['Diterima','Al-Quran yang rosak, uzur atau salah cetak; buku agama sekolah; bahan bacaan yang mengandungi ayat al-Quran; dokumen sulit; kertas yang tidak dipakai'],['Tidak diterima','Bingkai khat al-Quran'],['Caj','RM6.00 sekilogram, tiada had minimum'],['Waktu serahan','8:00 – 11:00 pagi'],['Hubungi','Imam Kamal (Eksekutif Masjid) atau En. Mokhtar (Ketua Siak); nombor pada poster']]},
 {k:'khas',t:'Simulasi Haji Cilik',day:'Sabtu, 22 Jun 2024',iso:'2024-06-22',time:'8:00 pagi – 1:00 tengah hari',loc:'Dewan solat utama',sub:'Tadika Islam Perak, daerah Seri Iskandar',
  img:'assets/images/aktiviti-haji-cilik-1200.webp',alt:'Kanak-kanak berihram bertawaf mengelilingi replika Kaabah di dewan solat utama',fb:'23 Jun 2024',
  hero:1,badge:'Program kanak-kanak',h:['Haji Kecil.','Pengalaman Besar.'],
  desc:'Murid tadika memakai ihram, melalui kaunter imigresen olok-olok dan bertawaf mengelilingi replika Kaabah di dewan solat utama.',
  stat:{k:'Peserta (contoh)',v:'80',u:'murid',d:'Murid tadika sekitar Seri Iskandar bersama guru dan ibu bapa.',f:'Sabtu · 8 pagi – 1 tengah hari'},
  info:[['Anjuran bersama','Tadika Islam Perak, Andalusia Travel & Tours dan Masjid As-Siddiq'],['Peserta','Murid Tadika Islam Perak, daerah Seri Iskandar'],['Pengisian','Pakai ihram, kaunter imigresen, tawaf mengelilingi replika Kaabah'],['Yuran (contoh)','Percuma']]},
 {k:'kelas',t:'Kursus Umrah Khas',day:'Sabtu, 11 Mei 2024',iso:'2024-05-11',time:'9:00 pagi – 12:00 tengah hari',loc:'Dewan solat utama',sub:'Ustaz Nurul Kamal bin Zulkanain, Imam Utama',
  img:'assets/images/aktiviti-kursus-umrah-1200.webp',poster:'assets/images/aktiviti-kursus-umrah-poster.webp',alt:'Poster Kursus Umrah Khas bersama Ustaz Nurul Kamal bin Zulkanain',fb:'3 Mei 2024',
  hero:1,bg:'assets/images/band-roof-1600.webp',badge:'Kursus',h:['Bersedia ke','Tanah Suci.'],
  desc:'Kursus umrah untuk bakal jemaah bersama Imam Utama masjid, Ustaz Nurul Kamal bin Zulkanain. Anjuran Andalusia Travel & Tours.',
  stat:{k:'Yuran (contoh)',v:'Percuma',d:'Terbuka kepada bakal jemaah umrah dan sesiapa yang ingin belajar.',f:'Sabtu · Dewan solat utama'},
  info:[['Penceramah','Ustaz Nurul Kamal bin Zulkanain, Imam Utama Masjid As-Siddiq'],['Anjuran','Andalusia Travel & Tours'],['Sesi sebelum ini','Ahad, 14 April 2024, 9 pagi – 12 tengah hari, anjuran Dhia Travel'],['Pertanyaan','Wakil jualan Seri Iskandar; nombor pada poster'],['Yuran (contoh)','Percuma']]},
 {k:'khas',t:'Solat Jumaat bersama PDRM',day:'Jumaat, 3 Mei 2024',iso:'2024-05-03',time:'Solat Jumaat',loc:'Dewan solat utama',sub:'Ketua Polis Daerah Perak Tengah',
  img:'assets/images/aktiviti-jumaat-pdrm-1200.webp',alt:'Jemaah Jumaat di dewan solat utama bersama pegawai PDRM',fb:'3 Mei 2024',
  desc:'Ketua Polis Daerah Perak Tengah bersama pegawai kanan dan anggota PDRM daerah Perak Tengah hadir berjemaah dan berucap kepada jemaah, mengeratkan hubungan polis dengan masyarakat.',
  info:[['Tetamu','Ketua Polis Daerah Perak Tengah, pegawai kanan dan anggota PDRM'],['Pengisian','Solat Jumaat berjemaah dan ucapan kepada jemaah'],['Tajuk ucapan (contoh)','Keselamatan komuniti dan pencegahan jenayah']]},
 {k:'kelas',t:'Kunjungan Tadika Genius Aulad',day:'Isnin, 29 April 2024',iso:'2024-04-29',time:'Pagi (contoh)',loc:'Dewan solat utama',sub:'Lawatan pembelajaran murid tadika',
  img:'assets/images/aktiviti-tadika-1200.webp',alt:'Murid tadika berbaju kuning duduk bersaf di dewan solat utama',fb:'29 April 2024',
  desc:'Murid Tadika Genius Aulad Seri Iskandar berkunjung untuk mengenali masjid dan berlatih bersedekah ke tabung. Masjid terbuka kepada lawatan tadika dan sekolah.',
  info:[['Peserta','Murid Tadika Genius Aulad Seri Iskandar bersama guru'],['Pengisian (contoh)','Adab di dalam masjid, cara berwuduk, solat dan bersedekah'],['Tempah lawatan (contoh)','Hubungi pejabat masjid sekurang-kurangnya dua minggu lebih awal']]},
 {k:'kuliah',t:'Kuliah Ramadan: Zuhur & Asar',day:'Sepanjang Ramadan 1445H',time:'Selepas Zuhur dan Asar',loc:'Dewan solat utama',sub:'Kitab Kelebihan Makkah dan 40 Hadis Puasa Ramadan',
  img:'assets/images/aktiviti-kuliah-ramadan-1200.webp',poster:'assets/images/aktiviti-kuliah-ramadan-poster.webp',alt:'Poster Moh Dengar Kuliah Ramadhan, kuliah Zuhur dan Asar sepanjang Ramadan',fb:'21 Mac 2024',
  desc:'Kuliah selepas solat Zuhur dan Asar setiap hari sepanjang Ramadan, membaca dua kitab bersama asatizah jemputan.',
  info:[['Kitab','Kelebihan Makkah & Keistimewaan Mendudukinya (Abu Sa‘id al-Hasan ibn Yasar al-Basri) dan 40 Hadith Mengenai Puasa Ramadan (Dr. Lukmanul Hakim al-Azhari)'],['Penceramah (contoh)','Tiga asatizah jemputan; nama akan dimaklumkan'],['Siaran langsung','Facebook Live, YouTube dan X'],['Sumbangan','Tabung Pengurusan Masjid As-Siddiq']]},
 {k:'khas',t:'Iftar Ramadan di masjid',day:'Setiap hari sepanjang Ramadan',time:'Menjelang Maghrib',loc:'Khemah perkarangan masjid',sub:'Terbuka kepada semua',
  img:'assets/images/aktiviti-iftar-1200.webp',alt:'Jemaah beratur mengambil juadah berbuka di bawah khemah perkarangan masjid',fb:'17 – 26 Mac 2024',
  hero:1,badge:'Ramadan 1445H',h:['Berbuka Bersama.','Mengeratkan Qariah.'],
  desc:'Juadah berbuka disediakan setiap hari sepanjang Ramadan di khemah perkarangan masjid, disusuli solat Maghrib berjemaah. Ditaja penyumbang dan infaq qariah.',
  stat:{k:'Juadah',v:'Percuma',d:'Disediakan katering dengan sumbangan orang ramai. Jemaah paling ramai Isnin hingga Khamis.',f:'Ramadan · Khemah perkarangan'},
  info:[['Juadah','Disediakan katering, ditaja penyumbang dan infaq qariah'],['Jemaah','Paling ramai Isnin hingga Khamis; berkurang Jumaat hingga Ahad'],['Infaq','Tabung Pengurusan Masjid As-Siddiq atau QR derma masjid'],['Tarikh','Ramadan 1445H (Mac – April 2024)']]},
 {k:'khas',t:'Kaunter zakat fitrah',day:'Ramadan 1445H',time:'Selepas Tarawih (contoh)',loc:'Masjid As-Siddiq, Billion dan Moreh 2.0',sub:'Kadar fitrah RM8, RM16 atau RM24',
  img:'assets/images/aktiviti-zakat-1200.webp',poster:'assets/images/aktiviti-zakat-poster.webp',alt:'Poster Kaunter Zakat dengan senarai amil bertauliah dan kadar fitrah',fb:'26 Mac 2024',
  desc:'Bayar zakat fitrah kepada amil bertauliah di kaunter masjid atau di dua kaunter berhampiran.',
  info:[['Kadar fitrah','RM8, RM16 atau RM24'],['Kaunter','Masjid As-Siddiq, Billion dan Moreh 2.0'],['Amil bertauliah','Imam Kamal, Imam Syafiq dan En. Abdullah Harun (Pak Lah); nombor pada poster'],['Waktu kaunter (contoh)','Selepas Tarawih, 9:30 – 11:00 malam']]},
 {k:'khas',t:'Tadarus Challenge (contoh)',day:'Sepanjang Ramadan',time:'Selepas Tarawih',loc:'Dewan solat utama',sub:'Khatam 30 juzuk bersama',link:'tadarus',sky:'night',
  hero:1,badge:'Program Ramadan (contoh)',h:['Satu Ramadan.','Tiga Puluh Juzuk.'],
  desc:'Khatamkan al-Quran sepanjang Ramadan, sendiri atau berkumpulan, dengan tadarus berjemaah setiap malam selepas Tarawih.',
  cta:['Lihat butiran & daftar','#tadarus'],cta2:['Jejak bacaan saya','#jejak'],
  stat:{k:'Sasaran khatam',v:'30',u:'juzuk',d:'Kira-kira satu juzuk sehari, dibaca bersama di dewan solat utama.',f:'Selepas Tarawih · Dewan utama'}}];
const TAB=[['all',['All','Semua']],['kuliah',['Kuliah','Kuliah']],['kelas',['Classes','Kelas']],['khas',['Special programmes','Program khas']]];
const CATN={kuliah:['Kuliah','Kuliah'],kelas:['Class','Kelas'],khas:['Special','Khas']};
let tab='all';
const icCal=ln('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),icClk=ln('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),icPin=ln('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>');
/* home page picture card. a.iso (last day, YYYY-MM-DD) adds the tag "Akan datang" or "Telah berlangsung" */
const when=a=>!a.iso?'':new Date(a.iso+'T23:59:59')<new Date()?'past':'next';
const hcard=(a,i)=>{const w=when(a),href=a.link?`#${a.link}`:'#aktiviti',d=a.link?'':` data-act="${ACT.indexOf(a)}"`;
 return `<li class="rv deal" style="--i:${i}"><a class="hcard" href="${href}"${d}><div class="art">${cardArt(a)}${w?`<span class="wtag ${w}">${w==='past'?'Telah berlangsung':'Akan datang'}</span>`:''}</div><div class="bd"><p class="when"><b>${L(a.day)}</b>${L(a.time)}</p><h3>${L(a.t)}</h3><p class="sub">${L(a.sub)}</p></div></a></li>`};
/* card picture: a.img (photo, 1200×900 webp recommended) with a.alt [EN, BM]; otherwise the drawn sky scene */
const cardArt=a=>{const u=safeImg(a.img);return u?`<img src="${esc(u)}" alt="${esc(L(a.alt||a.t))}" loading="lazy" decoding="async" width="600" height="450">`:scene(a.sky,'scene')};
const acard=(a,i)=>{const tagn=a.link?'a':'article',href=a.link?` href="#${a.link}"`:'';
 return `<li class="rv deal" data-k="${a.k}" style="--i:${i%3}"><${tagn} class="acard glass"${href}><div class="art">${cardArt(a)}<span class="badge tag"><i></i>${L(CATN[a.k])}</span></div><div class="bd"><h3>${L(a.t)}</h3><p class="mt"><span>${icCal}${L(a.day)}</span><span>${icClk}${L(a.time)}</span><span>${icPin}${L(a.loc)}</span></p><p class="note">${L(a.sub)}</p>${a.link?`<span class="go">${L(['View details','Lihat butiran'])} ${arrow}</span>`:`<button type="button" class="go" data-act="${ACT.indexOf(a)}" aria-label="Lihat butiran: ${esc(L(a.t))}">Lihat butiran ${arrow}</button>`}</div></${tagn}></li>`};
/* Tetingkap butiran aktiviti: poster asal (atau foto), maklumat penuh dan sumber Facebook. */
const ad=$('#actdlg');let adFrom=null;
const openAct=(i,from)=>{const a=ACT[i];if(!a)return;adFrom=from||null;
 const pic=safeImg(a.poster)||safeImg(a.img);
 const info=(a.info||[]).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
 $('#actbody').innerHTML=`${pic?`<figure class="adpic${a.poster?' poster':''}"><img src="${esc(pic)}" alt="${esc(L(a.alt||a.t))}" decoding="async"></figure>`:''}
  <div class="adtx"><p class="kat">${L(CATN[a.k])}</p><h2 id="ad-h">${esc(L(a.t))}</h2>
  <p class="mt"><span>${icCal}${esc(L(a.day))}</span><span>${icClk}${esc(L(a.time))}</span><span>${icPin}${esc(L(a.loc))}</span></p>
  ${a.desc?`<p class="ds">${esc(L(a.desc))}</p>`:''}${info?`<dl>${info}</dl>`:''}
  <div class="adbtn"><a class="btn ol" href="${wa('Assalamualaikum, saya ingin bertanya tentang: '+L(a.t))}" ${EXT}>Tanya di WhatsApp</a>${a.fb?`<a class="btn gl" href="${esc(SITE.social[0][4])}" ${EXT}>Hantaran asal di Facebook</a>`:''}</div>
  ${a.fb?`<p class="src">Sumber: hantaran Facebook Masjid As-Siddiq, ${esc(a.fb)}. Butiran bertanda (contoh) belum disahkan.</p>`:''}</div>`;
 ad.showModal();$('#adx').focus()};
$('#adx').addEventListener('click',()=>ad.close());
ad.addEventListener('click',e=>{if(e.target===ad)ad.close()});
ad.addEventListener('close',()=>{if(adFrom&&adFrom.isConnected)adFrom.focus()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;e.preventDefault();openAct(+b.dataset.act,b)});
/* Pages other than Home are built the first time they are opened (see route), which keeps the first load light. */
const built=new Set();
const drawAct=()=>{
 const mini=ACT.slice(0,4);$('#actmini').innerHTML=mini.map(hcard).join('');
 $('#act-eb').textContent=mini.every(a=>when(a)==='past')?'Telah dianjurkan':'Program terkini';
 reveal($('#actmini'));
 if(!built.has('v-aktiviti'))return;
 $('#tabs').innerHTML='<i class="pill-bg" aria-hidden="true"></i>'+TAB.map(([k,l])=>`<button type="button" data-k="${k}" aria-pressed="${k===tab}">${L(l)}</button>`).join('');
 $('#acts').innerHTML=ACT.map(acard).join('');
 reveal($('#acts'));
 /* also fires once at the start, and again when the font loads or the window changes */
 if('ResizeObserver' in window){const ro=new ResizeObserver(movePill);for(const b of $$('#tabs button'))ro.observe(b)}};
/* the gold background glides to the chosen filter; without it the chosen button is simply gold */
const movePill=()=>{const b=$('#tabs [aria-pressed=true]'),p=$('.pill-bg');if(!b||!b.offsetWidth)return;
 p.style.cssText=`width:${b.offsetWidth}px;height:${b.offsetHeight}px;transform:translate(${b.offsetLeft}px,${b.offsetTop}px)`;
 if(!$('#tabs').classList.contains('gliding')){void p.offsetWidth;$('#tabs').classList.add('gliding')}};
/* Filter: cards that stay slide to their new place, the others fade in. Positions are measured against the
   list, not the screen, because the page can get shorter and scroll while this happens. */
const EASE='cubic-bezier(.22,1,.36,1)';
const showTab=()=>{const list=$('#acts'),li=[...list.children],at=e=>{const o=list.getBoundingClientRect(),r=e.getBoundingClientRect();return[r.left-o.left,r.top-o.top]};
 const from=new Map(li.filter(e=>!e.hidden&&e.classList.contains('in')).map(e=>[e,at(e)]));
 for(const b of $$('#tabs button'))b.setAttribute('aria-pressed',b.dataset.k===tab);
 movePill();
 for(const e of li){e.getAnimations().forEach(a=>a.cancel());e.hidden=tab!=='all'&&e.dataset.k!==tab;if(!e.hidden)e.classList.add('in')}
 if(calm.matches||!list.animate)return;
 li.filter(e=>!e.hidden).forEach((e,i)=>{const f=from.get(e);
  if(f){const x=f[0]-e.offsetLeft,y=f[1]-e.offsetTop;if(Math.abs(x)+Math.abs(y)>1)e.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:560,easing:EASE})}
  else e.animate([{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],{duration:460,delay:Math.min(i,6)*40,easing:EASE,fill:'backwards'})})};
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.k===tab)return;tab=b.dataset.k;showTab()});

/* ---------- scroll reveal ---------- */
/* Elements with class "rv" fade and slide up as they enter the screen. The hiding CSS only applies under
   html.mo, which is set here, so nothing stays hidden if this script fails or motion is reduced. */
const io='IntersectionObserver' in window&&!calm.matches?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.classList.remove('pre');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08}):null;
if(io)document.documentElement.classList.add('mo');
const reveal=root=>{for(const e of root.querySelectorAll('.rv')){if(io&&!e.classList.contains('in'))io.observe(e);else e.classList.add('in')}};

/* ---------- AKTIVITI hero carousel ---------- */
/* Ikut lalai Bootstrap: 5 s setiap slaid, peralihan 0.6 s. AUTO = masa setiap slaid bertukar sendiri; HUMAN = masa tunggu selepas pengguna pilih slaid sendiri, kemudian kitaran AUTO bersambung. */
const HS=ACT.filter(a=>a.hero),AUTO=5000,HUMAN=8000;let DUR=AUTO;
let si=0,t0=performance.now(),held=false,userPause=calm.matches,raf=0,prog=0,swapT=0;
const icPause=ln('<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'),icPlay=ln('<path d="M7 5v14l12-7z"/>');
const drawSlides=()=>{if(!built.has('v-aktiviti'))return;
 $('#slidebgs').innerHTML=HS.map((a,i)=>`<div class="slidebg${i===si?' on':''}">${safeImg(a.bg||a.img)?`<img class="scene" src="${esc(safeImg(a.bg||a.img))}" alt="" decoding="async">`:scene(a.sky,'scene')}</div>`).join('');
 $('#slides').innerHTML=HS.map((a,i)=>{const s=a.stat;return `<div class="slide${i===si?' on':''}" role="group" aria-roledescription="${L(['slide','slaid'])}" aria-label="${i+1} / ${HS.length}: ${esc(L(a.t))}"${i===si?'':' inert'}>
  <div>
   <span class="badge" data-a style="--d:0"><i></i>${L(a.badge)}</span>
   <h2 class="hhead" data-a style="--d:1"><span>${L(a.h[0])}</span><span class="acc">${L(a.h[1])}</span></h2>
   <p class="hdesc" data-a style="--d:2">${L(a.desc)}</p>
   <div class="hcta" data-a style="--d:3">${a.cta?`<a class="btn pill amb" href="${a.cta[1]}">${L(a.cta[0])}${ln('<path d="M5 12h14M13 6l6 6-6 6"/>')}</a>`:`<button type="button" class="btn pill amb" data-act="${ACT.indexOf(a)}">Lihat butiran${ln('<path d="M5 12h14M13 6l6 6-6 6"/>')}</button>`}${a.cta2?`<a class="btn pill gho" href="${a.cta2[1]}">${L(a.cta2[0])}</a>`:`<a class="btn pill gho" href="${wa(L(['Assalamualaikum, I would like to ask about: ','Assalamualaikum, saya ingin bertanya tentang: '])+L(a.t))}" ${EXT}>${L(['Ask on WhatsApp','Tanya di WhatsApp'])}</a>`}</div>
  </div>
  <div class="gcard" data-a style="--d:2"><p class="gk">${L(s.k)}</p><p class="gbig">${L(s.v)}${s.u?`<small>${L(s.u)}</small>`:''}</p><p class="gdesc">${L(s.d)}</p><p class="gfoot">${L(s.f)}</p></div>
 </div>`}).join('');
 $('#dots').innerHTML=HS.map((a,i)=>`<button type="button" aria-label="${esc(L(a.t))}" aria-current="${i===si}"><i></i></button>`).join('');
 drawCtl()};
const drawCtl=()=>{const p=$('#cpause');p.innerHTML=userPause?icPlay:icPause;p.setAttribute('aria-label',userPause?L(['Play slideshow','Mainkan slaid']):L(['Pause slideshow','Jeda slaid']));
 $('#ccount').innerHTML=`<b>${String(si+1).padStart(2,'0')}</b> / ${String(HS.length).padStart(2,'0')}`;
 $('#slides').setAttribute('aria-live',userPause?'polite':'off');
 $('#car').setAttribute('aria-label',L(['Featured activities','Aktiviti sorotan']));
 $('#dots').setAttribute('aria-label',L(['Choose a slide','Pilih slaid']));
 $('#cprev').setAttribute('aria-label',L(['Previous slide','Slaid sebelum']));$('#cnext').setAttribute('aria-label',L(['Next slide','Slaid seterusnya']))};
const go=n=>{const N=HS.length;n=(n%N+N)%N;if(n===si)return;
 const sl=$$('#slides .slide'),bg=$$('#slidebgs .slidebg'),old=sl[si];
 old.classList.remove('on');old.classList.add('out');old.inert=true;clearTimeout(swapT);
 for(const x of sl)if(x!==old)x.classList.remove('out');
 swapT=setTimeout(()=>old.classList.remove('out'),600);
 bg[si].classList.remove('on');si=n;bg[si].classList.add('on');
 const nw=sl[si];nw.inert=false;void nw.offsetWidth;nw.classList.add('on');
 $$('#dots button').forEach((b,i)=>{b.setAttribute('aria-current',i===si);b.style.setProperty('--p',0)});
 t0=performance.now();prog=0;DUR=AUTO;drawCtl()};
const pick=n=>{go(n);t0=performance.now();prog=0;DUR=HUMAN};
const live=()=>cur==='v-aktiviti'&&document.visibilityState==='visible';
const loop=now=>{raf=requestAnimationFrame(loop);
 if(!live())return;
 if(userPause||held||ad.open){t0=now-prog*DUR;return}
 prog=Math.min(1,(now-t0)/DUR);const d=$$('#dots button')[si];if(d)d.style.setProperty('--p',prog);
 if(prog>=1)go(si+1)};
$('#dots').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick([...b.parentNode.children].indexOf(b))});
$('#cprev').addEventListener('click',()=>pick(si-1));$('#cnext').addEventListener('click',()=>pick(si+1));
$('#cpause').addEventListener('click',()=>{userPause=!userPause;drawCtl();if(!userPause){t0=performance.now()-prog*DUR}});
const car=$('#car');
/* hold only while keyboard focus is on a link inside a slide, so it never moves away under the reader */
car.addEventListener('focusin',e=>{held=!!e.target.closest('.slide')});car.addEventListener('focusout',e=>{if(!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('#car .slide')))held=false});
car.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;if(e.key==='ArrowRight'){pick(si+1);e.preventDefault()}else if(e.key==='ArrowLeft'){pick(si-1);e.preventDefault()}});
let px=null;car.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')px=e.clientX});
car.addEventListener('pointerup',e=>{if(px===null)return;const dx=e.clientX-px;px=null;if(Math.abs(dx)>50)pick(si+(dx<0?1:-1))});
car.addEventListener('pointercancel',()=>px=null);
calm.addEventListener?.('change',()=>{if(calm.matches){userPause=true;drawCtl()}});

/* Tadarus reading tracker (stored on this device) */
const JK='mas-tadarus';let juz=[];try{juz=JSON.parse(localStorage.getItem(JK)||'[]').filter(n=>n>=1&&n<=30)}catch(e){}
const saveJ=()=>{try{localStorage.setItem(JK,JSON.stringify(juz))}catch(e){}};
const drawJuz=()=>{$('#juz').innerHTML=Array.from({length:30},(_,i)=>`<button type="button" data-j="${i+1}" aria-pressed="${juz.includes(i+1)}" aria-label="${L(['Juz ','Juzuk '])+(i+1)}">${i+1}</button>`).join('');
 const n=juz.length;$('#jn').textContent=n;$('#jbar').style.width=(n/30*100)+'%';$('#jbarw').setAttribute('aria-valuenow',n)};
$('#juz').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const j=+b.dataset.j;
 juz=juz.includes(j)?juz.filter(x=>x!==j):[...juz,j];saveJ();drawJuz();$(`#juz [data-j="${j}"]`).focus();
 if(juz.length===30)toast(L(['Khatam! May Allah accept your reading.','Khatam! Semoga Allah menerima bacaan anda.']))});
$('#jreset').addEventListener('click',()=>{if(!juz.length)return;if(confirm(L(['Clear your reading record on this device?','Padam rekod bacaan anda dalam peranti ini?']))){juz=[];saveJ();drawJuz()}});

/* e-khairat */
const K=[['<path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M10 21v-6h4v6"/>',['Funeral management','Pengurusan jenazah'],['Bathing, shrouding and prayer handled by the mosque team.','Mandi, kafan dan solat jenazah diuruskan oleh petugas masjid.']],
['<rect x="1" y="7" width="15" height="10" rx="1"/><path d="M16 10h4l3 3v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',['Hearse service','Perkhidmatan van jenazah'],['Transport to the burial ground within the district.','Pengangkutan ke tanah perkuburan dalam daerah.']],
['<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',['Burial costs','Kos pengebumian'],['Plot, kain kafan and gravedigging covered by the fund.','Lot kubur, kain kafan dan penggalian kubur ditanggung oleh tabung.']],
['<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',['Family cover','Perlindungan keluarga'],['Spouse, children and listed parents included.','Termasuk pasangan, anak-anak dan ibu bapa yang didaftarkan.']]];
const drawK=()=>{$('#covers').innerHTML=K.map(([p,b,t])=>`<li><i>${ln(p)}</i><b>${L(b)}</b><span>${L(t)}</span></li>`).join('')};

/* QR: official image from SITE.qrImage, else a sample pattern (not a real code) */
let qrSvg='';
{let s=7,r=()=>(s=(s*9301+49297)%233280)/233280,c='';const f=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#1b2110"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#1b2110"/>`;
for(let y=0;y<29;y++)for(let x=0;x<29;x++){const fz=(x<8&&y<8)||(x>20&&y<8)||(x<8&&y>20);if(!fz&&r()>.52)c+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
qrSvg=`<rect width="29" height="29" fill="#fff"/><g fill="#1b2110">${c}</g>${f(0,0)}${f(22,0)}${f(0,22)}<rect x="11" y="11" width="7" height="7" rx="1.5" fill="#536B2B"/>`}
const qrEl=()=>SITE.qrImage?`<img src="${esc(safe(SITE.qrImage))}" alt="${L(['Masjid As-Siddiq donation QR code','Kod QR derma Masjid As-Siddiq'])}">`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29" shape-rendering="crispEdges" role="img" aria-label="${L(['Sample QR code, not a real payment code','Kod QR contoh, bukan kod pembayaran sebenar'])}">${qrSvg}</svg>`;
const drawQR=()=>{const s=$('#qrslot');s.querySelector('svg,img').outerHTML=qrEl();$('#qrbigslot').innerHTML=qrEl()};
const dlQR=()=>{const a=document.createElement('a');
 if(SITE.qrImage){a.href=SITE.qrImage;a.download='qr-derma-masjid-as-siddiq'}
 else{const url=URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29" width="580" height="580" shape-rendering="crispEdges">${qrSvg}</svg>`],{type:'image/svg+xml'}));a.href=url;a.download='qr-derma-masjid-as-siddiq.svg';setTimeout(()=>URL.revokeObjectURL(url),4000)}
 document.body.append(a);a.click();a.remove();toast(L(['QR code downloaded','Kod QR dimuat turun']))};
const dlg=$('#qrdlg');
$('#qrbig').addEventListener('click',()=>dlg.showModal());
$('#qrx').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
$('#qrdl').addEventListener('click',dlQR);$('#qrdl2').addEventListener('click',dlQR);
const copy=async(t,msg)=>{try{await navigator.clipboard.writeText(t);toast(L(msg))}catch(e){toast(L(['Copy not allowed here: ','Tidak dapat menyalin di sini: '])+t)}};
$('#copyacct').addEventListener('click',()=>copy(SITE.account.replace(/\s/g,''),['Account number copied','Nombor akaun disalin']));

/* feedback form (embedded; the official Google Form opens in a new tab) */
const fwrap=$('#fwrap'),formHTML=fwrap.innerHTML;let sent=null;
const drawDone=()=>{fwrap.innerHTML=`<div class="done" tabindex="-1">${ln('<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>')}<h3>${L(['Thank you. Your '+sent.t[0].toLowerCase()+' was received.','Terima kasih. '+sent.t[1]+' anda telah diterima.'])}</h3><p class="note">${L(['Reference number','Nombor rujukan'])}</p><code>${sent.ref}</code><p style="color:var(--mute);max-width:40ch">${L(['The committee replies within 3 working days. Quote this number if you follow up on WhatsApp.','Jawatankuasa akan membalas dalam tempoh 3 hari bekerja. Nyatakan nombor ini jika anda bertanya lanjut di WhatsApp.'])}</p><button class="btn line" type="button" id="again">${L(['Send another','Hantar lagi'])}</button></div>`;
 $('#again').addEventListener('click',()=>{sent=null;fwrap.innerHTML=formHTML;bindForm();$('#fmsg').focus()})};
const TY={Complaint:['Complaint','Aduan'],Suggestion:['Suggestion','Cadangan'],Enquiry:['Enquiry','Pertanyaan']};
const bindForm=()=>$('#form').addEventListener('submit',e=>{e.preventDefault();
 const msg=$('#fmsg'),er=$('#fmsg-e');
 if(msg.value.trim().length<10){msg.setAttribute('aria-invalid','true');er.textContent=L(['Please write at least 10 characters so we can understand the issue.','Sila tulis sekurang-kurangnya 10 aksara supaya kami faham perkara yang dimaksudkan.']);msg.focus();return}
 msg.removeAttribute('aria-invalid');er.textContent='';
 const b=$('#fsend');b.disabled=true;b.textContent=L(['Sending…','Menghantar…']);
 const tv=document.querySelector('input[name=type]:checked').value;
 const ref=MAS.addComplaint?MAS.addComplaint({type:['Complaint','Suggestion','Enquiry'].indexOf(tv),cat:$('#fcat').selectedIndex,name:$('#fname').value.trim(),phone:$('#fphone').value.trim(),msg:msg.value.trim()}):'AD-'+new Date().getFullYear()+'-'+String(Math.floor(Math.random()*9000)+1000);
 sent={t:TY[tv],ref};
 setTimeout(()=>{drawDone();fwrap.querySelector('.done').focus()},700);
});
bindForm();

/* social media */
const drawSoc=()=>{$('#sgrid').innerHTML=SITE.social.map(([k,n,,d,u])=>`<li><a href="${safe(u)}" ${EXT}><span class="si">${ic(k)}</span><b>${n}</b><small>${L(d)}</small></a></li>`).join('')};

/* ---------- gallery + lightbox ----------
   Photos come from SITE.gallery. Thumbnails load lazily (600w/1200w); the lightbox shows the 1200w file.
   Keyboard: Enter/Space opens, ←/→ move, Esc closes and returns focus to the photo you opened. */
const gsrc=(g,w)=>`assets/images/${String(g.img).replace(/[^\w-]/g,'')}-${w}.webp`;
const drawGal=()=>{
 $('#gal').innerHTML=SITE.gallery.map((g,i)=>`<li class="rv" style="--i:${i%5}"><button type="button" class="gi" data-i="${i}"><img src="${gsrc(g,600)}" srcset="${gsrc(g,600)} 600w, ${gsrc(g,1200)} 1200w" sizes="${i?'(max-width: 900px) 50vw, 290px':'(max-width: 900px) 100vw, 600px'}" width="1200" height="900" loading="lazy" decoding="async" alt="${esc(L(g.alt))}"><span class="cap" aria-hidden="true">${esc(L(g.alt))}</span><span class="sr">${L([' (open larger view)',' (buka paparan besar)'])}</span></button></li>`).join('');
 reveal($('#gal'));
 if(lb.open)lbShow(gi)};
const lb=$('#lb');let gi=0,lbFrom=null,lbx=null;
const lbShow=i=>{const N=SITE.gallery.length;gi=(i%N+N)%N;const g=SITE.gallery[gi],im=$('#lbimg');
 im.src=gsrc(g,1200);im.alt=L(g.alt);$('#lbcap').textContent=L(g.alt);$('#lbcount').textContent=`${gi+1} / ${N}`;
 new Image().src=gsrc(SITE.gallery[(gi+1)%N],1200)};          /* warm up the next photo */
$('#gal').addEventListener('click',e=>{const b=e.target.closest('.gi');if(!b)return;lbFrom=b;lbShow(+b.dataset.i);lb.showModal();$('#lbx').focus()});
$('#lbprev').addEventListener('click',()=>lbShow(gi-1));$('#lbnext').addEventListener('click',()=>lbShow(gi+1));
$('#lbx').addEventListener('click',()=>lb.close());
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){lbShow(gi+1);e.preventDefault()}else if(e.key==='ArrowLeft'){lbShow(gi-1);e.preventDefault()}});
lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('lbfig'))lb.close()});
lb.addEventListener('close',()=>{if(lbFrom)lbFrom.focus()});
lb.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')lbx=e.clientX});
lb.addEventListener('pointerup',e=>{if(lbx===null)return;const dx=e.clientX-lbx;lbx=null;if(Math.abs(dx)>50)lbShow(gi+(dx<0?1:-1))});

/* ---------- AJK MASJID: organisation tree ---------- */
/* stand-in portrait: songkok for men, tudung for women; replaced by SITE photo URLs when given */
const TUD=['#2e4a3c','#4a3a5c','#3d5566','#6a3f45'];
const face=(g,k=0)=>g==='f'
 ?`<svg viewBox="0 0 100 102" aria-hidden="true" focusable="false"><path d="M6 102c2-20 16-30 44-30s42 10 44 30z" fill="${TUD[k%4]}"/><path d="M50 18c-17 0-23 14-23 28 0 14 6 26-3 40h52c-9-14-3-26-3-40 0-14-6-28-23-28z" fill="${TUD[k%4]}"/><path d="M50 18c-17 0-23 14-23 28 0 14 6 26-3 40h52c-9-14-3-26-3-40 0-14-6-28-23-28z" fill="#000" opacity=".12"/><ellipse cx="50" cy="47" rx="12" ry="15" fill="#a3825a"/></svg>`
 :`<svg viewBox="0 0 100 102" aria-hidden="true" focusable="false"><path d="M8 102c2-20 16-30 42-30s40 10 42 30z" fill="#1e3027"/><path d="M42 60h16v16H42z" fill="#94754f"/><ellipse cx="50" cy="46" rx="15" ry="18" fill="#a3825a"/><path d="M35 36c0-7 1-12 3-14h24c2 2 3 7 3 14z" fill="#12180f"/><path d="M38 72l12 14 12-14" fill="none" stroke="#c9b27c" stroke-width="2"/></svg>`;
const tick2=ln('<path d="M20 6 9 17l-5-5"/>');
let fk=0;
const pcard=(p,cls='',i=0)=>`<div class="pc ${cls}" style="--i:${i}"><div class="ph">${safeImg(p.photo)?`<img src="${esc(safeImg(p.photo))}" alt="${esc(L(['Photo of ','Gambar ']))+esc(p.n)}" loading="lazy" decoding="async" width="600" height="600">`:face(p.g,p.g==='f'?fk++:0)}<span class="vf">${tick2}</span></div><div class="np"><small>${esc(L(p.r))}</small><b>${esc(p.n)}</b></div></div>`;
const node=(p,lv,i)=>`<li style="--lv:${lv}">${p.group
 ?`<div class="tgrp"><b>${esc(L(p.group))}</b><div class="gg">${p.c.map((c,j)=>pcard(c,'sm',j)).join('')}</div></div>`
 :pcard(p,lv===0?'lead':'',i)+(p.c?`<ul style="--lv:${lv+1}">${p.c.map((c,j)=>node(c,lv+1,j)).join('')}</ul>`:'')}</li>`;
const drawAJK=()=>{fk=0;if(built.has('v-ajk')){const t=$('#tree');t.innerHTML=`<ul>${node(SITE.ajk,0,0)}</ul>`;t.setAttribute('aria-label',L(['Organisation chart','Carta organisasi']));
 $('#offs').innerHTML=SITE.officers.map((p,i)=>`<li>${pcard(p,'sm',i)}</li>`).join('')}
 const ppl=[SITE.ajk,SITE.ajk.c[0],...SITE.ajk.c[0].c.slice(0,2)];fk=0;
 $('#faces').innerHTML=ppl.map(p=>`<span>${safeImg(p.photo)?`<img src="${esc(safeImg(p.photo))}" alt="" loading="lazy" width="96" height="96">`:face(p.g,p.g==='f'?fk++:0)}</span>`).join('')};
const armTree=()=>{const t=$('#tree');if(!io||t.dataset.armed)return;t.dataset.armed=1;t.classList.add('pre');io.observe(t)};

/* page router: Utama, Aktiviti (+ Tadarus Challenge), AJK Masjid, Aduan (FR-05) */
const VIEWS={aktiviti:'v-aktiviti',tadarus:'v-tadarus',ajk:'v-ajk',aduan:'v-aduan'};
const NAVOF={tadarus:'aktiviti',jejak:'aktiviti',jadual:'aktiviti'};
const TITLE={'v-home':['Home','Utama'],'v-aktiviti':['Activities','Aktiviti'],'v-tadarus':['Tadarus Challenge','Tadarus Challenge'],'v-ajk':['Committee','AJK Masjid'],'v-aduan':['Suggestions/Complaints','Cadangan/Aduan']};
let cur=null;
const route=()=>{const h=decodeURIComponent(location.hash.slice(1));
 if(/^admin/.test(h))return;
 let v=VIEWS[h],target=null;
 if(!v){target=h&&document.getElementById(h);const host=target&&target.closest('.view');v=host?host.id:'v-home';if(target===host)target=null}
 const first=cur===null,changed=v!==cur;cur=v;
 if(!built.has(v)){built.add(v);if(v==='v-aktiviti'){drawAct();drawSlides()}else if(v==='v-ajk')drawAJK()}
 for(const e of $$('.view'))e.hidden=e.id!==v;
 const navKey=NAVOF[h]||Object.keys(VIEWS).find(k=>VIEWS[k]===v&&k!=='tadarus')||(v==='v-tadarus'?'aktiviti':'utama');
 for(const a of $$('#links a'))a.dataset.r===navKey?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 document.title=(v==='v-home'?'':L(TITLE[v])+' · ')+'Masjid As-Siddiq';
 if(v==='v-aktiviti'&&changed){t0=performance.now();prog=0;const s=$$('#slides .slide')[si];if(s){s.classList.remove('on');void s.offsetWidth;s.classList.add('on')}}
 if(v==='v-ajk')requestAnimationFrame(armTree);
 /* Jumping to a section: first render every home section (they use CSS content-visibility to save
    work on load), otherwise heights are only estimates and the jump lands in the wrong place. */
 if(target){document.documentElement.classList.add('cv-all');requestAnimationFrame(()=>target.scrollIntoView())}
 else if(changed||h==='utama'||h===''){scrollTo(0,0);if(changed&&v!=='v-home'){const t=$('#'+v+' h1');t&&t.focus({preventScroll:true})}}
 /* replay the title entrance when switching pages (the first load plays it already) */
 if(changed&&!first)for(const e of $$('#'+v+' .mega,#'+v+' .tagline')){e.style.animation='none';void e.offsetWidth;e.style.animation=''}
};
addEventListener('hashchange',route);

/* first render of the script-drawn parts */
const drawAll=()=>{
 $('.nbar').setAttribute('aria-label',L(['Main menu','Menu utama']));
 $('.quick').setAttribute('aria-label',L(['Quick access','Akses pantas']));
 $('#tabs').setAttribute('aria-label',L(['Filter activities','Tapis aktiviti']));
 $('#mapf').title=L(['Map of Masjid As-Siddiq','Peta lokasi Masjid As-Siddiq']);
 for(const n of $$('.pcrumb'))n.setAttribute('aria-label',L(['Breadcrumb','Laluan halaman']));
 setA('#khwa',wa(L(['Assalamualaikum, I would like to ask about e-Khairat.','Assalamualaikum, saya ingin bertanya tentang e-Khairat.'])));
 setA('#tdwa',wa(L(['Assalamualaikum, I have a question about the Tadarus Challenge.','Assalamualaikum, saya ada soalan tentang Tadarus Challenge.'])));
 tick.force=1;drawDate();tick();drawPtNote();drawAnn();drawAct();drawSlides();drawJuz();drawK();drawQR();drawSoc();drawGal();drawAJK();
 if(cur)document.title=(cur==='v-home'?'':L(TITLE[cur])+' · ')+'Masjid As-Siddiq';
 MAS.hooks.forEach(f=>f())};
/* Admin portal script: loaded at once for #admin… pages, otherwise when the browser is idle after the
   page has loaded (it also receives messages from the feedback form, see MAS.addComplaint). */
const loadAdmin=()=>{if(MAS.adminLoaded)return;MAS.adminLoaded=1;const s=document.createElement('script');s.src='assets/js/admin.js';document.head.append(s)};
const isAdminHash=()=>/^#admin/.test(location.hash);
if(isAdminHash())loadAdmin();
else addEventListener('load',()=>('requestIdleCallback' in window?requestIdleCallback(loadAdmin,{timeout:4000}):setTimeout(loadAdmin,2000)));
addEventListener('hashchange',()=>{if(isAdminHash())loadAdmin()});
drawAll();
reveal(document);
route();
setInterval(tick,1000);
raf=requestAnimationFrame(loop);
}
