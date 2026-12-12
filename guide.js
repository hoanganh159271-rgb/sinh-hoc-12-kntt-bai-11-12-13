(function guidedReading(){
  "use strict";
  const videos=window.BIO12_LECTURES;
  const strokes = {
    play:'<path d="m8 5 11 7-11 7Z" fill="currentColor" stroke-width="1.3"/>',
    zoom:'<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
    back:'<path d="m15 6-6 6 6 6"/>', next:'<path d="m9 6 6 6-6 6"/>',
    done:'<path d="m5 12 5 5L20 6"/>',
    book:'<path d="M12 20Q8 17 2 18V4q6-1 10 2 4-3 10-2v14q-6-1-10 2Zm0 0V6"/>',
    out:'<path d="M14 4h6v6M20 4 10 14M10 5H4v15h15v-6"/>',
    list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>',
    figure:'<path d="M3 3h18v18H3zM3 16l6-6 6 6 3-3 3 3"/><circle cx="16" cy="8" r="1"/>'
  };
  const icon=k=>`<svg class="guide-icon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${strokes[k]}</svg>`;
  const two=n=>String(n).padStart(2,"0");
  const seconds=clock=>Number(clock.slice(0,2))*60+Number(clock.slice(-2));
  const link=(video,sec=0)=>`https://www.youtube.com/watch?v=${video.id}&amp;t=${sec}s`;
  const assetURL=svg=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
  const external=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ${icon("out")}</a>`;
  function sectionLinks(id,sec){
    const {topics}=videos[id];
    const related=topics.map((t,i)=>t.section===Number(sec.id.split("-s")[1])?
      `<button type="button" data-seek="${i}">${icon("play")} ${t.time} · ${t.label}</button>`:"").join("");
    if(!related) return "";
    return `<div class="section-links" role="group" aria-label="Xem đoạn giảng liên quan">${related}</div>`;
  }
  function sources(id){
    const v=videos[id];
    const refs=[
      [link(v),"Bài giảng gốc · VietJack THPT Official"],[v.reading,"Lý thuyết Kết nối tri thức · VietJack"],
      ...({
        b11:[["https://www.genome.gov/genetics-glossary/Centimorgan-cM","Đơn vị bản đồ di truyền · NHGRI"]],
        b12:[
          ["https://medlineplus.gov/genetics/understanding/mutationsanddisorders/structuralchanges/","Biến đổi cấu trúc NST · MedlinePlus"],
          ["https://medlineplus.gov/genetics/condition/chronic-myeloid-leukemia/","Chuyển đoạn giữa NST 9 và 22 · MedlinePlus"]
        ],
        b13:[
          ["https://medlineplus.gov/genetics/understanding/testing/differenttests/","Sàng lọc và chẩn đoán · MedlinePlus"],
          ["https://medlineplus.gov/genetics/condition/phenylketonuria/","PKU · MedlinePlus"],
          ["https://medlineplus.gov/genetics/gene/pah/","Gene PAH · MedlinePlus"],
          ["https://medlineplus.gov/genetics/condition/leber-hereditary-optic-neuropathy/","Bệnh thần kinh thị giác di truyền Leber · MedlinePlus"],
          ["https://medlineplus.gov/genetics/condition/familial-hypercholesterolemia/","Tăng cholesterol máu gia đình · MedlinePlus"],
          ["https://www.cancer.gov/about-cancer/understanding/what-is-cancer","Gene và ung thư · NCI"],
          ["https://medlineplus.gov/genetics/condition/down-syndrome/","Các dạng hội chứng Down · MedlinePlus"],
          ["https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/luxturna","RPE65 · FDA"],
          ["https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease","Liệu pháp cho bệnh hồng cầu hình liềm · FDA"]
        ]
      })[id]
    ];
    return `<details class="guide-sources"><summary>Nguồn bài giảng và tài liệu đối chiếu</summary>
      <p>${id==="b11"?"Bài giảng năm 2021 của cô Kim Tuyến dùng cách gọi “gen”. Trang dùng “gene” theo sách Kết nối tri thức và bổ sung phần bản đồ di truyền. ":""}Các mốc mở gần đầu từng ý. Sơ đồ, ví dụ mở rộng và câu tự kiểm tra được biên soạn riêng cho trang.</p><ul>${refs.map(r=>`<li>${external(...r)}</li>`).join("")}</ul></details>`;
  }
  function mount(root, lesson, state, save, zoom){
    const {id}=lesson;
    const video=videos[id];
    const topics=video.topics;
    state.guide??={};
    const saved=state.guide[id]??={};
    const deck=root.querySelector("#video-lessons");
    let index=Math.max(0,topics.findIndex(t=>t.figure===saved.current));
    let playing=false;
    let diagram;
    function showTarget(el){
      el.focus({preventScroll:true});
      el.scrollIntoView({block:"start",behavior:"instant"});
    }
    deck.innerHTML=`
      <aside class="guide-menu" aria-label="Mục lục video">
        <div class="guide-menu-head">
          <div class="guide-title"><h2>Học theo video</h2><span class="guide-duration">${video.duration}</span></div>
          <p>VietJack THPT Official · ${video.credit}</p>
        </div>
        <div class="guide-mobile"><select aria-label="Chọn phần của bài giảng">${topics.map((t,i)=>`<option value="${i}">${t.time} · ${t.label}</option>`).join("")}</select></div>
        <ol class="guide-list">${topics.map((t,i)=>`<li>
          <button class="guide-topic" type="button" data-topic="${i}"><span class="guide-number">${two(i+1)}</span><span>${t.label}</span></button>
          <button class="guide-time" type="button" data-seek="${i}" aria-label="Phát từ ${t.time} · ${t.label}">${icon("play")}${t.time}</button>
        </li>`).join("")}</ol>
        <div class="guide-progress"><span></span><progress max="${topics.length}" value="0" aria-label="Tiến độ câu tự kiểm tra"></progress></div>
        <button type="button" class="guide-full" data-start>${icon("play")} Xem từ đầu</button>
      </aside>
      <div class="guide-body">
        <div class="guide-topline">
          <span class="guide-counter"></span>
          <div class="guide-nav"><button type="button" aria-label="Phần trước" data-turn="-1">${icon("back")}</button>
          <button type="button" aria-label="Phần tiếp" data-turn="1">${icon("next")}</button></div>
        </div>
        <h2 class="guide-question" aria-live="polite"></h2>
        <div class="guide-stage"></div>
        <div class="guide-actions"></div>
        <div class="guide-notes"></div>
        <div class="quick-check"></div>
      </div>`;
    const select=deck.querySelector("select");
    const entries=Array.from(deck.querySelectorAll(".guide-list li"));
    const stage=deck.querySelector(".guide-stage");
    const actions=deck.querySelector(".guide-actions");
    const check=deck.querySelector(".quick-check");
    const notes=deck.querySelector(".guide-notes");
    const seen=topic=>saved[topic.figure]===topic.answer;
    function progress(){
      entries.forEach((el,i)=>{
        const correct=seen(topics[i]);
        const button=el.querySelector(".guide-topic");
        el.classList.toggle("is-current",i===index);
        el.classList.toggle("is-solved",correct);
        button.setAttribute("aria-current",i===index?"step":"false");
        button.setAttribute("aria-label",topics[i].label+(correct?", đã trả lời đúng":""));
        el.querySelector(".guide-number").innerHTML=correct?icon("done"):two(i+1);
        select.options[i].textContent=(correct?"✓ ":"")+topics[i].time+" · "+topics[i].label;
      });
      const tally=topics.filter(seen).length;
      deck.querySelector("progress").value=tally;
      deck.querySelector(".guide-progress span").textContent=`Tự kiểm tra · Đúng ${tally}/${topics.length}`;
    }
    function draw(which=0){
      const topic=topics[index];
      diagram=window.BIO12_DRAW(topic,which);
      stage.innerHTML=`<button class="guide-illustration" type="button" data-expand aria-label="Phóng to sơ đồ ${diagram.title}">${diagram.svg}<span>${icon("zoom")}</span></button>
        ${diagram.names.length?`<div class="guide-variants" role="group" aria-label="Thay đổi sơ đồ">${diagram.names.map((s,i)=>`<button type="button" data-variant="${i}" aria-pressed="${which===i}">${s}</button>`).join("")}</div>`:""}`;
    }
    function media(play,fromStart=false){
      playing=play;
      const topic=topics[index];
      const time=fromStart?"00:00":topic.time;
      const sec=seconds(time);
      if(play){
        stage.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${video.id}?start=${sec}&amp;autoplay=1&amp;playsinline=1&amp;rel=0&amp;hl=vi" title="${lesson.code} · ${fromStart?lesson.title:topic.label}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      }else draw();
      actions.innerHTML=`<button class="guide-play" type="button" data-media>${play?icon("figure")+" Xem sơ đồ":icon("play")+" Xem từ "+time}</button>
        ${external(link(video,sec),"Mở YouTube")}
        <button type="button" data-read>${icon("book")} Lý thuyết</button>`;
    }
    function feedback(){
      const t=topics[index];
      const picked=saved[t.figure];
      const answered=Number.isInteger(picked);
      check.querySelectorAll("[data-pick]").forEach((b,i)=>{
        b.setAttribute("aria-pressed",String(i===picked));
        b.classList.toggle("valid",i===picked && seen(t));
        b.classList.toggle("invalid",i===picked && !seen(t));
      });
      check.querySelector("[role=status]").textContent=answered?(seen(t)?"Đúng!":"Chưa đúng"):"";
      check.querySelector("details").hidden=!answered;
      check.querySelector("details").open=false;
      check.querySelector("[data-retry]").hidden=!answered;
    }
    function renderTopic(play=false,fromStart=false){
      const t=topics[index];
      select.value=String(index);
      progress();
      deck.querySelector(".guide-counter").textContent=`Phần ${two(index+1)} / ${two(topics.length)}  ·  ${t.label}`;
      deck.querySelector(".guide-question").textContent=t.title;
      deck.querySelector('[data-turn="-1"]').disabled=index===0;
      deck.querySelector('[data-turn="1"]').disabled=index===topics.length-1;
      media(play,fromStart);
      notes.innerHTML=`<p>${t.note}</p><details><summary>Giải thích từng bước</summary><ol>${t.more.map(l=>`<li>${l}</li>`).join("")}</ol></details>`;
      check.innerHTML=`<div class="quick-label">Tự kiểm tra</div>
        <p>${t.quiz}</p>
        <div class="quick-options" role="group" aria-label="Chọn đáp án">${t.options.map((o,i)=>`<button type="button" data-pick="${i}">${o}</button>`).join("")}</div>
        <div class="quick-result"><strong role="status"></strong><button type="button" data-retry hidden>Làm lại</button></div>
        <details class="illustrated-solution" hidden><summary>Xem hình và lời giải</summary>
          ${window.BIO12_ART.panel(window.BIO12_ART.quick[t.figure],"quick")}
          <p><b>${t.options[t.answer]}.</b> ${t.why}</p></details>
        <div class="quick-next">${index+1<topics.length?`<button type="button" data-turn="1">Phần tiếp ${icon("next")}</button>`:`<a href="#on-tap/${id}">Luyện tập ${lesson.code} ${icon("next")}</a>`}</div>`;
      feedback();
    }
    function go(to,play,fromStart=false){
      if(!topics[to])return;
      index=to;
      saved.current=topics[to].figure;
      save();
      renderTopic(play,fromStart);
      const top=deck.getBoundingClientRect().top;
      if(top<root.querySelector(".theory-controls").getBoundingClientRect().bottom-2 || top>innerHeight*.45)showTarget(deck);
    }
    select.onchange=()=>go(Number(select.value),playing);
    // Only attach listeners to nodes replaced by the theory router.
    deck.addEventListener("click",e=>{
      const b=e.target.closest("button");
      if(!b)return;
      const d=b.dataset;
      if("topic" in d)go(+d.topic,false);
      if("seek" in d)go(+d.seek,true);
      if("turn" in d)go(index+Number(d.turn),playing);
      if("start" in d)go(0,true,true);
      if("media" in d){
        media(!playing);
        actions.querySelector("[data-media]").focus({preventScroll:true});
        if(stage.getBoundingClientRect().top<0)showTarget(deck);
      }
      if("expand" in d)zoom(assetURL(diagram.svg),diagram.title);
      if("variant" in d){
        draw(+d.variant);
        stage.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
      }
      if("read" in d){
        if(playing)media(false);
        showTarget(document.getElementById(id+"-s"+topics[index].section));
      }
      if("pick" in d||"retry" in d){
        const key=topics[index].figure;
        if("retry" in d)delete saved[key];
        else saved[key]=+d.pick;
        feedback();
        progress();
        save();
        if("retry" in d)check.querySelector("button").focus({preventScroll:true});
      }
    });
    root.querySelectorAll(".section-links [data-seek]").forEach(b=>b.onclick=()=>go(+b.dataset.seek,true));
    root.querySelectorAll("[data-back-guide]").forEach(b=>b.onclick=()=>showTarget(deck));
    renderTopic();
  }
  window.BIO12_GUIDE={mount,sectionLinks,sources};
})();
