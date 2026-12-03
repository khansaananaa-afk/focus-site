const app=document.getElementById('app');
const S={profile:{age:'',diag:'',first:''},answers:{},i:0};
const AL=OPTIONS.map(o=>o[0]);
function show(html,anim=true){app.innerHTML=`<div class="${anim?'fade':''}">${html}</div>`;if(anim)window.scrollTo(0,0)}
function go(v){({home,info,quiz,results,privacy})[v]()}
function home(){show(`
<section class="center" style="padding:20px 0">
 <div class="ico" style="width:80px;height:80px;border-radius:50%;font-size:40px">🧠</div>
 <p style="color:var(--skyd);font-weight:700;margin:0" dir="ltr">FOCUS – ADHD Awareness &amp; Screening</p>
 <h1>هل تعرف كيف يعمل عقلك؟</h1>
 <p class="muted" style="font-size:18px">اكتشف أنماط التركيز والانتباه لديك من خلال فحص استكشافي يساعدك على فهم نفسك بشكل أفضل.</p>
 <p style="color:var(--navy);font-weight:600">افهم طريقة عمل عقلك.</p>
</section>
<div class="card">ADHD هو اضطراب نمائي عصبي قد يؤثر على الانتباه وتنظيم المهام والتحكم بالاندفاعية ومستويات النشاط. تختلف أعراضه وتأثيراته من شخص لآخر.</div>
<div class="grid3" style="margin-bottom:16px">
 <div class="card center" style="margin:0"><div class="ico">👁️</div><h3>تشتت الانتباه</h3><p class="small">صعوبة في التركيز، النسيان، وتنظيم المهام وإكمالها.</p></div>
 <div class="card center" style="margin:0"><div class="ico">⚡</div><h3>فرط الحركة</h3><p class="small">حاجة مستمرة للحركة أو صعوبة في البقاء ساكناً لفترات طويلة.</p></div>
 <div class="card center" style="margin:0"><div class="ico">🎯</div><h3>الاندفاعية</h3><p class="small">التصرف أو الكلام بسرعة قبل التفكير أو صعوبة الانتظار.</p></div>
</div>
<div class="grid2" style="margin-bottom:16px">
 <div class="card" style="margin:0">⏱️ المدة التقريبية: 12 – 15 دقيقة</div>
 <div class="card" style="margin:0">📝 عدد الأسئلة: ${QUESTIONS.length} سؤالاً</div>
</div>
<div class="note">ℹ️ تنبيه: هذا فحص استكشافي وليس تشخيصاً طبياً. لا يمكنه تأكيد أو نفي الإصابة بـ ADHD، والتشخيص يتم فقط من قبل طبيب أو أخصائي مؤهل.</div>
<div class="center"><button class="btn" style="font-size:18px" onclick="info()">ابدأ الفحص</button></div>`)}
function pick(k,v){S.profile[k]=v;info(false)}
function grp(title,k,opts){return`<h2 style="margin-top:24px">${title}</h2><div class="opts">${opts.map(([v,l])=>`<button class="opt ${S.profile[k]===v?'on':''}" onclick="pick('${k}','${v}')">${l}</button>`).join('')}</div>`}
function info(anim=true){const p=S.profile,ok=p.age&&p.diag&&p.first;show(`<div class="card">
<h1 style="font-size:24px">قبل أن نبدأ</h1><p class="muted">ثلاثة أسئلة سريعة. لا نطلب اسمك أو رقمك أو بريدك.</p>
${grp('العمر','age',[['12-17','من 12 إلى 17 سنة'],['18+','18 سنة فأكثر']])}
${p.age==='12-17'?'<div class="note" style="background:var(--sky);border-color:#cfe2f7;margin-top:14px">إذا كنت تحت 18 سنة، من المهم أن تشارك نتيجة الفحص مع ولي أمرك أو شخص بالغ تثق به عند طلب تقييم متخصص.</div>':''}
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
<div class="row"><button class="btn ghost" ${S.i?'':'disabled'} onclick="nav(-1)">→ السابق</button>
<button class="btn" ${v===undefined?'disabled':''} onclick="nav(1)">${S.i===n-1?'عرض النتائج':'التالي'} ←</button></div>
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
<div class="grid3 small" style="margin-bottom:12px"><div>تاريخ الفحص<br><b>${date}</b></div><div>الفئة العمرية<br><b>${p.age==='12-17'?'من 12 إلى 17 سنة':'18 سنة فأكثر'}</b></div><div>الأسئلة المجاب عنها<br><b>${a.answered} من ${QUESTIONS.length}</b></div></div>
<p><b>التوصية:</b> ${r[0]}</p>
<div class="warn">⚠️ تنبيه طبي: هذا التقرير نتيجة فحص استكشافي ولا يُعد تشخيصاً طبياً. لا يؤكد ولا ينفي وجود ADHD، ولا يغني عن تقييم طبيب أو أخصائي نفسي مؤهل.</div>
<div class="row no-print"><button class="btn" onclick="window.print()">⬇️ تحميل التقرير PDF</button><button class="btn ghost" onclick="window.print()">🖨️ طباعة التقرير</button><button class="btn ghost" onclick="S.profile={age:'',diag:'',first:''};S.answers={};S.i=0;home()">🔄 إعادة الفحص</button></div>
<p class="small no-print">لحفظ PDF: اختر «حفظ كـ PDF» كوجهة في نافذة الطباعة.</p></div>`)}
function privacy(){show(`<div class="card"><h1 style="font-size:26px">سياسة الخصوصية</h1><ul>
<li>لا نطلب اسمك أو رقم هاتفك أو بريدك الإلكتروني.</li>
<li>لا نخزّن إجاباتك في أي قاعدة بيانات ولا في المتصفح بشكل دائم.</li>
<li>لا نرسل أي بيانات إلى أي جهة خارجية، ولا نستخدم أدوات تتبع إعلانية.</li>
<li>تبقى إجاباتك في ذاكرة الصفحة مؤقتاً أثناء جلستك فقط، وتُمسح عند إعادة الفحص أو إغلاق الصفحة.</li></ul>
<button class="btn" onclick="home()">العودة للرئيسية</button></div>`)}
home();
