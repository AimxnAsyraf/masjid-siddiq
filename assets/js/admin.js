/* Masjid As-Siddiq · admin portal (AJK). Front-end prototype only: no real sign-in, data resets on reload.
   Moved unchanged from index.html. It reads the language and logo from window.MAS (set by site.js). */
{
const MAS=window.MAS;MAS.logo=MAS.logo||document.querySelector('.brand .plate img').src;
const $=s=>document.querySelector(s);
const L=x=>Array.isArray(x)?x[MAS.lang==='ms'?1:0]:x;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ico=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={
dash:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
rcpt:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
bank:'<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',
out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
eyeoff:'<path d="M17.9 17.9A10 10 0 0 1 12 19c-6.5 0-10-7-10-7a18 18 0 0 1 4.1-5.1M9.9 4.2A9 9 0 0 1 12 4c6.5 0 10 7 10 7a18 18 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M2 2l20 20"/>',
search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
alert:'<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
minus:'<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/>',
dot:'<circle cx="12" cy="12" r="4" fill="currentColor"/>',
menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',
up:'<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',dn:'<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
clip:'<path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>',
back:'<path d="M19 12H5M12 19l-7-7 7-7"/>',
wa:'<path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z"/>',
inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>'};
const loc=()=>MAS.lang==='ms'?'ms-MY':'en-MY';
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const fd=s=>!s?'—':pd(s).toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'});
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today=ymd(new Date());
const rm=(n,dp=2)=>(n<0?'−':'')+'RM '+Math.abs(n).toLocaleString('en-MY',{minimumFractionDigits:dp,maximumFractionDigits:dp});
const kfmt=n=>n>=1000?'RM '+(n/1000).toLocaleString('en-MY',{maximumFractionDigits:1})+'k':'RM '+n;
let seed=20261216;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const pick=a=>a[Math.floor(rnd()*a.length)];const rint=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2400)};
const ME={name:'Puan Aminah',role:['Treasurer','Bendahari']};
const STAFF=['Haji Rahman','Ustaz Hakim','Encik Faizal','Puan Aminah','Encik Rahim'];
const MONTHS=[7,8,9,10,11,12];
const mname=m=>new Date(2026,m-1,1).toLocaleDateString(loc(),{month:'short'});

/* ---------- sample data ---------- */
const QST={aktif:[['Active','Aktif'],'c-ok','check'],tunggak:[['Overdue','Tertunggak'],'c-warn','clock'],tidak:[['Inactive','Tidak aktif'],'c-neu','minus']};
const MN=['Ahmad','Mohd Faizal','Azman','Rosli','Hafiz','Kamarul','Zulkifli','Ismail','Shahrul','Nordin','Abdul Rahim','Firdaus','Amirul','Hamid','Khairul','Saiful','Roslan','Jamal'];
const FN=['Aminah','Rohani','Salmah','Norliza','Fatimah','Zainab'];
const PN=['Abdullah','Ismail','Hassan','Omar','Yusof','Ibrahim','Razak','Salleh','Mahmud','Daud','Sulaiman','Hamzah'];
const Q=Array.from({length:48},(_,i)=>{const f=rnd()<.14,st=rnd(),status=st<.76?'aktif':st<.92?'tunggak':'tidak';
 const y=status==='aktif'?2026:status==='tunggak'?2025:pick([2023,2024]),m=status==='aktif'?rint(1,11):rint(1,12),z=pick(['A','B','C','D']);
 return{id:'Q-'+(1101+i),name:(f?pick(FN)+' binti ':pick(MN)+' bin ')+pick(PN),ic:`${rint(55,95)}${String(rint(1,12)).padStart(2,'0')}${String(rint(1,28)).padStart(2,'0')}-${pick(['10','14','08','01'])}-${rint(1000,9999)}`,
 phone:`01${rint(1,9)}-555 ${rint(1000,9999)}`,zone:z,deps:rint(0,6),status,paid:`${y}-${String(m).padStart(2,'0')}-${String(rint(1,28)).padStart(2,'0')}`,joined:rint(2008,2025),addr:`No. ${rint(1,120)}, Jalan Siddiq ${rint(1,12)}`}});
const TYPES=[['Complaint','Aduan'],['Suggestion','Cadangan'],['Enquiry','Pertanyaan']];
const CATS=[['Facilities & cleanliness','Kemudahan & kebersihan'],['Parking & traffic','Parkir & trafik'],['Programmes & classes','Program & kelas'],['e-Khairat','e-Khairat'],['Finance & donations','Kewangan & derma'],['Other','Lain-lain']];
const PRI=[[['High','Tinggi'],'c-bad','alert'],[['Medium','Sederhana'],'c-warn','dot'],[['Low','Rendah'],'c-neu','minus']];
const CST=[[['New','Baru'],'c-info','inbox'],[['In progress','Dalam tindakan'],'c-warn','clock'],[['Resolved','Selesai'],'c-ok','check']];
const C=[['0412','2026-12-15',0,0,'Paip air di tempat wuduk lelaki bocor sejak dua hari. Lantai licin dan berbahaya untuk warga emas.',0,0,-1,'Encik Rahim','012-555 0192'],
['0411','2026-12-14',0,1,'Kenderaan diletakkan menghalang pintu pagar utama semasa solat Jumaat.',0,1,2,'','013-555 2210'],
['0410','2026-12-13',1,2,'Cadangkan kelas tajwid untuk remaja pada hujung minggu.',2,0,-1,'Nur Aisyah',''],
['0409','2026-12-12',2,3,'Bagaimana cara menambah ibu mertua sebagai tanggungan e-Khairat?',1,1,3,'Hafiz','017-555 8841'],
['0408','2026-12-10',0,0,'Lampu di tempat letak kereta belakang tidak menyala.',1,2,2,'',''],
['0407','2026-12-08',0,0,'Penghawa dingin di ruang solat wanita kurang sejuk.',1,1,2,'Puan Rohani','019-555 3307'],
['0406','2026-12-05',1,4,'Sediakan resit digital untuk derma DuitNow.',2,2,3,'',''],
['0405','2026-12-03',2,5,'Boleh tempah dewan untuk majlis akad nikah pada bulan Januari?',2,2,2,'Amirul','011-555 6620'],
['0404','2026-11-28',0,0,'Tandas wanita kehabisan sabun.',2,2,4,'',''],
['0403','2026-11-25',0,5,'Pembesar suara terlalu kuat waktu Subuh.',1,2,1,'',''],
['0402','2026-11-20',1,2,'Adakan program gotong-royong bersama belia.',2,2,-1,'',''],
['0401','2026-11-18',0,0,'Karpet ruang solat utama perlu dicuci.',1,1,4,'','']].map(([n,date,type,cat,msg,pri,st,who,name,phone])=>({id:'AD-2026-'+n,date,type,cat,msg,pri,st,who,name,phone,notes:[]}));
const INC={jumaat:['Friday collection','Tabung Jumaat'],derma:['Online donations','Derma DuitNow'],khairat:['e-Khairat contributions','Caruman e-Khairat'],sewa:['Hall rental','Sewa dewan'],lain:['Other income','Pendapatan lain']};
const EXP={utiliti:['Utilities','Utiliti'],elaun:['Allowances','Elaun imam, bilal & siak'],selenggara:['Maintenance','Penyelenggaraan'],program:['Programmes','Program & aktiviti'],bersih:['Cleaning','Kebersihan'],asnaf:['Welfare (asnaf)','Bantuan asnaf'],khairat_k:['Khairat payouts','Bayaran khairat kematian'],admin:['Administration','Pentadbiran']};
const KST=[[['Pending','Menunggu'],'c-warn','clock'],[['Approved','Diluluskan'],'c-ol','check'],[['Paid','Dibayar'],'c-ok','check'],[['Rejected','Ditolak'],'c-bad','x']];
const K=[['118','2026-12-15','Encik Faizal',['Secretary','Setiausaha'],'Lampu LED tempat letak kereta','selenggara',486,1,0],
['117','2026-12-14','Ustaz Hakim',['Chief imam','Imam besar'],'Saguhati penceramah ceramah perdana 21 Dis','program',800,1,0],
['116','2026-12-12','Puan Rohani',['Women\'s bureau','Biro wanita'],'Bahan mentah iftar Khamis','program',1250,1,0],
['115','2026-12-11','Encik Rahim',['Cleaning bureau','Biro kebersihan'],'Bahan pencuci & sabun tandas','bersih',312.4,1,0],
['114','2026-12-10','Encik Faizal',['Secretary','Setiausaha'],'Alat tulis pejabat','admin',98.5,0,0],
['113','2026-12-06','Aircond Jaya Enterprise',['Contractor','Kontraktor'],'Servis penghawa dingin ruang solat wanita','selenggara',1850,1,1],
['112','2026-12-04','Ustaz Ahmad',['Teacher','Tenaga pengajar'],'Elaun kuliah Maghrib (November)','elaun',600,1,2,'2026-12-08'],
['111','2026-12-02','Biro Belia',['Youth bureau','Biro belia'],'Sewaan khemah gotong-royong','program',450,1,2,'2026-12-05'],
['110','2026-11-28','Encik Rahim',['Cleaning bureau','Biro kebersihan'],'Paip & aksesori tempat wuduk','selenggara',265.8,0,3,'','Tiada resit asal; sila kemukakan semula.'],
['109','2026-11-24','Puan Rohani',['Women\'s bureau','Biro wanita'],'Cenderahati program wanita','program',380,1,2,'2026-11-27']]
 .map(([n,date,who,role,purpose,cat,amt,receipt,st,paid,reason])=>({id:'TB-2026-'+n,date,who,role,purpose,cat,amt,receipt:!!receipt,st,paid:paid||'',reason:reason||''}));
