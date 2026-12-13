(() => {
  "use strict";

  const guide = window.BIO12_GUIDE;
  const art = window.BIO12_ART;
  const study = window.BIO12_STUDY;
  const LESSONS = window.BIO12_LESSONS || [];
  const QUIZ = window.BIO12_QUIZ || [];
  const LESSON_MAP = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
  const QUIZ_MAP = Object.fromEntries(QUIZ.map((q) => [q.id, q]));
  const QUESTION_SETS = {
    core: "Ôn nền tảng",
    basics: "Nhận biết và thông hiểu",
    all: "Tất cả câu hỏi",
    base: "Bộ câu hỏi ban đầu",
    "b13-i-ii": "Bổ sung · Mục I–II",
    "b13-iii-iv": "Bổ sung · Mục III–IV"
  };

  const practiceTypes = ["mcq", "tf", "short"];
  const isBasic = q => !q.extension && ["Nhận biết","Thông hiểu"].includes(q.level);
  function availableSet(lesson, id) {
    return Object.hasOwn(QUESTION_SETS, id) && (lesson==="b13" || !id.startsWith("b13-"));
  }
  function inPracticeSet(q, id) {
    return id === "all" || (id === "basics" ? isBasic(q) : (q.set || "base") === id);
  }

  const STORAGE_KEY = "bio12_kntt_b11_13_v1";
  const DEFAULT_STATE = {
    mastered: {},
    answers: {},
    wrongIds: [],
    causes: {},
    retry: null,
    recall11: false,
    gameteLab: { phase: "cis", f: 17 },
    ploidySpecies: 8,
    pedigreeChecks: { p1: false, p2: false, p3: false, p4: false, p5: false },
    exam: null,
    examHistory: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      // Former p4 combined two observations that exclude different inheritance patterns.
      if (parsed.pedigreeChecks && !Object.hasOwn(parsed.pedigreeChecks,"p5")) {
        const c = parsed.pedigreeChecks;
        c.p5 = Boolean(c.p4 && c.p2);
        c.p4 = Boolean(c.p4 && c.p1);
      }
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        gameteLab: { ...DEFAULT_STATE.gameteLab, ...(parsed.gameteLab || {}) },
        pedigreeChecks: { ...DEFAULT_STATE.pedigreeChecks, ...(parsed.pedigreeChecks || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();
  state.reader = {
    size: [18, 20, 22, 24].includes(state.reader?.size) ? state.reader.size : 20,
    wide: state.reader?.wide === true
  };
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  const mainEl = document.getElementById("main");
  const wrongCountEl = document.getElementById("wrong-count");
  const navLinks = {
    theory: document.getElementById("nav-theory"),
    practice: document.getElementById("nav-practice"),
    exam: document.getElementById("nav-exam"),
    wrong: document.getElementById("nav-wrong")
  };

  const lightboxEl = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  let examTimerHandle = null;
  let readerBarObserver = null;
  let lightboxTrigger = null;
  const mastEl = document.querySelector(".mast");
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--mast-height", mastEl.offsetHeight + "px");
  }).observe(mastEl);

  function updateWrongBadge() {
    const count = state.wrongIds.length;
    wrongCountEl.textContent = count > 0 ? String(count) : "";
  }

  function normalizeShort(val) {
    return String(val || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/\./g, ",");
  }

  function validUnit(q, raw, card) {
    if(!q.format)return true;
    const value=normalizeShort(raw);
    const valid=q.format==="decimal"?/^0,\d{2}$/.test(value):/^\d+%?$/.test(value);
    const input=card.querySelector(".sa-input");
    input.setCustomValidity(valid?"":q.format==="decimal"?"Nhập số thập phân với hai chữ số sau dấu phẩy, ví dụ 0,12.":"Nhập phần trăm nguyên, ví dụ nhập 12 cho 12%.");
    if(!valid)input.reportValidity();
    return valid;
  }

  function isShortCorrect(q, userVal) {
    const norm = normalizeShort(userVal);
    if (!norm) return false;
    return q.acceptedAnswers.some((acc) => normalizeShort(acc) === norm);
  }

  function scoreTfStatements(q, userMap) {
    let correctCount = 0;
    q.statements.forEach((st) => {
      if (userMap && userMap[st.label] === st.answer) correctCount += 1;
    });
    const rubric = { 0: 0, 1: 0.1, 2: 0.25, 3: 0.5, 4: 1.0 };
    return { correctCount, points: rubric[correctCount] || 0 };
  }

  function gradeQuestion(q, submission) {
    if (q.type === "mcq") {
      return {
        isFullyCorrect: submission === q.answer,
        points: submission === q.answer ? 0.25 : 0
      };
    }
    if (q.type === "tf") {
      const { correctCount, points } = scoreTfStatements(q, submission);
      return {
        isFullyCorrect: correctCount === 4,
        correctCount,
        points
      };
    }
    const ok = isShortCorrect(q, submission);
    return {
      isFullyCorrect: ok,
      points: ok ? 0.25 : 0
    };
  }

  function recordPracticeResult(q, submission) {
    const res = gradeQuestion(q, submission);
    state.answers[q.id] = {
      submission,
      checked: true,
      isFullyCorrect: res.isFullyCorrect,
      correctCount: res.correctCount,
      points: res.points
    };
    const idx = state.wrongIds.indexOf(q.id);
    if (res.isFullyCorrect) {
      if (idx !== -1) state.wrongIds.splice(idx, 1);
      delete state.causes[q.id];
    } else if (idx === -1) {
      state.wrongIds.push(q.id);
    }
    saveState();
    updateWrongBadge();
    return res;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Routing ---------- */
  function parseRoute() {
    const h = (location.hash || "#ly-thuyet/b11").replace(/^#/, "");
    const parts = h.split("/").filter(Boolean);
    const view = parts[0] || "ly-thuyet";
    if (view === "ly-thuyet") {
      const lessonId = LESSON_MAP[parts[1]] ? parts[1] : "b11";
      const target=parts[2] || "";
      return { view: "theory", lessonId, target:target.startsWith(lessonId+"-s") ? target : "" };
    }
    if (view === "on-tap") {
      const lessonId = LESSON_MAP[parts[1]] ? parts[1] : "b11";
      const part = ["mcq", "tf", "short"].includes(parts[2]) ? parts[2] : "mcq";
      const qIndex = Number.isInteger(Number(parts[3])) ? Math.max(0, Number(parts[3])) : 0;
      if (parts[2]==="retry" && state.retry?.section===parts[4] &&
          state.retry?.ids?.length && state.retry.ids.every(id=>QUIZ_MAP[id]?.lesson===lessonId)) {
        return {view:"practice",lessonId,part:"retry",qIndex,questionSet:parts[4]};
      }
      // Giữ chỉ số của các liên kết từng câu cũ. Chỉ đổi mặc định ở trang đầu từng bài.
      const questionSet = availableSet(lessonId, parts[4]) ? parts[4] : parts[2] ? "all" : "core";
      return { view: "practice", lessonId, part, qIndex, questionSet };
    }
    if (view === "kiem-tra") {
      return { view: "exam" };
    }
    if (view === "cau-sai") {
      return { view: "wrong" };
    }
    return { view: "theory", lessonId: "b11" };
  }

  function setActiveNav(view) {
    Object.entries(navLinks).forEach(([key, el]) => {
      if (!el) return;
      if (key === view) {
        el.setAttribute("data-active", "true");
      } else {
        el.removeAttribute("data-active");
      }
    });
  }

  function stopExamTimer() {
    if (examTimerHandle) {
      clearInterval(examTimerHandle);
      examTimerHandle = null;
    }
  }

  function render() {
    stopExamTimer();
    readerBarObserver?.disconnect();
    document.documentElement.style.setProperty("--reader-height", "0px");
    const route = parseRoute();
    mainEl.classList.remove("recalling");
    mainEl.classList.toggle("theory-view", route.view === "theory");
    mainEl.classList.toggle("reader-wide", route.view === "theory" && state.reader.wide);
    if (route.lessonId) {
      navLinks.theory.href = "#ly-thuyet/" + route.lessonId;
      navLinks.practice.href = "#on-tap/" + route.lessonId;
    }
    if (!lightboxEl.hidden) closeLightbox();
    setActiveNav(route.view);
    updateWrongBadge();

    if (route.view === "theory") {
      renderTheory(route.lessonId);
      if (route.target) {
        const hash=location.hash;
        const focus=()=>{ if(location.hash===hash) study.goTo(route.target); };
        requestAnimationFrame(focus);
        if(document.fonts.status==="loading") document.fonts.ready.then(focus);
      }
    } else if (route.view === "practice") {
      renderPractice(route.lessonId, route.part, route.qIndex, route.questionSet);
    } else if (route.view === "exam") {
      renderExam();
    } else {
      renderWrongBook();
    }
  }

  /* ---------- View 1: Lý thuyết trực quan ---------- */
  function renderGameteLabHtml() {
    const { phase, f } = state.gameteLab;
    const rec = f / 2;
    const link = 50 - rec;
    const rows = phase === "cis"
      ? [
          { label: "AB (liên kết)", pct: link, recomb: false },
          { label: "ab (liên kết)", pct: link, recomb: false },
          { label: "Ab (hoán vị)", pct: rec, recomb: true },
          { label: "aB (hoán vị)", pct: rec, recomb: true }
        ]
      : [
          { label: "Ab (liên kết)", pct: link, recomb: false },
          { label: "aB (liên kết)", pct: link, recomb: false },
          { label: "AB (hoán vị)", pct: rec, recomb: true },
          { label: "ab (hoán vị)", pct: rec, recomb: true }
        ];

    return `
      <div class="lab-panel" id="b11-gamete-lab" tabindex="-1">
        <h3>Mô phỏng tỉ lệ giao tử và hoán vị gene</h3>
        <p class="lab-desc">Chọn kiểu gene dị hợp đều hoặc dị hợp chéo và kéo thanh tần số hoán vị f (0% đến 50%) để thấy ngay tỉ lệ 4 loại giao tử và kết quả phép lai phân tích F<sub>a</sub>.</p>
        <div class="lab-row">
          <div class="segmented" role="group" aria-label="Kiểu gene cơ thể dị hợp">
            <button type="button" class="seg-btn" data-phase="cis" aria-pressed="${phase === "cis"}">Dị hợp đều (<span class="geno"><span>AB</span><span>ab</span></span>)</button>
            <button type="button" class="seg-btn" data-phase="trans" aria-pressed="${phase === "trans"}">Dị hợp chéo (<span class="geno"><span>Ab</span><span>aB</span></span>)</button>
          </div>
          <label>
            Tần số hoán vị <strong>f = <span class="num" id="lab-f-val">${f}%</span></strong>
            <br>
            <input class="lab-range" id="lab-f-range" type="range" min="0" max="50" step="1" value="${f}">
          </label>
        </div>
        <p class="lab-desc">Với khoảng ngắn, có thể ước tính 1% tái tổ hợp tương ứng 1 cM. Khi f = 50%, chỉ dựa vào phép lai hai điểm thì chưa xác định được khoảng cách.</p>
        <div class="gamete-bars" id="lab-bars">
          ${rows.map((r) => `
            <div class="gamete-bar-row">
              <span>${r.label}</span>
              <div class="bar-track"><div class="bar-fill ${r.recomb ? "is-recomb" : ""}" style="width: ${r.pct * 2}%"></div></div>
              <strong class="num">${r.pct.toFixed(1).replace(".", ",")}%</strong>
            </div>
          `).join("")}
        </div>
        <p class="lab-summary" id="lab-summary">
          Khi lai phân tích với <span class="geno"><span>ab</span><span>ab</span></span>: hai nhóm gốc chiếm <strong class="num">${(link * 2).toFixed(0)}%</strong>, hai nhóm tái tổ hợp chiếm <strong class="num">${f}%</strong>.
        </p>
      </div>
    `;
  }

  function renderPloidyLabHtml() {
    const n2 = Number(state.ploidySpecies) || 8;
    const n = n2 / 2;
    const species = [
      { n2: 8, name: "Ruồi giấm (2n = 8)" },
      { n2: 14, name: "Đậu Hà Lan (2n = 14)" },
      { n2: 18, name: "Củ cải (2n = 18)" },
      { n2: 20, name: "Ngô (2n = 20)" },
      { n2: 24, name: "Lúa nước / Cà chua (2n = 24)" },
      { n2: 46, name: "Người (2n = 46)" }
    ];
    const rows = [
      ["Bình thường (2n)", n2, n2 * 2, "Chuẩn lưỡng bội của loài"],
      ["Thể không (2n − 2)", n2 - 2, (n2 - 2) * 2, "Mất cả 2 chiếc ở 1 cặp NST"],
      ["Thể một (2n − 1)", n2 - 1, (n2 - 1) * 2, "Mất 1 chiếc ở một cặp NST"],
      ["Thể ba (2n + 1)", n2 + 1, (n2 + 1) * 2, "Thêm 1 chiếc ở một cặp NST"],
      ["Thể bốn (2n + 2)", n2 + 2, (n2 + 2) * 2, "Thêm 2 chiếc ở 1 cặp NST"],
      ["Thể tam bội (3n)", n * 3, n * 6, "Đa bội lẻ, thường bất thụ (quả không hạt)"],
      ["Thể tứ bội (4n)", n * 4, n * 8, "Giảm phân đều cho giao tử 2n"]
    ];

    return `
      <div class="lab-panel" id="b12-ploidy-lab">
        <h3>Bảng tính nhanh số NST và số chromatid ở các thể đột biến</h3>
        <p class="lab-desc">Chọn loài để đối chiếu ngay số lượng NST ở kì trung gian (trước nhân đôi) và số chromatid ở kì giữa nguyên phân cho từng thể đột biến.</p>
        <div class="lab-row">
          <label>
            Chọn loài:
            <select id="ploidy-species" class="species-select">
              ${species.map((s) => `<option value="${s.n2}" ${s.n2 === n2 ? "selected" : ""}>${s.name}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Dạng tế bào</th>
                <th>Số NST (chưa nhân đôi)</th>
                <th>Số chromatid (kì giữa nguyên phân)</th>
                <th>Ghi chú</th>
              </tr>
            </thead>
            <tbody id="ploidy-tbody">
              ${rows.map((r) => `
                <tr>
                  <td><strong>${r[0]}</strong></td>
                  <td class="num">${r[1]}</td>
                  <td class="num">${r[2]}</td>
                  <td>${r[3]}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function diagnosePedigree(c) {
    if (c.p1 && c.p2) {
      return {
        rule: "Các dấu hiệu đang mâu thuẫn nhau (xét tính trạng do 1 gene quy định)",
        detail: "Một tính trạng đơn gene không thể vừa do gene lặn (bố mẹ bình thường sinh con bệnh) vừa do gene trội (bố mẹ cùng bệnh sinh con bình thường). Hãy kiểm tra lại lựa chọn trên sơ đồ phả hệ."
      };
    }
    if (c.p3 && (c.p1 || c.p2 || c.p4)) {
      return {
        rule: "Dấu hiệu di truyền thẳng trên Y đang mâu thuẫn với các dấu hiệu còn lại",
        detail: "Bệnh do gene trên vùng không tương đồng của NST Y luôn truyền trực tiếp từ bố bệnh cho 100% con trai và không gặp ở nữ, không thể có cặp bố bình thường sinh con bệnh hoặc con gái mắc bệnh."
      };
    }
    if (c.p3) {
      return {
        rule: "Phù hợp với di truyền liên kết Y",
        detail: "Với gene ở vùng riêng của Y, bố truyền Y cho mọi con trai. Một phả hệ nhỏ chỉ gợi ý quy luật này, cần thêm dữ kiện để loại các khả năng khác."
      };
    }
    if (c.p1 && c.p4) {
      return {
        rule: "Gene lặn nằm trên NST thường",
        detail: "Bố mẹ bình thường sinh con bệnh → gene lặn. Có bố bình thường nhưng con gái bị bệnh → loại NST X vì con gái nhận 1 X bình thường từ bố. Ví dụ: bệnh bạch tạng, phêninkêtô niệu (PKU)."
      };
    }
    if (c.p1) {
      return {
        rule: "Gene lặn (trên NST thường hoặc NST X)",
        detail: "Bố mẹ không bệnh sinh con bệnh gợi ý allele lặn. Di truyền chéo và nhiều nam mắc hơn gợi ý liên kết X, nhưng chưa đủ để loại trừ gene trên NST thường."
      };
    }
    if (c.p2 && c.p5) {
      return {
        rule: "Gene trội nằm trên NST thường",
        detail: "Bố mẹ cùng bị bệnh nhưng sinh con bình thường → bệnh do gene trội. Có bố bị bệnh nhưng con gái bình thường → loại NST X (vì nếu nằm trên X, mọi con gái đều nhận X trội từ bố và mắc bệnh). Ví dụ: tật nhiều ngón."
      };
    }
    if (c.p2) {
      return {
        rule: "Gene trội (trên NST thường hoặc NST X)",
        detail: "Bố mẹ cùng mắc bệnh sinh con bình thường → allele bệnh trội hoàn toàn so với allele bình thường."
      };
    }
    if (c.p4 || c.p5) {
      return {rule: "Chưa đủ dữ kiện để xác định trội hay lặn",
        detail: [c.p4 ? "Bố không bệnh có con gái mắc bệnh loại trừ mô hình lặn trên X." : "",
          c.p5 ? "Bố mắc bệnh có con gái không bệnh loại trừ mô hình trội trên X." : ""].join(" ")};
    }
    return {
      rule: "Chọn các dấu hiệu quan sát được từ sơ đồ phả hệ phía trên",
      detail: "Hãy đánh dấu các cặp bố mẹ con tiêu biểu trong phả hệ để suy ra ngay tính trội/lặn và vị trí gene trên NST thường hay NST giới tính."
    };
  }

  function renderPedigreeLabHtml() {
    const c = state.pedigreeChecks;
    const res = diagnosePedigree(c);
    return `
      <div class="lab-panel" id="b13-pedigree-tree">
        <h3>Công cụ suy luận nhanh quy luật di truyền qua phả hệ</h3>
        <p class="lab-desc">Mô hình bài tập xét một gene, trội hoàn toàn, biểu hiện đầy đủ, không có đột biến mới. Chọn các dấu hiệu quan sát được trong cùng một phả hệ.</p>
        <div class="pedigree-checks">
          <label class="pedigree-opt">
            <input type="checkbox" data-ped="p1" ${c.p1 ? "checked" : ""}>
            <span>Có cặp bố mẹ bình thường nhưng sinh con bị bệnh</span>
          </label>
          <label class="pedigree-opt">
            <input type="checkbox" data-ped="p2" ${c.p2 ? "checked" : ""}>
            <span>Có cặp bố mẹ cùng bị bệnh nhưng sinh con bình thường</span>
          </label>
          <label class="pedigree-opt">
            <input type="checkbox" data-ped="p4" ${c.p4 ? "checked" : ""}>
            <span>Bố không mắc bệnh có con gái mắc bệnh</span>
          </label>
          <label class="pedigree-opt">
            <input type="checkbox" data-ped="p5" ${c.p5 ? "checked" : ""}>
            <span>Bố mắc bệnh có con gái không mắc bệnh</span>
          </label>
          <label class="pedigree-opt">
            <input type="checkbox" data-ped="p3" ${c.p3 ? "checked" : ""}>
            <span>Chỉ nam mắc bệnh, bố mắc bệnh truyền cho mọi con trai và không có con trai mắc bệnh nào có bố không bệnh</span>
          </label>
        </div>
        <div class="pedigree-result" id="pedigree-output" aria-live="polite">
          <strong>Kết luận: ${res.rule}</strong>
          <p class="lab-summary">${res.detail}</p>
        </div>
      </div>
    `;
  }

  function renderSectionMedia(sec) {
    let primary=sec.image;
    if (sec.figure) {
      const topic = window.BIO12_LECTURES[sec.id.split("-")[0]].topics.find(t => t.figure === sec.figure);
      if (topic) {
        const {svg,title}=window.BIO12_DRAW(topic);
        primary={src:"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg),alt:title};
      }
    }
    if (!primary) return "";
    const extras = [sec.secondaryImage, sec.tertiaryImage, sec.quaternaryImage].filter(Boolean);
    const frame = (img) => `
      <div class="visual-frame">
        <button type="button" class="visual-btn" data-zoom-src="${escapeHtml(img.src)}" data-zoom-alt="${escapeHtml(img.alt)}" aria-label="Phóng to hình: ${escapeHtml(img.alt)}">
          <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy">
          <span class="visual-hint">${escapeHtml(img.alt)}</span>
        </button>
      </div>
    `;
    return `
      <div class="media-col">
        ${frame(primary)}
        ${extras.map(frame).join("")}
      </div>
    `;
  }

  function renderPointList(sec) {
    return `<div class="point-block">
      <button type="button" class="fig-toggle" data-point-toggle aria-expanded="${!state.textOnly}" aria-controls="figs-${sec.id}">${state.textOnly?"Hiện hình minh họa":"Ẩn hình minh họa"}</button>
      <ul class="point-list paired-points" id="figs-${sec.id}">
        ${sec.points.map((pt,i)=>`<li ${sec.anchors?`class="learning-target" id="${sec.id}-${sec.anchors[i]}"`:""}><div class="point-copy">${study.recall(pt)}</div>${art.point(sec,i)}</li>`).join("")}
      </ul>
    </div>`;
  }

  function renderTheory(lessonId) {
    const lesson = LESSON_MAP[lessonId] || LESSONS[0];
    mainEl.classList.toggle("compact-figures", Boolean(state.textOnly));
    const doneCount = lesson.sections.filter((s) => state.mastered[s.id]).length;
    const totalCount = lesson.sections.length;
    const questionCounts = { mcq: 0, tf: 0, short: 0 };
    QUIZ.filter((q) => q.lesson === lesson.id).forEach((q) => questionCounts[q.type]++);
    mainEl.style.setProperty("--reading-size", state.reader.size / 16 + "rem");

    mainEl.innerHTML = `
      <div class="theory-controls">
        <div class="lesson-switch" role="group" aria-label="Chọn bài học">
          ${LESSONS.map((l,i)=>`<a href="#ly-thuyet/${l.id}" ${l.id===lesson.id?'aria-current="page"':""} aria-label="${l.code} · ${l.title}">${l.code}<span> · ${["Liên kết gene","Đột biến NST","Di truyền người"][i]}</span></a>`).join("")}
        </div>
        <div class="reader-tools">
          <div class="font-controls" role="group" aria-label="Cỡ chữ lý thuyết">
            <button type="button" id="reader-smaller" aria-label="Giảm cỡ chữ">A−</button>
            <output id="reader-size" aria-live="polite"></output>
            <button type="button" id="reader-larger" aria-label="Tăng cỡ chữ">A+</button>
          </div>
          ${lesson.overview?`<button type="button" class="key-toggle" data-recall aria-label="Chế độ tự kiểm tra (ẩn từ khóa)" aria-pressed="false">Ẩn từ khóa</button>`:""}
          <button type="button" class="btn-ghost reader-width" id="reader-width" aria-controls="theory-toc" aria-pressed="${state.reader.wide}">Đọc rộng</button>
          <a class="btn-primary" href="#on-tap/${lesson.id}">Luyện tập</a>
        </div>
      </div>

      <div class="workspace-head">
        <div>
          <p class="reader-eyebrow">Sinh học 12 · ${lesson.code} · Di truyền nhiễm sắc thể</p>
          <h1>${lesson.title}</h1>
        </div>
        <button type="button" class="guide-skip" data-scroll-to="theory-overview">Đến lý thuyết ↓</button>
      </div>
      ${lesson.overview?study.overview(lesson):""}
      <section id="video-lessons" class="guide" tabindex="-1" aria-label="Học theo video ${lesson.code}"></section>
      <div class="theory-grid" id="theory-overview" tabindex="-1">
        <details class="toc-panel" id="theory-toc" ${window.matchMedia("(min-width: 1001px)").matches ? "open" : ""}>
          <summary class="toc-title">Mục lục bài học</summary>
          <div class="toc-body">
          <button type="button" class="guide-jump" data-back-guide>↑ Học theo video</button>
          <p class="toc-meta">${lesson.pages}<br>Đã nắm <strong class="num" id="mastered-count">${doneCount}/${totalCount}</strong> mục</p>
          <ul class="toc-list">
            ${lesson.sections.map((s) => `
              <li>
                <a class="toc-link ${state.mastered[s.id] ? "is-done" : ""}" href="#${s.id}" data-scroll-to="${s.id}">
                  <span>${s.title}</span>
                  <span class="toc-check" aria-label="${state.mastered[s.id] ? "Đã hiểu" : "Chưa đánh dấu"}">${state.mastered[s.id] ? "✓" : ""}</span>
                </a>
              </li>
            `).join("")}
          </ul>
          <a class="btn-ghost" style="width:100%" href="#kiem-tra">Thi thử tổng hợp 3 bài</a>
          </div>
        </details>

        <div class="lesson-stack">
          <section class="lesson-banner">
            <p class="lesson-banner-meta">${lesson.code} · ${lesson.pages}</p>
            <h2>Kiến thức trọng tâm</h2>
            ${lesson.overview?`<p>Học theo bốn mục dưới đây. Từng mục có sơ đồ, ví dụ giải và một nhận định để bạn tự kiểm tra.</p>`:`<p>${lesson.summary}</p>`}
            <details><summary>Mục tiêu bài học</summary>
            <ul class="obj-list">
              ${lesson.objectives.map((o) => `<li>${o}</li>`).join("")}
            </ul></details>
            ${guide.sources(lesson.id)}
          </section>

          ${lesson.sections.map((sec) => {
            const isChecked = !!state.mastered[sec.id];
            let widgetHtml = "";
            if (sec.widgetId === "b11-gamete-lab") widgetHtml = renderGameteLabHtml();
            if (sec.widgetId === "b12-ploidy-lab") widgetHtml = renderPloidyLabHtml();
            if (sec.widgetId === "b13-pedigree-tree") widgetHtml = renderPedigreeLabHtml();

            return `
              <section class="section-card" id="${sec.id}" tabindex="-1">
                <div class="section-head">
                  <h2>${sec.title}</h2>
                  <label class="mastered-toggle ${isChecked ? "is-checked" : ""}">
                    <input type="checkbox" data-master-id="${sec.id}" ${isChecked ? "checked" : ""}>
                    <span>${isChecked ? "Đã hiểu mục này" : "Đánh dấu đã hiểu"}</span>
                  </label>
                </div>
                ${guide.sectionLinks(lesson.id,sec)}
                <p class="section-lead">${study.recall(sec.lead)}</p>
                ${renderPointList(sec)}
                <div class="photo-strip">
                  ${renderSectionMedia(sec)}
                  ${sec.image?.look?`<div class="look"><strong>Nhìn gì trong hình này?</strong><p>${sec.image.look}</p></div>`:""}
                  ${sec.image?.legend ? `
                    <details class="legend-box">
                      <summary>Đọc chú thích trên hình</summary>
                      <ul class="legend-list">
                        ${sec.image.legend.map((lg) => `<li><strong>${lg.en}</strong> · ${lg.vi}</li>`).join("")}
                      </ul>
                    </details>` : ""}
                </div>
                ${sec.table ? `
                  <div class="table-scroll">
                    <table class="data-table ${sec.more?"learning-table":""}">
                      <thead><tr>${sec.table.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
                      <tbody>
                        ${sec.table.rows.map((r) => `<tr>${r.map((c,i) => `<td data-col="${escapeHtml(sec.table.headers[i])}">${study.recall(c)}</td>`).join("")}</tr>`).join("")}
                      </tbody>
                    </table>
                  </div>
                ` : ""}
                ${sec.note?`<p class="table-note">${sec.note}</p>`:""}
                ${study.deepen(sec)}
                ${sec.traps && sec.traps.length ? `
                  <div class="trap-box">
                    ${sec.traps.map((t) => `<p>${t}</p>`).join("")}
                  </div>
                ` : ""}
                ${widgetHtml}
                ${study.apply(sec)}
                <button class="guide-jump" type="button" data-back-guide>↑ Học theo video</button>
              </section>
            `;
          }).join("")}

          <div class="lesson-next">
            <div>
              <h3>Sẵn sàng kiểm tra kiến thức ${lesson.code}?</h3>
              <p class="workspace-sub">Gồm ${questionCounts.mcq} câu trắc nghiệm nhiều lựa chọn, ${questionCounts.tf} câu Đúng/Sai (${questionCounts.tf * 4} ý) và ${questionCounts.short} câu trả lời ngắn có lời giải.</p>
            </div>
            <a class="btn-primary" href="#on-tap/${lesson.id}">Ôn tập ${lesson.code} ngay</a>
          </div>
        </div>
      </div>
    `;

    const readerBar = mainEl.querySelector(".theory-controls");
    readerBarObserver?.disconnect();
    readerBarObserver = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--reader-height", readerBar.offsetHeight + "px");
    });
    readerBarObserver.observe(readerBar);
    document.documentElement.style.setProperty("--reader-height", readerBar.offsetHeight + "px");
    study.wireTheory(mainEl,state,saveState,(phase,f)=>{
      state.gameteLab={phase,f};
      saveState();
      document.getElementById("b11-gamete-lab").outerHTML=renderGameteLabHtml();
      wireGameteLabEvents();
      study.goTo("b11-gamete-lab");
    });

    guide.mount(mainEl,lesson,state,saveState,openLightbox);
    mainEl.querySelectorAll("[data-point-toggle]").forEach(btn=>btn.addEventListener("click",()=>{
      const before = btn.getBoundingClientRect().top;
      state.textOnly = !state.textOnly;
      mainEl.classList.toggle("compact-figures",state.textOnly);
      mainEl.querySelectorAll("[data-point-toggle]").forEach(b=>{
        b.textContent=state.textOnly?"Hiện hình minh họa":"Ẩn hình minh họa";
        b.setAttribute("aria-expanded",String(!state.textOnly));
      });
      window.scrollBy({ top:btn.getBoundingClientRect().top-before,behavior:"instant" });
      saveState();
    }));

    const updateReaderControls = () => {
      mainEl.style.setProperty("--reading-size", state.reader.size / 16 + "rem");
      mainEl.classList.toggle("reader-wide", state.reader.wide);
      document.getElementById("reader-size").textContent = state.reader.size;
      document.getElementById("reader-smaller").disabled = state.reader.size === 18;
      document.getElementById("reader-larger").disabled = state.reader.size === 24;
      document.getElementById("reader-width").setAttribute("aria-pressed", String(state.reader.wide));
    };
    updateReaderControls();
    for (const [id, delta] of [["reader-smaller", -2], ["reader-larger", 2]]) {
      document.getElementById(id).addEventListener("click", () => {
        state.reader.size = Math.min(24, Math.max(18, state.reader.size + delta));
        saveState();
        updateReaderControls();
      });
    }
    document.getElementById("reader-width").addEventListener("click", () => {
      state.reader.wide = !state.reader.wide;
      saveState();
      updateReaderControls();
    });

    // Wire smooth section anchor without altering hash route
    mainEl.querySelectorAll("[data-scroll-to]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const toc = document.getElementById("theory-toc");
        if (window.matchMedia("(max-width: 1000px)").matches) toc.open = a.dataset.scrollTo === "theory-overview";
        const target = document.getElementById(a.dataset.scrollTo);
        if (target) {
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: "start" });
        }
      });
    });

    // Wire mastery checkboxes
    mainEl.querySelectorAll("[data-master-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.mastered[cb.dataset.masterId] = cb.checked;
        saveState();
        cb.closest(".mastered-toggle").classList.toggle("is-checked", cb.checked);
        cb.nextElementSibling.textContent = cb.checked ? "Đã hiểu mục này" : "Đánh dấu đã hiểu";
        const link = mainEl.querySelector(`.toc-link[data-scroll-to="${cb.dataset.masterId}"]`);
        link.classList.toggle("is-done", cb.checked);
        link.querySelector(".toc-check").textContent = cb.checked ? "✓" : "";
        link.querySelector(".toc-check").setAttribute("aria-label", cb.checked ? "Đã hiểu" : "Chưa đánh dấu");
        const completed = lesson.sections.filter((s) => state.mastered[s.id]).length;
        document.getElementById("mastered-count").textContent = `${completed}/${totalCount}`;
      });
    });

    // Wire lightbox zoom
    mainEl.querySelectorAll("[data-zoom-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(btn.dataset.zoomSrc, btn.dataset.zoomAlt);
      });
    });

    wireGameteLabEvents();

    // Wire Bài 12 Ploidy Lab
    const wirePloidyLab = () => {
      const ploidySel = document.getElementById("ploidy-species");
      if (!ploidySel) return;
      ploidySel.addEventListener("change", () => {
        state.ploidySpecies = Number(ploidySel.value);
        saveState();
        const lab = document.getElementById("b12-ploidy-lab");
        if (lab) {
          lab.outerHTML = renderPloidyLabHtml();
          wirePloidyLab();
        }
      });
    };
    wirePloidyLab();

    // Wire Bài 13 Pedigree Lab
    mainEl.querySelectorAll("[data-ped]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.pedigreeChecks[cb.dataset.ped] = cb.checked;
        saveState();
        const res = diagnosePedigree(state.pedigreeChecks);
        const out = document.getElementById("pedigree-output");
        if (out) {
          out.innerHTML = `<strong>Kết luận: ${res.rule}</strong><p class="lab-summary">${res.detail}</p>`;
        }
      });
    });
  }

  function wireGameteLabEvents() {
    const fRange = document.getElementById("lab-f-range");
    if (!fRange) return;
    mainEl.querySelectorAll("[data-phase]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.gameteLab.phase = btn.dataset.phase;
        saveState();
        document.getElementById("b11-gamete-lab").outerHTML = renderGameteLabHtml();
        wireGameteLabEvents();
      });
    });
    fRange.addEventListener("input", () => {
      state.gameteLab.f = Number(fRange.value);
      saveState();
      const { phase, f } = state.gameteLab;
      const rec = f / 2;
      const link = 50 - rec;
      const rows = phase === "cis"
        ? [
            { label: "AB (liên kết)", pct: link, recomb: false },
            { label: "ab (liên kết)", pct: link, recomb: false },
            { label: "Ab (hoán vị)", pct: rec, recomb: true },
            { label: "aB (hoán vị)", pct: rec, recomb: true }
          ]
        : [
            { label: "Ab (liên kết)", pct: link, recomb: false },
            { label: "aB (liên kết)", pct: link, recomb: false },
            { label: "AB (hoán vị)", pct: rec, recomb: true },
            { label: "ab (hoán vị)", pct: rec, recomb: true }
          ];
      document.getElementById("lab-f-val").textContent = `${f}%`;
      document.getElementById("lab-bars").innerHTML = rows.map((r) => `
        <div class="gamete-bar-row">
          <span>${r.label}</span>
          <div class="bar-track"><div class="bar-fill ${r.recomb ? "is-recomb" : ""}" style="width: ${r.pct * 2}%"></div></div>
          <strong class="num">${r.pct.toFixed(1).replace(".", ",")}%</strong>
        </div>
      `).join("");
      document.getElementById("lab-summary").innerHTML = `Khi lai phân tích với <span class="geno"><span>ab</span><span>ab</span></span>: hai nhóm gốc chiếm <strong class="num">${(link * 2).toFixed(0)}%</strong>, hai nhóm tái tổ hợp chiếm <strong class="num">${f}%</strong>.`;
    });
  }

  /* ---------- Question Renderer (Shared by Practice, Exam, WrongBook) ---------- */
  function illustratedPrompt(q) {
    return q.prompt.replace(/<\/svg>/g,
      '</svg><button type="button" class="btn-ghost question-zoom" data-question-zoom>Phóng to sơ đồ</button>');
  }

  function renderQuestionInteractiveHtml(q, savedRec, mode, numLabel) {
    const prompt = illustratedPrompt(q);
    const letters = ["A", "B", "C", "D"];
    const checked = mode === "exam" ? false : Boolean(savedRec && savedRec.checked);
    const submission = savedRec ? savedRec.submission : (q.type === "tf" ? {} : null);

    let bodyHtml = "";
    if (q.type === "mcq") {
      bodyHtml = `
        <fieldset class="choices" data-q-id="${q.id}">
          ${q.options.map((opt, idx) => {
            const isSel = submission === idx;
            let cls = "choice";
            if (checked) {
              if (idx === q.answer) cls += isSel || mode === "review" ? " is-correct" : " solution-choice";
              else if (isSel && idx !== q.answer) cls += " is-wrong";
            }
            return `
              <label class="${cls}">
                <input type="radio" name="q-${q.id}" value="${idx}" ${isSel ? "checked" : ""} ${checked ? "disabled" : ""}>
                <span class="letter">${letters[idx]}</span>
                <span class="answer-text">${opt}</span>
              </label>
            `;
          }).join("")}
        </fieldset>
      `;
    } else if (q.type === "tf") {
      const subObj = submission || {};
      bodyHtml = `
        <div class="tf-table" data-q-id="${q.id}">
          ${q.statements.map((st, i) => {
            const val = subObj[st.label];
            let cls = "tf-row";
            if (checked) {
              cls += val === st.answer ? " is-correct" : " is-wrong";
            }
            return `
              <div class="${cls}" data-st="${st.label}">
                <div><strong>${st.label})</strong> ${st.text}</div>
                <div class="tf-toggle">
                  <button type="button" class="tf-btn" data-tf-val="true" aria-pressed="${val === true}" ${checked ? "disabled" : ""}>Đúng</button>
                  <button type="button" class="tf-btn" data-tf-val="false" aria-pressed="${val === false}" ${checked ? "disabled" : ""}>Sai</button>
                </div>
                ${checked ? `<details class="tf-explain illustrated-solution">
                  <summary>${val===undefined?"Chưa chọn":val===st.answer?"Chính xác":"Chưa chính xác"} · Xem hình và lời giải ý ${st.label}</summary>
                  <div class="solved-content">${art.answer(q,i)}
                    <p><strong>Ý ${st.label} ${st.answer ? "đúng" : "sai"}.</strong> ${st.explain}</p>
                    ${st.original?`<small class="origin-note">Đối chiếu câu ${escapeHtml(st.original)}</small>`:""}
                    ${study.theoryLink(q,st.target)}
                  </div>
                </details>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="sa-box" data-q-id="${q.id}">
          <input class="sa-input" type="text" inputmode="decimal" autocomplete="off"
            placeholder="Nhập đáp án ngắn..." value="${escapeHtml(submission || "")}" ${checked ? "disabled" : ""}>
          <span class="sa-hint">${q.unitHint || "Nhập kết quả theo đơn vị của đề"}</span>
        </div>
      `;
    }

    let feedbackHtml = "";
    if (checked) {
      const ok = savedRec.isFullyCorrect;
      let headText = ok ? "Chính xác" : "Chưa chính xác";
      if (q.type === "tf") {
        const tfCount = typeof savedRec.correctCount === "number"
          ? savedRec.correctCount
          : scoreTfStatements(q, savedRec.submission).correctCount;
        headText = `Đúng ${tfCount}/4 ý (+${savedRec.points.toFixed(2).replace(".", ",")} điểm)`;
      }
      const ansText = q.type === "mcq"
        ? `Đáp án đúng là ${letters[q.answer]}.`
        : q.type === "short"
          ? `Đáp án đúng là ${q.displayAnswer}.`
          : "";
      const source = `<div class="feedback-source">Nguồn · ${q.sourceUrl
        ? `<a href="${escapeHtml(q.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(q.sourceLabel)}</a>`
        : escapeHtml(q.sourceLabel)}
        ${q.originNote?`<span class="origin-note">${escapeHtml(q.originNote)}</span>`:""}
        ${q.checkUrl?`<a href="${escapeHtml(q.checkUrl)}" target="_blank" rel="noopener noreferrer">Đối chiếu kiến thức trên MedlinePlus Genetics ↗</a>`:""}
        </div>`;
      feedbackHtml = `
        <div class="feedback ${ok ? "ok" : "miss"}" tabindex="-1">
          <div class="feedback-head" role="status">${headText}</div>
          ${q.type==="tf"?source:`<details class="illustrated-solution">
            <summary>Xem hình và lời giải</summary>
            <div class="solved-content">
              ${art.answer(q)}
              <p><strong>${ansText}</strong> ${q.explanation || ""}</p>
              ${study.reasons(q)}
            </div>
            ${source}
          </details>`}
          ${study.theoryLink(q)}
          ${!ok?study.tags(q,state):""}
        </div>
      `;
    }

    const figure = mode === "exam" && q.lesson!=="b11" && q.set!=="core" ? "" : art.prompt(q);
    return `
      <div class="q-meta">
        <span>${numLabel} · ${LESSON_MAP[q.lesson].code}</span>
        <span>${q.extension?"Nâng cao · ":""}${q.level}</span>
      </div>
      ${q.sourceNumber != null ? `<p class="source-question">${QUESTION_SETS[q.set]} · Câu gốc ${q.sourceNumber}</p>` : ""}
      <div class="q-prompt">${prompt}</div>
      ${checked?"":study.hint(q)}
      ${figure ? `<div class="illustrated-question format-${q.type}">${figure}${bodyHtml}</div>` : bodyHtml}
      ${feedbackHtml}
    `;
  }

  /* ---------- View 2: Ôn tập từng bài ---------- */
  function renderPractice(lessonId, part, qIndex, questionSet = "core") {
    const lesson = LESSON_MAP[lessonId] || LESSONS[0];
    const partNames = {
      mcq: "Phần I: Nhiều lựa chọn",
      tf: "Phần II: Đúng / Sai",
      short: "Phần III: Trả lời ngắn"
    };
    const retry=part==="retry" ? state.retry : null;
    const lessonBank = QUIZ.filter(q => q.lesson === lesson.id);
    const selection = lessonBank.filter(q => inPracticeSet(q,questionSet));
    const parts = practiceTypes.map(type=>selection.filter(q=>q.type===type));
    const deck = parts.flat();
    const pool = retry ? retry.ids.map(id=>QUIZ_MAP[id]) : parts[practiceTypes.indexOf(part)];
    const nextPart = retry ? null : parts.slice(practiceTypes.indexOf(part)+1).find(a=>a.length)?.[0].type;
    const previous = retry ? null : parts.slice(0,practiceTypes.indexOf(part)).reverse().find(a=>a.length);
    const practiceHash = (targetLesson, targetPart, targetIndex, targetSet = questionSet) =>
      retry?`#on-tap/${lessonId}/retry/${targetIndex}/${retry.section}`:
      `#on-tap/${targetLesson}/${targetPart}/${targetIndex}/${availableSet(targetLesson,targetSet) ? targetSet : "core"}`;
    const idx = Math.min(Math.max(0, qIndex), Math.max(0, pool.length - 1));
    const q = pool[idx];
    const records=retry?retry.records:state.answers;
    const savedRec = q ? records[q.id] : null;
    const doneInPool = pool.filter((item) => records[item.id] && records[item.id].checked).length;
    const correctInPool = pool.filter((item) => records[item.id] && records[item.id].isFullyCorrect).length;
    const done = deck.filter(item=>records[item.id]?.checked).length;
    const basicCount = deck.filter(isBasic).length;
    const pending = deck.find(item=>!records[item.id]?.checked);
    const resumeHash = pending && practiceHash(lesson.id,pending.type,parts[practiceTypes.indexOf(pending.type)].indexOf(pending));
    const atEnd = idx === pool.length - 1;
    const nextTitle = !atEnd ? "Câu tiếp" : nextPart==="tf" ? "Sang Đúng/Sai" :
      nextPart==="short" ? "Trả lời ngắn →" : pending && pending!==q ? "Câu chưa làm" : "Câu tiếp";

    mainEl.innerHTML = `
      <div class="workspace-head practice-heading">
        <div>
          <h1>${retry?"Luyện lại · "+study.sections[retry.section].title:"Ôn tập "+lesson.code+" · "+lesson.title}</h1>
          <p class="workspace-sub">${questionSet==="core"?"Mở lời giải sau khi chấm để xem hình, giải thích và đường dẫn đến đề gốc.":"Chạm hình để phóng to. Mở lời giải sau khi chấm để đối chiếu."}</p>
        </div>
        ${retry?`<a class="btn-ghost" href="#cau-sai">Về sổ câu sai</a>`:`<a class="btn-ghost" href="#ly-thuyet/${lesson.id}">Xem lại lý thuyết ${lesson.code}</a>`}
      </div>

      <div ${retry?"hidden":""}>
      <div class="quiz-toolbar">
        <div class="segmented" role="group" aria-label="Chọn bài ôn tập">
          ${LESSONS.map((l) => `
            <button type="button" class="seg-btn" data-p-lesson="${l.id}" aria-pressed="${l.id === lesson.id}">${l.code}</button>
          `).join("")}
        </div>
        <div class="segmented" role="group" aria-label="Chọn dạng câu hỏi">
          ${Object.entries(partNames).map(([k, label]) => `
            <button type="button" class="seg-btn" data-p-part="${k}" aria-pressed="${k === part}" ${!retry && !parts[practiceTypes.indexOf(k)].length?"disabled":""}><span class="part-full">${label}</span><span class="part-short">${({mcq:"Trắc nghiệm",tf:"Đúng/Sai",short:"Trả lời ngắn"})[k]}</span></button>
          `).join("")}
        </div>
      </div>

      ${retry?"":`<section class="practice-track" aria-label="Bộ câu hỏi và tiến độ">
        <label class="question-set-picker">
          <span>Bộ câu hỏi</span>
          <select id="question-set">
            ${Object.entries(QUESTION_SETS).filter(([id])=>availableSet(lessonId,id)).map(([id,label])=>{
              const count=lessonBank.filter(item=>inPracticeSet(item,id)).length;
              return `<option value="${id}" ${id===questionSet?"selected":""}>${label} (${count})</option>`;
            }).join("")}
          </select>
        </label>
        <div class="track-summary">
          <div><strong>${basicCount} câu nhận biết và thông hiểu</strong>${deck.length>basicCount ? ` · ${deck.length-basicCount} ${questionSet==="core"?"vận dụng nhẹ":"vận dụng hoặc nâng cao"}`:""}</div>
          <div class="track-meter">
            <progress value="${done}" max="${deck.length}" aria-label="Tiến độ bộ câu hỏi"></progress>
            <span>${done}/${deck.length} câu</span>
          </div>
        </div>
        ${pending ? `<a class="track-link" href="${resumeHash}" data-resume>${!done && pending===q?"Bắt đầu":"Làm tiếp"} ↓</a>`:
          `<a class="track-link" href="#cau-sai">Sổ câu sai ↗</a>`}
      </section>`}
      </div>
      <div class="quiz-layout">
        <section class="question-card" id="practice-card">
          ${q ? renderQuestionInteractiveHtml(q, savedRec, "practice", `Câu ${idx + 1}/${pool.length}`)
            : `<h2>Bộ này có câu nhiều lựa chọn và câu Đúng/Sai</h2><p>Chọn Phần I hoặc Phần II để luyện tập các câu đã bổ sung.</p>`}
          <div class="q-actions">
            ${!q ? "" : !savedRec || !savedRec.checked
              ? `<button type="button" class="btn-primary" id="btn-check">Kiểm tra đáp án</button>`
              : `<button type="button" class="btn-ghost" id="btn-retry">Làm lại câu này</button>`
            }
            <button type="button" class="btn-ghost" id="btn-prev" ${idx === 0 && !previous ? "disabled" : ""}>Câu trước</button>
            ${retry && idx===pool.length-1?`<a class="btn-primary" href="#cau-sai">Về sổ câu sai</a>`:""}
            ${!retry && atEnd && !nextPart && !pending ? `<a class="btn-primary" href="#cau-sai">Sổ câu sai</a>` :
              `<button type="button" class="btn-primary" id="btn-next" ${retry && atEnd?"hidden":""} ${!q || (atEnd && !nextPart && (!pending || pending===q)) ? "disabled" : ""}>${nextTitle}</button>`}
          </div>
        </section>

        <aside class="index-panel" aria-label="Danh sách câu hỏi">
          <h2>${retry?"Lượt luyện lại":partNames[part]}</h2>
          <p class="toc-meta">Đã làm <strong class="num">${doneInPool}/${pool.length}</strong> · Đúng <strong class="num">${correctInPool}</strong></p>
          <div class="jump-grid">
            ${pool.map((item, i) => {
              const rec = records[item.id];
              let cls = "jump-btn";
              if (i === idx) cls += " is-current";
              if (rec && rec.checked) cls += rec.isFullyCorrect ? " is-correct" : " is-wrong";
              return `<button type="button" class="${cls}" data-jump="${i}">${i + 1}</button>`;
            }).join("")}
          </div>
          <div class="legend-row">
            <span><i class="legend-dot ok"></i> Đúng</span>
            <span><i class="legend-dot bad"></i> Chưa đúng</span>
            <span><i class="legend-dot"></i> Chưa làm</span>
          </div>
        </aside>
      </div>
    `;

    mainEl.querySelectorAll("[data-p-lesson]").forEach((b) => {
      b.addEventListener("click", () => {
        location.hash = practiceHash(b.dataset.pLesson, part, 0);
      });
    });

    mainEl.querySelectorAll("[data-p-part]").forEach((b) => {
      b.addEventListener("click", () => {
        location.hash = practiceHash(lesson.id, b.dataset.pPart, 0);
      });
    });
    document.getElementById("question-set")?.addEventListener("change", (e) => {
      const set=e.target.value;
      const hasPart=lessonBank.some(item=>inPracticeSet(item,set) && item.type===part);
      location.hash = practiceHash(lesson.id, hasPart ? part : "mcq", 0, set);
    });

    mainEl.querySelectorAll("[data-jump]").forEach((b) => {
      b.addEventListener("click", () => {
        location.hash = practiceHash(lesson.id, part, b.dataset.jump);
      });
    });

    mainEl.querySelector("[data-resume]")?.addEventListener("click", e=>{
      if(pending===q) {
        e.preventDefault();
        document.getElementById("practice-card").scrollIntoView({block:"start"});
      }
    });
    document.getElementById("btn-prev").addEventListener("click", () => {
      if (idx > 0) location.hash = practiceHash(lesson.id, part, idx - 1);
      else if(previous) location.hash = practiceHash(lesson.id,previous[0].type,previous.length-1);
    });
    document.getElementById("btn-next")?.addEventListener("click", () => {
      if (idx < pool.length - 1) location.hash = practiceHash(lesson.id, part, idx + 1);
      else if(nextPart) location.hash=practiceHash(lesson.id,nextPart,0);
      else if(pending) location.hash=resumeHash;
    });

    if (!q) return;

    const card = document.getElementById("practice-card");
    let draft = savedRec ? structuredClone(savedRec.submission) : (q.type === "tf" ? {} : null);

    if (q.type === "mcq") {
      card.querySelectorAll('input[type="radio"]').forEach((inp) => {
        inp.addEventListener("change", () => {
          draft = Number(inp.value);
        });
      });
    } else if (q.type === "tf") {
      card.querySelectorAll(".tf-row").forEach((row) => {
        const label = row.dataset.st;
        row.querySelectorAll(".tf-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (!draft) draft = {};
            draft[label] = btn.dataset.tfVal === "true";
            row.querySelectorAll(".tf-btn").forEach((b2) => {
              b2.setAttribute("aria-pressed", String(b2 === btn));
            });
          });
        });
      });
    } else {
      const inp = card.querySelector(".sa-input");
      if (inp) {
        inp.addEventListener("input", () => {
          draft = inp.value;
          if(q.format)inp.setCustomValidity("");
        });
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && (!savedRec || !savedRec.checked)) {
            e.preventDefault();
            document.getElementById("btn-check")?.click();
          }
        });
      }
    }

    const checkBtn = document.getElementById("btn-check");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        if (q.type === "mcq" && draft === null) {
          alert("Hãy chọn một phương án A, B, C hoặc D trước khi kiểm tra.");
          return;
        }
        if (q.type === "tf" && (!draft || q.statements.some((s) => typeof draft[s.label] !== "boolean"))) {
          alert("Hãy chọn Đúng hoặc Sai cho cả 4 ý a, b, c, d trước khi kiểm tra.");
          return;
        }
        if (q.type === "short" && !String(draft || "").trim()) {
          alert("Hãy nhập câu trả lời ngắn trước khi kiểm tra.");
          return;
        }
        if (q.type==="short" && !validUnit(q,draft,card)) return;
        recordPracticeResult(q, draft);
        if(retry){records[q.id]=state.answers[q.id]; saveState();}
        renderPractice(lesson.id, part, idx, questionSet);
        const result = document.querySelector("#practice-card .feedback");
        if (result) {
          result.focus({preventScroll:true});
          result.scrollIntoView({block:"nearest",behavior:"instant"});
        }
      });
    }

    const retryBtn = document.getElementById("btn-retry");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        delete records[q.id];
        saveState();
        renderPractice(lesson.id, part, idx, questionSet);
        document.getElementById("practice-card")?.scrollIntoView({block:"start",behavior:"instant"});
      });
    }
  }

  /* ---------- View 3: Kiểm tra tổng hợp 3 bài ---------- */
  function sampleBalanced(arr, count) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, count);
  }

  function buildExamPaper(minutes) {
    const mcqs = [];
    const shorts = [];
    LESSONS.forEach((l) => {
      mcqs.push(...sampleBalanced(QUIZ.filter((q) => q.lesson === l.id && q.type === "mcq"), 6));
      shorts.push(...sampleBalanced(QUIZ.filter((q) => q.lesson === l.id && q.type === "short"), 2));
    });
    // 4 TF questions across 3 lessons (at least 1 from each lesson + 1 extra)
    const tfs = [
      ...sampleBalanced(QUIZ.filter((q) => q.lesson === "b11" && q.type === "tf"), 1),
      ...sampleBalanced(QUIZ.filter((q) => q.lesson === "b12" && q.type === "tf"), 1),
      ...sampleBalanced(QUIZ.filter((q) => q.lesson === "b13" && q.type === "tf"), 1),
      ...sampleBalanced(QUIZ.filter((q) => q.type === "tf"), 4)
    ];
    const uniqueTfs = [];
    tfs.forEach((q) => {
      if (!uniqueTfs.some((x) => x.id === q.id) && uniqueTfs.length < 4) uniqueTfs.push(q);
    });

    const ids = [...mcqs, ...uniqueTfs, ...shorts].map((q) => q.id);
    return {
      ids,
      currentIndex: 0,
      drafts: {},
      minutes,
      secondsLeft: minutes > 0 ? minutes * 60 : null,
      submitted: false,
      result: null
    };
  }

  function formatTimer(sec) {
    if (sec === null || sec === undefined) return "Không giới hạn";
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function finalizeExam() {
    stopExamTimer();
    const exam = state.exam;
    if (!exam || exam.submitted) return;

    let totalScore = 0;
    let p1Score = 0;
    let p2Score = 0;
    let p3Score = 0;
    const perLesson = {
      b11: { earned: 0, max: 0 },
      b12: { earned: 0, max: 0 },
      b13: { earned: 0, max: 0 }
    };

    const details = exam.ids.map((id) => {
      const q = QUIZ_MAP[id];
      const sub = exam.drafts[id];
      const maxPt = q.type === "tf" ? 1.0 : 0.25;
      const graded = sub !== undefined && sub !== null && (q.type !== "short" || String(sub).trim() !== "")
        ? gradeQuestion(q, sub)
        : { isFullyCorrect: false, correctCount: 0, points: 0 };

      totalScore += graded.points;
      if (q.type === "mcq") p1Score += graded.points;
      else if (q.type === "tf") p2Score += graded.points;
      else p3Score += graded.points;

      perLesson[q.lesson].earned += graded.points;
      perLesson[q.lesson].max += maxPt;

      if (!graded.isFullyCorrect && !state.wrongIds.includes(id)) {
        state.wrongIds.push(id);
      }
      return { id, ...graded, submission: sub };
    });

    exam.submitted = true;
    exam.result = {
      totalScore: Math.round(totalScore * 100) / 100,
      p1Score: Math.round(p1Score * 100) / 100,
      p2Score: Math.round(p2Score * 100) / 100,
      p3Score: Math.round(p3Score * 100) / 100,
      perLesson,
      details
    };
    saveState();
    updateWrongBadge();
    renderExam();
  }

  function renderExam() {
    stopExamTimer();
    const exam = state.exam;

    if (!exam) {
      mainEl.innerHTML = `
        <div class="workspace-head">
          <div>
            <h1>Kiểm tra tổng hợp 3 bài (11, 12, 13)</h1>
            <p class="workspace-sub">Đề luyện theo cấu trúc thi tốt nghiệp THPT gồm 18 câu Phần I (4,50đ) + 4 câu Phần II Đúng/Sai (4,00đ) + 6 câu Phần III Trả lời ngắn (1,50đ).</p>
          </div>
        </div>
        <section class="exam-setup">
          <h2>Chọn chế độ làm bài</h2>
          <p>Hệ thống tự động rút cân bằng từ ngân hàng ${QUIZ.length} câu hỏi cho cả 3 bài (mỗi bài 6 câu Phần I, ít nhất 1 câu Phần II, 2 câu Phần III) và chấm điểm thang 10.</p>
          <div class="q-actions">
            <button type="button" class="btn-primary" data-start-exam="30">Luyện 30 phút</button>
            <button type="button" class="btn-ghost" data-start-exam="45">Đề luyện kĩ 45 phút</button>
            <button type="button" class="btn-ghost" data-start-exam="0">Làm tự do không bấm giờ</button>
          </div>
        </section>
      `;
      mainEl.querySelectorAll("[data-start-exam]").forEach((b) => {
        b.addEventListener("click", () => {
          state.exam = buildExamPaper(Number(b.dataset.startExam));
          saveState();
          renderExam();
        });
      });
      return;
    }

    if (exam.submitted && exam.result) {
      const r = exam.result;
      mainEl.innerHTML = `
        <div class="workspace-head">
          <div>
            <h1>Kết quả bài kiểm tra 3 bài</h1>
            <p class="workspace-sub">Xem điểm theo từng phần và điểm yếu theo từng bài học để ôn bù chính xác.</p>
          </div>
          <button type="button" class="btn-primary" id="btn-new-exam">Tạo đề mới</button>
        </div>
        <section class="result-card">
          <h2>Tổng điểm: <span class="num">${r.totalScore.toFixed(2).replace(".", ",")} / 10,00</span></h2>
          <div class="scoreboard">
            <div class="score-cell"><span>Phần I (18 câu)</span><strong>${r.p1Score.toFixed(2).replace(".", ",")} / 4,50</strong></div>
            <div class="score-cell"><span>Phần II (4 câu Đ/S)</span><strong>${r.p2Score.toFixed(2).replace(".", ",")} / 4,00</strong></div>
            <div class="score-cell"><span>Phần III (6 câu ngắn)</span><strong>${r.p3Score.toFixed(2).replace(".", ",")} / 1,50</strong></div>
            <div class="score-cell"><span>Số câu làm đúng</span><strong>${r.details.filter((d) => d.isFullyCorrect).length} / ${exam.ids.length}</strong></div>
          </div>

          <h3>Phân tích theo từng bài học</h3>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Bài học</th><th>Điểm đạt được</th><th>Tỉ lệ</th><th>Hành động</th></tr></thead>
              <tbody>
                ${LESSONS.map((l) => {
                  const pl = r.perLesson[l.id];
                  const pct = pl.max > 0 ? Math.round((pl.earned / pl.max) * 100) : 0;
                  return `
                    <tr>
                      <td><strong>${l.code}: ${l.title}</strong></td>
                      <td class="num">${pl.earned.toFixed(2).replace(".", ",")} / ${pl.max.toFixed(2).replace(".", ",")}</td>
                      <td class="num">${pct}%</td>
                      <td><a href="#ly-thuyet/${l.id}">Xem lại ${l.code}</a></td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>

          <h3 style="margin-top: 26px">Chi tiết từng câu trong đề</h3>
          <div class="wrong-list">
            ${r.details.map((d, i) => {
              const q = QUIZ_MAP[d.id];
              const rec = {
                checked: true,
                submission: d.submission,
                isFullyCorrect: d.isFullyCorrect,
                correctCount: d.correctCount,
                points: d.points
              };
              return `<div class="question-card">${renderQuestionInteractiveHtml(q, rec, "review", `Câu ${i + 1}`)}</div>`;
            }).join("")}
          </div>
        </section>
      `;
      document.getElementById("btn-new-exam").addEventListener("click", () => {
        state.exam = null;
        saveState();
        renderExam();
      });
      return;
    }

    // Active Exam Runner
    const idx = Math.min(Math.max(0, exam.currentIndex), exam.ids.length - 1);
    const q = QUIZ_MAP[exam.ids[idx]];
    const partLabel = q.type === "mcq" ? "Phần I: Nhiều lựa chọn" : q.type === "tf" ? "Phần II: Đúng / Sai" : "Phần III: Trả lời ngắn";
    const draft = exam.drafts[q.id];

    const isAnswered = (id) => {
      const d = exam.drafts[id];
      const item = QUIZ_MAP[id];
      if (d === undefined || d === null) return false;
      if (item.type === "tf") return item.statements.every((s) => typeof d[s.label] === "boolean");
      if (item.type === "short") return String(d).trim().length > 0;
      return true;
    };

    mainEl.innerHTML = `
      <div class="exam-top">
        <div>
          <strong>Kiểm tra 3 bài<span class="exam-size"> · 28 câu</span></strong>
          <div class="workspace-sub" style="font-size: var(--fs-sm)">Đã trả lời <span class="num" id="exam-count">${exam.ids.filter(isAnswered).length}/${exam.ids.length}</span> câu</div>
        </div>
        <div class="timer-readout" id="exam-timer">${formatTimer(exam.secondsLeft)}</div>
        <div class="exam-tools">
          <button type="button" class="btn-ghost" id="btn-cancel-exam">Hủy đề</button>
          <button type="button" class="btn-primary" id="btn-submit-exam">Nộp bài<span class="exam-size"> &amp; Chấm điểm</span></button>
        </div>
      </div>

      <div class="quiz-layout">
        <section class="question-card" id="exam-card">
          ${renderQuestionInteractiveHtml(q, { checked: false, submission: draft }, "exam", `${partLabel} · Câu ${idx + 1}/${exam.ids.length}`)}
          <div class="q-actions">
            <button type="button" class="btn-ghost" id="exam-prev" ${idx === 0 ? "disabled" : ""}>Câu trước</button>
            <button type="button" class="btn-primary" id="exam-next" ${idx >= exam.ids.length - 1 ? "disabled" : ""}>Câu tiếp</button>
          </div>
        </section>

        <aside class="index-panel" aria-label="Bản đồ câu hỏi đề thi">
          <h2>Phiếu trả lời</h2>
          ${[["mcq","I · Nhiều lựa chọn"],["tf","II · Đúng/Sai"],["short","III · Trả lời ngắn"]].map(([kind,name])=>`
            <h3 class="exam-part">${name}</h3><div class="jump-grid">
            ${exam.ids.map((id,i)=>QUIZ_MAP[id].type!==kind?"":`<button type="button" class="jump-btn ${i===idx?"is-current":""} ${isAnswered(id)?"is-answered":""}" data-ex-jump="${i}">${i+1}</button>`).join("")}</div>`).join("")}
        </aside>
      </div>
    `;

    mainEl.querySelector(".exam-top").scrollIntoView({behavior:"instant",block:"start"});
    // Wire inputs in exam card
    const card = document.getElementById("exam-card");
    const syncJumpBtn = () => {
      const btn = mainEl.querySelector(`[data-ex-jump="${idx}"]`);
      if (btn) btn.classList.toggle("is-answered", isAnswered(q.id));
      document.getElementById("exam-count").textContent=exam.ids.filter(isAnswered).length;
    };

    if (q.type === "mcq") {
      card.querySelectorAll('input[type="radio"]').forEach((inp) => {
        inp.addEventListener("change", () => {
          exam.drafts[q.id] = Number(inp.value);
          saveState();
          syncJumpBtn();
        });
      });
    } else if (q.type === "tf") {
      card.querySelectorAll(".tf-row").forEach((row) => {
        const label = row.dataset.st;
        row.querySelectorAll(".tf-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (!exam.drafts[q.id]) exam.drafts[q.id] = {};
            exam.drafts[q.id][label] = btn.dataset.tfVal === "true";
            row.querySelectorAll(".tf-btn").forEach((b2) => {
              b2.setAttribute("aria-pressed", String(b2 === btn));
            });
            saveState();
            syncJumpBtn();
          });
        });
      });
    } else {
      const inp = card.querySelector(".sa-input");
      if (inp) {
        inp.addEventListener("input", () => {
          exam.drafts[q.id] = inp.value;
          if(q.format)inp.setCustomValidity("");
          saveState();
          syncJumpBtn();
        });
      }
    }

    const unitOK=()=>q.type!=="short" || !String(exam.drafts[q.id]||"").trim() || validUnit(q,exam.drafts[q.id],card);
    mainEl.querySelectorAll("[data-ex-jump]").forEach((b) => {
      b.addEventListener("click", () => {
        if(!unitOK())return;
        exam.currentIndex = Number(b.dataset.exJump);
        saveState();
        renderExam();
      });
    });

    document.getElementById("exam-prev").addEventListener("click", () => {
      if (idx > 0 && unitOK()) {
        exam.currentIndex = idx - 1;
        saveState();
        renderExam();
      }
    });
    document.getElementById("exam-next").addEventListener("click", () => {
      if (idx < exam.ids.length - 1 && unitOK()) {
        exam.currentIndex = idx + 1;
        saveState();
        renderExam();
      }
    });

    document.getElementById("btn-cancel-exam").addEventListener("click", () => {
      if (confirm("Hủy bài kiểm tra hiện tại và tạo đề mới?")) {
        state.exam = null;
        saveState();
        renderExam();
      }
    });

    document.getElementById("btn-submit-exam").addEventListener("click", () => {
      if(!unitOK())return;
      const unans = exam.ids.length - exam.ids.filter(isAnswered).length;
      if (unans > 0 && !confirm(`Còn ${unans} câu chưa trả lời. Bạn vẫn muốn nộp bài?`)) return;
      finalizeExam();
    });

    if (exam.secondsLeft !== null) {
      examTimerHandle = setInterval(() => {
        exam.secondsLeft = Math.max(0, exam.secondsLeft - 1);
        const el = document.getElementById("exam-timer");
        if (el) el.textContent = formatTimer(exam.secondsLeft);
        if (exam.secondsLeft <= 0) {
          finalizeExam();
        } else if (exam.secondsLeft % 5 === 0) {
          saveState();
        }
      }, 1000);
    }
  }

  /* ---------- View 4: Sổ câu sai ---------- */
  function renderWrongBook() {
    const items = state.wrongIds.map((id) => QUIZ_MAP[id]).filter(Boolean);

    if (items.length === 0) {
      mainEl.innerHTML = `
        <div class="workspace-head">
          <div>
            <h1>Sổ câu sai</h1>
            <p class="workspace-sub">Tổng hợp các câu bạn trả lời chưa đúng để ôn lại trước khi kiểm tra.</p>
          </div>
        </div>
        <section class="empty-box">
          <h2>Chưa có câu sai nào được lưu</h2>
          <p class="workspace-sub" style="margin-inline:auto; margin-bottom:20px">Khi làm sai ở mục Ôn tập bài hoặc Kiểm tra 3 bài, câu hỏi sẽ xuất hiện tại đây cho đến khi bạn giải đúng lại.</p>
          <a class="btn-primary" href="#on-tap/b11">Bắt đầu ôn tập Bài 11</a>
        </section>
      `;
      return;
    }

    const groups = new Map();
    for (const q of items) {
      const id=study.sectionId(q);
      if (!groups.has(id)) groups.set(id,[]);
      groups.get(id).push(q);
    }
    const ranked=[...groups].sort((a,b)=>b[1].length-a[1].length);
    mainEl.innerHTML = `
      <div class="workspace-head">
        <div>
          <h1>Sổ câu sai · ${items.length} câu</h1>
          <p class="workspace-sub">${groups.size} mục cần ôn, xếp theo số câu sai còn lại. Luyện lại và trả lời đúng để gỡ câu khỏi sổ.</p>
        </div>
        <button type="button" class="btn-ghost" id="btn-clear-wrong">Xóa toàn bộ sổ câu sai</button>
      </div>
      <div class="wrong-list">
        ${ranked.map(([sid,rows],i)=>{
          const lesson=LESSON_MAP[rows[0].lesson], section=study.sections[sid];
          const total=QUIZ.filter(q=>study.sectionId(q)===sid).length;
          return `<section class="weak-group">
            <header><div><span>${lesson.code} · ${rows.length} câu sai trong ${total} câu của mục</span>
            <h2>${section.title}</h2></div>
            <button type="button" class="btn-primary" data-train="${sid}">Luyện lại các câu trong mục này</button></header>
            <details ${i===0?"open":""}><summary>Xem và gắn nguyên nhân · ${rows.length} câu</summary>
            ${rows.map(q=>{
              const number=QUIZ.filter(x=>x.lesson===q.lesson&&x.type===q.type&&(q.set!=="core"||x.set==="core")).indexOf(q)+1;
              const type={mcq:"Nhiều lựa chọn",tf:"Đúng/Sai",short:"Trả lời ngắn"}[q.type];
              return `<article class="wrong-card">
                <div class="q-meta"><span>${q.set==="core"?"Nền tảng · ":""}${type} · Câu ${number}</span><span>${q.level}</span></div>
                <div class="q-prompt">${illustratedPrompt(q)}</div>
                ${art.prompt(q)?`<details class="wrong-art"><summary>Xem hình của câu hỏi</summary>${art.prompt(q)}</details>`:""}
                ${study.tags(q,state)}
                <div class="q-actions">
                  <button type="button" class="btn-primary" data-train="${sid}" data-one="${q.id}">Làm lại câu này</button>
                  ${study.theoryLink(q)}
                </div>
              </article>`;
            }).join("")}
            </details>
          </section>`;
        }).join("")}
      </div>`;
    // Cố định danh sách cho lượt luyện, kể cả khi câu đúng được gỡ khỏi sổ.
    mainEl.querySelectorAll("[data-train]").forEach(b=>b.onclick=()=>{
      const section=b.dataset.train;
      const ids=b.dataset.one?[b.dataset.one]:groups.get(section).map(q=>q.id);
      state.retry={section,ids,records:{}};
      saveState();
      location.hash=`#on-tap/${QUIZ_MAP[ids[0]].lesson}/retry/0/${section}`;
    });

    document.getElementById("btn-clear-wrong").addEventListener("click", () => {
      if (confirm("Xóa toàn bộ danh sách câu sai?")) {
        state.wrongIds = [];
        state.causes = {};
        state.retry = null;
        saveState();
        updateWrongBadge();
        renderWrongBook();
      }
    });
  }

  mainEl.addEventListener("click",e=>{
    const button=e.target.closest("[data-cause]");
    if(!button)return;
    const group=button.closest("[data-tag-id]");
    const id=group.dataset.tagId, index=Number(button.dataset.cause);
    if(state.causes[id]===index)delete state.causes[id];
    else state.causes[id]=index;
    group.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.cause)===state.causes[id])));
    saveState();
  });

  /* ---------- Lightbox ---------- */
  mainEl.addEventListener("click", (e) => {
    const button = e.target.closest("[data-question-zoom],[data-plate]");
    if (!button) return;
    const svg = button.hasAttribute("data-plate") ? button.querySelector(".atlas-plate") : button.previousElementSibling;
    if (svg?.tagName.toLowerCase() !== "svg") return;
    const image = svg.cloneNode(true);
    image.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    if (!image.hasAttribute("font-family")) image.setAttribute("font-family","Arial, sans-serif");
    openLightbox("data:image/svg+xml;charset=utf-8," + encodeURIComponent(image.outerHTML), svg.getAttribute("aria-label")||"Sơ đồ của đề bài");
  });

  const viewer = lightboxEl.querySelector(".viewer-scroll");
  const viewerTitle = lightboxEl.querySelector("#viewer-title");
  let zoomLevel=1;
  function resizeImage(step) {
    const x=(viewer.scrollLeft + viewer.clientWidth/2)/(viewer.scrollWidth||1);
    const y=(viewer.scrollTop + viewer.clientHeight/2)/(viewer.scrollHeight||1);
    zoomLevel=step===0 ? 1 : Math.min(4,Math.max(1,zoomLevel+.5*step));
    lightboxImg.style.width=zoomLevel*100+"%";
    lightboxImg.style.maxHeight=zoomLevel===1?"72dvh":"none";
    if(step) {
      viewer.scrollLeft=viewer.scrollWidth*x-viewer.clientWidth/2;
      viewer.scrollTop=viewer.scrollHeight*y-viewer.clientHeight/2;
    } else viewer.scrollTo(0,0);
    lightboxEl.querySelector('[data-resize="-1"]').disabled=zoomLevel===1;
    lightboxEl.querySelector('[data-resize="1"]').disabled=zoomLevel===4;
  }
  lightboxEl.querySelectorAll("[data-resize]").forEach(b=>b.onclick=()=>resizeImage(Number(b.dataset.resize)));
  function openLightbox(src, alt) {
    lightboxTrigger = document.activeElement;
    lightboxEl.querySelector(".lightbox-panel").scrollTo(0,0);
    viewerTitle.textContent=alt||"Hình minh họa";
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightboxEl.hidden = false;
    document.body.classList.add("image-open");
    resizeImage(0);
    lightboxEl.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    lightboxEl.hidden = true;
    document.body.classList.remove("image-open");
    lightboxImg.removeAttribute("src");
    lightboxTrigger?.focus({ preventScroll: true });
  }

  lightboxEl.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightboxEl.hidden) closeLightbox();
    if (e.key === "Tab" && !lightboxEl.hidden) {
      const focusable = [...lightboxEl.querySelectorAll("button:not(:disabled), [tabindex='0']")];
      const i = focusable.indexOf(document.activeElement);
      e.preventDefault();
      focusable[(i + (e.shiftKey ? -1 : 1) + focusable.length) % focusable.length].focus();
    }
  });

  document.querySelector(".skip").addEventListener("click", (e) => {
    e.preventDefault();
    mainEl.focus();
  });
  window.addEventListener("hashchange", (e) => {
    const oldPath = new URL(e.oldURL).hash.split("/");
    const newPath = location.hash.split("/");
    render();
    if (newPath[0]==="#on-tap" && newPath[1]===oldPath[1] && oldPath[0]===newPath[0] && newPath[2] && newPath[4]===(oldPath[4] || (oldPath[2]?"all":"core"))) {
      document.getElementById("practice-card")?.scrollIntoView({block:"start", behavior:"instant"});
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  });
  render();
})();
