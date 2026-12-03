// منطق التحليل مستقل عن الواجهة. لا يعطي تشخيصاً ولا نسب احتمال.
// الحدود تحدد "مستوى تكرار ما أبلغ عنه المستخدم" فقط وليست معايير معتمدة.
// للتطوير: يمكن إضافة أدوات معتمدة (ASRS v1.1، Vanderbilt، Conners) كدوال تحليل بديلة بنفس الشكل.
const GROUPS={
 attention:['أعراض تشتت الانتباه','التركيز، النسيان، التنظيم وإكمال المهام.'],
 hyper:['فرط الحركة والاندفاعية','الحركة المستمرة، الانتظار، المقاطعة والتصرف السريع.'],
 childhood:['وجود الصعوبات منذ الطفولة','هل كانت الأنماط موجودة في سنوات المدرسة الأولى.'],
 impact:['التأثير على الحياة اليومية','الدراسة والعمل والمسؤوليات والجهد المبذول.'],
 related:['أعراض غير تشخيصية مرتبطة','تسارع التفكير والتأجيل وغيرها؛ قد تظهر في حالات كثيرة ولا تُعد معياراً رسمياً.']
};
const LEVELS={low:'تكرار منخفض',mid:'تكرار متوسط',high:'تكرار مرتفع'};
const REC={
 1:['مؤشرات محدودة','إجاباتك لا تُظهر حالياً مجموعة واضحة من المؤشرات التي تستدعي تقييماً متخصصاً، لكن هذا لا يستبعد وجود ADHD. إذا كنت تعاني من صعوبات مستمرة تؤثر على حياتك، يمكنك مناقشتها مع مختص.'],
 2:['مؤشرات تستحق الانتباه','تشير بعض إجاباتك إلى وجود صعوبات في الانتباه أو التنظيم أو التحكم بالاندفاعية. قد يكون من المفيد مناقشة هذه الصعوبات مع طبيب أو أخصائي نفسي.'],
 3:['يُنصح بإجراء تقييم متخصص','تُظهر إجاباتك مجموعة من المؤشرات التي قد تتوافق مع بعض أعراض ADHD، خاصة إذا كانت موجودة منذ الطفولة وتؤثر على أكثر من جانب من حياتك. ننصحك بحجز موعد مع طبيب أو أخصائي مؤهل لإجراء تقييم شامل.']
};
const levelOf=m=>m>=2.5?'high':m>=1.5?'mid':'low';
function analyze(ans){
 const groups=Object.keys(GROUPS).map(g=>{
  const items=QUESTIONS.filter(q=>q.group===g);
  const mean=items.reduce((s,q)=>s+(ans[q.id]||0),0)/items.length;
  return{key:g,label:GROUPS[g][0],desc:GROUPS[g][1],mean,pct:Math.round(mean/4*100),level:levelOf(mean)};
 });
 const L=k=>groups.find(g=>g.key===k).level;
 const coreHigh=L('attention')==='high'||L('hyper')==='high';
 const coreMid=L('attention')!=='low'||L('hyper')!=='low';
 let rec=1;
 if(coreHigh&&L('childhood')!=='low'&&L('impact')!=='low')rec=3;
 else if(coreMid||L('impact')==='high')rec=2;
 const top=QUESTIONS.filter(q=>(ans[q.id]||0)>=3).sort((a,b)=>ans[b.id]-ans[a.id]||a.id-b.id).slice(0,6);
 return{groups,rec,top,answered:Object.keys(ans).length};
}
