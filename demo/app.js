"use strict";
const words = {
 ar: {eyebrow:"تجربة الشبكات العصبية الاصطناعية",title:"تصنيف الانتماء للحرم الجامعي",intro:"مختبر تفاعلي يوضح كيف تتعلم شبكة عصبية من بيانات اصطناعية وتُجري تصنيفًا ثنائيًا لحالة افتراضية.",synthetic:"بيانات اصطناعية فقط",warning:"لأغراض تعليمية فقط — لا تُدخل بيانات أشخاص حقيقيين. لا تُستخدم النتائج للتحقق من الهوية أو السماح بالدخول أو رفضه.",inputs:"مدخلات الحالة الافتراضية",inputCount:"7 مدخلات",pending:"شغّلي التصنيف لتحديث النتيجة",inputHint:"عدّلي المؤشرات ثم اختبري النموذج.",sample1:"مثال افتراضي إيجابي",sample0:"مثال افتراضي سلبي",score:"درجة التحقق الإضافي",predict:"تشغيل التصنيف",prediction:"نتيجة الشبكة العصبية",modelScore:"درجة النموذج",rule:"تصنيف القاعدة المرجعية",uncalibrated:"الدرجة غير معايرة وليست احتمالًا موثوقًا للانتماء الحقيقي.",evaluation:"تقييم النموذج",testOnly:"مجموعة اختبار مستقلة",matrix:"مصفوفة الالتباس",matrixCaption:"الأعداد الفعلية والمتوقعة · الفئة 1 هي الإيجابية",pred0:"متوقع 0",pred1:"متوقع 1",actual0:"فعلي 0",actual1:"فعلي 1",comparison:"مقارنة الدقة",comparisonHint:"القاعدة المرجعية مشتقة من قاعدة توليد التسميات، ولذلك لا تدّعي التجربة تفوق ANN عليها.",architecture:"معمارية الشبكة",architectureHint:"طبقتان مخفيتان، ReLU وSigmoid، مع Adam والتوقف المبكر.",source:"الكود على GitHub",yes:"نعم (1)",no:"لا (0)",positive:"منتمٍ (افتراضي)",negative:"غير منتمٍ (افتراضي)",resultHint:"تصنيف تعليمي عند عتبة 0.5، وليس قرار دخول.",accuracy:"الدقة",precision:"الإحكام",recall:"الاستدعاء",f1:"F1",ann:"الشبكة العصبية",baseline:"القاعدة المرجعية",majority:"الفئة الأكثرية",features:["وجود معرّف افتراضي","حالة التسجيل","حالة البطاقة","مطابقة السجل الافتراضي","صلاحية افتراضية","حالة الحساب"]},
 en: {eyebrow:"Artificial neural network experiment",title:"Campus affiliation classification",intro:"An interactive lab showing how an ANN learns from synthetic data and predicts a fictional case's binary class.",synthetic:"Synthetic data only",warning:"Educational only — do not enter real personal information. Results must not be used for identity verification, access grants or denials.",inputs:"Fictional case inputs",inputCount:"7 inputs",pending:"Run classification to update the result",inputHint:"Change the indicators, then run the model.",sample1:"Positive synthetic sample",sample0:"Negative synthetic sample",score:"Extra verification score",predict:"Run classification",prediction:"Neural network prediction",modelScore:"Model score",rule:"Reference rule classification",uncalibrated:"The score is uncalibrated; it is not a reliable probability of real affiliation.",evaluation:"Model evaluation",testOnly:"Held-out test set",matrix:"Confusion matrix",matrixCaption:"Actual vs predicted counts · class 1 is positive",pred0:"Predicted 0",pred1:"Predicted 1",actual0:"Actual 0",actual1:"Actual 1",comparison:"Accuracy comparison",comparisonHint:"The reference rule generates the synthetic labels; this experiment does not claim the ANN outperforms it.",architecture:"Neural network architecture",architectureHint:"Two hidden layers, ReLU and sigmoid, Adam optimizer and early stopping.",source:"Source on GitHub",yes:"Yes (1)",no:"No (0)",positive:"Affiliated (fictional)",negative:"Non-affiliated (fictional)",resultHint:"Educational classification at threshold 0.5, not an entry decision.",accuracy:"Accuracy",precision:"Precision",recall:"Recall",f1:"F1",ann:"Neural network",baseline:"Reference rule",majority:"Majority class",features:["Fictional ID exists","Enrollment status","Card status","Fictional record match","Fictional validity","Account status"]}
};
let lang="ar", last=null;
const $=id=>document.getElementById(id);
const percent=n=>(100*n).toFixed(2)+"%";
const fields=CAMPUS_MODEL.features.slice(0,6);
for(const key of fields){
 const label=document.createElement("label");label.className="field";
 const name=document.createElement("span");name.id="label-"+key;
 const select=document.createElement("select");select.name=key;select.id=key;
 for(const v of [1,0]){const option=document.createElement("option");option.value=v;select.append(option);}
 label.append(name,select);$("fields").append(label);
}
function sample(positive){fields.forEach((k,i)=>{$(k).value=positive||i%2===0?"1":"0"});$("score").value=positive?75:25;updateScore();run();}
function updateScore(){$("scoreValue").value=$("score").value;}
function run(){const x=Object.fromEntries(fields.map(k=>[k,Number($(k).value)]));x.extra_verification_score=Number($("score").value);last=infer(x,CAMPUS_MODEL);showResult();}
function showResult(){const t=words[lang];if(!last){$("gauge").style.setProperty("--score","0%");$("scoreText").textContent="—";$("classification").textContent=t.pending;$("baseline").textContent="—";$("resultHint").textContent="";return;}$("scoreText").textContent=percent(last.score);$("gauge").style.setProperty("--score",100*last.score+"%");$("classification").textContent=last.label?t.positive:t.negative;$("baseline").textContent=last.baseline?t.positive:t.negative;$("resultHint").textContent=t.resultHint;}
function render(){
 const t=words[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";$("language").textContent=lang==="ar"?"English":"العربية";$("language").lang=lang==="ar"?"en":"ar";
 document.querySelectorAll("[data-t]").forEach(el=>el.textContent=t[el.dataset.t]);
 fields.forEach((k,i)=>{$("label-"+k).textContent=t.features[i];$(k).options[0].text=t.yes;$(k).options[1].text=t.no;});
 const m=CAMPUS_METRICS;
 $("evaluationHint").textContent=lang==="ar"?m.splits.test+" حالة اختبار اصطناعية لم تُستخدم في التدريب.":m.splits.test+" synthetic test cases, never used in training.";
 $("metrics").replaceChildren(...["accuracy","precision","recall","f1"].map(k=>{const d=document.createElement("div");d.className="metric";const s=document.createElement("span");s.textContent=t[k];const v=document.createElement("strong");v.textContent=percent(m.test[k]);d.append(s,v);return d;}));
 m.test.confusion_matrix.forEach((row,i)=>row.forEach((n,j)=>{const cell=$("m"+i+j);cell.textContent=n;cell.classList.toggle("error",i!==j);}));
 $("bars").replaceChildren(...[[t.ann,m.test.accuracy],[t.baseline,m.rule_baseline.accuracy],[t.majority,m.majority_baseline.accuracy]].map(([label,val])=>{const d=document.createElement("div");d.className="bar";const h=document.createElement("div");h.className="label";const l=document.createElement("span");l.textContent=label;const v=document.createElement("strong");v.textContent=percent(val);h.append(l,v);const tr=document.createElement("div");tr.className="track";const f=document.createElement("div");f.className="fill";f.style.width=100*val+"%";tr.append(f);d.append(h,tr);return d;}));
 $("parameters").textContent=m.parameters+(lang==="ar"?" معامل":" parameters");
 $("dataFacts").textContent=lang==="ar"?"السجلات بعد إزالة التكرار: "+m.rows_clean+" · تدريب: "+m.splits.train+" · تحقق: "+m.splits.validation+" · اختبار: "+m.splits.test+".":"After deduplication: "+m.rows_clean+" · Train: "+m.splits.train+" · Validation: "+m.splits.validation+" · Test: "+m.splits.test+".";
 showResult();
}
$("form").addEventListener("submit",e=>{e.preventDefault();run()});
$("form").addEventListener("input",()=>{last=null;showResult();});
$("score").addEventListener("input",updateScore);
$("sample1").addEventListener("click",()=>sample(true));
$("sample0").addEventListener("click",()=>sample(false));
$("language").addEventListener("click",()=>{lang=lang==="ar"?"en":"ar";render()});
render();sample(true);