/* ledger */
const OPEN=158240;let txn=0;const T=[];
const addT=(date,io,cat,amt,desc,ref)=>{T.push({id:'TX-'+String(++txn).padStart(4,'0'),date,io,cat,amt:Math.round(amt*100)/100,desc,ref:ref||''})};
const D2=(m,d)=>`2026-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
for(const m of MONTHS){const max=m===12?14:new Date(2026,m,0).getDate();const ok=d=>d<=max;
 for(let d=1;d<=max;d++)if(new Date(2026,m-1,d).getDay()===5)addT(D2(m,d),'in','jumaat',rint(380,560)*10,['Friday collection','Kutipan tabung Jumaat']);
 for(const d of[8,22])if(ok(d))addT(D2(m,d),'in','derma',rint(1500,3800)+rint(0,99)/100,['DuitNow donations','Derma DuitNow']);
 addT(D2(m,3),'in','khairat',(m===12?rint(40,60):rint(8,30))*50,['e-Khairat contributions','Caruman e-Khairat']);
 if(rnd()<.7)addT(D2(m,rint(1,max)),'in','sewa',rint(3,8)*100,['Hall rental','Sewa dewan']);
 addT(D2(m,5),'out','bersih',600,['Cleaning contract','Kontrak kebersihan']);
 addT(D2(m,10),'out','utiliti',rint(2200,2900)+rint(0,99)/100,['Electricity bill','Bil elektrik']);
 addT(D2(m,12),'out','utiliti',rint(280,420)+rint(0,99)/100,['Water bill','Bil air']);
 if(ok(28))addT(D2(m,28),'out','elaun',4500,['Imam, bilal & siak allowances','Elaun imam, bilal & siak']);
 if(ok(20))addT(D2(m,20),'out','asnaf',rint(15,30)*100,['Monthly asnaf aid','Bantuan bulanan asnaf']);
 for(let i=rint(1,2);i--;)addT(D2(m,rint(1,max)),'out','selenggara',rint(300,2500),['Repairs & upkeep','Baik pulih & penyelenggaraan']);
 for(let i=rint(1,3);i--;)addT(D2(m,rint(1,max)),'out','program',rint(400,2000),['Programme costs','Kos program']);
 for(let i=rint(0,2);i--;)addT(D2(m,rint(1,max)),'out','khairat_k',1200,['Khairat death payout','Bayaran khairat kematian']);
 addT(D2(m,rint(1,max)),'out','admin',rint(80,300),['Office supplies','Bekalan pejabat']);}
for(const k of K)if(k.st===2)addT(k.paid,'out',k.cat,k.amt,[k.purpose,k.purpose],k.id);
const sortT=()=>T.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.id<b.id?-1:1);sortT();
const balance=()=>T.reduce((s,t)=>s+(t.io==='in'?t.amt:-t.amt),OPEN);
const monthly=()=>MONTHS.map(m=>{const p=`2026-${String(m).padStart(2,'0')}`,r=T.filter(t=>t.date.startsWith(p));return{m,inc:r.filter(t=>t.io==='in').reduce((s,t)=>s+t.amt,0),exp:r.filter(t=>t.io==='out').reduce((s,t)=>s+t.amt,0)}});
const LOG=[{t:'2026-12-15 21:40',m:['New complaint AD-2026-0412 received from the public portal','Aduan baharu AD-2026-0412 diterima daripada portal awam']},
{t:'2026-12-15 10:12',m:['Claim TB-2026-118 submitted by Encik Faizal','Tuntutan TB-2026-118 dihantar oleh Encik Faizal']},
{t:'2026-12-11 16:05',m:['Friday collection recorded','Kutipan tabung Jumaat direkodkan']},
{t:'2026-12-08 09:30',m:['Claim TB-2026-112 paid to Ustaz Ahmad','Tuntutan TB-2026-112 dibayar kepada Ustaz Ahmad']}];
const now=()=>{const d=new Date();return ymd(d)+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const log=m=>LOG.unshift({t:now(),m});
const ftime=s=>{const[d,t]=s.split(' ');return fd(d)+', '+t};

/* ---------- small renderers ---------- */
const chip=([lab,cls,ic])=>`<span class="chip ${cls}">${ico(IC[ic])}${L(lab)}</span>`;
const pager=(n,pg,per,key)=>{const a=n?pg*per+1:0,b=Math.min(n,(pg+1)*per);return `<div class="pager"><span>${L([`Showing ${a}–${b} of ${n}`,`Memaparkan ${a}–${b} daripada ${n}`])}</span><div><button type="button" data-pg="${key}" data-d="-1" ${pg?'':'disabled'} aria-label="${L(['Previous page','Halaman sebelum'])}">${ico(IC.left)}</button><button type="button" data-pg="${key}" data-d="1" ${b<n?'':'disabled'} aria-label="${L(['Next page','Halaman seterusnya'])}">${ico(IC.right)}</button></div></div>`};
const empty=()=>`<div class="empty">${ico(IC.search)}<b>${L(['No matching records','Tiada rekod sepadan'])}</b><span>${L(['Try another search or clear the filters.','Cuba carian lain atau kosongkan penapis.'])}</span></div>`;
const hbar=(rows,cls='')=>{const mx=Math.max(...rows.map(r=>r[1]),1);return `<div class="hb">${rows.map(([l,v])=>`<div><span>${L(l)}</span><s class="${cls}" style="width:${Math.max(2,v/mx*100)}%"></s><b>${rm(v,0)}</b></div>`).join('')}</div>`};
const copyText=async(t,msg)=>{try{await navigator.clipboard.writeText(t);toast(L(msg))}catch(e){toast(L(['Copy is not allowed in this view','Salinan tidak dibenarkan dalam paparan ini']))}};
const stackL=el=>{for(const t of el.querySelectorAll('table.stack')){const h=[...t.tHead.rows[0].cells].map(c=>c.textContent);for(const row of t.tBodies[0].rows)[...row.cells].forEach((c,i)=>c.dataset.l=h[i]||'')}};
const csv=rows=>rows.map(r=>r.map(v=>/[",\n]/.test(String(v))?`"${String(v).replace(/"/g,'""')}"`:v).join(',')).join('\n');

/* ---------- state ---------- */
let authed=false;try{authed=sessionStorage.getItem('mas-adm')==='1'}catch(e){}
let view='dash';
const st={q:{s:'',st:'all',z:'all',pg:0},c:{s:'',st:0,pg:0},k:{st:'all',pg:0},f:{m:'all',io:'all',cat:'all',s:'',pg:0}};
const ROUTES={'admin':'dash','admin-dashboard':'dash','admin-qariah':'qariah','admin-aduan':'aduan','admin-tuntutan':'tuntutan','admin-kewangan':'kewangan'};
const NAV=[['dash','admin-dashboard','dash',['Dashboard','Papan pemuka']],['qariah','admin-qariah','users',['Qariah records','Rekod qariah']],['aduan','admin-aduan','msg',['Complaints','Rekod aduan']],['tuntutan','admin-tuntutan','rcpt',['Payment claims','Tuntutan bayaran']],['kewangan','admin-kewangan','bank',['Financial records','Rekod kewangan']]];

