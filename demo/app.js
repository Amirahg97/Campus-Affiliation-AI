"use strict";
const words = {
  ar: {
    skip:"انتقلي إلى المحتوى",navOverview:"نظرة عامة",navExperiment:"مختبر التنبؤ",navPerformance:"تحليل الأداء",navMethod:"البيانات والنموذج",
    localExecution:"استدلال محلي",noUpload:"دون إرسال بيانات",source:"المصدر على GitHub",synthetic:"بيانات اصطناعية فقط",
    heroLabel:"تجربة تعلم عميق",title:"تصنيف الانتماء للحرم الجامعي",intro:"مختبر شبكات عصبية تفاعلي. اختبري النموذج المدرّب، افحصي مخرجاته، وتعرّفي على أدائه على بيانات اصطناعية مستقلة.",start:"ابدئي التجربة",
    warning:"محاكاة تعليمية ببيانات اصطناعية فقط. لا تُستخدم للتحقق من الهوية أو اتخاذ قرارات دخول حقيقية.",snapshot:"أداء النموذج على مجموعة الاختبار",
    experimentDesc:"اختاري حالة افتراضية لتشغيل النموذج المدرّب في المتصفح.",ready:"النموذج جاهز",inputs:"مدخلات النموذج",inputHint:"6 مؤشرات ثنائية ودرجة تحقق إضافية",reset:"إعادة ضبط",presets:"حالات جاهزة",
    sample1:"حالة انتماء",sample0:"حالة غير منتمية",score:"درجة التحقق الإضافي",predict:"تشغيل التصنيف",prediction:"مخرجات الشبكة العصبية",predictionSub:"تصنيف ثنائي · Sigmoid",
    modelScore:"درجة النموذج",rule:"القاعدة المرجعية",threshold:"عتبة التصنيف",uncalibrated:"الدرجة غير معايرة وليست احتمالًا موثوقًا للانتماء الحقيقي.",export:"تنزيل نتيجة التجربة",
    history:"سجل التجارب",historyHint:"آخر 5 تنبؤات في الجلسة الحالية، دون حفظ أو إرسال.",clear:"مسح السجل",runNo:"التجربة",caseType:"تصنيف النموذج",match:"التوافق",emptyHistory:"لا توجد تجارب بعد.",
    evaluationHint:"تقييم مستقل ومقارنة مع القواعد المرجعية.",learning:"منحنيات التدريب",loss:"الخسارة",accuracy:"الدقة",precision:"الإحكام",recall:"الاستدعاء",f1:"F1",
    train:"التدريب",validation:"التحقق",test:"الاختبار",matrix:"مصفوفة الالتباس",matrixCaption:"النتائج الفعلية مقارنة بالتنبؤات",pred0:"متوقع 0",pred1:"متوقع 1",actual0:"فعلي 0",actual1:"فعلي 1",
    comparison:"مقارنة دقة التصنيف",comparisonSub:"مقارنة على نفس مجموعة الاختبار.",comparisonHint:"تتفوق القاعدة المرجعية قليلًا لأنها مشتقة من قاعدة توليد التسميات الاصطناعية؛ لا تدّعي التجربة تفوق ANN عليها.",ann:"الشبكة العصبية",baseline:"القاعدة المرجعية",majority:"الفئة الأكثرية",
    methodDesc:"من توليد البيانات إلى التنبؤ القابل لإعادة الإنتاج.",dataTitle:"مجموعة البيانات الاصطناعية",cleanRecords:"سجل بعد إزالة التكرارات",
    architecture:"معمارية النموذج",architectureHint:"شبكة كثيفة بثلاث طبقات قابلة للتدريب.",parameters:"المعاملات",optimizer:"المحسّن",lossFunction:"دالة الخسارة",seed:"البذرة العشوائية",limitations:"هذه نتائج تعليمية على بيانات اصطناعية، وليست دليلًا على صلاحية النموذج في تطبيقات الأمان أو اتخاذ قرارات بشأن أشخاص حقيقيين.",
    yes:"نعم (1)",no:"لا (0)",positive:"منتمٍ (افتراضي)",negative:"غير منتمٍ (افتراضي)",pending:"بانتظار تشغيل التصنيف",pendingHint:"عدّلي المدخلات ثم شغّلي النموذج.",resultHint:"تصنيف تعليمي عند عتبة 0.5، وليس قرار دخول.",same:"متوافق",different:"مختلف",best:"أفضل حقبة وفق خسارة التحقق",epoch:"الحقبة",
    features:["وجود معرّف افتراضي","حالة التسجيل","حالة البطاقة","مطابقة السجل الافتراضي","صلاحية افتراضية","حالة الحساب"]
  },
  en: {
    skip:"Skip to content",navOverview:"Overview",navExperiment:"Prediction lab",navPerformance:"Model performance",navMethod:"Data & model",
    localExecution:"Local inference",noUpload:"No data uploaded",source:"Source on GitHub",synthetic:"Synthetic data only",
    heroLabel:"Deep learning experiment",title:"Campus affiliation classification",intro:"An interactive neural lab. Run a trained network, inspect its predictions, and explore its performance on independent synthetic data.",start:"Launch experiment",
    warning:"Educational simulation with synthetic data only. Do not use it for identity verification or real access decisions.",snapshot:"Held-out model performance",
    experimentDesc:"Explore a fictional case and run the trained model in your browser.",ready:"Model ready",inputs:"Model inputs",inputHint:"6 binary indicators and an extra verification score",reset:"Reset",presets:"Sample cases",
    sample1:"Affiliated sample",sample0:"Non-affiliated sample",score:"Extra verification score",predict:"Run classification",prediction:"Neural network output",predictionSub:"Binary classification · Sigmoid",
    modelScore:"Model score",rule:"Reference rule",threshold:"Decision threshold",uncalibrated:"The score is uncalibrated and is not a reliable probability of real affiliation.",export:"Download experiment result",
    history:"Experiment history",historyHint:"Last 5 predictions in this session. Never stored or uploaded.",clear:"Clear history",runNo:"Run",caseType:"Model classification",match:"Agreement",emptyHistory:"No experiments yet.",
    evaluationHint:"Held-out evaluation and reference-rule comparison.",learning:"Learning curves",loss:"Loss",accuracy:"Accuracy",precision:"Precision",recall:"Recall",f1:"F1",
    train:"Training",validation:"Validation",test:"Test",matrix:"Confusion matrix",matrixCaption:"Actual versus predicted classes",pred0:"Predicted 0",pred1:"Predicted 1",actual0:"Actual 0",actual1:"Actual 1",
    comparison:"Accuracy comparison",comparisonSub:"All methods use the same held-out test set.",comparisonHint:"The reference rule performs slightly better because it derives from the synthetic labeling rule; this experiment does not claim the ANN outperforms it.",ann:"Neural network",baseline:"Reference rule",majority:"Majority baseline",
    methodDesc:"From data generation to reproducible inference.",dataTitle:"Synthetic dataset",cleanRecords:"records after deduplication",
    architecture:"Model architecture",architectureHint:"Dense neural network with three trainable layers.",parameters:"Parameters",optimizer:"Optimizer",lossFunction:"Loss function",seed:"Random seed",limitations:"These educational results on synthetic data are not evidence of safe real-world security or decision-making about people.",
    yes:"Yes (1)",no:"No (0)",positive:"Affiliated (fictional)",negative:"Non-affiliated (fictional)",pending:"Ready for classification",pendingHint:"Change the inputs and run the model.",resultHint:"Educational classification at threshold 0.5, not an entry decision.",same:"Agreement",different:"Different",best:"Best validation-loss epoch",epoch:"Epoch",
    features:["Fictional ID exists","Enrollment status","Card status","Fictional record match","Fictional validity","Account status"]
  }
};
const $=id=>document.getElementById(id);
const percent=n=>(100*n).toFixed(2)+"%";
const format=n=>new Intl.NumberFormat("en-US").format(n);
const m=CAMPUS_METRICS;
const fields=CAMPUS_MODEL.features.slice(0,6);
const sections=["overview","experiment","performance","methodology"];
const sectionKeys=["navOverview","navExperiment","navPerformance","navMethod"];
let lang="ar", last=null, runId=0, history=[], selectedSample=null, chartMode="loss", activeSection="overview";
const classText=n=>n?words[lang].positive:words[lang].negative;

