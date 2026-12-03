const P={eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
activity:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',zap:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',list:'<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
download:'<path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16"/>',printer:'<path d="M6 9V3h12v6M6 17H4v-6h16v6h-2"/><rect x="6" y="14" width="12" height="7"/>',
refresh:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
arrowL:'<path d="M19 12H5m7-7-7 7 7 7"/>',arrowR:'<path d="M5 12h14m-7-7 7 7-7 7"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24">${P[n]}</svg>`;
const HERO=`<svg class="hero-svg" viewBox="0 0 260 220"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d5e6fa"/><stop offset="1" stop-color="#d9f2e8"/></linearGradient>
<linearGradient id="g2" gradientUnits="userSpaceOnUse" x1="70" y1="60" x2="190" y2="165"><stop offset="0" stop-color="#5b8fd6"/><stop offset="1" stop-color="#4fae8a"/></linearGradient></defs>
<circle cx="130" cy="110" r="96" fill="url(#g1)"/><circle cx="130" cy="110" r="72" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round"/>
<g fill="none" stroke="url(#g2)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M130 64v94"/>
<path d="M130 76c-22-14-52-2-52 24 0 8 3 14 7 18-8 8-5 24 8 28 8 3 15 1 20-4"/><path d="M130 76c22-14 52-2 52 24 0 8-3 14-7 18 8 8 5 24-8 28-8 3-15 1-20-4"/>
<path d="M100 100c8-2 14 2 16 8M160 100c-8-2-14 2-16 8" stroke-width="4" opacity=".7"/></g>
<circle cx="46" cy="62" r="7" fill="#5b8fd6" opacity=".85"/><circle cx="216" cy="152" r="6" fill="#4fae8a" opacity=".9"/><circle cx="208" cy="52" r="4" fill="#5b8fd6"/><circle cx="58" cy="168" r="4" fill="#4fae8a"/>
<path d="M226 96l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff"/></svg>`;
const app=document.getElementById('app');
const S={profile:{age:'',diag:'',first:''},answers:{},i:0};
const AL=OPTIONS.map(o=>o[0]);
function show(html,anim=true){app.innerHTML=`<div class="${anim?'fade':''}">${html}</div>`;if(anim)window.scrollTo(0,0)}
function go(v){({home,info,quiz,results,privacy})[v]()}
function home(){show(`
<section class="hero">
 ${HERO}
 <p><span class="eyebrow" dir="ltr">FOCUS – ADHD Awareness &amp; Screening</span></p>
 <h1>هل تعرف كيف يعمل عقلك؟</h1>
 <p class="lead">اكتشف أنماط التركيز والانتباه لديك من خلال فحص استكشافي يساعدك على فهم نفسك بشكل أفضل.</p>
 <p style="color:var(--navy);font-weight:700;font-size:18px">افهم طريقة عمل عقلك.</p>
</section>
<div class="card">ADHD هو اضطراب نمائي عصبي قد يؤثر على الانتباه وتنظيم المهام والتحكم بالاندفاعية ومستويات النشاط. تختلف أعراضه وتأثيراته من شخص لآخر.</div>
<div class="grid3" style="margin-bottom:16px">
 <div class="card center" style="margin:0"><div class="ico">${ic('eye')}</div><h3>تشتت الانتباه</h3><p class="small">صعوبة في التركيز، النسيان، وتنظيم المهام وإكمالها.</p></div>
 <div class="card center" style="margin:0"><div class="ico">${ic('activity')}</div><h3>فرط الحركة</h3><p class="small">حاجة مستمرة للحركة أو صعوبة في البقاء ساكناً لفترات طويلة.</p></div>
 <div class="card center" style="margin:0"><div class="ico">${ic('zap')}</div><h3>الاندفاعية</h3><p class="small">التصرف أو الكلام بسرعة قبل التفكير أو صعوبة الانتظار.</p></div>
</div>
<div class="grid2" style="margin-bottom:16px">
 <div class="card stat" style="margin:0">${ic('clock')} المدة التقريبية: 12 – 15 دقيقة</div>
 <div class="card stat" style="margin:0">${ic('list')} عدد الأسئلة: ${QUESTIONS.length} سؤالاً</div>
</div>
<div class="note">${ic('info')}<span>تنبيه: هذا فحص استكشافي وليس تشخيصاً طبياً. لا يمكنه تأكيد أو نفي الإصابة بـ ADHD، والتشخيص يتم فقط من قبل طبيب أو أخصائي مؤهل.</span></div>
<div class="center"><button class="btn big" onclick="info()">ابدأ الفحص</button></div>`)}
function pick(k,v){S.profile[k]=v;info(false)}
function grp(title,k,opts){return`<h2 style="margin-top:24px">${title}</h2><div class="opts">${opts.map(([v,l])=>`<button class="opt ${S.profile[k]===v?'on':''}" onclick="pick('${k}','${v}')">${l}</button>`).join('')}</div>`}
function info(anim=true){const p=S.profile,ok=p.age&&p.diag&&p.first;show(`<div class="card">
<h1 style="font-size:24px">قبل أن نبدأ</h1><p class="muted">ثلاثة أسئلة سريعة. لا نطلب اسمك أو رقمك أو بريدك.</p>
${grp('العمر','age',[['12-17','من 12 إلى 17 سنة'],['18+','18 سنة فأكثر']])}
${p.age==='12-17'?`<div class="note" style="background:var(--sky);border-color:#d3e4f8;margin-top:14px">${ic('info')}<span>إذا كنت تحت 18 سنة، من المهم أن تشارك نتيجة الفحص مع ولي أمرك أو شخص بالغ تثق به عند طلب تقييم متخصص.</span></div>`:''}
${grp('هل سبق أن تم تشخيصك باضطراب ADHD؟','diag',[['yes','نعم'],['no','لا'],['unsure','غير متأكد']])}
${grp('هل هذه أول مرة تجري فيها فحصاً لأعراض ADHD؟','first',[['yes','نعم'],['no','لا']])}
<div class="row"><button class="btn ghost" onclick="home()">رجوع</button><button class="btn" ${ok?'':'disabled'} onclick="S.i=0;quiz()">متابعة</button></div></div>`,anim)}
function ans(v){S.answers[QUESTIONS[S.i].id]=v;quiz(false)}
function nav(d){const last=S.i===QUESTIONS.length-1;if(d>0&&last){results();return}S.i+=d;quiz()}
function quiz(anim=true){
 const q=QUESTIONS[S.i],n=QUESTIONS.length,v=S.answers[q.id],pct=Math.round((S.i+1)/n*100);
 show(`<div class="pt"><span>السؤال ${S.i+1} من ${n}</span><span>المتبقي: ${n-S.i-1}</span></div>
<div class="pb"><div style="width:${pct}%"></div></div>
<div class="card" style="margin-top:16px"><span class="tag">المحور ${q.axis}: ${AXES[q.axis-1]}</span>
<div class="q">${q.text}</div>
${OPTIONS.map(([l,x])=>`<button class="opt ${v===x?'on':''}" onclick="ans(${x})">${l}</button>`).join('')}</div>
<div class="row"><button class="btn ghost" ${S.i?'':'disabled'} onclick="nav(-1)">${ic('arrowR')} السابق</button>
<button class="btn" ${v===undefined?'disabled':''} onclick="nav(1)">${S.i===n-1?'عرض النتائج':'التالي'} ${ic('arrowL')}</button></div>
${v===undefined?'<p class="center small">اختر إجابة للانتقال إلى السؤال التالي.</p>':''}`,anim)}
function results(){
 const a=analyze(S.answers),r=REC[a.rec],p=S.profile;
 const date=new Date().toLocaleDateString('ar',{year:'numeric',month:'long',day:'numeric'});
 show(`<div class="card center"><h1 style="font-size:26px">شكراً لإكمالك الفحص</h1><p class="muted">هذا ملخص استكشافي لما أبلغت عنه. هو ليس تشخيصاً ولا يصنّفك كمصاب أو غير مصاب.</p></div>
<div class="rec r${a.rec}"><small>التوصية</small><h2 style="color:inherit">${r[0]}</h2><p>${r[1]}</p><small>هذه الفئات تعبّر عن مستوى الحاجة إلى الاستفسار والتقييم، وليست درجات احتمالية للإصابة.</small></div>
${p.diag==='yes'?'<div class="card small">ذكرت أنه سبق تشخيصك. ناقش هذه النتائج مع المختص الذي يتابع حالتك.</div>':''}
${p.age==='12-17'?'<div class="card small">يُفضّل مشاركة هذه النتائج مع ولي أمرك أو شخص بالغ تثق به لترتيب تقييم متخصص.</div>':''}
<div class="card"><h2>ملخص الإجابات</h2>${a.groups.map(g=>`<div class="lv"><b>${g.label}</b><span class="muted">${LEVELS[g.level]}</span></div><div class="bar2"><div class="l-${g.level}" style="width:${Math.max(g.pct,3)}%"></div></div>`).join('')}
<p class="small">الأشرطة تعبّر عن مدى تكرار ما أبلغت عنه من أعراض وليست نسبة احتمال للإصابة.</p></div>
<h2>تحليل كل محور</h2>${a.groups.map(g=>`<div class="card"><div class="lv"><h3>${g.label}</h3><span style="color:var(--skyd);font-weight:700">${LEVELS[g.level]}</span></div><p class="small" style="margin:4px 0 0">${g.desc}</p></div>`).join('')}
<div class="card"><h2>أكثر الصعوبات التي أبلغت عنها</h2>${a.top.length?a.top.map(q=>`<div class="li"><span>${q.text}</span><b>${AL[S.answers[q.id]]}</b></div>`).join(''):'<p class="small">لم تُجب بـ«غالباً» أو «دائماً» على أي سؤال.</p>'}</div>
<div class="card"><h2>التقرير الشخصي</h2>
<div class="grid3 small stats3" style="margin-bottom:14px"><div>تاريخ الفحص<br><b>${date}</b></div><div>الفئة العمرية<br><b>${p.age==='12-17'?'من 12 إلى 17 سنة':'18 سنة فأكثر'}</b></div><div>الأسئلة المجاب عنها<br><b>${a.answered} من ${QUESTIONS.length}</b></div></div>
<p><b>التوصية:</b> ${r[0]}</p>
<div class="warn">${ic('alert')}<span>تنبيه طبي: هذا التقرير نتيجة فحص استكشافي ولا يُعد تشخيصاً طبياً. لا يؤكد ولا ينفي وجود ADHD، ولا يغني عن تقييم طبيب أو أخصائي نفسي مؤهل.</span></div>
<div class="row no-print"><button class="btn" onclick="window.print()">${ic('download')} تحميل التقرير PDF</button><button class="btn ghost" onclick="window.print()">${ic('printer')} طباعة التقرير</button><button class="btn ghost" onclick="S.profile={age:'',diag:'',first:''};S.answers={};S.i=0;home()">${ic('refresh')} إعادة الفحص</button></div>
<p class="small no-print">لحفظ PDF: اختر «حفظ كـ PDF» كوجهة في نافذة الطباعة.</p></div>`)}
function privacy(){show(`<div class="card"><h1 style="font-size:26px">سياسة الخصوصية</h1><ul>
<li>لا نطلب اسمك أو رقم هاتفك أو بريدك الإلكتروني.</li>
<li>لا نخزّن إجاباتك في أي قاعدة بيانات ولا في المتصفح بشكل دائم.</li>
<li>لا نرسل أي بيانات إلى أي جهة خارجية، ولا نستخدم أدوات تتبع إعلانية.</li>
<li>تبقى إجاباتك في ذاكرة الصفحة مؤقتاً أثناء جلستك فقط، وتُمسح عند إعادة الفحص أو إغلاق الصفحة.</li></ul>
<button class="btn" onclick="home()">العودة للرئيسية</button></div>`)}
home();