/* ---------- login ---------- */
const drawLogin=()=>{$('#login').innerHTML=`
<div class="lart">
 <a class="back" href="#home">${ico(IC.back)}${L(['Back to public site','Kembali ke laman awam'])}</a>
 <span class="plate big" style="align-self:flex-start"><img src="${MAS.logo}" alt="Masjid As-Siddiq logo" width="154" height="90"></span>
 <h1>${L(['Admin portal','Portal admin'])}</h1>
 <p>${L(['For members of the Masjid As-Siddiq committee (AJK). Manage qariah, complaints, claims and the mosque\'s accounts in one place.','Untuk Ahli Jawatankuasa (AJK) Masjid As-Siddiq. Urus qariah, aduan, tuntutan dan akaun masjid di satu tempat.'])}</p>
 <ul class="lfeat">${NAV.map(n=>`<li>${ico(IC[n[2]])}<span>${L(n[3])}</span></li>`).join('')}</ul>
</div>
<div class="lform"><div class="lang alang llang" role="group" aria-label="Language / Bahasa"><button type="button" data-al="ms" aria-pressed="${MAS.lang==='ms'}">BM</button><button type="button" data-al="en" aria-pressed="${MAS.lang==='en'}">EN</button></div><form id="lf" novalidate>
 <div><h2>${L(['Sign in','Log masuk'])}</h2><p class="note" style="margin-top:4px">${L(['Use the account issued by the mosque secretary.','Gunakan akaun yang diberikan oleh setiausaha masjid.'])}</p></div>
 <label for="lid">${L(['Email or AJK ID','E-mel atau ID AJK'])}<input id="lid" autocomplete="username" value="bendahari@masjid-assiddiq.example"></label>
 <label for="lpw">${L(['Password','Kata laluan'])}<span class="pw"><input id="lpw" type="password" autocomplete="current-password" value="demo-ajk-2026"><button type="button" id="pwt" aria-label="${L(['Show password','Tunjuk kata laluan'])}" aria-pressed="false">${ico(IC.eye)}</button></span></label>
 <span class="err" id="lerr" role="alert"></span>
 <div class="lrow"><label class="chk"><input type="checkbox" id="lrem" checked>${L(['Keep me signed in on this device','Kekal log masuk pada peranti ini'])}</label><button type="button" class="linkbtn" id="lfg">${L(['Forgot password?','Lupa kata laluan?'])}</button></div>
 <button class="btn ol" id="lgo" type="submit">${ico(IC.lock)}${L(['Sign in','Log masuk'])}</button>
 <p class="demo">${L(['Prototype: sample details are filled in and any non-empty input is accepted. The real portal needs a server with secure passwords and two-factor sign-in.','Prototaip: butiran contoh telah diisi dan sebarang input yang tidak kosong diterima. Portal sebenar memerlukan pelayan dengan kata laluan selamat dan pengesahan dua langkah.'])}</p>
</form></div>`;
 $('#pwt').addEventListener('click',e=>{const i=$('#lpw'),b=e.currentTarget,s=i.type==='password';i.type=s?'text':'password';b.setAttribute('aria-pressed',s);b.innerHTML=ico(s?IC.eyeoff:IC.eye);b.setAttribute('aria-label',L(s?['Hide password','Sembunyi kata laluan']:['Show password','Tunjuk kata laluan']))});
 $('#lfg').addEventListener('click',()=>{$('#lerr').textContent='';toast(L(['Ask the mosque secretary to reset your password.','Minta setiausaha masjid menetapkan semula kata laluan anda.']))});
 $('#lf').addEventListener('submit',e=>{e.preventDefault();const id=$('#lid').value.trim(),pw=$('#lpw').value;
  if(!id||!pw){$('#lerr').textContent=L(['Enter your email or AJK ID and password.','Masukkan e-mel atau ID AJK dan kata laluan.']);(id?$('#lpw'):$('#lid')).focus();return}
  const b=$('#lgo');b.disabled=true;b.textContent=L(['Signing in…','Sedang log masuk…']);
  setTimeout(()=>{authed=true;try{if($('#lrem').checked)sessionStorage.setItem('mas-adm','1')}catch(e){}log(['Signed in to the admin portal','Log masuk ke portal admin']);location.hash=location.hash==='#admin'?'admin-dashboard':location.hash;route()},600)});
};

/* ---------- shell ---------- */
const badge=n=>n?`<span class="bdg">${n}</span>`:'';
const drawSide=()=>{const nC=C.filter(c=>c.st===0).length,nK=K.filter(k=>k.st===0).length;
 $('#side').innerHTML=`<div class="sb"><span class="plate"><img src="${MAS.logo}" alt="" width="68" height="40"></span><span><b>As-Siddiq</b><small>${L(['Admin portal','Portal admin'])}</small></span></div>
 <nav class="snav" aria-label="${L(['Admin sections','Bahagian admin'])}">${NAV.map(([k,h,i,l])=>`<a href="#${h}" ${k===view?'aria-current="page"':''}>${ico(IC[i])}${L(l)}${k==='aduan'?badge(nC):k==='tuntutan'?badge(nK):''}</a>`).join('')}</nav>
 <div class="sfoot"><div class="me"><span class="av">A</span><span><b>${ME.name}</b><small>${L(ME.role)}</small></span></div>
 <nav class="snav"><a href="#home">${ico(IC.globe)}${L(['View public site','Lihat laman awam'])}</a><a href="#home" id="lout">${ico(IC.out)}${L(['Sign out','Log keluar'])}</a></nav></div>`;
 $('#lout').addEventListener('click',()=>{authed=false;try{sessionStorage.removeItem('mas-adm')}catch(e){}toast(L(['Signed out','Anda telah log keluar']))});
};
const drawTop=()=>{const n=NAV.find(x=>x[0]===view);
 $('#atop').innerHTML=`<button class="amenu" id="amenu" type="button" aria-label="${L(['Open navigation','Buka navigasi'])}">${ico(IC.menu)}</button>
 <div class="crumb">${L(['Admin portal','Portal admin'])}<b>${L(n[3])}</b></div>
 <div class="lang alang" role="group" aria-label="Language / Bahasa"><button type="button" data-al="ms" aria-pressed="${MAS.lang==='ms'}">BM</button><button type="button" data-al="en" aria-pressed="${MAS.lang==='en'}">EN</button></div>`;
 $('#amenu').addEventListener('click',()=>$('#shell').classList.add('open'));
};