function make(tag,cls,text) {
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(text!==undefined)el.textContent=text;
  return el;
}
function initFields(){
  fields.forEach(key=>{
    const field=make("fieldset","field");
    const legend=make("legend");legend.id="label-"+key;
    const segment=make("div","segment");
    for(const v of [1,0]){
      const label=make("label"),input=make("input"),text=make("span");
      input.type="radio";input.name=key;input.id=key+"-"+v;input.value=String(v);
      input.defaultChecked=v===1;input.checked=v===1;text.id="choice-"+key+"-"+v;
      label.append(input,text);segment.append(label);
    }
    field.append(legend,segment);$("fields").append(field);
  });
}
function currentInput(){
  const x=Object.fromEntries(fields.map(k=>[k,Number(document.querySelector('input[name="'+k+'"]:checked').value)]));
  x.extra_verification_score=Number($("score").value);
  return x;
}
function updateScore(){$("scoreValue").value=$("score").value}
function setSampleState(value){
  selectedSample=value;
  $("sample1").setAttribute("aria-pressed",String(value===1));
  $("sample0").setAttribute("aria-pressed",String(value===0));
}
function sample(positive){
  fields.forEach((k,i)=>{$(k+"-"+(positive||i%2===0?1:0)).checked=true});
  $("score").value=positive?75:25;updateScore();setSampleState(positive?1:0);run();
}
function reset(){
  fields.forEach(k=>{$(k+"-0").checked=true});
  $("score").value=50;updateScore();setSampleState(null);last=null;showResult();
}
function run(){
  const input=currentInput(), output=infer(input,CAMPUS_MODEL);
  last={id:++runId,input,...output};
  history=[last,...history].slice(0,5);showResult();renderHistory();
}
function markPending(){last=null;setSampleState(null);showResult()}
function showResult(){
  const t=words[lang],g=$("gauge"),state=$("resultState"),marker=$("scaleMarker");
  if(!last){
    g.style.setProperty("--score","0%");g.style.setProperty("--gauge-color","#a8f0cc");
    $("scoreText").textContent="—";state.dataset.state="pending";$("classification").textContent=t.pending;
    $("baseline").textContent="—";$("resultHint").textContent=t.pendingHint;
    marker.style.display="none";$("export").disabled=true;return;
  }
  const score=Math.max(0,Math.min(1,last.score));
  $("scoreText").textContent=percent(score);
  g.style.setProperty("--score",score*100+"%");
  g.style.setProperty("--gauge-color",last.label?"#a8f0cc":"#efb583");
  state.dataset.state=last.label?"positive":"negative";
  $("classification").textContent=classText(last.label);
  $("baseline").textContent=classText(last.baseline);
  $("resultHint").textContent=t.resultHint;
  marker.style.display="block";marker.style.left=score*100+"%";
  $("export").disabled=false;
}
function renderHistory(){
  const t=words[lang], body=$("historyBody");
  body.replaceChildren(...history.map(item=>{
    const row=make("tr"),n=make("td",null,String(item.id));
    const cls=make("td"),pill=make("span","class-pill"+(item.label?"":" negative"),classText(item.label));
    cls.append(pill);
    const score=make("td",null,percent(item.score));score.dir="ltr";
    const baseline=make("td",null,classText(item.baseline));
    const agreement=make("td",item.baseline===item.label?"":"different",item.baseline===item.label?t.same:t.different);
    [n,cls,score,baseline,agreement].forEach((cell,i)=>{cell.dataset.label=[t.runNo,t.caseType,t.modelScore,t.rule,t.match][i]});
    row.append(n,cls,score,baseline,agreement);return row;
  }));
  $("historyEmpty").hidden=history.length!==0;$("clearHistory").disabled=history.length===0;
}
function download(){
  if(!last)return;
  const data={schema:"campus-affiliation-synthetic-experiment",experiment:last.id,synthetic_only:true,features:last.input,
    model_score:last.score,model_class:last.label,reference_rule_class:last.baseline,threshold:CAMPUS_MODEL.threshold,
    note:"Educational synthetic classification only. Uncalibrated score; not an access decision."};
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+"\n"],{type:"application/json"}));
  const link=make("a");link.href=url;link.download="campus-experiment-"+last.id+".json";
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function renderMetrics(){
  const t=words[lang];
  $("metrics").replaceChildren(...[["accuracy","ACC"],["precision","PREC"],["recall","REC"],["f1","F1"]].map(([k,abbr])=>{
    const card=make("div","kpi"),head=make("div","kpi-head"),label=make("span",null,t[k]),tag=make("span","kpi-abbr",abbr);
    head.append(label);if(k!=="f1")head.append(tag);
    const strong=make("strong",null,percent(m.test[k])),bar=make("div","kpi-meter"),fill=make("i");
    fill.style.width=m.test[k]*100+"%";bar.setAttribute("aria-hidden","true");bar.append(fill);card.append(head,strong,bar);return card;
  }));
  const count=format(m.splits.test);
  $("testCount").textContent=lang==="ar"?count+" حالة اختبار مستقلة":count+" held-out cases";
  $("performanceCount").textContent=lang==="ar"?count+" حالة اصطناعية":count+" synthetic test cases";
  const cm=m.test.confusion_matrix,total=cm.flat().reduce((a,b)=>a+b,0),correct=cm[0][0]+cm[1][1], errors=total-correct;
  cm.forEach((row,i)=>row.forEach((n,j)=>$("m"+i+j).textContent=format(n)));
  $("errorCount").textContent=lang==="ar"?format(errors)+" أخطاء":format(errors)+" errors";
  $("matrixSummary").textContent=lang==="ar"?format(correct)+" تنبؤًا صحيحًا من "+format(total):format(correct)+" correct predictions out of "+format(total);
  $("bars").replaceChildren(...[[t.ann,m.test.accuracy],[t.baseline,m.rule_baseline.accuracy],[t.majority,m.majority_baseline.accuracy]].map(([label,val])=>{
    const bar=make("div","bar"),name=make("span",null,label),track=make("div","track"),fill=make("div","fill"),value=make("strong",null,percent(val));
    fill.style.width=val*100+"%";track.setAttribute("aria-hidden","true");track.append(fill);bar.append(name,track,value);return bar;
  }));
  $("epochHint").textContent=lang==="ar"?format(m.epochs_run)+" حقبة · توقف مبكر":" "+format(m.epochs_run)+" epochs · early stopping";
  $("bestEpoch").textContent=t.best+" "+m.best_epoch;
  $("dataTotal").textContent=format(m.rows_clean);
  $("dataFacts").textContent=lang==="ar"?format(m.rows_raw)+" سجلًا أوليًا · "+format(m.duplicate_rows_removed)+" تكرارًا مُزالًا":format(m.rows_raw)+" raw records · "+format(m.duplicate_rows_removed)+" duplicates removed";
  const splitItems=[["train",m.splits.train],["validation",m.splits.validation],["test",m.splits.test]];
  $("splitTrack").replaceChildren(...splitItems.map(([,n])=>{const el=make("span");el.style.width=n/m.rows_clean*100+"%";return el}));
  $("splitList").replaceChildren(...splitItems.map(([k,n])=>{
    const row=make("div","split-row"),dot=make("i"),label=make("span",null,t[k]),value=make("b",null,format(n)+" · "+(100*n/m.rows_clean).toFixed(0)+"%");
    row.append(dot,label,value);return row;
  }));
  $("parameters").textContent=format(m.parameters);$("seed").textContent=m.seed;
}
function selectSection(id){
  activeSection=id;
  document.querySelectorAll(".nav-link").forEach(a=>{
    const active=a.dataset.section===id;
    a.classList.toggle("active",active);
    if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");
  });
  const caption=document.querySelector(".breadcrumb span:last-child");
  caption.textContent=words[lang][sectionKeys[sections.indexOf(id)]];
}
function render(){
  const t=words[lang];
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  $("language").textContent=lang==="ar"?"English":"العربية";$("language").lang=lang==="ar"?"en":"ar";
  document.querySelectorAll("[data-t]").forEach(el=>{const value=t[el.dataset.t];if(value!==undefined)el.textContent=value});
  fields.forEach((k,i)=>{$("label-"+k).textContent=t.features[i];$("choice-"+k+"-1").textContent=t.yes;$("choice-"+k+"-0").textContent=t.no});
  renderMetrics();renderHistory();showResult();selectSection(activeSection);
  $("networkChart").setAttribute("aria-label",lang==="ar"?"شبكة عصبية: 7 مدخلات، 16 و8 خلية مخفية، ومخرج واحد.":"Neural network: 7 inputs, 16 and 8 hidden units, and one output.");
  drawNetwork();drawLearning();
}
// Canvas visuals are rendered from the exported model and its actual recorded
// training history. The charts have accompanying text data and summaries.
function canvasContext(canvas){
  const r=canvas.getBoundingClientRect(),w=Math.max(1,r.width),h=Math.max(1,r.height);
  const dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  const ctx=canvas.getContext("2d");
  if(!ctx)return null;
  ctx.scale(dpr,dpr);ctx.clearRect(0,0,w,h);return {ctx,w,h};
}
function drawNetwork(){
  const c=canvasContext($("networkChart"));if(!c)return;
  const {ctx,w,h}=c, sizes=[CAMPUS_MODEL.features.length,...CAMPUS_MODEL.layers.map(l=>l.bias.length)];
  const margin=11, xs=sizes.map((_,i)=>w*(i+.5)/sizes.length);
  const nodes=sizes.map((count,i)=>Array.from({length:count},(_,j)=>({
    x:xs[i],y:count===1?h/2 : h/2+(j-(count-1)/2)*Math.min(19,(h-2*margin)/(count-1))
  })));
  CAMPUS_MODEL.layers.forEach((l,i)=>{
    const max=Math.max(...l.kernel.flat().map(Math.abs),1e-9);
    l.kernel.forEach((row,j)=>row.forEach((weight,k)=>{
      const strength=Math.abs(weight)/max,start=nodes[i][j],end=nodes[i+1][k];
      ctx.strokeStyle="rgba(107,207,179,"+(.055+strength*.38)+")";
      ctx.lineWidth=.55+strength*.55;
      ctx.beginPath();ctx.moveTo(start.x,start.y);ctx.lineTo(end.x,end.y);ctx.stroke();
    }));
  });
  nodes.forEach((layer,i)=>layer.forEach(n=>{
    const r=i===nodes.length-1?7:i===0?4.3:Math.min(3.8,(h-22)/34);
    ctx.beginPath();ctx.arc(n.x,n.y,r,0,Math.PI*2);
    ctx.fillStyle=i===nodes.length-1?"#b8f5d2":i===0?"#a4e9c5":"#6fc7af";ctx.fill();
    if(i===0||i===nodes.length-1){ctx.strokeStyle="#9aeac380";ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(n.x,n.y,r+3,0,Math.PI*2);ctx.stroke()}
  }));
}
function drawLearning(){
  const c=canvasContext($("learningChart"));if(!c)return;
  const {ctx,w,h}=c,t=words[lang],isLoss=chartMode==="loss";
  const training=m.history[isLoss?"loss":"accuracy"],validation=m.history[isLoss?"val_loss":"val_accuracy"];
  const padding={left:42,right:13,top:13,bottom:29},pw=Math.max(1,w-padding.left-padding.right),ph=Math.max(1,h-padding.top-padding.bottom);
  let max=isLoss?Math.ceil(Math.max(...training,...validation)*5)/5:1;max=Math.max(max,.2);
  const x=i=>padding.left+i/(training.length-1)*pw,y=v=>padding.top+(1-v/max)*ph;
  ctx.font="10px system-ui, sans-serif";ctx.fillStyle="#63796e";ctx.textAlign="right";ctx.textBaseline="middle";
  for(let i=0;i<=4;i++){
    const value=i*max/4,yy=y(value);ctx.strokeStyle="#e5ebe7";ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(padding.left,yy);ctx.lineTo(w-padding.right,yy);ctx.stroke();
    ctx.fillText(isLoss?value.toFixed(2):Math.round(value*100)+"%",padding.left-7,yy);
  }
  ctx.textAlign="center";ctx.textBaseline="top";
  for(let i of [0,5,11,17,training.length-1]){
    if(i>=training.length)continue;ctx.fillText(String(i+1),x(i),h-padding.bottom+7);
  }
  const best=m.best_epoch-1;
  if(best>=0&&best<training.length){
    ctx.save();ctx.strokeStyle="#a2b1a7";ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(x(best),padding.top);ctx.lineTo(x(best),h-padding.bottom);ctx.stroke();ctx.restore();
  }
  [[training,"#17876d"],[validation,"#7785ba"]].forEach(([values,color])=>{
    ctx.strokeStyle=color;ctx.lineWidth=2.1;ctx.lineJoin="round";ctx.lineCap="round";ctx.beginPath();
    values.forEach((v,i)=>i===0?ctx.moveTo(x(i),y(v)):ctx.lineTo(x(i),y(v)));ctx.stroke();
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x(best),y(values[best]),3,0,Math.PI*2);ctx.fill();
  });
  const bestVal=validation[best];
  $("curveSummary").textContent=lang==="ar"?
    t.best+" "+m.best_epoch+" · "+t.validation+" ("+t[chartMode]+"): "+(isLoss?bestVal.toFixed(4):percent(bestVal)):
    t.best+" "+m.best_epoch+" · "+t.validation+" "+t[chartMode].toLowerCase()+": "+(isLoss?bestVal.toFixed(4):percent(bestVal));
  $("learningChart").setAttribute("aria-label",lang==="ar"?"منحنى "+t[chartMode]+" خلال "+m.epochs_run+" حقبة للتدريب والتحقق.":t[chartMode]+" across "+m.epochs_run+" training and validation epochs.");
}
function setChartMode(mode){
  chartMode=mode;
  $("showLoss").setAttribute("aria-pressed",String(mode==="loss"));$("showAccuracy").setAttribute("aria-pressed",String(mode==="accuracy"));
  drawLearning();
}
initFields();
$("form").addEventListener("submit",e=>{
  e.preventDefault();run();
  if(window.innerWidth<=720)document.querySelector(".result-panel").scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
});
$("form").addEventListener("input",()=>{updateScore();markPending()});
$("sample1").addEventListener("click",()=>sample(true));
$("sample0").addEventListener("click",()=>sample(false));
$("reset").addEventListener("click",reset);
$("export").addEventListener("click",download);
$("clearHistory").addEventListener("click",()=>{history=[];renderHistory()});
$("language").addEventListener("click",()=>{lang=lang==="ar"?"en":"ar";render()});
$("showLoss").addEventListener("click",()=>setChartMode("loss"));
$("showAccuracy").addEventListener("click",()=>setChartMode("accuracy"));
document.querySelectorAll(".nav-link").forEach(a=>a.addEventListener("click",()=>selectSection(a.dataset.section)));
let scheduled=false;
window.addEventListener("scroll",()=>{
  if(scheduled)return;scheduled=true;
  requestAnimationFrame(()=>{
    const top=window.innerWidth<=950?132:94;
    let section=sections[0];
    for(const id of sections)if($(id).getBoundingClientRect().top<=top)section=id;
    if(section!==activeSection)selectSection(section);
    scheduled=false;
  });
},{passive:true});
if("ResizeObserver" in window){
  const resize=new ResizeObserver(()=>{drawNetwork();drawLearning()});
  resize.observe($("networkChart"));resize.observe($("learningChart"));
}else window.addEventListener("resize",()=>{drawNetwork();drawLearning()});
render();sample(true);
