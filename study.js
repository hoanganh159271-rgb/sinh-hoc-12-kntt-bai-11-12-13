// Các thành phần hiển thị dùng chung. Dữ liệu bài học nằm trong data/.
(() => {
  "use strict";
  const art=window.BIO12_ART;
  const lessons=window.BIO12_LESSONS;
  const {links,causes}=window.BIO12_REVIEW;
  const sections=Object.fromEntries(lessons.flatMap(l=>l.sections.map(s=>[s.id,s])));
  const meta=q=>links[q.id]||q;
  const sectionOf=target=>target.split("-").slice(0,2).join("-");
  const sectionId=q=>sectionOf(meta(q).target);
  function recall(text) {
    return text.replace(/\[\[(.+?)\]\]/g,(_,v)=>`<span class="recall-unit"><span class="recall-word">${v}</span><button type="button" aria-label="Hiện từ khóa" aria-expanded="false" class="recall-key">•••</button></span>`);
  }
  const switcher=()=>`<button type="button" class="recall-switch" aria-pressed="false" data-recall><i aria-hidden="true"></i><span>Chế độ tự kiểm tra <small>(ẩn từ khóa)</small></span></button>`;
  function overview(lesson) {
    const {fly}=art;
    const flyGroup=(x,dark,short,label,shade)=>fly(x,94,.83,dark,short)+art.mark(x,184,label,shade,20);
    return `<section class="picture" aria-label="Bức tranh tổng quan">
      <div class="scene">
        <div><div class="scene-kicker">Bài 11 · SGK trang 54–59</div>
        <h2>Bức tranh tổng quan</h2><p>${lesson.summary}</p>
        <div class="scene-links"><button data-scroll-to="b11-s1" type="button">Học từ mục I <span aria-hidden="true">↓</span></button>
        <button type="button" data-scroll-to="b11-gamete-lab">Mở mô phỏng</button>
        <button type="button" data-scroll-to="video-lessons">Xem bài giảng</button></div></div>
        <div class="specimen">
          <svg viewBox="0 0 550 208" role="img" aria-label="Ruồi giấm. Hai kiểu bố mẹ là xám dài và đen cụt, hai kiểu tái tổ hợp là xám cụt và đen dài.">
          <path d="M275 12V193" stroke="#a5c8b9" stroke-dasharray="4 7"/>
          ${art.mark(137,24,"Kiểu bố mẹ","#c8edd9",19)}${art.mark(413,24,"Kiểu tái tổ hợp","#ffdaaa",19)}
          ${flyGroup(68,false,false,"Xám dài","#fff")}${flyGroup(203,true,true,"Đen cụt","#fff")}
          ${flyGroup(346,false,true,"Xám cụt","#fff")}${flyGroup(480,true,false,"Đen dài","#fff")}
          </svg><p>Phép lai phân tích ruồi cái F₁ của Morgan</p>
        </div>
      </div>
      <ol class="story">${lesson.overview.map(([name,body],i)=>`<li><b>${i+1}</b><div><h3>${name}</h3><p>${body}</p></div></li>`).join("")}</ol>
      <div class="recall-controls">${switcher()}<span data-recall-note>Thử nhớ rồi chạm vào từng ô để đối chiếu.</span></div>
    </section>`;
  }
  function deepen(s) {
    if(!s.more)return "";
    return `<div class="expand-list">${s.more.map(d=>`<details id="${s.id}-${d.id}" class="learning-target"><summary>${d.title}</summary>
        ${d.body.map(p=>`<p>${recall(p)}</p>`).join("")}${d.figure?art.panel(art.more[d.figure],"theory"):""}
      </details>`).join("")}</div>`;
  }
  function apply(s) {
    const a=s.apply;
    if(!a)return "";
    const sample=window.BIO12_QUIZ.find(q=>q.id===a.q);
    const qIndex=window.BIO12_QUIZ.filter(q=>q.lesson===sample.lesson&&q.type===sample.type).indexOf(sample);
    return `<section class="worked learning-target" id="${s.id}-apply">
      <h3>Dùng kiến thức này để làm dạng bài gì?</h3>
      <h4>${a.name}</h4><p>${a.task}</p>
      <details class="step-answer"><summary>Xem lời giải từng bước</summary>
      <ol>${a.steps.map(t=>`<li>${recall(t)}</li>`).join("")}</ol></details>
      <div class="verdict"><h4>Bẫy hay gặp trong câu Đúng/Sai</h4><p>“${a.trap}”</p>
        <div role="group" aria-label="Nhận định trên đúng hay sai?"><button type="button" data-vote="true" aria-pressed="false">Đúng</button><button type="button" data-vote="false" aria-pressed="false">Sai</button></div>
        <p class="verdict-result" role="status"></p>
      </div>
      <div class="try-links"><a class="btn-primary" href="#on-tap/b11/${sample.type}/${qIndex}">Luyện một câu →</a>
      <button type="button" class="btn-ghost" data-lab="${s.id}">${s.lab}</button></div>
    </section>`;
  }
  function wireTheory(root,state,save,lab) {
    const note=root.querySelector("[data-recall-note]");
    function sync() {
      root.classList.toggle("recalling",!!state.recall11);
      root.querySelectorAll("[data-recall]").forEach(b=>b.setAttribute("aria-pressed",String(!!state.recall11)));
      root.querySelectorAll(".recall-key").forEach(b=>{
        b.setAttribute("aria-expanded","false"); b.setAttribute("aria-label","Hiện từ khóa"); b.textContent="•••";
      });
      if(note)note.textContent=state.recall11?"Chạm ••• để hiện từng từ. Chạm lần nữa để ẩn.":"Thử nhớ rồi chạm vào từng ô để đối chiếu.";
    }
    root.classList.remove("recalling");
    if(!note)return;
    sync();
    root.querySelectorAll("[data-recall]").forEach(b=>b.onclick=()=>{
      const y=b.getBoundingClientRect().top;
      state.recall11=!state.recall11;sync();save();
      window.scrollBy({top:b.getBoundingClientRect().top-y,behavior:"instant"});
    });
    root.querySelectorAll(".recall-key").forEach(b=>b.onclick=()=>{
      const show=b.getAttribute("aria-expanded")!=="true";
      b.setAttribute("aria-expanded",String(show));
      b.textContent=show?b.previousElementSibling.textContent:"•••";
      b.setAttribute("aria-label",show?b.textContent+". Ẩn lại":"Hiện từ khóa");
    });
    root.querySelectorAll("[data-vote]").forEach(b=>b.onclick=()=>{
      const box=b.closest(".verdict"),a=sections[b.closest(".section-card").id].apply;
      const ok=(b.dataset.vote==="true")===a.verdict;
      box.querySelectorAll("button").forEach(t=>t.setAttribute("aria-pressed",String(t===b)));
      const message=box.querySelector(".verdict-result");
      message.classList.toggle("miss",!ok);
      message.textContent=(ok?"Chính xác. ":"Xem lại nhé. ")+"Nhận định "+(a.verdict?"đúng. ":"sai. ")+a.why;
    });
    root.querySelectorAll("[data-lab]").forEach(b=>b.onclick=()=>lab(...sections[b.dataset.lab].preset));
  }
  function goTo(id) {
    const el=document.getElementById(id);
    if(!el)return;
    if(el.tagName==="DETAILS")el.open=true;
    const steps=el.querySelector(".step-answer");
    if(steps && el.classList.contains("worked"))steps.open=true;
    const details=el.closest("details");
    if(details)details.open=true;
    el.tabIndex=-1;
    el.focus({preventScroll:true});
    el.scrollIntoView({block:"start",behavior:"instant"});
  }
  function theoryLink(q,target=meta(q).target) {
    const id=sectionOf(target),s=sections[id];
    const item=s.more?.find(d=>id+"-"+d.id===target);
    const idx=(s.anchors||[]).findIndex(a=>id+"-"+a===target);
    const sub=idx>=0?s.points[idx].match(/<strong>([^<]*)<\/strong>/)?.[1]:"";
    const title=item?.title || (target===id+"-apply"?s.apply.name:sub?.replace(/^\d+\. /,"").replace(/\.$/,"")) || s.title;
    return `<a class="back-topic" href="#ly-thuyet/${q.lesson}/${target}">Ôn lại · ${title} <span aria-hidden="true">↗</span></a>`;
  }
  function hint(q) {
    return `<details class="thought"><summary>Gợi ý hướng tư duy</summary><p>${meta(q).hint}</p></details>`;
  }
  function reasons(q) {
    return q.reasons?`<ul class="reason-list">${q.reasons.map((reason,i)=>`<li class="${i===q.answer?"right":""}"><b>${"ABCD"[i]}</b><span>${reason}</span></li>`).join("")}</ul>`:"";
  }
  function tags(q,state) {
    return `<div class="mistake-tags" data-tag-id="${q.id}" role="group" aria-label="Nguyên nhân sai"><strong>Vì sao mình sai?</strong>${causes.map((c,i)=>`<button type="button" data-cause="${i}" aria-pressed="${state.causes[q.id]===i}">${c}</button>`).join("")}</div>`;
  }
  window.BIO12_STUDY={overview,recall,switcher,deepen,apply,wireTheory,goTo,theoryLink,hint,reasons,tags,sectionId,sections};
})();