/* ---------- dashboard ---------- */
const vDash=()=>{const bal=balance(),mon=monthly(),cur=mon[mon.length-1],net=cur.inc-cur.exp;
 const act=Q.filter(q=>q.status==='aktif').length,tun=Q.filter(q=>q.status==='tunggak').length,tid=Q.length-act-tun;
 const open=C.filter(c=>c.st<2),hi=open.filter(c=>c.pri===0).length,pend=K.filter(k=>k.st===0),pAmt=pend.reduce((s,k)=>s+k.amt,0);
 const surplus=mon.filter(x=>x.inc>x.exp).length;
 const expCat=Object.keys(EXP).map(k=>[EXP[k],T.filter(t=>t.io==='out'&&t.cat===k).reduce((s,t)=>s+t.amt,0)]).filter(r=>r[1]>0).sort((a,b)=>b[1]-a[1]);
 const todo=[...pend.slice(0,3).map(k=>`<div style="--c:var(--warn)"><span class="ti">${ico(IC.rcpt)}</span><span><b>${esc(k.purpose)}</b><small>${k.id} · ${esc(k.who)} · ${rm(k.amt)}</small></span><button class="btn sm wht" type="button" data-go="admin-tuntutan">${L(['Review','Semak'])}</button></div>`),
  ...open.filter(c=>c.pri===0).slice(0,2).map(c=>`<div style="--c:var(--bad)"><span class="ti">${ico(IC.alert)}</span><span><b>${esc(c.msg.length>60?c.msg.slice(0,58)+'…':c.msg)}</b><small>${c.id} · ${L(CST[c.st][0])}</small></span><button class="btn sm wht" type="button" data-cid="${c.id}">${L(['Open','Buka'])}</button></div>`)].join('');
 const d=new Date().toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 return `<div class="hello"><div><h1>${L(['Welcome back, ','Selamat kembali, '])}${ME.name}</h1><p>${d} · ${L(['All figures below are sample data.','Semua angka di bawah ialah data contoh.'])}</p></div>
 <div class="pact"><button class="btn sm wht" type="button" data-act="addtx">${ico(IC.plus)}${L(['Transaction','Transaksi'])}</button><button class="btn sm ol" type="button" data-act="addq">${ico(IC.plus)}${L(['Qariah','Qariah'])}</button></div></div>
 <div class="kpis">
  <button class="kpi lead" type="button" data-go="admin-kewangan"><span>${L(['Current fund balance','Baki tabung semasa'])}</span><b>${rm(bal,0)}</b><i class="${net>=0?'up':'dn'}">${ico(net>=0?IC.up:IC.dn)}${net>=0?'+':''}${rm(net,0)} ${L(['so far this month','setakat bulan ini'])}</i></button>
  <button class="kpi" type="button" data-go="admin-qariah"><span>${L(['Active e-Khairat households','Isi rumah e-Khairat aktif'])}</span><b>${act}<small> / ${Q.length}</small></b><i>${tun} ${L(['overdue','tertunggak'])} · ${tid} ${L(['inactive','tidak aktif'])}</i></button>
  <button class="kpi" type="button" data-go="admin-aduan"><span>${L(['Open complaints','Aduan belum selesai'])}</span><b>${open.length}</b><i class="${hi?'dn':''}">${hi?ico(IC.alert):''}${hi} ${L(['high priority','keutamaan tinggi'])}</i></button>
  <button class="kpi" type="button" data-go="admin-tuntutan"><span>${L(['Claims awaiting approval','Tuntutan menunggu kelulusan'])}</span><b>${pend.length}</b><i>${rm(pAmt)} ${L(['in total','keseluruhan'])}</i></button>
 </div>
 <div class="g2">
  <section class="panel"><div class="ph"><h2>${L([`Income beat spending in ${surplus} of the last 6 months`,`Pendapatan melebihi perbelanjaan dalam ${surplus} daripada 6 bulan lepas`])}</h2></div>
   <div class="legend"><span><i style="background:var(--inc)"></i>${L(['Income','Masuk'])}</span><span><i style="background:var(--exp)"></i>${L(['Spending','Keluar'])}</span></div>
   <div class="chart" id="ch"></div>
   <p class="cnote">${L(['December covers 1–14 Dec only. Hover or tab to a bar for amounts.','Disember hanya 1–14 Dis. Halakan tetikus atau tab ke bar untuk melihat amaun.'])}</p>
   <details class="tv"><summary>${L(['Show as table','Papar sebagai jadual'])}</summary><div class="scroll"><table class="dt"><thead><tr><th>${L(['Month','Bulan'])}</th><th class="r">${L(['Income','Masuk'])}</th><th class="r">${L(['Spending','Keluar'])}</th><th class="r">${L(['Net','Bersih'])}</th></tr></thead><tbody>${mon.map(x=>`<tr style="cursor:default"><td>${mname(x.m)} 2026</td><td class="r">${rm(x.inc)}</td><td class="r">${rm(x.exp)}</td><td class="r ${x.inc>=x.exp?'inc-t':'exp-t'}">${rm(x.inc-x.exp)}</td></tr>`).join('')}</tbody></table></div></details>
  </section>
  <section class="panel"><div class="ph"><h2>${L(['Needs your action','Perlu tindakan anda'])}</h2></div><div class="todo">${todo||`<div class="empty">${L(['Nothing waiting','Tiada yang menunggu'])}</div>`}</div></section>
 </div>
 <div class="g3">
  <section class="panel"><div class="ph"><h2>${L(['Spending by category, Jul–Dec','Perbelanjaan ikut kategori, Jul–Dis'])}</h2></div>${hbar(expCat.slice(0,6),'o')}</section>
  <section class="panel"><div class="ph"><h2>${L(['e-Khairat membership status','Status keahlian e-Khairat'])}</h2><a href="#admin-qariah">${L(['View records','Lihat rekod'])}</a></div>
   <div class="seg" role="img" aria-label="${act} ${L(QST.aktif[0])}, ${tun} ${L(QST.tunggak[0])}, ${tid} ${L(QST.tidak[0])}"><i style="flex:${act};background:var(--ok)"></i><i style="flex:${tun};background:var(--warn)"></i><i style="flex:${tid};background:var(--neu)"></i></div>
   <div class="sleg">${[['aktif',act],['tunggak',tun],['tidak',tid]].map(([k,n])=>`<div>${chip(QST[k])}<b>${n} ${L(['households','isi rumah'])} · ${Math.round(n/Q.length*100)}%</b></div>`).join('')}</div></section>
  <section class="panel"><div class="ph"><h2>${L(['Recent activity','Aktiviti terkini'])}</h2></div><ul class="log">${LOG.slice(0,5).map(l=>`<li><span>${L(l.m)}<small>${ftime(l.t)}</small></span></li>`).join('')}</ul></section>
 </div>`;};
const drawChart=()=>{const el=$('#ch');if(!el)return;const mon=monthly(),mx=Math.max(...mon.flatMap(x=>[x.inc,x.exp])),top=Math.ceil(mx/10000)*10000,step=top/4;
 el.innerHTML=[0,1,2,3,4].map(i=>`<div class="gl ${i?'':'z'}" style="bottom:${i*25}%"><span>${kfmt(i*step)}</span></div>`).join('')+
 `<div class="cols">${mon.map((x,i)=>`<div class="grp"><div class="bars">${['inc','exp'].map(k=>`<i class="bar2 ${k}" tabindex="0" data-i="${i}" style="height:${x[k]/top*100}%" aria-label="${mname(x.m)}: ${L(k==='inc'?['income','masuk']:['spending','keluar'])} ${rm(x[k])}"></i>`).join('')}</div><span>${mname(x.m)}</span></div>`).join('')}</div>`;
 const tip=$('#tip');
 const show=e=>{const b=e.target.closest('.bar2');if(!b)return;const x=mon[+b.dataset.i],r=b.getBoundingClientRect();
  tip.innerHTML=`<b>${mname(x.m)} 2026</b><span><i style="background:var(--inc)"></i>${L(['Income','Masuk'])} ${rm(x.inc)}</span><br><span><i style="background:var(--exp)"></i>${L(['Spending','Keluar'])} ${rm(x.exp)}</span><br>${L(['Net','Bersih'])} <b style="display:inline">${rm(x.inc-x.exp)}</b>`;
  tip.hidden=false;const w=tip.offsetWidth;tip.style.left=Math.min(innerWidth-w-8,Math.max(8,r.left+r.width/2-w/2))+'px';tip.style.top=Math.max(8,r.top-tip.offsetHeight-10)+'px'};
 const hide=()=>{tip.hidden=true};
 el.addEventListener('pointerover',show);el.addEventListener('focusin',show);el.addEventListener('pointerleave',hide);el.addEventListener('focusout',hide);
};

/* ---------- qariah ---------- */
const vQ=()=>{const cnt=k=>Q.filter(q=>k==='all'||q.status===k).length;
 return `<div class="phead"><div><h1>${L(['Qariah records','Rekod qariah'])}</h1><p>${L([`${Q.length} registered households · sample data`,`${Q.length} isi rumah berdaftar · data contoh`])}</p></div>
 <div class="pact"><button class="btn sm wht" type="button" data-act="csvq">${ico(IC.copy)}${L(['Copy as CSV','Salin sebagai CSV'])}</button><button class="btn sm ol" type="button" data-act="addq">${ico(IC.plus)}${L(['Add household','Tambah isi rumah'])}</button></div></div>
 <div class="tabs2" role="group" aria-label="${L(['Filter by e-Khairat status','Tapis ikut status e-Khairat'])}">${['all','aktif','tunggak','tidak'].map(k=>`<button type="button" data-qst="${k}" aria-pressed="${st.q.st===k}">${k==='all'?L(['All','Semua']):L(QST[k][0])}<em>${cnt(k)}</em></button>`).join('')}</div>
 <div class="tbar"><label class="srch" for="qs"><span class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden">${L(['Search','Cari'])}</span>${ico(IC.search)}<input id="qs" type="search" placeholder="${L(['Search name, ID, IC or phone','Cari nama, ID, IC atau telefon'])}" value="${esc(st.q.s)}"></label>
 <select id="qz" aria-label="${L(['Zone','Zon'])}"><option value="all">${L(['All zones','Semua zon'])}</option>${['A','B','C','D'].map(z=>`<option value="${z}" ${st.q.z===z?'selected':''}>${L(['Zone ','Zon '])}${z}</option>`).join('')}</select></div>
 <div class="twrap" id="qt"></div>`};
