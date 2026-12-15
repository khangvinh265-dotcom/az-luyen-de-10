(() => {
  const PHYSICS_TOPIC = {
    id: "vatli10_cd25",
    subjectId: "vatli",
    subjectName: "Vật lí 10",
    title: EXAM_DATA.title,
    subtitle: EXAM_DATA.subtitle,
    durationMinutes: EXAM_DATA.durationMinutes || 45,
    mockIds: null,
    theory: `<div class="theory-grid"><div class="theory-item"><h4>1. Trọng lực &amp; Trọng lượng</h4><ul><li>Trọng lực $\\vec{P} = m\\vec{g}$: phương thẳng đứng, chiều hướng xuống tâm Trái Đất, điểm đặt tại trọng tâm $G$.</li><li>Độ lớn (trọng lượng): $P = mg$.</li></ul></div><div class="theory-item"><h4>2. Lực căng dây $\\vec{T}$</h4><ul><li>Bản chất là lực đàn hồi, chỉ có tác dụng <strong>kéo</strong> (không nén).</li><li>Phương trùng với sợi dây, chiều hướng từ đầu dây vào phần giữa sợi dây.</li><li>Dây nhẹ không dãn vắt qua ròng rọc lí tưởng: độ lớn lực căng như nhau tại mọi điểm trên dây.</li></ul></div></div>`,
    parts: EXAM_DATA.parts
  };

  const TOPICS = [
    MATH_HAM_SO_DATA,
    PHYSICS_TOPIC,
    PHYSICS_MA_SAT_DATA,
    PHYSICS_MA_SAT_BOTRO_DATA,
    PHYSICS_LUC_CAN_DATA,
    PHYSICS_LUC_CAN_BOTRO_DATA,
    ENGLISH_GERUND_DATA
  ];
  const ACCOUNTS_KEY = "azota_accounts_v1";
  const SESSION_KEY = "azota_current_user_v1";
  const SUBJECT_ICONS = { toan: "📐", vatli: "⚡", anh: "🇬🇧" };

  const state = {
    currentUser: null, authMode: "login", view: "auth", subjectFilter: "all",
    topic: null, mode: "exam", answers: {}, flags: {}, checked: {},
    submitted: false, filter: "all", retryIds: null, remainingSec: 45 * 60, elapsedSec: 0, timerId: null
  };

  const authView = document.getElementById("auth-view");
  const authForm = document.getElementById("auth-form");
  const tabLogin = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");
  const authFullnameGroup = document.getElementById("auth-fullname-group");
  const authFullnameInput = document.getElementById("auth-fullname");
  const authUsernameInput = document.getElementById("auth-username");
  const authPasswordInput = document.getElementById("auth-password");
  const authErrorEl = document.getElementById("auth-error");
  const btnAuthSubmit = document.getElementById("btn-auth-submit");
  const savedAccountsWrap = document.getElementById("saved-accounts-wrap");
  const savedAccountsList = document.getElementById("saved-accounts-list");
  const btnImportBackup = document.getElementById("btn-import-backup");
  const inputImportBackup = document.getElementById("input-import-backup");
  const btnGoogleLogin = document.getElementById("btn-google-login");

  const homeView = document.getElementById("home-view");
  const examView = document.getElementById("exam-view");
  const topicsGrid = document.getElementById("topics-grid");
  const statSubjects = document.getElementById("stat-subjects");
  const statQuestions = document.getElementById("stat-questions");
  const statCompleted = document.getElementById("stat-completed");
  const homeUserPhoto = document.getElementById("home-user-photo");
  const homeUserAvatar = document.getElementById("home-user-avatar");
  const homeUserName = document.getElementById("home-user-name");
  const homeCloudBadge = document.getElementById("home-cloud-badge");

  const examTitleEl = document.getElementById("exam-title");
  const examSubtitleEl = document.getElementById("exam-subtitle");
  const modePillEl = document.getElementById("mode-pill");
  const theoryPanel = document.getElementById("theory-panel");
  const theoryBody = document.getElementById("theory-body");
  const theoryChevron = document.getElementById("theory-chevron");
  const btnToggleTheory = document.getElementById("btn-toggle-theory");

  const questionsContainer = document.getElementById("questions-container");
  const navContainer = document.getElementById("nav-container");
  const answeredCountEl = document.getElementById("answered-count");
  const totalCountEl = document.getElementById("total-count");
  const timerDisplayEl = document.getElementById("timer-display");
  const timerPillEl = document.getElementById("timer-pill");
  const btnSubmit = document.getElementById("btn-submit");
  const btnSubmitSidebar = document.getElementById("btn-submit-sidebar");
  const btnResetTop = document.getElementById("btn-reset-top");
  const resultPanel = document.getElementById("result-panel");
  const legendGraded = document.getElementById("legend-graded");
  const retryBanner = document.getElementById("retry-banner");
  const retryCountEl = document.getElementById("retry-count");
  const submitModal = document.getElementById("submit-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalMessage = document.getElementById("modal-message");
  const logoutModal = document.getElementById("logout-modal");
  const logoutSummaryEl = document.getElementById("logout-summary");
  const logoutNoteInput = document.getElementById("logout-note");
  const archiveModal = document.getElementById("archive-modal");
  const archiveListEl = document.getElementById("archive-list");
  const toastEl = document.getElementById("toast");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");

  let toastTimer = null;
  function showToast(msg) { toastEl.textContent = msg; toastEl.classList.remove("hidden"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3200); }
  function hashPassword(str) { let hash = 5381; for (let i = 0; i < str.length; i++) hash = ((hash << 5) + hash) ^ str.charCodeAt(i); return "h_" + (hash >>> 0).toString(36); }
  function loadAccounts() { try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "{}"); } catch (_) { return {}; } }
  function saveAccounts(accs) { try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accs)); } catch (_) {} }
  function getUserPrefix(username) { const id = username || (state.currentUser && (state.currentUser.uid || state.currentUser.username)) || "guest"; return `azota_u_${String(id).toLowerCase()}_`; }

  let cloudSyncTimer = null;
  function scheduleCloudSync() { if (!state.currentUser || !state.currentUser.isGoogle || !state.currentUser.uid) return; clearTimeout(cloudSyncTimer); cloudSyncTimer = setTimeout(() => syncToCloudNow(), 2500); }
  async function syncToCloudNow() {
    if (!state.currentUser || !state.currentUser.isGoogle || !state.currentUser.uid || typeof FirebaseCloud === "undefined") return false;
    const { scores, progress } = collectUserSnapshot();
    const archives = loadArchives();
    return FirebaseCloud.saveUserData(state.currentUser.uid, { account: { uid: state.currentUser.uid, email: state.currentUser.username, fullName: state.currentUser.fullName }, scores, progress, archives });
  }
  async function hydrateFromCloud(uid) {
    if (typeof FirebaseCloud === "undefined" || !uid) return false;
    const cloudData = await FirebaseCloud.loadUserData(uid);
    if (!cloudData) return false;
    const prefix = getUserPrefix(uid);
    try {
      if (cloudData.scores && Object.keys(cloudData.scores).length > 0) localStorage.setItem(`${prefix}scores`, JSON.stringify(cloudData.scores));
      if (Array.isArray(cloudData.archives) && cloudData.archives.length > 0) localStorage.setItem(`${prefix}archives`, JSON.stringify(cloudData.archives));
      if (cloudData.progress && typeof cloudData.progress === "object") Object.keys(cloudData.progress).forEach(k => localStorage.setItem(`${prefix}state_${k}`, JSON.stringify(cloudData.progress[k])));
      return true;
    } catch (_) { return false; }
  }

  function getStorageKey(topicId, mode) { return `${getUserPrefix()}state_${topicId}_${mode}`; }
  function getScoreHistoryKey() { return `${getUserPrefix()}scores`; }
  function getArchiveKey() { return `${getUserPrefix()}archives`; }
  function formatDateTime(date = new Date()) { const pad = n => String(n).padStart(2, "0"); return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())} – ${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`; }
  function migrateLegacyDataIfAny(username) {
    try {
      const legacyScores = localStorage.getItem("azota_v2_scores");
      if (legacyScores && !localStorage.getItem(`azota_u_${username}_scores`)) localStorage.setItem(`azota_u_${username}_scores`, legacyScores);
      TOPICS.forEach(t => ["practice", "exam"].forEach(m => {
        const val = localStorage.getItem(`azota_v2_${t.id}_${m}`);
        if (val && !localStorage.getItem(`azota_u_${username}_state_${t.id}_${m}`)) localStorage.setItem(`azota_u_${username}_state_${t.id}_${m}`, val);
      }));
    } catch (_) {}
  }

  function setAuthMode(mode) {
    state.authMode = mode; authErrorEl.classList.add("hidden");
    tabLogin.classList.toggle("active", mode === "login"); tabRegister.classList.toggle("active", mode === "register");
    if (mode === "register") { authFullnameGroup.classList.remove("hidden"); btnAuthSubmit.textContent = "Tạo tài khoản & Bắt đầu học"; }
    else { authFullnameGroup.classList.add("hidden"); btnAuthSubmit.textContent = "Đăng nhập vào hệ thống"; }
  }

  function renderAuth() {
    state.view = "auth"; stopTimer(); document.body.classList.add("is-home");
    authView.classList.remove("hidden"); homeView.classList.add("hidden"); examView.classList.add("hidden");
    const accs = loadAccounts(), usernames = Object.keys(accs);
    if (usernames.length === 0) { setAuthMode("register"); savedAccountsWrap.classList.add("hidden"); }
    else {
      setAuthMode("login"); savedAccountsWrap.classList.remove("hidden"); savedAccountsList.innerHTML = "";
      usernames.forEach(u => {
        const chip = document.createElement("button"); chip.type = "button"; chip.className = "saved-acc-chip";
        chip.textContent = `👤 ${accs[u].fullName} (@${u})`;
        chip.addEventListener("click", () => { setAuthMode("login"); authUsernameInput.value = u; authPasswordInput.focus(); });
        savedAccountsList.appendChild(chip);
      });
    }
  }

  function showAuthError(msg) { authErrorEl.textContent = msg; authErrorEl.classList.remove("hidden"); }
  function loginSuccess(userObj) { state.currentUser = userObj; try { localStorage.setItem(SESSION_KEY, JSON.stringify(userObj)); } catch (_) {} authPasswordInput.value = ""; renderHome(); }
  function loadScoreHistory() { try { return JSON.parse(localStorage.getItem(getScoreHistoryKey()) || "{}"); } catch (_) { return {}; } }
  function saveScoreHistory(topicId, score) { try { const hist = loadScoreHistory(), prev = hist[topicId]; hist[topicId] = { last: score, best: prev ? Math.max(prev.best, score) : score, attempts: prev ? (prev.attempts || 0) + 1 : 1 }; localStorage.setItem(getScoreHistoryKey(), JSON.stringify(hist)); } catch (_) {} }
  function loadArchives() { try { return JSON.parse(localStorage.getItem(getArchiveKey()) || "[]"); } catch (_) { return []; } }

  function collectUserSnapshot() {
    const scores = loadScoreHistory(), progress = {}, summaryLines = [];
    TOPICS.forEach(topic => ["practice", "exam"].forEach(mode => {
      const raw = localStorage.getItem(getStorageKey(topic.id, mode));
      if (raw) {
        try {
          const parsed = JSON.parse(raw); progress[`${topic.id}_${mode}`] = parsed;
          const ansCount = parsed.answers ? Object.keys(parsed.answers).length : 0, totalQ = countTopicQuestions(topic, mode);
          if (ansCount > 0 || parsed.submitted) {
            const modeLabel = mode === "practice" ? "Luyện tập" : "Thi thử";
            const statusLabel = parsed.submitted ? "Đã nộp bài" : `Đang làm ${ansCount}/${totalQ} câu`;
            summaryLines.push(`<strong>${topic.subjectName}</strong> – ${topic.title} (${modeLabel}): ${statusLabel}`);
          }
        } catch (_) {}
      }
    }));
    return { scores, progress, summaryLines };
  }

  function openLogoutModal() {
    if (state.view === "exam") saveState();
    const { scores, summaryLines } = collectUserSnapshot();
    let html = `<div><strong>Tài khoản:</strong> ${state.currentUser.fullName} (<code>@${state.currentUser.username}</code>)</div>`;
    html += `<div><strong>Thời điểm lưu:</strong> ${formatDateTime()}</div>`;
    html += `<div><strong>Số đề đã thi thử:</strong> ${Object.keys(scores).length} đề</div>`;
    if (summaryLines.length > 0) html += `<div style="margin-top:6px;"><strong>Tiến độ sẽ được lưu trữ:</strong><ul>${summaryLines.map(l => `<li>${l}</li>`).join("")}</ul></div>`;
    else html += `<div style="margin-top:6px; color:#64748b;">Chưa có bài làm dở nào, thông tin tài khoản vẫn sẽ được lưu lại.</div>`;
    logoutSummaryEl.innerHTML = html; logoutNoteInput.value = ""; logoutModal.classList.remove("hidden");
  }

  async function performArchiveAndLogout(downloadJson = false) {
    if (state.view === "exam") saveState();
    const note = logoutNoteInput.value.trim(), { scores, progress, summaryLines } = collectUserSnapshot(), timestamp = formatDateTime();
    const archives = loadArchives();
    archives.unshift({ timestamp, note, summary: summaryLines.length > 0 ? summaryLines : ["Lưu phiên làm việc (chưa có câu trả lời mới)"], completedCount: Object.keys(scores).length });
    const trimmedArchives = archives.slice(0, 30);
    try { localStorage.setItem(getArchiveKey(), JSON.stringify(trimmedArchives)); } catch (_) {}
    let syncedCloud = false;
    if (state.currentUser && state.currentUser.isGoogle && state.currentUser.uid) syncedCloud = await syncToCloudNow();
    if (downloadJson) exportBackupFile(scores, progress, trimmedArchives);
    logoutModal.classList.add("hidden"); stopTimer();
    const savedName = state.currentUser.fullName, wasGoogle = Boolean(state.currentUser.isGoogle);
    state.currentUser = null; state.topic = null;
    try { localStorage.removeItem(SESSION_KEY); } catch (_) {}
    if (wasGoogle && typeof FirebaseCloud !== "undefined") await FirebaseCloud.signOut();
    renderAuth();
    showToast(syncedCloud ? `☁️ Đã lưu trữ lên đám mây Google cho ${savedName} & đăng xuất!` : `✓ Đã lưu trữ toàn bộ thông tin của ${savedName} & đăng xuất!`);
  }

  function exportBackupFile(scoresOpt, progressOpt, archivesOpt) {
    const snap = collectUserSnapshot(), scores = scoresOpt || snap.scores, progress = progressOpt || snap.progress, archives = archivesOpt || loadArchives(), accs = loadAccounts(), u = state.currentUser.username;
    const payload = { app: "AZ_Luyen_De_10", version: 1, exportedAt: new Date().toISOString(), account: { username: u, fullName: state.currentUser.fullName, passwordHash: accs[u] ? accs[u].passwordHash : "" }, scores, progress, archives };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }), url = URL.createObjectURL(blob), a = document.createElement("a"), d = new Date(), pad = n => String(n).padStart(2, "0");
    a.href = url; a.download = `azota_backup_${u}_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  }

  function openArchiveModal() {
    const archives = loadArchives(); archiveListEl.innerHTML = "";
    if (archives.length === 0) archiveListEl.innerHTML = `<p style="color:#64748b; font-size:13.5px; text-align:center; padding:18px;">Chưa có bản lưu trữ nào. Mỗi lần bạn bấm <strong>Lưu &amp; Đăng xuất</strong>, bản ghi sẽ hiển thị tại đây.</p>`;
    else archives.forEach((entry, idx) => {
      const div = document.createElement("div"); div.className = "archive-entry";
      div.innerHTML = `<div class="archive-entry-top"><span>Lần lưu #${archives.length - idx}</span><span>🕒 ${entry.timestamp}</span></div><div>${entry.summary.join("<br>")}</div>${entry.note ? `<div class="archive-entry-note">📝 Ghi chú: ${entry.note}</div>` : ""}`;
      archiveListEl.appendChild(div);
    });
    archiveModal.classList.remove("hidden");
  }

  function countTopicQuestions(topic, mode) { return topic.parts.reduce((sum, part) => sum + ((mode === "exam" && topic.mockIds) ? part.questions.filter(q => topic.mockIds.has(q.id)).length : part.questions.length), 0); }
  function getActiveParts() {
    if (!state.topic) return [];
    return state.topic.parts.map(part => {
      let qs = part.questions;
      if (state.mode === "exam" && state.topic.mockIds) qs = qs.filter(q => state.topic.mockIds.has(q.id));
      if (state.retryIds) qs = qs.filter(q => state.retryIds.has(q.id));
      return { ...part, questions: qs };
    }).filter(part => part.questions.length > 0);
  }
  function getAllActiveQuestions() { return getActiveParts().flatMap(p => p.questions.map(q => ({ ...q, partType: p.type }))); }
  function formatTime(sec) { const s = Math.max(0, sec); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }
  function formatScore(num) { return num.toFixed(2).replace(".", ","); }
  function normalizeShort(val) { return val === undefined || val === null ? "" : String(val).trim().toLowerCase().replace(/\s+/g, "").replace(",", "."); }
  function isShortCorrect(q, userVal) { const norm = normalizeShort(userVal); return Boolean(norm) && q.acceptedAnswers.some(ans => normalizeShort(ans) === norm); }
  function evaluateQuestion(q, partType) {
    const userAns = state.answers[q.id];
    if (partType === "mcq") { const c = userAns === q.answer; return { status: c ? "correct" : "wrong", score: c ? 0.25 : 0, maxScore: 0.25, answered: Boolean(userAns) }; }
    if (partType === "tf") {
      const obj = userAns || {}; let correctCount = 0, answeredCount = 0;
      q.statements.forEach(st => { if (typeof obj[st.key] === "boolean") { answeredCount++; if (obj[st.key] === st.answer) correctCount++; } });
      const score = [0, 0.1, 0.25, 0.5, 1.0][Math.min(correctCount, 4)];
      return { status: correctCount === q.statements.length ? "correct" : correctCount > 0 ? "partial" : "wrong", score, maxScore: 1.0, correctCount, answered: answeredCount === q.statements.length };
    }
    if (partType === "short") { const c = isShortCorrect(q, userAns); return { status: c ? "correct" : "wrong", score: c ? 0.25 : 0, maxScore: 0.25, answered: Boolean(userAns && String(userAns).trim() !== "") }; }
    return { status: "wrong", score: 0, maxScore: 0, answered: false };
  }
  function isQuestionGraded(qId) { return state.submitted || (state.mode === "practice" && Boolean(state.checked[qId])); }
  function renderMath(container) { if (typeof renderMathInElement === "function") renderMathInElement(container, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false }); }

  function saveState() {
    if (!state.currentUser || !state.topic || state.retryIds) return;
    try { localStorage.setItem(getStorageKey(state.topic.id, state.mode), JSON.stringify({ answers: state.answers, flags: state.flags, checked: state.checked, submitted: state.submitted, remainingSec: state.remainingSec, elapsedSec: state.elapsedSec })); } catch (_) {}
    scheduleCloudSync();
  }
  function loadState(topic, mode) {
    state.answers = {}; state.flags = {}; state.checked = {}; state.submitted = false; state.filter = "all"; state.retryIds = null; state.remainingSec = (topic.durationMinutes || 45) * 60; state.elapsedSec = 0;
    try {
      const raw = localStorage.getItem(getStorageKey(topic.id, mode));
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved && typeof saved === "object") {
        state.answers = saved.answers || {}; state.flags = saved.flags || {}; state.checked = saved.checked || {}; state.submitted = Boolean(saved.submitted);
        if (typeof saved.remainingSec === "number") state.remainingSec = saved.remainingSec;
        if (typeof saved.elapsedSec === "number") state.elapsedSec = saved.elapsedSec;
      }
    } catch (_) {}
  }

  function renderHome() {
    if (!state.currentUser) { renderAuth(); return; }
    state.view = "home"; stopTimer(); document.body.classList.add("is-home");
    authView.classList.add("hidden"); homeView.classList.remove("hidden"); examView.classList.add("hidden");
    const name = state.currentUser.fullName || state.currentUser.username;
    homeUserName.textContent = name;
    if (state.currentUser.photoURL) { homeUserPhoto.src = state.currentUser.photoURL; homeUserPhoto.classList.remove("hidden"); homeUserAvatar.classList.add("hidden"); }
    else { homeUserPhoto.classList.add("hidden"); homeUserAvatar.classList.remove("hidden"); homeUserAvatar.textContent = name.trim().charAt(0).toUpperCase(); }
    homeCloudBadge.classList.toggle("hidden", !state.currentUser.isGoogle);
    const scores = loadScoreHistory(), totalQ = TOPICS.reduce((sum, t) => sum + countTopicQuestions(t, "practice"), 0);
    statSubjects.textContent = new Set(TOPICS.map(t => t.subjectId)).size; statQuestions.textContent = totalQ; statCompleted.textContent = Object.keys(scores).length;
    document.querySelectorAll(".subject-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.subject === state.subjectFilter));
    const filteredTopics = state.subjectFilter === "all" ? TOPICS : TOPICS.filter(t => t.subjectId === state.subjectFilter);
    topicsGrid.innerHTML = "";
    filteredTopics.forEach(topic => {
      const practiceCount = countTopicQuestions(topic, "practice"), mockCount = countTopicQuestions(topic, "exam"), hist = scores[topic.id];
      let savedPracticeCount = 0, savedExamCount = 0;
      try {
        const sp = JSON.parse(localStorage.getItem(getStorageKey(topic.id, "practice")) || "null");
        if (sp && !sp.submitted && sp.answers) savedPracticeCount = Object.keys(sp.answers).length;
        const se = JSON.parse(localStorage.getItem(getStorageKey(topic.id, "exam")) || "null");
        if (se && !se.submitted && se.answers) savedExamCount = Object.keys(se.answers).length;
      } catch (_) {}
      const inProgressBadge = savedPracticeCount > 0 ? `<span class="topic-progress-chip">💾 Đang luyện: ${savedPracticeCount}/${practiceCount} câu</span>` : savedExamCount > 0 ? `<span class="topic-progress-chip">💾 Đang thi: ${savedExamCount}/${mockCount} câu</span>` : "";
      const card = document.createElement("article");
      card.className = `topic-card subject-${topic.subjectId}${topic.isSupplemental ? " is-supplemental" : ""}`;
      card.innerHTML = `<div class="topic-card-accent"></div><div class="topic-card-body"><div class="topic-badges"><div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;"><span class="subject-chip ${topic.subjectId}">${SUBJECT_ICONS[topic.subjectId] || "📘"} ${topic.subjectName}</span>${topic.isSupplemental ? `<span class="supplemental-chip">🌟 Bổ trợ</span>` : ""}</div><div style="display:flex; gap:6px; flex-wrap:wrap;">${inProgressBadge}${hist ? `<span class="topic-score-chip">🏆 Cao nhất: ${formatScore(hist.best)}/10</span>` : ""}</div></div><h2>${topic.title}</h2><p class="topic-subtitle">${topic.subtitle}</p><div class="topic-meta-list"><span class="topic-meta-pill">📘 Luyện tập: <strong>${practiceCount} câu</strong></span><span class="topic-meta-pill">⏱ Thi thử: <strong>${mockCount} câu / ${topic.durationMinutes} phút</strong></span><span class="topic-meta-pill">💡 Giải chi tiết câu sai</span></div><div class="topic-actions"><button class="btn btn-practice" data-open="${topic.id}" data-mode="practice">📘 ${savedPracticeCount > 0 ? "Tiếp tục luyện" : "Luyện tập"}</button><button class="btn btn-exam" data-open="${topic.id}" data-mode="exam">⏱ ${savedExamCount > 0 ? "Tiếp tục thi" : "Thi thử"}</button></div></div>`;
      card.querySelectorAll("[data-open]").forEach(btn => btn.addEventListener("click", () => openTopic(topic.id, btn.dataset.mode)));
      topicsGrid.appendChild(card);
    });
  }

  function openTopic(topicId, mode) {
    const topic = TOPICS.find(t => t.id === topicId); if (!topic) return;
    state.topic = topic; state.mode = mode; state.view = "exam"; loadState(topic, mode);
    document.body.classList.remove("is-home"); authView.classList.add("hidden"); homeView.classList.add("hidden"); examView.classList.remove("hidden");
    examTitleEl.textContent = topic.title; examSubtitleEl.textContent = topic.subtitle;
    if (mode === "practice") { modePillEl.textContent = "Luyện tập"; modePillEl.className = "mode-pill mode-practice"; btnSubmit.textContent = "Chấm toàn bộ"; btnSubmitSidebar.textContent = "Chấm toàn bộ"; timerPillEl.title = "Thời gian đã luyện tập"; }
    else { modePillEl.textContent = "Thi thử"; modePillEl.className = "mode-pill mode-exam"; btnSubmit.textContent = "Nộp bài"; btnSubmitSidebar.textContent = "Nộp bài"; timerPillEl.title = "Thời gian làm bài còn lại"; }
    if (mode === "practice" && topic.theory) { theoryPanel.classList.remove("hidden"); theoryBody.innerHTML = topic.theory; theoryBody.classList.add("hidden"); theoryChevron.textContent = "▸ Mở xem"; renderMath(theoryBody); }
    else theoryPanel.classList.add("hidden");
    renderAll(); startTimer(); window.scrollTo({ top: 0, behavior: "instant" });
  }

  function startTimer() {
    stopTimer(); updateTimerUI(); if (state.submitted || state.view !== "exam") return;
    state.timerId = setInterval(() => {
      if (state.mode === "practice") { state.elapsedSec++; updateTimerUI(); if (state.elapsedSec % 5 === 0) saveState(); }
      else if (state.remainingSec > 0) { state.remainingSec--; state.elapsedSec++; updateTimerUI(); if (state.elapsedSec % 5 === 0) saveState(); }
      else { stopTimer(); submitExam(); }
    }, 1000);
  }
  function stopTimer() { if (state.timerId) { clearInterval(state.timerId); state.timerId = null; } }
  function updateTimerUI() {
    if (state.mode === "practice") { timerDisplayEl.textContent = formatTime(state.elapsedSec); timerPillEl.classList.remove("urgent"); }
    else { timerDisplayEl.textContent = formatTime(state.remainingSec); timerPillEl.classList.toggle("urgent", state.remainingSec <= 300 && !state.submitted); }
  }

  function updateProgressAndNav() {
    const allQ = getAllActiveQuestions(); let answered = 0, anyGraded = state.submitted;
    allQ.forEach(q => {
      const ev = evaluateQuestion(q, q.partType); if (ev.answered) answered++;
      const btn = document.getElementById(`nav-${q.id}`); if (!btn) return;
      btn.className = "nav-btn"; if (state.flags[q.id]) btn.classList.add("flagged");
      if (isQuestionGraded(q.id)) { anyGraded = true; btn.classList.add(ev.status); } else if (ev.answered) btn.classList.add("done");
    });
    answeredCountEl.textContent = answered; totalCountEl.textContent = allQ.length;
    legendGraded.classList.toggle("hidden", !anyGraded);
  }

  function buildTableHTML(table) {
    if (!table) return "";
    return `<table class="q-table"><thead><tr>${table.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  function renderAll() {
    const parts = getActiveParts(); questionsContainer.innerHTML = ""; navContainer.innerHTML = "";
    if (state.retryIds) { retryBanner.classList.remove("hidden"); retryCountEl.textContent = state.retryIds.size; } else retryBanner.classList.add("hidden");
    if (state.submitted) { btnSubmit.classList.add("hidden"); btnSubmitSidebar.classList.add("hidden"); btnResetTop.classList.remove("hidden"); resultPanel.classList.remove("hidden"); updateResultPanel(); }
    else { btnSubmit.classList.remove("hidden"); btnSubmitSidebar.classList.remove("hidden"); btnResetTop.classList.add("hidden"); resultPanel.classList.add("hidden"); }

    parts.forEach(part => {
      const navTitle = document.createElement("div"); navTitle.className = "nav-part-title";
      navTitle.textContent = part.type === "mcq" ? (part.title.includes("tự luyện") ? "Phần II – Tự luyện" : "Phần I – Trắc nghiệm") : part.type === "tf" ? "Đúng / Sai" : "Trả lời ngắn";
      navContainer.appendChild(navTitle);
      const navGrid = document.createElement("div"); navGrid.className = "nav-grid";
      const section = document.createElement("section"); section.className = "part-section";
      section.innerHTML = `<div class="part-header"><h2>${part.title}</h2><p>${part.description}</p></div>`;
      let visibleInPart = 0;

      part.questions.forEach((q, idx) => {
        const displayNum = state.mode === "exam" && state.topic.mockIds ? (idx + 1) : q.number;
        const navBtn = document.createElement("button"); navBtn.id = `nav-${q.id}`; navBtn.className = "nav-btn"; navBtn.textContent = displayNum;
        navBtn.addEventListener("click", () => { const c = document.getElementById(`card-${q.id}`); if (c) c.scrollIntoView({ behavior: "smooth", block: "start" }); });
        navGrid.appendChild(navBtn);

        const ev = evaluateQuestion(q, part.type), graded = isQuestionGraded(q.id);
        if (state.submitted && ((state.filter === "wrong" && ev.status === "correct") || (state.filter === "correct" && ev.status !== "correct"))) return;
        visibleInPart++;

        if (q.sharedContext) {
          const sharedDiv = document.createElement("div"); sharedDiv.className = "shared-context-card";
          sharedDiv.innerHTML = `<div>${q.sharedContext}</div>${q.sharedImage ? `<figure class="q-figure"><img src="${q.sharedImage}" alt="Hình minh họa" class="zoomable-img" /></figure>` : ""}`;
          section.appendChild(sharedDiv);
        }

        const card = document.createElement("article"); card.id = `card-${q.id}`; card.className = "question-card";
        if (graded) card.classList.add(`state-${ev.status}`);
        let statusPillHTML = "";
        if (graded) statusPillHTML = ev.status === "correct" ? `<span class="q-status-pill correct">✓ Đúng (+${formatScore(ev.score)}đ)</span>` : ev.status === "partial" ? `<span class="q-status-pill partial">△ Đúng ${ev.correctCount}/${q.statements.length} ý (+${formatScore(ev.score)}đ)</span>` : `<span class="q-status-pill wrong">✕ Sai (0đ)</span>`;
        const flagged = Boolean(state.flags[q.id]);
        card.innerHTML = `<div class="q-top"><div class="q-title-wrap"><span class="q-badge">Câu ${displayNum}</span>${statusPillHTML}</div><button class="flag-btn ${flagged ? "flagged" : ""}" data-flag="${q.id}">${flagged ? "★ Đã đánh dấu" : "☆ Đánh dấu"}</button></div><div class="q-text">${q.text}</div>${q.table ? buildTableHTML(q.table) : ""}${q.svg ? `<div class="q-svg-wrap">${q.svg}</div>` : ""}${q.image ? `<figure class="q-figure"><img src="${q.image}" alt="Hình minh họa Câu ${displayNum}" class="zoomable-img" />${q.imageCaption ? `<figcaption>${q.imageCaption}</figcaption>` : ""}</figure>` : ""}`;

        if (part.type === "mcq") {
          const grid = document.createElement("div"); grid.className = "options-grid";
          q.options.forEach(opt => {
            const item = document.createElement("div"); item.className = "option-item"; const userChoice = state.answers[q.id];
            if (graded) { item.classList.add("locked"); if (opt.key === q.answer) item.classList.add("opt-correct"); else if (userChoice === opt.key && opt.key !== q.answer) item.classList.add("opt-wrong"); }
            else if (userChoice === opt.key) item.classList.add("selected");
            item.innerHTML = `<span class="option-key">${opt.key}</span><span class="option-text">${opt.text}</span>`;
            if (!graded) item.addEventListener("click", () => { state.answers[q.id] = opt.key; saveState(); grid.querySelectorAll(".option-item").forEach(el => el.classList.remove("selected")); item.classList.add("selected"); updateProgressAndNav(); });
            grid.appendChild(item);
          });
          card.appendChild(grid);
          if (graded) {
            const isWrong = ev.status !== "correct", userChoice = state.answers[q.id] || "Chưa chọn";
            if (isWrong) { const exp = document.createElement("div"); exp.className = "explanation-box is-wrong"; exp.innerHTML = `<div class="explanation-title">💡 Lời giải chi tiết (Bạn chọn: ${userChoice} — Đáp án đúng: ${q.answer})</div><div class="explanation-body">${q.explanation}</div>`; card.appendChild(exp); }
            else {
              const toggleBtn = document.createElement("button"); toggleBtn.className = "toggle-explain-btn"; toggleBtn.textContent = "▸ Xem lời giải chi tiết";
              const exp = document.createElement("div"); exp.className = "explanation-box hidden"; exp.innerHTML = `<div class="explanation-title">💡 Lời giải chi tiết (Đáp án: ${q.answer})</div><div class="explanation-body">${q.explanation}</div>`;
              toggleBtn.addEventListener("click", () => { const h = exp.classList.toggle("hidden"); toggleBtn.textContent = h ? "▸ Xem lời giải chi tiết" : "▾ Ẩn lời giải chi tiết"; });
              card.appendChild(toggleBtn); card.appendChild(exp);
            }
          }
        } else if (part.type === "tf") {
          const list = document.createElement("div"); list.className = "tf-list"; const userObj = state.answers[q.id] || {};
          q.statements.forEach(st => {
            const row = document.createElement("div"); row.className = "tf-row"; const chosen = userObj[st.key], isStCorrect = chosen === st.answer;
            if (graded) row.classList.add(isStCorrect ? "tf-correct" : "tf-wrong");
            const main = document.createElement("div"); main.className = "tf-main"; main.innerHTML = `<div class="tf-text"><span class="tf-key">${st.key})</span> ${st.text}</div>`;
            const btns = document.createElement("div"); btns.className = "tf-buttons";
            [{ val: true, label: "Đúng" }, { val: false, label: "Sai" }].forEach(choice => {
              const b = document.createElement("button"); b.className = "tf-btn"; b.textContent = choice.label;
              if (graded) { b.disabled = true; if (choice.val === st.answer) b.classList.add("ans-correct"); else if (chosen === choice.val && chosen !== st.answer) b.classList.add("ans-wrong"); }
              else if (chosen === choice.val) b.classList.add("selected");
              if (!graded) b.addEventListener("click", () => { if (!state.answers[q.id]) state.answers[q.id] = {}; state.answers[q.id][st.key] = choice.val; saveState(); btns.querySelectorAll(".tf-btn").forEach(x => x.classList.remove("selected")); b.classList.add("selected"); updateProgressAndNav(); });
              btns.appendChild(b);
            });
            main.appendChild(btns); row.appendChild(main);
            if (graded && !isStCorrect) {
              const expDiv = document.createElement("div"); expDiv.className = "tf-explain";
              expDiv.innerHTML = `<strong>Giải thích ý ${st.key})</strong> (Bạn chọn: ${chosen === true ? "Đúng" : chosen === false ? "Sai" : "Chưa chọn"} — Đáp án: ${st.answer ? "Đúng" : "Sai"}): ${st.explanation}`;
              row.appendChild(expDiv);
            } else if (graded && isStCorrect) {
              const toggleSt = document.createElement("button"); toggleSt.className = "toggle-explain-btn"; toggleSt.textContent = "▸ Xem giải thích";
              const expDiv = document.createElement("div"); expDiv.className = "tf-explain hidden"; expDiv.innerHTML = st.explanation;
              toggleSt.addEventListener("click", () => { const h = expDiv.classList.toggle("hidden"); toggleSt.textContent = h ? "▸ Xem giải thích" : "▾ Ẩn giải thích"; });
              row.appendChild(toggleSt); row.appendChild(expDiv);
            }
            list.appendChild(row);
          });
          card.appendChild(list);
        } else if (part.type === "short") {
          const wrap = document.createElement("div"); wrap.className = "short-input-wrap";
          const input = document.createElement("input"); input.type = "text"; input.className = "short-input"; input.placeholder = "Nhập đáp số..."; input.value = state.answers[q.id] || "";
          if (graded) { input.disabled = true; input.classList.add(ev.status === "correct" ? "input-correct" : "input-wrong"); }
          else input.addEventListener("input", () => { state.answers[q.id] = input.value; saveState(); updateProgressAndNav(); });
          wrap.appendChild(input);
          if (q.unit) { const u = document.createElement("span"); u.className = "short-unit"; u.textContent = q.unit; wrap.appendChild(u); }
          const answerText = q.answerDisplay || `${q.answer}${q.unit ? " " + q.unit : ""}`;
          if (graded && ev.status !== "correct") { const badge = document.createElement("span"); badge.className = "short-correct-badge"; badge.innerHTML = `Đáp án đúng: ${answerText}`; wrap.appendChild(badge); }
          card.appendChild(wrap);
          if (graded) {
            if (ev.status !== "correct") { const exp = document.createElement("div"); exp.className = "explanation-box is-wrong"; exp.innerHTML = `<div class="explanation-title">💡 Lời giải chi tiết (Đáp số đúng: ${answerText})</div><div class="explanation-body">${q.explanation}</div>`; card.appendChild(exp); }
            else {
              const toggleBtn = document.createElement("button"); toggleBtn.className = "toggle-explain-btn"; toggleBtn.textContent = "▸ Xem lời giải chi tiết";
              const exp = document.createElement("div"); exp.className = "explanation-box hidden"; exp.innerHTML = `<div class="explanation-title">💡 Lời giải chi tiết</div><div class="explanation-body">${q.explanation}</div>`;
              toggleBtn.addEventListener("click", () => { const h = exp.classList.toggle("hidden"); toggleBtn.textContent = h ? "▸ Xem lời giải chi tiết" : "▾ Ẩn lời giải chi tiết"; });
              card.appendChild(toggleBtn); card.appendChild(exp);
            }
          }
        }

        if (state.mode === "practice" && !state.submitted) {
          const pActions = document.createElement("div"); pActions.className = "practice-q-actions";
          if (!state.checked[q.id]) {
            const checkBtn = document.createElement("button"); checkBtn.className = "btn-check-q"; checkBtn.textContent = "✓ Kiểm tra câu này";
            checkBtn.addEventListener("click", () => { state.checked[q.id] = true; saveState(); renderAll(); const uc = document.getElementById(`card-${q.id}`); if (uc) uc.scrollIntoView({ behavior: "instant", block: "nearest" }); });
            pActions.appendChild(checkBtn);
          } else {
            const retryQBtn = document.createElement("button"); retryQBtn.className = "btn-retry-q"; retryQBtn.textContent = "↺ Làm lại câu này";
            retryQBtn.addEventListener("click", () => { delete state.checked[q.id]; delete state.answers[q.id]; saveState(); renderAll(); });
            pActions.appendChild(retryQBtn);
          }
          card.appendChild(pActions);
        }

        card.querySelector(".flag-btn").addEventListener("click", e => {
          const id = e.currentTarget.dataset.flag; state.flags[id] = !state.flags[id];
          e.currentTarget.classList.toggle("flagged", state.flags[id]); e.currentTarget.textContent = state.flags[id] ? "★ Đã đánh dấu" : "☆ Đánh dấu";
          saveState(); updateProgressAndNav();
        });
        section.appendChild(card);
      });
      navContainer.appendChild(navGrid); if (visibleInPart > 0) questionsContainer.appendChild(section);
    });

    if (questionsContainer.children.length === 0) questionsContainer.innerHTML = `<div class="question-card" style="text-align:center; padding:36px;"><p style="font-size:16px; font-weight:600; color:#15803d;">Tuyệt vời! Không có câu nào trong mục lọc này.</p></div>`;
    questionsContainer.querySelectorAll(".zoomable-img").forEach(img => img.addEventListener("click", () => { lightboxImg.src = img.src; lightboxModal.classList.remove("hidden"); }));
    renderMath(questionsContainer); updateProgressAndNav();
  }

  function updateResultPanel() {
    const parts = getActiveParts(); let totalScore = 0, maxTotal = 0, p1C = 0, p1T = 0, p1S = 0, p2C = 0, p2T = 0, p2S = 0, p3C = 0, p3T = 0, p3S = 0, countAll = 0, countWrong = 0, countCorrect = 0;
    parts.forEach(part => part.questions.forEach(q => {
      countAll++; const ev = evaluateQuestion(q, part.type); totalScore += ev.score; maxTotal += ev.maxScore;
      if (ev.status === "correct") countCorrect++; else countWrong++;
      if (part.id === "part1") { p1T++; if (ev.status === "correct") p1C++; p1S += ev.score; }
      else if (part.id === "part2") { p2T += q.statements.length; p2C += ev.correctCount || 0; p2S += ev.score; }
      else if (part.id === "part3") { p3T++; if (ev.status === "correct") p3C++; p3S += ev.score; }
    }));
    const finalScore = (state.retryIds || Math.abs(maxTotal - 10) > 0.01) ? (maxTotal > 0 ? (totalScore / maxTotal) * 10 : 0) : totalScore;
    document.getElementById("score-total").textContent = formatScore(finalScore);
    document.getElementById("result-headline").textContent = state.mode === "practice" ? "Tổng kết phiên luyện tập" : "Kết quả bài thi thử";
    document.getElementById("time-spent").textContent = formatTime(state.elapsedSec);
    document.getElementById("score-p1").textContent = `${p1C}/${p1T} câu (${formatScore(p1S)}đ)`;
    document.getElementById("score-p2").textContent = `${p2C}/${p2T} ý (${formatScore(p2S)}đ)`;
    document.getElementById("score-p3").textContent = `${p3C}/${p3T} câu (${formatScore(p3S)}đ)`;
    document.getElementById("f-all").textContent = countAll; document.getElementById("f-wrong").textContent = countWrong; document.getElementById("f-correct").textContent = countCorrect;
    document.getElementById("btn-retry-wrong").classList.toggle("hidden", countWrong === 0);
    document.querySelectorAll("#filter-group .filter-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.filter === state.filter));
    return finalScore;
  }

  function openSubmitModal() {
    const unanswered = getAllActiveQuestions().filter(q => !evaluateQuestion(q, q.partType).answered).length;
    modalTitle.textContent = state.mode === "practice" ? "Xác nhận chấm toàn bộ" : "Xác nhận nộp bài";
    modalMessage.innerHTML = unanswered > 0 ? `Bạn còn <strong>${unanswered} câu</strong> chưa hoàn thành. Bạn vẫn muốn chấm bài và xem lời giải chi tiết chứ?` : "Bạn đã hoàn thành tất cả các câu hỏi. Xác nhận chấm điểm và xem lời giải ngay?";
    submitModal.classList.remove("hidden");
  }
  function submitExam() {
    submitModal.classList.add("hidden"); stopTimer(); state.submitted = true; state.filter = "all"; saveState(); renderAll();
    if (state.mode === "exam" && !state.retryIds && state.topic) { const score = updateResultPanel(); saveScoreHistory(state.topic.id, score); }
    syncToCloudNow(); window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function resetExam(retryWrongOnly = false) {
    if (retryWrongOnly) {
      const wrongIds = new Set(); getAllActiveQuestions().forEach(q => { if (evaluateQuestion(q, q.partType).status !== "correct") wrongIds.add(q.id); });
      if (wrongIds.size === 0) return; state.retryIds = wrongIds;
    } else { state.retryIds = null; if (state.topic) localStorage.removeItem(getStorageKey(state.topic.id, state.mode)); }
    state.answers = {}; state.flags = {}; state.checked = {}; state.submitted = false; state.filter = "all"; state.remainingSec = (state.topic ? state.topic.durationMinutes : 45) * 60; state.elapsedSec = 0;
    renderAll(); startTimer(); window.scrollTo({ top: 0, behavior: "smooth" });
  }

  tabLogin.addEventListener("click", () => setAuthMode("login"));
  tabRegister.addEventListener("click", () => setAuthMode("register"));
  authForm.addEventListener("submit", e => {
    e.preventDefault();
    const rawUsername = authUsernameInput.value.trim().toLowerCase().replace(/\s+/g, ""), password = authPasswordInput.value, fullName = authFullnameInput.value.trim();
    if (rawUsername.length < 3) { showAuthError("Tên đăng nhập cần tối thiểu 3 ký tự (không có dấu cách)."); return; }
    if (password.length < 4) { showAuthError("Mật khẩu cần tối thiểu 4 ký tự."); return; }
    const accs = loadAccounts(), pwHash = hashPassword(password);
    if (state.authMode === "register") {
      if (accs[rawUsername]) { showAuthError("Tên đăng nhập này đã tồn tại. Hãy chuyển sang tab Đăng nhập."); return; }
      const displayName = fullName || rawUsername, isFirst = Object.keys(accs).length === 0;
      accs[rawUsername] = { username: rawUsername, fullName: displayName, passwordHash: pwHash, createdAt: new Date().toISOString() };
      saveAccounts(accs); if (isFirst) migrateLegacyDataIfAny(rawUsername);
      loginSuccess({ username: rawUsername, fullName: displayName }); showToast(`🎉 Chào mừng ${displayName}! Tài khoản đã được tạo.`);
    } else {
      const existing = accs[rawUsername];
      if (!existing) { showAuthError("Không tìm thấy tài khoản này. Bạn hãy chuyển sang 'Tạo tài khoản mới'."); return; }
      if (existing.passwordHash !== pwHash) { showAuthError("Mật khẩu không đúng. Vui lòng thử lại."); return; }
      loginSuccess({ username: rawUsername, fullName: existing.fullName }); showToast(`✓ Xin chào ${existing.fullName}! Dữ liệu học tập đã được khôi phục.`);
    }
  });
  btnImportBackup.addEventListener("click", () => inputImportBackup.click());
  inputImportBackup.addEventListener("change", e => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || data.app !== "AZ_Luyen_De_10" || !data.account || !data.account.username) { showAuthError("File sao lưu không hợp lệ."); return; }
        const u = data.account.username.toLowerCase(), accs = loadAccounts();
        accs[u] = { username: u, fullName: data.account.fullName || u, passwordHash: data.account.passwordHash || hashPassword("1234"), createdAt: new Date().toISOString() };
        saveAccounts(accs);
        if (data.scores) localStorage.setItem(`azota_u_${u}_scores`, JSON.stringify(data.scores));
        if (data.archives) localStorage.setItem(`azota_u_${u}_archives`, JSON.stringify(data.archives));
        if (data.progress) Object.keys(data.progress).forEach(k => localStorage.setItem(`azota_u_${u}_state_${k}`, JSON.stringify(data.progress[k])));
        loginSuccess({ username: u, fullName: accs[u].fullName }); showToast(`✓ Đã khôi phục toàn bộ dữ liệu cho ${accs[u].fullName}!`);
      } catch (_) { showAuthError("Không đọc được file sao lưu (.json)."); }
    };
    reader.readAsText(file); inputImportBackup.value = "";
  });
  document.querySelectorAll(".subject-tab").forEach(tab => tab.addEventListener("click", () => { state.subjectFilter = tab.dataset.subject; renderHome(); }));
  document.getElementById("btn-back-home").addEventListener("click", () => { saveState(); renderHome(); });
  if (btnGoogleLogin) {
    btnGoogleLogin.addEventListener("click", async () => {
      authErrorEl.classList.add("hidden"); btnGoogleLogin.disabled = true; const origHTML = btnGoogleLogin.innerHTML; btnGoogleLogin.textContent = "Đang kết nối Google...";
      try {
        const user = await FirebaseCloud.signInWithGoogle();
        if (user) {
          const userObj = { uid: user.uid, username: user.email || user.uid, fullName: user.displayName || user.email || "Học sinh", photoURL: user.photoURL || "", isGoogle: true };
          state.currentUser = userObj; const hadCloud = await hydrateFromCloud(user.uid); loginSuccess(userObj);
          showToast(hadCloud ? `☁️ Chào mừng ${userObj.fullName}! Đã đồng bộ dữ liệu từ Google.` : `🎉 Chào mừng ${userObj.fullName}! Đăng nhập Google thành công.`);
        }
      } catch (err) {
        const code = err && err.code ? err.code : "";
        if (code === "auth/popup-closed-by-user") showAuthError("Bạn đã đóng cửa sổ đăng nhập Google. Vui lòng thử lại.");
        else if (code === "auth/unauthorized-domain") showAuthError("Tên miền hiện tại chưa được cấp phép trong Firebase Auth.");
        else showAuthError("Không thể đăng nhập bằng Google: " + (err && err.message ? err.message : "Lỗi kết nối."));
      } finally { btnGoogleLogin.disabled = false; btnGoogleLogin.innerHTML = origHTML; }
    });
  }
  document.getElementById("btn-quick-save").addEventListener("click", async () => {
    saveState();
    if (state.currentUser && state.currentUser.isGoogle) { const ok = await syncToCloudNow(); showToast(ok ? `☁️ Đã lưu & đồng bộ đám mây lúc ${new Date().toLocaleTimeString("vi-VN")}!` : `✓ Đã lưu tiến độ cục bộ!`); }
    else showToast(`✓ Đã lưu tiến độ lúc ${new Date().toLocaleTimeString("vi-VN")}!`);
  });
  document.getElementById("btn-logout-home").addEventListener("click", openLogoutModal);
  document.getElementById("btn-logout-exam").addEventListener("click", openLogoutModal);
  document.getElementById("btn-cancel-logout").addEventListener("click", () => logoutModal.classList.add("hidden"));
  document.getElementById("btn-save-and-logout").addEventListener("click", () => performArchiveAndLogout(false));
  document.getElementById("btn-export-and-logout").addEventListener("click", () => performArchiveAndLogout(true));
  document.getElementById("btn-open-archive").addEventListener("click", openArchiveModal);
  document.getElementById("btn-close-archive").addEventListener("click", () => archiveModal.classList.add("hidden"));
  document.getElementById("btn-export-now").addEventListener("click", () => { exportBackupFile(); showToast("📥 Đã tải xuống file sao lưu (.json)!"); });
  btnToggleTheory.addEventListener("click", () => { const h = theoryBody.classList.toggle("hidden"); theoryChevron.textContent = h ? "▸ Mở xem" : "▾ Thu gọn"; });
  btnSubmit.addEventListener("click", openSubmitModal);
  btnSubmitSidebar.addEventListener("click", openSubmitModal);
  document.getElementById("btn-cancel-submit").addEventListener("click", () => submitModal.classList.add("hidden"));
  document.getElementById("btn-confirm-submit").addEventListener("click", submitExam);
  btnResetTop.addEventListener("click", () => resetExam(false));
  document.getElementById("btn-retry-all").addEventListener("click", () => resetExam(false));
  document.getElementById("btn-retry-wrong").addEventListener("click", () => resetExam(true));
  document.getElementById("btn-exit-retry").addEventListener("click", () => resetExam(false));
  document.querySelectorAll("#filter-group .filter-btn").forEach(btn => btn.addEventListener("click", () => { state.filter = btn.dataset.filter; renderAll(); }));
  document.getElementById("btn-close-lightbox").addEventListener("click", () => lightboxModal.classList.add("hidden"));
  lightboxModal.addEventListener("click", e => { if (e.target === lightboxModal) lightboxModal.classList.add("hidden"); });
  window.addEventListener("beforeunload", () => { if (state.view === "exam") saveState(); });

  if (typeof FirebaseCloud !== "undefined") {
    FirebaseCloud.init();
    FirebaseCloud.onAuthStateChanged(async fbUser => {
      if (fbUser && (!state.currentUser || !state.currentUser.isGoogle || state.currentUser.uid !== fbUser.uid)) {
        const userObj = { uid: fbUser.uid, username: fbUser.email || fbUser.uid, fullName: fbUser.displayName || fbUser.email || "Học sinh", photoURL: fbUser.photoURL || "", isGoogle: true };
        state.currentUser = userObj; await hydrateFromCloud(fbUser.uid); loginSuccess(userObj);
      }
    });
  }
  try {
    const savedSession = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (savedSession && savedSession.username) { state.currentUser = savedSession; renderHome(); }
    else renderAuth();
  } catch (_) { renderAuth(); }
})();