const qRows=()=>{const s=st.q.s.toLowerCase();return Q.filter(q=>(st.q.st==='all'||q.status===st.q.st)&&(st.q.z==='all'||q.zone===st.q.z)&&(!s||[q.name,q.id,q.ic,q.phone].join(' ').toLowerCase().includes(s)))};
const drawQ=()=>{const r=qRows(),per=10;st.q.pg=Math.min(st.q.pg,Math.max(0,Math.ceil(r.length/per)-1));const pg=r.slice(st.q.pg*per,st.q.pg*per+per);
 $('#qt').innerHTML=r.length?`<div class="scroll"><table class="dt stack"><thead><tr><th>${L(['ID','ID'])}</th><th>${L(['Head of household','Ketua isi rumah'])}</th><th>${L(['IC no.','No. KP'])}</th><th>${L(['Phone','Telefon'])}</th><th>${L(['Zone','Zon'])}</th><th class="r">${L(['Dependants','Tanggungan'])}</th><th>e-Khairat</th><th>${L(['Last paid','Bayaran terakhir'])}</th></tr></thead><tbody>${pg.map(q=>`<tr tabindex="0" data-qid="${q.id}"><td class="mono">${q.id}</td><td><b>${esc(q.name)}</b></td><td class="mono">••••••-••-${q.ic.slice(-4)}</td><td class="mono">${esc(q.phone)}</td><td>${q.zone}</td><td class="r">${q.deps}</td><td>${chip(QST[q.status])}</td><td class="mono">${fd(q.paid)}</td></tr>`).join('')}</tbody></table></div>${pager(r.length,st.q.pg,per,'q')}`:empty();stackL($('#qt'))};

/* ---------- complaints ---------- */
const vC=()=>`<div class="phead"><div><h1>${L(['Complaints & feedback','Rekod aduan & maklum balas'])}</h1><p>${L(['Messages sent through the public portal form. New ones from this session appear at the top.','Mesej yang dihantar melalui borang portal awam. Mesej baharu daripada sesi ini dipaparkan di atas.'])}</p></div></div>
 <div class="tabs2" role="group" aria-label="${L(['Filter by status','Tapis ikut status'])}">${[0,1,2,'all'].map(k=>`<button type="button" data-cst="${k}" aria-pressed="${String(st.c.st)===String(k)}">${k==='all'?L(['All','Semua']):L(CST[k][0])}<em>${C.filter(c=>k==='all'||c.st===k).length}</em></button>`).join('')}</div>
 <div class="tbar"><label class="srch" for="cs">${ico(IC.search)}<input id="cs" type="search" aria-label="${L(['Search','Cari'])}" placeholder="${L(['Search reference, message or name','Cari rujukan, mesej atau nama'])}" value="${esc(st.c.s)}"></label></div>
 <div class="twrap" id="ct"></div>`;
const drawC=()=>{const s=st.c.s.toLowerCase(),r=C.filter(c=>(st.c.st==='all'||c.st===st.c.st)&&(!s||[c.id,c.msg,c.name].join(' ').toLowerCase().includes(s))).sort((a,b)=>a.pri-b.pri||(a.date<b.date?1:-1)),per=10;
 st.c.pg=Math.min(st.c.pg,Math.max(0,Math.ceil(r.length/per)-1));const pg=r.slice(st.c.pg*per,st.c.pg*per+per);
 $('#ct').innerHTML=r.length?`<div class="scroll"><table class="dt stack"><thead><tr><th>${L(['Ref.','Rujukan'])}</th><th>${L(['Date','Tarikh'])}</th><th>${L(['Type','Jenis'])}</th><th>${L(['Message','Mesej'])}</th><th>${L(['Priority','Keutamaan'])}</th><th>Status</th><th>${L(['Assigned to','Pegawai'])}</th></tr></thead><tbody>${pg.map(c=>`<tr tabindex="0" data-cid="${c.id}"><td class="mono">${c.id}${c.fresh?` <span class="chip c-info">${L(['new','baharu'])}</span>`:''}</td><td class="mono">${fd(c.date)}</td><td><b>${L(TYPES[c.type])}</b><br><small class="note">${L(CATS[c.cat])}</small></td><td><span class="clip2">${esc(c.msg)}</span></td><td>${chip(PRI[c.pri])}</td><td>${chip(CST[c.st])}</td><td>${c.who<0?`<span class="note">${L(['Unassigned','Belum ditugaskan'])}</span>`:STAFF[c.who]}</td></tr>`).join('')}</tbody></table></div>${pager(r.length,st.c.pg,per,'c')}`:empty();stackL($('#ct'))};

/* ---------- claims ---------- */
const vK=()=>{const sum=k=>K.filter(x=>x.st===k),mAmt=K.filter(x=>x.st===2&&x.paid.startsWith(today.slice(0,7))).reduce((s,x)=>s+x.amt,0);
 return `<div class="phead"><div><h1>${L(['Payment claims','Tuntutan bayaran'])}</h1><p>${L(['Reimbursements and vendor payments submitted by AJK and bureaus.','Tuntutan balik dan bayaran pembekal yang dihantar oleh AJK dan biro.'])}</p></div>
 <div class="pact"><button class="btn sm ol" type="button" data-act="addk">${ico(IC.plus)}${L(['New claim','Tuntutan baharu'])}</button></div></div>
 <div class="sums">${[[0,sum(0)],[1,sum(1)],[2,K.filter(x=>x.st===2)],[3,sum(3)]].map(([k,a])=>`<div class="sum"><span>${chip(KST[k])}</span><b>${k===2?rm(mAmt):a.length}</b><small>${k===2?L(['paid this month','dibayar bulan ini']):rm(a.reduce((s,x)=>s+x.amt,0))+(k===1?L([' to be paid',' belum dibayar']):'')}</small></div>`).join('')}</div>
 <div class="tabs2" role="group" aria-label="${L(['Filter by status','Tapis ikut status'])}">${['all',0,1,2,3].map(k=>`<button type="button" data-kst="${k}" aria-pressed="${String(st.k.st)===String(k)}">${k==='all'?L(['All','Semua']):L(KST[k][0])}<em>${K.filter(x=>k==='all'||x.st===k).length}</em></button>`).join('')}</div>
 <div class="twrap" id="kt"></div>`};
const drawK=()=>{const r=K.filter(k=>st.k.st==='all'||k.st===st.k.st).sort((a,b)=>a.st-b.st||(a.date<b.date?1:-1)),per=10;st.k.pg=Math.min(st.k.pg,Math.max(0,Math.ceil(r.length/per)-1));const pg=r.slice(st.k.pg*per,st.k.pg*per+per);
 $('#kt').innerHTML=r.length?`<div class="scroll"><table class="dt stack"><thead><tr><th>${L(['Claim no.','No. tuntutan'])}</th><th>${L(['Date','Tarikh'])}</th><th>${L(['Claimant','Penuntut'])}</th><th>${L(['Purpose','Tujuan'])}</th><th>${L(['Receipt','Resit'])}</th><th class="r">${L(['Amount','Amaun'])}</th><th>Status</th><th class="r">${L(['Action','Tindakan'])}</th></tr></thead><tbody>${pg.map(k=>`<tr data-kid="${k.id}" tabindex="0"><td class="mono">${k.id}</td><td class="mono">${fd(k.date)}</td><td><b>${esc(k.who)}</b><br><small class="note">${L(k.role)}</small></td><td>${esc(k.purpose)}<br><small class="note">${L(EXP[k.cat])}</small></td><td>${k.receipt?`<span class="chip c-ok">${ico(IC.clip)}${L(['Attached','Ada'])}</span>`:`<span class="chip c-bad">${ico(IC.x)}${L(['Missing','Tiada'])}</span>`}</td><td class="r"><b>${rm(k.amt)}</b></td><td>${chip(KST[k.st])}</td><td><div class="rowact">${k.st===0?`<button class="btn ol" type="button" data-kap="${k.id}">${L(['Approve','Lulus'])}</button><button class="btn red" type="button" data-krj="${k.id}">${L(['Reject','Tolak'])}</button>`:k.st===1?`<button class="btn wht" type="button" data-kpay="${k.id}">${L(['Mark paid','Tandakan dibayar'])}</button>`:'<span class="note">—</span>'}</div></td></tr>`).join('')}</tbody></table></div>${pager(r.length,st.k.pg,per,'k')}`:empty();stackL($('#kt'))};

/* ---------- finance ---------- */
const catName=(io,c)=>L((io==='in'?INC:EXP)[c]);
const vF=()=>`<div class="phead"><div><h1>${L(['Financial records','Rekod kewangan'])}</h1><p>${L([`Mosque fund ledger from 1 Jul 2026 · opening balance ${rm(OPEN)} · sample data`,`Lejar tabung masjid sejak 1 Jul 2026 · baki awal ${rm(OPEN)} · data contoh`])}</p></div>
 <div class="pact"><button class="btn sm wht" type="button" data-act="csvf">${ico(IC.copy)}${L(['Copy as CSV','Salin sebagai CSV'])}</button><button class="btn sm ol" type="button" data-act="addtx">${ico(IC.plus)}${L(['Add transaction','Tambah transaksi'])}</button></div></div>
 <div class="tbar"><select id="fm" aria-label="${L(['Month','Bulan'])}"><option value="all">${L(['Jul–Dec 2026','Jul–Dis 2026'])}</option>${MONTHS.map(m=>`<option value="${m}" ${String(st.f.m)===String(m)?'selected':''}>${new Date(2026,m-1,1).toLocaleDateString(loc(),{month:'long'})} 2026</option>`).join('')}</select>
 <div class="tabs2" role="group" aria-label="${L(['Type','Jenis'])}">${[['all',['All','Semua']],['in',['Income','Masuk']],['out',['Spending','Keluar']]].map(([k,l])=>`<button type="button" data-fio="${k}" aria-pressed="${st.f.io===k}">${L(l)}</button>`).join('')}</div>
 <select id="fc" aria-label="${L(['Category','Kategori'])}"><option value="all">${L(['All categories','Semua kategori'])}</option>${Object.keys(INC).map(k=>`<option value="in:${k}" ${st.f.cat==='in:'+k?'selected':''}>${L(INC[k])}</option>`).join('')}${Object.keys(EXP).map(k=>`<option value="out:${k}" ${st.f.cat==='out:'+k?'selected':''}>${L(EXP[k])}</option>`).join('')}</select>
 <label class="srch" for="fs">${ico(IC.search)}<input id="fs" type="search" aria-label="${L(['Search','Cari'])}" placeholder="${L(['Search description or reference','Cari keterangan atau rujukan'])}" value="${esc(st.f.s)}"></label></div>
 <div id="fsum"></div><div class="g2" id="fbrk"></div><div class="twrap" id="ft"></div>`;
const drawF=()=>{let bal=OPEN;const withBal=T.map(t=>{bal+=t.io==='in'?t.amt:-t.amt;return{...t,bal}});
 const per=st.f.m==='all'?'':`2026-${String(st.f.m).padStart(2,'0')}`,inP=withBal.filter(t=>t.date.startsWith(per));
 const s=st.f.s.toLowerCase(),r=inP.filter(t=>(st.f.io==='all'||t.io===st.f.io)&&(st.f.cat==='all'||st.f.cat===t.io+':'+t.cat)&&(!s||[t.id,t.ref,L(t.desc)].join(' ').toLowerCase().includes(s))).reverse();
 const inc=inP.filter(t=>t.io==='in').reduce((a,t)=>a+t.amt,0),exp=inP.filter(t=>t.io==='out').reduce((a,t)=>a+t.amt,0),end=inP.length?inP[inP.length-1].bal:OPEN;
 $('#fsum').innerHTML=`<div class="sums"><div class="sum"><span class="inc-t">${ico(IC.up)}${L(['Income','Masuk'])}</span><b>${rm(inc)}</b><small>${inP.filter(t=>t.io==='in').length} ${L(['entries','rekod'])}</small></div><div class="sum"><span class="exp-t">${ico(IC.dn)}${L(['Spending','Keluar'])}</span><b>${rm(exp)}</b><small>${inP.filter(t=>t.io==='out').length} ${L(['entries','rekod'])}</small></div><div class="sum"><span>${L(['Net for period','Bersih tempoh ini'])}</span><b class="${inc>=exp?'inc-t':'exp-t'}">${rm(inc-exp)}</b><small>${inc>=exp?L(['surplus','lebihan']):L(['deficit','defisit'])}</small></div><div class="sum"><span>${L(['Closing balance','Baki akhir'])}</span><b>${rm(end)}</b><small>${inP.length?fd(inP[inP.length-1].date):''}</small></div></div>`;
 const grp=(io,src)=>Object.keys(src).map(k=>[src[k],inP.filter(t=>t.io===io&&t.cat===k).reduce((a,t)=>a+t.amt,0)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
 $('#fbrk').innerHTML=`<section class="panel"><h2>${L(['Income by source','Pendapatan ikut sumber'])}</h2>${hbar(grp('in',INC))}</section><section class="panel"><h2>${L(['Spending by category','Perbelanjaan ikut kategori'])}</h2>${hbar(grp('out',EXP),'o')}</section>`;
 const pp=12;st.f.pg=Math.min(st.f.pg,Math.max(0,Math.ceil(r.length/pp)-1));const pg=r.slice(st.f.pg*pp,st.f.pg*pp+pp);
 $('#ft').innerHTML=r.length?`<div class="scroll"><table class="dt stack"><thead><tr><th>${L(['Date','Tarikh'])}</th><th>${L(['Ref.','Rujukan'])}</th><th>${L(['Description','Keterangan'])}</th><th>${L(['Category','Kategori'])}</th><th class="r">${L(['In','Masuk'])}</th><th class="r">${L(['Out','Keluar'])}</th><th class="r">${L(['Balance','Baki'])}</th></tr></thead><tbody>${pg.map(t=>`<tr style="cursor:default"><td class="mono">${fd(t.date)}</td><td class="mono">${t.id}${t.ref?'<br>'+esc(t.ref):''}</td><td>${esc(L(t.desc))}</td><td>${catName(t.io,t.cat)}</td><td class="r inc-t">${t.io==='in'?rm(t.amt):''}</td><td class="r exp-t">${t.io==='out'?rm(t.amt):''}</td><td class="r">${rm(t.bal)}</td></tr>`).join('')}</tbody></table></div>${pager(r.length,st.f.pg,pp,'f')}`:empty();stackL($('#ft'))};

/* ---------- dialog ---------- */
const dlg=$('#adlg');
const openD=(title,sub,body,foot,mid)=>{dlg.className='dr'+(mid?' mid':'');dlg.innerHTML=`<div class="dh"><div><h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</div><button class="xbtn" type="button" data-close aria-label="${L(['Close','Tutup'])}">${ico(IC.x)}</button></div><div class="db">${body}</div>${foot?`<div class="df">${foot}</div>`:''}`;if(!dlg.open)dlg.showModal();};
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});
const fld=(id,lab,inp)=>`<label for="${id}">${lab}${inp}</label>`;
const sel=(id,opts,v)=>`<select id="${id}">${opts.map(([k,l])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${l}</option>`).join('')}</select>`;
const err=id=>`<span class="err" id="${id}" role="alert"></span>`;

const openQ=id=>{const q=Q.find(x=>x.id===id);if(!q)return;const wa='https://wa.me/6'+q.phone.replace(/\D/g,'');
 openD(esc(q.name),`${q.id} · ${L(['Zone ','Zon '])}${q.zone}`,`<div>${chip(QST[q.status])}</div>
 <div class="kv"><div><small>${L(['IC no.','No. KP'])}</small><span>••••••-••-${q.ic.slice(-4)}</span></div><div><small>${L(['Phone','Telefon'])}</small><span>${esc(q.phone)}</span></div><div><small>${L(['Address','Alamat'])}</small><span>${esc(q.addr)}</span></div><div><small>${L(['Dependants','Tanggungan'])}</small><span>${q.deps}</span></div><div><small>${L(['Member since','Ahli sejak'])}</small><span>${q.joined}</span></div><div><small>${L(['Last contribution','Caruman terakhir'])}</small><span>${fd(q.paid)}</span></div></div>
 <p class="note">${L(['Full IC numbers are hidden by default to protect privacy.','Nombor KP penuh disembunyikan secara lalai untuk melindungi privasi.'])}</p>`,
 `<button class="btn ol" type="button" data-qpay="${q.id}">${ico(IC.check)}${L(['Record RM 50 contribution','Rekod caruman RM 50'])}</button><a class="btn wht" href="${wa}" target="_blank" rel="noopener">WhatsApp</a>${q.status!=='tidak'?`<button class="btn red" type="button" data-qoff="${q.id}">${L(['Mark inactive','Tandakan tidak aktif'])}</button>`:''}`)};
const openAddQ=()=>openD(L(['Add household','Tambah isi rumah']),L(['New qariah record for e-Khairat','Rekod qariah baharu untuk e-Khairat']),`<form id="fq" class="formg" novalidate>
 ${fld('qn',L(['Head of household','Ketua isi rumah']),'<input id="qn" autocomplete="off">')}${err('qn-e')}
 <div class="two">${fld('qic',L(['IC no.','No. KP']),'<input id="qic" inputmode="numeric" placeholder="900101-14-1234">')}${fld('qp',L(['Phone','Telefon']),'<input id="qp" type="tel" placeholder="012-555 1234">')}</div>${err('qic-e')}
 ${fld('qa',L(['Address','Alamat']),'<input id="qa">')}
 <div class="two">${fld('qzz',L(['Zone','Zon']),sel('qzz',['A','B','C','D'].map(z=>[z,L(['Zone ','Zon '])+z]),'A'))}${fld('qd',L(['Dependants','Tanggungan']),'<input id="qd" type="number" min="0" max="20" value="0">')}</div>
 <label class="chk"><input type="checkbox" id="qpaid">${L(['First RM 50 contribution received','Caruman pertama RM 50 telah diterima'])}</label></form>`,
 `<button class="btn ol" type="button" id="qsave">${L(['Save household','Simpan isi rumah'])}</button><button class="btn wht" type="button" data-close>${L(['Cancel','Batal'])}</button>`);
const openC=id=>{const c=C.find(x=>x.id===id);if(!c)return;c.fresh=false;
 openD(c.id,`${fd(c.date)} · ${L(TYPES[c.type])} · ${L(CATS[c.cat])}`,`<div style="display:flex;gap:8px;flex-wrap:wrap">${chip(PRI[c.pri])}${chip(CST[c.st])}</div>
 <div class="msg">${esc(c.msg)}</div>
 <div class="kv"><div><small>${L(['From','Daripada'])}</small><span>${c.name?esc(c.name):L(['Not given','Tidak dinyatakan'])}</span></div><div><small>${L(['Phone','Telefon'])}</small><span>${c.phone?esc(c.phone):L(['Not given','Tidak dinyatakan'])}</span></div></div>
 <form id="fcm" class="formg" novalidate><div class="two">${fld('cst2','Status',sel('cst2',CST.map((x,i)=>[i,L(x[0])]),c.st))}${fld('cpr',L(['Priority','Keutamaan']),sel('cpr',PRI.map((x,i)=>[i,L(x[0])]),c.pri))}</div>
 ${fld('cwho',L(['Assign to','Tugaskan kepada']),sel('cwho',[[-1,L(['Unassigned','Belum ditugaskan'])],...STAFF.map((s,i)=>[i,s])],c.who))}
 ${fld('cnote',L(['Internal note','Catatan dalaman']),`<textarea id="cnote" placeholder="${L(['Visible to AJK only','Hanya dilihat oleh AJK'])}"></textarea>`)}</form>
 ${c.notes.length?`<div><h2 style="margin-bottom:8px">${L(['History','Sejarah'])}</h2><ul class="notes">${c.notes.map(n=>`<li>${esc(n.t)}<small>${esc(n.by)} · ${ftime(n.at)}</small></li>`).join('')}</ul></div>`:''}`,
 `<button class="btn ol" type="button" data-csave="${c.id}">${L(['Save changes','Simpan perubahan'])}</button>${c.phone?`<a class="btn wht" href="https://wa.me/6${c.phone.replace(/\D/g,'')}" target="_blank" rel="noopener">${L(['Reply on WhatsApp','Balas di WhatsApp'])}</a>`:''}`)};
const openAddK=()=>openD(L(['New payment claim','Tuntutan bayaran baharu']),L(['Submitted claims wait for approval','Tuntutan yang dihantar menunggu kelulusan']),`<form id="fk" class="formg" novalidate>
 ${fld('kw',L(['Claimant','Penuntut']),sel('kw',STAFF.map(s=>[s,s]),ME.name))}
 ${fld('kp',L(['Purpose','Tujuan']),'<input id="kp">')}${err('kp-e')}
 <div class="two">${fld('kc',L(['Category','Kategori']),sel('kc',Object.keys(EXP).map(k=>[k,L(EXP[k])]),'program'))}${fld('ka',L(['Amount (RM)','Amaun (RM)']),'<input id="ka" type="number" inputmode="decimal" min="0" step="0.01">')}</div>${err('ka-e')}
 <label class="chk"><input type="checkbox" id="kr" checked>${L(['Original receipt attached','Resit asal disertakan'])}</label></form>`,
 `<button class="btn ol" type="button" id="ksave">${L(['Submit claim','Hantar tuntutan'])}</button><button class="btn wht" type="button" data-close>${L(['Cancel','Batal'])}</button>`,true);
const openRej=id=>{const k=K.find(x=>x.id===id);openD(L(['Reject claim','Tolak tuntutan'])+' '+k.id,`${esc(k.who)} · ${rm(k.amt)}`,`<form class="formg" novalidate>${fld('krr',L(['Reason (sent to the claimant)','Sebab (dimaklumkan kepada penuntut)']),'<textarea id="krr"></textarea>')}${err('krr-e')}</form>`,
 `<button class="btn red" type="button" data-krjok="${k.id}">${L(['Reject claim','Tolak tuntutan'])}</button><button class="btn wht" type="button" data-close>${L(['Cancel','Batal'])}</button>`,true)};
const openAddT=()=>openD(L(['Add transaction','Tambah transaksi']),L(['Record income or spending in the ledger','Rekod pendapatan atau perbelanjaan dalam lejar']),`<form id="ftx" class="formg" novalidate>
 <div class="two">${fld('td',L(['Date','Tarikh']),`<input id="td" type="date" value="${today}">`)}${fld('tio',L(['Type','Jenis']),sel('tio',[['in',L(['Income','Masuk'])],['out',L(['Spending','Keluar'])]],'in'))}</div>
 ${fld('tc',L(['Category','Kategori']),'<select id="tc"></select>')}
 ${fld('tds',L(['Description','Keterangan']),'<input id="tds">')}${err('tds-e')}
 <div class="two">${fld('ta',L(['Amount (RM)','Amaun (RM)']),'<input id="ta" type="number" inputmode="decimal" min="0" step="0.01">')}${fld('tr',L(['Reference (optional)','Rujukan (pilihan)']),'<input id="tr" placeholder="No. resit / baucar">')}</div>${err('ta-e')}</form>`,
 `<button class="btn ol" type="button" id="tsave">${L(['Save transaction','Simpan transaksi'])}</button><button class="btn wht" type="button" data-close>${L(['Cancel','Batal'])}</button>`,true);
const fillTc=()=>{const io=$('#tio').value,src=io==='in'?INC:EXP;$('#tc').innerHTML=Object.keys(src).map(k=>`<option value="${k}">${L(src[k])}</option>`).join('')};
const bad=(id,msg)=>{$('#'+id+'-e').textContent=msg;const i=$('#'+id);i.setAttribute('aria-invalid','true');i.focus();return false};

/* ---------- render & route ---------- */
const V={dash:[vDash,drawChart],qariah:[vQ,drawQ],aduan:[vC,drawC],tuntutan:[vK,drawK],kewangan:[vF,drawF]};
const render=()=>{if(!authed)return;drawSide();drawTop();$('#av').innerHTML=V[view][0]();V[view][1]();};
const route=()=>{const h=location.hash.slice(1);const isA=Object.prototype.hasOwnProperty.call(ROUTES,h);document.body.classList.toggle('is-admin',isA);$('#adm').hidden=!isA;
 if(!isA){$('#tip').hidden=true;return}
 view=ROUTES[h];scrollTo(0,0);$('#shell').classList.remove('open');
 if(!authed){$('#login').hidden=false;$('#shell').hidden=true;drawLogin();document.title=L(['AJK sign in','Log masuk AJK'])+' · Masjid As-Siddiq'}
 else{$('#login').hidden=true;$('#shell').hidden=false;render();document.title=L(NAV.find(n=>n[0]===view)[3])+' · '+L(['Admin portal','Portal admin'])}};
addEventListener('hashchange',route);
MAS.hooks.push(()=>{if(!$('#adm').hidden){if(dlg.open)dlg.close();route()}});
MAS.addComplaint=({type,cat,name,phone,msg})=>{const n=Math.max(...C.map(c=>+c.id.slice(-4)))+1,id='AD-'+new Date().getFullYear()+'-'+String(n).padStart(4,'0');
 C.unshift({id,date:today,type,cat,msg,pri:1,st:0,who:-1,name,phone,notes:[],fresh:true});log([`New ${TYPES[type][0].toLowerCase()} ${id} received from the public portal`,`${TYPES[type][1]} baharu ${id} diterima daripada portal awam`]);return id};

/* ---------- events ---------- */
const A=$('#adm');
A.addEventListener('click',e=>{const t=e.target.closest('button,a,tr');if(!t)return;const d=t.dataset;
 if(t.id==='scrim'||e.target.id==='scrim'){$('#shell').classList.remove('open');return}
 if(d.al){MAS.setLang(d.al);return}
 if(d.go){location.hash=d.go;return}
 if(d.pg){st[d.pg].pg+=+d.d;({q:drawQ,c:drawC,k:drawK,f:drawF})[d.pg]();return}
 if(d.qst){st.q.st=d.qst;st.q.pg=0;render();return}
 if(d.cst!==undefined&&t.tagName==='BUTTON'){st.c.st=d.cst==='all'?'all':+d.cst;st.c.pg=0;render();return}
 if(d.kst!==undefined){st.k.st=d.kst==='all'?'all':+d.kst;st.k.pg=0;render();return}
 if(d.fio){st.f.io=d.fio;st.f.pg=0;for(const b of A.querySelectorAll('[data-fio]'))b.setAttribute('aria-pressed',b===t);drawF();return}
 if(d.qid){openQ(d.qid);return}
 if(d.cid){if(view!=='aduan'){st.c.st='all'}openC(d.cid);return}
 if(d.kap){const k=K.find(x=>x.id===d.kap);k.st=1;log([`Claim ${k.id} approved`,`Tuntutan ${k.id} diluluskan`]);toast(L([`${k.id} approved`,`${k.id} diluluskan`]));render();return}
 if(d.krj){openRej(d.krj);return}
 if(d.krjok){const r=$('#krr').value.trim();if(!r)return bad('krr',L(['Give a reason so the claimant knows what to fix.','Nyatakan sebab supaya penuntut tahu apa yang perlu dibetulkan.']));const k=K.find(x=>x.id===d.krjok);k.st=3;k.reason=r;dlg.close();log([`Claim ${k.id} rejected`,`Tuntutan ${k.id} ditolak`]);toast(L([`${k.id} rejected`,`${k.id} ditolak`]));render();return}
 if(d.kpay){const k=K.find(x=>x.id===d.kpay);k.st=2;k.paid=today;addT(today,'out',k.cat,k.amt,[k.purpose,k.purpose],k.id);sortT();log([`Claim ${k.id} paid · ${rm(k.amt)} added to the ledger`,`Tuntutan ${k.id} dibayar · ${rm(k.amt)} direkod dalam lejar`]);toast(L(['Paid and recorded in financial records','Dibayar dan direkod dalam rekod kewangan']));render();return}
 if(d.qpay){const q=Q.find(x=>x.id===d.qpay);q.status='aktif';q.paid=today;addT(today,'in','khairat',50,['e-Khairat contribution · '+q.id,'Caruman e-Khairat · '+q.id],q.id);sortT();log([`RM 50 e-Khairat contribution recorded for ${q.id}`,`Caruman e-Khairat RM 50 direkod untuk ${q.id}`]);toast(L(['Contribution recorded','Caruman direkodkan']));dlg.close();render();return}
 if(d.qoff){const q=Q.find(x=>x.id===d.qoff);q.status='tidak';log([`${q.id} marked inactive`,`${q.id} ditandakan tidak aktif`]);dlg.close();render();return}
 if(d.csave){const c=C.find(x=>x.id===d.csave),ns=+$('#cst2').value,np=+$('#cpr').value,nw=+$('#cwho').value,note=$('#cnote').value.trim();const ch=[];
  if(ns!==c.st)ch.push(L(['Status → ','Status → '])+L(CST[ns][0]));if(np!==c.pri)ch.push(L(['Priority → ','Keutamaan → '])+L(PRI[np][0]));if(nw!==c.who)ch.push(L(['Assigned → ','Ditugaskan → '])+(nw<0?'—':STAFF[nw]));if(note)ch.push(note);
  if(!ch.length){dlg.close();return}c.st=ns;c.pri=np;c.who=nw;c.notes.push({t:ch.join(' · '),by:ME.name,at:now()});log([`${c.id} updated`,`${c.id} dikemas kini`]);toast(L(['Complaint updated','Aduan dikemas kini']));dlg.close();render();return}
 const act=d.act||t.id;
 if(act==='addq')openAddQ();
 else if(act==='addk')openAddK();
 else if(act==='addtx'){openAddT();fillTc();$('#tio').addEventListener('change',fillTc)}
 else if(act==='csvq')copyText(csv([['ID','Nama','No KP','Telefon','Zon','Tanggungan','Status','Bayaran terakhir'],...qRows().map(q=>[q.id,q.name,q.ic,q.phone,q.zone,q.deps,L(QST[q.status][0]),q.paid])]),['CSV copied','CSV disalin']);
 else if(act==='csvf')copyText(csv([['Tarikh','Rujukan','Keterangan','Kategori','Masuk','Keluar'],...T.map(t=>[t.date,t.id+(t.ref?' '+t.ref:''),L(t.desc),catName(t.io,t.cat),t.io==='in'?t.amt.toFixed(2):'',t.io==='out'?t.amt.toFixed(2):''])]),['Ledger copied as CSV','Lejar disalin sebagai CSV']);
 else if(act==='qsave'){const n=$('#qn').value.trim(),ic=$('#qic').value.trim();
  if(n.length<3)return bad('qn',L(['Enter the full name.','Masukkan nama penuh.']));
  if(!/^\d{6}-?\d{2}-?\d{4}$/.test(ic))return bad('qic',L(['IC must be 12 digits, e.g. 900101-14-1234.','No. KP mesti 12 digit, contoh 900101-14-1234.']));
  const id='Q-'+(Math.max(...Q.map(q=>+q.id.slice(2)))+1),paid=$('#qpaid').checked;
  Q.unshift({id,name:n,ic:ic.replace(/\D/g,'').replace(/^(\d{6})(\d{2})(\d{4})$/,'$1-$2-$3'),phone:$('#qp').value.trim()||'—',zone:$('#qzz').value,deps:Math.max(0,+$('#qd').value||0),status:paid?'aktif':'tunggak',paid:paid?today:'',joined:new Date().getFullYear(),addr:$('#qa').value.trim()||'—'});
  if(paid){addT(today,'in','khairat',50,['e-Khairat contribution · '+id,'Caruman e-Khairat · '+id],id);sortT()}
  log([`Household ${id} added`,`Isi rumah ${id} ditambah`]);toast(L([`${id} saved`,`${id} disimpan`]));dlg.close();st.q={s:'',st:'all',z:'all',pg:0};if(view==='qariah')render();else location.hash='admin-qariah'}
 else if(act==='ksave'){const p=$('#kp').value.trim(),a=+$('#ka').value;
  if(p.length<3)return bad('kp',L(['Describe what the claim is for.','Nyatakan tujuan tuntutan.']));if(!(a>0))return bad('ka',L(['Enter an amount above RM 0.','Masukkan amaun melebihi RM 0.']));
  const id='TB-2026-'+(Math.max(...K.map(k=>+k.id.slice(-3)))+1),w=$('#kw').value;K.unshift({id,date:today,who:w,role:['AJK','AJK'],purpose:p,cat:$('#kc').value,amt:Math.round(a*100)/100,receipt:$('#kr').checked,st:0,paid:'',reason:''});
  log([`Claim ${id} submitted by ${w}`,`Tuntutan ${id} dihantar oleh ${w}`]);toast(L([`${id} submitted`,`${id} dihantar`]));dlg.close();st.k.st='all';render()}
 else if(act==='tsave'){const ds=$('#tds').value.trim(),a=+$('#ta').value,dt=$('#td').value||today;
  if(ds.length<3)return bad('tds',L(['Add a short description.','Tambah keterangan ringkas.']));if(!(a>0))return bad('ta',L(['Enter an amount above RM 0.','Masukkan amaun melebihi RM 0.']));
  addT(dt,$('#tio').value,$('#tc').value,a,[ds,ds],$('#tr').value.trim());sortT();log([`Transaction of ${rm(a)} recorded`,`Transaksi ${rm(a)} direkodkan`]);toast(L(['Transaction saved','Transaksi disimpan']));dlg.close();if(view==='kewangan'){st.f.pg=0;render()}else location.hash='admin-kewangan'}
});
A.addEventListener('keydown',e=>{const tr=e.target.closest('tr[data-qid],tr[data-cid],tr[data-kid]');if(tr&&(e.key==='Enter'||e.key===' ')&&e.target===tr){e.preventDefault();tr.click()}if(e.key==='Escape')$('#shell').classList.remove('open')});
A.addEventListener('input',e=>{const id=e.target.id;
 if(id==='qs'){st.q.s=e.target.value;st.q.pg=0;drawQ()}else if(id==='cs'){st.c.s=e.target.value;st.c.pg=0;drawC()}else if(id==='fs'){st.f.s=e.target.value;st.f.pg=0;drawF()}
 else if(e.target.getAttribute('aria-invalid')){e.target.removeAttribute('aria-invalid');const er=$('#'+id+'-e');if(er)er.textContent=''}});
A.addEventListener('change',e=>{const id=e.target.id;if(id==='qz'){st.q.z=e.target.value;st.q.pg=0;drawQ()}else if(id==='fm'){st.f.m=e.target.value;st.f.pg=0;drawF()}else if(id==='fc'){st.f.cat=e.target.value;st.f.pg=0;drawF()}});
$('#scrim').addEventListener('click',()=>$('#shell').classList.remove('open'));
route();
}
